"""Pixel-only exercise of V9. No pose, labels or known class in inference."""
import json
from collections import Counter, defaultdict
from itertools import combinations, permutations
from pathlib import Path
import sys
from unittest.mock import Mock, patch

import cv2
import numpy as np

import gear

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'v9'))
import detect
from frames import W, H


def _reference():
    """Separate drawing, two appearance families, generated without any test images."""
    sheet = np.full((H, W, 3), 155, np.uint8)
    examples = {}
    left, right = W // 4, 3 * W // 4
    for family, y, radius in [('dark', H//4, H//10), ('rubber', 3*H//4, H//20)]:
        labels = []
        for x, sign in [(left, 1), (right, -1)]:
            offset = sign * W // 12
            far = x + 2*offset if family == 'rubber' else W//2
            cv2.line(sheet, (x, y), (far, y), (210, 210, 210), 5)
            for cx in ([x, far] if family == 'rubber' else [x]):
                for r, level in [(radius, 25), (radius-2, 80), (radius-4, 40), (radius//4, 190)]:
                    cv2.circle(sheet, (cx, y), r, (level,)*3, -1)
            labels.append([x, y, radius] + ([x+offset, y] if family == 'rubber' else []))
        examples[family] = {'0': labels}
    return sheet, json.dumps({'art': examples})


def reference_files(folder):
    """Optional standalone CLI helper. Caller owns the temporary directory."""
    refs = Path(folder) / 'references'
    spec = Path(folder) / 'calibration.json'
    (refs / 'art').mkdir(parents=True)
    image, text = _reference()
    ok, png = cv2.imencode('.png', image)
    if not ok:
        raise ValueError('PNG encoding failed')
    with (refs / 'art' / '0.png').open('xb') as f:
        f.write(png)
    with spec.open('x', encoding='utf8') as f:
        f.write(text)
    return refs, spec


def _bank():
    # Substitute only the two file reads. All crop, training and matching code is V9.
    sheet, text = _reference()
    config = Mock(spec=Path)
    config.read_text.return_value = text
    with patch.object(detect, 'pixels', return_value=[sheet]):
        return detect.train(config)


def to_detector(xy):
    return (np.asarray(xy, float) + .5) * [W / gear.W, H / gear.H] - .5


def run_all():
    """Return unmodified track dictionaries in the detector's 480 x 270 pixel space."""
    bank = _bank()

    def predict(rgb):
        batch = np.stack([cv2.resize(f[..., ::-1], (W, H), interpolation=cv2.INTER_LINEAR) for f in rgb])
        result = detect.track(batch, bank)
        assert len(result['frames']) == gear.T
        return result
    return {name: predict(gear.rgb(name)) for name in gear.NAMES}


def match(predicted, visible):
    """Return one-to-one (prediction, label) pairs. Max cardinality, then min total error."""
    p = np.asarray(predicted, float).reshape(-1, 2)
    q = np.asarray(visible, float).reshape(-1, 2)
    dist = np.linalg.norm(p[:, None] - q[None, :], axis=-1)
    for n in range(min(len(p), len(q)), 0, -1):
        options = []
        for src in combinations(range(len(p)), n):
            for dst in permutations(range(len(q)), n):
                errors = dist[src, dst]
                if np.all(errors <= .05*H):
                    options.append((errors.sum(), tuple(zip(src, dst))))
        if options:
            return min(options)[1]
    return ()


def summarize(results):
    """All frames retained. A visible hub match is not a complete two-ended track."""
    groups = defaultdict(Counter)
    for name in gear.NAMES:
        ref = gear.truth(name)
        result = results[name]
        cuts = []
        assert len(result['frames']) == gear.T
        for k, row in enumerate(result['frames']):
            if row['cut']:
                cuts.append(k)
            mask = ref['endpoint_visible'][k]
            visible = to_detector(ref['axes'][k][mask])
            pts = [o['p'] for o in row['objects']]
            pairs = match(pts, visible)
            hits = np.zeros_like(mask)
            hits[mask] = np.isin(np.arange(len(visible)), [j for _, j in pairs])
            active = bool(pts or row['bar'])
            stats = Counter(frames=1, active=int(active), empty=int(not active),
                            any_hit=int(bool(pairs)), extra_frame=int(len(pts) > len(pairs)),
                            line=int(bool(row['bar'])), line_only=int(bool(row['bar']) and not pts),
                            ends=len(visible), hit=len(pairs), miss=len(visible)-len(pairs),
                            extra=len(pts)-len(pairs), full=int(hits.all(axis=1).sum()),
                            eligible=int(mask.all(axis=1).sum()), cut_tp=int(row['cut'] and ref['cut'][k]),
                            cut_fp=int(row['cut'] and not ref['cut'][k]),
                            cut_fn=int(not row['cut'] and ref['cut'][k]))
            # Each frame in this frozen set has uniform visibility across its implements.
            if len(mask):
                assert np.all(mask.sum(axis=1) == mask[0].sum())
                groups['visible_' + str(mask[0].sum())].update(stats)
            groups['positive' if len(mask) else 'negative'].update(stats)
            if ref['cut'][k:k+2].any():
                groups['cut_boundary'].update(stats)
            groups[name].update(stats)
        print(name, result['profile'], 'cut boundaries', cuts)
    keys = list(groups[gear.NAMES[0]])
    print('group', *keys)
    for key in (*gear.NAMES, 'positive', 'negative', 'visible_2', 'visible_1', 'visible_0', 'cut_boundary'):
        print(key, *(groups[key][field] for field in keys))
    assert groups['positive']['frames'] == 180 and groups['negative']['frames'] == 60
    assert groups['positive']['ends'] == 402 and groups['positive']['eligible'] == 198
    return groups


if __name__ == '__main__':
    if not __debug__:
        raise RuntimeError('Enable assertions')
    # Reversed ends, duplicate votes, a greedy trap, and the inclusive 5% boundary.
    assert match([[90, 0], [0, 0]], [[0, 0], [90, 0]]) == ((0, 1), (1, 0))
    assert len(match([[1, 0], [2, 0]], [[0, 0]])) == 1
    assert match([[8, 0], [0, 0]], [[0, 0], [20, 0]]) == ((0, 1), (1, 0))
    assert match([[.05*H, 0]], [[0, 0]]) and not match([[.05*H+.001, 0]], [[0, 0]])
    results = run_all()
    gear.check()
    summarize(results)
    print('Equal release and clean detection frames:', results['release']['frames'] == results['clean']['frames'])
    for family, (a, b) in _bank().items():
        print(family, 'equal grayscale crops and mean colors:', np.array_equal(a[0], b[0]) and np.array_equal(a[-1], b[-1]))
