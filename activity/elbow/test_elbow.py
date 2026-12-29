"""Small fixtures only. No network, archive or personal files needed."""
import csv
from pathlib import Path
import tempfile
import unittest
from zipfile import ZipFile

import numpy as np

from elbow import HERE, OUTPUT, features, fit, predict, predict_csv
from protocol import Trial, identity, prepare, raw_trials, signals
from run import evaluate, folds, metrics, summarize


class ElbowTest(unittest.TestCase):
    def test_flex_only_and_channel_order(self):
        self.assertEqual(identity('subject 1/1_flex_train_0.txt'), (1, 'train', 0))
        self.assertEqual(identity('subject 10/10_flex_test_1360.txt'), (10, 'test', 3))
        self.assertEqual(identity('subject 3/3_flex_test_2270.txt'), (3, 'test', 5))
        self.assertIsNone(identity('subject 1/1_pronsup_test_0.txt'))
        self.assertIsNone(identity('subject 2/subject_info.txt'))
        with self.assertRaises(ValueError):
            identity('subject 3/2_flex_test_0.txt')
        rows = np.array([[91., 92., 3., 4., 12.], [81., 82., 7., 8., 105.]])
        angle, emg = signals(rows)
        np.testing.assert_equal(angle, [12, 105])
        np.testing.assert_equal(emg, [[3, 4], [7, 8]])
        rows[0, 2] = np.nan
        with self.assertRaises(ValueError):
            signals(rows)
        with self.assertRaises(ValueError):
            signals(rows[:, :4])

    def test_incomplete_inventory(self):
        with tempfile.TemporaryDirectory() as d:
            path = Path(d) / 'missing.zip'
            with ZipFile(path, 'w') as z:
                z.writestr('subject 1/1_flex_test_0.txt', '0 0 1 1 20')
            with self.assertRaises(ValueError):
                list(raw_trials(path))

    def test_aligned_envelopes_and_scale(self):
        t = np.arange(2049) / 1024
        a = 20 + 40 * t
        rows = np.column_stack([0*t, 0*t, 1+t, 3-t, a])
        first = prepare((1, 'test', 0), rows)
        np.testing.assert_allclose(first.angle, 20 + 40 * first.time)
        self.assertEqual(first.time[-1], 2)
        self.assertGreater(first.emg[-1, 0], first.emg[0, 0])
        self.assertLess(first.emg[-1, 1], first.emg[0, 1])
        rows[:, 2:4] *= [3, 7]
        other = prepare((1, 'test', 5), rows)
        np.testing.assert_allclose(first.emg, other.emg, atol=1e-7)
        self.assertGreater(first.emg.max(), 1)

    def test_subject_exclusion_and_no_label_leak(self):
        t = np.arange(31) / 15
        trials = [Trial(i, s, lb, t, 30 + 15*t, np.column_stack([t + i, 2-t]))
                  for i in range(1, 11) for s in ('test', 'train') for lb in (0, 3, 5)]
        seen = []
        for train, test in folds(trials):
            self.assertEqual((len(train), len(test)), (54, 6))
            self.assertEqual(len({x.subject for x in test}), 1)
            self.assertTrue({x.subject for x in test}.isdisjoint(x.subject for x in train))
            seen.extend(id(x) for x in test)
        self.assertCountEqual(seen, map(id, trials))
        before, (_, first) = evaluate(trials)
        self.assertEqual(len(before), 120)
        for x in trials:
            if x.subject == 1:
                x.emg[:] = 99
        _, (_, changed) = evaluate(trials)
        for model in ('current', 'temporal'):
            np.testing.assert_equal(first[model], changed[model])
        self.assertEqual(len(summarize(before)), 8)
        with self.assertRaises(ValueError):
            fit([], True)
        trials[0].emg = trials[0].emg[:, :1]
        with self.assertRaises(ValueError):
            fit(trials, True)

    def test_current_and_temporal_inputs(self):
        t = np.arange(17) / 10
        a = 15 + 80 * np.sin(t)**2
        b = a.copy()
        b[6] += 15
        np.testing.assert_equal(features(t, a, False)[4], features(t, b, False)[4])
        self.assertFalse(np.allclose(features(t, a)[4], features(t, b)[4]))
        np.testing.assert_allclose(features(t + 12, a), features(t, a), atol=1e-12)
        for bad in ([0, 0], [0, 3], [0, np.nan]):
            with self.assertRaises(ValueError):
                features(bad, [10, 20])
        with self.assertRaises(ValueError):
            predict(t, a, np.zeros((4, 1)))

    def test_distinct_channels_and_degenerate_correlation(self):
        y = np.array([[0, 1], [1, 0], [1, 1]], float)
        self.assertAlmostEqual(metrics(y, y)['difference_r'], 1)
        self.assertAlmostEqual(metrics(y, y[:, ::-1])['difference_r'], -1)
        flat = metrics(y, np.ones_like(y))
        self.assertIsNone(flat['difference_r'])
        self.assertAlmostEqual(flat['difference_mae'], flat['difference_zero_mae'])
        row = summarize([dict(subject=1, lb=0, model='current', split='test', **flat)])[0]
        self.assertEqual(row['difference_r_n'], 0)
        self.assertEqual(row['difference_mae_n'], 1)

    def test_csv_example(self):
        with tempfile.TemporaryDirectory() as d:
            out = Path(d) / 'out.csv'
            predict_csv(HERE / 'example-input.csv', out)
            self.assertEqual(out.read_bytes().replace(b'\r\n', b'\n'),
                             (HERE / 'example-output.csv').read_bytes().replace(b'\r\n', b'\n'))
            with out.open() as f:
                self.assertEqual(tuple(next(csv.reader(f))), OUTPUT)
            with self.assertRaises(ValueError):
                predict_csv(out, Path(d) / 'again.csv')


if __name__ == '__main__':
    unittest.main()
