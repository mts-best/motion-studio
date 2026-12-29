# 开发、测试与验收记录

[分工看板](work-board.md) · [验收标准](acceptance.md) · [操作和读数](paired-video.md) · [GitHub CI](https://github.com/mts-best/motion-studio/actions) · [版本历史](https://github.com/mts-best/motion-studio/commits/main/)

## 这轮验证了什么

| 范围 | 实际结果 | 仍需验证 |
| --- | --- | --- |
| 目录与单片 | 897 个唯一目录 ID，20 个模板，18 个计次、2 个计时。卧推、肩上推举、高位下拉、坐姿绳索划船、坐姿腿屈伸、腿弯举新增合成测试。 | 3 段内置真人以外的模板仍要逐项找独立实拍。 |
| 双片对齐 | 深蹲 2 次、弯举 4 次、侧平举 4 次，逐次自比角差、时长差、分段 MAE 均为零。8、15、24 Hz 合成轨迹可恢复峰值差 ±10° 与时长差 ±0.5 s。 | 同源自比只验证逻辑。跨人匹配需独立标注。 |
| 交互 | 在模拟页面中测试换次数、差异跳转、三维定位与 CSV。修复复位按钮与图标重复 ID。 | 本轮没有用真实浏览器检查画面、解码同步、独立双实拍和三维渲染。 |
| 工程回归 | 本地构建、CI 定义的 16 条 Node 测试、5 个 OpenCap Python 测试与 Python 语法编译通过。 | 按提交核对上方 GitHub Actions，远端结果单独记录。 |

### 开发复查时发现的反例

1. A 仅左腕可见、B 仅右腕可见时，旧逻辑给出了 0° 差值。现检查配对帧是否有共同可见的同侧关节，跳过无法比较的次数并保留其他次数的原编号。
2. 一个动作整体有效帧占 92.3%，短阶段只有 77.8%。现逐阶段要求至少 80%，面板同时显示阶段覆盖率。
3. 直接传入负时间戳曾被接受。现要求非负且严格递增，补测裁切、切换参考次数与双方原片秒数。源记录直接丢弃的帧仍可能掩盖真实峰值。

### 复现命令

在根目录安装锁定依赖后运行下列重点检查，完整命令见[工作流](../.github/workflows/ci.yml)。

```sh
npm run build
node test/catalog.mjs
node test/movements.mjs
node test/alignment.mjs
node test/review.mjs
python -B -m unittest discover -s opencap -v
```

## 独立协作及评审

[#6 双视频独立复测](../test/paired-video-audit/README.md)使用固定提交 `20a5060`。三组内置自比及三组独立双片导入可运行，124 次点击的双方原片秒均与导出行一致（容差 0.001 秒）。侧平举 5 次被分成 4 次，合成静止换侧误配，中途反向弯举 15/41 行原阶段相反。P0 未通过，未做 P1。严格复现见 `node test/paired-video-audit/paired.mjs --strict`，本轮不改算法。

[双视频复测 #6](https://github.com/mts-best/motion-studio/issues/6) 由 lh912 在独立分支复测。优先记录交换 A/B、切换次数、变速、截断、遮挡与双画面跳转，给出匿名样例、期望值、实测值、双方时间戳与失败复现。不得把个人原片上传到公开仓库。

[弯举肌电 PR #7 复核](https://github.com/mts-best/motion-studio/pull/7#issuecomment-8174860854)针对 [8b8775d](https://github.com/mts-best/motion-studio/commit/8b8775da892e940ea3bfd3b7d1a7e7823eb95fed) 独立执行。7 个单测通过，示例四列 CSV 逐字节一致。校验 [Zenodo 数据包](https://doi.org/10.5281/zenodo.7946782)后按人留一，10 折各 54 条训练、6 条留出，受试者没有交叉。以提交所用的 1024 Hz 假设重算，8 行汇总数值误差均不超过 0.000001。

| 模型 | 肱二头肌 r / MAE | 肱三头肌 r / MAE | 两路预测之间的相关 |
| --- | --- | --- | --- |
| 当前角 | 0.510 / 0.210 | 0.728 / 0.147 | −0.960 |
| 时序 | 0.803 / 0.140 | 0.816 / 0.136 | −0.726 |

实测两路相关为 −0.477。预测倾向夸大两块肌肉的交替活动。采样率为推定值，输入为 IMU 肘角，本轮没有复算其他采样率或生成图。视频估计精度和共同收缩强度仍待验证。该 PR 的复算结果没有接入当前网页，也没有改动深蹲模型。
