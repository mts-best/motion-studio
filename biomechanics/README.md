# 真人杠铃背蹲的 OpenSim 力学估计

这个实验固定同一段视频重建的运动，分别假设背部承受 **0、20、40 kg** 的附加质量，观察模型如何分配肌肉拉力。0 kg 表示去掉附加载荷，仍保留原片的背蹲动作。视频没有提供杠铃实际重量、练习者体重、测力台或肌电数据。

**读数按单侧解释，单位为 N。** 例如 `vas_lat_r` 表示模型右侧股外侧肌。两腿使用对称约束，不能用两侧差异推断真实发力偏侧，也不能把两侧相加当作单块肌肉的力量。**任一所拟合关节的力矩残差绝对值超过 1 N·m 时，本项目将整帧拉力视为不可信。** 该阈值是本示例的数值检查规则。

## 已有结果

下表统计 [loads.json](loads.json) 的全部 146 帧。残差为 15 个目标坐标中未被肌肉和支撑项解释的最大绝对力矩。饱和帧指至少一个肌肉单元达到设定的拉力上限。

| 假设附加质量 | 双足竖直合力范围（N） | 饱和帧数 | 最大残差（N·m） | 超过 1 N·m 的帧数 |
| --- | ---: | ---: | ---: | ---: |
| 0 kg | 703.6–799.5 | 36 | 0.0012 | 0 |
| 20 kg | 887.6–1015.3 | 48 | 0.0046 | 0 |
| 40 kg | 1071.5–1231.9 | 60 | 12.6787 | 40 |

40 kg 的超标区间为从 0 开始编号的第 **36–55 帧**和**98–117 帧**，约为 **2.40–3.67 秒**和**6.53–7.80 秒**。这两段接近蹲底，不宜据此比较峰值或作训练建议。饱和与残差是不同检查。例如右侧股外侧肌在三档下的峰值都约为 1864 N，原因是触及同一模型上限。其他肌肉仍可分担力矩，所以饱和时残差也可能很小。小残差仅说明方程在这些假设下接近平衡。

## 从视频到关节运动

1. [原片](../public/assets/squat.mp4) 为 600 × 720、30 fps。每隔一帧取样，得到 146 个时刻，时间为 `i/15` 秒。输入包括 [MediaPipe 33 点](../public/assets/squat-record.json)、[RTMW 133 点](../wholebody/dense.json)和[两处杠铃标记](../bar-track/bar.json)。三组时间戳在计算前逐项核对。
2. [ik.py](ik.py) 对肩、髋、膝、踝的双侧二维中心按 MediaPipe 40%、RTMW 60% 融合，结合 MediaPipe 估计的三维节段方向和固定骨长先验。以双踝为参考，采用后斜视角的弱透视近似。站立高度和投影系数是本片的经验参数。杠铃近、远标记分别占 31%、69%，再结合肩部高度和躯干方向修正。
3. [native.py](native.py) 在通用 Gait2392 模型上设置 13 个虚拟标记，即双侧髋、膝、踝、足跟、足尖、肩及一个背杠点。将其写入 [fit.trc](fit.trc)，通过 OpenSim `InverseKinematicsSolver` 求初始逆运动学（IK）。再用有界最小二乘加强双脚支撑和左右对称约束，平滑后导出 [squat-ik.mot](squat-ik.mot) 与 [ik.json](ik.json)。腰部三个坐标锁定，躯干倾角以骨盆倾斜近似。

### 运动学检查

按 `fit.trc` 的标记顺序，下表给出模型与虚拟目标间的三维位置均方根误差（mm）。对称两侧的结果相同。

| 阶段 | 髋 | 膝 | 踝 | 足跟 | 足尖 | 肩 | 背杠点 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| OpenSim 初始 IK | 17.03 | 26.38 | 4.88 | 5.20 | 2.83 | 15.48 | 34.50 |
| 加强支撑并平滑 | 17.03 | 36.97 | 2.92 | 2.11 | 1.81 | 32.77 | 52.09 |

足部拟合改善，膝、肩和背杠点的误差增大。最终膝屈曲峰值为 119.86°，接近优化上界 119.90°，基础视频估计峰值为 104.4°。两者使用不同几何约束，缺乏独立测角真值。背杠点 52.09 mm 的误差是三维模型相对虚拟目标的偏差，与[图像跟踪像素误差](../bar-track/README.md)的定义不同。

## 从关节运动到拉力

[dynamics.py](dynamics.py) 对平滑坐标做三次样条求导。在去除力元的模型副本上，用 OpenSim `InverseDynamicsSolver` 求惯性和重力对应的广义力。附加质量通过躯干上的背杠点施加，考虑该点的前后及竖直加速度。由骨盆六个浮动坐标的平衡反推双足合力和压力中心，假设双脚对称分担，允许大小相等、方向相反的横向力和附加力矩。支撑力来自模型推算。

另一份模型用 `computeMomentArm` 逐帧计算 92 个肌肉单元的力臂。对双侧髋、膝、踝、距下关节和腰部共 15 个坐标，使用 SciPy 的有界最小二乘分配拉力。每个单元的上限为最大等长力乘以最适纤维长度下羽状角的余弦，拉力等于上限乘以 0 到 1 之间的用力比例。目标同时惩罚用力比例、三个归一化支撑调节量以及以 0.12 N·m 为尺度的残差平方。

这是自定义逐帧静力优化，可参考 OpenSim 的[力矩匹配方法](https://opensimconfluence.atlassian.net/wiki/spaces/OpenSim/pages/53084318/Custom%2BStatic%2BOptimization%2Bin%2BMATLAB)。多个肌肉组合可能产生相同力矩。计算省略了激活动力学、肌腱伸长、被动力及力随纤维长度和速度变化的效应。深屈曲下肌肉路径和能力假设尤其敏感。模型没有独立手臂握杠动力学，本结果也不等同于动作库中的自重深蹲 Moco 预测仿真。

## 复现

查看已有结果只需仓库中的数据。重新计算时，在独立 Python 环境中安装 OpenSim Python 绑定、NumPy 和 SciPy。生成此批结果的环境为 Python 3.12、OpenSim 4.6、NumPy 2.5.5、SciPy 1.18.1。

1. 从本地 OpenSim 示例的 `Models/Gait2392_Simbody/` 复制 `gait2392_simbody.osim`，在本目录命名为 `base.osim`。仓库不附带该模型。[官方模型目录](https://github.com/opensim-org/opensim-models/tree/master/Models/Gait2392_Simbody)里的 Thelen 版本为 `gait2392_thelen2003muscle.osim`，可查阅[安装时的重命名规则](https://github.com/opensim-org/opensim-models/blob/master/CMakeLists.txt)。本次模型名 `3DGaitModel2392`，23 个坐标，92 个 Thelen2003 肌肉单元，质量 75.1646 kg，未按练习者缩放。文件 SHA-256 为 `18e5b3e406a619a78d109e81e6e2cd4f58681a967808fb52a992bbd2b27db019`。
2. 从仓库根目录按顺序运行以下命令。这会覆盖同名力学输出。输入的关键点和杠铃轨迹已提供，无须重跑视频识别。

```sh
python -c "import opensim, numpy, scipy"
python biomechanics/ik.py
python biomechanics/dynamics.py
```

第一步求解生成 `fit.osim`、`fit.trc`、`native-ik.mot`、`squat-ik.mot`、`fit.npz` 与 `ik.json`。第二步读取 `fit.npz` 并生成 `mechanics.npz`、`loads.json` 和各负重的 `forces_*kg.csv`（肌肉拉力，N）、`torques_*kg.csv`（目标力矩，N·m）、`reserves_*kg.csv`（未匹配力矩，N·m）、`ground_*kg.csv`（地面反力、压力中心和支撑参数）。中间缓存和分档 CSV 可在本地生成。

下面的检查只读取已有摘要。输出依次为附加质量、帧数、饱和帧数、最大力矩残差和不可信帧数。

```sh
python -c "import json, pathlib; d=json.loads(pathlib.Path('biomechanics/loads.json').read_text()); [print(k, len(v['residual']), sum(x>=1 for x in v['capacity']), round(v['residualMax'],4), sum(x>1 for x in v['residual'])) for k,v in d.items()]"
```


在仓库根目录运行 `npm ci` 和 `npm run build`，将新结果同步到浏览器使用的 `public/assets/analysis.json`。如果只修改了 Python 输出而没有重新打包，网页仍会读到旧曲线。运行 `node test/study.mjs` 可以用随附的 146 帧示例检查时间、标记顺序、有效帧对称性和 CSV 留空规则。

[probe.py](probe.py) 是可选的检查脚本，从本目录运行 `python probe.py` 可查看原模型的关节坐标和节段方向。无需渲染 OpenSim 的三维几何体即可计算。需要自定义几何目录时可设置 `OPENSIM_GEOMETRY`。

视频来自 Goulart / [wger 145](https://wger.de/api/v2/video/145/)。视频衍生材料的署名、许可和处理过程见[项目说明](../README.md)。
