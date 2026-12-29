# 动作研究室 · Motion Studio

在浏览器中导入单人健身视频，对照原片与三维肌骨人体，逐帧查看关节角、动作阶段和参与肌群。内置杠铃背蹲还可以比较不同负重假设下的 OpenSim 肌肉拉力估计。

**[V9 器材追踪与肩推对照](v9/README.md)**　6 类动作、14 段实拍。先在画面中追踪杠铃片、杆轴和哑铃，再判断哪只手可以参与约束。提供[分动作结果](v9/metrics.json)、[关闭握把约束的对照](v9/press-ablation.json)和自有视频检测命令。使用同批视频标定，尚未接入默认上传流程。

**[V8 卧推遮挡与握持对照](v8/README.md)**　6 类动作、14 段同片复测。三处短缺口恢复 10 帧，均标为推断。查看[运动模型诊断](v8/diagnostics.json)和[两套教学网格结果](v8/metrics.json)。

**[V7 全身肌骨重建与 V6 对照](v7/README.md)**　6 类动作、14 段真人视频，提供 OpenSim 求解器、回放工具和[汇总指标](v7/metrics.json)。原片与逐帧数据留在本地，网页导入仍沿用现有管线。

**[在线查看器材与动作目录](https://mts-best.github.io/motion-studio/)**　·　[下载本地版 ZIP](https://github.com/mts-best/motion-studio/archive/refs/heads/main.zip)　·　[单文件离线目录](https://raw.githubusercontent.com/mts-best/motion-studio/main/docs/equipment/index.html)

在线版仅提供目录和器材说明。分析自己的视频请下载 ZIP 并完整解压，安装 Node.js 24 后，在 Windows 双击 `Start.cmd`，其他系统可在解压目录运行 `node server.cjs`。打开终端显示的本地网址。运行已构建的分析页无需安装开发依赖。下载包包含三维男女模型和公开示例，不包含 61 段本地实拍回放与私人数据。

**[自动识别 31 类动作](http://127.0.0.1:8787/?import=auto)**　启动本地版，导入一段单人单动作视频或选弹窗中的实拍示例。点击「开始识别」，核对候选后再点「确认并回放」。默认按 33 点姿态排序。55 段开发正例首选命中 51 段，另有 5 段复核与 1 段计次反例。规则参考了这批视频的错例，不能据此推算新用户的准确率。[逐类结果与复测方法](lab/recognition/README.md)

**[器材自动识别与短时握杠复核](equipment/README.md)**　单视频导入时，按选定动作分析，同时检查肩部杆线。本机可选装 CLIP 分类器。自动候选不改动作、计次或肌群。61 段开发视频中，38 段使用器材，其中 17 段通过分类门槛，10 段判对。长遮挡仍需复核。

**[开发树与实验数据](docs/development-tree.md)**　·　[探索科技树](https://github.com/mts-best/motion-studio/blob/explore/docs/development-tree.md)　·　[研究记录](https://github.com/mts-best/motion-studio/tree/explore/lab/explore)　·　[版本工具](lab/README.md)　·　[开源项目实测](docs/upstream-results.md)　·　[协作看板](docs/work-board.md)　·　[提交问题](https://github.com/mts-best/motion-studio/issues/new/choose)

[![运动分析技术树，从真人视频到人体重建、肌肉分析、动作解析和真人复测](docs/tech-tree.svg)](docs/development-tree.md)

**[器材说明与分侧观察](docs/equipment.md)**　[按器材查看 12 种练法](http://127.0.0.1:8787/catalog.html?feature=equipment) · [导入背杠深蹲](http://127.0.0.1:8787/?import=backSquat&gear=backBar) · [导入坐姿腿屈伸](http://127.0.0.1:8787/?import=legExtension&gear=seatedExtension)。后面三个入口需先启动本地服务。器材由人指定，视频分侧观察与原计次分开显示。

**[统一动作目录](http://127.0.0.1:8787/catalog.html)**　[录像计次](http://127.0.0.1:8787/catalog.html?feature=recorded) · [动作纠错](http://127.0.0.1:8787/catalog.html?feature=form) · [静态拉伸](http://127.0.0.1:8787/catalog.html?feature=static) · [动态拉伸](http://127.0.0.1:8787/catalog.html?feature=dynamic) · [双片对比](http://127.0.0.1:8787/catalog.html?feature=paired)。先启动本地服务。网页导入默认使用 MediaPipe Full 33 点，内置深蹲可切换 133 点标记，自选视频的 RTMW 133 点辅助需离线处理。

**[录像计次与动作复核](docs/recorded-review.md)**　[打开本地深蹲示例](http://127.0.0.1:8787/?demo=squat&review=1) · [计次实验](lab/counting/README.md) · [动作纠错范围](lab/form/README.md) · [虚拟机位](lab/multiview/README.md)。选择 15 帧/秒导入录像，点击「动作复核」并选择秒数回看。同片复核支持深蹲、过顶推举和杠铃划船。原始记录中的 45 段计次正例有 20 段完全相符，实验方案有 31 段。保留原计次、阶段和导出，实验读数单列。

**真人视频对照**　[Sports2D、Repchek 与 MotionCoach](docs/upstream-results.md) 已分别验证关节定位、计次与双片对齐。61 段开发样本中，Sports2D 主体轨迹辅助前后均有 20/45 段计次相符。网页保留现有 33 点方案。

[按动作找数据](docs/resources.md#按动作选择候选数据) · [参考项目与数据总表](docs/resources.md) · [邀请协作者与第一次提交](docs/collaboration.md) · [贡献指南](CONTRIBUTING.md)

## 体验与试测

**三维人体和点位对照**　[男性体型](http://127.0.0.1:8787/?physique=male) · [女性体型](http://127.0.0.1:8787/?physique=female) · [模型来源和边界](docs/physiques.md) · [61 段配对结果](docs/dense-results.md) · [离线复测方法](docs/dense-method.md)。在同一动作的同一帧切换体型。浏览器导入仍用 33 点，133 点辅助通过离线批处理和本地回放包体验。

**健身与拉伸**　[新增 11 个动作及 18 段实拍结果](docs/fitness-validation.md) · [31 个模板与拍摄条件](docs/movements.md)。导入时选「拉伸与动态活动」，静态按保持区间计时，摆腿按同侧往返计次。教学颜色显示目标区域，无法推算拉力。

**首批真人试测**　[20 个动作逐项结果和原片时间](docs/real-video-validation.md) · [中英名称与动作说明](docs/movement-glossary.md) · [戴夫健身选段](docs/dave-candidates.md) · [本地复测与回放](test/real-video/README.md)。40 个片段中，19 段的程序计次或计时与 AI 抽帧目测相符。尚无独立教练标注，跨人准确率待验证。

**双视频试用**　启动本地服务后打开 [动作目录](http://127.0.0.1:8787/catalog.html) 或 [双视频对比](http://127.0.0.1:8787/?compare=1)。897 项可检索，31 个模板支持自动推荐和手选单片分析，其中 9 种可做逐次对照。内置 3 段真人记录。跨人精度和两段独立视频的浏览器同步仍待验证。

- [动作清单和拍摄条件](docs/movements.md) · [双视频操作](docs/paired-video.md) · [候选视频](docs/video-sources.md) · [参考项目评估](docs/reference-projects.md)
- [项目协作看板](docs/work-board.md) · [需求和架构](docs/requirements.md) · [验收标准](docs/acceptance.md) · [验证记录](docs/verification.md) · [AI 分工与远程协作](docs/ai-collaboration.md)

![真人背蹲关键点和 OpenSim 估计拉力](docs/opensim-squat.png)

上图为原片 7.27 秒的背蹲，按 **20 kg 假设负重** 着色。关节接近模型限位，部分肌束已达到设定上限。[基础姿态对照](docs/squat.png) · [全部任务](https://github.com/mts-best/motion-studio/issues)。原片来自 Goulart / [wger](https://wger.de/api/v2/video/145/)，画面经节选、裁切和标注，按 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 分享。

**V3 肌电与拉力对照**　启动后打开 [同步回放](http://127.0.0.1:8787/squat-v2.html#activity)，点击曲线定位帧，或导出 CSV。也可以本地导入深蹲或杠铃背蹲，选择「肌电估计」查看股外侧肌和股内侧肌的预测相对活动。只有内置杠铃片段附带预计算的 OpenSim 拉力。两种读数均为估计。详见 [16 人留一验证与局限](activity/README.md) 和 [OpenCap 坐标导入](opencap/README.md)。

生成默认进入 V3 的离线单文件可运行 `node build.cjs --activity --offline build/squat-activity.html`。原视频、模型和曲线随文件打包，用户自己的视频只在主应用导入。

**新旧骨架对照**　启动后打开 [杠铃背蹲模型对照](http://127.0.0.1:8787/squat-v2.html)。可以分别查看个体化骨架、握杆约束、单独的肌腹形变及两种产生相同关节力矩的肌肉分配。[方法、适用范围与复现](comparison/README.md)

## 在本机运行

安装 Node.js 24，使用支持 WebGL 2 和 WebAssembly 的浏览器。下载并解压仓库后，Windows 用户可双击 [Start.cmd](Start.cmd)。也可以在终端运行以下命令。

```sh
git clone https://github.com/mts-best/motion-studio.git
cd motion-studio
node server.cjs
```

服务启动后打开 [真人杠铃深蹲](http://127.0.0.1:8787/?demo=squat) · [哑铃弯举](http://127.0.0.1:8787/?demo=curl) · [侧平举](http://127.0.0.1:8787/?demo=raise) · [自重深蹲 Moco](http://127.0.0.1:8787/)。

程序只监听本机 `127.0.0.1:8787`。终端中按 Ctrl+C 可停止该终端启动的服务。直接双击 `public/index.html` 无法加载所需模块。仓库包含浏览器包、三维人体、姿态模型、三段真人视频和识别结果。查看示例和导入视频均可离线运行，无须安装 npm 包或 OpenSim。已在 Windows 和 Node.js 24 上测试。

## 先看一组对照

1. 在“真人对照”选择“杠铃深蹲”。左边是画面和识别关键点，右边是相同时刻的通用解剖人体。“近似原视角”按全段肩轴对应的平均水平方向布置相机，没有做摄像机标定。可拖动旋转。点“最大角度”或“蹲底”，再切正面、侧面、背面观察。
2. 点击 **OpenSim IK** 可切回基础视频复刻。在此模式，“双脚支撑”按站距固定、双侧对称重建下肢。“背杠”用模型的肩、肘、腕骨段长度求解握姿。关闭“背杠”能看识别到的上肢，关闭“双脚支撑”可看未经对称约束的三维重定向，遮挡时可能出现腿交叉或悬脚。肌肉着色表示典型肌群的作用。原视频保持不变。
3. **真人杠铃背蹲的力学对照**可以在原有姿态数据和 OpenSim Gait2392 的条件拉力估计之间切换。点 **133 点** 可切换 [RTMW 与 MediaPipe 叠图](wholebody/README.md)，不改变已经求好的关节角。固定同一帧，比较 **0、20、40 kg** 三档假设负重对肌肉拉力的影响。视频中的实际重量和杠铃尺寸均未标定，0 kg 代表模型中不加外部负重。默认 20 kg。按单侧显示 46 个单元，左右对称，90 个单元有网格映射。切到 40 kg 时，146 帧中有 40 帧的残差超过 1 N·m，界面隐藏这些帧的拉力，导出 CSV 时对应栏留空。JSON 保留基础的 33 点记录。这些预计算结果仅对应内置片段，不能视为受试者的实测肌力。详见[力学方法与限制](biomechanics/README.md)和[杠铃标记与误差](bar-track/README.md)。
4. **自重深蹲**在“动作库”里。选择“作用 / 拉力”可查看另一组独立的 [OpenSim Moco 预测性仿真数据](public/assets/squat.json)。仿真使用一条固定足的矢状面支链和九个等效肌肉单元，左右镜像，不能将双侧读数相加。股广肌群接近激活饱和。拉力色标的六个位置依次为 0、100、350、900、2000、8400 N，区间内线性插值。灰色部分没有单独求解。“作用”按主力、协同、稳定分类，点名称可单独显示并查看作用。
5. **哑铃弯举和侧平举**在“真人对照”中使用实拍片段，在“动作库”中使用合成教学动画。实拍片段的下肢未完全入镜，默认采用站姿补全，画面中的腿不能用来评价站姿。右侧要点是按角度分段提供的通用教学说明，不能诊断动作或评估受伤风险。

## 导入自己的视频

点击“导入视频”，选择文件或拖入。推荐手机固定机位，单人、四肢全程入镜、光线充足、背景简单。系统支持浏览器能解码的格式，优先 H.264 MP4。选 0.3–60 秒和 8、15、24 帧/秒之一。默认给出动作候选，确认后绑定模板，也可直接手选。自由动作提供通用姿态和膝角，不预设参与肌群。需要观察左右不对称、跳跃或单腿动作时关闭支撑与站姿补全，或选自由动作。上肢遮挡严重时会用另一侧近似。小幅运动、遮挡、宽松衣服、相机移动、多人同框都可能导致错误。

点击“开始识别”后，浏览器读取视频帧，使用 [MediaPipe Pose Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/pose_landmarker/web_js) 在本机估计 33 个关键点。原片及关键点均不会发往服务端。回放视频静音。可拖动曲线、逐帧查看、调速或隐藏原片。曲线按原始估计关节角生成，包含去尖峰处理，不按显示时的支撑约束重算。单目深度、绝对位移、腾空高度与肢体扭转并不能唯一恢复。缺测时曲线断开，人体可能保持或插值。“可见度”仅反映取点情况，无法评判动作质量。

在原片可见时，点击“导出”可保存当前对照图。示例图片有[深蹲](docs/squat.png)、[弯举](docs/curl.png)和[侧平举](docs/raise.png)。还可查看[深蹲逐帧数据](docs/squat.csv)。

本次导入和记录在刷新页面后消失。要保存时，请在刷新前点“导出动作记录 · JSON”。下次用“动作记录 → 打开”恢复三维回放。JSON 含文件名、时间、动作类型、采样率、画面纵横比、画面与三维坐标及可见度，不含原视频。CSV 适合分析角度、计数和逐帧坐标。导入的深蹲可另存相对肌电估计 CSV。单机位无法直接测量个体肌力、肌电、关节载荷或地面反力。身体坐标也有隐私属性，请谨慎分享。

## 已完成的实验

下表列出基础姿态结果，未施加 OpenSim 约束。背蹲的 IK 膝屈曲峰值约 119.9°，接近关节限位。两个结果都缺少实测对照，不能用角度差证明精度提高。

以下为在本机用应用的“重新识别示例”功能按 15 Hz 实际运行得到的记录。点击“真人对照”加载相同的原片与 JSON。可重新计算或导出后再检查。下表是算法输出，原视频无同步测角、测力或肌电真值。计次只覆盖完整的起止周期。

| 视频片段 | 检测到人体的采样帧 | 完成次数 | 最大估计角 | 姿态记录 |
|---|---:|---:|---:|---|
| [杠铃背蹲](public/assets/squat.mp4) | 146 / 146 | 2 | 屈膝 104.4° | [JSON](public/assets/squat-record.json) |
| [哑铃弯举](public/assets/curl.mp4) | 164 / 164 | 4 | 屈肘 108.6° | [JSON](public/assets/curl-record.json) |
| [哑铃侧平举](public/assets/raise.mp4) | 125 / 125 | 4 | 上臂相对躯干 95.7° | [JSON](public/assets/raise-record.json) |
| [仿真侧面测试片](public/assets/sample.mp4) | 48 / 48 | 1 | 屈膝 88.5° | [JSON](test/records/sample.json) |

**弯举和侧平举**　[真人片段测试](docs/exercises.md#真人上肢片段的回放检查)覆盖角度、计次、三维回放和逐帧 CSV。两者使用肌肉教学标签。当前训练过的肌电估计仅适用于深蹲，详见[肘部肌电与肩外展的候选数据](docs/resources.md#按动作选择候选数据)。

**为什么保留未约束回放**　最后一行的来源是 Moco 仿真，原始模型膝屈曲峰值 100.0°。仅由这段渲染图像重估得到 88.5°，峰值相差 11.5°。在未约束的重建中两踝最大高差 24.9 cm，最小横向有符号间距约 −7.0 cm，出现了交叉。加约束后模型踝间距为 29.85 cm、等高。这个改进来自几何假设，不能用于证明个体测量精度。真人样本也不具备评价角度精度的地面真值。

## 复现与开发

修改源码时，在仓库根目录安装锁定版本的依赖并重新打包。检查命令使用仓库内的模型与记录。分工、验证方式和提交建议见[协作指南](CONTRIBUTING.md)。

~~~sh
npm ci
npm run build
node test/exercises/check.mjs --atlas
node test/retarget/check.cjs
node test/records/check.mjs
node test/study.mjs
node test/retarget/backbar.cjs
node test/retarget/support.cjs
node test/retarget/support.cjs public/assets/squat-record.json --bar --fixture
node test/retarget/support.cjs public/assets/curl-record.json --fixture
node test/retarget/support.cjs public/assets/raise-record.json --fixture
node test/activity.mjs
npm start
~~~

### 重新制作示例片段（可选）

仓库仅附带节选和转码后的示例。若需复现视频处理过程，请从下表的 wger 官方链接获取 Goulart 原片，依照表中的文件名放入仓库根目录下的 `downloads/`。在 PowerShell 7 中确认 `ffmpeg`、`ffprobe` 可从 PATH 调用，且 FFmpeg 提供 `libx264` 编码器。

| 动作 | 原片及保存文件名 | wger 记录 |
| --- | --- | --- |
| 杠铃背蹲 | [squat.mp4](https://wger.de/media/exercise-video/615/341081aa-218d-4011-8e71-fe3ffde3a20e.mp4) | [145](https://wger.de/api/v2/video/145/) |
| 哑铃弯举 | [curl.mp4](https://wger.de/media/exercise-video/92/4b2bd6aa-6104-48c1-a7db-4a333dc2aff0.mp4) | [224](https://wger.de/api/v2/video/224/) |
| 侧平举 | [raise.mp4](https://wger.de/media/exercise-video/348/db747ec0-6f38-4735-a0e4-5e5048a7536c.mp4) | [184](https://wger.de/api/v2/video/184/) |

以下命令在单独的目录生成片段并核对帧数。如需替换现有示例，将输出目录改为 `public/assets`。视频处理脚本不会更新对应的姿态记录或力学结果。

```powershell
pwsh -File docs/prepare-video.ps1 -SourceDirectory downloads -OutputDirectory build/clips
```

## 说明与素材许可

- [识别模型、来源和限制](docs/detection.md) · [姿态重建](docs/retarget.md) · [动作和肌肉说明](docs/exercises.md)
- [视频改编命令](docs/prepare-video.ps1) · [OpenSim 力学](biomechanics/README.md) · [参与协作](CONTRIBUTING.md)
- 三段真人视频来自 Goulart / wger，视频编号 [145](https://wger.de/api/v2/video/145/)、[224](https://wger.de/api/v2/video/224/)、[184](https://wger.de/api/v2/video/184/)。经过节选、裁切或缩放、转码和本机关键点提取。真人视频片段、对照图和配套姿态数据按 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 分享。
- human-muscle-rig © 2026 Robin Neubauer，改编自 BodyParts3D © The Database Center for Life Science，均按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 授权。本项目新增骨骼重定向及着色，见[原始声明](public/assets/attribution.txt)、[Three.js](public/assets/three-LICENSE.txt)、[MediaPipe 资源](public/vendor/vision/SOURCES.txt)及[许可](public/vendor/vision/LICENSE.txt)。
