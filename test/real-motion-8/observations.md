# 真人片段预观察与来源

对应 [#8](https://github.com/mts-best/motion-studio/issues/8) 的单片复核，口径见 [20a5060 的动作表](https://github.com/mts-best/motion-studio/blob/20a5060/docs/movements.md)。下表先于本轮程序推理记录。助手看无骨架的原片，按 0.07–0.27 秒左右间隔复查转折，静态保持段另查中间画面。目测为近似值，尚待真人独立复核。入选区间为原文件秒，右端不含。只记录画面可见侧，镜像未知，不凭左右朝向推断解剖侧。动态均需先看到起始位并回到起始位。保持计时只记选段内的部分。

## 戴夫健身候选

优先核对了仓库[候选表](../../docs/video-sources.md)中的 18 条索引。与本任务直接关联的有[俯卧撑 BV1uv4y1A75Z](https://www.bilibili.com/video/BV1uv4y1A75Z/)、[登山跑变式 BV1CK411V7Me](https://www.bilibili.com/video/BV1CK411V7Me/)、[平板支撑 BV1Rt411W7Ld](https://www.bilibili.com/video/BV1Rt411W7Ld/)。这批转载的使用权限和连续示范段未核实，只保留链接，未用作推理样本。BV1VG411R7Jb 为腿弯举，不能替代伸膝。没有确认含连续后坐、前移屈肘、再后坐的泰森俯卧撑。该项缺样。

## 维护端补充的候选时间窗

[维护者在 #8 给出的定位线索](https://github.com/mts-best/motion-studio/issues/8#issuecomment-8175293808)仅作后续选片索引。下面的时间由维护者提供，未独立确认使用许可、原片内容或计数，未下载或纳入本轮读数。

| 动作 | 候选与后续核对点 |
|---|---|
| 坐姿腿屈伸 | [BV1NV411x79U，约 179–187 秒](https://www.bilibili.com/video/BV1NV411x79U/?t=179) 与 [202–209 秒](https://www.bilibili.com/video/BV1NV411x79U/?t=202)，按两个独立切镜检查双腿是否同步伸膝、回落 |
| 地面臀桥 | [BV1P7411c7wV，约 183–191 秒](https://www.bilibili.com/video/BV1P7411c7wV/?t=183)，只选双足着地，排除后续单腿变式 |
| 卷腹 | [BV1Dd4y1z7c1，约 276–290 秒](https://www.bilibili.com/video/BV1Dd4y1z7c1/?t=276)，保留平躺基线，排除动画及跨镜头半次 |
| 泰森俯卧撑 | [Wall rocking pushup](https://auth.calistree.com/datasheet/wall-rocking-pushup-e0zz)，检查后坐、前移屈肘、后坐是否在同一镜头可见 |
| 靠墙静蹲 | [BV1LK4y1a7yS，约 57 秒起](https://www.bilibili.com/video/BV1LK4y1a7yS/?t=57)，区分侧面与正面，不能合并计时 |

## 其他来源

| 组别 | 来源与署名 | 本地处理和限制 |
|---|---|---|
| P | [DVIDS 283728](https://www.dvidshub.net/video/283728/push-up-demonstration)，Andrea Perez | 720 × 406，避开正侧切镜及示意角度覆盖，只看完整侧面段 |
| M | [DVIDS 558587](https://www.dvidshub.net/video/558587/mountain-climbers)，Matthew Holfinger | 1024 × 576，M2 是 M1 的截头复测。692520 画面相同，不当新片 |
| G | [DVIDS 757660](https://www.dvidshub.net/video/757660/one-minute-glute-bridge-challenge)，Robert Price | 1024 × 576，只用后段双脚落地地面臀桥，排除前段交替伸腿。镜中倒影及字幕保留 |
| C | [DVIDS 639889](https://www.dvidshub.net/video/639889/abdominal-crunch)，Matthew Holfinger | 上下分屏同一动作。C1 取下半正侧面，C2 取上半斜侧面 |
| L | [Oliveira 等，2022，补充视频 1](https://doi.org/10.1177/23259671221088830)，[PMC9019374](https://pmc.ncbi.nlm.nih.gov/articles/PMC9019374/) | 1920 × 1080，使用原附件双侧组，不取 96 秒附近单侧组。[CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)，本地非商业复核 |
| F | [DVIDS 640237](https://www.dvidshub.net/video/640237/plank)，Matthew Holfinger、[DVIDS 825280](https://www.dvidshub.net/video/825280/forearm-plank)，Randall Moose | F1 取下半正侧面。F2 为独立 1280 × 720 示范，选中段，避开转场 |
| W | [DVIDS 757666](https://www.dvidshub.net/video/757666/one-minute-wall-sit-challenge)，Robert Price | 1024 × 576，W2 为同片休息段，保留原画面时钟和模糊边栏 |

本轮只在本机进行非商业复核。DVIDS 来源见[使用说明](https://www.dvidshub.net/about/copyright)。**G 与 W 来源页特别注明部分内容受版权限制，不可分发**。本仓库只提供链接、署名和匿名读数，不转发任何原片、裁片、截图、音轨或关键点。

The appearance of U.S. Department of War (DoW) visual information does not imply or constitute DoW endorsement.

仅 C1、C2、F1 对分屏作单人视角裁切。原片 1024 × 576，起点 (256,288) 或上半 (256,0)，宽 512、高 288。PyAV 19.1.0 按 30000/1001 fps 保留每帧时间，RGB24 转 libx264，CRF 16、veryfast、GOP 12、yuv420p。其余直接导入原文件，不修改时间轴或用画面叠印的计时器作原片时钟。

## 先验记录

| ID | 选段 [起,止) 秒 | 目测 | 观察依据、遮挡与截断 |
|---|---|---:|---|
| P1 | 48.10–51.60 | 1 次 | 头朝左，近侧肘可见。约 48.7 开始屈肘，49.4–50.0 低位，50.8 附近伸直。结束前不取下一次 |
| P2 | 59.90–65.96 | 2 次 | 同机位，约 61.6–62.1 和 64.5–65.1 为低位，62.7、65.7 附近伸直。远侧臂重叠，66 秒前结束 |
| M1 | 11.10–21.48 | 9 次 | 头朝右，近远腿可见，交替时双脚重叠。数单腿提膝后再次伸回。约 11.7 起先收一腿长停，约 17.8 伸回。再于 18.2、18.6、19.0、19.4、19.8、20.2、20.6、21.0 左右交替伸回。末次仍屈膝不计 |
| M2 | 17.33–21.48 | 8 次 | 同一次快段。首腿在截取前已收膝，首个伸回也剔除。换腿快，允许独立复核近远腿次序 |
| G1 | 33.60–41.60 | 3 次 | 头朝右，肩髋膝可见，双足着地。髋部约 35.2、37.7、40.1 处高位，每次均回落 |
| G2 | 41.60–49.15 | 3 次 | 同机位，约 42.6、45.0、47.5 高位，最后回落到约 48.7。排除下一次起动 |
| C1、C2 | 0.40–9.30 | 各 3 次 | 屈膝仰卧，先看平躺基线。约 3.5、5.0、6.7 达高位并回落。前臂遮胸，C1 头朝左，C2 斜拍，两路不作独立参与者 |
| L1 | 46.30–50.70 | 1 次 | 面朝左，双腿受同一器械约束，滚垫遮踝，远膝部分重合。约 47.0 起伸膝，47.8–48.1 顶端，50.0 回到低位。避开 46 秒切镜和下次起动 |
| F1 | 0.80–11.00 | 约 8.1 秒 | 头朝右、近侧前臂和足尖支撑。约 1.85–9.95 秒身体近直，前后膝髋触地或正在起落 |
| F2 | 11.00–21.00 | 10 秒 | 头朝左，侧面可见肩髋踝，选段全程保持，起止均被裁切 |
| W1 | 8.00–18.00 | 10 秒 | 面朝左，背靠墙、髋膝屈曲，全段保持，远侧肢体重叠，起止均被裁切 |
| W2 | 34.50–38.20 | 0 秒 | 同机位，离开静蹲姿态，直立或调整脚位。作为负例 |
| T0 | 59.90–65.96 | 0 次 | 补充负例，重复 P2 的普通俯卧撑片段但选泰森模板，全程没有屈髋后坐。不能替代正例 |

排除的其他候选包括 [DVIDS 590723](https://www.dvidshub.net/video/590723/follow-me-fitness-normal-base-push-up) 的中途切镜、[506426](https://www.dvidshub.net/video/506426/properly-execute-marine-corps-crunches) 的同伴固定与多人画面，以及 [MM-Fit](https://zenodo.org/records/7607736) w19 第 178–205 秒的跪姿俯卧撑。
