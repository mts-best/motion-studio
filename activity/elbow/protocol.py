"""Read only flexion/extension trials from Zenodo 7946782. No extraction."""
from dataclasses import dataclass
from hashlib import sha256
from pathlib import Path
import re
import shutil
from urllib.request import urlopen
from zipfile import ZipFile

import numpy as np
from scipy.signal import butter, sosfiltfilt, welch

LOCAL = Path(__file__).resolve().parents[2] / 'build' / 'elbow'
URL = 'https://zenodo.org/api/records/7946782/files/EMG%20elbow%20dataset.zip/content'
SHA256 = 'f4864d6c055313bd0df80fdb244f8ab2a157a1ae93c891dc5aba7cc567d4c53b'
NOMINAL_HZ = 1024  # Inferred from paired spectra, not a recorded timestamp.
OUTPUT_HZ = 15
LOAD_LB = {'0': 0, '1360': 3, '2270': 5}
FLEX = re.compile(r'subject (\d+)/(\d+)_flex_(train|test)_(\d+)\.txt')


def archive():
    LOCAL.mkdir(parents=True, exist_ok=True)
    path = LOCAL / 'dataset.zip'
    candidate = path if path.exists() else path.with_suffix('.part')
    if candidate != path:
        with urlopen(URL, timeout=180) as response, candidate.open('wb') as out:
            shutil.copyfileobj(response, out)
    digest = sha256()
    with candidate.open('rb') as stream:
        for block in iter(lambda: stream.read(1024**2), b''):
            digest.update(block)
    if digest.hexdigest() != SHA256:
        raise ValueError(f'Unexpected dataset checksum for {candidate}. Check the original archive.')
    if candidate != path:
        candidate.replace(path)
    return path


def identity(name):
    match = FLEX.fullmatch(name)
    if not match:
        return None
    directory, subject, split, grams = match.groups()
    if subject != directory or grams not in LOAD_LB:
        raise ValueError('Unexpected flexion trial name')
    return int(subject), split, LOAD_LB[grams]


def signals(rows):
    if rows.ndim != 2 or rows.shape[1] != 5 or not np.isfinite(rows).all():
        raise ValueError('Expected five finite, aligned columns. Do not drop or impute rows.')
    # Flexion only. The first two columns are raw sEMG and only used for audit.
    return rows[:, 4], rows[:, 2:4]  # IMU degrees, filtered biceps then triceps


def raw_trials(path):
    with ZipFile(path) as z:
        entries = [(identity(n), n) for n in z.namelist() if identity(n) is not None]
        expected = {(p, s, lb) for p in range(1, 11) for s in ('train', 'test') for lb in (0, 3, 5)}
        if len(entries) != len(expected) or {key for key, _ in entries} != expected:
            raise ValueError('Expected exactly six unique flexion files for each of ten people')
        for key, name in sorted(entries):
            with z.open(name) as stream:
                rows = np.loadtxt(stream)
            signals(rows)
            yield key, rows


def filter_edges(rows):
    """Check the candidate clock using raw/filtered power, never the labels' correlation."""
    freq, power = welch(rows[:, :4], fs=NOMINAL_HZ, nperseg=8192, axis=0)
    gain = 10 * np.log10(power[:, 2:] / power[:, :2])

    def crossing(db, low, high, direction):
        mask = (freq >= low) & (freq <= high)
        f, y = freq[mask], (db[mask] + 3) * direction
        hits = np.flatnonzero((y[:-1] <= 0) & (y[1:] > 0))
        if not len(hits):
            raise ValueError('Cannot verify the expected filter edge')
        i = hits[0]
        return np.interp(0, y[i:i+2], f[i:i+2])

    return [(crossing(db, 8, 13, 1), crossing(db, 509, 512, -1)) for db in gain.T]


@dataclass
class Trial:
    subject: int
    split: str
    lb: int
    time: np.ndarray
    angle: np.ndarray
    emg: np.ndarray


def prepare(key, rows, hz=NOMINAL_HZ):
    angle, filtered = signals(rows)
    # One time origin for angle and targets. No lag fitted to held-out EMG.
    source = np.arange(len(rows)) / hz
    time = np.arange(int(source[-1] * OUTPUT_HZ) + 1) / OUTPUT_HZ
    sos = butter(4, 4, btype='lowpass', fs=hz, output='sos')
    env = np.maximum(sosfiltfilt(sos, np.abs(filtered), axis=0), 0)
    p95 = np.percentile(env, 95, axis=0)
    if (p95 <= 0).any():
        raise ValueError('Degenerate EMG channel')
    emg = np.column_stack([np.interp(time, source, ch) for ch in (env / p95).T])
    return Trial(*key, time, np.interp(time, source, angle), emg)
