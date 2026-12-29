"""Subject-held-out regression of relative VL/VM envelopes during stable squats.

Run from the repository root after prepare_mohr.py. Only model parameters and
aggregate metrics are written outside build/. No EMG channel is a feature.
"""
from pathlib import Path
import json

import numpy as np

ROOT = Path(__file__).resolve().parents[1]
LOCAL = ROOT / 'build/emg-source'
HZ = 15
OFFSETS = (-6, -3, 3, 6)
RIDGE = 0.001
CHANNELS = ('vl', 'vm')


def features(knee):
    """Rows at 15 Hz; flexion-positive angles or negative goniometer voltage."""
    y = np.convolve(np.pad(knee, 2, mode='edge'), np.array([1, 4, 6, 4, 1]) / 16, mode='valid')
    low, high = np.percentile(y, [2, 98])
    if high - low < 1e-10:
        raise ValueError('no variation')
    d = np.clip((y - low) / (high - low), 0, 1)
    z = 2*d - 1
    cols = [np.ones(len(d)), z, z**2, z**3]
    for offset in OFFSETS:
        change = d[np.clip(np.arange(len(d)) + offset, 0, len(d)-1)] - d
        cols.extend([change, change*z, change**2])
    return np.column_stack(cols)


def read_trials():
    with np.load(LOCAL / 'mohr.npz', allow_pickle=False) as raw:
        data = dict(raw)
    records = {}
    for s in range(1, 17):
        for t in (1, 2, 3):
            sel = np.flatnonzero((data['subject'] == s) & (data['trial'] == t))[::4]
            assert len(sel) > 30 and np.allclose(np.diff(data['t'][sel]), 1/HZ)
            X = features(-data['goniometer_v'][sel])
            Y = np.column_stack([data[v][sel] for v in CHANNELS])
            assert np.isfinite(X).all() and np.isfinite(Y).all()
            records[s, t] = (X, Y)
    return records


def fit(records, skip=None, width=16):
    # Equal weight per trial, irrespective of its duration. No test-subject
    # statistics enter this fit. Unstable trials are never used for training.
    xx, xy = np.zeros((width, width)), np.zeros((width, 2))
    count = 0
    for (s, t), (X, Y) in records.items():
        if s == skip or t == 3:
            continue
        A = X[:, :width]
        xx += A.T @ A / len(A)
        xy += A.T @ Y / len(A)
        count += 1
    penalty = np.eye(width) * (count * RIDGE)
    penalty[0, 0] = 0
    return np.linalg.solve(xx + penalty, xy)


def predict(X, model):
    return np.maximum(0, X[:, :len(model)] @ model)


def scores(predicted, target):
    a, b = predicted-predicted.mean(0), target-target.mean(0)
    r = np.sum(a*b, axis=0) / np.sqrt((a*a).sum(0) * (b*b).sum(0))
    mae = np.mean(np.abs(predicted-target), axis=0)
    return np.column_stack([r, mae])


def evaluate(records):
    methods = {'depth': 4, 'temporal': 16}
    results = {'stable': {}, 'bosu': {}}
    differences = []
    for method, width in methods.items():
        folds = []
        for s in range(1, 17):
            model = fit(records, s, width)
            trials = []
            for t in (1, 2, 3):
                X, Y = records[s, t]
                pred = predict(X, model)
                trials.append(scores(pred, Y))
                if t <= 2 and method == 'temporal':
                    # Single-channel agreement can hide failure to distinguish VL from VM.
                    delta = Y[:, 0] - Y[:, 1]
                    delta_hat = pred[:, 0] - pred[:, 1]
                    differences.append([np.corrcoef(Y.T)[0, 1], np.corrcoef(pred.T)[0, 1],
                                        np.corrcoef(delta, delta_hat)[0, 1],
                                        abs(delta - delta_hat).mean(), abs(delta).mean()])
                if (s, t, method) == (1, 1, 'temporal'):
                    example = dict(subject=s, trial=t, time=np.arange(len(X))/HZ,
                                   vl=pred[:, 0], vm=pred[:, 1], truthVL=Y[:, 0], truthVM=Y[:, 1])
            folds.append(trials)
        scores_by_trial = np.asarray(folds)
        for name, indices in [('stable', [0, 1]), ('bosu', [2])]:
            stats = scores_by_trial[:, indices].mean(axis=1)
            results[name][method] = {
                key: dict(r=col[:, 0].mean(), mae=col[:, 1].mean(),
                          minR=col[:, 0].min(), maxR=col[:, 0].max())
                for key, col in zip(CHANNELS, stats.transpose(1, 0, 2))}
        np.save(LOCAL / (method + '-scores.npy'), scores_by_trial)
    keys = ['measuredCrossR', 'predictedCrossR', 'differenceR', 'differenceMAE', 'zeroDifferenceMAE']
    results['stableContrast'] = dict(zip(keys, np.mean(differences, axis=0)))
    return results, example


def write(dest, obj):
    def convert(x):
        return x.tolist()
    dest.write_text(json.dumps(obj, default=convert, allow_nan=False, indent=2) + '\n', encoding='utf-8')


def main():
    records = read_trials()
    evaluation, example = evaluate(records)
    weights = fit(records)
    report = dict(source='10.17632/37wyv32y8j.1', subjects=16, stableTrials=32,
                  stableFrames=sum(len(X) for (s, t), (X, _) in records.items() if t < 3),
                  hz=HZ, ridge=RIDGE, offsets=OFFSETS, channels=CHANNELS,
                  weights=weights.round(10), evaluation=evaluation)
    write(ROOT/'activity/model.json', report)
    print(json.dumps(evaluation, indent=2, default=float))
    study = json.loads((ROOT/'public/assets/analysis.json').read_text(encoding='utf-8-sig'))
    force, ik = study['cases']['20']['force'], study['ik']
    p = predict(features(ik['knee']), report['weights'])
    video = dict(time=ik['time'], vl=p[:, 0], vm=p[:, 1],
                 forceVL=force['vas_lat_r'], forceVM=force['vas_med_r'])
    write(LOCAL/'plot.json', dict(holdout=example, video=video))
    print('Stable training frames', report['stableFrames'])


if __name__ == '__main__':
    main()
