// Run after: python equipment/recognize.py --fetch --export-text build/equip/text-fp32.json
// No change to package.json, node_modules or the normal application build.
import { execFileSync, execSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, copyFileSync, mkdirSync, readFileSync, unlinkSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { validateClipText } from '../src/gear-clip.js'

const input = new URL('../build/equip/', import.meta.url)
const output = new URL('../public/gear-local/', import.meta.url)
const model = new URL('model/vision_model.onnx', input)
const text = new URL('text-fp32.json', input)
const version = '1.23.2'
const integrity = 'T09JUtMn+CZLk3mFwqiH0lgQf+4S7+oYHHtk6uhaYAAJI95bTcKi5bOOZYwORXfS/RLZCjDDEXGWIuOCAFlEjg=='
const archive = 'onnxruntime-web-' + version + '.tgz'
const files = ['ort.wasm.min.mjs', 'ort-wasm-simd-threaded.mjs', 'ort-wasm-simd-threaded.wasm']

validateClipText(JSON.parse(readFileSync(text, 'utf8')))
if (createHash('sha256').update(readFileSync(model)).digest('hex') !==
    'fd6e1402a588279d1723c7534d4bcba5bc0b14b47dfab0e46f8c47b8270d7d40') {
  throw Error('Invalid FP32 CLIP vision model. See equipment/recognize.py --fetch.')
}

mkdirSync(output, { recursive: true })
const options = { cwd: fileURLToPath(output), windowsHide: true, stdio: 'inherit' }
// Fixed package spec only. npm pack uses the local npm cache when available.
execSync('npm pack --ignore-scripts --prefer-offline --silent onnxruntime-web@' + version, options)
try {
  const bytes = readFileSync(new URL(archive, output))
  if (createHash('sha512').update(bytes).digest('base64') !== integrity) throw Error('Invalid ONNX Runtime archive')
  execFileSync('tar', ['-xf', archive, '--strip-components=2', ...files.map(f => 'package/dist/' + f)], options)
} finally {
  unlinkSync(new URL(archive, output))
}
copyFileSync(model, new URL('vision.onnx', output))
copyFileSync(text, new URL('text.json', output))
const motion = new URL('motion.json',input)
if(existsSync(motion)){
  copyFileSync(motion,new URL('motion.json',output))
  console.log('Installed 31 local exercise prompts.')
}else console.log('Run python lab/recognition/visual.py before setup-web for optional motion classification.')
console.log('Installed optional FP32 CLIP vision model and ONNX Runtime Web ' + version + ' under public/gear-local/.')
