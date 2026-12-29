// node catalog/build-equipment.mjs   (after npm ci)
import {buildSync} from 'esbuild'
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'

const repo='https://github.com/mts-best/motion-studio'
const target=new URL('../docs/equipment/',import.meta.url)
const file=new URL('index.html',target)

export function buildEquipment(){
  const output=buildSync({
    absWorkingDir:fileURLToPath(new URL('.',import.meta.url)),
    entryPoints:['equipment-page.js'],bundle:true,format:'iife',target:'es2021',
    write:false,minify:true,charset:'utf8',legalComments:'none',
    define:{MOTION_SHARED_CATALOG:'true'}
  })
  const js=output.outputFiles[0].text
  const css=readFileSync(new URL('equipment-page.css',import.meta.url),'utf8').replaceAll('\r\n','\n')
  if(/<\/script|\bfetch\s*\(|\blocalhost\b|127\.0\.0\.1|\.\/(?=\?|assets\/)/i.test(js))
    throw Error('Unexpected external dependency or local route in shared catalogue')
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="referrer" content="no-referrer">
  <meta name="color-scheme" content="dark">
  <title>器材与动作 · Motion Studio 动作研究室</title>
  <link rel="icon" href="data:,">
  <style>${css}</style>
</head>
<body>
  <header><div class="wrap">
    <div class="brand">
      <svg viewBox="0 0 36 36" aria-hidden="true"><path d="M2 26 11 9l6 12 6-12 10 17M10 26l3-6m8 6 3-6"/><circle fill="currentColor" stroke="none" cx="17" cy="7" r="2.3"/></svg>
      动作研究室 <small>MOTION STUDIO</small>
    </div>
    <nav aria-label="项目链接">
      <a id="github" href="${repo}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      <a id="install" href="${repo}#在本机运行" target="_blank" rel="noopener noreferrer">安装工作台 ↗</a>
    </nav>
  </div></header>
  <main class="wrap">
    <div class="intro">
      <div><h1>器材与动作</h1><p>按器材和肌群查练法，对照接触位置与运动方向。</p></div>
      <aside>目录可离线查阅，外部链接需要联网。导入视频、双片对比和真人回放需安装本机工作台。教学肌群仅供参考，系统不自动识别器械或测量肌力。</aside>
    </div>
    <form id="filters" role="search" aria-label="筛选动作">
      <div class="searchLine">
        <div role="group" aria-label="常用范围">
          <button type="button" id="guides">器材说明</button>
          <button type="button" id="all">全部资料</button>
        </div>
        <label class="search">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.7"/><path d="m15 15 6 6"/></svg>
          <input type="search" id="search" aria-label="搜索动作、器材或肌群" placeholder="搜腿举、绳索、bench press…" autocomplete="off">
        </label>
      </div>
      <div class="choices">
        <label>器材<select id="equipment"><option value="">不限器材</option></select></label>
        <label>肌群<select id="muscle"><option value="">主要或辅助</option></select></label>
        <label>动作类别<select id="category"><option value="">不限类别</option></select></label>
        <label>资料范围<select id="feature">
          <option value="equipment">有器材说明</option>
          <option value="all">全部资料</option>
          <option value="analysis">有本地分析模板</option>
          <option value="reps">动作计次</option>
          <option value="hold">保持计时</option>
          <option value="stretching">拉伸与动态活动</option>
          <option value="recorded">录像计次对照</option>
          <option value="form">动作纠错复核</option>
          <option value="static">静态拉伸</option>
          <option value="dynamic">动态拉伸</option>
          <option value="paired">双视频对比</option>
          <option value="demo">有真人教学示例</option>
          <option value="emg">支持肌电估计</option>
          <option value="info">仅资料</option>
        </select></label>
      </div>
    </form>
    <div class="status"><p id="results" role="status"></p><button type="button" id="reset">重置筛选</button></div>
    <noscript>请启用 JavaScript 查阅离线目录。</noscript>
    <ul id="cards"></ul>
    <p id="empty" hidden>没有匹配的动作。试试「全部资料」或重置筛选。</p>
    <nav id="pages" aria-label="资料翻页" hidden>
      <button type="button" id="prev">上一页</button>
      <span id="page"></span>
      <button type="button" id="next">下一页</button>
    </nav>
  </main>
  <footer class="wrap">
    <span>动作资料来自 <a href="https://github.com/yuhonas/free-exercise-db" target="_blank" rel="noopener noreferrer">Free Exercise DB ↗</a> · Unlicense</span>
    <a href="${repo}/blob/main/docs/equipment.md" target="_blank" rel="noopener noreferrer">器材与分侧观察说明 ↗</a>
  </footer>
  <script>${js}</script>
</body>
</html>
`
}

if(import.meta.main){
  const page=buildEquipment()
  mkdirSync(target,{recursive:true})
  writeFileSync(file,page)
  console.log('docs/equipment/index.html',Buffer.byteLength(page),'bytes')
}
