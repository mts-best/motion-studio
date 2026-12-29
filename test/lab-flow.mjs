// End-to-end registration on disposable local history. No remotes are contacted.
import {execFileSync} from 'node:child_process'
import {mkdtempSync,readFileSync,writeFileSync,cpSync,mkdirSync,existsSync} from 'node:fs'
import {join} from 'node:path'
import assert from 'node:assert/strict'
import {root} from '../lab/core.mjs'

const tmp=join(root,'build')
mkdirSync(tmp,{recursive:true})
const base=mkdtempSync(join(tmp,'lab-flow-'))
const cwd=join(base,'repo')
const run=(cmd,args,dir=cwd)=>execFileSync(cmd,args,{cwd:dir,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim()
const git=(...args)=>run('git',args)
const cli=(...args)=>run(process.execPath,['lab/index.mjs',...args])
const save=(f,s)=>writeFileSync(join(cwd,f),s+'\n')
const read=f=>readFileSync(join(cwd,f),'utf8')
const commit=msg=>git('-c','user.name=Lab Test','-c','user.email=lab@example.invalid','commit','-qm',msg)
try{
  run('git',['clone','-q','--local','--no-checkout',root,cwd],base)
  git('remote','remove','origin')
  git('sparse-checkout','init','--cone')
  git('sparse-checkout','set','docs','src','lab','test/real-video')
  git('checkout','-q','HEAD')
  cpSync(join(root,'lab'),join(cwd,'lab'),{recursive:true})
  for(const file of ['development-tree.md','tech-tree.svg'])cpSync(join(root,'docs',file),join(cwd,'docs',file))
  git('add','--','lab','docs/tech-tree.svg','docs/development-tree.md')
  if(git('diff','--cached','--name-only'))commit('Freeze the test registry')
  const old=git('rev-parse','HEAD')
  cli('branch','algo','sample-v2')
  assert.equal(git('branch','--show-current'),'algo/sample-v2')
  save('src/lab-test.js','export const enabled = true')
  const sample={id:'example',exercise:'squat',mode:'reps',url:'https://example.invalid/sample',offset:1,stop:2,frames:15,expected:1}
  save('test/real-video/example.json',JSON.stringify([sample]))
  save('docs/example.csv','id,frames,predicted\nexample,15,1')
  git('add','--','src/lab-test.js','test/real-video/example.json','docs/example.csv')
  commit('Test fixtures only')
  cli('add-algo','sample-v2','mp33-v1','HEAD','测试候选','src/lab-test.js')
  cli('add-data','newtest','-','HEAD','test/real-video/example.json')
  cli('add-run','r-test','newtest','sample-v2','HEAD','docs/example.csv','predicted')
  cli('default','newtest','sample-v2')
  const r=JSON.parse(read('lab/registry.json'))
  assert.deepEqual(r.defaults,{data:'newtest',algorithm:'sample-v2'})
  assert.equal(r.runs.at(-1).id,'r-test')
  assert.match(cli('check',old),/Verified/)
  assert(existsSync(join(base,'outputs/motion-studio-v6/exploration.html')))
  const before=read('lab/registry.json')
  assert.throws(()=>cli('add-data','newtest','-','HEAD','test/real-video/example.json'))
  assert.throws(()=>cli('add-run','r-bad','real61-v1','sample-v2','HEAD','docs/example.csv','predicted'))
  assert.throws(()=>cli('compare','r-test','r61-mp33'))
  assert.equal(before,read('lab/registry.json'))
  console.log('Disposable Git workflow passed: branch, add-algo, add-data, add-run, default, check and protected history.')
}catch(e){
  console.error(e.stderr||e.message)
  process.exitCode=1
}
