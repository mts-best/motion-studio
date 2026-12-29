"""Plot an unseen participant's EMG envelopes and the separate barbell video."""
import argparse
import json
import math
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
from matplotlib import font_manager, pyplot as plt
from matplotlib.lines import Line2D
from matplotlib.patches import Rectangle
from matplotlib.ticker import MaxNLocator
import numpy as np


ROOT = Path(__file__).resolve().parents[1]
WIDTH, HEIGHT, DPI = 1600, 900, 100
INK, MUTED, GRID = "#112C40", "#415E70", "#DDE6EC"
VL, VM, MEASURED = "#007E7D", "#B94C10", "#61778C"


def read_series(section, fields, stop=None):
    """Use the supplied sample times and amplitudes without filtering or clipping."""
    t = np.asarray(section["time"], dtype=float)
    if (t.ndim != 1 or len(t) < 2 or not np.isfinite(t).all() or
            not np.isclose(t[0], 0) or np.any(np.diff(t) <= 0)):
        raise ValueError("Expected finite, increasing time in seconds starting at zero")
    if stop is not None and t[-1] + np.median(np.diff(t)) < stop - 1e-6:
        raise ValueError(f"Expected at least {stop:g} s of holdout data")
    keep = t <= (stop + 1e-7 if stop is not None else t[-1])
    out = {"time": t[keep]}
    for key in fields:
        y = np.asarray(section[key], dtype=float)
        if y.shape != t.shape or not np.isfinite(y).all():
            raise ValueError(f"Invalid shape or non-finite values in {key}")
        out[key] = y[keep]
    return out


def y_scale(*lines):
    """Start at zero for nonnegative data. Preserve outliers and negative values."""
    low = min(0.0, *(y.min() for y in lines))
    high = max(0.0, *(y.max() for y in lines))
    if low == high:
        high = 1.0
    ticks = MaxNLocator(nbins=4, steps=[1, 2, 2.5, 5, 10]).tick_values(low, high)
    bottom, top = ticks[0], ticks[-1]
    return (bottom, max(top, high + (high - low) * 0.035)), ticks


def draw(data, path):
    hold = data["holdout"]
    h = read_series(hold, ("truthVL", "truthVM", "vl", "vm"), stop=10)
    v = read_series(data["video"], ("vl", "vm", "forceVL", "forceVM"))
    duration = v["time"][-1]

    fonts = {f.name for f in font_manager.fontManager.ttflist}
    choices = ("Microsoft YaHei", "Noto Sans CJK SC", "PingFang SC", "Noto Sans SC", "SimHei")
    font = next((name for name in choices if name in fonts), None)
    if font is None:
        raise RuntimeError("Install a Chinese font such as Noto Sans CJK SC")
    plt.rcParams.update({"font.family": font, "axes.unicode_minus": False})
    fig = plt.figure(figsize=(WIDTH / DPI, HEIGHT / DPI), dpi=DPI, facecolor="#F1F5F7")

    def label(x, y, text, size=18, color=INK, bold=False, align="left"):
        fig.text(x / WIDTH, 1 - y / HEIGHT, text, ha=align, va="center", color=color,
                 weight="bold" if bold else "normal", fontsize=size * 72 / DPI)

    def panel(x, y, title, series, curves, scale, end, measured=False):
        fig.add_artist(Rectangle((x / WIDTH, 1 - (y + 269) / HEIGHT), 742 / WIDTH, 269 / HEIGHT,
                                 facecolor="white", edgecolor="none", zorder=-1))
        label(x + 23, y + 31, title, 21, bold=True)
        ax = fig.add_axes([(x + 70) / WIDTH, 1 - (y + 225) / HEIGHT, 632 / WIDTH, 162 / HEIGHT])
        limits, ticks = scale
        ax.set(xlim=(0, end), ylim=limits, yticks=ticks)
        ax.set_yticklabels([f"{value:g}" for value in ticks])
        times = [*np.arange(0, end - 0.7, 2), end]
        ax.set_xticks(times, [f"{t:g}" for t in times[:-1]] + [f"{end:.2f}".rstrip("0").rstrip(".") + " s"])
        ax.tick_params(axis="both", colors=MUTED, length=0, labelsize=11.5, pad=7)
        ax.spines[:].set_visible(False)
        ax.grid(axis="y", color=GRID, linewidth=0.8)
        ax.set_axisbelow(True)
        for i, (key, name, color) in enumerate(curves):
            is_truth = measured and i == 0
            style = dict(color=color, lw=1.45 if is_truth else 2.15, solid_capstyle="round")
            if is_truth:
                ax.fill_between(series["time"], 0, series[key], color=color, alpha=0.10, lw=0)
            ax.plot(series["time"], series[key], **style)
            left = x + 742 - (222 if measured else 162) + i * (108 if measured else 77)
            fig.add_artist(Line2D([left / WIDTH, (left + 28) / WIDTH], [1 - (y + 31) / HEIGHT] * 2,
                                  transform=fig.transFigure, **style))
            label(left + 36, y + 31, name, 17, MUTED)

    subject, trial = hold["subject"], hold["trial"]
    label(48, 50, "深蹲中的股外侧肌与股内侧肌", 36, bold=True)
    label(1552, 53, "VL  股外侧肌       VM  股内侧肌", 19, MUTED, align="right")
    label(48, 115, "01   留出受试者的肌电包络对比", 24, bold=True)
    label(1552, 116, f"受试者 {subject} 的所有试次均未参与训练    /    试次 {trial}，前 10 秒",
          18, MUTED, align="right")
    scale = y_scale(h["vl"], h["vm"], h["truthVL"], h["truthVM"])
    for x, title, muscle, color in [(48, "股外侧肌  VL", "vl", VL), (810, "股内侧肌  VM", "vm", VM)]:
        panel(x, 147, title + "   ·   相对活动", h,
              [("truth" + muscle.upper(), "实测", MEASURED), (muscle, "预测", color)],
              scale, 10, measured=True)

    label(48, 459, "02   杠铃深蹲视频", 24, bold=True)
    label(1552, 460, f"全长 {duration:.2f} 秒    /    无同步肌电记录    /    OpenSim 假设杠铃重 20 kg",
          18, MUTED, align="right")
    panel(48, 491, "由视频膝角预测的相对活动", v, [("vl", "VL", VL), ("vm", "VM", VM)],
          y_scale(v["vl"], v["vm"]), duration)
    panel(810, 491, "OpenSim 估计的右腿肌肉拉力（N）", v,
          [("forceVL", "VL", VL), ("forceVM", "VM", VM)],
          y_scale(v["forceVL"], v["forceVM"]), duration)
    label(48, 806, "每块肌肉的实测包络以本试次第 95 百分位为 1，可超过 1。预测沿用该尺度，不能直接换算为力。右下图的平顶表示拉力达到模型上限。",
          18, INK)
    label(48, 852, "肌电来源    Mohr 等（2018），经处理    /    doi.org/10.17632/37wyv32y8j.1    /    CC BY 4.0",
          16, MUTED)
    path.parent.mkdir(parents=True, exist_ok=True)
    fig.savefig(path, dpi=DPI)
    plt.close(fig)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=Path, default=ROOT / "build/emg-source/plot.json")
    parser.add_argument("--out", type=Path, default=ROOT.parent / "outputs/motion-studio-v3/result.png")
    args = parser.parse_args()
    draw(json.loads(args.input.read_text(encoding="utf-8-sig")), args.out)
    print(args.out)
