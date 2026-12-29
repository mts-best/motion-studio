// node activity/predict.mjs build/angles.json build/estimates.csv
import fs from 'node:fs'
import {predictActivity} from '../src/activity.js'

const [input,output]=process.argv.slice(2)
if(!input||!output?.endsWith('.csv'))throw Error('Specify input angles JSON and output .csv')
const {time,knee}=JSON.parse(fs.readFileSync(input,'utf8').replace(/^\uFEFF/,''))
const prediction=predictActivity(time,knee)
if(!prediction)throw Error('Need continuous, well-sampled knee angles in degrees covering a full squat.')
const lines=['time_s,knee_flexion_deg,vl_estimated_relative_envelope,vm_estimated_relative_envelope']
time.forEach((t,i)=>lines.push([t,knee[i],prediction.vl[i],prediction.vm[i]].join(',')))
fs.writeFileSync(output,lines.join('\n')+'\n')
console.log('Estimated relative envelopes for',time.length,'samples. No measured EMG or force.')
