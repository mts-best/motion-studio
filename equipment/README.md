# 从视频判断器材和握杠位置

[在线目录](https://mts-best.github.io/motion-studio/) · [动作与器材说明](../docs/equipment.md) · [独立复核 #18](https://github.com/mts-best/motion-studio/issues/18) · [开发树](../docs/development-tree.md)

单视频分析时，软件同步检查人体和器材。用户可确认自动候选，也可指定动作。即使计次成功，仍会检查器材。系统不根据器材猜定练法，不会替你更改动作、训练负重或肌肉读数。

## 如何使用

1. 解压项目，用 Node.js 24 运行 `node server.cjs` 或在 Windows 双击 `Start.cmd`。打开[单视频导入](http://127.0.0.1:8787/?import=squat)，选动作和视频。建议先用单人、固定机位、肩腕和器材在画面内的完整片段。
2. 基础版可检查随肩部升降的直杆。可选分类器给出画面中的器材候选。未装分类器、短片、遮挡或证据冲突都可能导致拒判。手动选「杠铃背蹲」调用的固定握杠属于独立的三维姿态假设。
3. 查看原片上的金色虚线、推断补腕的金圈和深度修正的粉圈。点击「定位修正帧」跳到下一个有修正建议的时刻。关闭固定握杠，再点击「三维修正预览」来回比较。始终用原始记录做角度、计次、肌群标注和导出。重开既有 JSON 不重新读取视频。
4. 普通新视频采用 MediaPipe 33 点。RTMW 133 点辅助在已离线处理的回放里可用。在线目录没有上传功能。

### 可选安装

在仓库根目录用 PowerShell 和 Python 3.12 执行以下命令。安装需要联网，下载经哈希核对的模型和 ONNX Runtime Web，视频推理在本机运行。模型保存在忽略目录，全精度视觉权重约 352 MB。Node 单线程 WASM 测试峰值约 1.8 GiB，低内存设备建议先使用基础版。

```powershell
py -3.12 -m venv build/equip/venv
$python = './build/equip/venv/Scripts/python.exe'
& $python -m pip install -r equipment/requirements.txt
& $python equipment/recognize.py --fetch --export-text build/equip/text-fp32.json
& $python lab/recognition/visual.py
node equipment/setup-web.mjs
node test/gear-clip.mjs --wasm
```

完整刷新本地网页，导入一段新视频。20 秒未能得到分类、缺少权重或不支持 WASM 时仍可检查杆线。公开 ZIP 包含代码、公开样片、男女模型和姿态模型。完整 CLIP、私人视频、姿态与抽帧文件不随包发布。

## 方法和边界

- **类别**　取选段 10% 至 90% 之间的 7 个时刻，中央正方形裁剪至 224 × 224。用 [CLIP ViT-B/32](https://huggingface.co/openai/clip-vit-base-patch32) 的[固定 ONNX 版本](https://huggingface.co/Xenova/clip-vit-base-patch32/tree/6b7c523703ae26e39be4b03774966f8571c7f523)比较图片和 24 条文字提示。按帧取同类最高余弦相似度，再取跨帧平均值。第一、二名均值差至少 0.009 且至少 4 帧首选一致才报告类别。投票数不代表识别概率。候选包括杠铃、哑铃、单杠、双杠、绳索滑轮、腿部器械、徒手与其他。
- **杆线**　以肩、髋估计肩部搜索范围和躯干尺度，搜索两边连续的明暗细线。检查相邻帧斜率、偏移、肩部升降、有效帧比例和至少一只可见腕与杆线的距离。手腕不参与直线拟合。哑铃等冲突类别阻止启用，滑轮候选可能有共杆，单列歧义提醒。金线两端只是显示范围，不能据此读取实际杠长、重量或抓握力度。
- **短时接触**　分别检查每只手。肩肘可靠、前后各两次同侧观察稳定、时间跨度不超过 0.35 秒才允许推断。在杆轴坐标中插补腕点的沿杆位置和垂直偏移。突然翻转又回跳的深度按相对同侧肩部的偏移平滑。长时间遮挡、脱手、单向深度变化或镜头突变保留原值。没有用对侧手镜像补点，未提高任何点的原始可见度。
- **肌群**　按用户选定的动作、阶段和练法展示典型参与肌群。单张器材图不能确定练法，普通视频不能直接测得个人肌电或肌力。

## 61 段开发集对照

使用已有 10,721 帧。助手先看原片标类别，每段抽取三帧，未读模板和分类结果。另做 5 段 30 帧的杆轴目测核对。开发样本参与设计，独立协作者尚未验收。公开示例与一段深蹲同源，始终单列。

| 类别模型 | 首选符合参考 | 通过门槛 | 通过后正确 | 仅看有器材的 38 段 |
|---|---:|---:|---:|---:|
| INT8 | 25/61 | 12/61 | 8/12 | 4/7，31 段未报 |
| FP32 | 40/61 | 34/61 | 27/34 | 10/17，21 段未报 |

全精度模型在徒手片段上通过的 17 段全部符合参考，显著抬高整体比例。背景器械也会干扰分类，例如一段背蹲错报为滑轮。原标注写作杠铃卧推的一段视频经复核实际为双哑铃，回放已移除共杠绑定，冻结的旧评测输入未改。

自动杆线仅对两段背蹲启用，合计 353/549 帧有结果。49 段非杠铃片段均未启用，其余 10 段杠铃动作也未启用。抽样可见共杠 23 帧中检出 9 帧，均来自背蹲 12 帧，另 14 帧未检出。检出帧的 18 个参考端点到预测直线平均距离为画面高度的 1.002%。卧推和弯举的 11 帧可见共杠均漏检。7 个无共杠反例均拒判。

| 自然记录 | 全部片段突跳标记 | 两段背蹲突跳标记 | 两段背蹲低可信腕点补全 |
|---|---:|---:|---:|
| 33 点 | 38 → 34 | 24 → 20 | 0/540 |
| 133 点辅助 | 41 → 35 | 25 → 19 | 0/540 |

自动杆线由原始 33 点及画面生成，两路共用。标记按每侧相邻帧统计，减少不代表三维误差已经变小。戴夫样片第 12 帧可看深度预览，第 57 帧证据不足。只有启用预览才会在三维姿态中应用自动建议。已处理的本机包可打开 `equipment.html` 或 `grip.html` 比较。

### 受控扰动

固定自动杆线后，每次在一侧连续三帧降低可见度并冻结腕点，或扰动深度。双方原来都清晰的窗口共 1,233/2,062 个。使用未扰动模型输出作为参考，拒判帧计入误差。以下是两段启用片段 150 个扰动帧的完整分母。

| 误差 | 扰动后 | 杆线方法 | 已知清晰端点的同侧线性插值 |
|---|---:|---:|---:|
| 33 点二维腕距 | 10.992 px | 7.924 px | 3.368 px |
| 133 点辅助二维腕距 | 11.029 px | 7.861 px | 3.131 px |
| 两路深度 | 258.148 mm | 166.428 mm | 52.683 mm |

两路各修补 57 个受控遮挡帧、修正 48 个深度扰动帧。33 点补腕中 52 帧变好、5 帧变差，133 点辅助为 50 与 7。全 61 段 3,699 个扰动帧中，33 点腕距仅从 14.723 降至 14.599 px。已知干净端点时插值更好。尚无真实三维真值，真实长遮挡仍未解决。

### 复测

以下命令可在有可选组件的下载版复测公开样片。Node 测试使用模拟 Canvas、OpenCV 解码和已有骨架，不覆盖浏览器 WebGL 和重新提取姿态。

```powershell
& $python equipment/extract.py --only fixture
$env:EQUIP_PYTHON = $python
node test/equipment-sampler.mjs --local
node test/bar-contact.mjs
node test/automatic-contact.mjs
```

公开样片的分类器拒判，检测到 93/146 帧杆线。以下全量复现另需已授权的 61 段离线包、对应的 dense61 记录与本地目测参考。未授权的原片和标注不随项目发布。

```powershell
$clips = '../outputs/motion-studio-v6/clips'
& $python equipment/recognize.py $clips --fixture --output build/equip/full.json
& $python equipment/recognize.py $clips --fetch --int8 --output build/equip/classes.json
& $python equipment/extract.py
node equipment/run.mjs
node equipment/score.mjs --by-label
node test/automatic-contact.mjs --local
node wholebody/viewer/build.mjs build/dense61 ../outputs/motion-studio-v6
node test/dense-viewer.mjs ../outputs/motion-studio-v6
```
