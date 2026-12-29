# 杠铃背蹲模型对照及肌肉拉力的依据

**先看动作，再看估计。** 启动 Motion Studio，在左侧打开“深蹲 · 新旧模型对照”。也可用单文件版本 `squat-comparison.html`，视频、模型和计算结果都已内嵌。每个时间点都能点“肌力怎么算？”查看该帧的右膝力矩和替代分配。原始素材为 Goulart 在 [wger 145](https://wger.de/api/v2/video/145/) 发布的杠铃背蹲片段。

## 人在做深蹲，怎么判断用了什么肌肉？

只凭姿势能看出哪些关节在弯曲，不能直接知道哪一块肌肉在收缩。比如这段视频中，2.13 秒的屈膝角为 90.4°，3.87 秒为 90.3°。前一次在下降，后一次在上升。股外侧肌跨过膝关节，能产生伸膝力矩。受外力作用下，膝盖可以一边弯曲，伸膝肌群一边提供抵抗屈曲的力矩。判断作用要同时看运动方向、外力和肌肉走向。

本项目对三类信息分别标注。

1. **解剖教学**用 [动作定义](../src/exercises.js) 标出典型作用。橙色代表股四头肌所在区域，青色代表臀大肌。这一层不能证明某个人的发力。
2. **逆动力学和肌肉分配**从 [OpenSim 轨迹](../biomechanics/squat-ik.mot) 推算惯性和重力项，并估计足底支撑。再用每条肌肉的瞬时力臂和容量，寻找可行的拉力组合。参阅 [计算脚本](../biomechanics/dynamics.py)、[模型假设](../biomechanics/README.md) 和 [OpenSim 静态优化](https://opensimconfluence.atlassian.net/wiki/spaces/OpenSim33/pages/53674161/How%2BStatic%2BOptimization%2BWorks)。这套计算没有单独求手指、手腕和肩部肌力。
3. **肌肉形变**用几何方法显示形态变化。位移热图单位为 mm。只有拉力估计图的单位是 N。两者都未测量肌电。动作时序可用同步肌电核验，外力可用测力台核验，肌电幅度转换为肌力仍有[方法学限制](https://pubmed.ncbi.nlm.nih.gov/19758823/)。

### 两种肌肉分配能产生同一个动作

以 2.13 秒、假设负重 20 kg 为例，右侧股外侧肌力臂约为 28.35 mm。肌肉在一个关节坐标上产生的力矩等于有符号力臂乘拉力。股外侧肌对应的力矩约为 0.02835 m × 1738.7 N，即 49.3 N·m。

| 右膝伸展方向的贡献 | 优化器分配 | 替代分配 |
| --- | ---: | ---: |
| 股外侧肌拉力 | 1738.7 N | 1438.7 N |
| 股中间肌拉力 | 905.5 N | 1213.6 N |
| 两者合计伸膝力矩 | 74.3 N·m | 74.3 N·m |

股内侧肌再贡献约 25.2 N·m，其他肌肉总计约 −34.2 N·m，足底支撑修正约 −4.0 N·m。合计约 61.3 N·m。优化器在肌肉最大拉力约束下，平衡相对用力比例的平方和、支撑调节量与力矩残差。[反例脚本](../biomechanics/explain_forces.py) 按力臂比重新分配股广肌拉力，固定其他肌肉与支撑参数。两种方案都可行，优化代价不同。全段 15 个广义坐标最大力矩变化低于 10⁻⁸ N·m。该实验说明力学可行性不能唯一确定个人招募方式。

## 新旧对照

| 项目 | V1 | V2 |
| --- | --- | --- |
| 体型 | 通用 GLB 比例 | 第一蹲拟合 7 项比例，重塑静止网格并重新绑定 |
| 第二蹲肢段投影长度加权 MAE | 9.06 px | 8.16 px |
| 前臂和手掌方向最大夹角 | 35.21° | 27.54° |
| 桡骨最大局部转角 | 68.82° | 77.39° |
| 虎口附近最近三角面相对模拟杠面 | 穿入 0.867 mm | 间隙 0.033 mm |
| 肌肉形态 | 骨骼蒙皮 | 加入 42 个分区的肌腹形变，最大附加位移约 7.61 mm |

两版采用同一段 146 帧的 OpenSim 运动学输入。表中 V1 为原始骨架配旧约束，V2 为标定骨架配新约束。若单独对比标定后的同一骨架，最大腕偏角为 36.24° → 27.54°。新的姿势把部分旋转转移到前臂，夹角变小并不能证明手部姿态更接近真人。

[体型拟合与验证](../calibration/README.md)使用第二蹲筛选后的 543 个肢段观测作检查。两次动作来自同一人和同一相机，部分 IK 输入经过整段过滤，估计尺度来自模型先验。不同体型和机位仍待验证。该轮优化只标定了显示骨架，单侧模型拉力仍来自原来的 Gait2392，未重新缩放其肌肉参数。实际负重、身高、体重和左右支撑分配未知。

[全身约束](../src/constrained.js)将骨盆、脊柱、肩带、头颈、双臂、髋膝踝及握杆几何联动起来。头部视线、肩胛运动和手指姿态依赖补全。膝髋接近约 120° 的求解限位时不要外推真实深度。[肌腹形变](../src/deform.js)以网格截面、肌束弧长和相对拉力驱动径向变化，在附着区与髂胫束附近衰减，法线同步更新。形变检查覆盖接缝和三角面朝向，不构成全身碰撞证明或软组织有限元验证。

## 复现

在仓库根目录运行以下命令。已附带计算结果时不必安装 OpenSim。可选离线视频渲染需要 Python 3.12、PyAV、ModernGL、NumPy、Pillow、OpenGL 3.3、FFmpeg 与微软雅黑。运行 `comparison/export.mjs` 将写出约 260 MB 可重建的缓存。

~~~powershell
npm ci
node build.cjs --offline ../outputs/motion-studio-v2/squat-comparison.html
node test/compare.mjs ../outputs/motion-studio-v2/squat-comparison.html
node test/retarget/constrained.cjs
node test/deform.mjs
node comparison/export.mjs
python -B comparison/movie.py ../outputs/motion-studio-v2 --test
python -B comparison/movie.py ../outputs/motion-studio-v2
ffprobe -v error -show_streams ../outputs/motion-studio-v2/squat-v1-v2.mp4
~~~

需要重新计算时先依照[力学说明](../biomechanics/README.md)生成逐帧 CSV 与 mechanics.npz，再运行 `python -B biomechanics/explain_forces.py`。体型标定按 [calibration](../calibration/README.md) 顺序拟合与评估，之后重新打包。

视频节选、对照和标注按 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 分享。human-muscle-rig © 2026 Robin Neubauer，改编自 BodyParts3D © The Database Center for Life Science，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 署名。新增骨架标定、三维姿态、肌腹变形、色标与动态对照。[原始署名](../public/assets/attribution.txt)。
