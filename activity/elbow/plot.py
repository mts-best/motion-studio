"""Compare measured and predicted sEMG on the first held-out unloaded test trial."""
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
from matplotlib import pyplot as plt
from matplotlib.ticker import MaxNLocator
import numpy as np


def draw(time, elbow_deg, observed, baseline, temporal, out):
    """Plot up to 12 s on the supplied time axis, with biceps and triceps in columns 0 and 1."""
    t, angle, emg, base, pred = (
        np.asarray(a, dtype=float) for a in (time, elbow_deg, observed, baseline, temporal)
    )
    if t.ndim != 1 or t.size < 2 or not np.isfinite(t).all() or (np.diff(t) <= 0).any():
        raise ValueError("Expected increasing sample times in seconds")
    if angle.shape != t.shape or any(a.shape != (t.size, 2) for a in (emg, base, pred)):
        raise ValueError("Expected one elbow angle and two channels per sample")
    keep = t <= t[0] + 12 + 1e-7
    t, angle, emg, base, pred = (a[keep] for a in (t, angle, emg, base, pred))
    if t.size < 2 or not all(np.isfinite(a).all() for a in (angle, emg, base, pred)):
        raise ValueError("Expected finite observations and predictions in the displayed interval")

    ink, muted, grid = "#19354A", "#465F70", "#DFE6EC"
    with plt.rc_context({"font.family": "DejaVu Sans", "font.size": 10, "text.color": ink,
                         "axes.labelcolor": muted, "xtick.color": muted, "ytick.color": muted}):
        fig, axes = plt.subplots(3, 1, sharex=True, figsize=(11, 7.2),
                                 height_ratios=[.8, 1, 1], facecolor="white")
        try:
            fig.subplots_adjust(left=.085, right=.97, top=.805, bottom=.17, hspace=.50)
            fig.text(.035, .941, "Elbow flexion and extension", fontsize=18, weight="bold")
            fig.text(.035, .895, "First held-out participant   ·   Unloaded test trial   ·   15 Hz",
                     fontsize=11, color=muted)
            fig.text(.97, .895, "Model input limited to IMU elbow angle", ha="right", color=muted)

            for ax, title, unit in zip(axes, ("A   Elbow angle", "B   Biceps brachii", "C   Triceps brachii"),
                                       ("Degrees", "Relative sEMG", "Relative sEMG")):
                ax.set_title(title, loc="left", fontsize=11, weight="bold", color=ink, pad=8)
                ax.set_ylabel(unit, labelpad=10)
                ax.yaxis.set_major_locator(MaxNLocator(nbins=4, steps=[1, 2, 2.5, 5, 10]))
                ax.tick_params(length=0, pad=6)
                ax.spines[:].set_visible(False)
                ax.set_axisbelow(True)
                ax.grid(axis="y", color=grid, linewidth=.75)
                ax.grid(axis="x", color=grid, linewidth=.5, alpha=.65)

            axes[0].plot(t, angle, color=ink, lw=1.9)
            axes[0].margins(y=.1)
            low = min(0., emg.min(), base.min(), pred.min())
            high = max(1., emg.max(), base.max(), pred.max())
            pad = .06 * (high - low)
            for j, ax in enumerate(axes[1:]):
                ax.set_ylim(low - pad, high + pad)
                ax.fill_between(t, 0, emg[:, j], color=ink, alpha=.08, linewidth=0)
                ax.plot(t, emg[:, j], color=ink, lw=1.45, label="Observed sEMG")
                ax.plot(t, base[:, j], color="#C85416", lw=1.65, ls=(0, (4, 2.5)), label="Current-angle baseline")
                ax.plot(t, pred[:, j], color="#008479", lw=1.9, label="Temporal model")
            axes[1].legend(loc="lower right", bbox_to_anchor=(1, 1.015), borderaxespad=0,
                           ncols=3, frameon=False, handlelength=2.8, columnspacing=1.5)
            axes[-1].set_xlim(t[0], t[-1])
            axes[-1].xaxis.set_major_locator(MaxNLocator(nbins=8, steps=[1, 2, 2.5, 5, 10]))
            axes[-1].set_xlabel("Trial time (s)", labelpad=6)
            fig.text(.035, .054, "Each sEMG channel is normalized by its own 95th percentile "
                     "over the full trial. Values can exceed 1.", fontsize=9.5)
            fig.text(.035, .022, "Toro-Ossaba & Tejada (2023)   ·   EMG elbow dataset   ·   "
                     "doi.org/10.5281/zenodo.7946782   ·   CC BY 4.0", fontsize=9, color=muted)
            out = Path(out)
            out.parent.mkdir(parents=True, exist_ok=True)
            fig.savefig(out, dpi=160)
        finally:
            plt.close(fig)
