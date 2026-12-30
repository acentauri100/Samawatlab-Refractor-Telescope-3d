export const RD=Math.PI/180, DEG=180/Math.PI;
export const fmt=(v,d=2)=>Number.isFinite(v)?Number(v.toFixed(d)).toString().replace('.',','):'—';
export const pol=(r,a)=>[r*Math.cos(a*RD),r*Math.sin(a*RD)];
export const presets=[[60,700,70],[70,400,80],[80,600,90],[90,900,100],[102,660,114],[120,1000,132]];
export const lenses=[40,32,25,20,15,12,10,8,6,5,4];
export const def={mount:'az',az:235,alt:31,ra:-51,dec:-64,D:80,F:600,G:84,edge:10,od:90,wall:2,L:400,bfl:595,ep:25,af:50,bar:31.75,H:78,travel:50,diag:80,offset:0,shield:65,fit:.45,bed:220,lat:-7,mass:3,cw:3,mask:80,autoL:true,autoOD:true,autoB:true,angled:true,masked:false};
export const fields=[
['Objektif akromat',['D','Bukaan lensa bersih','mm',50,155],['F','Fokus efektif (EFL)','mm',330,1800],['G','Diameter fisik kaca','mm',52,174],['edge','Tebal tepi pasangan','mm',6,24],['bfl','Fokus belakang (BFL)','mm',275,1900],['shield','Panjang tudung bebas','mm',25,160]],
['Tabung utama',['od','Diameter luar','mm',60,196],['wall','Tebal dinding','mm',1,5],['L','Panjang potong','mm',170,1750],['fit','Kelonggaran diameter','mm',.2,.95],['bed','Sisi alas cetak','mm',150,450]],
['Focuser dan diagonal',['H','Tinggi saat masuk','mm',64,150],['travel','Langkah penuh','mm',20,90],['diag','Lintasan diagonal','mm',65,170],['offset','Offset fokus okuler','mm',-20,20]],
['Okuler',['ep','Fokus okuler','mm',2,60],['af','Bidang semu','°',25,110]],
['Dudukan ekuatorial',['lat','Lintang (LS negatif)','°',-90,90],['mass','Massa OTA contoh','kg',.5,16],['cw','Pemberat contoh','kg',1,12]]
];
export function normalize(x){
 let c={...x};
 if(c.autoOD){c.G=c.D+4;c.od=Math.ceil(Math.max(60,c.D+6+2*c.wall,c.bar+17+2*c.wall));}
 if(c.autoB)c.bfl=c.F-5;
 if(c.autoL)c.L=c.bfl-12-c.H-c.travel/2-(c.angled?c.diag:0)-c.offset;
 c.mask=c.masked?Math.min(c.D,c.mask):c.D;
 return c
}
export function optics(m,ep=m.ep,af=m.af,clear=m.stop){
 let mag=m.F/ep,pupil=clear/mag,field0=af/mag,fieldCap=2*Math.atan((m.bar-4)/(2*m.F))*DEG;
 return {mag,pupil,field0,fieldCap,field:Math.min(fieldCap,field0),ratio:m.F/clear}
}
export function solve(raw){
 let c=normalize(raw),errors=[],warn=[];
 for(let [h,...rows] of fields)for(let [k,label,unit,lo,hi] of rows)if(!Number.isFinite(c[k])||c[k]<lo||c[k]>hi)errors.push(label+' harus '+fmt(lo)+'–'+fmt(hi)+' '+unit+'.');
 if(!['eq','az'].includes(c.mount))errors.push('Tipe dudukan tidak dikenal.');
 for(let [k,v,w] of [['az',0,360],['alt',0,90],['ra',-180,180],['dec',-180,180]])if(!Number.isFinite(c[k])||c[k]<v||c[k]>w)errors.push('Sudut '+k.toUpperCase()+' di luar rentang.');
 let {D,F,G,edge,bfl,od,wall,L,fit,ep,af,bar,H,travel,diag,offset,shield,mask,bed,lat,mass,cw,masked,angled}=c;
 if(![31.75,50.8].includes(bar))errors.push('Pilih barrel 1¼ atau 2 inci.');
 if(!Number.isFinite(mask)||mask<25||mask>D)errors.push('Bukaan masker di luar rentang 25 mm sampai diameter lensa.');
 if(G<D+3||G>D+24)errors.push('Diameter kaca harus 3–24 mm lebih besar dari bukaan bersih untuk dudukan tepi.');
 if(Math.abs(bfl-F)>Math.min(F*.18,90))errors.push('Periksa BFL dan EFL. Selisih melebihi rentang model.');
 if(od-2*wall<D+4||od-2*wall<bar+14)errors.push('Diameter dalam tabung perlu ≥ '+fmt(Math.max(D+4,bar+14))+' mm untuk lensa dan focuser.');
 if(bar===50.8&&angled&&diag<110)errors.push('Diagonal 2 inci pada model ini memerlukan lintasan minimal 110 mm.');
 if(F/D<3.5||F/D>25)errors.push('Gunakan kombinasi objektif f/3,5 sampai f/25.');
 if(H<travel+9)errors.push('Tinggi focuser dalam model perlu sedikitnya langkah + 9 mm.');
 let R=od/2,ri=R-wall,cell=Math.max(R+6,G/2+10),hood=cell+fit/2+3,cover=hood+fit/2+3,front=edge+2.5+5+5+shield,bolt=G/2+5,tubeEnd=12+L,path=angled?diag:0,inLeg=path*.44,outLeg=path-inLeg,mid=travel/2,ideal=bfl-12-H-mid-path-offset,req=bfl-tubeEnd-H-path-offset,draw=Math.max(0,Math.min(travel,req)),can=req>=-1e-8&&req<=travel+1e-8,delta=F-bfl,shoulder=tubeEnd+H+draw,mirror=shoulder+inLeg,seat=shoulder+path,shift=seat+offset-bfl,drawLength=travel+35,drawStart=shoulder-drawLength;
 let pcd=bar+27,flange=Math.max(R+5,pcd/2+7),far=tubeEnd+H+travel+inLeg+bar*.75+75;
 let spacing=Math.min(160,Math.max(68,L*.36)),cg=12+L*.48,ringR=R+9,arm=148+15+R+23,bal=arm*mass/cw;
 let pitch=11+edge,planeFace=edge+2.5,total=front+(angled?mirror+bar*.85+4:seat+44);
 let baffles=[.22,.47,.7].map(k=>{let s=12+k*L,q=Math.max(0,Math.min(1,(s+delta)/F)),hole=D*(1-q)+Math.min(12,bar-5)*q+2;return {s,hole:+(Math.ceil(hole*10)/10).toFixed(1)}});
 if(baffles.some(j=>2*ri-fit-j.hole<2.8))errors.push('Tabung terlalu sempit untuk baffle. Perbesar diameter luar atau kurangi tebal dinding.');
 if(drawStart<=baffles[2].s+4)errors.push('Drawtube menyentuh baffle belakang. Sesuaikan tabung atau langkah focuser.');
 if(angled&&mirror>=bfl-.01)warn.push('Bidang fokus jatuh sebelum cermin diagonal. Perpendek tabung.');
 let mouths=[[0,D],[12,2*ri],[drawStart,bar],...baffles.map(q=>[q.s-1.5,q.hole])];
 if(angled)mouths.push([shoulder-26,bar-4],[mirror,bar-4]);mouths.push([seat-24,bar-4]);
 let axisMax=Math.min(D,...mouths.filter(([s])=>s<bfl).map(([s,d])=>d*F/(bfl-s))),stop=Math.min(mask,axisMax);
 let largest=Math.max(2*cover,2*flange),margin=(bed-largest)/2;
 if(shift>1e-7)warn.push('Terlalu panjang '+fmt(shift)+' mm untuk fokus tak hingga. Pendekkan tabung atau kurangi lintasan tambahan.');
 if(shift< -1e-7)warn.push('Terlalu pendek '+fmt(-shift)+' mm. Tambah ekstensi atau perpanjang tabung.');
 if(axisMax<D-.1)warn.push('Jalur sempit dapat membatasi bukaan pada sumbu menjadi sekitar '+fmt(axisMax)+' mm. Periksa diameter bersih drawtube dan diagonal.');
 if(margin<5)warn.push('Bagian Ø'+fmt(largest)+' mm menyisakan margin di bawah 5 mm. Periksa luas efektif alas.');
 if(c.autoB)warn.push('BFL diperkirakan dari EFL dikurangi 5 mm. Ukur BFL aktual sebelum memotong tabung.');
 if(c.mount==='eq'&&(bal<145||bal>345))warn.push('Perkiraan titik pemberat di luar jangkauan simulasi. Ubah massa beban.');
 let a=optics({...c,stop});
 if(a.field0>a.fieldCap+.001)warn.push('Perkiraan bidang dibatasi bukaan barrel. Periksa diameter field stop aktual.');
 if(a.pupil<.5)warn.push('Pupil keluar sangat kecil. Citra dapat redup dan kurang tajam.');
 if(a.pupil>7)warn.push('Pupil keluar melebihi 7 mm. Sebagian cahaya mungkin tidak masuk mata.');
 return {...c,azReach:124+38+R,pivotHeight:896,R,ri,cell,hood,cover,front,bolt,tubeEnd,path,inLeg,outLeg,mid,ideal,req,draw,can,delta,shoulder,mirror,seat,shift,drawLength,drawStart,pcd,flange,far,spacing,cg,ringR,arm,bal,pitch,planeFace,total,baffles,axisMax,stop,largest,margin,errors,warn,...a}
}
export function configFrom(o){
 let old=o?.schema==='samawat.refraktor.1';
 if(!old&&o?.schema!=='samawat.refraktor.2')throw Error('Skema JSON tidak cocok.');
 let r={};
 for(let [k,v] of Object.entries(def)){
  if(old&&['mount','az','alt','ra','dec'].includes(k)){r[k]=k==='mount'?'eq':v;continue}
  if(typeof o.params?.[k]!==typeof v||(typeof v==='number'&&!Number.isFinite(o.params[k])))throw Error('Nilai tidak valid pada '+k);
  r[k]=o.params[k]
 }
 return r
}
export const configText=c=>JSON.stringify({schema:'samawat.refraktor.2',params:Object.fromEntries(Object.keys(def).map(k=>[k,c[k]]))},null,2);
