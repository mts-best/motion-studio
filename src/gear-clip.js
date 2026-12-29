// Optional, local-only image classification. See equipment/recognize.py for the
// reference pipeline. Similarity margins are not probabilities or contact tests.
const labels = ['barbell', 'dumbbell', 'pullup', 'cable', 'legMachine', 'parallel', 'none', 'other']
const width = 224, area = width * width, dim = 512
const mean = Float32Array.of(.48145466, .4578275, .40821073)
const std = Float32Array.of(.26862954, .26130258, .27577711)

export function validateClipText({ names, vectors }) {
  if (!Array.isArray(names) || !Array.isArray(vectors) || names.length !== vectors.length ||
      !labels.every(label => names.includes(label)) || !names.every(name => labels.includes(name)) ||
      !vectors.every(v => Array.isArray(v) && v.length === dim && v.every(Number.isFinite) &&
        Math.abs(Math.hypot(...v) - 1) < .001)) {
    throw Error('Invalid CLIP prompt embeddings')
  }
  return { names, vectors }
}

// Input is already center-cropped and resized. Convert RGBA to RGB, NCHW.
export function clipPixels(samples) {
  const batch = new Float32Array(samples.length * 3 * area)
  samples.forEach(({ width: w, height: h, data }, i) => {
    if (w !== width || h !== width || !(data instanceof Uint8ClampedArray) || data.length !== area * 4) {
      throw Error('Expected 224x224 RGBA ImageData')
    }
    for (let c = 0; c < 3; c++) {
      const offset = (i * 3 + c) * area
      for (let p = 0; p < area; p++) {
        const pixel = Math.fround(data[4 * p + c] / 255)
        batch[offset + p] = Math.fround(pixel - mean[c]) / std[c]
      }
    }
  })
  return batch
}

// Each prompt has a unit vector. Take the best prompt per class *per frame*,
// then average across frames and count individual frame wins for the leader.
export function classifyClipFeatures(features, { names, vectors }) {
  const n = features.length / dim
  const totals = new Float32Array(labels.length), wins = new Uint8Array(labels.length)
  for (let i = 0; i < n; i++) {
    const row = features.subarray(i * dim, (i + 1) * dim)
    const norm = Math.max(Math.hypot(...row), 1e-9)
    const best = new Float32Array(labels.length).fill(-Infinity)
    vectors.forEach((vector, j) => {
      let dot = 0
      for (let k = 0; k < dim; k++) dot += row[k] * vector[k]
      const c = labels.indexOf(names[j])
      best[c] = Math.max(best[c], dot / norm)
    })
    let winner = 0
    best.forEach((score, c) => {
      if (!Number.isFinite(score)) throw Error('Invalid CLIP output')
      totals[c] += score
      if (score > best[winner]) winner = c
    })
    wins[winner]++
  }
  const means = totals.map(sum => sum / n)
  const [first, second] = labels.map((_, i) => i).sort((a, b) => means[b] - means[a] || b - a)
  const top = labels[first], runner = labels[second], votes = wins[first]
  const gap = Math.fround(means[first] - means[second])
  return { label: gap >= .009 && votes >= 4 ? top : 'unknown', top, runner,
    margin: Number(gap.toFixed(5)), votes, n }
}

// Optional exercise prompts share the same image embedding with equipment.
// The older gear-only installation remains usable when this file is absent.
export function motionFeatures(features,text){
  const n=features.length/dim
  if(text?.version!==1||!Array.isArray(text.names)||text.names.length!==31||
    !Array.isArray(text.vectors)||text.vectors.length!==31||
    !text.names.every(id=>typeof id==='string'&&/^[a-zA-Z]+$/.test(id))||
    new Set(text.names).size!==31||!Number.isInteger(n)||n<4||n>7)return null
  const scores=Object.fromEntries(text.names.map(id=>[id,0]))
  for(let j=0;j<31;j++){
    const v=text.vectors[j]
    if(!Array.isArray(v)||v.length!==dim||!v.every(Number.isFinite)||Math.abs(Math.hypot(...v)-1)>.001)return null
  }
  for(let i=0;i<n;i++){
    const row=features.subarray(i*dim,(i+1)*dim)
    const norm=Math.hypot(...row)
    if(!(norm>1e-9&&Number.isFinite(norm)))return null
    for(const [j,id] of text.names.entries()){
      const v=text.vectors[j]
      let dot=0
      for(let k=0;k<dim;k++)dot+=row[k]*v[k]
      scores[id]+=dot/norm/n
    }
  }
  return {scores,n}
}

let startup
async function openClip() {
  const root = new URL('./gear-local/', location.href)
  const get = async path => {
    const response = await fetch(new URL(path, root), { mode: 'same-origin', redirect: 'error' })
    if (!response.ok) throw Error('Local CLIP assets unavailable')
    return response
  }
  // Probe the small JSON first. Standard installations do not contain the model.
  const text = validateClipText(await (await get('text.json')).json())
  const ort = await import(new URL('ort.wasm.min.mjs', root).href)
  ort.env.wasm.wasmPaths = root.href
  ort.env.wasm.numThreads = 1
  ort.env.wasm.proxy = true // ONNX Runtime's same-origin worker keeps WASM off the UI thread.
  const bytes = new Uint8Array(await (await get('vision.onnx')).arrayBuffer())
  // Reject stale quantized installations and incomplete downloads before WASM setup.
  if (bytes.byteLength !== 351685709) throw Error('Expected FP32 CLIP model')
  const session = await ort.InferenceSession.create(bytes, { executionProviders: ['wasm'] })
  const motion=await get('motion.json').then(response=>response.json()).catch(()=>null)
  return { session, text, ort, motion }
}

async function infer(samples) {
  const { session, text, ort, motion } = await (startup ??= openClip().catch(error => {
    startup = undefined
    throw error
  }))
  const pixels = new ort.Tensor('float32', clipPixels(samples), [samples.length, 3, width, width])
  const { image_embeds: features } = await session.run({ pixel_values: pixels })
  if (features.data.length !== samples.length * dim) throw Error('Unexpected CLIP shape')
  return {category:classifyClipFeatures(features.data,text),motionVisual:motionFeatures(features.data,motion)}
}

export async function classifyFrameSet(samples) {
  if (!Array.isArray(samples) || samples.length > 7) return null
  if (samples.length < 4) return {motionVisual:null,category:{
    label: 'unknown', top: 'unknown', runner: 'unknown', margin: 0, votes: 0, n: samples.length
  }}
  let timer
  try {
    // A missing optional installation or stalled worker must not break pose analysis.
    const timeout = new Promise(resolve => { timer = setTimeout(() => resolve(null), 20000) })
    return await Promise.race([infer(samples), timeout])
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

export async function classifyEquipment(samples){
  return (await classifyFrameSet(samples))?.category??null
}
