# Repchek 上游计数器对照

[逐段匿名结果](results.csv) · [离线复现脚本](run.mjs) · [首批清单](../../test/real-video/trials.json) · [新增清单](../../test/real-video/fitness.json)

把同一批单人 MediaPipe Full 33 点记录送进 [Repchek 的 TypeScript 实现](https://github.com/frankndungu/repchek/tree/71d5b63b383a917c1628307b3de818a99c5fc470)。**已有录像经常从运动中间开始。上游实时起算流程在 24 段同口径视频里有 8 段从未进入计数状态。** 这项实验只考察已存姿态能否复用上游逻辑，不能推断其手机端摄像头体验、模型精度或训练质量。

## 哪些片段可比

固定 Motion Studio [a1dee43](https://github.com/mts-best/motion-studio/commit/a1dee433b8f00039538013f3461285d4ce12832e) 两份清单，共 61 段 10,721 帧。按上游 [EXERCISES](https://github.com/frankndungu/repchek/blob/71d5b63b383a917c1628307b3de818a99c5fc470/src/profiles/index.ts) 对外可选的 13 项映射，实际执行 27 段 4,438 帧。只在源树里出现、没有列入该入口的模板不启用。

| group | 段数 | 比较范围 |
| --- | ---: | --- |
| reps | 20 | 深蹲、弯举、俯卧撑、泰森俯卧撑、臀桥、卷腹、硬拉、俯身杠铃划船、单臂哑铃划船、引体向上各 2 段 |
| wholeSeconds | 4 | 平板支撑和靠墙静蹲各 2 段。上游每满一秒计一次。保留参照小数秒 |
| nearLeg | 2 | [登山跑](https://github.com/frankndungu/repchek/blob/71d5b63b383a917c1628307b3de818a99c5fc470/src/profiles/mountain-climbers.ts)只数近侧腿，原清单合计双侧。两段均未起算，直连输出 2、4。避免对半折算，排除在同口径比较之外 |
| review | 1 | 登山跑尚未开始连续动作，无预期次数，仅回放 |
| unsupported | 34 | 其余 29 段正例、4 段复核和 1 段单腿举腿负例，无匹配入口。负例不能当作成功拒判 |

先查清单与原视频约 41% 位置的抽帧，固定机位声明。上游 13 项均用 `beside`，可另选正面的普通俯卧撑两段均为侧面。没有尝试多机位后挑选成绩。斜拍、正面和背面也照原样运行，分别标为 `oblique`、`front`、`rear`。主比较取 `comparable=1`（计次和计时），严格侧面子集加 `sideView=1`。侧面标记只描述大致镜头方向，手脚仍可能出画。

## 逐片判定

计次要求整数相同，计时要求绝对误差不超过 0.20 秒。空值保留在分母并判未通过。次数和秒数分开计算绝对误差。

| 样本 | 本项目存档 baseline | 上游完整起算 enhanced | 上游直连 direct |
| --- | ---: | ---: | ---: |
| 同口径计次相符 | 11 / 20 | 6 / 20 | 13 / 20 |
| 同口径计时相符 | 3 / 4 | 0 / 4 | 0 / 4 |
| 其中严格侧面计次相符 | 6 / 9 | 2 / 9 | 6 / 9 |
| 其中严格侧面计时相符 | 2 / 3 | 0 / 3 | 0 / 3 |
| 三路有输出的 14 段计次 MAE | 1.214 次 | 1.571 次 | 0.643 次 |
| 三路有输出的 2 段计时 MAE | 0.017 秒 | 1.550 秒 | 0.550 秒 |

完整起算在 6 段计次和 2 段计时上未启动。只看各自输出时，20 段计次的 MAE 依次为 1.600 次（20 段）、1.571 次（14 段）、0.600 次（20 段）。4 段计时的 MAE 为 0.875 秒（4 段）、1.550 秒（2 段）、1.625 秒（4 段）。不同输出覆盖率会改变误差的分母。逐片参照包含开发者与 AI 辅助目测，不能当成跨人独立盲测。

- `expected` 和 `baseline` 取存档预期与原始输出。上游仅收到动作模板、画幅比例和逐帧时刻、图像关键点。未传入预期、人工转折、旧判定结果、世界坐标或肌肉标签。
- `enhanced` 按[实时主流程](https://github.com/frankndungu/repchek/blob/71d5b63b383a917c1628307b3de818a99c5fc470/src/main.ts)运行。脚本从固定源文件抽取原始片段，直接调用选人、置信度检查、[准备门槛](https://github.com/frankndungu/repchek/blob/71d5b63b383a917c1628307b3de818a99c5fc470/src/engine/readiness.ts)、首个完整重复触发、丢帧、姿态判定和[计数器](https://github.com/frankndungu/repchek/blob/71d5b63b383a917c1628307b3de818a99c5fc470/src/engine/repCounter.ts)。常规起算要求约 1 秒稳定起姿，两个划船配置另支持滚动启动。只保留一个长组，禁用组目标和休息超时导致的提前结束。界面、提示音、摄像头、账户和上传均未启动。每段独立初始化。
- `confident` 为门槛前通过帧质量检查的帧数，`armed` 为首次起算片内秒数。未起算时 `enhanced` 留空，已启动但无完整事件才记 0。例如弯举 `curl` 首次起算已到 10.7333 秒，主流程输出 0。前置残次也可能被直连计入，该段预期 4，直连 5。
- `direct` 只作消融。对每个有效姿态直接调用上游 `computeFrameMetrics` 和 `counterFor(profile).update`，略过选人、帧置信度、起算和重新入姿，计时器内部的姿态检查仍生效。多处逻辑同时改变，不能把差异只归因于静止等待。缺帧不插值，直连可能跨越空档。三个 `*Error` 列只在同口径且有输出时填写绝对误差。

建议借鉴按动作指定必需关节、分别显示准备和计数状态、滚动识别首次动作的设计。视频导入应单独验证首尾残次和缺帧，预录视频不宜直接套用实时倒计时。直连在严格侧面计次组与原存档相符段数相同，本实验不支持切换默认算法。

## 单片复测

只需要自己的 Motion Studio v1 姿态记录。无需 61 段开发集、源视频目录或任何配套 `analysis.json`。准备 Node.js 24、Python 3 标准库与锁定的 esbuild。在仓库根目录用 PowerShell 执行以下命令。已安装仓库依赖时可跳过 `npm ci`。

```powershell
npm ci
New-Item -ItemType Directory -Force -Path build/bench-rep | Out-Null
Invoke-WebRequest 'https://codeload.github.com/frankndungu/repchek/zip/71d5b63b383a917c1628307b3de818a99c5fc470' -OutFile build/bench-rep/repchek.zip
Get-FileHash build/bench-rep/repchek.zip -Algorithm SHA256
node lab/repchek/run.mjs --single public/assets/curl-record.json
```

脚本核验原始 ZIP 的 SHA-256 为 `064be36114e3a3a2fc77e259f2d622aab7204ec6de161067d9515ef072236247`。不要重打包。若 Python 命令名不同，可用 `$env:PYTHON` 指向其可执行文件。后续每片只运行最后一行，替换输入路径即可。命令离线读取单片，向标准输出打印 JSON，不修改输入文件和基准表。

从[离线采样器](../../test/real-video/README.md)获取 `record.json` 时，请在检测前选好动作，保留原始 15 Hz 采样网格、宽高比、图像坐标 `p`、世界坐标 `w` 与可见度。未检出姿态的帧保留其时间和空值。上游仅接收单人图像点、可见度、宽高比和毫秒时钟。基线调用当前版本 `analyze`。两路都按第 i 个样本的 `i/15` 秒运行，支持非零起点。原片截取后已归零的时间需另加裁片偏移。

| 输出 | 解读 |
| --- | --- |
| `exercise`、`profile` | 读取记录声明的动作后选择上游配置，未自动识别动作或机位。只适用于侧面，其他视角另标偏差 |
| `start`、`last`、`armed`、`armedOffset` | 记录首末采样秒、记录时钟下的首次起算秒、相对首帧的起算秒。未起算时后两项为 `null` |
| `detected`、`validAngles`、`confident` | 检出姿态帧数、Studio 有效主角度帧数、Repchek 通过所需关节置信度检查的帧数。对应三个 Coverage 均除以总帧数 |
| `baseline`、`enhanced`、`direct` | 当前 Studio、Repchek 完整起算、原计数器直连。未起算或无效输出用 `null`。计时单位为秒，上游仅有整秒 |
| `comparable`、`countScope` | 登山跑为 `false`，Studio 双腿合计与上游近侧单腿口径不同。其余仍需人工检查机位、动作变式与计时分辨率 |
| `recordSHA256`、`upstreamCommit`、`upstreamSHA256` | 本条输入文件的原始字节摘要、上游提交和 ZIP 摘要。复核时请另记 Motion Studio 提交号。不要提交原片、姿态记录或个人路径 |

## 整批复现

上游代码使用 [MIT 许可](https://github.com/frankndungu/repchek/blob/71d5b63b383a917c1628307b3de818a99c5fc470/LICENSE)，© 2026 Francis Ndungu。压缩包、源码、保留许可的编译结果都留在忽略目录。没有发布上游权重或数据。上游默认相机使用 Lite 并支持多人，本次输入是已有单人 Full 轨迹，按 15 Hz 的 `t × 1000` 传递毫秒，保留 33 点可见度和原画幅比例。不能验证其多人切换或摄像头推理。

完成上面的 ZIP 和依赖准备，已按[离线采样说明](../../test/real-video/README.md)备齐 27 段原有 `build/real-tools/<batch>/<id>/record.json` 的工作区可从仓库根目录执行下列命令。公共仓库不附私人轨迹，只有公开清单时可核查匿名表的分母，无法重算原片。

```powershell
node lab/repchek/run.mjs
```

脚本固定压缩包、主入口、清单关键字段及 27 份输入记录的 SHA-256。无须安装上游 npm 包。运行时只向本地缓存输出，默认检查结果与存档逐字节相同。明确更新匿名表时才用 `--write-table`。任何版本、样本、机位或采样方案变更应另设实验。
