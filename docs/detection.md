# 从本地视频提取单人姿态

姿态识别模块 [src/detect.js](../src/detect.js) 在浏览器内运行。应用将本机文件作为 `blob:` 地址交给 video 元素，按视频时间依次读取画面。模型、JS 和 WebAssembly 通过同一台电脑的页面服务读取。模块不发送视频、图像或人体坐标，不需要外部推理服务。请通过本机启动器打开，直接双击 HTML 会触发浏览器对本地模块和 WebAssembly 的访问限制。

## 单动作识别

[自动识别入口](http://127.0.0.1:8787/?import=auto)在同一批采样帧上计算 31 类几何特征，最多展示三个候选。用户确认后，才调用具体的计次、计时和肌群模板。切换候选或改为手动不会重复提取姿态。导入其他视频、调整选区或采样率会丢弃旧结果。可选本地视觉模型能在候选内重排。见[分类评测与限制](../lab/recognition/README.md)。

## 读数的含义

- 每个时间点记录 33 个关键点。画面点 `p` 的 x、y 分别按图像宽、高归一化，z 是相对深度。姿态点 `w` 以两侧髋关节中点为原点，采用模型估计的米制坐标。两者都保留 `visibility`，表示模型对该点可见程度的估计。超出画面的坐标不做截断。
- 未识别或坐标不完整时，时间点保留，p、w 均为 null。不能用零坐标代替缺失的髋、膝或手腕。若重放时做插值，应保留缺失标记，尤其要避免跨长时遮挡生成动作。
- 单机位无法唯一恢复前后深度、绕肢体长轴旋转和全局位移。人体比例、遮挡、宽松衣物和镜头移动都可能影响结果。视频没有直接提供肌肉力量、肌电、外部载荷或地面反力。视频重放中的分区提示和独立力学模型输出应分别解读。

建议使用固定机位、单人、全身和脚掌始终入镜的短片。观察蹲起屈膝可优先看侧面，比较左右运动可优先看正面。多人同框可能导致跟踪目标切换。

## 调用

调用方负责等待 `loadedmetadata`，并持有本地视频的 object URL，在停止使用该视频时再撤销地址。

```js
import { detectVideo, detectImage } from "./src/detect.js";

const job = new AbortController();
const result = await detectVideo(video, {
  start: 0, end: Math.min(8, video.duration), fps: 15,
  onProgress: fraction => progress.value = fraction,
  signal: job.signal,
});
// result = { fps, frames: [{ t, p, w }, ...] }
const pose = await detectImage(video); // 当前已解码画面的 { p, w }
```

视频结果的时间 t 是原片秒数，采样区间含起点、不含终点。采样与原始编码帧率可能不同，帧率更高不会增加原片信息。原图最长边缩至最多 960 像素，保留纵横比。每次新片段重新建立跟踪器，使用 CPU 推理，模型检测、存在及跟踪阈值均为 0.5。处理成功后视频暂停在选区起点。取消时调用 `job.abort()`，当前同步推理或模型初始化结束后释放资源。每帧解码等待上限 15 秒，失败时可改用 H.264 编码的 MP4。运行时使用支持 WebGL 2 和 WebAssembly 的桌面浏览器。

## 本地资源和复核

- [Google Pose Landmarker 官方说明](https://ai.google.dev/edge/mediapipe/solutions/vision/pose_landmarker/web_js)。
- [npm @mediapipe/tasks-vision 0.10.21 原始包](https://registry.npmjs.org/@mediapipe/tasks-vision/-/tasks-vision-0.10.21.tgz)。保留原包中的 ESM、SIMD/非 SIMD 两组 WASM 及对应加载脚本、包说明。下载文件已对照 [npm 元数据](https://registry.npmjs.org/@mediapipe%2ftasks-vision/0.10.21) 的 SHA-512 校验。
- [Google Pose Landmarker Full float16 v1 原始模型](https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_full/float16/1/pose_landmarker_full.task)。文件 9,398,198 字节。已对照 Google 存储服务返回的摘要，另核验压缩包内的检测与关键点两个 TFLite 模型。
- 原始资源采用 Apache 2.0。参见 [上游维护者关于 Full 模型的说明](https://github.com/google-ai-edge/mediapipe/issues/6306)、[许可与适用声明](../public/vendor/vision/LICENSE.txt) 和 [来源与校验值](../public/vendor/vision/SOURCES.txt)。
- 本模块独立检查覆盖两种 WebAssembly 二进制有效性、模型压缩包完整性、ESM 打包。模拟视频与 SDK 的测试覆盖帧采样、缺失值、取消、进度和清理行为。模拟测试本身不验证姿态识别精度。
