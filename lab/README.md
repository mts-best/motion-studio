# Motion Studio 版本工具

[算法与数据开发树](../docs/development-tree.md) · [实验清单](registry.json) · [上游实测](../docs/upstream-results.md) · [61 段逐片表](../docs/dense-results.csv) · [评测条件](../docs/dense-method.md)

`main` 存放已合并的产品和实验工具。一项修改在一条短期分支中开发，结果用长期可追溯的版本编号管理。数据与算法可以各自向前迭代，同一个算法可以跑多批数据，同一批数据可以重放多个算法。记录实验不会改变网页默认模型。

## 探索分支

[研究说明与分组结果](explore/README.md)和[探索科技树](../docs/development-tree.md)分别给出论文依据和历史快照。探索页 `exploration.html` 与主线 `development.html` 分开生成。子集与全量重叠，不能合并计算准确率。进入及回位的干预使用 `phaseEvents` 专项指标。推荐运行以下三组同片比较。

```powershell
node lab/index.mjs compare r45-adapt r45-period
node lab/index.mjs compare r45-period r45-period-dense
node lab/index.mjs compare r8-mp33 r8-stretch
```

## 本轮录像实验

[网页操作与结果](../docs/recorded-review.md) · [录像计次](counting/README.md) · [单片复核](form/README.md) · [Pose2Sim 虚拟机位](multiview/README.md)

`form7-v1` 是 `real61-v1` 中深蹲、过顶推举和杠铃划船的七条记录，和其他子集有重复。登记列 `formEvents` 统计转折匹配、拒判、受控扰动，`virtualRig` 统计不同虚拟机位下的重建结果。它们均不能设为默认计数器。复算命令如下。

```powershell
node lab/index.mjs compare r61-mp33 r61-recorded
node lab/inspect.mjs --single public/assets/squat-record.json
node lab/counting/stress.mjs --summary
```

持有已获准的本地录像记录时，还可用 `node lab/inspect.mjs --all` 完整核对网页模块与两个逐段表。

## 查看当前项目

首页的[科技树](../docs/tech-tree.svg)由 [tech.mjs](tech.mjs) 生成。四条路线描述能力的演进，状态区分已实现、实验验证和待解决。点击 GitHub 首页整图可以查看各节点的资料与提交。本地 HTML 中可直接点节点。变更节点后执行 `npm run lab -- build`，CI 会检查 SVG 与 Markdown 是否同步。

计次与计时使用原协议。上游专项运行允许使用 `trackedDiag` 或 `pointDiag`、`turnTime` 和 `speedMatch` 作为列参数，分别对应画面对角线百分比、绝对秒差和同轨变速的逐片毫秒误差。这些指标读取 `clipA,clipB,sample,baseline,candidate` 格式的逐观测匿名表。缺测留空，分别显示覆盖率，只用双方都有效的观测计算均值、中位数与 P90。专项结果禁止参与计次比较或设为计次默认值。

在完整的 Git 克隆中用 Node.js 24 执行。工具仅依赖 Node 标准库和 Git，不要求 GPU、数据库、原始视频或 Python。只下载 ZIP 或浅克隆缺少历史对象。已有浅克隆可先运行 `git fetch --unshallow origin`。

```powershell
npm run lab -- tree
npm run lab -- compare r61-mp33 r61-rtmw
npm run lab -- check
npm run lab -- build
```

`tree` 列出版本关系和评分分母。星号标记评测默认版本。`compare` 逐段列出转对、退化、读数改变和新增拒判。`check` 检查 Git 对象、摘要、版本继承、同版本结果与生成文档。默认对照 HEAD 中的登记表，CI 还会与提交前或 PR 目标版本核对，禁止删除或改写旧记录。`build` 更新仓库的开发树文档和同级输出目录 `../outputs/motion-studio-v6/development.html`，本地页面可展开版本信息。

| 登记对象 | 固定内容 | 变化时的做法 |
| --- | --- | --- |
| 数据 | 采样协议、清单来源和选段、动作模板、帧数、标签与角色 | 新增或修正标签均登记新 ID，追加样本时声明全部清单 |
| 算法 | 代码、配置、跟踪的模型文件及依赖清单在 Git 中的对象 ID | 从父版本继承文件，新增影响结果的文件也要列入 |
| 运行 | 数据与算法摘要、匿名逐段预测、结果所在提交 | 在相同数据上比较两个运行，结果不得覆盖 |

每条记录带完整提交号和 SHA-256 内容摘要。算法与数据的提交可以早于结果提交。工具要求算法文件与数据清单在结果提交中仍然相同。登记只读取已提交的 Git 对象，不把本地未提交的更改记为某次运行。公开摘要验证的是已登记文件和计算关系，不能验证未发布原片的身份或证明某份 CSV 由某段代码实际生成。RTMW 权重校验、真实逐帧配对和本地重放另见[离线试验](../wholebody/README.md)。

## 协作与登记示例

下面是未来开发的命令模板，示例中的新版本和文件还未发布。每项开发先在干净的当前分支创建一个分支，完成评审与合并后，用主线中长期可达的提交号登记版本。若使用 squash 合并，登记合并后的 SHA。不要引用会被删除的临时提交。

### 算法分支

```powershell
npm run lab -- branch algo mp33-v2
```

分支名为 `algo/mp33-v2`。示例只改父版本已列出的分段文件。若增加了新的规则文件，将仓库相对路径附到下一条命令末尾。先在原冻结数据上重放，导出汇总结果并评审。算法和 CSV 合并后，可另起登记 PR。

```powershell
npm run lab -- add-algo mp33-v2 mp33-v1 HEAD "33 点 · 左右侧独立分段"
npm run lab -- add-run r61-v2 real61-v1 mp33-v2 HEAD lab/results/r61-v2.csv predicted
npm run lab -- compare r61-mp33 r61-v2
```

运行表使用 UTF-8、无引号的简单 CSV，至少有 `id,frames,predicted` 三列。允许用最后一个命令参数指定其他预测列名。必须与登记清单逐项同 ID 同帧数，顺序可不同。附带的 exercise、mode、role、expected 也会核对。拒判留空，零次明确写 0。计次需非负整数，计时用非负秒数。原片、逐帧坐标、个人身份、环境日志和密钥请留在仓库之外。

### 数据分支

```powershell
npm run lab -- branch data real-next
```

分支名为 `data/real-next`。先把独立标注与拍摄条件交给协作者复核。通过后把公开清单加入 `test/real-video/`，由主线提交登记，保留父版本文件。清单为 JSON 数组，每条需有 id、exercise、mode、url、offset、stop、frames、expected。crop 和 role 可选。协议 v1 采用 15 Hz，正例 expected 大于零，计次反例为零，缺乏参照的复核条目为 null。秒数和次数各自计分。来源重复和同一人物泄漏仍须人工排查。

```powershell
npm run lab -- add-data real-next real61-v1 HEAD test/real-video/trials.json test/real-video/fitness.json test/real-video/next.json
```

新数据需先用原默认算法建立基准，再比较候选算法。工具禁止跨数据版本计算提升。合并登记表、生成文档前执行 `npm run lab -- check` 和 `node test/lab.mjs`。更新评测默认值用 `npm run lab -- default <数据ID> <算法ID>`，必须已有同组运行，送审时同时附上退化样本与负例分析。网页默认算法由产品代码另行评审。

### Git 标签与回看

`npm run lab -- tags` 预览版本标签。`npm run lab -- tags --create` 仅在本地创建缺少的带注释标签，发现同名冲突即停止。标签按 `ms/data/`、`ms/algo/`、`ms/run/` 分组，指向各自文件所在的提交。命令不会自动推送、重写标签、合并分支或删除工作文件。远端协作者只需拉取主线就能按清单重建本地标签。

```powershell
git log -1 ms/algo/rtmw-v1
git diff ms/algo/mp33-v1 ms/algo/rtmw-v1 -- wholebody
git worktree add --detach ../motion-review ms/run/r61-rtmw
```

最后一条在独立目录查看当时的代码，当前工作区保持不变。旧版本可能早于本版本工具，请在主线执行登记和比较命令。
