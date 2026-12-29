# 动作分析与训练回放的七个参考项目

[项目首页](../README.md) · [全部资料与使用状态](resources.md) · [动作测试](exercises.md)

选型时先区分三个问题。目录能否查到动作，视频能否稳定计次，预测曲线能否通过实测肌电验证。三个问题需要各自的测试。下面列的是上游项目提供的能力，Motion Studio 的实际覆盖范围以本仓库的测试和示例为准。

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
