# 参考资源与数据来源

[回到项目](../README.md) · [协作指南](collaboration.md) · [认领任务](https://github.com/mts-best/motion-studio/issues)

复现内置深蹲可从第一张表开始。每行右侧链接指向本仓库实际使用的文件。浏览示例不需要额外下载训练集、RTMW 权重或 OpenSim 模型。

## 真人视频、关键点与杠铃

| 来源 | 在项目中的用途 | 本地数据与处理说明 |
| --- | --- | --- |
| Goulart / wger [杠铃深蹲 145](https://wger.de/api/v2/video/145/) · [弯举 224](https://wger.de/api/v2/video/224/) · [侧平举 348](https://wger.de/api/v2/video/348/) | 真人对照，保留同期视频与姿态。节选、裁切、转码及标注按 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 分享 | [片段与署名](../public/assets/examples.json) · [视频准备脚本](prepare-video.ps1) |
| Google [MediaPipe Pose Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/pose_landmarker/web_js) · [Full 模型](https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_full/float16/1/pose_landmarker_full.task) | 在浏览器本机识别人体 33 点，保存图像坐标和估计三维坐标 | [识别说明](detection.md) · [版本与校验值](../public/vendor/vision/SOURCES.txt) · [深蹲记录](../public/assets/squat-record.json) |
| [OpenMMLab MMPose](https://github.com/open-mmlab/mmpose) · [RTMW 权重包](https://download.openmmlab.com/mmpose/v1/projects/rtmw/onnx_sdk/rtmw-dw-x-l_simcc-cocktail14_270e-384x288_20231122.zip) · [ONNX Runtime](https://onnxruntime.ai/) | 离线获取背蹲 133 个二维点。肩、髋、膝、踝参与 IK 拟合。手部可核对握杆姿势。未打包权重 | [模型与复现步骤](../wholebody/README.md) · [六帧叠图](../wholebody/review.jpg) · [逐帧结果](../wholebody/dense.json) |
| [COCO-WholeBody 标注顺序](https://github.com/jin-s13/COCO-WholeBody/blob/master/data_format.md) · [MMPose 点位名称](https://github.com/open-mmlab/mmpose/blob/main/configs/_base_/datasets/coco_wholebody.py) | 17 个身体点、6 个足部点、68 个面部点及 42 个手部点。遮挡时依然可能给出坐标 | [叠加实现](../src/detail.js) · [对比实验 #1](https://github.com/mts-best/motion-studio/issues/1) |
| [项目自标的杠铃标记](../bar-track/README.md) | 在 24 帧标注两端可辨认的特征，模板匹配补齐至 146 帧。杠铃标记单独计数 | [跟踪脚本](../bar-track/track.py) · [坐标](../bar-track/bar.json) |

## 生物力学与三维人体

| 来源 | 用途与边界 | 项目入口 |
| --- | --- | --- |
| [OpenSim 核心库](https://github.com/opensim-org/opensim-core) · [Gait2392 模型目录](https://github.com/opensim-org/opensim-models/tree/master/Models/Gait2392_Simbody) | 真人背蹲采用通用模型、13 个虚拟标记和双侧支撑约束。模型文件署名包括 Delp、Thelen、Anderson、Seth 等，许可见原模型及 [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) | [复现与误差](../biomechanics/README.md) · [虚拟标记](../biomechanics/fit.trc) · [关节坐标](../biomechanics/squat-ik.mot) |
| [OpenSim 静态优化示例](https://opensimconfluence.atlassian.net/wiki/spaces/OpenSim/pages/53084318/Custom%2BStatic%2BOptimization%2Bin%2BMATLAB) · [SciPy 有界最小二乘](https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.lsq_linear.html) | 根据逆动力学力矩及肌肉力臂，自行实现有界静态分配。地面反力和杠铃负重均为模型假设 | [计算脚本](../biomechanics/dynamics.py) · [三档结果](../biomechanics/loads.json) · [敏感性实验 #2](https://github.com/mts-best/motion-studio/issues/2) |
| [Moco 深蹲起立教程](https://opensimconfluence.atlassian.net/wiki/spaces/OpenSim/pages/53089435) · [Moco 论文](https://doi.org/10.1371/journal.pcbi.1008493) | 自重深蹲使用独立的 3 自由度、9 单元模型做预测仿真。与视频背蹲的模型、输入和力值定义不同 | [动作曲线](../public/assets/squat.json) · [肌群映射](../public/assets/forces.json) |
| [human-muscle-rig v1.2.0](https://github.com/robin38n/human-muscle-rig/releases/tag/v1.2.0) · [BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/) | 三维人体外观与骨架。human-muscle-rig © 2026 Robin Neubauer，基于 BodyParts3D © The Database Center for Life Science。模型按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 署名。本项目增加重定向、杠铃和着色 | [原始署名](../public/assets/attribution.txt) · [拉力与网格对应](../biomechanics/atlas.json) · [重建说明](retarget.md) |
| [Three.js](https://threejs.org/) · [esbuild](https://esbuild.github.io/) | 浏览器渲染、肌肉点选与打包 | [渲染代码](../src/body.js) · [版本锁定](../package-lock.json) · [几何检查](../test/retarget/README.md) |

## Blender 体素着色与器官可视化

**[Bioxel Nodes · OmooLab](https://github.com/OmooLab/BioxelNodes)** 是 Blender 科学体数据可视化插件，代码按 [GPL-3.0](https://github.com/OmooLab/BioxelNodes#license) 发布。支持 DICOM、NIfTI、TIFF、MRC 等格式。它通过几何节点处理三维体素，通过 Cycles 等渲染体数据。以下是独立的视觉参考，Motion Studio 当前没有加载这个插件。

- [B 站发布演示](https://www.bilibili.com/video/BV1xr421g7WU/) · [写实渲染 CT](https://www.bilibili.com/video/BV1kz421h7tk/) · [真正的心跳](https://www.bilibili.com/video/BV1fS42197w3/)
- [1.x 中文分步教程](https://omoolab.github.io/BioxelNodes/1.0.x/step_by_step/) 的“切割和着色”展示了如何用阈值分离组织，再用 `Set Color by Ramp 5` 把 CT 值映射为颜色。可用这个例子辨认旧版界面。
- [Blender 扩展页](https://extensions.blender.org/add-ons/bioxelnodes/) · [发布版本](https://github.com/OmooLab/BioxelNodes/releases) · [当前文档](https://docs.omoolab.xyz/bioxelnodes/latest/)。官方说明 2.0.x 需要 Blender 5.0 或更高版本，节点用法已改，旧版文件不兼容。

体素图中的每个采样位置都有自己的影像值。这里的 OpenSim 拉力是每条肌肉或肌束每帧的标量，多个网格区域可能对应同一数值。即使把拉力映射到体素，也不能据此推断肌肉内部每处组织的局部应力。

## 深蹲肌电与视频运动学

- Mohr, Schön, von Tscharner, Nigg (2018) [Mendeley Data v1](https://doi.org/10.17632/37wyv32y8j.1)，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。对膝角计、股外侧肌和股内侧肌双极肌电做滤波、归一化与回归。[处理方法与留一人验证](../activity/README.md)
- [Muscles in Action，ICCV 2023](https://musclesinaction.cs.columbia.edu/) 提供运动预测肌电的研究思路。本仓库未使用其数据或权重。
- [OpenCap 论文](https://doi.org/10.1371/journal.pcbi.1011462) 与 [官方深蹲样例](https://github.com/opencap-org/opencap-processing/tree/72b5416bf6172fe3d9b42b01e1a02252362b20fc/Moco/exampleSquat) 用于理解视频运动学并测试 [.mot 导入](../opencap/README.md)。

## 相关研究与演示参考

以下链接供拓展研究，未作为本次杠铃深蹲的输入。

- [动作可视化参考视频 · B 站 BV1nv41137vA](https://www.bilibili.com/video/BV1nv41137vA/) 用于交流可视化方向，仓库未收录视频内容。
- [PhysioNet 多模态步态数据 v1.0.0](https://physionet.org/content/multimodal-gait-dataset/1.0.0/) · [DOI](https://doi.org/10.13026/r0ea-7161) 可用于对齐行走时的脑电、肌电、运动学和地面反力，比较实测信号与运动阶段。
- [ArtiSynth 咀嚼与吞咽研究](https://www.artisynth.org/OPAL/MasticationAndSwallowing) · [颌舌耦合演示](https://www.artisynth.org/Demo/IntegratedJaw-TongueModel) · [模型仓库](https://github.com/artisynth/artisynth_models) 供比较颌面和下肢的多体动力学建模方法。

新增资源时请记录作者、原始链接、版本、用途和许可证。仅供参考的内容请贴原链接，避免把带个人追踪参数的地址或无权再发布的素材提交到仓库。
