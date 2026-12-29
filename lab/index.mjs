import {existsSync,mkdirSync,readFileSync,writeFileSync,renameSync} from 'node:fs'
import {dirname,join} from 'node:path'
import assert from 'node:assert/strict'
import {errorLine} from './errors.mjs'
import {renderTech} from './tech.mjs'
import {compare,evaluate,git,loadRegistry,protect,root} from './core.mjs'
import {renderHTML,renderMarkdown} from './render.mjs'

const help=`npm run lab -- tree
npm run lab -- compare <left-run> <right-run>
npm run lab -- check [base-commit]
npm run lab -- build
npm run lab -- tags [--create]
npm run lab -- branch <algo|data> <new-id>
npm run lab -- add-data <id> <parent|-> <commit> <manifest.json> [...]
npm run lab -- add-algo <id> <parent|-> <commit> "<title>" [new-code-path ...]
npm run lab -- add-run <id> <data> <algorithm> <commit> <public.csv> <column>
npm run lab -- default <data> <algorithm>`
const markdown=join(root,'docs/development-tree.md')
const html=join(root,'../outputs/motion-studio-v6/development.html')
const json=join(root,'lab/registry.json')
const versions=loadRegistry()
const registry=structuredClone(versions)
const sha=ref=>{
  assert(/^(?:[a-f0-9]{7,40}|HEAD)$/.test(ref),'Use HEAD or a commit hash')
  return git('rev-parse','--verify',ref+'^{commit}')
}
const write=(path,content)=>{
  mkdirSync(dirname(path),{recursive:true})
  const tmp=path+'.tmp-'+process.pid
  writeFileSync(tmp,content,{flag:'wx'})
  renameSync(tmp,path)
}
function build(tree){
  write(markdown,renderMarkdown(tree))
  write(join(root,'docs/tech-tree.svg'),renderTech(tree))
  write(html,renderHTML(tree))
  console.log('Updated docs/development-tree.md and ../outputs/motion-studio-v6/development.html')
}
function add(args,cmd){
  const [id,ancestor,ref,...rest]=args
  const parent=ancestor==='-'?null:ancestor
  let kind,item
  if(cmd==='add-data'){
    kind='datasets'
    item={id,parent,sha:sha(ref),files:rest,digest:null}
  }else if(cmd==='add-algo'){
    kind='algorithms'
    const inherited=registry.algorithms.find(a=>a.id===parent)?.files??[]
    item={id,parent,sha:sha(ref),files:[...inherited,...rest.slice(1)],title:rest[0],status:'experiment',digest:null}
  }else{
    assert.equal(args.length,6,help)
    const [id,data,algorithm,commit,file,column]=args
    kind='runs'
    item={id,data,algorithm,sha:sha(commit),file,column,digest:null}
  }
  registry[kind].push(item)
  const {tree}=evaluate(registry,id)
  const row=tree[kind].at(-1)
  item.digest=row.digest
  if(kind!=='runs')assert(!versions[kind].some(r=>r.digest===item.digest),'Unchanged content already registered')
  if(kind==='runs')assert(!versions.runs.some(r=>r.data===item.data&&r.algorithm===item.algorithm&&r.digest===item.digest),'Run already registered')
}
function historical(base){
  if(!base||/^0+$/.test(base))return
  const rev=sha(base)
  if(git('ls-tree',rev,'--','lab/registry.json')){
    const before=JSON.parse(git('show',rev+':lab/registry.json'))
    protect(before,registry)
  }
}
function tags(tree,create){
  const pending=[]
  const known=new Map(git('for-each-ref','--format=%(refname:short) %(objectname) %(*objectname)','refs/tags/ms/').split('\n').map(line=>{
    const [name,oid,peeled]=line.split(' ')
    return [name,peeled||oid]
  }))
  for(const [scope,items] of [['data',tree.datasets],['algo',tree.algorithms],['run',tree.runs]]){
    for(const item of items){
      const name='ms/'+scope+'/'+item.id
      const old=known.get(name)
      if(old)assert.equal(old,item.sha,'Conflicting tag '+name)
      else pending.push({name,item})
      console.log(old?'ok':create?'new':'plan',name,item.sha.slice(0,10))
    }
  }
  if(create)for(const {name,item} of pending){
    git('tag','-a',name,item.sha,'-m',item.id+'  SHA-256 '+item.digest)
  }
}
function show(tree){
  const branch=(rows,parent=null,prefix='')=>{
    const children=rows.filter(x=>x.parent===parent)
    children.forEach((x,i)=>{
      const last=i===children.length-1
      const label=x.title??(x.clips+' 段 · '+x.frames+' 帧')
      const selected=Object.values(tree.defaults).includes(x.id)
      console.log(prefix+(last?'└─ ':'├─ ')+x.id+(selected?' *':'')+'  '+label+'  '+x.sha.slice(0,9))
      branch(rows,x.id,prefix+(last?'   ':'│  '))
    })
  }
  console.log('数据版本')
  branch(tree.datasets)
  console.log('算法版本')
  branch(tree.algorithms)
  const display=m=>m.n?m.pass+'/'+m.n:'—'
  console.table(tree.runs.filter(r=>!r.metrics.kind).map(({id,data,algorithm,metrics:m})=>({id,data,algorithm,
    '计次':display(m.reps),'计时':display(m.hold),'反例':display(m.negative),'复核':m.review})))
  for(const r of tree.runs)if(r.metrics.kind)console.log(r.id,r.metrics.title,(r.metrics.notes??errorLine(r.metrics)).join(' · '))
}
function main([cmd='tree',...args]){
  if(['--help','help','-h'].includes(cmd))return console.log(help)
  if(cmd==='branch'){
    const [type,id]=args
    assert(args.length===2&&['algo','data'].includes(type)&&/^[a-z][a-z0-9-]{1,55}$/.test(id),help)
    assert(![...versions.datasets,...versions.algorithms,...versions.runs].some(x=>x.id===id),'Version ID already exists')
    assert.equal(git('status','--porcelain'),'','Commit or stash your changes before branching')
    const name=type+'/'+id
    git('switch','-c',name)
    return console.log('Created '+name+' from '+sha('HEAD'))
  }
  if(['add-data','add-algo','add-run','default'].includes(cmd)){
    evaluate(versions)
    if(cmd==='default'){
      assert.equal(args.length,2)
      const [data,algorithm]=args
      registry.defaults={data,algorithm}
      for(const a of registry.algorithms)a.status=a.id===algorithm?'default':a.status==='default'?'historical':a.status
    }else add(args,cmd)
    protect(versions,registry)
    const {tree}=evaluate(registry)
    write(json,JSON.stringify(registry,null,2)+'\n')
    build(tree)
    return show(tree)
  }
  const result=evaluate(registry),{tree}=result
  switch(cmd){
    case 'tree':return show(tree)
    case 'build':return build(tree)
    case 'check':{
      historical(args[0]||'HEAD')
      assert(existsSync(markdown)&&readFileSync(markdown,'utf8').replaceAll('\r\n','\n')===renderMarkdown(tree),
        'Outdated tree. Run npm run lab -- build')
      assert.equal(readFileSync(join(root,'docs/tech-tree.svg'),'utf8').replaceAll('\r\n','\n'),renderTech(tree),'Stale tech tree')
      console.log('Verified',tree.datasets.length,'datasets,',tree.algorithms.length,'algorithms,',tree.runs.length,'runs')
      break
    }
    case 'compare':{
      assert.equal(args.length,2,help)
      const diff=compare(result,...args)
      const rows=args.map(id=>tree.runs.find(x=>x.id===id))
      for(const [key,label] of [['reps','计次'],['hold','计时'],['negative','反例']]){
        const show=m=>!m.n?'无样本':m.pass+'/'+m.n+'  MAE '+(m.mae?.toFixed(4)??'—')+'  拒判 '+m.refused
        console.log(label,rows.map(x=>show(x.metrics[key])).join(' → '))
        console.log(JSON.stringify(diff[key]))
      }
      break
    }
    case 'tags':return tags(tree,args[0]==='--create')
    default:throw Error(help)
  }
}
try{main(process.argv.slice(2))}catch(error){
  console.error('lab:',error.message.split('\n').slice(0,7).join('\n'))
  process.exitCode=1
}
