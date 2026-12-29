# 本地真人视频复测

脚本只读取本地无声视频。它按[页面采样约定](../../src/detect.js)调用仓库内的 Pose Landmarker Full，再交给项目的 [analyze()](../../src/exercises.js)、[记录编码和 CSV 导出](../../src/records.js)。应用本身无需 Python。

## 在项目根目录运行

本机已试用 Windows、Python 3.12.10、Node.js 24。首次安装时使用独立环境。安装完成后，视频处理和复查均可离线完成。

```powershell
python -m venv build/real-tools/.venv
$py = '.\build\real-tools\.venv\Scripts\python.exe'
& $py -m pip install -r test/real-video/requirements.txt
& $py test/real-video/batch.py --out build/real-tools/demos
node test/real-video/verify.mjs build/real-tools/demos --demos
```

省略输入时读取内置深蹲、弯举、侧平举。最后一条命令会比较重新提取的结果与已保存的 15 Hz 记录，检查计次相同并报告对应帧的角度平均绝对差。已保存记录也由模型产生，不能当作测角真值。

## 换用其他片段

每段只包含一种动作，使用有权本地分析的无声、方形像素 MP4。将文件命名为[模板 ID](../../public/assets/movement-support.json)加扩展名，同一模板多次拍摄可加双下划线和编号，例如 `curl__02.mp4`。用户通过文件名选择模板。默认全片 15 Hz，可选 8 或 24 Hz。选区时长为 0.3 至 60 秒，使用原片起止秒数，含起点不含终点。

非方形像素素材应先按像素宽高比（SAR）调整画面宽度，再设为方形像素，避免人体比例失真。以下示例读取本地文件并移除音轨，请换成对应的模板 ID 与新文件名。

```powershell
New-Item -ItemType Directory -Force build/real-tools/input | Out-Null
ffmpeg -i source.mp4 -map 0:v:0 -an -vf "scale=trunc(iw*sar/2+0.5)*2:ih,setsar=1" -c:v libx264 -crf 18 -pix_fmt yuv420p build/real-tools/input/curl__02.mp4
```

记录的时间以传入脚本的文件为准。如果预先截取原片并将片段计时归零，须另存截取起始秒。回看原片时，原片时间等于截取起始秒加记录时间。例如片段从原片第 54.8 秒开始，记录的 2.2 秒对应原片第 57.0 秒。脚本的 `--start` 已计入记录时间，无需重复相加。

```powershell
# 处理整个目录
& $py test/real-video/batch.py build/real-tools/input --out build/real-tools/results
node test/real-video/verify.mjs build/real-tools/results

# 只处理新增文件，单独保留这一批的汇总
& $py test/real-video/batch.py build/real-tools/input/curl__02.mp4 build/real-tools/input/bridge.mp4 --out build/real-tools/extra

# 单独复核一个裁切区间
& $py test/real-video/batch.py public/assets/squat.mp4 --start 1.3 --end 4.75 --fps 8 --out build/real-tools/trim
```

每次使用独立的输出目录，避免覆盖之前的汇总。运行中的 `summary.json` 和 `summary.csv` 按片更新，每行有处理耗时。每个样本目录提供以下文件。

| 文件 | 用途 |
| --- | --- |
| `record.json` | 可导入页面的 v1 姿态记录。整段无人被检出时不生成。 |
| `analysis.json` | 原片采样秒、解码帧相对时间戳、角度、阶段、可见度、次数或时长、模型摘要值。主角度为 null 时，不应单独解释该帧的阶段状态。 |
| `frames.csv` | 页面格式的逐帧关节角、阶段、关键点和计数。 |
| `review.jpg` | 八个等间隔画面上的骨架、角度和阶段，以及整段角度曲线。需结合原片复核漏计、切镜和遮挡。 |

`poseCoverage` 是两套 33 点都可读的采样帧比例，`angleCoverage` 是主角度有效的采样帧比例。分母均为选区内的全部采样帧。两者都不代表动作计数准确率。`analyzed` 表示至少一帧主角度可用，包括未检出完整动作的情况。`no_pose`、`no_angle`、`error` 会使批次退出码非零，其余样本仍继续处理。计时模板没有重复次数，查看 `holdSeconds` 与 `longestHold`。

## 与网页的一致性和限制

- 每段重建 CPU 跟踪器，单人 VIDEO 模式，三个阈值均 0.5。视频按显示方向解码，最长边缩至不超过 960 像素，按原片秒数取覆盖该时刻的画面，并将采样秒四舍五入到毫秒送入模型。
- 保留模型返回的画面归一化点 p、髋中心相对世界点 w 和每点可见度。无左右翻转或深度重建。丢失时保留采样时间，两套点均留空。
- PyAV、Pillow、原生 CPU 与浏览器解码、Canvas、WASM 的像素和浮点结果可能不同。验证脚本检查记录回读后的分析一致性，不能代替浏览器实测、独立人工标注或肌电验证。
- 原片、骨架图和可导入记录默认只在本地复核。分享素材前应另核对许可、署名与隐私。

## 还原本轮回放

[试测简报](../../docs/real-video-validation.md)说明选段、变式、目测和限制。[清单](trials.json)中每段的 `offset`、`stop` 和 `turns` 使用原片秒数，`crop` 仅在取分屏时填写，格式为宽、高、左、上。机位和版本必须先确认。空的 `expected` 表示单列复查。仅在本机处理可用素材。原片、裁片、姿态记录和回放包不随仓库发布。

将有权使用的无声片段按清单截取到 `build/real-tools/input/<id>.mp4`，片内时间从零开始。下列 PowerShell 示例使用上方 Python 环境，按清单里的批次名称组织结果。可用同结构的清单子集逐条复测。程序重新计算读数，清单保存的原始读数仅用于核对。

```powershell
$manifest = 'test/real-video/trials.json'
$rows = Get-Content $manifest -Raw -Encoding utf8 | ConvertFrom-Json
foreach ($group in ($rows | Group-Object batch)) {
    $files = @($group.Group | ForEach-Object { "build/real-tools/input/$($_.id).mp4" })
    $out = "build/real-tools/$($group.Name)"
    & $py test/real-video/batch.py @files --out $out
    if ($LASTEXITCODE) { throw "Failed to run $out" }
    node test/real-video/verify.mjs $out
    if ($LASTEXITCODE) { throw "Failed to verify $out" }
}
& $py test/real-video/pack.py --manifest $manifest --out build/private-replay
node test/real-video/check.mjs build/private-replay
```

打开 `build/private-replay/index.html`。切换原片、拖动时间、查看关节角与计次。选择「保存三维记录」，用本地 Motion Studio 的「动作记录 → 打开」载入 JSON。重建的人体有补点和模板假设，无法据此得出实际受力。所有原片和记录保留在私人目录。

在包含全部选播片段的回放包中，可运行 `python test/real-video/render.py build/private-replay` 输出 80 秒无声 MP4，每个动作选一段，统一压缩或延展至四秒。此命令需 FFmpeg、FFprobe、Pillow 和 Windows 字体目录中的微软雅黑与 Consolas。变速只影响预览。使用 `--fonts` 指定本机已安装的相应字体目录。保留素材署名及使用条件，勿分发未经授权的裁片或回放包。

CI 中的 `node test/real-video/check.mjs` 仅核对固化清单与结果一致性，`node test/real-video/replay.test.mjs` 使用模拟界面。两者均不下载原视频或检测人体。
