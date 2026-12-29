# Motion Studio 探索分支 · 算法与数据开发树

[探索结果与边界](../lab/explore/README.md) · [计次与纠错复核](recorded-review.md) · [论文与新方法探索分支](https://github.com/mts-best/motion-studio/tree/explore/lab/explore) · [三项上游实测与取舍](upstream-results.md) · [版本工具与协作命令](../lab/README.md) · [61 段对照](dense-results.md) · [开合跳协作复核](jack-audit.md)

默认数据集 **real61-v1**，默认算法 **mp33-v1**。

![Motion Studio 技术演进图](tech-tree.svg)

图中连线表示能力的延伸。点击下表可查看实现、实测或待修问题。

| 路线 | 起点 | 扩展 | 分支一 | 分支二 |
| --- | --- | --- | --- | --- |
| 人体重建 | [骨架重定向](../docs/retarget.md) | [骨长标定](../calibration/README.md) | [男女肌骨模型](../docs/physiques.md) | [支撑与接触](https://github.com/mts-best/motion-studio/issues/3) |
| 肌肉分析 | [OpenSim 逆解](../biomechanics/README.md) | [深蹲肌电预测](../activity/README.md) | [曲线同步](../docs/verification.md) | [弯举肌电](https://github.com/mts-best/motion-studio/issues/7) |
| 动作解析 | [20 个动作模板](../docs/paired-video.md) | [31 个动作模板](../docs/movements.md) | [Repchek](../lab/repchek/README.md) | [MotionCoach](../lab/motioncoach/README.md) |
| 真人复测 | [43 段实拍](../docs/real-video-validation.md) | [61 段实拍](../docs/dense-results.md) | [RTMW 133 点](../docs/dense-results.md) | [Sports2D](../lab/sports2d/README.md) |

**本轮实验**　[录像计次](../lab/counting/README.md) · 相符 20/45 → 31/45　/　[动作纠错](../lab/form/README.md) · 可测 3/7 段 · 暂无教练盲标　/　[Pose2Sim](../lab/multiview/README.md) · 虚拟双机位 · 10,621 个点

**探索分支**　[周期自相似](../lab/explore/dense/README.md) · 33 点 33/45 · 133 点辅助 36/45　/　[分阶段反馈](../lab/explore/feedback/README.md) · 延时干预新增提示 27/32　/　[拉伸专项](../lab/explore/stretch/README.md) · 静态 2/6 · 动态摆腿 1/1

## 动作复核与虚拟机位

- **同片动作复核**　实拍可测 3/7 段，拒判 4 段 · 目测转折匹配 17/32（±0.5 秒） · 受控扰动检出 16/17，无实拍正误标签　[form-seven](../lab/form/results.csv) · [`539069b096`](https://github.com/mts-best/motion-studio/commit/539069b0960a7f963c739942f363e1a29138e0bd)
- **Pose2Sim 虚拟机位**　单机位拒算 10621 点 · 5° → 60° 点误差中位数 87.78 → 11.86 毫米 · 错开一帧 18.27 毫米，仅验证模拟几何　[virtual-seven](../lab/multiview/summary.csv) · [`539069b096`](https://github.com/mts-best/motion-studio/commit/539069b0960a7f963c739942f363e1a29138e0bd)
- **探索 · 分阶段复核**　延时干预新增提示 27/32 · 投影干预新增提示 30/34 · 只评估受控扰动，非真人错误识别率　[phase-check](../lab/explore/feedback/results.csv) · [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6)

## 定位与对齐误差

基线在左，候选在右，误差越小越好。只比较双方共同覆盖的观测。同轨变速按有共同帧的片段等权，每段先取共同帧平均绝对误差，详见[按帧统计](../lab/retime/README.md)。

| 评测 | 数据版本 | 基线与候选覆盖 | 共同样本 | 均值 | 中位数 | P90 | 运行 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 动作转折对齐 · motioncoach-v1 | real61-v1 | 基线覆盖 10/30<br>候选覆盖 16/30 | 共同 10 事件 | 均值 1.782 → 2.302 秒 | 中位数 0.642 → 1.750 秒 | P90 4.456 → 4.346 秒 | [coach-events](../lab/results/coach-turns.csv) · [`80d74b081b`](https://github.com/mts-best/motion-studio/commit/80d74b081b0a13797ee923cb145bfc58fd61ea39) |
| 同轨变速 · 逐片 MAE · motioncoach-v1 | real61-v1 | 有共同帧 14/18<br>逐片等权 | 共同 14 段 | 均值 12.049 → 8.498 毫秒 | 中位数 3.659 → 7.916 毫秒 | P90 30.503 → 12.848 毫秒 | [coach-speed](../lab/results/coach-speed.csv) · [`80d74b081b`](https://github.com/mts-best/motion-studio/commit/80d74b081b0a13797ee923cb145bfc58fd61ea39) |
| 主体轨迹定位 · sports2d-v1 | real61-v1 | 基线覆盖 65/66<br>候选覆盖 50/66 | 共同 49 点 | 均值 0.784 → 0.794 % 画面对角线 | 中位数 0.571 → 0.515 % 画面对角线 | P90 1.319 → 1.292 % 画面对角线 | [sport-tracked](../lab/results/sports-native-errors.csv) · [`a81a948b3b`](https://github.com/mts-best/motion-studio/commit/a81a948b3b0172f799371beb10071744681dc076) |
| 逐帧候选定位 · sports2d-v1 | real61-v1 | 基线覆盖 65/66<br>候选覆盖 66/66 | 共同 65 点 | 均值 0.795 → 2.910 % 画面对角线 | 中位数 0.627 → 0.547 % 画面对角线 | P90 1.283 → 3.380 % 画面对角线 | [sport-candidates](../lab/results/sports-errors.csv) · [`a81a948b3b`](https://github.com/mts-best/motion-studio/commit/a81a948b3b0172f799371beb10071744681dc076) |

## 数据集版本

- **real43-v1** · 历史 · 43 段 · 7142 帧 · 计次 36 · 计时 4 · 负例 0 · 复核 3 · [`d56a696073`](https://github.com/mts-best/motion-studio/commit/d56a6960732e14743f3d619a828a5de7899c28d6)
  - **real61-v1** · 默认 · 61 段 · 10721 帧 · 计次 45 · 计时 10 · 负例 1 · 复核 5 · [`a1dee433b8`](https://github.com/mts-best/motion-studio/commit/a1dee433b8f00039538013f3461285d4ce12832e) · 派生自 real43-v1
    - **rep24-v1** · 子集 · 24 段 · 4241 帧 · 计次 20 · 计时 4 · 负例 0 · 复核 0 · [`80d74b081b`](https://github.com/mts-best/motion-studio/commit/80d74b081b0a13797ee923cb145bfc58fd61ea39) · 派生自 real61-v1
    - **form7-v1** · 子集 · 7 段 · 1317 帧 · 计次 6 · 计时 0 · 负例 0 · 复核 1 · [`539069b096`](https://github.com/mts-best/motion-studio/commit/539069b0960a7f963c739942f363e1a29138e0bd) · 派生自 real61-v1
    - **reps45-v1** · 子集 · 45 段 · 8377 帧 · 计次 45 · 计时 0 · 负例 0 · 复核 0 · [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6) · 派生自 real61-v1
    - **stretch8-v1** · 子集 · 8 段 · 1101 帧 · 计次 1 · 计时 6 · 负例 1 · 复核 0 · [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6) · 派生自 real61-v1
- **jack-audit-v1** · 复核 · 3 段 · 310 帧 · 计次 1 · 计时 0 · 负例 2 · 复核 0 · [`dd690122ea`](https://github.com/mts-best/motion-studio/commit/dd690122ea93cddca3d6f8b87d99ef6a57190cde)

## 算法版本

- **mp33-v0** · 历史 · 33 点 · 首批 20 个模板 · [`d56a696073`](https://github.com/mts-best/motion-studio/commit/d56a6960732e14743f3d619a828a5de7899c28d6)
  - **mp33-v1** · 默认 · 33 点 · 扩充至 31 个模板 · [`a1dee433b8`](https://github.com/mts-best/motion-studio/commit/a1dee433b8f00039538013f3461285d4ce12832e) · 派生自 mp33-v0
    - **rtmw-v1** · 实验 · 133 点辅助 · 12 个共同关节纠偏 · [`cefeb06c07`](https://github.com/mts-best/motion-studio/commit/cefeb06c071ddfb6c87057de68e5c013b31d5c32) · 派生自 mp33-v1
    - **repchek-v1** · 实验 · Repchek · 完整起算与计数器直连 · [`80d74b081b`](https://github.com/mts-best/motion-studio/commit/80d74b081b0a13797ee923cb145bfc58fd61ea39) · 派生自 mp33-v1
    - **motioncoach-v1** · 实验 · MotionCoach · 双阶段时间对齐 · [`80d74b081b`](https://github.com/mts-best/motion-studio/commit/80d74b081b0a13797ee923cb145bfc58fd61ea39) · 派生自 mp33-v1
    - **sports2d-v1** · 实验 · Sports2D · 主体轨迹与逐帧候选 · [`a81a948b3b`](https://github.com/mts-best/motion-studio/commit/a81a948b3b0172f799371beb10071744681dc076) · 派生自 mp33-v1
    - **recorded-v1** · 实验 · 录像计次 · 同侧校准与完整回位 · [`da967ea8d8`](https://github.com/mts-best/motion-studio/commit/da967ea8d83ab82fc09d0949a3d6a45bc40662c1) · 派生自 mp33-v1
      - **period-v1** · 实验 · 周期自相似 · 局部示例支持 · [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6) · 派生自 recorded-v1
        - **period-dense-v1** · 实验 · 周期法与 133 点辅助 · [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6) · 派生自 period-v1
      - **adapt-dense-v1** · 实验 · 自适应与 133 点辅助 · [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6) · 派生自 recorded-v1
    - **form-v1** · 实验 · 同片动作复核 · 阶段与角度偏差 · [`539069b096`](https://github.com/mts-best/motion-studio/commit/539069b0960a7f963c739942f363e1a29138e0bd) · 派生自 mp33-v1
      - **phase-v1** · 实验 · 同侧进入与回位时长、投影差 · [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6) · 派生自 form-v1
    - **virtual-v1** · 实验 · Pose2Sim · 虚拟机位几何验证 · [`da967ea8d8`](https://github.com/mts-best/motion-studio/commit/da967ea8d83ab82fc09d0949a3d6a45bc40662c1) · 派生自 mp33-v1
    - **stretch-v1** · 实验 · 拉伸同侧证据与动态摆腿 · [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6) · 派生自 mp33-v1

## 同一数据集上的算法对比

每格先列相符段数 / 样本数，再列与同一数据集默认算法相比的相符段数变化。缺少唯一基准或分母不同时不算差值。复核片段不评分。
开合跳复核组 J10 与 J11 有重叠，单独列出。MAE 是平均绝对误差。计次按次，计时按秒。各自的 MAE 只计有效输出，拒判在相符率中计为未通过。输出覆盖不同时，请查看共同样本误差。负例单列。横线表示没有可报告的值。

### real43-v1 · 43 段 · 7142 帧

| 算法 · 运行 | 计次 | 计时 | 负例 | 复核 | 提交 |
| --- | --- | --- | --- | ---: | --- |
| mp33-v0 · r43-mp33 | 16 / 36 · —<br>MAE 1.667 次 | 3 / 4 · —<br>MAE 0.875 秒 | — · —<br>MAE — | 3 | [`d56a696073`](https://github.com/mts-best/motion-studio/commit/d56a6960732e14743f3d619a828a5de7899c28d6) |

### real61-v1 · 61 段 · 10721 帧

| 算法 · 运行 | 计次 | 计时 | 负例 | 复核 | 提交 |
| --- | --- | --- | --- | ---: | --- |
| mp33-v1 · r61-mp33 | 20 / 45 · 基准<br>MAE 1.511 次 | 4 / 10 · 基准<br>MAE 2.145 秒 | 1 / 1 · 基准<br>MAE 0.000 次 | 5 | [`cefeb06c07`](https://github.com/mts-best/motion-studio/commit/cefeb06c071ddfb6c87057de68e5c013b31d5c32) |
| rtmw-v1 · r61-rtmw | 20 / 45 · 0 段<br>MAE 1.511 次 | 4 / 10 · 0 段<br>MAE 1.812 秒 | 1 / 1 · 0 段<br>MAE 0.000 次 | 5 | [`cefeb06c07`](https://github.com/mts-best/motion-studio/commit/cefeb06c071ddfb6c87057de68e5c013b31d5c32) |
| Sports2D · 主体轨迹辅助 · r61-sports | 20 / 45 · 0 段<br>MAE 1.489 次 | 4 / 10 · 0 段<br>MAE 1.898 秒 | 1 / 1 · 0 段<br>MAE 0.000 次 | 5 | [`a81a948b3b`](https://github.com/mts-best/motion-studio/commit/a81a948b3b0172f799371beb10071744681dc076) |
| Sports2D · 前置候选辅助 · r61-sports-probe | 21 / 45 · +1 段<br>MAE 1.444 次 | 4 / 10 · 0 段<br>MAE 1.898 秒 | 1 / 1 · 0 段<br>MAE 0.000 次 | 5 | [`a81a948b3b`](https://github.com/mts-best/motion-studio/commit/a81a948b3b0172f799371beb10071744681dc076) |
| 录像计次 · 自适应 · r61-recorded | 31 / 45 · +11 段<br>MAE 0.600 次 | 4 / 10 · 0 段<br>MAE 2.145 秒 | 1 / 1 · 0 段<br>MAE 0.000 次 | 5 | [`da967ea8d8`](https://github.com/mts-best/motion-studio/commit/da967ea8d83ab82fc09d0949a3d6a45bc40662c1) |

### jack-audit-v1 · 3 段 · 310 帧

| 算法 · 运行 | 计次 | 计时 | 负例 | 复核 | 提交 |
| --- | --- | --- | --- | ---: | --- |
| mp33-v1 · jack-mp33 | 1 / 1 · 基准<br>MAE 0.000 次 | — · —<br>MAE — | 1 / 2 · 基准<br>MAE 2.000 次 | 0 | [`dd690122ea`](https://github.com/mts-best/motion-studio/commit/dd690122ea93cddca3d6f8b87d99ef6a57190cde) |
| rtmw-v1 · jack-rtmw | 1 / 1 · 0 段<br>MAE 0.000 次 | — · —<br>MAE — | 1 / 2 · 0 段<br>MAE 2.000 次 | 0 | [`dd690122ea`](https://github.com/mts-best/motion-studio/commit/dd690122ea93cddca3d6f8b87d99ef6a57190cde) |

### rep24-v1 · 24 段 · 4241 帧

| 算法 · 运行 | 计次 | 计时 | 负例 | 复核 | 提交 |
| --- | --- | --- | --- | ---: | --- |
| 现行 33 点 · r24-mp33 | 11 / 20 · 基准<br>MAE 1.600 次 | 3 / 4 · 基准<br>MAE 0.875 秒 | — · —<br>MAE — | 0 | [`80d74b081b`](https://github.com/mts-best/motion-studio/commit/80d74b081b0a13797ee923cb145bfc58fd61ea39) |
| Repchek · 完整起算 · r24-full | 6 / 20（拒判 6） · -5 段<br>MAE 1.571 次 | 0 / 4（拒判 2） · -3 段<br>MAE 1.550 秒 | — · —<br>MAE — | 0 | [`80d74b081b`](https://github.com/mts-best/motion-studio/commit/80d74b081b0a13797ee923cb145bfc58fd61ea39) |
| Repchek · 计数器直连 · r24-direct | 13 / 20 · +2 段<br>MAE 0.600 次 | 0 / 4 · -3 段<br>MAE 1.625 秒 | — · —<br>MAE — | 0 | [`80d74b081b`](https://github.com/mts-best/motion-studio/commit/80d74b081b0a13797ee923cb145bfc58fd61ea39) |

### reps45-v1 · 45 段 · 8377 帧

| 算法 · 运行 | 计次 | 计时 | 负例 | 复核 | 提交 |
| --- | --- | --- | --- | ---: | --- |
| 原算法 · 33 点 · r45-mp33 | 20 / 45 · 基准<br>MAE 1.511 次 | — · —<br>MAE — | — · —<br>MAE — | 0 | [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6) |
| 自适应 · 33 点 · r45-adapt | 31 / 45 · +11 段<br>MAE 0.600 次 | — · —<br>MAE — | — · —<br>MAE — | 0 | [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6) |
| 周期法 · 33 点 · r45-period | 33 / 45 · +13 段<br>MAE 0.378 次 | — · —<br>MAE — | — · —<br>MAE — | 0 | [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6) |
| 自适应 · 133 点辅助 · r45-adapt-dense | 31 / 45 · +11 段<br>MAE 0.578 次 | — · —<br>MAE — | — · —<br>MAE — | 0 | [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6) |
| 周期法 · 133 点辅助 · r45-period-dense | 36 / 45 · +16 段<br>MAE 0.289 次 | — · —<br>MAE — | — · —<br>MAE — | 0 | [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6) |

### stretch8-v1 · 8 段 · 1101 帧

| 算法 · 运行 | 计次 | 计时 | 负例 | 复核 | 提交 |
| --- | --- | --- | --- | ---: | --- |
| 原算法 · 拉伸组 · r8-mp33 | 0 / 1 · 基准<br>MAE 1.000 次 | 1 / 6 · 基准<br>MAE 2.992 秒 | 1 / 1 · 基准<br>MAE 0.000 次 | 0 | [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6) |
| 同侧拉伸 · 专项 · r8-stretch | 1 / 1 · +1 段<br>MAE 0.000 次 | 2 / 6（拒判 1） · +1 段<br>MAE 0.857 秒 | 1 / 1 · 0 段<br>MAE 0.000 次 | 0 | [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6) |

统计来自已登记的开发样本。相符段数仅反映本组样本与参照记录的一致性。

<details>
<summary>完整提交号与 SHA-256 摘要</summary>

- 数据集 **real43-v1** · [`d56a696073`](https://github.com/mts-best/motion-studio/commit/d56a6960732e14743f3d619a828a5de7899c28d6)<br>Git d56a6960732e14743f3d619a828a5de7899c28d6<br>SHA-256 b67acde2403958afcdfd5e8c43f99e34e9ac10203b9868981084eca66d0bc345
- 数据集 **real61-v1** · [`a1dee433b8`](https://github.com/mts-best/motion-studio/commit/a1dee433b8f00039538013f3461285d4ce12832e)<br>Git a1dee433b8f00039538013f3461285d4ce12832e<br>SHA-256 af501039e0eab3acd66b3efdfdbd01b4a63f76563ca3198db2aa51b367c9d90a
- 数据集 **jack-audit-v1** · [`dd690122ea`](https://github.com/mts-best/motion-studio/commit/dd690122ea93cddca3d6f8b87d99ef6a57190cde)<br>Git dd690122ea93cddca3d6f8b87d99ef6a57190cde<br>SHA-256 add598ac521c0b5207d22729a66589ab84a1abad70877ffacf142f76beb63fe0
- 数据集 **rep24-v1** · [`80d74b081b`](https://github.com/mts-best/motion-studio/commit/80d74b081b0a13797ee923cb145bfc58fd61ea39)<br>Git 80d74b081b0a13797ee923cb145bfc58fd61ea39<br>SHA-256 1c4b2c56c9cf212f91b90acf0feb50ac5bff22182c73a852934bdf24663f94c0
- 数据集 **form7-v1** · [`539069b096`](https://github.com/mts-best/motion-studio/commit/539069b0960a7f963c739942f363e1a29138e0bd)<br>Git 539069b0960a7f963c739942f363e1a29138e0bd<br>SHA-256 d7eeda6726e1177c4ad8bbc8e5f68a8b469e44da424167265d0770d2c4caae36
- 数据集 **reps45-v1** · [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6)<br>Git 549ecaa54302e7af59d272269ea250e2402c3ef6<br>SHA-256 ddcfddd548dd89fe0b86d80f533ca075faf42d417b18ec3c478e4bf55e4c66d8
- 数据集 **stretch8-v1** · [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6)<br>Git 549ecaa54302e7af59d272269ea250e2402c3ef6<br>SHA-256 9f5d6912cd5011fd33623b8b35f57224f3617f763728501204b202b3d09f4fc9
- 算法 **mp33-v0** · [`d56a696073`](https://github.com/mts-best/motion-studio/commit/d56a6960732e14743f3d619a828a5de7899c28d6)<br>Git d56a6960732e14743f3d619a828a5de7899c28d6<br>SHA-256 ab7b49ae0e709e7dd1e3f84b9d3a569e9759485bdbbaa713839d20b0a85b549b
- 算法 **mp33-v1** · [`a1dee433b8`](https://github.com/mts-best/motion-studio/commit/a1dee433b8f00039538013f3461285d4ce12832e)<br>Git a1dee433b8f00039538013f3461285d4ce12832e<br>SHA-256 ca02f035d14e33a4a45fd9cf0ea1b1e5d6af2d49e95edafd0fe0b4e59fe7a687
- 算法 **rtmw-v1** · [`cefeb06c07`](https://github.com/mts-best/motion-studio/commit/cefeb06c071ddfb6c87057de68e5c013b31d5c32)<br>Git cefeb06c071ddfb6c87057de68e5c013b31d5c32<br>SHA-256 c132234ab202d5bf0432f1d76552867888f879a835f9fbd2ba70b70e44c575b6
- 算法 **repchek-v1** · [`80d74b081b`](https://github.com/mts-best/motion-studio/commit/80d74b081b0a13797ee923cb145bfc58fd61ea39)<br>Git 80d74b081b0a13797ee923cb145bfc58fd61ea39<br>SHA-256 de2fc45c06e480bf83c517574c07bb47dc3c979b9e549b8457c3c954b0112e81
- 算法 **motioncoach-v1** · [`80d74b081b`](https://github.com/mts-best/motion-studio/commit/80d74b081b0a13797ee923cb145bfc58fd61ea39)<br>Git 80d74b081b0a13797ee923cb145bfc58fd61ea39<br>SHA-256 42c40cce61de98b19526141ea720a8219ee61c553ec2bd2103b846777a83a49e
- 算法 **sports2d-v1** · [`a81a948b3b`](https://github.com/mts-best/motion-studio/commit/a81a948b3b0172f799371beb10071744681dc076)<br>Git a81a948b3b0172f799371beb10071744681dc076<br>SHA-256 e2c7c1f2370bdc2f4cfc439cd8d4da3ddf2df75067928d3d9cf5a2ae4546e889
- 算法 **recorded-v1** · [`da967ea8d8`](https://github.com/mts-best/motion-studio/commit/da967ea8d83ab82fc09d0949a3d6a45bc40662c1)<br>Git da967ea8d83ab82fc09d0949a3d6a45bc40662c1<br>SHA-256 bbc772b4e6136b18aa697eddf5fcd365755c52bac7ef59442348d779cd073f41
- 算法 **form-v1** · [`539069b096`](https://github.com/mts-best/motion-studio/commit/539069b0960a7f963c739942f363e1a29138e0bd)<br>Git 539069b0960a7f963c739942f363e1a29138e0bd<br>SHA-256 608febd66ba5aea691b3303baf90184a0b8bac7807bd4fa82c5244fd31184940
- 算法 **virtual-v1** · [`da967ea8d8`](https://github.com/mts-best/motion-studio/commit/da967ea8d83ab82fc09d0949a3d6a45bc40662c1)<br>Git da967ea8d83ab82fc09d0949a3d6a45bc40662c1<br>SHA-256 9deb5924310b891f428ebfb434cd58e09b5bb28609455286b5364762c6a33801
- 算法 **period-v1** · [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6)<br>Git 549ecaa54302e7af59d272269ea250e2402c3ef6<br>SHA-256 3f3285df06097911672427912911fc6bec9a0b153824c36f6231d8e51a567edd
- 算法 **adapt-dense-v1** · [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6)<br>Git 549ecaa54302e7af59d272269ea250e2402c3ef6<br>SHA-256 98ed2aca6d2f545d9c87fcd293c796d74e953b3bd8836df0678445b0ef13a449
- 算法 **period-dense-v1** · [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6)<br>Git 549ecaa54302e7af59d272269ea250e2402c3ef6<br>SHA-256 8a8e48b8112c048eae3cf1b0d6d0a701aa71da1d654bdb626680e79f9b98a73e
- 算法 **phase-v1** · [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6)<br>Git 549ecaa54302e7af59d272269ea250e2402c3ef6<br>SHA-256 ff7a458273dedbfd789f7cc60b46ca1cdea9582188603810bc6a764375847163
- 算法 **stretch-v1** · [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6)<br>Git 549ecaa54302e7af59d272269ea250e2402c3ef6<br>SHA-256 35f99f3e8ebd6306b1915681cda63719e5153c736156a1f1e0e50b3e4a72b48c
- 运行 **r43-mp33** · [`d56a696073`](https://github.com/mts-best/motion-studio/commit/d56a6960732e14743f3d619a828a5de7899c28d6)<br>Git d56a6960732e14743f3d619a828a5de7899c28d6<br>SHA-256 6087ef588825d108b711ea0c612b2ccd36d7fc3e463e363496f8b185028cf855
- 运行 **r61-mp33** · [`cefeb06c07`](https://github.com/mts-best/motion-studio/commit/cefeb06c071ddfb6c87057de68e5c013b31d5c32)<br>Git cefeb06c071ddfb6c87057de68e5c013b31d5c32<br>SHA-256 889ef816c1afe5cecd7c8d27d3f566c315b11f03fb3f7e3f87b518bae446428c
- 运行 **r61-rtmw** · [`cefeb06c07`](https://github.com/mts-best/motion-studio/commit/cefeb06c071ddfb6c87057de68e5c013b31d5c32)<br>Git cefeb06c071ddfb6c87057de68e5c013b31d5c32<br>SHA-256 80c367794ee86c94756167a270ca04adc99ba4fa62013b915e249822020501d3
- 运行 **jack-mp33** · [`dd690122ea`](https://github.com/mts-best/motion-studio/commit/dd690122ea93cddca3d6f8b87d99ef6a57190cde)<br>Git dd690122ea93cddca3d6f8b87d99ef6a57190cde<br>SHA-256 2e90bb1df5480b7dfafbd57fc53f26783581bd9536937cef19f5626da97fa981
- 运行 **jack-rtmw** · [`dd690122ea`](https://github.com/mts-best/motion-studio/commit/dd690122ea93cddca3d6f8b87d99ef6a57190cde)<br>Git dd690122ea93cddca3d6f8b87d99ef6a57190cde<br>SHA-256 51cb01dfd9021281ef0f82e171f9c4e9e9fc1e27aa97545017db58bad5bce881
- 运行 **r24-mp33** · [`80d74b081b`](https://github.com/mts-best/motion-studio/commit/80d74b081b0a13797ee923cb145bfc58fd61ea39)<br>Git 80d74b081b0a13797ee923cb145bfc58fd61ea39<br>SHA-256 b0b717680cc79107c4e6f310ee7b692d9ed07939c43fdf09701691d7758d581f
- 运行 **r24-full** · [`80d74b081b`](https://github.com/mts-best/motion-studio/commit/80d74b081b0a13797ee923cb145bfc58fd61ea39)<br>Git 80d74b081b0a13797ee923cb145bfc58fd61ea39<br>SHA-256 51163afd1070d2770c35e6b46eeb78598a4429d80b767a678356d2b57af94fd5
- 运行 **r24-direct** · [`80d74b081b`](https://github.com/mts-best/motion-studio/commit/80d74b081b0a13797ee923cb145bfc58fd61ea39)<br>Git 80d74b081b0a13797ee923cb145bfc58fd61ea39<br>SHA-256 620f537cf2901aafc494428b2551c436bdf3918642cb42ef9bb5a000e3cccfeb
- 运行 **coach-events** · [`80d74b081b`](https://github.com/mts-best/motion-studio/commit/80d74b081b0a13797ee923cb145bfc58fd61ea39)<br>Git 80d74b081b0a13797ee923cb145bfc58fd61ea39<br>SHA-256 5eb9e742434ab7ff72dc3849f1fbb6657f7a208bb971feacff1303e407d853a6
- 运行 **coach-speed** · [`80d74b081b`](https://github.com/mts-best/motion-studio/commit/80d74b081b0a13797ee923cb145bfc58fd61ea39)<br>Git 80d74b081b0a13797ee923cb145bfc58fd61ea39<br>SHA-256 5a6adbb2bd41edb23cd317be0a6a1eaa3d6718698f823f9269a27bf79fda37e8
- 运行 **sport-tracked** · [`a81a948b3b`](https://github.com/mts-best/motion-studio/commit/a81a948b3b0172f799371beb10071744681dc076)<br>Git a81a948b3b0172f799371beb10071744681dc076<br>SHA-256 8151038ad9a63982159a0045f88401ce532678cd49a2c07e79b0b69454af921a
- 运行 **sport-candidates** · [`a81a948b3b`](https://github.com/mts-best/motion-studio/commit/a81a948b3b0172f799371beb10071744681dc076)<br>Git a81a948b3b0172f799371beb10071744681dc076<br>SHA-256 26bf1bf07cde34b54dec5c38f73b1fc2520d9e524a1c0e31853370fe5ae86061
- 运行 **r61-sports** · [`a81a948b3b`](https://github.com/mts-best/motion-studio/commit/a81a948b3b0172f799371beb10071744681dc076)<br>Git a81a948b3b0172f799371beb10071744681dc076<br>SHA-256 161d5bf38d3b3ab048c3a9a181d2de1ea16811de73b45de047352102197cb9fd
- 运行 **r61-sports-probe** · [`a81a948b3b`](https://github.com/mts-best/motion-studio/commit/a81a948b3b0172f799371beb10071744681dc076)<br>Git a81a948b3b0172f799371beb10071744681dc076<br>SHA-256 2bf106b145bb1c722770d5b6f3530d5e7c73272be03c5d8d90c5d9fb48da84da
- 运行 **r61-recorded** · [`da967ea8d8`](https://github.com/mts-best/motion-studio/commit/da967ea8d83ab82fc09d0949a3d6a45bc40662c1)<br>Git da967ea8d83ab82fc09d0949a3d6a45bc40662c1<br>SHA-256 1fb4bdc01da35c4dc434f8a076a28e49d3d221366df033ff1cd010c8309ff0e5
- 运行 **form-seven** · [`539069b096`](https://github.com/mts-best/motion-studio/commit/539069b0960a7f963c739942f363e1a29138e0bd)<br>Git 539069b0960a7f963c739942f363e1a29138e0bd<br>SHA-256 1e2582ba36427891a76d7ae657d73f6474d706a193ef175ab2a8e6494a7fd230
- 运行 **virtual-seven** · [`539069b096`](https://github.com/mts-best/motion-studio/commit/539069b0960a7f963c739942f363e1a29138e0bd)<br>Git 539069b0960a7f963c739942f363e1a29138e0bd<br>SHA-256 f3df9cb74841ce206b485287f126c05379e921781c7f7135d2cb165013036066
- 运行 **r45-mp33** · [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6)<br>Git 549ecaa54302e7af59d272269ea250e2402c3ef6<br>SHA-256 da10c5db32c3e8c00afa2eff0c7bb234269c11ca3cdcb8634cffa65c4e772060
- 运行 **r45-adapt** · [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6)<br>Git 549ecaa54302e7af59d272269ea250e2402c3ef6<br>SHA-256 756b8a83fda5b22dfb712cbf49402ce2c5a43375a23aed6b424808081b6505fd
- 运行 **r45-period** · [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6)<br>Git 549ecaa54302e7af59d272269ea250e2402c3ef6<br>SHA-256 01eb62e6100011b4e95ee2a6afa31e6c8d18378fc3839fa21e24acea1d3604f0
- 运行 **r45-adapt-dense** · [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6)<br>Git 549ecaa54302e7af59d272269ea250e2402c3ef6<br>SHA-256 6c069514a5818377dfbbf5a6e6d6f211195ac08cd69a58585a33ffd7d3c9a9bb
- 运行 **r45-period-dense** · [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6)<br>Git 549ecaa54302e7af59d272269ea250e2402c3ef6<br>SHA-256 5b8db7ff0bfe4fa8371b93cc6f11ec99a6509aa6b10d329c95da7c4807ef8363
- 运行 **r8-mp33** · [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6)<br>Git 549ecaa54302e7af59d272269ea250e2402c3ef6<br>SHA-256 27a53c894b633ea42eafdc2d7b969d7b4ab9a72e132e8515e9a2d0cf63b1d093
- 运行 **r8-stretch** · [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6)<br>Git 549ecaa54302e7af59d272269ea250e2402c3ef6<br>SHA-256 b68f37e7c29391bcda4429f4faf7b9b6510424c5e343ba17746086a24afeaffd
- 运行 **phase-check** · [`549ecaa543`](https://github.com/mts-best/motion-studio/commit/549ecaa54302e7af59d272269ea250e2402c3ef6)<br>Git 549ecaa54302e7af59d272269ea250e2402c3ef6<br>SHA-256 9ae766352e515a7d86350fe5fdaa9de028e5c778cfe59dc0eba491fb6ba1a9e9

</details>
