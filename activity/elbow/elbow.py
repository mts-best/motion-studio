"""Offline IMU elbow flexion -> two relative sEMG envelopes, issue #5.

Inference uses only seconds and flexion-positive degrees. No subject, load,
per-person fit or sEMG calibration is needed. See README.md for limitations.
"""
import argparse
import csv
import json
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
INPUT = ('time_s', 'elbow_flexion_deg')
OUTPUT = (*INPUT, 'biceps_relative', 'triceps_relative')
OFFSETS = (-0.4, -0.2, 0.2, 0.4)
RIDGE = 0.001


def features(time, angle, temporal=True):
    """The first four columns depend only on the angle in the current row."""
    t, a = np.asarray(time, float), np.asarray(angle, float)
    if t.ndim != 1 or t.shape != a.shape or len(t) < 2 or not np.isfinite([t, a]).all():
        raise ValueError('Expected two finite 1D series of equal length')
    if np.any(np.diff(t) <= 0) or np.any(np.diff(t) > 0.25):
        raise ValueError('Use increasing seconds and split gaps longer than 0.25 s')
    if a.min() < 0 or a.max() > 180:
        raise ValueError('Expected flexion-positive degrees in [0, 180]')
    z = (a - 70) / 70
    columns = [np.ones_like(z), z, z**2, z**3]
    if temporal:
        for delay in OFFSETS:
            # Within this trial only. np.interp holds the end values beyond it.
            delta = np.interp(t + delay, t, z) - z
            columns.extend((delta, z * delta, delta**2))
    return np.column_stack(columns)


def fit(trials, temporal):
    """Equal trial weights. Apply the same ridge penalty to both models."""
    width = 4 + 3 * len(OFFSETS) if temporal else 4
    gram = np.zeros((width, width))
    rhs = np.zeros((width, 2))
    if not trials:
        raise ValueError('No training trials')
    for trial in trials:
        x = features(trial.time, trial.angle, temporal)
        if trial.emg.shape != (len(x), 2) or not np.isfinite(trial.emg).all():
            raise ValueError('Each frame requires both finite sEMG targets')
        gram += x.T @ x / len(x)
        rhs += x.T @ trial.emg / len(x)
    penalty = np.eye(width) * RIDGE * len(trials)
    penalty[0, 0] = 0
    return np.linalg.solve(gram + penalty, rhs)


def predict(time, angle, weights):
    weights = np.asarray(weights, float)
    if weights.shape not in ((4, 2), (4 + 3 * len(OFFSETS), 2)) or not np.isfinite(weights).all():
        raise ValueError('Invalid elbow regression coefficients')
    return np.maximum(features(time, angle, len(weights) > 4) @ weights, 0)


def predict_csv(source, destination, model='temporal'):
    weights = json.loads((HERE / 'model.json').read_text(encoding='utf-8'))[model]
    if Path(source).resolve() == Path(destination).resolve():
        raise ValueError('Use a separate output file')
    with Path(source).open(encoding='utf-8-sig', newline='') as stream:
        reader = csv.reader(stream)
        if tuple(next(reader, ())) != INPUT:
            raise ValueError('Input must contain only ' + ','.join(INPUT))
        rows = np.asarray(list(reader), dtype=float)
    if rows.ndim != 2 or rows.shape[1] != 2:
        raise ValueError('Expected two numeric columns')
    time, angle = rows.T
    predictions = predict(time, angle, weights)
    with Path(destination).open('w', encoding='utf-8', newline='') as stream:
        writer = csv.writer(stream, lineterminator='\n')
        writer.writerow(OUTPUT)
        for t, a, (b, tr) in zip(time, angle, predictions):
            writer.writerow([t, a, f'{b:.6f}', f'{tr:.6f}'])


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('input')
    parser.add_argument('output')
    parser.add_argument('--model', choices=('current', 'temporal'), default='temporal')
    args = parser.parse_args()
    predict_csv(args.input, args.output, args.model)
