# 器材说明与分侧观察

[在线器材目录](https://mts-best.github.io/motion-studio/) · [本地器材目录](http://127.0.0.1:8787/catalog.html?feature=equipment) · [回放说明](../wholebody/viewer/README.md) · [复测记录](verification.md) · [侧别代码](../src/side-observation.js)

启动本地服务后打开目录，展开「器材说明」，核对器材、接触位置、练法和肌群。通过该行的「导入分析」打开视频时，导入框会选好对应练法。也可以在导入框按动作选择器材。目录中有 12 个精确对应的条目，其中 11 个可使用已有分析模板。站姿绳索弯举目前只提供资料。视频不会自动识别品牌、机型、配重或真实接触。

## 从画面检查器材

单片导入时同步检查肩部杆线。可选分类器根据原片给出 8 类候选，用户指定的动作和器材仍控制教学说明。自动预览只对短时、同侧有可靠前后观测的情况提出修正。详见[安装、实测和拒判案例](../equipment/README.md)。

## 从练法选择肌群

一台机器可能有多种用法。例如 [Life Fitness Axiom 双功能器械](https://www.lifefitness.com/en-us/catalog/strength-training/selectorized/axiom-series-seated-leg-curl-extension)能调整运动臂、压垫和滚垫。坐姿伸膝与屈膝的目标肌群不同。表中动作名链接到对应的动作说明，实际使用以具体机型的说明书为准。肌群为教学标签，无法给出个人发力比例、肌电或受力大小。

| 动作与参考 | 器材 | 对齐与运动 | 教学肌群 | 已实现 |
| --- | --- | --- | --- | --- |
| [杠铃背蹲](https://www.acefitness.org/resources/everyone/exercise-library/11/back-squat/) | 杠铃 | 双手握杠，杠贴上背，双脚支撑。屈髋屈膝下蹲，随后伸髋伸膝起立。 | 股四头肌、臀大肌 | 握姿与双脚支撑 |
| [坐姿腿屈伸](https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/knee-extension/vid-20084686) | 腿屈伸机 | 坐稳靠背，膝对准转轴，小腿前侧抵住滚垫。从屈膝位伸膝抬起滚垫，再控制回落。 | 股四头肌（大腿前侧） | 坐姿膝点投影 |
| [坐姿腿弯举](https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/seated-hamstring-curl/vid-20084685) | 坐姿腿弯举机 | 大腿在压垫下，膝对准转轴，小腿后侧接触滚垫。从接近伸膝位向座椅下方屈膝，再控制伸回。 | 腘绳肌群（大腿后侧） | 坐姿膝点投影 |
| [俯卧腿弯举](https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/lying-hamstring-curl/vid-20084689) | 俯卧腿弯举机 | 躯干俯卧贴垫，小腿后侧靠近踝部接触滚垫。屈膝让脚跟靠近臀部，再控制伸回。 | 腘绳肌群 | 导入与讲解 |
| [双腿腿举](https://www.acefitness.org/resources/everyone/exercise-library/154/seated-leg-press/) | 腿举机 | 背部贴靠垫，臀部坐稳，双脚踩踏板。屈髋屈膝让踏板相对靠近，再伸髋伸膝蹬回。 | 股四头肌、臀大肌 | 导入与讲解 |
| [宽握胸前下拉](https://www.strengthlog.com/lat-pulldown-with-pronated-grip/) | 高位滑轮 | 大腿在压垫下，双手正握横杆。从上方伸臂位将肘向下带，横杆拉向上胸前，再控制抬回。 | 背阔肌为主，肘屈肌协同 | 导入与讲解 |
| [坐姿绳索划船](https://www.strengthlog.com/cable-close-grip-seated-row/) | 低位滑轮 | 坐在长凳上，双脚踩稳支撑面，双手握把。手柄从前方拉向腹部，再伸臂回到前方。 | 背阔肌、斜方肌和菱形肌，肘屈肌协同 | 导入与讲解 |
| [平板杠铃卧推](https://www.strengthlog.com/bench-press/) | 杠铃与平凳 | 上背与臀部接触平凳，双手握同一根杠。屈肘下放至胸前，再向上推回。 | 胸大肌为主，肱三头肌和三角肌前束协同 | 导入与讲解 |
| [正握引体向上](https://www.strengthlog.com/pull-up/) | 单杠 | 双手握住固定横杆，身体在杠下悬垂。屈肘带动身体上拉，随后控制下降。 | 背阔肌为主，肘屈肌协同 | 导入与讲解 |
| [直杆绳索下压](https://www.acefitness.org/resources/everyone/exercise-library/185/triceps-pushdowns/) | 高位滑轮 | 双手握杆，上臂靠近躯干。从屈肘位向下伸肘，随后控制回位。 | 肱三头肌 | 导入与讲解 |
| [绳头下压](https://www.acefitness.org/resources/everyone/exercise-library/3/triceps-pressdown/) | 高位滑轮 | 双手分别握住绳头，上臂靠近躯干。向下伸肘，再屈肘回位。两绳头间距可变。 | 肱三头肌 | 导入与讲解 |
| [站姿绳索弯举](https://www.puregym.com/exercises/arms-and-shoulders/bicep-curl/cable-bicep-curls/) | 低位滑轮 | 面向滑轮，双手握把，上臂靠近躯干。屈肘将握把向肩部提起，再沿原路径下放。 | 肱二头肌为主，肱肌参与 | 仅资料 |

## 如何看分侧结果

- **先查是否看得清。** 左右按人物解剖侧标记，镜像录像可能交换左右。肩肘腕不足、关键点出画或深度突变时，相关侧可显示「未知」。仅一臂可测时，不能确认是单臂练习，更不能认定另一臂没有发力。
- **再看是否一起运动。** 两侧分别计算角度和完整往返，用同时可测的时间窗口比较幅度、往返峰值和时序。支持弯举、侧平举、单臂划船、肩推、杠铃划船、登山跑、卧推、高位下拉、坐姿绳索划船、绳索下压、引体向上、腿屈伸、腿弯举、腿举和仰卧举腿。仰卧举腿只显示分侧屈髋幅度。单腿抬起不能算成双腿往返。
- **区分测量和显示。** 「自动分侧」按观测筛选教学肌群。手动只看左侧或右侧不修改原始记录。稳定肌可能双侧参与。自动模式下，单臂划船若证据不足，仅突出已有模板选定、且本帧可测的一侧。主角度缺测时若仍有独立侧读数，界面会提示只按可测侧着色。两侧计次独立，不能直接相加或替代主计次。
- **拍摄建议。** 对比左右时尽量固定机位，让两侧相关关节同时入画，避免镜面、器械架和杠铃片遮挡。坐姿膝点投影检查要求接近侧拍。无法兼顾时，可以另拍一个角度单独复核，当前版本没有合并两路相机。

## 约束的作用与限制

1. 背杠深蹲用给定的杠位、72 cm 握距和双脚支撑重建手臂。查看[重定向说明](retarget.md)。腕点深度突变不会把模型手臂拉离杠铃。观测异常仍会标出，结果不能证明真人保持握杠。
2. 坐姿腿屈伸和坐姿腿弯举用同一侧髋到膝的二维投影方向检查持续偏移。小腿和脚仍可自由摆动。滚垫遮挡、视角不合适或画面尺度变化大时放弃判断。这项检查不追踪转轴，不强制修改骨架，无法区分所有镜头运动与真实位移。俯卧腿弯举不套用坐姿规则。
3. 其他练法只提供参考和已有模板的测角。绳头可分开，两只哑铃可以独立移动，不能统一按一根横杆锁死。缺少可靠器材位置时不反推接触或负重。

## 共享目录

GitHub Pages 仅部署 `gh-pages` 分支根目录的 `index.html` 和空的 `.nojekyll`。主分支的 [同一 HTML](equipment/index.html) 可下载后离线打开。运行 `node catalog/build-equipment.mjs` 生成，运行 `node test/shared-equipment.mjs` 验证。公开目录不包含上传接口、私有视频或姿态回放。

## 复现

```powershell
node test/equipment-catalog.mjs
node test/observation.mjs
node test/seat-pivot.mjs
node test/side-observation.mjs
node test/retarget/arm-guard.mjs
```

有本地素材时，给坐姿和分侧测试分别加 `--local`。运行 `node test/dense-viewer.mjs ../outputs/motion-studio-v6` 核对全部 61 段。角度幅度、时间及置信度门槛是工程试验参数，未经过独立教练盲标。只有带授权的本地输入能生成私有回放。
