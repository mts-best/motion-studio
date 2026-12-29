"""Reproduce issue #5. Run from the repository root with Python 3.10+."""
from collections import defaultdict
import csv
import json

import numpy as np

from elbow import HERE, OFFSETS, OUTPUT, RIDGE, fit, predict, predict_csv
from protocol import LOCAL, NOMINAL_HZ, OUTPUT_HZ, archive, filter_edges, prepare, raw_trials


def folds(trials):
    """Source 'train' and 'test' trials of one person always stay together."""
    subjects = sorted({t.subject for t in trials})
    if len(subjects) < 2:
        raise ValueError('Need at least two subjects for independent validation')
    for person in subjects:
        yield ([t for t in trials if t.subject != person], [t for t in trials if t.subject == person])


def pearson(a, b):
    a, b = a - a.mean(), b - b.mean()
    scale = np.linalg.norm(a) * np.linalg.norm(b)
    return float(a @ b / scale) if scale > 1e-12 else None


def metrics(y, pred):
    result = {}
    for label, a, b in [('biceps', y[:, 0], pred[:, 0]), ('triceps', y[:, 1], pred[:, 1]),
                        ('difference', y[:, 0] - y[:, 1], pred[:, 0] - pred[:, 1])]:
        result[label + '_r'] = pearson(a, b)
        result[label + '_mae'] = float(np.mean(np.abs(a - b)))
    result['observed_pair_r'] = pearson(y[:, 0], y[:, 1])
    result['predicted_pair_r'] = pearson(pred[:, 0], pred[:, 1])
    result['difference_zero_mae'] = float(np.mean(np.abs(y[:, 0] - y[:, 1])))
    return result


def summarize(rows):
    # Trial -> participant -> group, equally weighted at each step.
    output = []
    for lb in (0, 3, 5, 'all'):
        for method in ('current', 'temporal'):
            subset = [r for r in rows if r['model'] == method and (lb == 'all' or r['lb'] == lb)]
            if not subset:
                continue
            row = dict(lb=lb, model=method, trials=len(subset))
            for metric in subset[0].keys():
                if metric in ('subject', 'split', 'lb', 'model'):
                    continue
                values = defaultdict(list)
                for trial in subset:
                    if trial[metric] is not None:
                        values[trial['subject']].append(trial[metric])
                row[metric] = round(float(np.mean([np.mean(v) for v in values.values()])), 6) if values else None
                row[metric + '_n'] = len(values)
            output.append(row)
    return output


def evaluate(trials):
    rows, example = [], None
    for train, test in folds(trials):
        models = {name: fit(train, name == 'temporal') for name in ('current', 'temporal')}
        for t in test:
            estimates = {name: predict(t.time, t.angle, w) for name, w in models.items()}
            for name, pred in estimates.items():
                rows.append(dict(subject=t.subject, split=t.split, lb=t.lb, model=name, **metrics(t.emg, pred)))
            if (t.subject, t.split, t.lb) == (1, 'test', 0):
                example = (t, estimates)
    return rows, example


def save_json(path, obj):
    path.write_text(json.dumps(obj, allow_nan=False, indent=2) + '\n', encoding='utf-8', newline='\n')


def main():
    from plot import draw
    path = archive()
    rates = [NOMINAL_HZ, 1000, 2000]
    records = {hz: [] for hz in rates}
    edges, lengths, ranges, starts, ends = [], [], [], [], []
    for key, raw in raw_trials(path):
        edges.extend(filter_edges(raw))
        lengths.append(len(raw))
        a = raw[:, 4]
        ranges.append([a.min(), a.max()])
        starts.append(a[0])
        ends.append(a[-1])
        for hz in rates:
            records[hz].append(prepare(key, raw, hz))
    trials = records[NOMINAL_HZ]
    audit = {
        'raw_rows': sum(lengths), 'nonfinite': 0, 'resampled_rows': sum(len(t.time) for t in trials),
        'trials_per_lb': {str(lb): sum(t.lb == lb for t in trials) for lb in (0, 3, 5)},
        'angle_range': np.round([np.min(ranges), np.max(ranges)], 4).tolist(),
        'median_start_peak_end': np.round(np.median([starts, np.array(ranges)[:, 1], ends], axis=1), 4).tolist(),
        'filter_edges_hz_p05_p50_p95': np.percentile(edges, [5, 50, 95], axis=0).round(4).tolist(),
    }
    rows, (sample, holdout) = evaluate(trials)
    summary = summarize(rows)
    sensitivity = {str(NOMINAL_HZ): summary[-2:]}
    for hz in rates[1:]:
        sensitivity[str(hz)] = summarize(evaluate(records[hz])[0])[-2:]
    save_json(LOCAL / 'by_trial.json', rows)
    save_json(LOCAL / 'sensitivity.json', sensitivity)
    save_json(LOCAL / 'audit.json', audit)
    draw(sample.time, sample.angle, sample.emg, holdout['current'], holdout['temporal'], HERE / 'held-out.png')
    with (HERE / 'results.csv').open('w', encoding='utf-8', newline='') as stream:
        writer = csv.DictWriter(stream, fieldnames=list(summary[0]), lineterminator='\n')
        writer.writeheader()
        writer.writerows(summary)
    # Deployment parameters are fitted separately after all held-out estimates.
    model = dict(source='https://doi.org/10.5281/zenodo.7946782', output=OUTPUT,
                 scale='per-trial per-muscle envelope p95', assumed_source_hz=NOMINAL_HZ,
                 training_hz=OUTPUT_HZ, offsets_s=OFFSETS, ridge=RIDGE)
    for method in ('current', 'temporal'):
        model[method] = fit(trials, method == 'temporal').round(12).tolist()
    save_json(HERE / 'model.json', model)
    predict_csv(HERE / 'example-input.csv', HERE / 'example-output.csv')
    print(json.dumps(audit, indent=2))
    print((HERE / 'results.csv').read_text(encoding='utf-8'))
    print('Trial metrics and source-rate sensitivity:', LOCAL)


if __name__ == '__main__':
    main()
