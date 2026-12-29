# 健身、自重与拉伸的新增试测

[31 项模板与拍摄条件](movements.md) · [动作清单 CSV](movements.csv) · [逐段数据和署名](../test/real-video/fitness.json) · [首批 40 段对照](real-video-validation.md) · [协作复测 #14](https://github.com/mts-best/motion-studio/issues/14)

打开[本地目录](http://127.0.0.1:8787/catalog.html)，在「功能」选「拉伸与动态活动」。导入一段单人视频，先选动作，再查看关节角、动作阶段与三维教学分区。单片分析有 31 个模板，其中 25 个计次、6 个计时。原有 9 项支持双片对照。新加的 11 个模板只用于单片，动作类型由用户确认。

## 读数与使用边界

- **自重和器械**　开合跳要求双臂和双脚同时开合，无法确认是否离地。仰卧举腿要求伸膝和抬踝，另一条腿清晰时检查同步。双杠、绳索、腿举机及杠铃的接触与外力无法由这些角度确定。误选模板时，相同关节的运动仍可能触发计次。
- **静态拉伸**　股四头肌、仰卧抬腿、横跨胸前分别记录左侧、右侧、累计及当前连续时间。婴儿式按整体计时。同侧连续满足姿势条件才累加，左右同时满足时总时长只算一次。空帧、换侧、超出允许时距会中断该侧的连续保持。计时为零可能是关键部位被遮挡。可见角度覆盖率也可能只反映另一侧。
- **动态摆腿**　按同一条腿前摆后摆回身后计一次。方向角以大腿垂直下垂为 90°，前摆到水平为 180°，继续向上时可超过 180°。它是相对于垂直方向的读数，不能用作髋关节活动度。
- **教学着色**　拉伸时根据姿势和可见侧显示目标区域。未确认保持或摆动时不点亮。颜色不表示肌肉张力、真实肌力、肌电或动作质量。CSV 保留原片时间、阶段、可观测侧及适用的逐侧保持或摆腿计数。

## 18 段真人试跑

本轮共 3,579 个采样时刻，3,565 帧检出人体，3,509 帧可计算主角度。33 点 MediaPipe Full 以 15 Hz 离线提取，计次计时与网页共用 JavaScript。保留原先的 40 段开发集另行比较。新增 15 段正例中，**4/9 段计次与目测一致，1/6 段计时误差在 0.20 秒以内**。另有 1 段负例和 2 段不确定样例。静态片段以抽帧估计保持起止，包含只截取保持中段的片段。抽帧精度会影响 0.20 秒边界。参与者和来源重复，部分样例已用于调整程序，没有教练盲标，以上数字只描述开发样例。

| 动作 | 来源和原片区间（秒） | 目测 | 程序 | 结果与备注 |
| --- | --- | ---: | ---: | --- |
| 开合跳 | [Commons](https://commons.wikimedia.org/wiki/File:Jumping_Jacks-GcfADxQr0kI.webm) 5.92–11.34 | 6 次 | 6 次 | 相符 · 正面六次完整开合，按手脚同时打开再收回计。 |
| 扶物单腿前后摆动 | [DVIDS](https://www.dvidshub.net/video/551823/sagittal-leg-swing) 16.50–24.82 | 6 次 | 5 次 | 差异 · 侧面六个完整往返。只按同腿前摆后越过直立位置的后摆计，片尾残次不计。 |
| 站姿股四头肌拉伸 | [DVIDS](https://www.dvidshub.net/video/699175/quad-stretch) 1.00–10.60 | 9.60 秒 | 0.00 秒 | 差异 · 裁出左侧参与者。本人左腿保持，腕踝被遮挡。0 秒表示程序没有确认保持，不能据此判定未做。 |
| 站姿股四头肌拉伸 | [DVIDS](https://www.dvidshub.net/video/699175/quad-stretch) 13.80–21.20 | 7.40 秒 | 1.40 秒 | 差异 · 同一人的对侧。右手和右脚在图像中贴近，但三维深度不稳。 |
| 横跨胸前肩后侧拉伸 | [DVIDS](https://www.dvidshub.net/video/699176/shoulder-stretch) 11.40–19.50 | 8.10 秒 | 7.73 秒 | 差异 · 裁出左侧参与者。本人左臂在胸前横跨，观察同一侧保持时间。 |
| 横跨胸前肩后侧拉伸 | [DVIDS](https://www.dvidshub.net/video/699176/shoulder-stretch) 0.25–9.00 | 8.75 秒 | 7.87 秒 | 差异 · 同一人右臂横跨。片头文字覆盖下肢，关注上肢。 |
| 婴儿式保持 | [DVIDS](https://www.dvidshub.net/video/753717/child-pose) 7.70–13.90 | 4.40 秒 | 5.47 秒 | 差异 · 从跪姿过渡到前伸保持，目测约 9.50 秒进入保持，起点不确定。 |
| 仰卧单腿抬高保持 | [DVIDS](https://www.dvidshub.net/video/551153/trx-active-straight-leg-raises) 21.30–35.20 | 13.90 秒 | 13.87 秒 | 相符 · TRX 辅助的静态准备段。一腿由带子悬停，对侧脚跟贴地，后续动态段已排除。 |
| 仰卧举腿 | [DVIDS](https://www.dvidshub.net/video/692487/leg-lowers) 0.00–6.27 | 3 次 | 3 次 | 相符 · 双腿同时举起再放下共三次。高点脚部短时出画，非无遮挡示范。 |
| 仰卧举腿 | [DVIDS](https://www.dvidshub.net/video/551841/supine-straight-leg-raise) 23.40–34.30 | 0 次 | 0 次 | 负例 · 负例。单腿抬起四次，对侧腿屈膝，双腿举腿应为零。 |
| 双杠臂屈伸 | [wger 64](https://wger.de/media/exercise-video/194/d039ec90-474d-47a9-a3ad-bf0b00828c82.MP4) 0.00–12.65 | 4 次 | 4 次 | 相符 · 上杠后的四次下沉并撑回，片尾最后一次未撑回。 |
| 双杠臂屈伸 | [wger 239](https://wger.de/media/exercise-video/194/5a211a6c-18e4-4a71-ba99-a957f5eb53b0.mp4) 0.00–16.32 | — | 0 次 | 单列 · 中间出现落地后重新上杠，单列为换组样例。 |
| 腿举机 | [wger 220](https://wger.de/media/exercise-video/371/bbc36231-27d3-4038-97eb-29c8c28b4c42.mp4) 0.00–34.70 | 6 次 | 6 次 | 相符 · 按伸腿、屈膝、重新伸腿计，开头有准备动作。 |
| 腿举机 | [wger 222](https://wger.de/media/exercise-video/371/ead7ed04-41e9-46f2-86c4-72694229ba72.mp4) 0.00–17.63 | 5 次 | 3 次 | 差异 · 斜侧机位，五次明显的屈膝再蹬回。 |
| 杠铃臀推 | [wger 245](https://wger.de/media/exercise-video/294/77b99a16-da82-4236-8f1c-54d51e8b9d57.mp4) 0.00–30.20 | — | 9 次 | 单列 · 移动视角，杠铃片遮住髋部，准备阶段与首次抬髋不易分离。 |
| 杠铃臀推 | [wger 246](https://wger.de/media/exercise-video/294/c6cf78b8-25b8-4afe-854b-6d29af10fcc9.mp4) 0.00–26.13 | 6 次 | 7 次 | 差异 · 以低位为起止，开头和末尾的高位残段不计。 |
| 绳索下压 | [wger 136](https://wger.de/media/exercise-video/1900/f7a3e1ae-0cc7-4988-a82e-58e7a5a8e215.MP4) 0.00–8.63 | 4 次 | 1 次 | 差异 · 以屈肘开始，伸肘后回位。开头已经在下压，后方有其他人。 |
| 绳索下压 | [wger 137](https://wger.de/media/exercise-video/1900/007caf9d-6be0-4e9e-8b72-577a666d23e5.MP4) 0.00–7.00 | 3 次 | 4 次 | 差异 · 近景侧面，按屈肘至伸展再屈肘计，肩部有裁切。 |

## 哪些变化通过了对照

- 前摆超过水平时，旧版把方向角超过 180° 的帧剔除。保留这些帧后，摆腿从 0 次变为 5 次，目测为 6 次。
- 加入肩、肘与腕在肩线方向上的证据后，两段跨胸拉伸从 4.27、1.13 秒增至 7.73、7.87 秒。仍与目测有差异。股四头肌保持在斜侧面容易被手脚遮挡，一段未确认，另一段只计 1.40 秒。
- 同一条仰卧举腿规则在双腿正例计 3 次，单腿负例计 0 次。脚跟滑动、单侧遮挡、弯膝及只开手不分腿等反例另用合成轨迹测试。尚未验证跨人准确率。

## 复查与素材范围

运行 `node test/real-video/fitness.mjs` 检查公开清单。私人回放用 `node test/real-video/fitness.mjs <本地回放目录>` 核对全部轨迹、计时、侧别和文件。重建时按[批处理说明](../test/real-video/README.md)和[清单](../test/real-video/fitness.json)准备无音轨方像素片段，用 `id.mp4` 命名。原片先按可选的 `crop` 处理，再裁切 [offset, stop)，时间归零。按 `batch` 分目录运行 `batch.py` 与 `verify.mjs`。表格中的目测和程序结果分开保存，程序分析不读目测标签。

```sh
python test/real-video/pack.py --source build/fitness26 --manifest test/real-video/fitness.json --out ../outputs/motion-studio-v5
node test/real-video/fitness.mjs ../outputs/motion-studio-v5
```

wger 影片由 Goulart 提供，元数据标注 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.en)。开合跳由 Paul Sandburg Fitness 提供，[CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)。DVIDS 片段由 Capt. Matthew Holfinger、U.S. Marine Corps Training and Education Command 提供，[使用说明](https://www.dvidshub.net/about/copyright)。本地样例做了去音、转码或裁切，外部素材和个人轨迹未提交仓库。

The appearance of U.S. Department of Defense (DoD) visual information does not imply or constitute DoD endorsement.
