import Module from 'manifold-3d';
import fs from 'node:fs';
import path from 'node:path';
import {make,manifest} from './src/files.js';
import {def,configFrom} from './src/model.js';
let mo=await Module();mo.setup();
const params=process.argv[2]?configFrom(JSON.parse(fs.readFileSync(process.argv[2],'utf-8'))):def;
const model=make(params,mo.Manifold);
for(let [k,b] of Object.entries(manifest(model))){
 const dst='build/'+k;fs.mkdirSync(path.dirname(dst),{recursive:true});fs.writeFileSync(dst,b);
}
fs.writeFileSync('build/tree.json',JSON.stringify({parts:model.parts,m:model.m,list:model.list}));
