"""Local, zero-shot equipment candidates. No exercise label, ID or landmark input."""
import argparse
import hashlib
import json
import urllib.request
from pathlib import Path
import cv2
import numpy as np
import onnxruntime as ort
from tokenizers import Tokenizer

BASE = 'https://huggingface.co/Xenova/clip-vit-base-patch32/resolve/6b7c523703ae26e39be4b03774966f8571c7f523/'
FP32 = {
    'onnx/vision_model.onnx': 'fd6e1402a588279d1723c7534d4bcba5bc0b14b47dfab0e46f8c47b8270d7d40',
    'onnx/text_model.onnx': '3f6571f5bad13a97c469c1622e1cfc4d9aef78b79fdbfcff804ca357bfada8cc',
    'tokenizer.json': 'f7f3b7af117d467b58374797691a6438d3e6b9e9cef800dfd5dced7f697a90cd',
}
FILES = {
    'onnx/vision_model_quantized.onnx': '583fd1110a514667812fee7d684952aaf82a99b959760c8d7dca7e0ab9839299',
    'onnx/text_model_quantized.onnx': '73baab855d406190da9faa498cfedf65f15cf309f4cc7385b7b032e6d08e5c3a',
    'tokenizer.json': 'f7f3b7af117d467b58374797691a6438d3e6b9e9cef800dfd5dced7f697a90cd',
}
# Closed prompt set; another kind of apparatus can still be mistaken for a known one.
PROMPTS = {
 'barbell': ['lifting a long metal barbell with weight plates at both ends', 'doing a barbell exercise, both hands holding the same bar', 'holding an EZ curl bar loaded with weights'],
 'dumbbell': ['lifting a pair of separate dumbbells', 'doing a one arm dumbbell row', 'doing an exercise with dumbbells'],
 'pullup': ['hanging from an overhead pull up bar', 'doing chin ups on a fixed horizontal bar'],
 'cable': ['using a cable pulley machine and handle', 'doing lat pulldowns on a cable machine', 'doing seated cable rows', 'performing a triceps pushdown at a cable station'],
 'legMachine': ['using a seated leg extension machine', 'training on a leg curl machine with padded rollers', 'pushing against a leg press machine'],
 'parallel': ['performing dips on two parallel bars', 'supporting body weight on parallel dip bars'],
 'none': ['doing a bodyweight exercise with no equipment', 'stretching without weights', 'doing a floor exercise on a mat', 'doing a wall sit', 'doing jumping jacks'],
 'other': ['using a kettlebell or exercise ball', 'using elastic resistance bands'],
}
MEAN = np.array([.48145466,.4578275,.40821073], np.float32)
STD = np.array([.26862954,.26130258,.27577711], np.float32)


def model_files(folder, fetch, int8=False):
    folder.mkdir(parents=True, exist_ok=True)
    for name, digest in (FILES if int8 else FP32).items():
        dst = folder / Path(name).name
        if not dst.exists() and fetch:
            temp = dst.with_suffix('.part')
            urllib.request.urlretrieve(BASE+name, temp)
            if hashlib.sha256(temp.read_bytes()).hexdigest() != digest:
                raise ValueError('Bad download: '+name)
            temp.replace(dst)
        if not dst.exists() or hashlib.sha256(dst.read_bytes()).hexdigest() != digest:
            raise ValueError('Missing or incorrect model file: '+str(dst)+' (see --fetch)')


def normalize(x):
    return x / np.maximum(np.linalg.norm(x, axis=-1, keepdims=True), 1e-9)


def session(path):
    opt = ort.SessionOptions()
    opt.intra_op_num_threads = 4
    return ort.InferenceSession(str(path), opt, providers=['CPUExecutionProvider'])


def prompts(folder, int8=False):
    tok = Tokenizer.from_file(str(folder/'tokenizer.json'))
    model = session(folder/('text_model_quantized.onnx' if int8 else 'text_model.onnx'))
    names, vectors = [], []
    for name, variants in PROMPTS.items():
        for text in variants:
            ids = tok.encode('a photo of a person '+text+'.').ids
            vector = model.run(None, {'input_ids':np.asarray([ids], np.int64)})[0]
            names.append(name)
            vectors.append(normalize(vector)[0])
    return names, np.stack(vectors)


def crop(frame):
    h,w = frame.shape[:2]
    size = min(w,h)
    x,y = (w-size)//2,(h-size)//2
    rgb = cv2.resize(frame[y:y+size,x:x+size], (224,224), interpolation=cv2.INTER_CUBIC)[:,:,::-1]
    return ((rgb.astype(np.float32)/255.-MEAN)/STD).transpose(2,0,1)


def classify(scores, names):
    keys = list(PROMPTS)
    classes = np.stack([scores[:,np.array(names)==k].max(1) for k in keys], axis=1)
    ranked = classes.mean(axis=0).argsort()[::-1]
    first, second = ranked[:2]
    gap = float(classes[:,first].mean()-classes[:,second].mean())
    votes = int((classes.argmax(1)==first).sum())
    # A similarity margin is NOT a probability or evidence of hand contact.
    return dict(label=keys[first] if gap>=.009 and votes>=4 else 'unknown',
                top=keys[first],runner=keys[second],margin=round(gap,5),
                votes=votes,n=len(classes))


def recognize(path, vision, names, vectors):
    cap = cv2.VideoCapture(str(path))
    n = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    images = []
    try:
        for i in sorted(set(int(f*n) for f in np.linspace(.1,.9,7))):
            cap.set(cv2.CAP_PROP_POS_FRAMES, i)
            ok,img = cap.read()
            if ok:
                images.append(crop(img))
    finally:
        cap.release()
    if len(images)<4:
        return dict(label='unknown',top='unknown',votes=0,n=len(images))
    batch = np.ascontiguousarray(np.stack(images))
    features = vision.run(None, {'pixel_values':batch})[0]
    return classify(normalize(features)@vectors.T, names)


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('videos', type=Path, nargs='*')
    cli.add_argument('--export-text',type=Path,help='Export local prompt embeddings for the optional web runtime')
    cli.add_argument('--model', type=Path, default=Path('build/equip/model'))
    cli.add_argument('--fetch', action='store_true')
    cli.add_argument('--output', type=Path)
    cli.add_argument('--fixture', action='store_true', help='Also evaluate the built-in squat separately')
    cli.add_argument('--int8', action='store_true',help='Run low-accuracy quantized comparison')
    args = cli.parse_args()
    model_files(args.model, args.fetch, args.int8)
    names,vectors = prompts(args.model, args.int8)
    if args.export_text:
        args.export_text.parent.mkdir(parents=True,exist_ok=True)
        args.export_text.write_text(json.dumps(dict(names=names,vectors=vectors.tolist())),encoding='utf-8')
    if not args.videos and not args.fixture and args.export_text:
        return
    if not args.output or not (args.videos or args.fixture):
        cli.error('supply video(s) and --output or use --export-text')
    vision = session(args.model/('vision_model_quantized.onnx' if args.int8 else 'vision_model.onnx'))
    cv2.setNumThreads(1)
    results = {}
    if args.fixture:
        results['fixture'] = recognize(Path('public/assets/squat.mp4'), vision, names, vectors)
    for item in args.videos:
        for path in sorted(item.glob('*.mp4')) if item.is_dir() else [item]:
            if path.stem in results:
                raise ValueError('Duplicate file stem. Supply unique filenames.')
            row = recognize(path, vision, names, vectors)
            results[path.stem] = row
            print(path.stem, row['label'], row['top'], row.get('margin'), row['votes'], flush=True)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(results, indent=2), encoding='utf-8')


if __name__ == '__main__':
    main()
