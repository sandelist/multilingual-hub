#!/usr/bin/env python3
"""Rebuild the downloadable four-panel word-or-term figure without changing its data."""

from pathlib import Path

import matplotlib.pyplot as plt
import pandas as pd
from matplotlib.font_manager import FontProperties


ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "source_data/plot6_keywords.csv"
OUTPUT = ROOT / "dist/figures"
OUTPUT.mkdir(parents=True, exist_ok=True)

data = pd.read_csv(DATA).sort_values(["panel_order", "row_order"])
assert len(data) == 20
assert data.groupby(["platform", "language"]).size().eq(5).all()
assert data.matching_records_n.ge(300).all()

panels = [
    ("Press releases", "Portuguese", "Press releases: Portuguese versions", .045, .245, .44, .50, 100, [0, 25, 50, 75, 100]),
    ("Press releases", "English", "Press releases: English versions", .535, .735, .93, .50, 70, [0, 25, 50, 70]),
    ("Facebook", "Portuguese", "Facebook: Portuguese in post text", .045, .245, .44, .095, 12, [0, 4, 8, 12]),
    ("Facebook", "English", "Facebook: English in post text", .535, .735, .93, .095, 65, [0, 20, 40, 60]),
]

plt.rcParams.update({"font.family": "Arial", "svg.fonttype": "none"})
cjk = FontProperties(fname="/System/Library/Fonts/PingFang.ttc")
navy, blue, orange, muted, grid = "#24313D", "#355F82", "#D57C1C", "#66727E", "#DDE4E9"
fig = plt.figure(figsize=(20, 11.25), facecolor="white")
fig.text(
    .045, .945,
    "Words or terms in Chinese text associated with higher Portuguese/English visibility, 2018–2025",
    fontsize=25, weight="bold", color=navy,
)
fig.text(
    .045, .900,
    "Press releases: corresponding versions. Facebook: substantive text in the same post. Each term appears in at least 300 items.",
    fontsize=13.5, color=muted,
)

for platform, language, heading, label_x, plot_x, value_x, bottom, xmax, ticks in panels:
    subset = data[(data.platform == platform) & (data.language == language)].sort_values("row_order")
    assert len(subset) == 5
    baseline = float(subset.platform_overall_rate_pct.iloc[0])
    top = bottom + .255
    fig.text(label_x, top + .074, heading, fontsize=17, weight="bold", color=navy)
    fig.text(label_x, top + .040, f"Dashed line: overall {baseline:.1f}%", fontsize=12.2, color=muted)

    ax = fig.add_axes([plot_x, bottom, .19, .255])
    ax.set_xlim(0, xmax)
    ax.set_ylim(-.5, 4.5)
    ax.set_yticks([])
    ax.set_xticks(ticks, [f"{value}%" for value in ticks], fontsize=11.5, color=muted)
    ax.tick_params(axis="x", length=0, pad=8)
    ax.grid(axis="x", color=grid, linewidth=.85)
    ax.set_axisbelow(True)
    ax.axvline(baseline, color=muted, linestyle=(0, (5, 4)), linewidth=2, zorder=2)
    for spine in ax.spines.values():
        spine.set_visible(False)

    color = blue if platform == "Press releases" else orange
    for i, row in enumerate(subset.itertuples(index=False)):
        y = 4 - i
        rate = float(row.matching_rate_pct)
        ax.barh(y, rate, height=.33, color=color, zorder=3)
        fy = bottom + .255 * (y + .5) / 5
        label = f"{row.keyword}  {row.keyword_label.split('  ', 1)[1]}"
        fig.text(label_x, fy + .008, label, fontproperties=cjk, fontsize=13.4, color=navy, va="center")
        fig.text(label_x, fy - .014, f"n={int(row.matching_records_n):,} items", fontsize=10.7, color=muted, va="center")
        fig.text(value_x, fy, f"{rate:.1f}%", fontsize=13.5, weight="bold", color=color, va="center")

fig.text(
    .045, .040,
    "Each percentage is the share of items containing the Chinese term; n counts items, not word occurrences.",
    fontsize=10.7, color=muted,
)
fig.text(
    .045, .019,
    "Baselines: 60,648 mapped non-joint releases; 110,728 eligible posts. Panel scales differ. Associations are descriptive, not causal.",
    fontsize=10.7, color=muted,
)

for extension, kwargs in (("png", {"dpi": 190}), ("svg", {})):
    fig.savefig(OUTPUT / f"plot_06_selected_keywords.{extension}", facecolor="white", **kwargs)
plt.close(fig)
