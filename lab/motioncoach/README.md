# MotionCoach 双片对齐实测

[逐对汇总](pairs.csv) · [逐事件误差](events.csv) · [上游固定版本](https://github.com/BMProjects/MotionCoach/tree/6b00b3f2886d842f7bbc19f3accd4d39271a5e1c) · [现有逐次对齐](../../src/alignment.js)

两套方法都能回答部分「用户做这个动作时，参考视频播到哪里」的问题。**当前证据不足以支持更换默认对齐器。** 上游能给出更多时间映射，但部分对应关系缺乏足够的姿态证据，而且两段动作次数常常不同。

## 可复核的结果

从[首批数据](../../test/real-video/trials.json)和[新增批次](../../test/real-video/fitness.json)共 61 段里，固定取同模板有两段正例的全部 24 对。保留清单原顺序，第一段为参考，第二段为用户。4 对静态没有独立的转折时间，2 对动态只有次数。它们只检验流程。18 对动态有两侧目测转折，共 51 个同序号事件。其余单例、负例和单列复核片段不构成正例双片。

| 范围 | 事件数 | Studio 有映射 | MotionCoach 有映射 | 双方均有 |
| --- | ---: | ---: | ---: | ---: |
| 有时间标注的 18 对 | 51 | 只支持其中 9 对 | 27 | 10 |
| 共同支持的 9 对 | 30 | 10 | 16 | 10 |
| 其中两片次数相同的 2 对 | 9 | 1 | 1 | 1 |

下表只在同一个目测事件上两方都给出映射时计算参考时间绝对误差，单位为秒。总值按事件汇总，未把每个模板等权平均。

| 模板 | 双方均有 / 可对照 | Studio MAE | MotionCoach MAE |
| --- | ---: | ---: | ---: |
| 深蹲 | 2 / 3 | 4.533 | 2.063 |
| 弯举 | 3 / 4 | 2.566 | 3.432 |
| 侧平举 | 4 / 4 | 0.068 | 1.694 |
| 臀桥 | 1 / 1 | 0.783 | 1.817 |
| 俯卧撑、泰森俯卧撑、硬拉、杠铃划船、引体向上 | 0 / 18 | — | — |
| 合计 | 10 / 30 | 1.782 | 2.302 |

**解释边界。** 两片动作按顺序对应只是本次诊断的约定。18 对中 15 对的目测次数不同，某一侧漏掉第一次，后续事件就可能整体错开一整次。MotionCoach 允许把不同次数压缩到一个区间，Studio 要求选定可比较的周期。这些误差包含选周期、可见性、机位和时间配准的共同影响。共同事件来自 4 对视频，只有臀桥 1 个来自同次数片段。参照为已有抽帧目测，未独立盲标，不宜据此给两套算法排名或推算真人纠错准确率。

## 两路实际执行的内容

1. **同一输入。** 使用冻结的 15 Hz MP33 v1 姿态、同一裁片及时间戳。两路对齐均不读取目测转折。Studio 用原有三维主关节和可见度，[脚本](studio.mjs)反复调用产品的 `alignReps`，以原始计数序号配对已通过阶段覆盖与同侧检查的周期。跳过了的周期不顺延编号。
2. **上游原算法。** [调用脚本](run.py)按原图宽高把 MP33 画面坐标还原为像素并保留缺帧。v1 只存可见度，无法恢复上游原视频入口用到的 presence。直接调用上游 [clean](https://github.com/BMProjects/MotionCoach/blob/6b00b3f2886d842f7bbc19f3accd4d39271a5e1c/src/motioncoach/engine/sequence.py)、[compute_features](https://github.com/BMProjects/MotionCoach/blob/6b00b3f2886d842f7bbc19f3accd4d39271a5e1c/src/motioncoach/engine/features.py)、[two_stage_align](https://github.com/BMProjects/MotionCoach/blob/6b00b3f2886d842f7bbc19f3accd4d39271a5e1c/src/motioncoach/engine/align.py) 及 [compare_segments](https://github.com/BMProjects/MotionCoach/blob/6b00b3f2886d842f7bbc19f3accd4d39271a5e1c/src/motioncoach/engine/compare.py)。沿用[八段锦草案](https://github.com/BMProjects/MotionCoach/blob/6b00b3f2886d842f7bbc19f3accd4d39271a5e1c/src/motioncoach/apps/baduanjin/profile.yaml)的 14 个二维指标、尺度、1 秒粗对齐窗口与自动左右交换。每段已是单一动作，故给出一段全长参考区间，上游先找用户对应范围，再做段内固定端点 DTW。本次没有验证自动识别多动作边界，也没有把八段锦规则用作健身评分标准。
3. **同一读数。** 每对取两边目测次数的较小值 K。对 k=1…K，把用户第 k 个转折减去截取起点，查询最近的 15 Hz 样本。Studio 在两侧都为原始第 k 次的路径中读取该帧对应的参考时间。MotionCoach 从整个片段的路径读同一用户帧，去掉共同有效特征少于 3 个的路径单元，剩余参考时间取中位数。两者都与参考第 k 个转折的片内时间求绝对差。空白表示没有可用映射，保留在覆盖分母，不填零。时间误差只比较同一事件交集。
4. **可读性与可信度分开。** 上游在有效特征不足时仍可产生有限代价路径。24 对均产生路径，19 对的段平均代价超过草案阈值 1.2，含共同支持 9 对中的 6 对。这样的映射可做诊断，应提醒复核。绳索划船有 149 个用户帧进入路径，满足 3 个共同特征的为 0。硬拉只覆盖 4 个用户帧，即使平均代价较低也没有覆盖目测转折。

`events.csv` 每行由两片 ID 和事件序号标识，不含原始时间和坐标。`eligible=1` 表示模板在 Studio 的逐次对齐支持范围内，`0` 表示只作上游探索。`studio_error_s` 和 `coach_error_s` 为空时不参与 MAE。`pairs.csv` 按模板列明 `studio_supported`、可对照事件数 `eligible`、各自有映射的数量及交集 `matched`。另列路径用户帧数、具备特征证据的用户帧数、是否交换左右、粗对齐代价、段代价及超出草案阈值标志 `doubtful`。以上两种代价均无秒单位。

## 独立验证真实视频入口

[视频脚本](video.py)调用上游 [analyze 命令入口](https://github.com/BMProjects/MotionCoach/blob/6b00b3f2886d842f7bbc19f3accd4d39271a5e1c/src/motioncoach/cli.py)，以两段本地无声深蹲 `squat__d`、`squat` 手选完整范围。使用 FFmpeg 转码、OpenCV 解码、MediaPipe Full CPU 推理及报告生成。一次冷运行耗时 43.2 秒，报告的用户与参考时长比约 1.52，部分字段有空切片警告，左右方向未确定，草案下的 `pass_rate` 为空。视频入口取到 217 和 330 帧，冻结 MP33 记录为 218 和 331 帧。两种采样器对视频显示时间的选帧方式有差异，入口试跑单列，不进入上述同输入比较。

## 复现

不需要私有文件的核对仅需 Node.js 24，在仓库根目录执行 `node lab/motioncoach/check.mjs`。该命令检查事件分母、缺测和误差汇总，不能替代原算法重放。

完整复算需保留[本地批处理](../../test/real-video/README.md)生成的两批 `record.json` 与同目录 `analysis.json`。原视频只用于最后一条命令。固定版本 MotionCoach 0.3.0（[MIT，Copyright 2024 DanceBattle](https://github.com/BMProjects/MotionCoach/blob/6b00b3f2886d842f7bbc19f3accd4d39271a5e1c/LICENSE)）支持 Python 3.11–3.12。上游源码、许可、依赖和视频报告仅置于忽略的 `build/bench-coach`。只读源码与配置下载后按[文件摘要](upstream.sha256)验证，不下载上游视频。使用现成的 Python 3.12 批处理环境和 uv，新增依赖仅安装至独立目录。

```powershell
$py = '.\build\real-tools\.venv\Scripts\python.exe'
& $py -B lab/motioncoach/prepare.py
uv pip install --python $py --target build/bench-coach/deps --only-binary :all: --no-deps numba==0.61.2 llvmlite==0.44.0 pyyaml==6.0.2
& $py -B lab/motioncoach/run.py
node lab/motioncoach/check.mjs
& $py -B lab/motioncoach/video.py
```

本次实测另用 NumPy 1.26.4、SciPy 1.17.1、MediaPipe 0.10.21、OpenCV Contrib 4.11.0.86，视频入口要求本机已安装 FFmpeg 与 FFprobe。重放会刷新本目录两张汇总表。完整视频报告保存在 `build/bench-coach/video/report/report.json`，请勿公开报告、原片或逐帧坐标。源码与模型缓存就绪后可离线运行。

## 只复核两份弯举记录

使用 Python 3.12，按上节先执行 `prepare.py` 和依赖安装。若不需要视频，单独的虚拟环境只需 NumPy 1.26.4、SciPy 1.17.1 和上节的三个新增包。无需 61 段清单、视频、Node.js 或目测表。进入仓库根目录，使用虚拟环境中的 Python 运行。

```powershell
python -B lab/motioncoach/pair.py .\reference\record.json .\user\record.json
```

- 输入同一动作的两份 Motion Studio v1 MP33 记录，参考在前。每份 15 Hz，至少 15 帧。原始起点可以非零。缺帧须保留时间戳并将 `p`、`w` 都置空。单独复核时只将首尾完全无人姿态的连续空帧排除在固定端点对齐之外，摘要的 `first_used` 和 `last_used` 标明从零计的有效范围。区间少于 15 帧则拒绝对齐。输出仍保留完整时间轴，长缺失不补零。使用与实测同一上游函数和参数。
- 自动核对每份记录同目录的 `analysis.json` 并取实际画面尺寸。没有时按 v1 的 `aspect` 构造等比例坐标，摘要记为 `virtual_aspect`。明确需要只用记录时可加 `--no-analysis`。这条路径基于记录的采样时间，无法核对原视频 PTS。
- 每次在 `build/bench-coach/pairs/` 创建新的本地子目录，终端打印具体路径。查看 `summary.json` 中的 `mapped`、用户总帧数及 `doubtful`。`mapping.csv` 每个用户样本一行，`user_s` 对应 `reference_s`，均为各自记录的原始秒数。带 `relative` 的列从各自首帧算起。缺少映射时参考时间留空，不沿用邻帧。短缺口可能由上游插值，`user_detected` 记录原始检测状态。
- 可选追加 `--events turns.csv`。UTF-8 表头为 `reference_s,user_s`，每行填写一对目测转折在各自记录时钟上的秒数，已经归零的裁片无需另加原视频偏移。程序完成 DTW 后才读表，写出私有 `events.csv` 和匹配数、总数及有映射事件的平均绝对误差。只回传获准公开的汇总，逐帧映射和记录保留在本机。

## 建议

优先借鉴共同区间预检、分阶段匹配、左右交换歧义提示，以及逐关节有效覆盖与拒判原因。先在现有 JavaScript 对齐器旁显示观测证据，保留可回看的原帧。八段锦的正面二维规则、低速定势和自动左右交换未验证能处理器械遮挡、侧视与单侧负重。要单独评价配准，应先固定周期边界，使用已知时间映射或独立标注的等次数动作，另报告误差与未覆盖的事件。
