# Sports2D 与 MediaPipe 的同帧对照

用同一段视频、同一批像素比较两套骨架在画面中的关节位置。**先看能得到多少有效点，再看共同有效点上的误差。** 本实验独立于网页，沿用[此前 33 点和 133 点对照](../../docs/dense-results.md)的开发清单。

## 61 段原片回放

[三项实验总览](../../docs/upstream-results.md) · [原生摘要](native.csv) · [候选摘要](candidates.csv) · [原生分段结果](../results/sports-replay.csv) · [候选分段结果](../results/sports-probe.csv)

两种分支都调用 Motion Studio 的计次与计时逻辑。对 10,721 帧的 12 个同名关节，复用[此前固定的校正参数](../../wholebody/fusion.mjs)。在原图像与世界点可见度均达到 0.45、尺度可估且平面残差不超过折算的 0.12 米时，将 X、Y 的差异按 0.5 权重写入图像与世界记录的副本，保留原深度。不补缺失点。点位抽查另需满足画内约束。

| 记录 | 计次相符 | 计次 MAE | 计时相符 | 计时 MAE | 零次负例 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 原 33 点 | 20/45 | 1.511 次 | 4/10 | 2.145 秒 | 1/1 |
| 原生轨迹辅助 | 20/45 | 1.489 次 | 4/10 | 1.898 秒 | 1/1 |
| 逐帧候选辅助 | 21/45 | 1.444 次 | 4/10 | 1.898 秒 | 1/1 |

另 5 段仅复核。两分支共用检测，3,790 帧有多个候选。原生分支在 8,890 帧改动 83,296 个关节观测，1,106 帧没有这 12 点中的任何可用坐标。卧推 `benchPress__d` 因连续有效帧不足未导出轨迹，122 帧全部沿用原记录。结果表的 `change` 仅表示是否越过通过标准，数值有变化也可能仍为 `unchanged`。

完成下方全量采样和推理后，运行 `node lab/bench/lift.mjs` 可独立核对两张分段表。这个步骤不需要点位抽查标注。加 `--publish-table` 可重新生成两张表。全量点位报告需另有本地标注，在第 3 步的两条命令后分别加 `--all`，生成 `native-all.csv` 和 `all.csv`，再运行 `node lab/bench/publish.mjs --private` 校验匿名误差表。

## 六段抽查

抽查深蹲、弯举、侧平举、开合跳、仰卧抬腿、肩部拉伸共 12 帧。AI 目测提供了 66 个点，其中可组成 10 个关节角。样本没有经过独立人工盲标。表中两列误差均为**同一行配对样本的中位数 / 第 90 百分位数**，点位误差为像素距离占画面对角线的百分比，角度误差为绝对差。

| Sports2D 输出 | 量 | 33 点可用 | Sports2D 可用 | 配对数 | 33 点误差 | Sports2D 误差 |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 原生 TRC | 点位 | 65/66 | 50/66 | 49 | 0.5715% / 1.3193% | 0.5146% / 1.2919% |
| 原生 TRC | 关节角 | 10/10 | 6/10 | 6 | 8.15° / 16.40° | 9.04° / 11.42° |
| 逐帧候选 | 点位 | 65/66 | 66/66 | 65 | 0.6275% / 1.2826% | 0.5469% / 3.3802% |
| 逐帧候选 | 关节角 | 10/10 | 10/10 | 10 | 7.84° / 13.80° | 3.58° / 10.73° |

原生轨迹在 49 个配对点上的中位误差略小，但有 16 个抽查点缺失。逐帧候选覆盖更多点，同时出现较大的尾部误差。两种输出配对的样本不同，不能跨行直接排名。这组数据无法证明动作计次、三维姿态或肌肉受力估计更准确。

## 两种输出如何区分

[run.py](run.py) 调用上游 `Sports2D.process`，一次推理保留两份结果。下文的输出路径均相对于 `build/bench-sports/`。

- **原生轨迹** `upstream/<id>_Sports2D/<id>_Sports2D_px_person00.trc`。Sports2D 按关键点关联人物，按 `highest_likelihood` 选取一人。保留上游筛选，单点置信度、平均置信度、有效点比例阈值分别为 0.30、0.50、0.30。连续有效帧不足 10 帧时，整条轨迹可能被丢弃。[check.py](check.py) 仅在日志同时确认该原因和处理完成时将缺失文件计为全部不可用，其他缺失报错。只读取 `_px_` 文件的 X、Y 像素坐标，忽略通用表头的单位和占位 Z。
- **逐帧候选** `tracks/<id>.json`。在上游筛选、排序前只读截取检测结果，每帧取 26 点平均分最高的候选，记录候选人数。分数可能大于 1，不能直接解释成概率。多人入镜时可能切换人物。此分支用于排查漏点，不能用它替换原生轨迹的缺失帧再评分。

推理使用 ONNX Runtime、`balanced`、HALPE-26，每 4 帧运行 YOLOX-M 人体检测，逐帧运行 RTMPose-M。各片之间只复用推理会话，清空追踪状态。关闭插值、滤波、异常值剔除、地面角修正、米制转换和视频输出，不做逆运动学。

## 复现步骤

以下 PowerShell 命令从仓库根目录运行。本次使用 Windows 和 Python 3.12，采样与推理各自使用独立环境。原片、完整轨迹和点位参照只留在本地。仅克隆仓库无法还原这组抽查数据。

### 1. 准备输入并生成 FFV1

按[真人视频复测说明](../../test/real-video/README.md)和[采样依赖](../../test/real-video/requirements.txt)准备 MediaPipe 0.10.21 环境、已获授权的视频及冻结的基线记录。下表中每个目录都需要 `input/<id>.mp4` 和 `<batch>/<id>/` 下的 `record.json`、`analysis.json`。`id`、`batch` 和帧数从对应清单读取。

| 清单 | 本地目录 |
| --- | --- |
| [trials.json](../../test/real-video/trials.json) | `build/real-tools/` |
| [fitness.json](../../test/real-video/fitness.json) | `build/fitness26/` |

```powershell
$mp = './build/real-tools/.venv/Scripts/python.exe'
& $mp -B lab/sports2d/sample.py
```

[sample.py](sample.py) 复用基线的解码和旋转逻辑，核对尺寸、15 Hz 目标时刻及实际显示时间戳 `sampledPTS`，时间容差为 10⁻⁷ 秒。每段写入无损 FFV1 文件 `clips/<id>.mkv`，同名 JSON 保存原片、基线记录、FFV1 和逐帧 BGR 像素的 SHA-256。推理脚本再次核对每帧像素，发现偏差即停止写入该段结果。

### 2. 建立 Sports2D 环境并推理

以下列出实测环境的关键包版本，未锁定全部间接依赖。安装命令仅用于新环境。GPU 运行需在当前终端能加载 CUDA 12 和配套 cuDNN 动态库。将 GPU 包安装到独立目录，并通过当前终端的 `PYTHONPATH` 使其优先于间接依赖安装的 CPU 版 ONNX Runtime。

```powershell
uv venv --python 3.12 build/bench-sports/.venv
$sp = './build/bench-sports/.venv/Scripts/python.exe'
uv pip install --python $sp sports2d==0.8.35 pose2sim==0.10.51 rtmlib==0.0.16 opensim==4.6 PySide6-essentials==6.12.1 opencv-python==4.11.0.86 opencv-contrib-python==4.11.0.86 numpy==2.3.5 scipy==1.18.1 av==19.1.0
uv pip install --python $sp --target build/dense61/ort --no-deps onnxruntime-gpu==1.23.2
```

```powershell
$sp = './build/bench-sports/.venv/Scripts/python.exe'
$env:PYTHONPATH = (Resolve-Path 'build/dense61/ort').Path
& $sp -B lab/sports2d/run.py --device cuda
```

默认只处理上表涉及的六段。全量重放时给 `sample.py` 和 `run.py` 都加 `--all`，这两步均无需点位参照。脚本核对检测与姿态两个会话的首选执行提供程序。使用 `--device cpu` 时应单独记录结果。

首次推理需要联网取得模型或预先准备缓存。可在 `cache/rtmlib/hub/checkpoints/` 以 SHA-256 核对本次模型。

| 文件 | SHA-256 |
| --- | --- |
| `yolox_m_8xb8-300e_humanart-c2c7a14a.onnx` | `3dea6513388889f0fff4b77bf7a26013600321b9eb9ceb0e9a400a82572f5f23` |
| `rtmpose-m_simcc-body7_pt-body7-halpe26_700e-256x192-4d3e73dd_20230605.onnx` | `26f3a19e61304a600dfb82d1001d41d24343b89fc70a33ffc84657e0b0bf2ecf` |

已有 `tracks` 记录满足视频和基线摘要、帧数、设备及 Sports2D、ONNX Runtime 版本检查时，脚本会跳过该段。更换权重、修改参数或需重建 TRC 时，先将相关的 `tracks` 记录和 `upstream` 目录另存到本地备份位置，再重新运行。

### 3. 核对点位与角度

以下抽查需要本地 `build/wholebody-review/manual.json`，包含视频摘要、画面几何、帧号、时间和点位参照。缺少这份文件时不能重算上表。

```powershell
& $sp -B lab/sports2d/check.py --native  # native-six.csv
& $sp -B lab/sports2d/check.py           # six.csv
```

仅比较左右肩、肘、腕、髋、膝、踝共 12 点，按顺序映射 MediaPipe 的 11–16、23–28 到 HALPE 的 5–16。各点必须在画面内，MediaPipe 要求可见度 ≥ 0.45，逐帧候选要求分数 ≥ 0.30，原生轨迹采用上游保留的有限坐标。肩、肘、髋、膝分别取同侧肘–肩–髋、肩–肘–腕、肩–髋–膝、髋–膝–踝的二维内角，任一边不足 1 像素时跳过。

CSV 中 `marked_points` 和 `marked_angles` 才是相对目测参照的误差。`diagonal_fraction` 乘 100 得表中百分比。`absolute_difference` 仅表示两套算法在共同有效帧上的差异，无法据此判定哪一套更准。

## 上游来源

- [Sports2D 0.8.35](https://pypi.org/project/sports2d/0.8.35/) · [项目源码及许可](https://github.com/davidpagnon/Sports2D) · BSD-3-Clause
- [Pose2Sim 0.10.51](https://pypi.org/project/pose2sim/0.10.51/) · BSD-3-Clause

软件许可不涵盖视频和模型权重的再分发授权。公开材料仅提供复现脚本和汇总数据。
