import assert from 'node:assert/strict'
import { encodeRecord, decodeRecord, csv } from '../../src/records.js'
import { analyze } from '../../src/exercises.js'

const points = () => Array.from({length: 33}, (_, i) => ({
    x: (i - 2) / 33, y: i / 23, z: -(i + 1) / 47, visibility: 0.95,
}))
const frame = t => ({t, p:points(), w:points()})
const d = {
    name:'周日深蹲.mp4', exercise:'squat', fps:15, aspect:16/9,
    frames:[frame(135), {t:135+1/15,p:null,w:null}, frame(135+2/15)],
}
const appState = {
    ...d, stats:analyze(d.frames,'squat'), video:'blob:private', url:'blob:private',
    get dummy() { throw new Error('Unrelated UI state should not be serialized') },
}
const text = encodeRecord(appState)
assert.equal(JSON.parse(text).kind, 'motion-studio')
assert.equal(JSON.parse(text).version, 1)
assert(!text.includes('private') && !text.includes('stats'))
assert.deepEqual(decodeRecord(text), d)
assert.deepEqual(decodeRecord('\uFEFF'+text), d)
assert.deepEqual(decodeRecord(encodeRecord({...d,frames:[frame(0),{t:1}]})).frames.at(-1),{t:1,p:null,w:null})
for (const fps of [8,15,24]) for (const exercise of ['squat','curl','raise','free'])
    assert.deepEqual(decodeRecord(encodeRecord({...d,exercise,fps})),{...d,exercise,fps})
for (const bad of ['', '{}', 'undefined', 'null', null, '[]', '{}{}']) assert.throws(() => decodeRecord(bad), /[\u4e00-\u9fff]/)
for (const update of [
    {kind:'invalid'}, {version:2}, {exercise:'invalid'}, {name:''}, {fps:20}, {aspect:0}, {aspect:'1'},
    {frames:[]}, {frames:[null]}, {frames:[frame(-1)]}, {frames:[frame(5),frame(5)]},
    {frames:[frame(8),frame(7)]}, {frames:[frame(200),frame(260.001)]},
    {frames:[{t:0,p:null,w:null}]}, {frames:[{t:0,p:points(),w:null}]},
    {frames:[{t:0,p:points().slice(1),w:points()}]},
    {frames:[{t:0,p:points(),w:points().fill(null)}]},
    {frames:[{t:0,p:points(),w:points().fill({x:0,y:0,z:0,visibility:1.1})}]},
    {frames:[{t:0,p:points(),w:points().fill({x:0,y:0,z:'0',visibility:1})}]},
]) {
    assert.throws(() => decodeRecord(JSON.stringify({...JSON.parse(text), ...update})), /[\u4e00-\u9fff]/)
}
const max = Array.from({length:1441},(_,i)=>({t:300+i/24,p:null,w:null}))
max[0] = frame(300)
assert.equal(decodeRecord(encodeRecord({...d, fps:24,frames:max})).frames.length,1441)
assert.throws(()=>encodeRecord({...d, fps:24,frames:[...max,frame(361)]}),/1441/)
assert.throws(()=>encodeRecord({...d,frames:[{t:NaN}]}), /时间/)

const exported=csv(appState)
assert(exported.startsWith('\uFEFF'))
const rows=exported.trim().split('\r\n').map(s=>s.split(','))
assert.equal(rows.length,4)
assert(rows.every(x=>x.length === 6+33*7))
assert.equal(rows[0][6], 'mp00_world_x_m')
assert.equal(rows[0].at(-1), 'mp32_image_visibility')
assert.equal(rows[1][1], '135')
assert.equal(Number(rows[1][6]), d.frames[0].w[0].x)
assert.equal(rows[2][2], '')
assert(rows[2].slice(6).every(x=>!x))
const partial=csv({frames:[{t:0,w:[{x:1,y:2}],p:[{y:2}]}]})
assert(!partial.includes('undefined') && !partial.includes('NaN'))
const sim=csv({frames:[{t:0},{t:1}],stats:{angle:[6,100],phase:[0,1],phases:['站立','蹲底'],reps:[0,0]},
    sim:{force:{vas_int_r:[5,1000],soleus_r:[4,2]}}})
assert(sim.includes('vas_int_r_N,soleus_r_N\r\n'))
assert(sim.endsWith('2,1,100,蹲底,0,,1000,2\r\n'))
assert(!sim.includes('mp00'))
assert(csv({frames:[{t:0}],stats:{phase:['=BAD()']}}).includes("'=BAD()"))
console.log('Motion records: metadata, timestamps, schema errors, nulls, dimensions, boundaries, CSV and privacy checks passed.')
