const path=require('path'),fs=require('fs')
process.chdir(__dirname)
const esm=fs.existsSync('node_modules/esbuild')?require('esbuild'):require('../tools/video/node_modules/esbuild')
const local=fs.existsSync('node_modules/three')?'node_modules':'../outputs/opensim-walk/node_modules'
esm.buildSync({entryPoints:['src/app.js'],format:'esm',bundle:true,minify:true,nodePaths:[path.resolve(local)],outfile:'public/app.js',target:'es2022',legalComments:'eof'})
fs.copyFileSync(path.join(local,'three/LICENSE'),'public/assets/three-LICENSE.txt')
console.log('Built Motion Studio')
