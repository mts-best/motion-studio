"""Prepare synchronized squat depth and EMG envelopes, entirely offline after download.

Mohr, M., Schön, T., von Tscharner, V., Nigg, B. (2018), Mendeley Data v1,
https://doi.org/10.17632/37wyv32y8j.1 (CC BY 4.0, https://creativecommons.org/licenses/by/4.0/).
Protocol: https://doi.org/10.3389/fphys.2018.00566, Figures 1 and 2.

Run python activity/prepare_mohr.py with NumPy, SciPy and curl. The first run
fetches a public archive (~695 MB) into build/emg-source. To use a manually
downloaded copy, save the complete v1 zip there as squats.zip before running.
Processing below creates a 60 Hz offline envelope for visualization. It does
not reproduce the original intermuscular coherence analysis.
"""
from __future__ import annotations

import hashlib
import io
import subprocess
from pathlib import Path
from zipfile import ZipFile, is_zipfile

import numpy as np
from scipy import signal
from scipy.io import loadmat


OUT = Path(__file__).resolve().parents[1] / "build" / "emg-source"
URL = "https://data.mendeley.com/public-api/zip/37wyv32y8j/download/1"
# From Mendeley v1's file manifest. Verify the MAT itself, independent of zip timestamps.
MAT_SIZE = 694_457_937
MAT_SHA256 = "01b447f26e365ff7ff84513852497ba380c740adb7b5acdc31e269bf79028a52"
FS = 2400
FPS = 60
BAND = signal.butter(4, [20, 450], "bandpass", fs=FS, output="sos")
ENVELOPE = signal.butter(4, 6, "lowpass", fs=FS, output="sos")
GONIO = signal.butter(4, 4, "lowpass", fs=FS, output="sos")


def read_archive(path: Path) -> np.ndarray:
    """Check the exact public data file before decoding. Never unpack third-party paths."""
    with ZipFile(path) as archive:
        member, = [f for f in archive.infolist() if Path(f.filename).name == "Raw_Data.mat"]
        if member.file_size != MAT_SIZE:
            raise ValueError("Unexpected Raw_Data.mat size")
        data = archive.read(member)
    if hashlib.sha256(data).hexdigest() != MAT_SHA256:
        raise ValueError("Raw_Data.mat SHA-256 differs from Mendeley Data v1")
    subjects = loadmat(io.BytesIO(data), variable_names=["raw_EMG"])["raw_EMG"]
    if subjects.shape != (1, 16):
        raise ValueError(f"Unexpected raw_EMG shape {subjects.shape}")
    return subjects[0]


def prepare_trial(x: np.ndarray, subject: int, trial: int) -> dict[str, np.ndarray]:
    """One row per sample. Trial numbers 1,2 are stable and 3 is on a BOSU."""
    if x.ndim != 2 or x.shape[1] != 3 or not np.isfinite(x).all():
        raise ValueError(f"Invalid channels for S{subject:02d} T{trial}")
    stride = FS // FPS
    emg = signal.sosfiltfilt(BAND, x[:, :2], axis=0)
    envelope = signal.sosfiltfilt(ENVELOPE, np.abs(emg), axis=0)[::stride]
    envelope = np.maximum(envelope, 0)
    volts = signal.sosfiltfilt(GONIO, x[:, 2])[::stride]
    low, high = np.percentile(volts, [2, 98])
    reference = np.percentile(envelope, 95, axis=0)
    if high <= low or np.any(reference <= 0):
        raise ValueError(f"Flat channel for S{subject:02d} T{trial}")

    # One fixed polarity for the dataset. Voltage troughs coincide with the
    # flexion phase (see protocol Fig. 2); there is no individual V/degree calibration.
    depth = np.clip((high - volts) / (high - low), 0, 1)
    n = len(volts)
    return {
        "subject": np.full(n, subject, dtype=np.int16),
        "trial": np.full(n, trial, dtype=np.int16),
        "t": np.arange(n) / FPS,
        "goniometer_v": volts,
        "depth": depth,
        # Relative to that muscle's own trial P95. Values may exceed 1, and
        # are neither MVC fractions nor directly comparable muscle forces.
        "vl": envelope[:, 0] / reference[0],
        "vm": envelope[:, 1] / reference[1],
        "vl_raw": envelope[:, 0],  # unnormalized envelope, not the raw waveform
        "vm_raw": envelope[:, 1],
    }


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    path = OUT / "squats.zip"
    if not path.exists():
        part = path.with_suffix(".part")
        if not is_zipfile(part):
            subprocess.run([
                "curl", "--fail", "--location", "--retry", "2", "--continue-at", "-",
                "--max-filesize", "750000000", "--output", str(part), URL,
            ], check=True)
        subjects = read_archive(part)
        part.replace(path)
    else:
        subjects = read_archive(path)
    trials = []
    for s, cells in enumerate(subjects, 1):
        if cells.shape != (3, 3):
            raise ValueError(f"Unexpected trial grid for S{s:02d}")
        # Only the first recording system, bipolar potential. Monopolar
        # potentials come from the same motion and aren't extra observations.
        for trial, x in enumerate(cells[0], 1):
            record = prepare_trial(x, s, trial)
            trials.append(record)
            print(f"S{s:02d} T{trial}: {len(x)} samples at {FS} Hz, {len(record['t'])} at {FPS} Hz")

    arrays = {k: np.concatenate([r[k] for r in trials]) for k in trials[0]}
    output = OUT / "mohr.npz"
    with output.with_suffix(".tmp").open("wb") as fp:
        np.savez_compressed(fp, **arrays)
    output.with_suffix(".tmp").replace(output)
    print(f"Saved {len(arrays['t'])} samples in {len(trials)} trials to {output}")


if __name__ == "__main__":
    main()
