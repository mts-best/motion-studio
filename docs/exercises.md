# 动作教学、角度和计次

选择动作决定要追踪的关节和显示的肌肉。视频提供关节运动估计，肌肉着色来自预先整理的教学标签。即使两个视频呈现相似的角度，器械质量、外力和共同收缩也可能不同。不能将教学颜色换算为牛顿值、肌电幅值或肌肉贡献占比。自重深蹲的独立 Moco 示例另有计算模型与力值。

## 适合什么视频

一人完整入镜，保持相机稳定。深蹲和弯举尽量让镜头看清侧面和前后摆动，侧平举宜从正面记录。动作起止各保留一小段准备姿势。三个模板均按双侧同步运动设计，不能可靠计数交替弯举和单腿深蹲。自由动作只显示膝屈曲角。

## 每帧怎样读

输入为 [MediaPipe Pose Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/pose_landmarker) 的 33 个估计点。下面的编号直接对应 [Google 的关键点定义](https://github.com/google-ai-edge/mediapipe/blob/master/mediapipe/tasks/python/vision/pose_landmarker.py)。三点 A、B、C 的夹角取向量 BA、BC 的夹角，按度数表示。计算采用估计的三维世界坐标，避免直接用宽高归一化的图像坐标造成比例误差。

| 模板 | 左侧 A、B、C，右侧各加 1 | 输出 | 回到准备位 | 至少达到 |
|---|---|---|---:|---:|
| 自重深蹲 | 髋 23、膝 25、踝 27 | 180° 减夹角 | ≤26° | 60° |
| 双臂弯举 | 肩 11、肘 13、腕 15 | 180° 减夹角 | ≤34° | 75° |
| 侧平举 | 髋 23、肩 11、肘 13 | 上臂与同侧躯干向下方向的夹角 | ≤28° | 55° |

抬臂角包含躯干到上臂的整体运动。上臂向前举也可能产生相似的夹角，选择侧平举前需确认视频中确实向侧方抬臂。它无法单独测量肩胛骨转动或盂肱关节的外展角。

- **角度可信度**。每侧取三个点中最低的可见度。低于 0.45、坐标缺失或骨段接近零长度时忽略这一侧。可用两侧按可见度加权。若相差超过 40°，仅在两侧可信度差至少 0.18 时选取较清晰的一侧，否则留空。只使用单侧时降低可信度。该值仅反映跟踪可用性，不能评价动作好坏。
- **短时异常**。三个相邻样本跨时不超过 0.28 秒且中间角度偏离三点中位数超过 18° 时，用中位数抑制孤立跳变。缺测帧保留空值。两次有效观测间隔超过 0.32 秒会重置当次未完成的动作。
- **阶段与重复次数**。先观察到准备位，再离开准备阈值至少 5°。有效去程中至少两个样本达到目标，离开准备区至少 0.30 秒后回到准备位才累计一次。峰值附近 5° 作为转折区，较峰值下降 8° 后归入回程。这样可以忽略小幅摆动、片头已完成一半的动作和片尾未完成的动作。所有阈值都是原型的工程取值，不是训练标准，尚未获得带标注的多人体视频统计验证。

## 肌肉标签与动作要点的依据

“主力”“协同”“稳定”帮助选择观察部位。一块肌肉在不同阶段可能承担多种作用。课程只选出部分有代表性的结构，未高亮不能解释为未参与。

- 深蹲时观察膝、髋同步屈伸，脚掌持续支撑，躯干与髋一起上升。参见 [ACE 自重深蹲](https://www.acefitness.org/resources/everyone/exercise-library/135/bodyweight-squat/)、[深蹲生物力学综述](https://pmc.ncbi.nlm.nih.gov/articles/PMC10987311/)与[大收肌协助伸髋的模型研究](https://www.jstage.jst.go.jp/article/rika/33/1/33_127/_article/-char/en)。最后一项只研究一名参与者，无法据此设定通用贡献比例。
- 弯举时上臂靠近躯干，观察前臂屈伸与回程控制。参见 [ACE 站姿弯举](https://www.acefitness.org/resources/everyone/exercise-library/322/standing-bicep-curl/)、[肱肌功能](https://www.ncbi.nlm.nih.gov/books/NBK551630/)及[不同握法下的肌电研究](https://pubmed.ncbi.nlm.nih.gov/36976950/)。
- 侧平举时保持双肘微屈，观察上臂抬起与肩胛骨配合。参见 [ACE 侧平举](https://www.acefitness.org/resources/everyone/exercise-library/26/lateral-raise/)、[上臂外展肌](https://www.ncbi.nlm.nih.gov/sites/books/NBK537148/?report=reader)、[肩袖解剖](https://www.ncbi.nlm.nih.gov/sites/books/NBK441844/)和[前锯肌与斜方肌的协作](https://pmc.ncbi.nlm.nih.gov/articles/PMC6849091/)。

## 核验

在项目根目录运行 `node test/exercises/check.mjs`。加入 `--atlas` 会从相邻的 opensim-walk 项目读取 human-muscle-rig v1.2.0 的 GLB 与 JSON，依次核对按三角形分组的实际 UV 纹理编号。三类模拟轨迹均通过已知夹角、阶段、两次完整重复、半程、静止、缺测和孤立跳变测试。两个动画教学样例均识别出一次完整动作。这些检查覆盖算法与映射，不衡量真实视频的动作重建精度。
