import {equipmentSampler} from './equipment-sampler.js'

// Pose Landmarker runs locally, with one graph per clip to reset temporal tracking.
let creation = Promise.resolve();

function check(signal) {
  if (signal?.aborted) throw new DOMException("已取消视频分析", "AbortError");
}

async function createDetector(runningMode, signal) {
  // MediaPipe's classic WASM loader uses a global ModuleFactory while starting up.
  // Serialize only initialization so cancelling and re-opening a clip cannot race it.
  const opening = creation.then(async () => {
    check(signal);
    if (location.protocol === "file:") {
      throw new Error("请从本地启动器打开页面，以便加载姿态识别模型。");
    }
    const root = new URL("./vendor/vision/", document.baseURI);
    const local = filename => new URL(filename, root).href;
    const { PoseLandmarker, FilesetResolver } = await import(local("vision_bundle.mjs"));
    const files = await FilesetResolver.forVisionTasks(local("wasm"));
    check(signal);
    return PoseLandmarker.createFromOptions(files, {
      baseOptions: {
        modelAssetPath: local("pose_landmarker_full.task"),
        delegate: "CPU",
      },
      runningMode,
      numPoses: 1,
      minPoseDetectionConfidence: 0.5,
      minPosePresenceConfidence: 0.5,
      minTrackingConfidence: 0.5,
      outputSegmentationMasks: false,
    });
  });
  creation = opening.then(() => {}, () => {});
  try {
    return await opening;
  } catch (cause) {
    check(signal);
    if (location.protocol === "file:") throw cause;
    throw new Error("本地姿态模型加载失败，请确认模型文件齐全，并使用支持 WebAssembly 和 WebGL 2 的浏览器。", { cause });
  }
}

function landmarks(result) {
  const norm = result.landmarks?.[0], world = result.worldLandmarks?.[0];
  const valid = points => points?.length === 33 && points.every(q =>
    Number.isFinite(q.x) && Number.isFinite(q.y) && Number.isFinite(q.z));
  if (!valid(norm) || !valid(world)) return { p: null, w: null };
  const copy = ({ x, y, z, visibility }, i) => ({
    x, y, z,
    visibility: Number.isFinite(visibility) ? visibility : (norm[i].visibility ?? 0),
  });
  // Coordinates outside the viewport are meaningful. Preserve them for recording.
  return { p: norm.map(copy), w: world.map(copy) };
}

function seek(video, time, signal) {
  check(signal);
  if (video.error) throw new Error("视频解码失败，请使用本机浏览器支持的视频格式。");
  if (!video.seeking && video.readyState >= 2 && Math.abs(video.currentTime - time) < 1e-6) {
    return Promise.resolve();
  }
  return new Promise((resolve, reject) => {
    // Reliance on requestVideoFrameCallback here would hang on hidden or paused media.
    function cleanup() {
      clearTimeout(timer);
      video.removeEventListener("seeked", ready);
      video.removeEventListener("loadeddata", ready);
      video.removeEventListener("canplay", ready);
      video.removeEventListener("error", error);
      video.removeEventListener("emptied", error);
      signal?.removeEventListener("abort", abort);
    }
    function ready() {
      if (video.seeking || video.readyState < 2) return;
      cleanup();
      resolve();
    }
    function error() {
      cleanup();
      reject(new Error("无法读取视频帧，请重新选择文件，或尝试 H.264 编码的 MP4。"));
    }
    function abort() {
      cleanup();
      reject(new DOMException("已取消视频分析", "AbortError"));
    }
    const timer = setTimeout(error, 15000);
    video.addEventListener("seeked", ready);
    video.addEventListener("loadeddata", ready);
    video.addEventListener("canplay", ready);
    video.addEventListener("error", error);
    video.addEventListener("emptied", error);
    signal?.addEventListener("abort", abort, { once: true });
    try {
      video.currentTime = time;
    } catch (err) {
      cleanup();
      reject(err);
    }
  });
}

/** Analyze [start, end) on the source timeline. The caller owns the video and its URL. */
export async function detectVideo(video, {
  start = 0, end = video.duration, fps = 15, onProgress = () => {}, signal, equipment = false, onEquipment = () => {},
} = {}) {
  check(signal);
  if (!(video.readyState >= 1 && video.videoWidth > 0 && video.videoHeight > 0 &&
        Number.isFinite(video.duration) && video.duration > 0)) {
    throw new Error("请先载入时长和尺寸有效的视频。");
  }
  if (![start, end, fps].every(Number.isFinite) || !(fps > 0 && fps <= 240)) {
    throw new RangeError("请检查视频起止时间和采样率。");
  }
  start = Math.max(0, start);
  end = Math.min(end, video.duration);
  if (!(start < end)) throw new RangeError("视频选区内没有可用画面。");
  const total = Math.max(1, Math.ceil((end - start) * fps - 1e-8));
  const frames = [];
  const sampler = equipment ? equipmentSampler(video, total) : null;
  const src = video.currentSrc || video.src;
  const scale = Math.min(1, 960 / Math.max(video.videoWidth, video.videoHeight));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
  canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) throw new Error("浏览器无法建立视频采样画布。");
  video.pause();
  onProgress(0);
  const detector = await createDetector("VIDEO", signal);
  try {
    for (let i = 0; i < total; i++) {
      check(signal);
      if ((video.currentSrc || video.src) !== src) {
        throw new DOMException("已切换视频", "AbortError");
      }
      const t = start + i / fps;
      await seek(video, t, signal);
      check(signal);
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      // Use source-video timestamps rather than the wall time it took to seek and decode.
      const pose = detector.detectForVideo(canvas, Math.round(1000 * t));
      frames.push({ t, ...landmarks(pose) });
      sampler?.sample(i, frames[i]);
      if (i + 1 < total) onProgress((i + 1) / total);
    }
    check(signal);
    await seek(video, start, signal);
    if (sampler) onEquipment();
    const outcome = sampler ? await sampler.finish(frames) : null;
    check(signal);
    onProgress(1);
    if (!outcome) return { frames, fps };
    const { motionVisual, ...apparatus } = outcome;
    return { frames, fps, apparatus, motionVisual };
  } finally {
    detector.close();
    canvas.width = canvas.height = 1;
  }
}

/** A decoded local image, video or canvas can be used to inspect a single pose. */
export async function detectImage(image, { signal } = {}) {
  const detector = await createDetector("IMAGE", signal);
  try {
    check(signal);
    return landmarks(detector.detect(image));
  } finally {
    detector.close();
  }
}
