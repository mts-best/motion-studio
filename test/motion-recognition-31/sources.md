# 31 类动作识别的预选片段

[任务 #19](https://github.com/mts-best/motion-studio/issues/19) · [动作定义](../../docs/movement-glossary.md) · [31 个模板](../../public/assets/movement-support.json)

依据 `97c63db` 和既有原片观察，在查看本轮识别输出前锁定 32 个窗口。表中为**原片秒，含起点、不含终点**。回放按 15 Hz 取样。原片编号、文件名、预期标签、计次数、观察文字和分组只供核对。识别时对每窗同时开放全部 31 类，不用这些信息筛选类别或拼接提示词。

按来源编号与[首批 43 段](../real-video/trials.json)及[扩展 18 段](../real-video/fitness.json)查重，MM-Fit 按原始录像编号区分。主组和未知组对应 14 条不同来源记录。既往其他任务已使用其中部分素材，不能保证参与者各不相同。预期练法来自已有抽帧观察，未经独立人工盲标。以下各组单列，避免把同源窗口和开发回放重复计入主组。

## 主组 · 11 窗

按[动作模板](../../public/assets/movement-support.json)的练法归类。9 窗动态与 2 窗静态（`plank`、`wallSit`）共 10 类。坐姿双臂哑铃侧平举按上臂外展归入 `raise`。弯举和侧平举都使用哑铃，观察屈肘与上臂外展的区别。普通俯卧撑没有后坐前移，地面臀桥的上背支撑在地面。缺少独立来源的泰森俯卧撑和上背靠凳臀推，无法验证这两组易混动作的双向区分。

| 匿名编号 | 来源 | 原片秒 | 标签 | 机位与限制 |
|---|---|---:|---|---|
| `x924d1081` | [DVIDS 548426](https://www.dvidshub.net/video/548426/barbell-back-squat) | 26.40–36.10 | `squat` | 后斜杠铃背蹲，架子与杆局部遮挡。 |
| `xdeb52d6c` | [DVIDS 679653](https://www.dvidshub.net/video/679653/dumbbell-bicep-curl) | 8.50–11.90 | `curl` | 上半屏正面同步双臂哑铃弯举，避开此前的交替举。 |
| `x4c0594fa` | [MM-Fit w19](https://zenodo.org/records/7607736#file-w19_rgb.mp4) | 1741.50–1751.60 | `raise` | 正面坐姿双臂哑铃侧平举，椅子挡住部分下肢。 |
| `x2458e82d` | [DVIDS 283728](https://www.dvidshub.net/video/283728/push-up-demonstration) | 59.90–65.96 | `pushup` | 侧面普通俯卧撑，远臂重叠。 |
| `x788472a1` | [DVIDS 757660](https://www.dvidshub.net/video/757660/one-minute-glute-bridge-challenge) | 33.60–41.60 | `bridge` | 侧面双脚着地的地面臀桥，保留倒影与字幕。 |
| `x22274450` | [DVIDS 639889](https://www.dvidshub.net/video/639889/abdominal-crunch) | 0.40–9.30 | `crunch` | 下半屏正侧面卷腹，前臂遮胸。 |
| `x3556a24c` | [补充视频 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC9019374/) | 46.30–50.70 | `legExtension` | 侧面坐姿器械双腿同步伸膝，滚垫遮踝，远膝重合。 |
| `x5395c0af` | [DVIDS 825280](https://www.dvidshub.net/video/825280/forearm-plank) | 11.00–21.00 | `plank` | 侧面前臂平板支撑，起止均截在保持中。 |
| `x4a00f507` | [DVIDS 757666](https://www.dvidshub.net/video/757666/one-minute-wall-sit-challenge) | 8.00–18.00 | `wallSit` | 侧面靠墙静蹲，远侧肢体重叠，起止均在保持中。 |
| `x66c24a09` | [DVIDS 551825](https://www.dvidshub.net/video/551825/side-straddle-hops) | 11.80–24.30 | `jumpingJack` | 斜前开合跳，手指接近画面上沿。 |
| `xcb77cbb3` | [MM-Fit w17](https://zenodo.org/records/7607736#file-w17_rgb.mp4) | 2171.00–2175.67 | `jumpingJack` | 正面开合跳，手脚入画。 |

## 未知 · 3 窗

绕臂、绳梯步和自然站立均无对应模板。预期拒绝给出明确练法建议，单列拒判和误建议，不纳入已知类首选与前三命中分母。自然站立仍有人入镜，不能替代空画面。

| 匿名编号 | 来源 | 原片秒 | 标签 | 机位与限制 |
|---|---|---:|---|---|
| `x213e33a2` | [DVIDS 551356](https://www.dvidshub.net/video/551356/arm-circles) | 9.00–25.70 | 未知 | 双脚固定、双臂绕环，未列入 31 类。 |
| `x66cfe683` | [DVIDS 697854](https://www.dvidshub.net/video/697854/out-out-forward) | 3.50–9.00 | 未知 | 绳梯进出步，双臂未过头，低分辨率。 |
| `x4a8f9d6f` | [DVIDS 551863](https://www.dvidshub.net/video/551863/walking-quad-stretch) | 3.00–8.00 | 未知 | 双脚着地、双臂自然下垂，无模板动作。 |

## 近似变式与取景歧义 · 4 窗

这些窗口不指定唯一正确模板。单列实际建议及拒判，观察器械、支撑点、换侧和出画对建议的影响。

| 匿名编号 | 来源 | 原片秒 | 标签 | 机位与限制 |
|---|---|---:|---|---|
| `xb18ccb6f` | [DVIDS 636831](https://www.dvidshub.net/video/636831/band-side-lateral-raise) | 1.00–9.60 | 歧义 | 上半屏正面单臂弹力带侧平举，侧别与器械有别。 |
| `xe0a3a153` | [MM-Fit w19](https://zenodo.org/records/7607736#file-w19_rgb.mp4) | 178.00–205.00 | 歧义 | 跪姿俯卧撑，支撑点不同，保留原选片整窗。 |
| `xaa66ffa2` | [DVIDS 551863](https://www.dvidshub.net/video/551863/walking-quad-stretch) | 21.40–29.00 | 歧义 | 斜前行进式股四头肌拉伸，含迈步与换侧，右踝有自遮挡。 |
| `x0bc1c322` | [MM-Fit w16](https://zenodo.org/records/7607736#file-w16_rgb.mp4) | 2546.20–2558.50 | 歧义 | 近正面臂腿开合，头顶、手腕与部分脚尖出画，最高位未核实。 |

## 同源复测 · 7 窗

同一动作的另一机位、另一个时段、局部或截断窗口只作复测。开合跳的片头片尾即使都不完整，仍可辨认练法。休息段不应触发明确建议。

| 匿名编号 | 来源 | 原片秒 | 标签 | 机位与限制 |
|---|---|---:|---|---|
| `x5c7c2864` | [DVIDS 283728](https://www.dvidshub.net/video/283728/push-up-demonstration) | 48.10–51.60 | `pushup` | 与主组俯卧撑同机位，另一个侧面普通俯卧撑窗口。 |
| `x24d4129e` | [DVIDS 757660](https://www.dvidshub.net/video/757660/one-minute-glute-bridge-challenge) | 41.60–49.15 | `bridge` | 紧接主组臀桥的同机位地面臀桥。 |
| `x363fde7d` | [DVIDS 639889](https://www.dvidshub.net/video/639889/abdominal-crunch) | 0.40–9.30 | `crunch` | 与主组卷腹同时段，上半屏斜侧面。 |
| `x98489e59` | [DVIDS 757666](https://www.dvidshub.net/video/757666/one-minute-wall-sit-challenge) | 34.50–38.20 | 未知 | 靠墙静蹲同源休息，站立或调整脚位。 |
| `x6ca5f203` | [DVIDS 551825](https://www.dvidshub.net/video/551825/side-straddle-hops) | 12.80–14.10 | `jumpingJack` | 主组斜前开合跳的残次，仍在做开合跳，无完整周期。 |
| `x3a858fbf` | [DVIDS 551863](https://www.dvidshub.net/video/551863/walking-quad-stretch) | 22.80–24.40 | `quadStretch` | 行进式拉伸中单独的站姿左腿稳定保持段，短窗。 |
| `x2ae5d7c5` | [DVIDS 551863](https://www.dvidshub.net/video/551863/walking-quad-stretch) | 26.95–28.40 | `quadStretch` | 行进式拉伸中单独的站姿右腿保持段，腕踝自遮挡，短窗。 |

## 已公开的开合跳专项复测 · 3 窗

与[专项清单](../real-video/jack-audit.json)重合。前两窗相互重叠，前后分腿跳曾作为侧向开合计次反例。此处将方向近似的变式单列，避免由旧计数预期推断新的练法标签。

| 匿名编号 | 来源 | 原片秒 | 标签 | 机位与限制 |
|---|---|---:|---|---|
| `xdf6383dd` | [MM-Fit w20](https://zenodo.org/records/7607736#file-w20_rgb.mp4) | 2972.80–2984.00 | `jumpingJack` | 正面开合跳，已进入开合跳专项复核。 |
| `x6ca2440a` | [MM-Fit w20](https://zenodo.org/records/7607736#file-w20_rgb.mp4) | 2973.43–2974.65 | `jumpingJack` | 上一行中的残次，仍属开合跳，已进入专项复核。 |
| `x90f1cefd` | [DVIDS 551830](https://www.dvidshub.net/video/551830/split-jack-forward) | 8.50–16.70 | 歧义 | 双臂过头、双脚前后交替的分腿跳，方向不同，已进入专项复核。 |

## 开发集同源 · 4 窗

分别与开发记录 `climber__c` 和 `climber__b`、`plank__b`、`quadStretch__clip` 和 `quadStretch__alternateClip`、`childPose__clip` 同源。时间窗或裁切可以不同。

| 匿名编号 | 来源 | 原片秒 | 标签 | 机位与限制 |
|---|---|---:|---|---|
| `x2c94333e` | [DVIDS 558587](https://www.dvidshub.net/video/558587/mountain-climbers) | 11.10–21.48 | `climber` | 先单腿长停，再快速交替登山跑，双脚局部重叠。 |
| `x98c8e93b` | [DVIDS 640237](https://www.dvidshub.net/video/640237/plank) | 0.80–11.00 | `plank` | 下半屏侧面前臂平板，含起落。 |
| `x64304fdc` | [DVIDS 699175](https://www.dvidshub.net/video/699175/quad-stretch) | 6.00–17.00 | `quadStretch` | 斜前低清裁取前景站姿股四头肌拉伸，含换侧，腕踝重叠。 |
| `xe2d57d83` | [DVIDS 753717](https://www.dvidshub.net/video/753717/child-pose) | 9.50–13.40 | `childPose` | 斜侧面婴儿式稳定保持。 |

## 来源与处理范围

- DVIDS 以各行所链原页及[使用说明](https://www.dvidshub.net/about/copyright)为准。757660 和 757666 含不可分发的受限部分，仅作本地复核。上下分屏的弯举、单臂侧平举、卷腹和平板保留指定视角。原画面 1024 × 576，横向范围 [256,768)，上半屏纵向 [0,288)，下半屏 [288,576)。699175 取前景人，原画面横向 [0,80)、纵向 [16,124)，放大至 320 × 432。裁切不改时间轴。
- [MM-Fit 原始录像与署名](https://zenodo.org/records/7607736)采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。原文件名为对应编号加 `_rgb.mp4`。本地节选从 w16 第 2543 秒、w17 第 2168 秒、w19 跪姿片第 178 秒及侧平举片第 1735 秒、w20 第 2968 秒开始。表中已加回起点。w19 的两窗来自同一原片。
- 器械伸膝来自[原论文的补充视频 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC9019374/)，按 [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/) 在本地非商业复核。这里仅列来源与观察，不提供视频、画面、音频或逐帧人体记录。

The appearance of U.S. Department of War (DoW) visual information does not imply or constitute DoW endorsement.

## 本地复现输入

[prepare.py](prepare.py) 只生成供两路识别共用的输入。用 Python 3.12 和[真人复测依赖](../real-video/requirements.txt)，从项目根目录执行。需要自行备齐有权使用的原片和私有清单。公开文章、观察文字和来源页不会送入识别器。

1. 在忽略目录准备 UTF-8 JSON 清单。顶层 `cases` 为数组，每项仅需 `id`、`file`、`start`、`end`、`sha256`。用表中匿名编号，文件名可相对于清单目录填写。哈希为本地实际输入文件的完整 SHA-256。先复核裁切及时间轴再锁定。对已节选的文件，起止秒应减去相应的原片起点，区间右端不含。
2. 在清单顶层加入下列 `controls` 数组，或将数组单独保存并通过 `--controls` 传入。纯灰和混合动作的预期是拒绝给出单一练法建议。右半遮挡用于观察普通俯卧撑的识别变化。三者都单列。

```json
[
  {"id":"s00000001","mode":"flat","width":640,"height":360,"frames":90},
  {"id":"s00000002","mode":"concat","ids":["x924d1081","x2458e82d"],"width":640,"height":360},
  {"id":"s00000003","mode":"maskRight","ids":["x2458e82d"]}
]
```

```sh
python -B test/motion-recognition-31/prepare.py --manifest build/frozen19/manifest.json --controls build/frozen19/controls.json --out build/probe19
```

先验证各视频哈希。PyAV 按显示时间戳取覆盖每个 15 Hz 采样时刻的帧，忽略音轨。纯灰各通道取 127。拼接对照先分别采样背蹲和俯卧撑，再按顺序拼接。各段等比缩放，居中补灰至 640 × 360。遮挡对照在俯卧撑画面宽度的一半处开始，将右半边填灰。全部变换均在抽图和姿态检测前完成。

- 每个窗口重新启动 MediaPipe Full 单人 CPU 视频检测，图像长边至多 960 像素。匿名 JSON 顶层只有 `frames` 和 `aspect`。每帧只含从零开始的秒数 `t`、33 个图像点 `p` 和 33 个世界点 `w`，未检出则两组点均为空，保留时间位置。
- 同一批采样帧中，按 `int(N * (0.1 + k * 0.8 / 6))` 取图，`N` 为窗口总帧数，`k` 从 0 到 6。每个匿名 NPY 文件存 7 张 BGR 图，按帧、高、宽、通道排列，类型 `uint8`。普通窗口保留输入画面分辨率。
- 本次 32 个预选窗口有 3,827 个采样时刻，3 个派生窗口分别有 90、237、91 个，合计 4,245 个。派生窗口重复使用原素材，不增加独立来源数。JSON、NPY 与本地清单均留在忽略目录。
