# Motion Studio 算法与数据开发树

[计次与纠错复核](recorded-review.md) · [论文与新方法探索分支](https://github.com/mts-best/motion-studio/tree/explore/lab/explore) · [三项上游实测与取舍](upstream-results.md) · [版本工具与协作命令](../lab/README.md) · [61 段对照](dense-results.md) · [开合跳协作复核](jack-audit.md)

默认数据集 **real61-v1**，默认算法 **mp33-v1**。

![Motion Studio 技术演进图](tech-tree.svg)

图中连线表示能力的延伸。点击下表可查看实现、实测或待修问题。

| 路线 | 起点 | 扩展 | 分支一 | 分支二 |
| --- | --- | --- | --- | --- |
| 人体重建 | [骨架重定向](../docs/retarget.md) | [骨长标定](../calibration/README.md) | [男女肌骨模型](../docs/physiques.md) | [器材识别与分侧观察](../equipment/README.md) |
| 肌肉分析 | [OpenSim 逆解](../biomechanics/README.md) | [深蹲肌电预测](../activity/README.md) | [曲线同步](../docs/verification.md) | [弯举肌电](https://github.com/mts-best/motion-studio/issues/7) |
| 动作解析 | [20 个动作模板](../docs/paired-video.md) | [31 个动作模板](../docs/movements.md) | [Repchek](../lab/repchek/README.md) | [MotionCoach](../lab/motioncoach/README.md) |
| 真人复测 | [43 段实拍](../docs/real-video-validation.md) | [61 段实拍](../docs/dense-results.md) | [RTMW 133 点](../docs/dense-results.md) | [Sports2D](../lab/sports2d/README.md) |

**[31 类动作自动识别](../lab/recognition/README.md)**　[逐片结果](../lab/recognition/results.json) · [33 点与 133 点辅助对照](../lab/recognition/pose-pair.json) · [独立复核 #19](https://github.com/mts-best/motion-studio/issues/19)

**[V6 → V7 · OpenSim 离线重建](../v7/README.md)**　[同片回放指标](../v7/metrics.json) · 逐帧核对显示状态与腕部跳变，未验证真实三维精度。

**[V7 → V8 · 卧推遮挡与器材](../v8/README.md)**　[分动作指标](../v8/metrics.json) · 将遮挡推断单独标明，肩胛、腰椎和胸椎分段回放。

**[V8 → V9 · 器材追踪与姿态约束](../v9/README.md)**　[逐动作抽查](../v9/metrics.json) · 以同批视频的少量图像模板追踪器材，尚未在新场景验证。

**本轮实验**　[录像计次](../lab/counting/README.md) · 相符 20/45 → 31/45　/　[动作纠错](../lab/form/README.md) · 可测 3/7 段 · 暂无教练盲标　/　[Pose2Sim](../lab/multiview/README.md) · 虚拟双机位 · 10,621 个点

## 动作识别、复核、虚拟机位与三维重建

- **同片动作复核**　实拍可测 3/7 段，拒判 4 段 · 目测转折匹配 17/32（±0.5 秒） · 受控扰动检出 16/17，无实拍正误标签　[form-seven](../lab/form/results.csv) · [`539069b096`](https://github.com/mts-best/motion-studio/commit/539069b0960a7f963c739942f363e1a29138e0bd)
- **Pose2Sim 虚拟机位**　单机位拒算 10621 点 · 5° → 60° 点误差中位数 87.78 → 11.86 毫米 · 错开一帧 18.27 毫米，仅验证模拟几何　[virtual-seven](../lab/multiview/summary.csv) · [`539069b096`](https://github.com/mts-best/motion-studio/commit/539069b0960a7f963c739942f363e1a29138e0bd)
- **31 类动作识别**　姿态首选 36/55 · 前三 51/55 · 明确建议 32 段 · 图文首选 20/55 · 融合首选 37/55 · 开发回放，独立复核另列　[actions-first](../lab/recognition/results.json) · [`6f061dea11`](https://github.com/mts-best/motion-studio/commit/6f061dea11b58122cca9f121c7805d7cc3508156)
- **31 类动作识别**　姿态首选 51/55 · 前三 52/55 · 明确建议 28 段 · 图文首选 20/55 · 融合首选 46/55 · 开发回放，独立复核另列　[actions-revised](../lab/recognition/results.json) · [`b4af24c9d2`](https://github.com/mts-best/motion-studio/commit/b4af24c9d2d7d1c91b3eddb7f87f831ab142fdd4)
- **V7 · OpenSim 离线重建**　6 类动作，12 段正例和 2 段复核片 · 共同显示 2339/2564 帧，均暂停 225 帧 · 2276 对相邻共同帧中，单步腕位移超过 400 毫米的次数（V6 → V7）为男体型 4 → 0，女体型 2 → 0 · 两种体型使用同一批输入，未以独立三维真值验证　[replay-v7](../v7/metrics.json) · [`d419f15665`](https://github.com/mts-best/motion-studio/commit/d419f15665320e8098873f55c8da207f1212822a)
- **V8 · 遮挡推断与分段姿态**　同一组 14 段开发样片，V7 显示 2339 帧，V8 显示 2349 帧，共 2564 帧 · 仅 V8 可见 10 帧，其中遮挡推断 10 帧，仍有 215 帧两版均暂停 · 卧推新增可见帧中，哑铃 4 帧，杠铃 6 帧 · 两种体型共用输入。器材接触为示意，显示帧增加不代表三维精度提高　[replay-v8](../v8/metrics.json) · [`3e3c15eeae`](https://github.com/mts-best/motion-studio/commit/3e3c15eeae89de309acd0f3201b3e4b9af1c2bdd)
- **V9 · 器材追踪与姿态约束**　同片 14 段共 2564 帧，有器材候选 1592 帧，至少一侧参与约束 1103 帧 · 助手目测抽查 72 帧，器材可见 55 帧，其中 10 帧无法比较。可比帧中 44/45 的偏差不超过画高 5% · 仅统计参与约束的结果，32/55 个可见帧满足上述偏差要求，另有 23 帧未采用或无法比较 · 徒手样本 10 帧，关联前误报 0 帧，关联后误报 0 帧 · 使用同批视频的少量图像模板，尚未在新场景验证。抽查仅反映二维定位，未验证实际握持、受力或三维精度　[replay-v9](../v9/metrics.json) · [`6e9fd8b874`](https://github.com/mts-best/motion-studio/commit/6e9fd8b874adbc1ffcfd274bb399e5a8b9a50ea7)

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
- **jack-audit-v1** · 复核 · 3 段 · 310 帧 · 计次 1 · 计时 0 · 负例 2 · 复核 0 · [`dd690122ea`](https://github.com/mts-best/motion-studio/commit/dd690122ea93cddca3d6f8b87d99ef6a57190cde)

## 算法版本

- **mp33-v0** · 历史 · 33 点 · 首批 20 个模板 · [`d56a696073`](https://github.com/mts-best/motion-studio/commit/d56a6960732e14743f3d619a828a5de7899c28d6)
  - **mp33-v1** · 默认 · 33 点 · 扩充至 31 个模板 · [`a1dee433b8`](https://github.com/mts-best/motion-studio/commit/a1dee433b8f00039538013f3461285d4ce12832e) · 派生自 mp33-v0
    - **rtmw-v1** · 实验 · 133 点辅助 · 12 个共同关节纠偏 · [`cefeb06c07`](https://github.com/mts-best/motion-studio/commit/cefeb06c071ddfb6c87057de68e5c013b31d5c32) · 派生自 mp33-v1
      - **opensim-v7** · 实验 · V7 · OpenSim 离线三维重建 · [`d419f15665`](https://github.com/mts-best/motion-studio/commit/d419f15665320e8098873f55c8da207f1212822a) · 派生自 rtmw-v1
        - **opensim-v8** · 实验 · V8 · 遮挡推断与分段姿态 · [`3e3c15eeae`](https://github.com/mts-best/motion-studio/commit/3e3c15eeae89de309acd0f3201b3e4b9af1c2bdd) · 派生自 opensim-v7
          - **opensim-v9** · 实验 · V9 · 器材追踪与姿态约束 · [`6e9fd8b874`](https://github.com/mts-best/motion-studio/commit/6e9fd8b874adbc1ffcfd274bb399e5a8b9a50ea7) · 派生自 opensim-v8
    - **repchek-v1** · 实验 · Repchek · 完整起算与计数器直连 · [`80d74b081b`](https://github.com/mts-best/motion-studio/commit/80d74b081b0a13797ee923cb145bfc58fd61ea39) · 派生自 mp33-v1
    - **motioncoach-v1** · 实验 · MotionCoach · 双阶段时间对齐 · [`80d74b081b`](https://github.com/mts-best/motion-studio/commit/80d74b081b0a13797ee923cb145bfc58fd61ea39) · 派生自 mp33-v1
    - **sports2d-v1** · 实验 · Sports2D · 主体轨迹与逐帧候选 · [`a81a948b3b`](https://github.com/mts-best/motion-studio/commit/a81a948b3b0172f799371beb10071744681dc076) · 派生自 mp33-v1
    - **recorded-v1** · 实验 · 录像计次 · 同侧校准与完整回位 · [`da967ea8d8`](https://github.com/mts-best/motion-studio/commit/da967ea8d83ab82fc09d0949a3d6a45bc40662c1) · 派生自 mp33-v1
    - **form-v1** · 实验 · 同片动作复核 · 阶段与角度偏差 · [`539069b096`](https://github.com/mts-best/motion-studio/commit/539069b0960a7f963c739942f363e1a29138e0bd) · 派生自 mp33-v1
    - **virtual-v1** · 实验 · Pose2Sim · 虚拟机位几何验证 · [`da967ea8d8`](https://github.com/mts-best/motion-studio/commit/da967ea8d83ab82fc09d0949a3d6a45bc40662c1) · 派生自 mp33-v1
    - **equipment-v1** · 实验 · 器材候选与同侧握杆复核 · [`b0f043b190`](https://github.com/mts-best/motion-studio/commit/b0f043b190e596c10c70ec70891413efa31342b7) · 派生自 mp33-v1
    - **motion31-v1** · 实验 · 31 类动作识别 · 首轮规则 · [`6f061dea11`](https://github.com/mts-best/motion-studio/commit/6f061dea11b58122cca9f121c7805d7cc3508156) · 派生自 mp33-v1
      - **motion31-v2** · 实验 · 自动推荐 · 31 类几何规则与画面重排 · [`b4af24c9d2`](https://github.com/mts-best/motion-studio/commit/b4af24c9d2d7d1c91b3eddb7f87f831ab142fdd4) · 派生自 motion31-v1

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

统计来自已登记的开发样本。相符段数仅反映本组样本与参照记录的一致性。

<details>
<summary>完整提交号与 SHA-256 摘要</summary>

- 数据集 **real43-v1** · [`d56a696073`](https://github.com/mts-best/motion-studio/commit/d56a6960732e14743f3d619a828a5de7899c28d6)<br>Git d56a6960732e14743f3d619a828a5de7899c28d6<br>SHA-256 b67acde2403958afcdfd5e8c43f99e34e9ac10203b9868981084eca66d0bc345
- 数据集 **real61-v1** · [`a1dee433b8`](https://github.com/mts-best/motion-studio/commit/a1dee433b8f00039538013f3461285d4ce12832e)<br>Git a1dee433b8f00039538013f3461285d4ce12832e<br>SHA-256 af501039e0eab3acd66b3efdfdbd01b4a63f76563ca3198db2aa51b367c9d90a
- 数据集 **jack-audit-v1** · [`dd690122ea`](https://github.com/mts-best/motion-studio/commit/dd690122ea93cddca3d6f8b87d99ef6a57190cde)<br>Git dd690122ea93cddca3d6f8b87d99ef6a57190cde<br>SHA-256 add598ac521c0b5207d22729a66589ab84a1abad70877ffacf142f76beb63fe0
- 数据集 **rep24-v1** · [`80d74b081b`](https://github.com/mts-best/motion-studio/commit/80d74b081b0a13797ee923cb145bfc58fd61ea39)<br>Git 80d74b081b0a13797ee923cb145bfc58fd61ea39<br>SHA-256 1c4b2c56c9cf212f91b90acf0feb50ac5bff22182c73a852934bdf24663f94c0
- 数据集 **form7-v1** · [`539069b096`](https://github.com/mts-best/motion-studio/commit/539069b0960a7f963c739942f363e1a29138e0bd)<br>Git 539069b0960a7f963c739942f363e1a29138e0bd<br>SHA-256 d7eeda6726e1177c4ad8bbc8e5f68a8b469e44da424167265d0770d2c4caae36
- 算法 **mp33-v0** · [`d56a696073`](https://github.com/mts-best/motion-studio/commit/d56a6960732e14743f3d619a828a5de7899c28d6)<br>Git d56a6960732e14743f3d619a828a5de7899c28d6<br>SHA-256 ab7b49ae0e709e7dd1e3f84b9d3a569e9759485bdbbaa713839d20b0a85b549b
- 算法 **mp33-v1** · [`a1dee433b8`](https://github.com/mts-best/motion-studio/commit/a1dee433b8f00039538013f3461285d4ce12832e)<br>Git a1dee433b8f00039538013f3461285d4ce12832e<br>SHA-256 ca02f035d14e33a4a45fd9cf0ea1b1e5d6af2d49e95edafd0fe0b4e59fe7a687
- 算法 **rtmw-v1** · [`cefeb06c07`](https://github.com/mts-best/motion-studio/commit/cefeb06c071ddfb6c87057de68e5c013b31d5c32)<br>Git cefeb06c071ddfb6c87057de68e5c013b31d5c32<br>SHA-256 c132234ab202d5bf0432f1d76552867888f879a835f9fbd2ba70b70e44c575b6
- 算法 **repchek-v1** · [`80d74b081b`](https://github.com/mts-best/motion-studio/commit/80d74b081b0a13797ee923cb145bfc58fd61ea39)<br>Git 80d74b081b0a13797ee923cb145bfc58fd61ea39<br>SHA-256 de2fc45c06e480bf83c517574c07bb47dc3c979b9e549b8457c3c954b0112e81
- 算法 **motioncoach-v1** · [`80d74b081b`](https://github.com/mts-best/motion-studio/commit/80d74b081b0a13797ee923cb145bfc58fd61ea39)<br>Git 80d74b081b0a13797ee923cb145bfc58fd61ea39<br>SHA-256 42c40cce61de98b19526141ea720a8219ee61c553ec2bd2103b846777a83a49e
- 算法 **sports2d-v1** · [`a81a948b3b`](https://github.com/mts-best/motion-studio/commit/a81a948b3b0172f799371beb10071744681dc076)<br>Git a81a948b3b0172f799371beb10071744681dc076<br>SHA-256 e2c7c1f2370bdc2f4cfc439cd8d4da3ddf2df75067928d3d9cf5a2ae4546e889
- 算法 **recorded-v1** · [`da967ea8d8`](https://github.com/mts-best/motion-studio/commit/da967ea8d83ab82fc09d0949a3d6a45bc40662c1)<br>Git da967ea8d83ab82fc09d0949a3d6a45bc40662c1<br>SHA-256 bbc772b4e6136b18aa697eddf5fcd365755c52bac7ef59442348d779cd073f41
- 算法 **form-v1** · [`539069b096`](https://github.com/mts-best/motion-studio/commit/539069b0960a7f963c739942f363e1a29138e0bd)<br>Git 539069b0960a7f963c739942f363e1a29138e0bd<br>SHA-256 608febd66ba5aea691b3303baf90184a0b8bac7807bd4fa82c5244fd31184940
- 算法 **virtual-v1** · [`da967ea8d8`](https://github.com/mts-best/motion-studio/commit/da967ea8d83ab82fc09d0949a3d6a45bc40662c1)<br>Git da967ea8d83ab82fc09d0949a3d6a45bc40662c1<br>SHA-256 9deb5924310b891f428ebfb434cd58e09b5bb28609455286b5364762c6a33801
- 算法 **equipment-v1** · [`b0f043b190`](https://github.com/mts-best/motion-studio/commit/b0f043b190e596c10c70ec70891413efa31342b7)<br>Git b0f043b190e596c10c70ec70891413efa31342b7<br>SHA-256 1e7f1fc7637bd59ea97a69defe425a6889caf3131ca9b7a81e8a92a02d990e07
- 算法 **motion31-v1** · [`6f061dea11`](https://github.com/mts-best/motion-studio/commit/6f061dea11b58122cca9f121c7805d7cc3508156)<br>Git 6f061dea11b58122cca9f121c7805d7cc3508156<br>SHA-256 d52c1ad15c6a035fe2f85acc462a20eeb0a1fcffba2be09568d30057347ae4fa
- 算法 **motion31-v2** · [`b4af24c9d2`](https://github.com/mts-best/motion-studio/commit/b4af24c9d2d7d1c91b3eddb7f87f831ab142fdd4)<br>Git b4af24c9d2d7d1c91b3eddb7f87f831ab142fdd4<br>SHA-256 668151b73f0e7d00276839b833707590662dfe29df4ce9c12b2ad63f6353c4f5
- 算法 **opensim-v7** · [`d419f15665`](https://github.com/mts-best/motion-studio/commit/d419f15665320e8098873f55c8da207f1212822a)<br>Git d419f15665320e8098873f55c8da207f1212822a<br>SHA-256 90724e076964e7fbbb5d4f9bafcbc7bbcae36c60fe20527238bc6e8de417cd1f
- 算法 **opensim-v8** · [`3e3c15eeae`](https://github.com/mts-best/motion-studio/commit/3e3c15eeae89de309acd0f3201b3e4b9af1c2bdd)<br>Git 3e3c15eeae89de309acd0f3201b3e4b9af1c2bdd<br>SHA-256 2e87f197705b79228578347133d335c60e5a83a9b38e2a7851eed0dae5211df9
- 算法 **opensim-v9** · [`6e9fd8b874`](https://github.com/mts-best/motion-studio/commit/6e9fd8b874adbc1ffcfd274bb399e5a8b9a50ea7)<br>Git 6e9fd8b874adbc1ffcfd274bb399e5a8b9a50ea7<br>SHA-256 d37c0fc8fb2eb26ee7c41d9700a8189271230ca302aecb4a578f42fc025ccc35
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
- 运行 **actions-first** · [`6f061dea11`](https://github.com/mts-best/motion-studio/commit/6f061dea11b58122cca9f121c7805d7cc3508156)<br>Git 6f061dea11b58122cca9f121c7805d7cc3508156<br>SHA-256 426f89e5190297bd4a65395ad7fde852e91172a1de359b99e70b5a93289f906b
- 运行 **actions-revised** · [`b4af24c9d2`](https://github.com/mts-best/motion-studio/commit/b4af24c9d2d7d1c91b3eddb7f87f831ab142fdd4)<br>Git b4af24c9d2d7d1c91b3eddb7f87f831ab142fdd4<br>SHA-256 56dbb8c30fccfab012241f52ab4e3357aec045724e5479344978b71d8d0f3e80
- 运行 **replay-v7** · [`d419f15665`](https://github.com/mts-best/motion-studio/commit/d419f15665320e8098873f55c8da207f1212822a)<br>Git d419f15665320e8098873f55c8da207f1212822a<br>SHA-256 8b7326c04e5ac6f2a895bf8ac172bc6649e7856bccb01b0b972d660f62f323d2
- 运行 **replay-v8** · [`3e3c15eeae`](https://github.com/mts-best/motion-studio/commit/3e3c15eeae89de309acd0f3201b3e4b9af1c2bdd)<br>Git 3e3c15eeae89de309acd0f3201b3e4b9af1c2bdd<br>SHA-256 7cacea33f1ad12d1c2ed14054d105011c50a5aa817b3025ff5933e4dacf9acd7
- 运行 **replay-v9** · [`6e9fd8b874`](https://github.com/mts-best/motion-studio/commit/6e9fd8b874adbc1ffcfd274bb399e5a8b9a50ea7)<br>Git 6e9fd8b874adbc1ffcfd274bb399e5a8b9a50ea7<br>SHA-256 ec939d8d9171e258316026a5995442479ffd9374c95f7584b3140c0a08c8e386

</details>
