import * as esbuild from 'esbuild';import fs from 'node:fs';
const read=f=>fs.readFileSync(f,'utf8');let legal=fs.readdirSync('../Lisensi').filter(x=>x.endsWith('.txt')).sort().map(x=>x+'\n'+read('../Lisensi/'+x)).join('\n\n');
let main=read('src/main.js').replace("'__LEGAL__'",()=>JSON.stringify(legal)).replace('__WASM__',()=>fs.readFileSync(new URL('manifold.wasm',import.meta.resolve('manifold-3d'))).toString('base64')).replace('/*TEST*/',process.argv.includes('test')?'window.q={app,S,model:()=>model,M,make,solve,setModel};':'');
let result=await esbuild.build({stdin:{contents:main,resolveDir:'src',loader:'js'},write:false,bundle:true,format:'iife',external:['module'],platform:'browser',target:'es2020',define:{'import.meta.url':'"file:/"'},minify:true,legalComments:'inline'});
let html=read('src/page.html').replace('/*STYLE*/',()=>read('src/style.css')).replace('/*CODE*/',()=>result.outputFiles[0].text.replaceAll('</script','<\\/script'));
fs.writeFileSync('index.html',html);console.log(html.length)
