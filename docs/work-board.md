# Motion Studio 协作看板

[需求规格](requirements.md) · [双视频设计](paired-video.md) · [验收标准](acceptance.md) · [验证记录](verification.md) · [GitHub 任务](https://github.com/mts-best/motion-studio/issues) · [代码评审](https://github.com/mts-best/motion-studio/pulls) · [自动检查](https://github.com/mts-best/motion-studio/actions)

**[V9 器材独立追踪与肩推](../v9/README.md)**　主线负责图像检测、左右手关联、OpenSim 重解及并排回放。lh912 已在 [#25](https://github.com/mts-best/motion-studio/issues/25#issuecomment-8184615720) 接手独立复核，分支 `test/v9-gear-review`。按检测、人体关联、姿态和显示四层验收。优先核对哑铃单侧遮挡、侧拍切镜、正面低位、真实脱手缺样和错误吸附。保留 [V7 #24](https://github.com/mts-best/motion-studio/pull/24) 的对侧肘反例和 [V8 #26](https://github.com/mts-best/motion-studio/pull/26) 的手骨翻转反例，独立验收未完成。

**[V8 卧推遮挡与器械握持](../v8/README.md)**　主线交付 OpenSim 分段求解、腕部两向追踪、网格握持和同帧对照。lh912 已在 [#23](https://github.com/mts-best/motion-studio/issues/23#issuecomment-8184048799) 接手独立复核，分支 `test/v8-contact-review`。重点检查脱手、镜头切换、腕出画和计次隔离，真实接触、深度与跨人表现待验。

**[V7 全身骨架对照](../v7/README.md)**　主线负责 OpenSim 约束求解、男女网格、缺测暂停与同帧回放。[#22](https://github.com/mts-best/motion-studio/issues/22) 已指派 lh912 独立复核。请把已验证项、缺样和反例分开记录。等待独立验收，不改默认导入。

**当前要解决的问题**　用户选定一次参考动作后，能否看出自己第几次、哪个阶段、哪个关节相差多少，并回到两段原片核实？看板按交接节点更新，实时分支、评审和测试状态见 GitHub。

## 骨架方向与遮挡复核

- 主线已接入[支撑约束与异常帧复核](retarget.md)。61 段原始轨迹中 19 段触发复核，男女模型已分别重算。详见[证据和未测范围](verification.md)。复核提示与 #19 动作分类、#18 器械接触分开验收。
- 开发与测试下一步优先复核肩推、高位下拉、臀推残余手腕跳位，补充单路新上传和跨机位样本。优先检查遮挡侧别与深度连续性。约束姿态不作为纠错真值，不用被隐藏的帧抬高准确率。

## [单片自动识别与独立复测 #19](https://github.com/mts-best/motion-studio/issues/19)

优先覆盖 31 类训练，用户确认候选后再进入分析。分工为姿态规则、单片入口和评测复算，主线整合视觉及版本。已请 lh912 独立检查未见来源、未知动作、混合动作和导入状态，[lh912 已接手](https://github.com/mts-best/motion-studio/issues/19#issuecomment-8181002162)，分支 `test/motion-recognition-31`，等待外部验收。已接入[单视频候选确认与 61 段回放](../lab/recognition/README.md)，默认采用 33 点规则，画面重排可切换。当前重点为未知动作、少样本练法与遮挡。

## [器材自动识别与握杆复验 #18](https://github.com/mts-best/motion-studio/issues/18)

已将[可分享目录](https://mts-best.github.io/motion-studio/)与本地分析服务分开。主线负责画面识别和接触补全，已指派 lh912 独立检查共享杠、独立哑铃、脱手和遮挡反例。以 a82c72c 为旧版。已完成[首轮本机对照](../equipment/README.md)，单视频入口以可选方式提供分类，61 段留档复核中 2 段开启杆线。单侧长遮挡未恢复，后续应验证同侧清晰边界的识别、插值基线和跨机位复现。未收到独立结论前不将本地试验作为验收通过。

## 器材与分侧观察

主线完成[器材和练法对照](equipment.md)、坐姿膝点投影核查、左右独立测角与教学着色。已复查 33 段适用素材的两路输入。两段结果分歧与原有漏计保留在[验收记录](verification.md)。下一轮优先补齐交替弯举、单腿器械、双臂同步但远侧被挡的独立标注，区分可见性、单侧完整周期、主计次与教练评判。

## 背杠深蹲回放 · [#3](https://github.com/mts-best/motion-studio/issues/3)

主线已修复两条已标注背杠样片的双手脱杠和双脚漂移，保留[同帧原始重建](../wholebody/viewer/README.md)。模型测试覆盖两套体型、两路输入、局部遮挡与手腕深度跳变。后续独立复核要对照实际杠轴、手部关键点和脚部接触，分别验证站位不对称、松手和非背杠变式。在此之前不根据模型约束给真人打分。其他动作的支撑问题继续跟踪。

## 录像计次、动作复核与多机位验证

[候选 539069b](recorded-review.md) 已完成[独立计次复验](https://github.com/mts-best/motion-studio/issues/8#issuecomment-8178677640)，原方法 3/5、候选 5/5，裁尾和三帧缺失仍有风险。动作复核跟踪 [#17](https://github.com/mts-best/motion-studio/issues/17)。新方法和对照留在[探索分支科技树](https://github.com/mts-best/motion-studio/blob/explore/docs/development-tree.md)，不替换默认值。

冻结起点 [8d1dfa2](https://github.com/mts-best/motion-studio/commit/8d1dfa293f44f5e2de8447c613a22116ed89194f)。主线维护单片复核入口、时间轴定位、版本与发布。候选与现有算法同帧比较，保留既有 CSV 和双片分段。旧样本能检验回归，独立验收单列。

| 优先级 | 主线交付 | 独立复核与验收条件 |
| --- | --- | --- |
| P0 · [录像计次 #12](https://github.com/mts-best/motion-studio/issues/12) | 比较 61 段中的计次、计时、负例与无标注项。分开报告从中途开始的录像 | [lh912 复验 #8](https://github.com/mts-best/motion-studio/issues/8#issuecomment-8178316806)。固定既有窗口和首末残次口径，记录新增错误与拒判 |
| P0 · [动作复核 #17](https://github.com/mts-best/motion-studio/issues/17) | 深蹲、过顶推举和杠铃划船。检查同侧的可见关节，在原片上定位动作差异 | lh912 核实机位、证据与拒判。转折匹配、受控扰动、教练标注的错误分类分别报告 |
| P1 · 多机位验证 | 用同一批动作做 Pose2Sim 虚拟投影，比较相机夹角、不同步、遮挡和第三机位补偿 | 保留单机位拒判与模拟输入说明。缺少同步标定的多机位实拍，不能报告人体三维测量精度 |

## 上游项目对照

[任务 #16](https://github.com/mts-best/motion-studio/issues/16) 冻结基线 `eefaf9d`。开发负责 Sports2D 与原片时钟核对，对话与派工负责 Repchek 计次和起算条件，需求与架构负责 MotionCoach 双片映射。主代理负责统一评测、登记版本和[科技树](development-tree.md)。[三项对照](upstream-results.md)均已完成。[lh912 已独立复测](https://github.com/mts-best/motion-studio/issues/16#issuecomment-8177835629)俯卧撑、弯举和登山跑。[Sports2D 公开表复核](https://github.com/mts-best/motion-studio/issues/16#issuecomment-8178219177)已完成，未重跑模型。开发试验不直接改变网页默认行为。

## 版本与分支

[开发树](development-tree.md)记录版本继承和同批指标。[版本工具](../lab/README.md)按已提交的清单、算法和匿名逐段输出登记。算法修改用 `algo/<id>`，扩样用 `data/<id>`，已存在的协作分支按原名继续。先复核样本及代码，再合并到主线登记。当前默认评测为 real61-v1 与 mp33-v1。rtmw-v1 只供实验，协作者已交付 [J10、J5、J11 的独立检查](jack-audit.md)。另设 jack-audit-v1，保留 J5 的 4 次误报，不混入 61 段。

## 主对话如何派活

**主代理**负责和用户对话、确认优先级、调度执行、对外 GitHub 沟通和最终验收。用户只需在主对话提出目标或变更。主代理按需调用以下 **三个子代理**，并将结果汇总给用户。

| 子代理 | 收到什么 | 交回主代理的内容 |
| --- | --- | --- |
| 对话与派工 `conversation_dispatch` | 主代理转入的用户消息和现有任务状态 | 整理目标与变更，匹配需求编号，查重 Issue 和 PR，提出分工、顺序和阻塞项，更新本看板 |
| 需求与架构 `requirements_manager` | 主代理确认的目标、现有实现和约束 | 拆解需求，设计模块边界、数据接口、验收用例和拒判条件，维护[需求规格](requirements.md) |
| 开发与测试 `motion_developer` | 主代理下发的开发范围、接口和验收用例 | 实现改动，运行测试，提交变更清单、复现命令、结果及未覆盖情况 |

主代理核对派工建议后下发任务，把需求与架构结论交给开发与测试，再按验收条件复核交付。未通过项带复现步骤退回原任务。子代理随任务调用，不在后台持续监听消息。**外部协作者** `lh912` 通过 GitHub 接单、复测或提交 PR，由主代理对接。

## 本轮交付与顺序

第一轮要让用户切换参考次数，看到自己同一次动作的分段差异，并能回到两路原片复核。用深蹲、弯举、侧平举做演示，同时展示一次可信对比、一次遮挡拒判和一例仍存在的误差。对照结果标明原片时间、侧别、漏计与无法判断的原因。

### [M1 · 可靠计次与双视频对照](https://github.com/mts-best/motion-studio/milestone/1)

| 顺序 | 主线负责人及交付 | 独立复核与门槛 |
| --- | --- | --- |
| 1 · 已复验 | 主线开发 [#11](https://github.com/mts-best/motion-studio/issues/11)。切换参考次数保持本人原编号。若无法配对则说明改选或保留原因。[弯举回归](../test/review.mjs)的本人第 2 次保持在 8.80 秒。 | lh912 通过 [#6](https://github.com/mts-best/motion-studio/issues/6) / PR [#9](https://github.com/mts-best/motion-studio/pull/9) 复核浏览器选择、CSV、原片和三维定位。[浏览器已复核](https://github.com/mts-best/motion-studio/pull/9#issuecomment-8176008803)，重新推理的本人第 2 次保持在 8.8333 秒。 |
| 2 · 阻塞验收 | 主线开发 [#11](https://github.com/mts-best/motion-studio/issues/11)。先按共同可见侧算角差，再处理静止换侧误计、弯举中途反向。 | 现有严格诊断仍有 1 次虚记、3 对误配、15 行跨阶段。要求三项归零，同源遮肘无虚假角差，异侧拒判，正常片段保留。 |
| 3 · 并行定位 | 主线开发 [#12](https://github.com/mts-best/motion-studio/issues/12)。[40 段试测](real-video-validation.md)中 19 段与抽帧目测相符。先定位登山跑、卷腹、支撑起落和侧平举并次，再看卧推、高位下拉、腿弯举。 | lh912 已在 [#8](https://github.com/mts-best/motion-studio/issues/8) / PR [#10](https://github.com/mts-best/motion-studio/pull/10) 留下独立证据。按片和时间复查差异。交付 40 行前后表，计次须相符，计时容差 0.20 秒。单步晋级要求原相符项无新增失配且至少修复一段，拒判仍计入分母。 |

**验收状态**　M1 未通过。主代理确认候选提交、两项严格诊断、逐片变化和协作者复测，再决定哪些动作可用于对照。40 段是开发集，目测仅作定位依据。跨人结果按[独立真人验收](acceptance.md)另报。

### 新增单片模板与协作

[11 项扩展报告](fitness-validation.md)记录 6 个健身动作、4 个静态保持与 1 个动态摆腿。18 段实拍独立于原 40 段。15 段正例中 5 段与抽帧目测相符，1 段单腿负例正确排除，2 段另列。已派 [#14](https://github.com/mts-best/motion-studio/issues/14) 给 lh912 做独立换侧、遮挡与开合跳反例复测。主线先复查卧位或站姿遮挡、肩臂横跨与绳索下压角度，不扩大双片支持范围。

### [M2 · 全身关键点与个体化骨架](https://github.com/mts-best/motion-studio/milestone/2)

- **独立位置对照已跑完**　[61 段实验](dense-results.md)的两路计次均 20/45，计时均 4/10，保留 33 点默认。主代理已整合双体型、本地回放与验证。需求与架构交付融合、配对指标和[单片入口](dense-single.md)，开发负责模型与投影测试，对话与派工完成二维抽检。协作者 lh912 在 [#13](https://github.com/mts-best/motion-studio/issues/13) 已交付三个窗口复核结果。对照不替代[分组复测协议](pose-pipeline.md)。
- **M1 算法固定后**　在 40 段同一批帧分别比较时序与侧别修正、133 点辅助的增量。主线 [#3](https://github.com/mts-best/motion-studio/issues/3) 检查足底、握杠和关节角。缺独立校准时保留未验证标记。交付同帧叠图、误差表、耗时和降级数，再决定网页默认模型。
- **肌肉显示单独验收**　[#5](https://github.com/mts-best/motion-studio/issues/5) / PR [#7](https://github.com/mts-best/motion-studio/pull/7) 已完成离线复算，视频肘角仍待同步验证。弯举保留教学着色。负重与地面反力敏感性 [#2](https://github.com/mts-best/motion-studio/issues/2)、俯卧撑完整示例 [#4](https://github.com/mts-best/motion-studio/issues/4) 均列候选，暂不占用首轮复核。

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
