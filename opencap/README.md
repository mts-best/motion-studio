# OpenCap 深蹲角度导入

将已有的 OpenSim 逆运动学坐标表转换成左右髋、膝、踝随时间的曲线。只依赖 Python 3 标准库。在仓库根目录运行。

```powershell
python -B opencap/import_mot.py biomechanics/squat-ik.mot --knee-sign extension --out build/opencap-source/gait.json
python -B -m unittest discover -s opencap -v
```

[OpenCap 的处理示例](https://github.com/opencap-org/opencap-processing/blob/72b5416bf6172fe3d9b42b01e1a02252362b20fc/example.py)使用 `OpenSimData/Kinematics` 目录中的试次。请提供该目录下的坐标 `.mot`。测力台数据即使后缀相同，列名和物理量也不同。

## 接入模型

```python
from opencap.import_mot import read_mot

trial = read_mot("build/opencap-source/squats1_videoAndMocap.mot", hz=15)
print(trial["time"][0], trial["right"]["knee"][0], trial["left"]["knee"][0])
```

| 输出 | 说明 |
| --- | --- |
| `time` | 秒，保留原始起点 |
| `hip` / `knee` / `ankleJoint` | 每一帧的左右算术平均值，单位为度。屈髋、屈膝、踝背屈为正 |
| `right` / `left` | 每侧分别包含上述三个数组。评估左右差异时用这两组 |
| `meta` | 输入行数、读取单位、膝符号、输出单位和可选重采样频率 |

- 读取 `hip_flexion_[rl]`、`knee_angle_[rl]`、`ankle_angle_[rl]`，也接受相应的 `/jointset/.../<坐标名>/value`。保持带符号的角度，包括过伸。保留原有髋、踝符号，其他模型应先核对关节轴。
- 对本页的官方样例使用默认 `--knee-sign flexion`。仓库的 Gait2392 深蹲屈膝为负，需加 `--knee-sign extension`。不依据动作强度推断符号。
- 按 [OpenSim 运动文件格式](https://opensimconfluence.atlassian.net/wiki/spaces/OpenSim/pages/53089415) 读取表头。`inDegrees=yes` 表示度，`no` 表示弧度。缺失或异常时需明确传入 `--units deg` 或 `--units rad`，这也会覆盖已有声明。
- 默认保留时间向量。`--hz 15` 从首帧开始线性插值至最后一个不超过终点的网格点，不外推。该操作不包含抗混叠滤波，研究用降采样请先低通滤波。输入需至少两帧、时间严格递增、所需列完整且数值有限。
- `ankleJoint` 是踝关节角，不能代替项目中单目投影的小腿倾角 `ankle`。本模块不输出躯干、宽度等其他特征。接入模型时请核对特征、时间基准及训练分布。

## 复现公开样例验证

[OpenCap 的 Moco 深蹲示例](https://github.com/opencap-org/opencap-processing/tree/72b5416bf6172fe3d9b42b01e1a02252362b20fc/Moco)提供了已处理的运动学文件。以下只下载该坐标表，约 492 KB。脚本仅在本地已有样例时执行对应测试，会校验 SHA-256。其他测试始终离线运行。

```powershell
New-Item -ItemType Directory -Path build/opencap-source -Force | Out-Null
$motion = 'build/opencap-source/squats1_videoAndMocap.mot'
Invoke-WebRequest -Uri 'https://raw.githubusercontent.com/opencap-org/opencap-processing/72b5416bf6172fe3d9b42b01e1a02252362b20fc/Moco/exampleSquat/squats1_videoAndMocap.mot' -OutFile $motion
python -B opencap/import_mot.py $motion --out build/opencap-source/official.json
python -B opencap/import_mot.py $motion --hz 15 --out build/opencap-source/official15.json
python -B -m unittest discover -s opencap -v
```

官方样例覆盖 0 至 8 秒，原始 801 帧，重采样后 121 帧。原始序列双侧均值的峰值为屈髋 105.67°、屈膝 87.44°、踝背屈 27.45°。项目自带的 146 帧与 `biomechanics/ik.json` 逐帧对照，时间误差小于 0.000001 秒，三个角度的最大差异均小于 0.000001°。

以上检查覆盖坐标读取、单位和符号。官方试次与项目杠铃深蹲是不同动作记录，不能用两者的角度差衡量精度。此次未对用户视频进行多机位重建，也未运行 Moco 求解或测量肌电。肌肉推断需要独立验证。
