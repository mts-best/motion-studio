"""Run at repository root using python -B -m unittest discover -s opencap."""
import hashlib
import json
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

from opencap.import_mot import read_mot

ROOT = Path(__file__).resolve().parents[1]
SAMPLE = ROOT / "build/opencap-source/squats1_videoAndMocap.mot"
FIXTURE = """Coordinates
inDegrees = no
nRows=2
nColumns=8
endheader
time knee_angle_r_beta hip_flexion_l /jointset/knee_r/knee_angle_r/value ankle_angle_r hip_flexion_r knee_angle_l ankle_angle_l
4 99 0.3 -0.1 0 0.2 0.1 -0.2
4.75 99 0.6 0.3 0.3 0.4 0.2 0.2
"""


class TestImport(unittest.TestCase):
    def read_fixture(self, text=FIXTURE, **options):
        with TemporaryDirectory() as temp:
            path = Path(temp) / "trial.mot"
            path.write_text(text, encoding="utf-8-sig")
            return read_mot(path, **options)

    def test_units_names_and_signed_angles(self):
        data = self.read_fixture()
        self.assertAlmostEqual(data["right"]["knee"][0], -5.729577951)
        self.assertAlmostEqual(data["knee"][0], 0)
        self.assertAlmostEqual(data["hip"][0], 14.323944878)
        self.assertAlmostEqual(data["ankleJoint"][0], -5.729577951)
        self.assertNotIn("ankle", data)

    def test_resample_without_extrapolation(self):
        data = self.read_fixture(hz=2, units="deg", knee_sign="extension")
        self.assertEqual(data["time"], [4, 4.5])
        self.assertAlmostEqual(data["right"]["ankleJoint"][1], 0.2)
        self.assertAlmostEqual(data["knee"][1], -1/6)

    def test_reject_bad_input(self):
        for old, new, message in [
            ("inDegrees", "unknown", "units"),
            ("4.75", "4", "increase"),
            ("0.3", "nan", "non-finite"),
            ("hip_flexion_l", "other", "hip_flexion_l"),
            ("knee_angle_r_beta", "knee_angle_r", "duplicate"),
            ("nRows=2", "nRows=3", "nRows"),
            ("nColumns=8", "nColumns=7", "nColumns"),
            ("endheader", "unknown", "endheader"),
            ("4 99", "4", "columns"),
        ]:
            with self.subTest(old=old), self.assertRaisesRegex(ValueError, message):
                self.read_fixture(FIXTURE.replace(old, new))
        for hz in (0, -1, float("nan"), float("inf")):
            with self.subTest(hz=hz), self.assertRaisesRegex(ValueError, "hz"):
                self.read_fixture(hz=hz)

    def test_project_gait2392(self):
        source = ROOT / "biomechanics"
        reference = json.loads((source / "ik.json").read_text(encoding="utf-8"))
        got = read_mot(source / "squat-ik.mot", knee_sign="extension")
        for field in ("time", "hip", "knee", "ankleJoint"):
            self.assertEqual(len(got[field]), len(reference[field]))
            err = max(abs(x - y) for x, y in zip(got[field], reference[field]))
            self.assertLess(err, 1e-6, field)

    @unittest.skipUnless(SAMPLE.exists(), "Optional OpenCap example, see opencap/README.md")
    def test_official_squat(self):
        self.assertEqual(hashlib.sha256(SAMPLE.read_bytes()).hexdigest(),
                         "2ac8d4f9e0ea31cef3ff4075e9b4433501055099171feda907fa9f1b21c09257")
        got = read_mot(SAMPLE)
        self.assertEqual(len(got["time"]), 801)
        self.assertAlmostEqual(got["right"]["knee"][0], 3.44973251)
        self.assertAlmostEqual(got["left"]["knee"][0], 3.99765482)
        self.assertAlmostEqual(max(got["knee"]), 87.438917795)
        self.assertEqual(read_mot(SAMPLE, hz=15)["time"], [i / 15 for i in range(121)])


if __name__ == "__main__":
    unittest.main()
