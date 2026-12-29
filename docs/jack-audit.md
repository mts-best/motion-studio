# 开合跳独立复核

按 [lh912 的原始回执](https://github.com/mts-best/motion-studio/issues/13#issuecomment-8177135280) 与 [PR #15 的选段说明](https://github.com/mts-best/motion-studio/blob/c17e83d98d4f12dfc529c905d8757db2fe9aecc9/test/stretch-audit/observations.md) 登记。[冻结窗口](../test/real-video/jack-audit.json) · [匿名结果](jack-audit.csv) · [单片复测](dense-single.md)

同一协作者先锁定窗口和 33 点基线，再按 `cefeb06` 跑 133 点辅助，15 Hz 共 310 个采样点。两路目标时刻相同，原始显示时刻相符。协作者报告原基线的逐帧角度、阶段、累计计数均可复现。主线仅核对公开数据与登记结果，没有取得对方的原片重新推理。

| 窗口 | 参考次数 | 33 点 | 133 点辅助 | 结论 |
| --- | ---: | ---: | ---: | --- |
| J10 正面完整 | 9 | 9 | 9 | 计次相符，第一次完成的时刻相差一帧 |
| J5 前后分腿 | 0 | 4 | 4 | 两路都有 4 次误报 |
| J11 首尾残次 | 0 | 0 | 0 | 未误计 |

三窗均做了位置纠偏。没有转对、退化、新增误报或新增拒判。前后分腿在斜拍画面上也可能造成较大的水平踝间距。后续需检查如何区分前后和侧向移动，保留现有反例，勿只按此片调阈值。

J10、J11 来自同一录像且有时间重叠，参照来自助手目测。该组只作回归，独立于 61 段开发清单，不把两个窗口视为两个独立人物。J5 来自 [DVIDS](https://www.dvidshub.net/video/551830/split-jack-forward)。J10、J11 来自 David Strömbäck、Sangxia Huang、Valentin Radu 的 [MM-Fit](https://zenodo.org/records/7607736)，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 署名，源文件为 w20_rgb.mp4。公开内容只含选段和统计。

The appearance of U.S. Department of Defense (DoD) visual information does not imply or constitute DoD endorsement.
