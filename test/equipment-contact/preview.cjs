// node test/equipment-contact/preview.cjs [--clip]
// Needs Chrome, playwright-core and a free loopback port 8787.
// --clip requires the optional classifier to produce a decision, including abstentions.
const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
const {readFileSync,mkdirSync}=require('node:fs')
const {resolve}=require('node:path')
const {spawn}=require('node:child_process')
const {createHash}=require('node:crypto')
const root=resolve(__dirname,'../..'),origin='http://127.0.0.1:8787'
const marks=readFileSync(resolve(__dirname,'marks.csv'),'utf8').trim().split(/\r?\n/).slice(1).map(s=>s.split(','))
const sha=b=>createHash('sha256').update(b).digest('hex')
const clip=process.argv.includes('--clip')

async function exported(page,kind){
  await page.click('#export')
  const [download]=await Promise.all([page.waitForEvent('download'),page.click('#'+kind)])
  try{
    const bytes=[]
    for await(const part of await download.createReadStream())bytes.push(part)
    return Buffer.concat(bytes)
  }finally{
    await download.delete()
  }
}

async function check(page,name){
  const squat=name==='squat'
  const by=id=>page.locator('#'+id)
  const text=id=>by(id).innerText()
  const pressed=id=>by(id).getAttribute('aria-pressed')
  await page.goto(origin+'/?import='+(squat?'backSquat':name))
  await page.locator('#upload[open]').waitFor()
  await by('file').setInputFiles({name:'sample.mp4',mimeType:'video/mp4',
    buffer:readFileSync(resolve(root,'public/assets/'+name+'.mp4'))})
  await page.waitForFunction(()=>!document.querySelector('#run').disabled)
  assert.equal(await by('activity').inputValue(),squat?'backSquat':name)
  await by('fps').selectOption('15')
  const n=Math.ceil(15*Number(await by('end').inputValue())-1e-8)
  await by('run').click()
  await page.waitForFunction(()=>!document.querySelector('#upload').open||!document.querySelector('#run').disabled,null,{timeout:180000})
  assert.equal(await by('upload').isVisible(),false,'Video analysis failed')
  await by('scrub').press('End')
  const label=await text('equipmentLabel'),info=await text('equipmentInfo')
  assert.match(label,clip?/^器材候选/:/^器材分类未加载/)
  const line=info.match(/杆轴候选 (\d+)\/(\d+) 帧。短时补腕 (\d+)、深度修正 (\d+)/)
  assert.equal(!!line,squat,info)
  if(line)assert.equal(+line[2],n)
  const suggested=!!line&&(Number(line[3])+Number(line[4])>0)
  for(const id of ['equipmentNext','equipmentPreview'])assert.equal(await by(id).isVisible(),suggested)

  // Read pixels of the transparent overlay, never the underlying video.
  const gold=[]
  for(const [,f] of marks.filter(r=>r[0]===name)){
    await by('scrub').fill(f)
    const seen=await by('overlay').evaluate(c=>{
      const pixels=c.getContext('2d').getImageData(0,0,c.width,c.height).data
      for(let i=0;i<pixels.length;i+=4)
        if(pixels[i]===255&&pixels[i+1]===209&&pixels[i+2]===100&&pixels[i+3]===255)return true
      return false
    })
    assert.equal(seen,/有杆线|原值显示/.test(await text('equipmentStatus')),name+' overlay '+f)
    if(seen)gold.push(+f)
  }
  assert.equal(gold.length>0,squat)
  if(suggested)await by('equipmentNext').click()
  else if(squat)await by('scrub').fill(String(gold[0]))
  const frame=Number(await by('scrub').inputValue())
  if(!suggested&&squat)assert.equal(frame,gold[0])
  await page.waitForFunction(i=>{
    const v=document.querySelector('#frame video')
    return v.paused&&!v.seeking&&Math.abs(v.currentTime-i/15)<.001
  },frame)
  const states=[]
  async function snapshot(bar,preview){
    assert.equal(await pressed('bar'),String(bar))
    assert.equal(await pressed('equipmentPreview'),String(preview))
    if(suggested)assert.match(await text('equipmentStatus'),preview?/^修正预览/:/^原值显示/)
    const csv=await exported(page,'csv'),json=await exported(page,'json')
    const record=JSON.parse(json)
    assert.equal(record.bar,bar?true:undefined)
    delete record.bar // manual back-bar is a saved option, not a landmark
    assert.equal(record.exercise,name)
    assert.equal(record.fps,15)
    assert.equal(record.frames.length,n)
    const rows=csv.toString().trim().split(/\r?\n/).slice(1).map(r=>r.split(',',6))
    assert.equal(rows.length,n)
    assert(rows.every((r,i)=>Math.abs(+r[1]-i/15)<.0001&&record.frames[i].t===i/15))
    const reps=+rows.at(-1)[4],row=rows[frame]
    assert.equal(await text('count'),'完成 '+row[4]+' / '+reps+' 次')
    assert.equal(await text('metricVal'),row[2]===''?'—':Number(row[2]).toFixed(1)+'°')
    assert.equal(await by('scrub').inputValue(),String(frame))
    assert.equal(await text('equipmentLabel'),label)
    assert.equal(await text('equipmentInfo'),info)
    assert(await page.locator('#frame video').evaluate((v,t)=>v.paused&&!v.seeking&&Math.abs(v.currentTime-t)<.001,frame/15))
    const data={csv:sha(csv),record:sha(JSON.stringify(record)),reps}
    if(states.length)assert.deepEqual(data,states[0].data)
    if(squat){
      await by('toast').waitFor({state:'hidden'})
      await by('reset').click()
      await by('reset').blur()
    }
    states.push({data,json:sha(json),view:squat?sha(await by('vis').screenshot()):null})
  }
  await snapshot(squat,false)
  if(squat){
    if(suggested){
      await by('equipmentPreview').click()
      assert.match(await text('toast'),/请先关闭背杠固定/)
      assert.equal(await pressed('equipmentPreview'),'false')
    }
    await by('bar').click()
    await snapshot(false,false)
    assert.notEqual(states[0].view,states[1].view,'Manual grip had no visible effect on the 3D canvas')
    if(suggested){
      for(const on of [true,false]){
        await by('equipmentPreview').click()
        await snapshot(false,on)
        assert.equal(states.at(-1).json,states[1].json)
      }
    }
    await by('bar').click()
    await snapshot(true,false)
    assert.equal(states.at(-1).json,states[0].json)
    console.log('Same 3D canvas after re-enabling manual grip:',states.at(-1).view===states[0].view)
  }
  console.log(JSON.stringify({name,n,label,info,gold,frame,reps:states[0].data.reps,
    time_s:+(frame/15).toFixed(4),preview:suggested?'on/off':'hidden',exportPairs:states.length}))
}

async function run(){
  const downloadsPath=resolve(root,'build/preview18')
  mkdirSync(downloadsPath,{recursive:true})
  const server=spawn(process.execPath,['server.cjs'],{cwd:root,windowsHide:true})
  let browser
  try{
    await new Promise((ok,fail)=>{
      server.stdout.once('data',ok)
      server.once('error',fail)
      server.once('exit',()=>fail(Error('Use a free localhost port 8787')))
    })
    browser=await chromium.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{channel:'chrome'}),
      headless:true,downloadsPath,args:['--enable-unsafe-swiftshader','--disable-background-networking']})
    console.log('Chrome',browser.version(),'CLIP',clip)
    const page=await browser.newPage({viewport:{width:1450,height:950},acceptDownloads:true})
    await page.route('**/*',r=>{
      const url=new URL(r.request().url())
      if(url.origin!==origin)return r.abort()
      if(!clip&&url.pathname.startsWith('/gear-local/'))return r.fulfill({status:404})
      return r.continue()
    })
    const errors=[]
    page.on('pageerror',e=>errors.push(e.name))
    for(const name of ['squat','curl','raise'])await check(page,name)
    assert.deepEqual(errors,[])
  }finally{
    server.kill()
    await browser?.close()
  }
}
run().catch(e=>{console.error(e.name,e.message);process.exitCode=1})
