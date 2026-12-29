# Motion Studio 算法与数据开发树

[版本工具与协作命令](../lab/README.md) · [61 段对照](dense-results.md) · [开合跳协作复核](jack-audit.md)

默认数据集 **real61-v1**，默认算法 **mp33-v1**。

![Motion Studio 技术演进图](tech-tree.svg)

图中连线表示能力的延伸。点击下表可查看实现、实测或待修问题。

| 路线 | 起点 | 扩展 | 分支一 | 分支二 |
| --- | --- | --- | --- | --- |
| 人体重建 | [骨架重定向](../docs/retarget.md) | [骨长标定](../calibration/README.md) | [男女肌骨模型](../docs/physiques.md) | [支撑与接触](https://github.com/mts-best/motion-studio/issues/3) |
| 肌肉分析 | [OpenSim 逆解](../biomechanics/README.md) | [深蹲肌电预测](../activity/README.md) | [曲线同步](../docs/verification.md) | [弯举肌电](https://github.com/mts-best/motion-studio/issues/7) |
| 动作解析 | [20 个动作模板](../docs/paired-video.md) | [31 个动作模板](../docs/movements.md) | [Repchek](../docs/reference-projects.md) | [MotionCoach](../docs/reference-projects.md) |
| 真人复测 | [43 段实拍](../docs/real-video-validation.md) | [61 段实拍](../docs/dense-results.md) | [RTMW 133 点](../docs/dense-results.md) | [Sports2D](../docs/reference-projects.md) |

## 数据集版本

- **real43-v1** · 历史 · 43 段 · 7142 帧 · 计次 36 · 计时 4 · 负例 0 · 复核 3 · [`d56a696073`](https://github.com/mts-best/motion-studio/commit/d56a6960732e14743f3d619a828a5de7899c28d6)
  - **real61-v1** · 默认 · 61 段 · 10721 帧 · 计次 45 · 计时 10 · 负例 1 · 复核 5 · [`a1dee433b8`](https://github.com/mts-best/motion-studio/commit/a1dee433b8f00039538013f3461285d4ce12832e) · 派生自 real43-v1
- **jack-audit-v1** · 复核 · 3 段 · 310 帧 · 计次 1 · 计时 0 · 负例 2 · 复核 0 · [`dd690122ea`](https://github.com/mts-best/motion-studio/commit/dd690122ea93cddca3d6f8b87d99ef6a57190cde)

## 算法版本

- **mp33-v0** · 历史 · 33 点 · 首批 20 个模板 · [`d56a696073`](https://github.com/mts-best/motion-studio/commit/d56a6960732e14743f3d619a828a5de7899c28d6)
  - **mp33-v1** · 默认 · 33 点 · 扩充至 31 个模板 · [`a1dee433b8`](https://github.com/mts-best/motion-studio/commit/a1dee433b8f00039538013f3461285d4ce12832e) · 派生自 mp33-v0
    - **rtmw-v1** · 实验 · 133 点辅助 · 12 个共同关节纠偏 · [`cefeb06c07`](https://github.com/mts-best/motion-studio/commit/cefeb06c071ddfb6c87057de68e5c013b31d5c32) · 派生自 mp33-v1

## 同一数据集上的算法对比

每格先列相符段数 / 样本数，再列与同一数据集默认算法相比的相符段数变化。缺少唯一基准或分母不同时不算差值。复核片段不评分。
开合跳复核组 J10 与 J11 有重叠，单独列出。MAE 是平均绝对误差。计次按次，计时按秒。负例单列。横线表示没有可报告的值。

### real43-v1 · 43 段 · 7142 帧

| 算法 · 运行 | 计次 | 计时 | 负例 | 复核 | 提交 |
| --- | --- | --- | --- | ---: | --- |
| mp33-v0 · r43-mp33 | 16 / 36 · —<br>MAE 1.667 次 | 3 / 4 · —<br>MAE 0.875 秒 | — · —<br>MAE — | 3 | [`d56a696073`](https://github.com/mts-best/motion-studio/commit/d56a6960732e14743f3d619a828a5de7899c28d6) |

### real61-v1 · 61 段 · 10721 帧

| 算法 · 运行 | 计次 | 计时 | 负例 | 复核 | 提交 |
| --- | --- | --- | --- | ---: | --- |
| mp33-v1 · r61-mp33 | 20 / 45 · 基准<br>MAE 1.511 次 | 4 / 10 · 基准<br>MAE 2.145 秒 | 1 / 1 · 基准<br>MAE 0.000 次 | 5 | [`cefeb06c07`](https://github.com/mts-best/motion-studio/commit/cefeb06c071ddfb6c87057de68e5c013b31d5c32) |
| rtmw-v1 · r61-rtmw | 20 / 45 · 0 段<br>MAE 1.511 次 | 4 / 10 · 0 段<br>MAE 1.812 秒 | 1 / 1 · 0 段<br>MAE 0.000 次 | 5 | [`cefeb06c07`](https://github.com/mts-best/motion-studio/commit/cefeb06c071ddfb6c87057de68e5c013b31d5c32) |

### jack-audit-v1 · 3 段 · 310 帧

| 算法 · 运行 | 计次 | 计时 | 负例 | 复核 | 提交 |
| --- | --- | --- | --- | ---: | --- |
| mp33-v1 · jack-mp33 | 1 / 1 · 基准<br>MAE 0.000 次 | — · —<br>MAE — | 1 / 2 · 基准<br>MAE 2.000 次 | 0 | [`dd690122ea`](https://github.com/mts-best/motion-studio/commit/dd690122ea93cddca3d6f8b87d99ef6a57190cde) |
| rtmw-v1 · jack-rtmw | 1 / 1 · 0 段<br>MAE 0.000 次 | — · —<br>MAE — | 1 / 2 · 0 段<br>MAE 2.000 次 | 0 | [`dd690122ea`](https://github.com/mts-best/motion-studio/commit/dd690122ea93cddca3d6f8b87d99ef6a57190cde) |

统计来自已登记的开发样本。相符段数仅反映本组样本与参照记录的一致性。

<details>
<summary>完整提交号与 SHA-256 摘要</summary>

- 数据集 **real43-v1** · [`d56a696073`](https://github.com/mts-best/motion-studio/commit/d56a6960732e14743f3d619a828a5de7899c28d6)<br>Git d56a6960732e14743f3d619a828a5de7899c28d6<br>SHA-256 b67acde2403958afcdfd5e8c43f99e34e9ac10203b9868981084eca66d0bc345
- 数据集 **real61-v1** · [`a1dee433b8`](https://github.com/mts-best/motion-studio/commit/a1dee433b8f00039538013f3461285d4ce12832e)<br>Git a1dee433b8f00039538013f3461285d4ce12832e<br>SHA-256 af501039e0eab3acd66b3efdfdbd01b4a63f76563ca3198db2aa51b367c9d90a
- 数据集 **jack-audit-v1** · [`dd690122ea`](https://github.com/mts-best/motion-studio/commit/dd690122ea93cddca3d6f8b87d99ef6a57190cde)<br>Git dd690122ea93cddca3d6f8b87d99ef6a57190cde<br>SHA-256 add598ac521c0b5207d22729a66589ab84a1abad70877ffacf142f76beb63fe0
- 算法 **mp33-v0** · [`d56a696073`](https://github.com/mts-best/motion-studio/commit/d56a6960732e14743f3d619a828a5de7899c28d6)<br>Git d56a6960732e14743f3d619a828a5de7899c28d6<br>SHA-256 ab7b49ae0e709e7dd1e3f84b9d3a569e9759485bdbbaa713839d20b0a85b549b
- 算法 **mp33-v1** · [`a1dee433b8`](https://github.com/mts-best/motion-studio/commit/a1dee433b8f00039538013f3461285d4ce12832e)<br>Git a1dee433b8f00039538013f3461285d4ce12832e<br>SHA-256 ca02f035d14e33a4a45fd9cf0ea1b1e5d6af2d49e95edafd0fe0b4e59fe7a687
- 算法 **rtmw-v1** · [`cefeb06c07`](https://github.com/mts-best/motion-studio/commit/cefeb06c071ddfb6c87057de68e5c013b31d5c32)<br>Git cefeb06c071ddfb6c87057de68e5c013b31d5c32<br>SHA-256 c132234ab202d5bf0432f1d76552867888f879a835f9fbd2ba70b70e44c575b6
- 运行 **r43-mp33** · [`d56a696073`](https://github.com/mts-best/motion-studio/commit/d56a6960732e14743f3d619a828a5de7899c28d6)<br>Git d56a6960732e14743f3d619a828a5de7899c28d6<br>SHA-256 6087ef588825d108b711ea0c612b2ccd36d7fc3e463e363496f8b185028cf855
- 运行 **r61-mp33** · [`cefeb06c07`](https://github.com/mts-best/motion-studio/commit/cefeb06c071ddfb6c87057de68e5c013b31d5c32)<br>Git cefeb06c071ddfb6c87057de68e5c013b31d5c32<br>SHA-256 889ef816c1afe5cecd7c8d27d3f566c315b11f03fb3f7e3f87b518bae446428c
- 运行 **r61-rtmw** · [`cefeb06c07`](https://github.com/mts-best/motion-studio/commit/cefeb06c071ddfb6c87057de68e5c013b31d5c32)<br>Git cefeb06c071ddfb6c87057de68e5c013b31d5c32<br>SHA-256 80c367794ee86c94756167a270ca04adc99ba4fa62013b915e249822020501d3
- 运行 **jack-mp33** · [`dd690122ea`](https://github.com/mts-best/motion-studio/commit/dd690122ea93cddca3d6f8b87d99ef6a57190cde)<br>Git dd690122ea93cddca3d6f8b87d99ef6a57190cde<br>SHA-256 2e90bb1df5480b7dfafbd57fc53f26783581bd9536937cef19f5626da97fa981
- 运行 **jack-rtmw** · [`dd690122ea`](https://github.com/mts-best/motion-studio/commit/dd690122ea93cddca3d6f8b87d99ef6a57190cde)<br>Git dd690122ea93cddca3d6f8b87d99ef6a57190cde<br>SHA-256 51cb01dfd9021281ef0f82e171f9c4e9e9fc1e27aa97545017db58bad5bce881

</details>
