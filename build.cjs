const path=require('path'),fs=require('fs')
process.chdir(__dirname)
const esm=require('esbuild')
const local='node_modules'
esm.buildSync({entryPoints:['src/app.js'],format:'esm',bundle:true,minify:true,nodePaths:[path.resolve(local)],outfile:'public/app.js',target:'es2022',legalComments:'eof'})
fs.copyFileSync(path.join(local,'three/LICENSE'),'public/assets/three-LICENSE.txt')
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''))
const analysis={ik:read('biomechanics/ik.json'),atlas:read('biomechanics/atlas.json'),cases:read('biomechanics/loads.json'),dense:read('wholebody/dense.json').frames,bar:read('bar-track/bar.json').frames}
const timeline=read('public/assets/squat-record.json').frames
if(!timeline.every((f,i)=>[analysis.ik.time[i],analysis.dense[i]?.t,analysis.bar[i]?.t].every(x=>Math.abs(x-f.t)<1e-5)))throw Error('Mismatched pose timestamps')
fs.writeFileSync('public/assets/analysis.json',JSON.stringify(analysis))
require('./comparison/build.cjs')
console.log('Built Motion Studio')
