# Motion Studio 参考项目与数据来源

[回到项目](../README.md) · [协作指南](collaboration.md) · [认领任务](https://github.com/mts-best/motion-studio/issues)

[七个开源项目的实跑状态与许可](reference-projects.md) · [动作目录数据来源](../catalog/README.md) · [戴夫健身视频选材](video-sources.md) · [双视频对比设计](paired-video.md)

先按动作找入口。**已接入**表示本仓库已有数据、处理代码或回放。**独立演示**表示在相关实验中用过，当前应用没有集成。**候选**表示查阅过或做过初筛，未用于当前模型训练。浏览内置示例无需另下训练集、RTMW 权重或 OpenSim 模型。

| 想研究的动作 | 仓库现有结果 | 下一步可用的资料 |
| --- | --- | --- |
| 杠铃深蹲 | [视频到关节角和拉力](../biomechanics/README.md) · [两块肌肉的时序预测](../activity/README.md) | [MIA、OpenCap 与实测肌电](#深蹲肌电与视频运动学) |
| 自重深蹲、深蹲起立 | [Moco 运动轨迹](../public/assets/squat.json) · [分组映射](../public/assets/forces.json) | [全身和深屈曲模型](#全身模型候选) |
| 哑铃弯举、侧平举 | [真人回放测试](exercises.md#真人上肢片段的回放检查) · [肌肉标签依据](exercises.md#肌肉标签与动作要点的依据) | [肘部肌电、肩外展和负重动作](#按动作选择候选数据) |
| 行走、咀嚼 | [早期独立演示的来源](#行走脑电与咀嚼的独立演示) | 步态用 OpenSim 与 PhysioNet，颌面用 ArtiSynth |
| 解剖结构与可视化 | [人体骨架、肌肉和蒙皮](#生物力学与三维人体) | [Blender 体素渲染](#blender-体素着色与器官可视化) |

下文链接指向上游项目、论文及数据页。代码、模型、训练权重、视频和原始数据的许可需分别核对。引用某个项目不表示其全部文件已随本仓库发布。

## 真人视频、关键点与杠铃

| 来源 | 在项目中的用途 | 本地数据与处理说明 |
| --- | --- | --- |
| Goulart / [wger 项目](https://github.com/wger-project/wger) · [杠铃深蹲 145](https://wger.de/api/v2/video/145/) · [弯举 224](https://wger.de/api/v2/video/224/) · [侧平举 184](https://wger.de/api/v2/video/184/) | 真人对照，保留同期视频与姿态。节选、裁切、转码及标注按 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 分享 | [片段与署名](../public/assets/examples.json) · [视频准备脚本](prepare-video.ps1) |
| [MediaPipe 源码](https://github.com/google-ai-edge/mediapipe) · [Pose Landmarker Web](https://ai.google.dev/edge/mediapipe/solutions/vision/pose_landmarker/web_js) · [Full 模型](https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_full/float16/1/pose_landmarker_full.task) | Tasks Vision 0.10.21 与 Full float16 v1 在浏览器本机识别人体 33 点，保存图像坐标和估计三维坐标 | [识别说明](detection.md) · [版本与校验值](../public/vendor/vision/SOURCES.txt) · [深蹲记录](../public/assets/squat-record.json) |
| [OpenMMLab MMPose](https://github.com/open-mmlab/mmpose) · [RTMW 权重包](https://download.openmmlab.com/mmpose/v1/projects/rtmw/onnx_sdk/rtmw-dw-x-l_simcc-cocktail14_270e-384x288_20231122.zip) · [ONNX Runtime](https://onnxruntime.ai/) · [源码](https://github.com/microsoft/onnxruntime) | 离线获取 133 个二维点，[61 段纠偏对照](dense-results.md)已跑完，默认仍用 33 点。内置背蹲中，肩、髋、膝、踝参与 IK 拟合。手部可核对握杆姿势。未打包权重 | [模型与复现步骤](../wholebody/README.md) · [六帧叠图](../wholebody/review.jpg) · [逐帧结果](../wholebody/dense.json) |
| [COCO-WholeBody 标注顺序](https://github.com/jin-s13/COCO-WholeBody/blob/master/data_format.md) · [MMPose 点位名称](https://github.com/open-mmlab/mmpose/blob/main/configs/_base_/datasets/coco_wholebody.py) | 17 个身体点、6 个足部点、68 个面部点及 42 个手部点。遮挡时依然可能给出坐标 | [叠加实现](../src/detail.js) · [对比实验 #1](https://github.com/mts-best/motion-studio/issues/1) |
| [项目自标的杠铃标记](../bar-track/README.md) | 在 24 帧标注两端可辨认的特征，用 [OpenCV](https://github.com/opencv/opencv) 模板匹配补齐至 146 帧。杠铃标记单独计数 | [跟踪脚本](../bar-track/track.py) · [坐标](../bar-track/bar.json) |

RTMW 的模型选择参考 [RTMLib Wholebody 的 performance 配置](https://github.com/Tau-J/rtmlib/blob/main/rtmlib/tools/solution/wholebody.py)。本仓库[直接调用 ONNX Runtime](../wholebody/run.py)，未使用 RTMLib 检测器。[MMPose 源码许可](https://github.com/open-mmlab/mmpose/blob/main/LICENSE)与预训练权重的使用条件需分开核对。

## 生物力学与三维人体

| 来源 | 用途与边界 | 项目入口 |
| --- | --- | --- |
| [OpenSim 核心库](https://github.com/opensim-org/opensim-core) · [Gait2392 模型目录](https://github.com/opensim-org/opensim-models/tree/master/Models/Gait2392_Simbody) | 真人背蹲采用通用模型、13 个虚拟标记和双侧支撑约束。模型文件署名包括 Delp、Thelen、Anderson、Seth 等，许可见原模型及 [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) | [复现与误差](../biomechanics/README.md) · [虚拟标记](../biomechanics/fit.trc) · [关节坐标](../biomechanics/squat-ik.mot) |
| [OpenSim 静态优化示例](https://opensimconfluence.atlassian.net/wiki/spaces/OpenSim/pages/53084318/Custom%2BStatic%2BOptimization%2Bin%2BMATLAB) · [SciPy 有界最小二乘](https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.lsq_linear.html) | 根据逆动力学力矩及肌肉力臂，自行实现有界静态分配。地面反力和杠铃负重均为模型假设 | [计算脚本](../biomechanics/dynamics.py) · [三档结果](../biomechanics/loads.json) · [敏感性实验 #2](https://github.com/mts-best/motion-studio/issues/2) |
| [Moco 深蹲起立教程](https://opensimconfluence.atlassian.net/wiki/spaces/OpenSim/pages/53089435) · [Moco 论文](https://doi.org/10.1371/journal.pcbi.1008493) | 自重深蹲使用独立的 3 自由度、9 单元模型做预测仿真。与视频背蹲的模型、输入和力值定义不同 | [动作曲线](../public/assets/squat.json) · [肌群映射](../public/assets/forces.json) |
| [human-muscle-rig v1.2.0](https://github.com/robin38n/human-muscle-rig/releases/tag/v1.2.0) · [BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/) | [男、女两套三维肌骨体型](physiques.md)。human-muscle-rig © 2026 Robin Neubauer，基于 BodyParts3D © The Database Center for Life Science。模型按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 署名。本项目增加重定向、杠铃和着色 | [原始署名](../public/assets/attribution.txt) · [拉力与网格对应](../biomechanics/atlas.json) · [重建说明](retarget.md) |
| [Three.js](https://threejs.org/) · [渲染库源码](https://github.com/mrdoob/three.js) · [esbuild](https://esbuild.github.io/) · [构建工具源码](https://github.com/evanw/esbuild) | 浏览器渲染、肌肉点选与打包 | [渲染代码](../src/body.js) · [版本锁定](../package-lock.json) · [几何检查](../test/retarget/README.md) |

**复现入口**

- [OpenSim GUI 4.6](https://github.com/opensim-org/opensim-gui/releases/tag/4.6) · [Python 4.6](https://pypi.org/project/opensim/4.6/) · [模型仓库](https://github.com/opensim-org/opensim-models) · [官方工作流](https://opensimconfluence.atlassian.net/wiki/spaces/OpenSim/pages/53088203)。详见[本项目的 IK 和动力学假设](../biomechanics/README.md)。
- [逆动力学教程](https://opensimconfluence.atlassian.net/wiki/spaces/OpenSim/pages/53084338/ISB%2BTutorial%2B2017) · [静态优化原理](https://opensimconfluence.atlassian.net/wiki/spaces/OpenSim/pages/53089619/How%2BStatic%2BOptimization%2BWorks) · [MocoInverse 示例](https://github.com/opensim-org/opensim-core/blob/main/Bindings/Python/examples/Moco/example3DWalking/exampleMocoInverse.py)。MocoInverse 是可比较的研究方法。仓库中的视频背蹲采用有界静态分配。
- [human-muscle-rig 源码](https://github.com/robin38n/human-muscle-rig)使用 MIT 许可。[发布网格与上游处理说明](https://github.com/robin38n/human-muscle-rig/blob/main/docs/sources.md)和 [BodyParts3D 数据记录](https://doi.org/10.18908/lsdba.nbdc00837-000)可用来追溯解剖结构。详见[模型署名](../public/assets/attribution.txt)。
- [体型标定](../calibration/README.md) · [同一力矩的两种肌肉分配](../comparison/README.md) · [逐帧形变](../src/deform.js)。对照图中的肌腹形变采用几何近似。

## 深蹲肌电与视频运动学

| 来源与状态 | 当前使用方式 | 适用范围 |
| --- | --- | --- |
| **已训练** · Mohr、Schön、von Tscharner、Nigg（2018） [Mendeley Data v1](https://doi.org/10.17632/37wyv32y8j.1) · [采集方案](https://doi.org/10.3389/fphys.2018.00566) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | 膝角计与双极肌电同步记录。经滤波、归一化和回归，用 16 人的平地试次留一人验证 | [股外侧肌和股内侧肌的相对活动](../activity/README.md)。未同步记录本仓库的杠铃视频 |
| **已测试导入** · [OpenCap](https://www.opencap.ai/) · [论文](https://doi.org/10.1371/journal.pcbi.1011462) · [核心流程](https://github.com/opencap-org/opencap-core) · [下游处理](https://github.com/opencap-org/opencap-processing) | 用[官方深蹲样例](https://github.com/opencap-org/opencap-processing/tree/72b5416bf6172fe3d9b42b01e1a02252362b20fc/Moco/exampleSquat)核对 [.mot 坐标读取](../opencap/README.md)、单位、方向与重采样 | 支持已有的运动学结果。当前真人背蹲仍是单机位拍摄 |
| **方法参考** · [Muscles in Action](https://musclesinaction.cs.columbia.edu/)（ICCV 2023） · [源码](https://github.com/mchiquier/musclesinaction) · [论文](https://openaccess.thecvf.com/content/ICCV2023/papers/Chiquier_Muscles_in_Action_ICCV_2023_paper.pdf) | 借鉴从运动序列预测肌电的任务设计。未用其数据或权重训练 | 该项目的股四头肌通道不能直接作为股内侧肌和股外侧肌的独立真值 |

[肌电与肌力关系的局限](https://pubmed.ncbi.nlm.nih.gov/19758823/)解释了为何需要区分电活动与机械拉力。当前两路预测共享运动学输入，不能相互充当实测对照。

## 全身模型候选

| 模型 | 可以研究的问题 | 接入前要检查什么 |
| --- | --- | --- |
| [MyoSim / MyoFullBody](https://github.com/MyoHub/myo_sim) · [MyoSuite 模型说明](https://www.myosuite.org/models/) · [MuJoCo](https://github.com/google-deepmind/mujoco) | 双手持重时上下肢和躯干如何协同 | 器械质量、双手接触和足底支撑。模型执行器数量与解剖肌肉数量含义不同 |
| [Wilkinson 全身肌肉驱动 OpenSim 模型](https://github.com/ross-wilkinson/opensim-model-fullBodyMuscleActuated) | 在 OpenSim 中同时求解手臂、躯干和双腿 | 原模型面向骑行。需核对肩、腰椎和大屈曲时的肌腱路径 |
| [Rajagopal / Lai / Uhlrich 模型族](https://github.com/opensim-org/opensim-models/blob/master/Models/Rajagopal/README.txt) · [原始论文](https://pubmed.ncbi.nlm.nih.gov/27392337/) | 与现有 Gait2392 比较下肢关节深屈曲时的估计 | 区分理想力矩执行器和肌腱单元。上肢净力矩无法直接给出单块上肢肌肉的拉力 |

## 按动作选择候选数据

下列数据各自独立。即使两份资料包含同名动作，也不能把一人的姿势和另一人的肌电当作同步记录。没有任何一项用于本版 V3 参数拟合。

| 动作与资料 | 可做的实验 | 主要边界 |
| --- | --- | --- |
| **弯举** · [EMG elbow dataset](https://zenodo.org/records/7946782) · [DOI](https://doi.org/10.5281/zenodo.7946782) | 用 10 人的肘部角度和表面肌电研究屈伸与前臂旋转，按人及负重划分测试 | [PR #7](https://github.com/mts-best/motion-studio/pull/7) 的屈伸试次已按人留一复算。不能作为内置弯举视频本人的肌电。CC BY 4.0 |
| **侧平举、弓步、深蹲** · [UI-PRMD](https://www.idahofallshighered.org/vakanski/ui-prmd.html) | 用 Vicon 和 Kinect 的肩外展等关节轨迹检测角度和动作阶段 | 主要检验动作重建，无法验证单肌拉力 |
| **深蹲、壶铃摆动、持重动作** · [Kuopio Full-Body Dataset](https://doi.org/10.5281/zenodo.22110232) · [采集论文](https://www.nature.com/articles/s41597-026-08550-z) · [DOI](https://doi.org/10.1038/s41597-026-08550-z) · [处理脚本](https://github.com/gateway240/kuopio-full-body-processing) · [NLM 目录](https://datasetcatalog.nlm.nih.gov/dataset?q=0003263934) | 13 人的光学动捕、IMU 和肌电，适合检验多肌群时序 | 先按电极表确认目标肌肉。记录包含弯举动作不代表测到了肱二头肌。数据 CC BY 4.0 |
| **对称与非对称深蹲** · Georgia Tech [The Second Skin](https://www.epic.gatech.edu/the-second-skin-a-wearable-sensor-suite-that-enables-real-time-human-biomechanics-tracking-through-deep-learning/) · [资料库](https://repository.gatech.edu/entities/publication/c7a857c8-79d8-4119-8ce0-be568d942f49) | 对比不同负重条件下的运动学、穿戴传感器与 OpenSim 结果 | 需区分传感器读数与模型估计的关节反力 |
| **背蹲深度和负重** · [Mendeley Data](https://data.mendeley.com/datasets/48hx5885ry/1) | 比较不同负重和深度下的分阶段肌电 | 阶段均值、峰值不能补为连续波形 |
| **杠铃背蹲组内变化** · [PLOS ONE 论文](https://doi.org/10.1371/journal.pone.0308344) · [补充表 S1](https://doi.org/10.1371/journal.pone.0308344.s001) | 已检查表格，可用于比较重复次数及不同组次的肌电统计 | 表内按次汇总的 RMS 不足以拟合逐帧标签 |
| **深蹲、卧推、硬拉** · [BigThree100](https://digital-media-lab.uni-bremen.de/BigThree100/) | 用不同视角视频和腕部 IMU 检查计次与阶段识别 | 需要另查使用条件。缺少单肌电极记录时不能验证肌电预测 |

## 行走脑电与咀嚼的独立演示

这些项目是早期实验和关联方向。当前健身应用未接入步态脑电、口腔咬合或咀嚼求解器。

| 方向 | 参考项目与复现资料 | 用途 |
| --- | --- | --- |
| OpenSim 行走 | [Gait2392 步态流程](https://github.com/opensim-org/opensim-models/tree/master/Pipelines/Gait2392_Simbody) · [静态优化案例](https://opensimconfluence.atlassian.net/wiki/spaces/OpenSim/pages/53085189/Working%2Bwith%2BStatic%2BOptimization) · [肌束分组参考](https://pmc.ncbi.nlm.nih.gov/articles/PMC6698423/) | 将单条肌肉路径的求解结果映射到三维解剖区域 |
| 行走 EEG / EMG | [PhysioNet 多模态步态数据 v1.0.0](https://physionet.org/content/multimodal-gait-dataset/1.0.0/) · [DOI](https://doi.org/10.13026/r0ea-7161) · [MNE-Python 标准电极坐标](https://github.com/mne-tools/mne-python/blob/v1.10.2/mne/channels/data/montages/standard_1020.elc) · [电极布置说明](https://mne.tools/1.10/generated/mne.channels.make_standard_montage.html) | 对齐步态、肌电和脑电，标准头皮坐标用于显示 |
| ArtiSynth 咀嚼 | [核心代码](https://github.com/artisynth/artisynth_core) · [模型库](https://github.com/artisynth/artisynth_models) · [模型下载](https://www.artisynth.org/pmwiki.php?n=Software.ModelsDownload) · [JawLarynxDemo](https://www.artisynth.org/Demo/JawAndLaryngealModel) · [建议引用](https://www.artisynth.org/Models/Citations) | 早期咀嚼演示用颌喉动力学模型。另有[颌骨和牙冠网格](https://github.com/artisynth/artisynth_models/tree/master/src/artisynth/models/dynjaw/geometry)与[颅骨显示网格](https://github.com/artisynth/artisynth_models/tree/master/src/artisynth/models/vkhUpperAirway/geometry/rigidBodies) |
| 颌舌耦合与吞咽 | [OPAL 研究](https://www.artisynth.org/OPAL/MasticationAndSwallowing) · [Integrated Jaw-Tongue](https://www.artisynth.org/Demo/IntegratedJaw-TongueModel) | 扩展阅读。与上方实际运行的 JawLarynxDemo 分开记录 |

## Blender 体素着色与器官可视化

**[Bioxel Nodes · OmooLab](https://github.com/OmooLab/BioxelNodes)** 是 Blender 科学体数据可视化插件，代码按 [GPL-3.0](https://github.com/OmooLab/BioxelNodes#license) 发布。支持 DICOM、NIfTI、TIFF、MRC 等格式。它通过几何节点处理三维体素，通过 Cycles 等渲染体数据。以下是独立的视觉参考，Motion Studio 当前没有加载这个插件。

- [B 站发布演示](https://www.bilibili.com/video/BV1xr421g7WU/) · [写实渲染 CT](https://www.bilibili.com/video/BV1kz421h7tk/) · [真正的心跳](https://www.bilibili.com/video/BV1fS42197w3/)
- [1.x 中文分步教程](https://omoolab.github.io/BioxelNodes/1.0.x/step_by_step/) 的“切割和着色”展示了如何用阈值分离组织，再用 `Set Color by Ramp 5` 把 CT 值映射为颜色。可用这个例子辨认旧版界面。
- [Blender 扩展页](https://extensions.blender.org/add-ons/bioxelnodes/) · [发布版本](https://github.com/OmooLab/BioxelNodes/releases) · [当前文档](https://docs.omoolab.xyz/bioxelnodes/latest/)。官方说明 2.0.x 需要 Blender 5.0 或更高版本，节点用法已改，旧版文件不兼容。

体素图中的每个采样位置都有自己的影像值。这里的 OpenSim 拉力是每条肌肉或肌束每帧的标量，多个网格区域可能对应同一数值。即使把拉力映射到体素，也不能据此推断肌肉内部每处组织的局部应力。

## 渲染、处理工具与教学依据

- [Blender](https://www.blender.org/) · [Manim Community](https://github.com/ManimCommunity/manim) · [Remotion](https://github.com/remotion-dev/remotion) 是前期视频制作工具与参考。当前网页用 Three.js 实时显示。
- 数值分析用 [NumPy](https://github.com/numpy/numpy) 和 [SciPy](https://github.com/scipy/scipy)，[结果图](../activity/plot_result.py)用 [Matplotlib](https://github.com/matplotlib/matplotlib)。
- [离线对照视频脚本](../comparison/movie.py)使用 [ModernGL](https://github.com/moderngl/moderngl)、[Pillow](https://github.com/python-pillow/Pillow)、[PyAV](https://github.com/PyAV-Org/PyAV) 和 [FFmpeg](https://ffmpeg.org/)。[视频预处理命令](prepare-video.ps1)另列。
- [动作解剖与教学资料](exercises.md#肌肉标签与动作要点的依据)按深蹲、弯举和侧平举列出 ACE 动作库、解剖学与肌电文献，支撑教学分区。对照设计的视觉参考包括 [B 站人体运动演示](https://www.bilibili.com/video/BV1nv41137vA/)，仓库未收录该视频。

新增条目时请写清原作者、上游链接、版本、适用动作和实际使用状态。复用文件时记录许可、加工方式及验证方法，避免提交个人路径、跟踪参数和未经授权的素材。
