# 动作分析与训练回放的七个参考项目

[项目首页](../README.md) · [全部资料与使用状态](resources.md) · [动作测试](exercises.md)

选型时先区分三个问题。目录能否查到动作，视频能否稳定计次，预测曲线能否通过实测肌电验证。三个问题需要各自的测试。下面列的是上游项目提供的能力，Motion Studio 的实际覆盖范围以本仓库的测试和示例为准。

## 在 Motion Studio 里实际验证到了哪一步

逐项核对本仓库的依赖、脚本、构建产物、验证记录及本地可重放的测试。**3 项完成了[真人视频专项对照](upstream-results.md)，2 项验证了导入或目录，另 2 项待运行。** 相似功能的自研实现、上游 README 和配置清单均不能当作上游实跑结果。

| 项目 | 已有证据 | 下一项可验收的工作 |
| --- | --- | --- |
| Sports2D | [61 段原片](../lab/sports2d/README.md)执行原生追踪。轨迹辅助后计次仍为 20/45 | 核对引体漏次、多人切换和 16 个抽查缺失点 |
| Repchek | [27 段姿态回放](../lab/repchek/README.md)。同口径计次现有 11/20、完整 6/20、直连 13/20 | 独立检查截头、半程、遮挡和中断，分别控制起算与置信度检查 |
| MotionCoach | [24 对真人记录与深蹲原片](../lab/motioncoach/README.md)。共同 10 个转折平均误差 1.782 → 2.302 秒 | 在相同次数和机位下复验停顿、反向和交叉遮挡。检查有路径但低置信的事件 |
| dance-trainer | 仓库为同名候选。已有[自研双片功能](paired-video.md) | 核对上游镜像、慢放、循环和刷新恢复。记录左右侧及定位漂移 |
| Mediabunny | 视频导出候选，未见接入或编码回读记录 | 导出含真人、三维模型和时间标记的短片，再解码检查总帧数、时间戳和首尾同步 |
| OpenCap | **导入已测**。用[官方样例测试](../opencap/test_import_mot.py)核对文件摘要、关节角、801 帧读取及 15 Hz 的 121 帧输出。样例不存在时 CI 会跳过该项 | 尚缺同步多机位采集、标定、三维重建及动力学端到端独立验证 |
| Free Exercise DB | **目录已测**。[生成脚本](../catalog/build.mjs)与[目录检查](../test/catalog.mjs)覆盖 897 个唯一 ID、7 类、12 个器械标签和 17 个肌群标签 | 图片未纳入。31 个分析模板和 897 个目录条目分开统计。逐个动作是否可计次、可计时或可估计肌力，需要各自的测试 |

优先排查关节轨迹、分段和对齐，再处理交互及导出。判断采用某个候选时，先登记上游提交、参数和输入版本，保留逐段读数与失败案例。可对照[开发树](development-tree.md)和[独立开合跳测试](jack-audit.md)。开合跳方向误判需单独验证，不能假设更换关键点模型就能消除。

## 七项以外

[全身模型候选](resources.md#全身模型候选)中的 MyoFullBody、Wilkinson、Rajagopal / Lai / Uhlrich，尚无在本项目同一动作、相同外力假设下的模型对照。Muscles in Action 仍属方法参考，未找到使用其权重和数据复现的证据。Bioxel Nodes 是独立的体素渲染参考，未集成到训练应用。对照而言，[两种肌骨体型](physiques.md)已做网格、蒙皮和重定向检查，[肘部肌电基线](verification.md)已完成离线复算，仍缺同一视频的同步信号验证。

## 上游资料与许可

| 项目与原始资料 | 可借鉴的方法 | 复用边界与许可 |
| --- | --- | --- |
| [MotionCoach · BMProjects](https://github.com/BMProjects/MotionCoach)（候选） | 先定位两段视频共有的动作区间，再用动态时间规整（DTW）对齐各段，逐关节回放差异 | [代码 MIT](https://github.com/BMProjects/MotionCoach/blob/main/LICENSE)。另查姿态模型及权重的授权。对齐前应确认镜像和左右侧 |
| [Repchek · frankndungu](https://github.com/frankndungu/repchek#exercises) | 用动作配置区分拍摄位置、进入与退出阈值、按次或按秒统计，分别检查动作完成和姿态提示 | [代码 MIT](https://github.com/frankndungu/repchek/blob/main/LICENSE)。作者注明若干新动作仅用合成帧测试，仍需真实视频验证 |
| [Sports2D · davidpagnon](https://github.com/davidpagnon/Sports2D) | 单视频提取二维轨迹及关节角，按关键点置信度筛选，可分开跟踪左右侧 | [BSD-3-Clause](https://github.com/davidpagnon/Sports2D/blob/main/LICENSE)。侧别、投影角和三维关节定义要分别核对 |
| [OpenCap Core](https://github.com/opencap-org/opencap-core) · [Processing](https://github.com/opencap-org/opencap-processing) | 多机位求三维运动学，再做下游动力学分析。本项目已测试 [OpenCap 坐标导入](../opencap/README.md) | [Core](https://github.com/opencap-org/opencap-core/blob/main/LICENSE) 与 [Processing](https://github.com/opencap-org/opencap-processing/blob/main/LICENSE.md) 均为 Apache-2.0。现有真人杠铃深蹲只用单机位 |
| [dance-trainer · Chuyuyan](https://github.com/Chuyuyan/dance-trainer)（候选） | 参考视频与摄像头并排，叠加骨架，支持镜像、慢放、区间循环和 IndexedDB 本地保存 | [代码 MIT](https://github.com/Chuyuyan/dance-trainer/blob/main/LICENSE)。镜像显示和解剖左右侧应分别记录 |
| [Mediabunny · Vanilagy](https://github.com/Vanilagy/mediabunny) · [文档](https://mediabunny.dev/) | 将已绘好的画布按时间戳编码并封装为 MP4 或 WebM，可用于导出动作讲解 | [MPL-2.0](https://github.com/Vanilagy/mediabunny/blob/main/LICENSE)。人体渲染、字幕排版和标注由应用侧完成 |
| [Free Exercise DB · yuhonas](https://github.com/yuhonas/free-exercise-db) | 用动作 ID、器械、类别和主辅肌群建立可检索的动作目录 | [JSON 数据采用 The Unlicense](https://github.com/yuhonas/free-exercise-db/blob/main/LICENSE)。上游单独提醒图片版权需核实，目录只取元数据 |

MotionCoach 和 dance-trainer 存在同名或近名项目。以上两个候选仓库的 README 与所述功能高度吻合，但原参考截图没有给出链接，无法确认原作者指向的仓库。

## 动作覆盖怎样统计

[Repchek 的可选动作列表](https://github.com/frankndungu/repchek/blob/71d5b63b383a917c1628307b3de818a99c5fc470/src/profiles/index.ts)中，`EXERCISES` 有 13 项。按用户可选择的动作统计，同一动作的不同机位配置只算一次。

| 统计单位 | 动作 |
| --- | --- |
| 次，6 项徒手或居家动作 | 俯卧撑、泰森式俯卧撑、登山跑、深蹲、臀桥、卷腹 |
| 次，5 项器械动作 | 硬拉、俯身杠铃划船、单臂哑铃划船、弯举、引体向上 |
| 秒，2 项静态保持 | 平板支撑、靠墙静蹲 |

例如，普通俯卧撑有侧面与正面两套配置。登山跑在此版本只开放侧面配置。深蹲的自重、杯式和杠铃形式合成一个入口。侧平举是 Motion Studio 原有的独立动作，未列在上述 13 项中。

[Free Exercise DB 的固定版本](https://github.com/yuhonas/free-exercise-db/blob/a304abf2afcf2d2e89db658431f2a1ae52b5ebf1/dist/exercises.json)含 897 个不同的动作 ID，见[本仓库的目录生成说明](../catalog/README.md)。每条元数据可用于查询动作名称和典型肌群。验证计次要复核完整动作、半程、遮挡与中断。验证肌肉活动则要有独立的同步信号，见 [Motion Studio 深蹲肌电验证](../activity/README.md)。
