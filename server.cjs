const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'public'),port=8787;
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.wasm':'application/wasm','.mp4':'video/mp4','.svg':'image/svg+xml','.txt':'text/plain; charset=utf-8','.glb':'model/gltf-binary'};
function openLocal(){
  if(process.argv.includes('--open'))require('node:child_process').spawn('rundll32.exe',['url.dll,FileProtocolHandler','http://127.0.0.1:'+port+'/'],{windowsHide:true,detached:true,stdio:'ignore'}).unref()
}
let server=http.createServer((q,r)=>{
 const stop=(code)=>{r.writeHead(code);r.end()};
 if(!['127.0.0.1:'+port,'localhost:'+port].includes(q.headers.host)||!['GET','HEAD'].includes(q.method))return stop(403);
 let file;
 try{
   const pathname=decodeURIComponent(new URL(q.url,'http://127.0.0.1').pathname);
   if(pathname.includes('\\')||pathname.includes(':')||pathname.includes('\0'))return stop(403);
   file=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
   if(!file.startsWith(root+path.sep))return stop(403);
 }catch{return stop(400)}
 fs.stat(file,(err,st)=>{
   if(err||!st.isFile())return stop(404);
   const headers={'Content-Type':types[path.extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff','Cache-Control':'no-cache','Referrer-Policy':'no-referrer','Accept-Ranges':'bytes','X-Motion-Studio':'1','Content-Security-Policy':"default-src 'self' blob: data:; script-src 'self' blob: 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; connect-src 'self' blob: data:; frame-ancestors 'none'; object-src 'none'"};
   const m=/^bytes=(\d+)-(\d*)$/.exec(q.headers.range||'');
   const start=m?+m[1]:0,end=m&&m[2]?Math.min(+m[2],st.size-1):st.size-1;
   if(start>end)return stop(416);
   if(m)headers['Content-Range']='bytes '+start+'-'+end+'/'+st.size;
   headers['Content-Length']=end-start+1;
   r.writeHead(m?206:200,headers);
   if(q.method==='HEAD')return r.end();
   let f=fs.createReadStream(file,{start,end});f.on('error',()=>r.destroy());r.on('close',()=>f.destroy());f.pipe(r);
 })
});
server.once('error',async e=>{
 if(e.code==='EADDRINUSE'&&await fetch('http://127.0.0.1:'+port,{method:'HEAD'}).then(r=>r.headers.get('X-Motion-Studio')==='1').catch(()=>false)){openLocal();return}
 console.error(e.message);process.exitCode=1
});
server.listen(port,'127.0.0.1',()=>{console.log('Motion Studio   http://127.0.0.1:'+port+'/    (Ctrl+C to stop)');openLocal()});
