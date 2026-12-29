const fs=require('node:fs'),path=require('node:path'),esbuild=require('esbuild')
const root=path.resolve(__dirname,'..')
const read=p=>fs.readFileSync(path.join(root,p),'utf8').replace(/^\uFEFF/,'')
const json=p=>JSON.parse(read(p))
const html=read('comparison/view.html')
const code=esbuild.buildSync({absWorkingDir:root,entryPoints:['src/compare.js'],bundle:true,format:'iife',write:false,target:'es2022',minify:true,legalComments:'inline'}).outputFiles[0].text
const extra={profile:json('calibration/profile.json'),allocation:json('biomechanics/allocation.json'),license:read('public/assets/three-LICENSE.txt')}
const timeline=json('public/assets/squat-record.json')
if(extra.allocation.rows.length!==timeline.frames.length)throw Error('Allocation frame count mismatch')
fs.writeFileSync(path.join(root,'public/assets/v2.json'),JSON.stringify(extra))
fs.writeFileSync(path.join(root,'public/squat-v2.html'),html)
fs.writeFileSync(path.join(root,'public/compare.js'),code)
if(process.argv.includes('--offline')){
  const save=process.argv[process.argv.indexOf('--offline')+1]
  if(!save||!save.endsWith('.html'))throw Error('Pass an output path ending in .html')
  const base64=p=>fs.readFileSync(path.join(root,'public/assets',p)).toString('base64')
  const study=json('public/assets/analysis.json')
  study.cases={'20':study.cases['20']}
  const packageData={...extra,study,record:timeline,glb:base64('body.glb'),mp4:base64('squat.mp4')}
  const inline=(x)=>x.replace(/<\/script/gi,'<\\/script')
  const page=process.argv.includes('--activity')?html.replace('<body>','<body data-start="activity">'):html
  const artifact=page.replace('<script type="module" src="./compare.js"></script>',()=>'<script>window.bundle='+inline(JSON.stringify(packageData))+';</script><script>'+inline(code)+'</script>')
  fs.mkdirSync(path.dirname(save),{recursive:true});fs.writeFileSync(save,artifact)
  console.log('Offline HTML',save,fs.statSync(save).size)
}
