import {drawing} from './plan.js';
import {zipSync,strToU8} from 'fflate';
import {scad,designs,evaluate} from './parts.js';
import {solve,normalize,optics,lenses,configText,fmt as f} from './model.js';
import {inventory,steps} from './bom.js';
export function make(c,M){
 c=normalize(c);let m=solve(c);if(m.errors.length)throw Error(m.errors.join(' '));
 let parts=designs(m),list=inventory(m,parts),cad={};
 for(let a of parts){
  let s=evaluate(a.shape,M),g=s.getMesh(),b=s.boundingBox(),zSlice=a.slice,q=s.slice(zSlice);
  if(s.status()!=='NoError'||!g.triVerts.length)throw Error('Tidak bisa membentuk '+a.id);
  let dims=b.max.map((v,i)=>v-b.min[i]);
  cad[a.id]={v:g.vertProperties.slice(),index:g.triVerts.slice(),b,dims,vol:s.volume(),poly:q.toPolygons(),zSlice,a};
  if(!cad[a.id].poly.length)throw Error('Penampang kosong '+a.id);q.delete();s.delete();
 }
 return {c,m,cad,list,parts}
}
export const round=v=>Number(v.toFixed(5)),vec=v=>v.map(round).join(' ');
export function stl(g){
 let {v,index,b}=g,buf=new ArrayBuffer(84+50*index.length/3),dv=new DataView(buf),cursor=84;
 new Uint8Array(buf).set(strToU8('SamawatLab Refraktor R2 / '+g.a.id+' / mm'));dv.setUint32(80,index.length/3,true);
 for(let i=0;i<index.length;i+=3){
 let [a,h,k]=[index[i],index[i+1],index[i+2]].map(id=>[v[3*id],v[3*id+1],v[3*id+2]-b.min[2]]);
 let u=h.map((val,j)=>val-a[j]),w=k.map((val,j)=>val-a[j]),normal=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],l=Math.hypot(...normal)||1;
 for(let x of [...normal.map(x=>x/l),...a,...h,...k]){dv.setFloat32(cursor,x,true);cursor+=4}cursor+=2
 }return new Uint8Array(buf)
}
function title(a){return a.id+'_'+a.name.normalize('NFD').replace(/[^A-Za-z0-9]+/g,'_').replace(/_*$/,'')+'_x'+a.count}
export function svg(g){
 let w=Math.ceil(Math.max(g.dims[0]+24,190)),h=Math.ceil(g.dims[1]+54),dx=w/2-(g.b.max[0]+g.b.min[0])/2,dy=23+g.b.max[1];
 let pad=false, paths=g.poly.map(p=>'<path d="M'+p.map(v=>vec(v)).join('L')+'Z"/>').join('\n');
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}mm" height="${h}mm" viewBox="0 0 ${w} ${h}"><title>${g.a.id} • ${g.a.name.replaceAll('&','&amp;')}</title>
 <g id="IDENTITY" font-family="sans-serif" fill="#162537"><text x="9" y="9" font-size="4.8" font-weight="bold">SamawatLab  /  ${g.a.id}  ·  ${g.a.name.replaceAll('&','&amp;')}  × ${g.a.count}</text><text x="9" y="16" font-size="3.5">${'Irisan XY di z = '+(g.zSlice)+' mm lokal • untuk inspeksi saja, gunakan STL untuk mencetak'}</text></g>
 <g id="${pad?'CUT':'SECTION'}" fill="none" stroke-width="0.18" stroke="#112035" transform="translate(${dx} ${dy}) scale(1 -1)">${paths}</g>
 <g id="CALIBRATION" transform="translate(10 ${h-14})"><path d="M0 -3V3M0 0H100M100 -3V3" fill="none" stroke="#006a70" stroke-width="0.25"/><text x="0" y="8" font-size="3.5" font-family="sans-serif">100 mm  ·  1:1  ·  cetak 100%  ·  matikan penyesuaian halaman</text></g></svg>`
}
export const csv=rows=>'\uFEFF'+rows.map(row=>row.map(v=>'"'+(typeof v==="number"?f(v,5):String(v)).replace(/"/g,'""')+'"').join(';')).join('\r\n');
export function table(model){let {list,cad}=model;return csv([['Kode','Komponen','Jumlah','Kelompok','Bahan / modul','Ukuran nominal dalam mm kecuali ditandai','Keterangan','Volume padat per unit cm³','Batas X × Y × Z mm'],...list.map(a=>[a.id,a.name,a.count,a.kind,a.note,a.size,a.use,cad[a.id]?f(cad[a.id].vol/1000):'',cad[a.id]?cad[a.id].dims.map(x=>f(x,3)).join(' × '):''])])}
export function datum({m}){
 return csv([['Datum','Sumbu s dari belakang lensa (mm)','Keluar dari sumbu (mm)','Keterangan'],['Bidang utama belakang',-m.delta,0,'Referensi EFL'],['Vertex belakang',0,0,'Referensi BFL, +s ke arah okuler'],['Awal tabung',12,0,'s=12'],...m.baffles.map(({s,hole},i)=>['Sekat '+(i+1),s,0,'Bukaan '+f(hole)+' mm']),['Ujung tabung',m.tubeEnd,0,'Panjang '+m.L+' mm'],['Bahu focuser masuk',m.tubeEnd+m.H,0,'Posisi saat langkah nol'],['Bahu aktual nominal',m.shoulder,0,'Posisi terbaik dalam jangkauan'],...(m.angled?[['Cermin diagonal',m.mirror,0,'Belok 90°'],['Bahu okuler',m.mirror,m.outLeg,'Sesudah refleksi']]:[['Bahu okuler',m.shoulder,0,'Lurus']]),['Bidang tujuan okuler',m.angled?m.mirror:m.shoulder+m.offset,m.angled?m.outLeg+m.offset:0,'Galat lintasan '+f(m.shift)+' mm'],['Fokus objektif',m.angled?Math.min(m.mirror,m.bfl):m.bfl,m.angled?Math.max(0,m.bfl-m.mirror):0,'Benda di tak hingga'],['Titik jepit ring depan',m.cg-m.spacing/2,0,'Perkiraan'],['Titik jepit ring belakang',m.cg+m.spacing/2,0,'Perkiraan']])
}
export function powers({m}){
 return csv([['Bukaan geometrik mm','Bukaan perkiraan mm','EFL mm','Fokus okuler mm','AFOV °','Perbesaran nominal ×','Pupil mm','Medan perkiraan °','Catatan'],...[...new Set([m.ep,...lenses])].sort((a,b)=>b-a).map(e=>{let v=optics(m,e);return [m.D,f(m.stop),m.F,e,m.af,f(v.mag),f(v.pupil),f(v.field),m.can?'Dengan asumsi fokus tercapai dan offset sama':'Perbaiki lintasan untuk mencapai fokus']})])
}
export function manifest(model,legal=''){
 let {m,cad,c}=model,out={},put=(k,s)=>out[k]=strToU8(s);
 for(let [id,g] of Object.entries(cad)){
  let name=title(g.a);out['STL/'+name+'.stl']=stl(g);
  put('CAD/'+name+'.scad','// SamawatLab Refraktor R2. mm. '+g.a.use+'\n'+scad(g.a.shape));
  put('Irisan-cek/'+name+'.svg',svg(g))
 }
 put('Geometri-optik.svg',drawing(m));put('Komponen.csv',table(model));put('Posisi.csv',datum(model));put('Perbesaran.csv',powers(model));put('Refraktor.json',configText(c));
 put('BACA-DULU.txt',`SAMAWATLAB INSTRUMENT STUDIO  /  REFRAKTOR R2  /  ${f(m.D)}–${f(m.F)}
Muhammad Thoyfur / SamawatLab. Semua panjang dalam mm. Prototipe digital untuk langit malam. Jangan arahkan teleskop atau pembidik ke Matahari.
Buka Komponen.csv dengan UTF-8 pemisah titik koma. Kode P dapat dicetak sebagai prototipe. Angka x1 pada nama berarti satu salinan. STL dalam mm. OpenSCAD memakai dimensi aktif. Gunakan SVG penampang untuk inspeksi, bukan sebagai profil produksi. Posisi.csv mengikuti s positif sepanjang tabung ke arah okuler.
Dudukan ${m.mount==='az'?'altazimut, azimut '+f(m.az)+'°, elevasi '+f(m.alt)+'°. A01 tripod, A03 kepala, A02 dan A04–A07 subrakitan.':'ekuatorial, RA mekanis '+f(m.ra)+'°, DEC mekanis '+f(m.dec)+'°. E01 dan kepala beserta sistem pemberat.'} Periksa kelengkapan paket pembelian. Dudukan dan penjepit logam adalah ilustrasi, gunakan unit pabrikan.
Pipa luar ${f(m.od)}, dalam ${f(2*m.ri)}, panjang ${f(m.L)}. Panjang usulan untuk posisi tengah ${f(m.ideal)}.
EFL ${f(m.F)}. BFL ${f(m.bfl)}. Tabung dimulai 12 mm setelah vertex belakang objektif. Tinggi minimum focuser termasuk adaptor ${f(m.H)}, langkah penuh ${f(m.travel)}, jalur tambahan ${f(m.path)} dan offset okuler ${f(m.offset)}. Langkah diperlukan ${f(m.req)}. ${m.can?'Fokus nominal dalam rentang.':'PERINGATAN. Posisi fokus di luar jangkauan.'}
Okuler ${f(m.ep)}, perbesaran nominal ${f(m.mag)}×, pupil ${f(m.pupil)} dan bidang perkiraan ${f(m.field)}°.
${m.warn.join('\n')}
Cetak P09 dulu. Verifikasi kalibrasi X dan Y, pilot serta kelonggaran. Cek dimensi kaca, tebal, flange dan ulir terhadap bagian aktual. Verifikasi fokus dengan jig sebelum memotong tabung. Gunakan kaca tiruan sebelum membawa beban. P04 dan P10 saling menggantikan. P10 hanya diperlukan untuk eksperimen masker.
${steps(m).filter((_,i)=>m.angled||i!==5).map(([a,b,d])=>b+'  '+a+' — '+d).join('\n')}
Pasang atau bongkar hanya antarmuka luar unit komersial. Ilustrasi bagian dalam untuk pengenalan. Periksa kapasitas kepala dan kunci mekanis.`);
 if(legal)put('Lisensi-pustaka.txt',legal);return out
}
export const archive=(model,legal)=>zipSync(manifest(model,legal),{level:5});
export function download(data,name,type='application/octet-stream'){
 let a=document.createElement('a'),u=URL.createObjectURL(new Blob([data],{type}));a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)
}
