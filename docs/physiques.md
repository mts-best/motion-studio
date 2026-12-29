# 三维人体的两种教学体型

在画面下方点「男性体型」或「女性体型」即可切换，播放进度、视角、肌肉选择、骨骼模式与分析数据保持不变。在页面地址加 `?physique=female` 可直接打开女性体型。导出当前对照图时，文件名和图注标记体型。

## 图谱和许可

两份模型为 [human-muscle-rig v1.2.0 的发布文件](https://github.com/robin38n/human-muscle-rig/releases/tag/v1.2.0)，在本仓库中仅改了文件名。原有的 `body.glb` 是男性版。[上游女性版说明](https://github.com/robin38n/human-muscle-rig/blob/v1.2.0/docs/integration/female-body.md) 和 [建模决策记录](https://github.com/robin38n/human-muscle-rig/blob/v1.2.0/docs/adr/43-female-body-derived-from-the-male.md) 说明女性版由同一套图谱重塑而来。两者共用 118 个关节的命名与层级，70,596 个肌肉顶点对应的三角形和颜色分区一致。关节静息位置、各部位比例与蒙皮权重各自保留。

| 本地路径 | 上游名称 | SHA-256 |
| --- | --- | --- |
| `public/assets/body.glb` | `human-muscle-rig.male.glb` | `153b1d1e01ecb675864fc382cf38f29dafea8d8239dea33c9a94ce5280373dff` |
| `public/assets/body-female.glb` | `human-muscle-rig.female.glb` | `379bb168beef3d7d92a5a319f691c2b7c2d728c1cbce115a403fcd7ec4b1ccd5` |

两份 GLB 均按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 发布。再分发时请保留[完整署名](../public/assets/attribution.txt)、许可链接及改动说明。网页「使用说明与边界 → 视频、模型与许可」也提供这些信息。Motion Studio 在运行时加入姿势重定向、地面定位、肌肉动态着色和可选杠铃。

> human-muscle-rig © 2026 Robin Neubauer, licensed under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Adapted from BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International (https://dbarchive.biosciencedbc.jp/en/bodyparts3d/).

## 如何解释画面

- 两种体型显示同一段运动，沿用原数据的计次、角度、肌群分类、相对肌电估计或仿真结果。切换不会识别人物性别，也不会按性别重新估算肌力。不能据此比较两性的力学差异。
- 录像关键点分别按两副骨架的静息姿态重定向。内置 Moco 深蹲只有烘焙好的关节旋转，保留这些旋转，通过两副骨架的腿长和足底高度差校正根节点位置，使双踝中点稳定。
- 仰卧举腿、仰卧腿后侧拉伸、卷腹、臀桥、腿举机、泰森俯卧撑、平板支撑、俯卧撑和登山跑以双髋中点定位，婴儿式以双膝中点定位。画面水平居中，垂直方向将变形后网格的最低点放在距地面 2 毫米处。显示层的平移不会写回原始轨迹。该处理会隐藏整体水平位移。
- 引体向上和高位下拉使用独立的过头取景范围，保留上方手臂空间。沿用双髋居中和网格最低点定位，避免脚被遮挡时模型出框。画面地面仅作构图参考，无法据此判断悬垂高度、双脚着地或握把位置。定位也无法纠正关键点上下颠倒。
- 最低点贴地不保证所有支点同时接触。单目录像中的遮挡和深度歧义仍可能导致手腕悬空、肢体交叠和躯干倾角偏差。肌肉外形跟随蒙皮，未求解软组织接触或肌肉收缩体积。

## 接入回放

`createBody(canvas, onPick, onRotate, options)` 预载两份 GLB，默认显示男性体型。可选参数 `initial` 取 `male` 或 `female`。本地整合页面可以传入 `loadModel: async (kind, url) => scene`，为两种体型分别返回独立的 Three.js 场景。两份网格共享 512 格调色板。

```js
const body = await createBody(canvas, onPick, onRotate, {initial: 'female'})
const track = body.fromFrames(frames, null, false, null, exercise)
body.set(track, true)
body.look('front')
body.pose(frame)
body.color(groups, selected, false)
body.draw()

// 保留当前帧，取得两张独立画布，调用方可用 toBlob 导出。
const original = body.physique
const previews = {}
for (const kind of ['male', 'female']) {
  body.setPhysique(kind)
  previews[kind] = body.capture()
}
body.setPhysique(original)
body.draw()
```

`fromFrames(frames, angles, bar, ik, exercise)` 的第五个参数传模板 ID，用于选择地面定位。返回值与当前实例绑定，两套轨迹按对象身份缓存。回放请把原返回值直接传回 `set`。跨页面存储时保存录像关键点，并在加载后重新调用 `fromFrames`。直接传入独立的烘焙轨迹仅支持内置固定足深蹲。

## 离线回归

在项目根目录运行 `node test/physique.mjs`。测试核对发布文件哈希、署名、关节树、肌肉分区和蒙皮，再检查深蹲双踝稳定性、三段内置录像逐帧切换抽样、腹直肌着色、单独突出与骨骼模式。默认用旋转到水平的录像片段做地面定位的几何测试。

另可运行 `node test/physique.mjs path/to/record.json`，支持传入多份本地记录。每份需有 `exercise`、`frames` 和 `aspect`，动作选上述支持定位或过头取景的十二种之一。测试逐帧核对定位点，输出髋部高度及肩髋连线相对水平面的夹角范围，并在首、中、末帧用 Three.js 独立计算最低点。以 550 × 390 视口和默认缩放从第 0 帧起每 6 帧检查一次全网格投影，正面或侧面任一顶点越界即记为该帧出框。该测试不启动浏览器，不验证 WebGL 光照、屏幕布局或动作质量。
