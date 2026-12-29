"""Controlled virtual cameras on saved motion templates. No raw positions are exported."""
import argparse
import csv
import io
import json
import os
from pathlib import Path

os.environ.setdefault("QT_QPA_PLATFORM", "offscreen")
import numpy as np
from Pose2Sim import __version__
from Pose2Sim.common import weighted_triangulation, reprojection

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
TARGETS = ("squat", "barRow", "shoulderPress")
# Each row is an elbow or knee with two adjacent landmarks, kept on the same side.
CHAINS = ((11, 13, 15), (12, 14, 16), (23, 25, 27), (24, 26, 28))
SEED = 508341


def templates():
    """Use exactly the same input points for nominal and one-frame-late tests."""
    data, masked = [], []
    clips = frames = detected = 0
    for manifest, batch in (("trials", "real-tools"), ("fitness", "fitness26")):
        rows = json.loads((ROOT / "test/real-video" / (manifest + ".json")).read_text("utf8"))
        for row in rows:
            if row["exercise"] not in TARGETS:
                continue
            path = ROOT / "build" / batch / row["batch"] / row["id"] / "record.json"
            d = json.loads(path.read_text("utf8"))
            seq = d["frames"]
            n = sum(f["w"] is not None for f in seq)
            if (d["kind"], d["version"], d["name"], d["exercise"], d["fps"], len(seq), n) != (
                "motion-studio", 1, row["id"], row["exercise"], 15, row["frames"], row["detected"]
            ):
                raise ValueError("Unexpected pose recording: " + row["id"])
            clips += 1
            frames += len(seq)
            detected += n
            for i, (a, b) in enumerate(zip(seq, seq[1:])):
                if abs(b["t"] - a["t"] - 1 / 15) > 1e-6:
                    raise ValueError("Nonuniform frame times")
                if not a["w"] or not b["w"]:
                    continue
                for chain in CHAINS:
                    for j in chain:
                        points = (a["w"][j], b["w"][j])
                        if min(p["visibility"] for p in points) < .45:
                            data.append(np.full((2, 3), np.nan))
                        else:
                            data.append([[p[k] for k in ("x", "y", "z")] for p in points])
                        masked.append(i % 30 in range(12, 18))
    if (clips, frames, detected) != (7, 1317, 1295):
        raise ValueError("Expected the frozen seven-clip cohort")
    print(f"{clips} clips, {frames} frames, {detected} detected")
    xyz = np.asarray(data)
    return xyz[:, 0], xyz[:, 1], np.asarray(masked)


def camera(yaw):
    # 1280 x 960 pinhole, metres, image y down. All optical axes intersect at the origin.
    s, c = np.sin(np.deg2rad(yaw)), np.cos(np.deg2rad(yaw))
    extrinsic = np.array([[c, 0, -s, 0], [0, 1, 0, 0], [s, 0, c, 4.]])
    return np.array([[1000, 0, 640], [0, 1000, 480], [0, 0, 1]]) @ extrinsic


def project(points, p):
    y = points @ p[:, :3].T + p[:, 3]
    image = y[:, :2] / y[:, 2:]
    if np.any(y[:, 2] <= 0) or np.any((image < 0) | (image >= [1280, 960])):
        raise ValueError("Template outside virtual field of view")
    return image


def solve(matrices, pixels):
    # Require two distinct camera centres in this calibrated, fixed-radius rig.
    if len(matrices) < 2 or len({p.tobytes() for p in matrices}) < 2:
        return None
    q = weighted_triangulation(matrices, *pixels.T, np.ones(len(matrices)))
    if not np.isfinite(q).all() or any(p[2] @ q <= 0 for p in matrices):
        return None
    predicted = np.array(reprojection(matrices, q)).T
    return q[:3], np.linalg.norm(predicted - pixels, axis=1).mean()


def angles(points):
    chains = points.reshape(-1, 3, 3)
    u, v = chains[:, 0] - chains[:, 1], chains[:, 2] - chains[:, 1]
    return np.degrees(np.arctan2(np.linalg.norm(np.cross(u, v), axis=1), (u * v).sum(axis=1)))


def quantile(values, p=.5):
    if not len(values):
        return ""
    return f"{np.quantile(values, p):.6f}"


def experiment():
    truth, late, masked = templates()
    valid = np.isfinite(truth).all(axis=1)
    reference = angles(truth)
    # Same random perturbation per template, axis and camera slot across all scenarios.
    noise = np.random.default_rng(SEED).normal(0, 2., (len(truth), 3, 2))
    scenarios = [
        # name, camera yaws, noise, second camera offset by one frame, hide second camera
        ("single", (0,), True, False, False),
        ("clean60", (0, 60), False, False, False),
        ("narrow5", (0, 5), True, False, False),
        ("wide60", (0, 60), True, False, False),
        ("late60", (0, 60), True, True, False),
        ("blocked2", (0, 60), True, False, True),
        ("blocked3", (0, 60, -60), True, False, True),
        ("full3", (0, 60, -60), True, False, False),
    ]
    for name, views, noisy, lag, block in scenarios:
        matrices = [camera(yaw) for yaw in views]
        pixels = np.stack([project(late if lag and j == 1 else truth, p)
                           for j, p in enumerate(matrices)], axis=1)
        if noisy:
            pixels += noise[:, :len(views)]
        if block:
            pixels[masked, 1] = np.nan
        est = np.full_like(truth, np.nan)
        reproj = []
        for i in np.flatnonzero(valid):
            seen = np.isfinite(pixels[i]).all(axis=1)
            result = solve([p for j, p in enumerate(matrices) if seen[j]], pixels[i, seen])
            if result is not None:
                est[i], residual = result
                reproj.append(residual)
        distances = np.linalg.norm(est - truth, axis=1) * 1000
        errors = np.abs(angles(est) - reference)
        dist = distances[np.isfinite(distances)]
        deg = errors[np.isfinite(errors)]
        yield [name, int(valid.sum()), len(dist), quantile(dist), quantile(dist, .9),
               quantile(reproj), int(np.isfinite(reference).sum()), len(deg), quantile(deg),
               quantile(deg, .9)]


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true", help="Regenerate the anonymous summary")
    args = parser.parse_args()
    if __version__ != "0.10.51":
        raise RuntimeError("Expected Pose2Sim 0.10.51")
    stream = io.StringIO()
    writer = csv.writer(stream, lineterminator="\n")
    writer.writerow(["scenario", "points", "solved", "median_mm", "p90_mm", "reproj_px",
                     "angles", "estimated", "median_deg", "p90_deg"])
    writer.writerows(experiment())
    output = stream.getvalue()
    print(output)
    target = HERE / "summary.csv"
    if args.write:
        target.write_text(output, encoding="utf8", newline="\n")
    elif target.read_text(encoding="utf8") != output:
        raise RuntimeError("Different summary. Check the cohort, dependencies and rounding.")
