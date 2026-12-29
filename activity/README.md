# 从深蹲时的膝角估计相对肌电活动

一次训练，两条输出。输入是时间与屈膝角。VL 表示股外侧肌，VM 表示股内侧肌。输出为各自的表面肌电（sEMG）相对包络，1 表示训练时该肌肉在本次试验中的第 95 百分位。数值可以超过 1，不能解释为最大自主收缩百分比、绝对电压或牛顿。

本实验借鉴 [Muscles in Action](https://musclesinaction.cs.columbia.edu/) 的运动到肌电预测思路，以及 [OpenCap](https://doi.org/10.1371/journal.pcbi.1011462) 借助肌骨模型解释视频运动学的思路。没有采用 MIA 数据、代码或预训练权重。原杠铃视频是单机位拍摄，双腿按对称处理。读入 [OpenCap 的 .mot](../opencap/README.md) 可换用其他试次的逆运动学结果。此处未在原视频上复现多机位采集。

## 训练数据与处理

Maurice Mohr, Tanja Schön, Vinzenz von Tscharner, Benno Nigg (2018). [Data for: Intermuscular Coherence between Surface EMG Signals recorded with Monopolar and Bipolar EMG Systems during Squatting](https://doi.org/10.17632/37wyv32y8j.1). Mendeley Data v1, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [采集方案](https://doi.org/10.3389/fphys.2018.00566)。本项目对其进行了滤波、降采样、归一化、回归与交叉验证。仓库仅提供处理脚本、拟合参数与汇总统计。

- 16 人各两次平地深蹲用于训练与留一人验证。每人一次 BOSU 不稳定支撑试次仅做迁移测试。三种电极配置只选双极电位，避免重复计算相同动作。
- 2400 Hz 信号经 20–450 Hz 零相位带通、整流、6 Hz 低通后以 60 Hz 保存，对每段每块肌肉各自归一化。膝角计电压经 4 Hz 低通，按电压降低代表屈膝增加的固定约定取负，无逐人的角度标定。
- 取每四点中的一点得到 15 Hz。膝信号用 [1,4,6,4,1]/16 平滑，按本段第 2、98 百分位缩放并裁剪为 0–1 相对深度。膝角计和视频输入使用相同处理。测试试次的 sEMG 只用于计算标签及误差。
- 基线用当前深度的三次多项式。时序模型再加入前后 0.2 和 0.4 秒的深度变化、与中心化深度的乘积、变化平方。16 个特征分别拟合两路包络，等权试次岭回归，正则系数 0.001，截距免罚，输出下限为零。使用整段分位数和未来帧，适用于离线回放。
- 工具会拒绝明显缺帧、膝屈曲变化不足 30° 或看不到浅→深→浅周期的输入。这些是界面筛选规则，不能证明姿态正确。模型不含体重、杠铃重量、疲劳和左右差异，不能从这两个输出推断其他肌肉。

## 留一人验证

每折排除一名参与者的全部记录，用其余 15 人的 30 段平地试次训练。按试次计算 Pearson r 和平均绝对误差（MAE），再对同一人取平均，最后对 16 人等权平均。发布参数用全部 32 段平地试次共 42,474 帧重拟合。评估输入来自**膝角计**，未涵盖视频关键点与逆运动学误差。

| 测试条件 | VL 平均 r | VM 平均 r | VL MAE | VM MAE |
| --- | ---: | ---: | ---: | ---: |
| 平地，仅当前深度 | 0.768 | 0.809 | 0.141 | 0.140 |
| 平地，加入时序 | 0.784 | 0.817 | 0.138 | 0.138 |
| BOSU，加入时序 | 0.630 | 0.750 | 0.153 | 0.143 |

平地时序模型的逐人平均 r 范围为 VL 0.306–0.895、VM 0.598–0.937。相关系数描述波形是否同步变化，不能当成准确率。

**能分清两块肌肉吗？** 在平地留出试次中，实测 VL 与 VM 的平均相关为 0.746，预测两通道间为 0.966。将两条各自归一化的曲线相减，预测差值与实测差值的平均相关只有 0.276。差值 MAE 为 0.149，假定差值恒为零则为 0.163。现阶段适合看活动节奏，不能据此给两块肌肉的实际出力排序。

在杠铃视频上，sEMG 回归与 [OpenSim 拉力](../biomechanics/README.md) 共享膝角输入，各自计算、独立标尺。两种预测相似也不能互相验证。原片没有同步肌电或测力台，附加质量 20 kg 是力学演示假设，模型触顶会使曲线变平。确认视频误差需要同一人的同步视频与肌电，并留出完整参与者及不同负重测试。

### 输入膝角的影响

在同一条 146 帧杠铃视频上，分别输入 33 点直接估计的膝角与 OpenSim IK 膝角。VL、VM 预测相对包络的平均绝对差分别为 0.047、0.047，最大差为 0.124、0.170，均出现在第 123 号采样点（从 0 计，8.20 秒）。这项对照说明预测对姿态重建有多敏感。两种输入都没有该人的肌电真值。复核见 [对照测试](../test/compare.mjs)。

## 复现与使用

仓库根目录，Node.js 24 可直接运行预测。输入 JSON 含同长的 time（秒）和 knee（屈曲为正，度）数组。

```powershell
New-Item -ItemType Directory -Force build | Out-Null
node activity/predict.mjs biomechanics/ik.json build/activity.csv
python -B opencap/import_mot.py path/to/squats.mot --out build/angles.json --hz 15
node activity/predict.mjs build/angles.json build/estimates.csv
node test/activity.mjs
```

重新训练需 Python 3.10+、NumPy、SciPy、curl。第一步从 Mendeley 下载约 695 MB，校验原始 MAT 的大小及 SHA-256。可选绘图需要 Matplotlib 及中文字体。数据、各折分数和单人曲线留在忽略目录 build/emg-source 下。预览图使用固定的第一人第一段前 10 秒，使用该人未参与训练的参数。

```powershell
python -B activity/prepare_mohr.py
python -B activity/train.py
python -B activity/plot_result.py
node test/activity.mjs
node build.cjs
```
