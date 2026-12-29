"""Read lower-limb joint angles from OpenCap / OpenSim coordinate motion files."""
from __future__ import annotations

import argparse
import json
import math
import re
from pathlib import Path

JOINTS = {"hip": "hip_flexion", "knee": "knee_angle", "ankleJoint": "ankle_angle"}
SIDES = {"right": "r", "left": "l"}


def _coordinate(label):
    # OpenSim can write state paths alongside speeds and other variables.
    if label.startswith("/") and label.endswith("/value"):
        return label.split("/")[-2]
    return label


def _rows(path, units):
    header = {}
    columns = ["time"] + [f"{joint}_{side}" for side in SIDES.values() for joint in JOINTS.values()]
    with Path(path).open(encoding="utf-8-sig") as stream:
        lines = enumerate(stream, 1)
        for _, line in lines:
            if line.strip().lower() == "endheader":
                break
            pair = re.fullmatch(r"(inDegrees|nRows|nColumns)\s*=\s*(\S+)", line.strip(), re.I)
            if pair:
                header[pair[1].lower()] = pair[2].lower()
        else:
            raise ValueError("Missing endheader in coordinate file")
        if units is None:
            units = {"yes": "deg", "no": "rad"}.get(header.get("indegrees"))
        if units not in ("deg", "rad"):
            raise ValueError("Specify --units deg or rad when inDegrees is unknown")

        labels = next((line.split() for _, line in lines if line.strip()), [])
        names = [_coordinate(label) for label in labels]
        if "ncolumns" in header and int(header["ncolumns"]) != len(names):
            raise ValueError("nColumns does not match the coordinate labels")
        for name in columns:
            if names.count(name) != 1:
                raise ValueError(f"Missing or duplicate coordinate: {name}")
        indices = [names.index(name) for name in columns]
        rows = []
        for number, line in lines:
            cells = line.split()
            if not cells:
                continue
            if len(cells) != len(names):
                raise ValueError(f"Line {number}: expected {len(names)} columns, got {len(cells)}")
            try:
                row = [float(cells[i]) for i in indices]
            except ValueError as exc:
                raise ValueError(f"Line {number}: invalid number") from exc
            if not all(map(math.isfinite, row)):
                raise ValueError(f"Line {number}: non-finite time or angle")
            if rows and row[0] <= rows[-1][0]:
                raise ValueError(f"Line {number}: time must increase strictly")
            rows.append(row)
    if "nrows" in header and int(header["nrows"]) != len(rows):
        raise ValueError("nRows does not match the actual row count")
    if len(rows) < 2:
        raise ValueError("At least two coordinate samples are required")
    return rows, units


def _resample(rows, hz):
    if not math.isfinite(hz) or hz <= 0:
        raise ValueError("hz must be finite and positive")
    start, stop = rows[0][0], rows[-1][0]
    intervals = (stop - start) * hz
    if not math.isfinite(intervals) or intervals > 2_000_000:
        raise ValueError("Requested more than two million intervals")
    n = math.floor(intervals + 1e-8)  # allow for rounded .mot end times
    if n < 1:
        raise ValueError("Trial shorter than one requested sample interval")
    j = 1
    for i in range(n + 1):
        t = min(start + i / hz, stop)
        while rows[j][0] < t:
            j += 1
        a, b = rows[j - 1], rows[j]
        weight = (t - a[0]) / (b[0] - a[0])
        yield [t] + [x + (y - x) * weight for x, y in zip(a[1:], b[1:])]


def read_mot(path, hz=None, *, knee_sign="flexion", units=None):
    """Return time in seconds, each side and bilateral arithmetic means in degrees.

    knee_sign identifies the positive direction in the input model. Output is
    always positive for hip/knee flexion and ankle dorsiflexion.
    """
    if knee_sign not in ("flexion", "extension"):
        raise ValueError("knee_sign must be flexion or extension")
    rows, source_units = _rows(path, units)
    meta = {"inputRows": len(rows), "inputUnits": source_units, "positiveKneeInput": knee_sign,
            "angleUnits": "deg", "timeUnits": "s", "resampleHz": hz}
    if hz is not None:
        rows = _resample(rows, hz)
    times, *angles = zip(*rows)
    result = {"time": list(times), "meta": meta}
    factor = math.degrees(1) if source_units == "rad" else 1.0
    for i, side in enumerate(SIDES):
        result[side] = {}
        for j, joint in enumerate(JOINTS):
            scale = -factor if joint == "knee" and knee_sign == "extension" else factor
            result[side][joint] = [v * scale for v in angles[i * len(JOINTS) + j]]
    for joint in JOINTS:
        result[joint] = [(r + l) / 2 for r, l in zip(result["right"][joint], result["left"][joint])]
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path)
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--hz", type=float, help="optional linear resampling rate")
    parser.add_argument("--units", choices=("deg", "rad"), help="override inDegrees")
    parser.add_argument("--knee-sign", choices=("flexion", "extension"), default="flexion",
                        help="positive direction of knee_angle in the input model")
    args = parser.parse_args()
    if args.input.resolve() == args.out.resolve():
        parser.error("Choose a different output path")
    try:
        data = read_mot(args.input, args.hz, knee_sign=args.knee_sign, units=args.units)
        encoded = json.dumps(data, ensure_ascii=False, allow_nan=False, separators=(",", ":"))
        args.out.parent.mkdir(parents=True, exist_ok=True)
        args.out.write_text(encoded + "\n", encoding="utf-8")
    except (OSError, ValueError) as exc:
        parser.error(str(exc))
    print(f"{len(data['time'])} frames, {data['time'][0]:g} to {data['time'][-1]:g} s -> {args.out}")


if __name__ == "__main__":
    main()
