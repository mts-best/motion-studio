# 单片 MP33 与 RTMW 复核

用于 [#13](https://github.com/mts-best/motion-studio/issues/13) 的独立片段。只在本地使用获准分析的无声原视频，保留文件名和原时间轴。A、B 共用既有模板与[固定融合规则](dense-method.md)，不加入 61 段试测。

## 运行

在仓库根目录，使用 Node.js 24、[原批处理 Python 环境](../test/real-video/README.md)及 [RTMW 模型包](../wholebody/README.md)。同一 Python 环境还需要 ONNX Runtime，CPU 版可用 `python -m pip install onnxruntime`。以下 PowerShell 前两行替换成 J10 实际文件。J5、J11 分别换用各自文件和新的输出目录。

```powershell
$video = 'D:\private\J10\原视频.mp4'
$record = 'D:\private\J10\record.json'
python -B wholebody/single133.py --video "$video" --record "$record" --out build/dense-one/J10
node wholebody/pair-one.mjs build/dense-one/J10
```

- 有原批次同目录的 `analysis.json` 时，自动读取原始起止秒与 `source.sampledPTS`，标记为 `archivedPTS`。历史记录若没有视频摘要，文件名、时长、尺寸、旋转和时钟相符仍无法独立证明文件内容完全一致，请核实来源。
- **只有 v1 记录和视频**时，在 Python 命令末尾加 `--end 原终止秒`。终点必须来自原采样约定。程序按记录首帧时间、帧率和指定终点重提 MP33，所有帧的时间、坐标和可见度完全一致才继续，标记为 `reproducedMP33`。提取环境不同可能导致拒绝，届时需找回原批次文件。
- 两条路径都以首帧 `t` 为起点，终点不含在内。起点 8.5 秒就从原视频的 8.5 秒取样，不加第二次偏移。不能拿归零的裁片代替，不能把最后一帧当成终止秒。逐帧验证解码显示时间，允许差值 ≤10⁻⁷ 秒。区间、采样网格或 PTS 不符时停止。
- [提取](../wholebody/single133.py)要求全新目录并拒绝写入 `build/dense61`。[复核](../wholebody/pair-one.mjs)生成可重放的 `fused.json` 以及含两路角度、事件、累计量、时间戳和摘要的 `pair.json`。不覆盖成品。对外只分享获准公开的汇总，勿上传原片和轨迹。

## 可复现实例

用仓库内置深蹲测试非零起点。默认读取本次生成的 `analysis.json`。

```powershell
python -B test/real-video/batch.py public/assets/squat.mp4 --start 8.5 --end 9.5 --fps 15 --out build/dense-one/demo-mp
python -B wholebody/single133.py --video public/assets/squat.mp4 --record build/dense-one/demo-mp/squat/record.json --out build/dense-one/demo-pair
node wholebody/pair-one.mjs build/dense-one/demo-pair
```

预期 15 帧，首帧 PTS 为 8.5 秒，末帧 PTS 约 9.4333 秒。复核时记录 `mode`、`baseline`、`enhanced`、`fusion.changedFrames` 与独立目测参照。计次和计时分开，缺测保留为空。两路读数的差异本身不能说明哪一路更准。
