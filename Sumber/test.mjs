import Module from 'manifold-3d';import {make,manifest} from './src/files.js';import {solve,configFrom,configText,presets,def} from './src/model.js';import assert from 'node:assert/strict'
let mo=await Module();mo.setup();
let rows=[['Tes','D','F','Okuler','Bukaan efektif','Perbesaran','Pupil','Rasio fokus','L tabung','Langkah perlu','Selisih','Di dalam langkah','Status']];
function trial(name,set,want){
 let c={...def,...set},m=solve(c);assert.deepEqual(m.errors,[]);
 for(let [k,v] of Object.entries(want))assert(typeof v==='number'?Math.abs(m[k]-v)<1e-7:v===m[k],name+' '+k+' got '+m[k]+' expected '+v);
 rows.push([name,m.D,m.F,m.ep,m.stop,m.mag,m.pupil,m.ratio,m.L,m.req,m.shift,m.can,'PASS'])
}
trial('Standar',{}, {mag:24,ratio:7.5,pupil:10/3,L:400,req:25,mirror:550.2,outLeg:44.8,can:true});
trial('Okuler 10',{ep:10},{mag:60,ratio:7.5,pupil:4/3});
trial('Okuler 6',{ep:6},{mag:100,pupil:.8});
trial('Masker 60',{masked:true,mask:60},{mag:24,ratio:10,pupil:2.5});
trial('Ø100',{D:100},{mag:24,ratio:6,pupil:100/24,od:110,L:400});
trial('F800',{F:800},{mag:32,ratio:10,pupil:2.5,L:600});
trial('Kaca 87 dan pipa 95 manual',{G:87,od:95,autoOD:false},{mag:24,ri:45.5,cell:53.5});
trial('Lurus auto',{angled:false},{mag:24,req:25,can:true,L:480});
trial('Lurus pada tabung lama',{angled:false,autoL:false},{req:105,can:false,shift:-55});
trial('BFL terukur dan offset',{bfl:582,autoB:false,offset:2},{L:385,req:25,can:true});
trial('Tabung plus 25',{autoL:false,L:425},{req:0,can:true});
trial('Tabung minus 25',{autoL:false,L:375},{req:50,can:true});
trial('Tabung kepanjangan',{autoL:false,L:450},{req:-25,can:false,shift:25});
trial('Tabung kependekan',{autoL:false,L:350},{req:75,can:false,shift:-25});
trial('Diagonal 2 inci',{bar:50.8,diag:110},{L:370,req:25,mag:24});
trial('Focuser lain',{H:90,travel:60},{L:383,req:30,can:true});
for(let a of rows) for(let i=1;i<a.length;i++)if(typeof a[i]==='number')a[i]=+a[i].toFixed(7)

for (let [D,F] of presets){
 const c={...def,D,F};
 assert.deepEqual(configFrom(JSON.parse(configText(c))),c);
 let model=make(c,mo.Manifold);
 assert.equal(model.list.length,34);
 let exported=manifest(model);
 assert.equal(Object.keys(exported).filter(x=>x.endsWith('.stl')).length,10);
}

for(let x of [{D:45},{F:200},{D:80,G:80,autoOD:false},{bar:29},{wall:7},{edge:80},{ep:NaN},{H:38},{bed:101},{bar:50.8,diag:75},{autoB:false,bfl:315},{travel:88,H:70},{mask:24,masked:true},{autoOD:false,od:70},{autoL:false,L:75}])assert(solve({...def,...x}).errors.length>0,JSON.stringify(x));
assert.throws(()=>configFrom({schema:'invalid'}));assert.throws(()=>configFrom({schema:'samawat.refraktor.1',params:{...def,D:'80'}}));
console.log('16 skenario optik, enam preset, 15 parameter tidak sah dan dua JSON tidak sah lolos uji.');
for (let mount of ['az','eq']){
 let c={...def,mount,alt:54.5,az:123.5,dec:43,ra:-120}, code=mount==='az'?'A':'E';
 assert.deepEqual(configFrom(JSON.parse(configText(c))),c);
 let model=make(c,mo.Manifold);
 assert.equal(model.list.filter(x=>x.id[0]===code).length,7);
 assert.equal(model.list.filter(x=>x.id[0]===(code==='A'?'E':'A')).length,0);
 assert.equal(model.list.length,34);
}
let legacy=JSON.parse(configText(def));
legacy.schema='samawat.refraktor.1';
for(let k of ['az','alt','mount','ra','dec'])delete legacy.params[k];
assert.equal(configFrom(legacy).mount,'eq');
for(let bad of [{mount:'other'},{az:-.01},{az:361},{alt:-.01},{alt:90.5},{ra:181},{dec:-181}]){
 assert(solve({...def,...bad}).errors.length>0);
}
console.log('Pilihan AZ dan EQ, JSON R2, migrasi dari R1, kode komponen dan tujuh batas masukan dudukan lolos uji.');
