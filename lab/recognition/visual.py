"""Prepare local text prototypes and optionally evaluate the existing 15 Hz replay.
Only decoded pixels and text enter CLIP. Use video IDs outside scoring for the join.
"""
import argparse
import hashlib
import json
import sys
from pathlib import Path

import cv2
import numpy as np
from tokenizers import Tokenizer

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'equipment'))
from recognize import crop, model_files, normalize, session  # noqa: E402

MODEL = ROOT / 'build/equip/model'
OUT = ROOT / 'build/recognition'


def read(path):
    return json.loads(path.read_text(encoding='utf-8-sig'))


def text_features():
    texts = read(Path(__file__).with_name('prompts.json'))
    names = [x['id'] for x in read(ROOT / 'public/assets/movement-support.json')]
    if list(texts) != names or len(names) != 31:
        raise ValueError('Check the 31 motion prompts')
    tokenizer = Tokenizer.from_file(str(MODEL / 'tokenizer.json'))
    encoder = session(MODEL / 'text_model.onnx')
    vectors = []
    for key in names:
        variants = []
        for desc in texts[key]:
            ids = tokenizer.encode('a photo of a person ' + desc + '.').ids
            variants.append(encoder.run(None, {'input_ids': np.asarray([ids], np.int64)})[0][0])
        vectors.append(normalize(normalize(np.stack(variants)).mean(axis=0)))
    return names, np.stack(vectors)


def classify(video, pts, encoder, vectors):
    cap = cv2.VideoCapture(str(video))
    batch = []
    try:
        # Decode the archived timestamps directly. Index / nominal FPS can
        # disagree with the presentation times for variable-rate sources.
        targets = [pts[i] for i in sorted({int(len(pts)*(.1+k*.8/6)) for k in range(7)})]
        while len(batch) < len(targets):
            ok, frame = cap.read()
            if not ok:
                raise ValueError('Short clip ' + video.stem)
            t = cap.get(cv2.CAP_PROP_POS_MSEC) / 1000
            while len(batch) < len(targets) and targets[len(batch)] <= t + 1e-6:
                if abs(t - targets[len(batch)]) > 1e-6:
                    raise ValueError('Unexpected PTS in ' + video.stem)
                batch.append(crop(frame))
    finally:
        cap.release()
    feats = encoder.run(None, {'pixel_values': np.ascontiguousarray(np.stack(batch))})[0]
    return (normalize(feats) @ vectors.T).mean(0), len(batch)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--replay', action='store_true', help='Requires local clips and dense tracks')
    parser.add_argument('--fetch', action='store_true', help='Fetch missing pinned models')
    args = parser.parse_args()
    model_files(MODEL, args.fetch)
    names, vectors = text_features()
    payload = dict(version=1, names=names, vectors=vectors.tolist())
    (ROOT/'build/equip/motion.json').write_text(json.dumps(payload), encoding='utf8')
    print('Prepared', len(names), 'motion prototypes', flush=True)
    if not args.replay:
        return
    tracks = sorted((ROOT / 'build/dense61/tracks').glob('*.json'))
    if len(tracks) != 61:
        raise ValueError('Requires the 61-clip local review set')
    cv2.setNumThreads(1)
    encoder = session(MODEL / 'vision_model.onnx')
    results = {}
    for path in tracks:
        track = read(path)
        video = ROOT.parent / 'outputs/motion-studio-v6/clips' / (path.stem + '.mp4')
        with video.open('rb') as stream:
            if track['id'] != path.stem or hashlib.file_digest(stream, 'sha256').hexdigest() != track['videoSHA256']:
                raise ValueError('Video content changed')
        values, n = classify(video, [r['ptsTime'] for r in track['frames']], encoder, vectors)
        results[path.stem] = dict(scores=dict(zip(names, values.tolist())), n=n)
        if len(results) % 10 == 0:
            print('Processed', len(results), flush=True)
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / 'visual.json').write_text(json.dumps(results), encoding='utf8')


if __name__ == '__main__':
    main()
