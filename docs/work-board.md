# Motion Studio 协作看板

[需求规格](requirements.md) · [双视频设计](paired-video.md) · [验收标准](acceptance.md) · [验证记录](verification.md) · [GitHub 任务](https://github.com/mts-best/motion-studio/issues) · [代码评审](https://github.com/mts-best/motion-studio/pulls) · [自动检查](https://github.com/mts-best/motion-studio/actions)

**当前要解决的问题**　用户选定一次参考动作后，能否看出自己第几次、哪个阶段、哪个关节相差多少，并回到两段原片核实？看板按交接节点更新，实时分支、评审和测试状态见 GitHub。

## 主对话如何派活

**主代理**负责和用户对话、确认优先级、调度执行、对外 GitHub 沟通和最终验收。用户只需在主对话提出目标或变更。主代理按需调用以下 **三个子代理**，并将结果汇总给用户。

| 子代理 | 收到什么 | 交回主代理的内容 |
| --- | --- | --- |
| 对话与派工 `conversation_dispatch` | 主代理转入的用户消息和现有任务状态 | 整理目标与变更，匹配需求编号，查重 Issue 和 PR，提出分工、顺序和阻塞项，更新本看板 |
| 需求与架构 `requirements_manager` | 主代理确认的目标、现有实现和约束 | 拆解需求，设计模块边界、数据接口、验收用例和拒判条件，维护[需求规格](requirements.md) |
| 开发与测试 `motion_developer` | 主代理下发的开发范围、接口和验收用例 | 实现改动，运行测试，提交变更清单、复现命令、结果及未覆盖情况 |

主代理核对派工建议后下发任务，把需求与架构结论交给开发与测试，再按验收条件复核交付。未通过项带复现步骤退回原任务。子代理随任务调用，不在后台持续监听消息。**外部协作者** `lh912` 通过 GitHub 接单、复测或提交 PR，由主代理对接。

## 最新交付与问题

- [单片试测](real-video-validation.md)已跑通 20 个模板、40 段计次与计时对照。19 段相符。保留 3 段换镜、变式或准备动作作为复查。当前证据为 AI 抽帧目测。下一轮先复核登山跑、卷腹、卧推、高位下拉和腿弯举。
- 协作者在 [#8](https://github.com/mts-best/motion-studio/issues/8) 接手 8 项，交付 [PR #10](https://github.com/mts-best/motion-studio/pull/10)。已回查其中两个重叠来源，登记不同推理环境的读数。
- 双片复测 [#6](https://github.com/mts-best/motion-studio/issues/6) 已交付 [PR #9](https://github.com/mts-best/motion-studio/pull/9)，P0 未通过。下一步修正左右侧切换、反向跨阶段和参考次数切换后本人次数重置，再跑严格诊断。原始样例保留。

## 前一轮派工与结果

| 交接 | 已分配任务与当前证据 | 下一步与完成条件 |
| --- | --- | --- |
| 主代理 → 对话与派工 | 梳理需求归属和外部交接。已对应下表 11 项需求，查明 #5 已有 PR、#6 已被接手 | 复用现有任务，向主代理交回待测版本和待审 PR 两项跟进建议 |
| 主代理 → 需求与架构 | [需求与架构](requirements.md)已拆解 11 项需求，区分目录检索、单片分析、双片对比和肌电验证 | 主代理复核[需求规格](requirements.md)、[双视频设计](paired-video.md)与[验收标准](acceptance.md)是否一致 |
| 主代理 → 开发与测试 | 在 14 个模板上新增卧推、肩上推举、高位下拉、坐姿绳索划船、坐姿腿屈伸、腿弯举。[目录测试](../test/catalog.mjs)核对 897 个唯一 ID，[模板测试](../test/movements.mjs)通过，合计 18 个计次、2 个计时 | 主代理核对覆盖表，保留新增模板仍缺独立真人样例的说明 |
| 本地对比测试 → 主代理复核 | 复位按钮和图标重名已修复。[对齐测试](../test/alignment.mjs)中深蹲 2 次、弯举 4 次和侧平举 4 次分别与自身比较，差值为零。[模拟界面测试](../test/review.mjs)通过 | 模拟界面测试未覆盖实际画面同步。真实浏览器的同时解码、差异定位和三维回看需单列在[验证记录](verification.md)中 |
| 主代理 → 外部协作者 | [双视频复测 #6 已接手](https://github.com/mts-best/motion-studio/issues/6#issuecomment-8174689998)。接手时公开版本缺少对比入口和验收文档。可测版本及复测结果以原 Issue 最新回复为准 | 主代理在 #6 给出待测提交、启动命令和限制。协作者用 `test/paired-video-audit` 记录独立片段、交换两侧、截断和回看结果 |
| 外部协作者 → 主代理 | [弯举实验 #5](https://github.com/mts-best/motion-studio/issues/5) 已提交 [草稿 PR #7](https://github.com/mts-best/motion-studio/pull/7)，[离线复核完成](https://github.com/mts-best/motion-studio/pull/7#issuecomment-8174860854)，按人留一与四列 CSV 匹配 | 1024 Hz 为推定值。待同步视频验证，当前弯举保留教学着色 |

## 用户目标与验收

| 编号与用户目标 | 责任角色与任务 | 核验入口及尚缺证据 |
| --- | --- | --- |
| REQ-01 从视频提取姿态 | 开发与测试子代理统一处理参考与用户视频 | [姿态识别](detection.md) · [遮挡标注 #1](https://github.com/mts-best/motion-studio/issues/1)。检查原片时间、左右侧和缺失区段 |
| REQ-02 转动人体查看动作 | 开发与测试子代理核对骨架、支撑、握杠 | [骨架测试](../test/retarget/README.md) · [几何检查 #3](https://github.com/mts-best/motion-studio/issues/3)。回看对应帧，单列姿态补全 |
| REQ-03 理解肌肉参与 | 需求与架构子代理标明教学、预测和实测来源，主代理复核实验 | [深蹲验证](../activity/README.md) · [弯举 PR #7](https://github.com/mts-best/motion-studio/pull/7)。弯举的角度计或 IMU 结果还需同步视频验证 |
| REQ-04 区分运动学和动力学 | 主代理复核关节轨迹、外载与模型假设 | [背蹲模型](../biomechanics/README.md) · [负重实验 #2](https://github.com/mts-best/motion-studio/issues/2)。标明单位、残差和饱和帧 |
| REQ-05 分解每次动作或保持时间 | 开发与测试子代理处理完整周期、半程、缺测和中断 | [分段逻辑](../src/exercises.js) · [俯卧撑 #4](https://github.com/mts-best/motion-studio/issues/4)。新增模板需要独立真人样例 |
| REQ-06 同动作逐次对比 | 开发与测试子代理维护对齐，外部协作者独立复测 | [对齐测试](../test/alignment.mjs)覆盖同轨迹、人工变速等情形。首批 [9 种双侧模板](../src/alignment.js)，跨人效果待 [#6](https://github.com/mts-best/motion-studio/issues/6) 及后续验证 |
| REQ-07 看懂差异原因 | 需求与架构子代理区分可观察差异与待证假设 | [对比界面](../src/review.js)。每项差异能定位双方时间，未核验参考不判对错，不从角度差直接推断代偿 |
| REQ-08 导出可复核的结果 | 开发与测试子代理维护 JSON 和逐帧 CSV | [记录测试](../test/records/check.mjs) · [对比测试](../test/review.mjs)。复查时间、单位、缺测留空及差值方向 |
| REQ-09 找到自重和器械动作 | 需求与架构子代理维护覆盖口径，开发与测试子代理核对映射 | [支持表](../public/assets/movement-support.json) · [目录测试](../test/catalog.mjs)。分别统计可查、计次或计时、可对照、已验证肌电 |
| REQ-10 选取可信参考 | 需求与架构子代理记录出处、授权、变式、视角与核验状态 | [候选视频](video-sources.md)。标题和时长只供选材，需逐段核实后才可进入参考集 |
| REQ-11 查看沟通、开发和验收 | 对话与派工子代理查重并整理交接，主代理确认分工和结果 | [协作方式](ai-collaboration.md) · [验证记录](verification.md)。每个任务保留负责人、对应提交、复测证据及未通过项 |

**公开记录**　交接时附需求编号、责任人、适用版本、可复现证据和下一步。工程检查、真人验证、肌电或力学验证分别记录。只保留可公开的结论和数据，不发布私人对话、身份资料或未授权视频。
