// node test/motion-recognition-31/browser.cjs [--clip] [--hold]
// Exercises the shipped page in Chrome. Only file bytes and opaque names enter the picker.
const assert=require('node:assert/strict')
const {spawn}=require('node:child_process')
const {createHash}=require('node:crypto')
const {readFileSync,mkdirSync}=require('node:fs')
const {resolve}=require('node:path')
const {chromium}=require('playwright-core')
const root=resolve(__dirname,'../..'),origin='http://127.0.0.1:8787'
const emit=row=>console.log(JSON.stringify(row))
const files={a:'curl',b:'squat',c:'raise'}
const visual=process.argv.includes('--clip')
const holdTest=process.argv.includes('--hold')

function holdInput(){
  let source,buffer
  try{
    const manifest=JSON.parse(readFileSync(resolve(root,'build/frozen19/manifest.json'),'utf8').replace(/^\uFEFF/,''))
    source=(Array.isArray(manifest)?manifest:manifest.cases).find(x=>x.id==='x5395c0af')
    buffer=readFileSync(resolve(root,'build/frozen19',source.file))
  }catch{throw Error('Missing local hold fixture')}
  const {start,end,fps=15,sha256}=source
  assert.deepEqual([start,end,fps],[11,21,15])
  assert(createHash('sha256').update(buffer).digest('hex')===String(sha256).toLowerCase(),'Hold source digest mismatch')
  return {start,end,buffer}
}

async function download(page,id){
  await page.click('#export')
  const [file]=await Promise.all([page.waitForEvent('download'),page.click('#'+id)])
  try{
    const chunks=[]
    for await(const chunk of await file.createReadStream())chunks.push(chunk)
    return Buffer.concat(chunks)
  }finally{await file.delete()}
}

async function audit(page){
  let models
  page.on('request',request=>{
    const path=new URL(request.url()).pathname
    if(path==='/gear-local/vision.onnx')models.vision++
    if(path==='/gear-local/motion.json')models.motion++
  })
  const by=id=>page.locator('#'+id)
  const click=id=>by(id).click()
  const value=id=>by(id).inputValue()
  const choices=page.locator('#motionChoices button')
  const clips=page.locator('#clips .clip')
  const ready=()=>page.waitForFunction(()=>!document.querySelector('#run').disabled)
  const inactive=async(id='auto')=>{
    assert.equal(await value('activity'),id)
    if(id==='auto')assert(await by('gearField').isHidden())
    assert.equal(await choices.count(),0)
    assert(await by('motionResult').isHidden())
    assert(await by('rerank').isHidden())
  }
  const open=async(template='')=>{
    models={vision:0,motion:0}
    await page.goto(origin+(template?'/?import='+template:'/'))
    await by('loading').waitFor({state:'hidden'})
    if(!template){
      await page.click('#library [data-id="raise"]')
      await click('import')
    }
    await by('upload').waitFor()
    await inactive(template||'auto')
    // Observe UI transitions and seeks without replacing any application function.
    await page.evaluate(()=>{
      const trace=window.audit={runs:0,results:0,seeks:0}
      const observer=new MutationObserver(changes=>{
        for(const [i,r] of changes.entries()){
          const next=changes.slice(i+1).find(x=>x.target===r.target)
          const visible=next?next.oldValue===null:!r.target.hidden
          if(r.oldValue!==null&&visible)trace[r.target.id==='progress'?'runs':'results']++
        }
      })
      for(const id of ['progress','motionResult'])observer.observe(document.getElementById(id),
        {attributes:true,attributeFilter:['hidden'],attributeOldValue:true})
      document.addEventListener('seeked',e=>{if(e.target.closest('#preview'))trace.seeks++},true)
    })
  }
  const trace=async()=>({...await page.evaluate(()=>window.audit),...models})
  const main=()=>page.evaluate(()=>['title','source','count','metric','metricVal','phase','clips','muscleRows','equipmentLabel']
    .map(id=>document.getElementById(id).textContent))
  async function choose(id,template='auto',fixture=null){
    await by('file').setInputFiles({name:id+'.mp4',mimeType:'video/mp4',
      buffer:fixture?.buffer??readFileSync(resolve(root,'public/assets/'+files[id]+'.mp4'))})
    await ready()
    await inactive(template)
    assert.equal(await value('fps'),'15')
    assert.equal(await value('start'),'0')
    assert((await by('filename').innerText()).startsWith(id+'.mp4'))
    if(fixture){
      await by('start').fill(String(fixture.start))
      await by('end').fill(String(fixture.end))
      return Math.ceil((fixture.end-fixture.start)*15-1e-8)
    }
    return Math.ceil(Number(await value('end'))*15-1e-8)
  }
  async function begin(){
    await click('run')
    await page.waitForFunction(()=>{
      const p=document.getElementById('progress')
      return !p.hidden&&p.value>0&&p.value<1
    })
  }
  async function readChoices(image){
    assert.equal(await value('activity'),'auto')
    assert.equal(await page.locator('#motionChoices [aria-pressed="true"]').count(),0)
    assert(await by('run').isDisabled())
    const list=await choices.evaluateAll(buttons=>buttons.map(b=>[b.value,b.querySelector('small').textContent]))
    assert(list.length<=3&&new Set(list.map(x=>x[0])).size===list.length)
    const scores=list.map(([,s])=>Number(s.replace('匹配 ','')))
    assert(scores.every((x,i)=>x>=0&&x<=(scores[i-1]??1)))
    if(list.length)assert.match(await by('motionReason').innerText(),image?/^姿态与画面/:/^仅姿态/)
    assert.equal(await by('rerank').isVisible(),visual&&list.length>=2)
    assert.equal(await by('rerank').getAttribute('aria-pressed'),String(image))
    return {heading:await by('motionHeading').innerText(),list}
  }
  async function suggest(id,short=false){
    const before=await main()
    await click('run')
    await by('motionResult').waitFor({timeout:120000})
    assert.deepEqual(await main(),before)
    const pose=await readChoices(false)
    emit({id,short,mode:'pose',...pose})
    const {list}=pose
    if(short)assert.equal(list.length,0)
    const completed=await trace()
    if(list.length){
      assert.match(await by('motionGuide').innerText(),/不代表准确率/)
      const k=Math.max(0,list.findIndex(([v])=>v===files[id]))
      await choices.nth(k).click()
      assert.equal(await value('activity'),list[k][0])
      assert.equal(await choices.nth(k).getAttribute('aria-pressed'),'true')
      assert.deepEqual(await main(),before)
      assert(await by('upload').isVisible())
      if(visual&&list.length>=2){
        assert.deepEqual(models,{vision:1,motion:1})
        await click('rerank')
        const mixed=await readChoices(true)
        emit({id,mode:'image+pose',...mixed})
        const ids=rows=>rows.map(r=>r[0]).sort()
        assert.deepEqual(ids(mixed.list),ids(list))
        await choices.first().click()
        assert.equal(await value('activity'),mixed.list[0][0])
        await click('rerank')
        assert.deepEqual(await readChoices(false),pose)
        assert.deepEqual(await trace(),completed,'Reranking triggered fresh loading or sampling')
        await choices.nth(k).click()
      }
    }
    return {before,completed}
  }
  async function confirm(template,{before,completed}){
    const from=await value('activity')
    if(from!==template)await by('activity').selectOption(template)
    assert.deepEqual(await main(),before)
    assert.equal(await by('run').innerText(),'确认并回放')
    await click('run')
    await by('upload').waitFor({state:'hidden'})
    assert.deepEqual(await trace(),completed,'Confirmation restarted analysis or seeking')
    emit({from,confirmed:template,noExtraSeek:true})
  }
  async function verify(id,template,n,start=0){
    const exercise=template==='backSquat'?'squat':template
    const hold=['wallSit','plank'].includes(exercise)
    assert.equal(await clips.count(),1)
    const completed=await trace()
    await by('scrub').press('End')
    const json=await download(page,'json'),csv=await download(page,'csv')
    const record=JSON.parse(json)
    assert.equal(record.exercise,exercise)
    assert.equal(record.name,id+'.mp4')
    assert.equal(record.bar,template==='backSquat'?true:undefined)
    assert.equal(record.fps,15)
    assert.equal(record.frames.length,n)
    const [headers,...rows]=csv.toString().trim().split(/\r?\n/).map(r=>r.split(',',7))
    assert.equal(headers[4],hold?'累计保持_s':'已完成次数')
    assert.equal(rows.length,n)
    let seconds=0
    for(const [i,r] of rows.entries()){
      assert.equal(+r[1],start+i/15)
      assert.equal(record.frames[i].t,start+i/15)
      assert(r[4]!==''&&Number.isFinite(+r[4]))
      if(hold){
        if(i&&rows[i-1][3]==='保持'&&r[3]==='保持')seconds+=1/15
        assert(Math.abs(+r[4]-seconds)<.0001)
      }else assert([0,1].includes(+r[4]-(i?+rows[i-1][4]:0)))
    }
    const total=+rows.at(-1)[4]
    if(template==='plank')assert(total>0&&total<=(n-1)/15+.0001)
    const caption=template==='free'?'':hold?'已累计 '+total.toFixed(1)+' s':'完成 '+total+' / '+total+' 次'
    assert.equal(await by('count').innerText(),caption)
    await by('openJSON').setInputFiles({name:'record.json',mimeType:'application/json',buffer:json})
    await clips.nth(1).waitFor()
    await by('scrub').press('End')
    assert.equal(await by('count').innerText(),caption)
    assert((await download(page,'csv')).equals(csv),'CSV changed on re-open')
    assert((await download(page,'json')).equals(json),'JSON changed on re-open')
    assert.deepEqual(await trace(),completed)
    emit({id,template,n,total,unit:template==='free'?'none':hold?'s':'reps',roundTrip:true,...completed})
  }

  // An unrelated teaching demo is active. No exercise should follow it into import.
  await open()
  const a=await choose('a')
  await confirm('curl',await suggest('a'))
  await verify('a','curl',a)

  // During extraction, cancel once and replace once. Only the last clip may suggest.
  await open('auto')
  await choose('b');await begin();await click('cancel')
  await by('upload').waitFor({state:'hidden'})
  assert.equal(await clips.count(),0)
  await click('import');await inactive()
  await choose('a');await begin()
  const c=await choose('c')
  const before=await suggest('c')
  assert.equal((await trace()).results,1)
  assert.equal((await trace()).runs,3)
  await confirm('raise',before)
  await verify('c','raise',c)

  // Even the demo with known bar metadata must leave the selector on auto.
  await open('auto')
  await page.locator('#examples button').first().click()
  await ready();await inactive()
  const b=await choose('b')
  await confirm('squat',await suggest('b'))
  await verify('b','squat',b)

  await open('auto')
  await choose('b')
  // Intentional override to exercise the timer, not a wall-sit reference.
  await confirm('wallSit',await suggest('b'))
  await verify('b','wallSit',b)

  // A selected but unconfirmed choice must expire on file or sampling changes.
  await open('auto')
  await choose('a');await suggest('a')
  await choose('c');await suggest('c')
  await by('start').fill('0.2')
  await inactive()
  await suggest('c')
  await by('fps').selectOption('8')
  await inactive()
  assert.equal(await by('run').innerText(),'开始识别')
  await page.keyboard.press('Escape')
  await by('upload').waitFor({state:'hidden'})
  assert.equal(await clips.count(),0)
  emit({invalidation:true,...await trace()})

  await open('auto')
  await choose('a')
  await by('end').fill('0.3')
  await confirm('free',await suggest('a',true))
  await verify('a','free',5)

  await open('backSquat')
  const direct=await choose('b','backSquat')
  await click('run')
  await by('upload').waitFor({state:'hidden',timeout:120000})
  assert.equal((await trace()).results,0)
  await verify('b','backSquat',direct)
  if(holdTest){
    const fixture=holdInput()
    await open('auto')
    const n=await choose('d','auto',fixture)
    await confirm('plank',await suggest('d'))
    await verify('d','plank',n,fixture.start)
  }
}

async function run(){
  const downloadsPath=resolve(root,'build/browser19')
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
    emit({chrome:browser.version(),node:process.version,visual,holdTest})
    const page=await browser.newPage({viewport:{width:1450,height:950},acceptDownloads:true})
    const errors=[]
    page.on('pageerror',e=>errors.push(e.name))
    await page.route('**/*',r=>{
      const url=new URL(r.request().url())
      if(url.origin!==origin||!['GET','HEAD'].includes(r.request().method()))return r.abort()
      if(!visual&&url.pathname.startsWith('/gear-local/'))return r.fulfill({status:404})
      return r.continue()
    })
    await audit(page)
    assert.deepEqual(errors,[])
    emit({passed:true})
  }finally{
    server.kill()
    await browser?.close()
  }
}
run().catch(e=>{
  console.error(e.name,e.code==='ERR_ASSERTION'||e.message.startsWith('Missing local hold')?
    e.message:'Check local assets, Chrome and port 8787')
  process.exitCode=1
})
