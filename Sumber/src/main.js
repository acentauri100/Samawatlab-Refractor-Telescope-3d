import {booklet} from './sheet.js';
import {drawing} from './plan.js';
import Module from 'manifold-3d';
import {studio} from './scene.js';
import {fields,def,solve,fmt as n,configFrom,configText,presets,optics,lenses,normalize} from './model.js';
import {make,download,table,datum,powers,archive,stl,svg} from './files.js';
import {steps,inventory} from './bom.js';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const icons={
 book:'M12 6Q6 3 2 5v15q5-2 10 0 5-2 10 0V5q-5-2-10 1v14',download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',home:'M3 10 12 3l9 7v10H3zm6 10v-7h6v7',fit:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M8 8h8v8H8z',plus:'M4 12h16M12 4v16',minus:'M4 12h16',full:'M8 3H3v5m0-5 6 6m7-6h5v5m0-5-6 6M3 16v5h5m-5 0 6-6m12 1v5h-5m5 0-6-6',tag:'M4 3h9l9 9-10 10-9-9V3zm4 4h.1v.1H8z',sun:'M2 6h6L17 16h5M2 12h6l9-6h5M2 18h6l9-7h5',moon:'M20 15a9 9 0 1 1-11-11A9 9 0 0 0 20 15z',layers:'m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',move:'M12 2v20M2 12h20M9 5l3-3 3 3m-6 14 3 3 3-3M5 9l-3 3 3 3m14-6 3 3-3 3',tune:'M3 6h7m4 0h7M3 12h12m4 0h2M3 18h2m4 0h12M10 4h4v4h-4zm5 6h4v4h-4zM5 16h4v4H5z',list:'M3 4h6v6H3zm0 10h6v6H3zm10-9h8m-8 4h6m-6 6h8m-8 4h6',close:'M5 5l14 14M5 19 19 5',play:'M6 3v18l15-9z',pause:'M7 4v16m10-16v16',arrow:'M4 12h15m-6-6 6 6-6 6',cube:'m12 2 9 5v10l-9 5-9-5V7zm0 20V12l9-5M3 7l9 5',file:'M5 2h10l5 5v15H5zm10 0v6h5M9 12h7m-7 4h7',reset:'M3 11a9 9 0 1 1 2 7M3 4v7h7',split:'M9 6l-6 6 6 6m6-12 6 6-6 6M3 12h6m6 0h6',attach:'M3 7l5 5-5 5M21 7l-5 5 5 5M12 3v18',photo:'M3 7h5l1-3h6l1 3h5v14H3zM16 14a4 4 0 1 0-8 0 4 4 0 0 0 8 0'
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="'+icons[k]+'"/></svg>';
for(let el of $$('[data-ico]')){el.insertAdjacentHTML('afterbegin',icon(el.dataset.ico));if(el.title)el.setAttribute('aria-label',el.title)}
const S={scope:'all',tab:'build',az:def.az,alt:def.alt,step:10,explode:0,pick:null,iso:null,hide:new Set(),detach:false,rays:false,night:false,labels:true,cap:false,finder:true,back:false,front:false,lat:def.lat,ra:-51,dec:-64,wt:230,draw:25,roll:0,filter:'all',query:'',guide:false};
let app,model,M,legal='__LEGAL__',run=0,toastTimer,gl=true,draft=null;
const panel=$('#panel'),modal=$('#modal');
const toast=x=>{clearTimeout(toastTimer);$('#toast').textContent=x;toastTimer=setTimeout(()=>$('#toast').textContent='',4200)};
const btn=(a,t,c='',ico='')=>'<button data-act="'+a+'" class="'+c+'">'+(ico?icon(ico):'')+t+'</button>';
const met=rows=>'<div class="metrics">'+rows.map(([k,v])=>'<div><small>'+k+'</small><b>'+v+'</b></div>').join('')+'</div>';
const cal=(name,label,lo,hi,tick,unit)=>'<div class="control"><label class="spread" for="rng-'+name+'">'+label+'<output id="out-'+name+'">'+n(S[name])+unit+'</output></label><input type="range" data-key="'+name+'" data-unit="'+unit+'" id="rng-'+name+'" min="'+lo+'" max="'+hi+'" step="'+tick+'" value="'+S[name]+'"></div>';
function syncSlider(el){let k=el.dataset.key,v=S[k];el.value=v;el.style.setProperty('--bar',((v-el.min)/(el.max-el.min)*100)+'%');$('#out-'+k).textContent=n(v,1)+el.dataset.unit}
const mm=v=>n(v)+' mm',sep=(title,content,action='')=>'<section class="section"><div class="spread"><h3>'+title+'</h3>'+action+'</div>'+content+'</section>';
const ck=(name,label,on)=>'<label class="check"><input type="checkbox" name="'+name+'" '+(on?'checked':'')+'>'+label+'</label>';
const alertInfo=m=>(!m.warn.length?'':'<div class="call"><ul>'+m.warn.map(k=>'<li>'+k+'</li>').join('')+'</ul></div>');
const read=key=>$('#config [name="'+key+'"]');
const isoPick=()=>S.iso?'Isolasi '+S.iso:S.front?'Bagian depan':S.back?'Bagian belakang':S.scope==='mount'?'Dudukan '+model.m.mount.toUpperCase():S.cap?'Tutup terpasang':S.rays?'Berkas paraaksial':S.step<10?'Tahap '+S.step:S.detach?'Terpisah':S.explode>0?'Terurai '+n(S.explode,0)+'%':!model.m.can?'Fokus di luar langkah':(model.m.masked?'Masker Ø'+n(model.m.mask):'Ø'+n(model.m.od)+' × '+mm(model.m.L));
function sync(){
 let m=model.m;
 $('#title').innerHTML=n(m.D)+' / '+n(m.F)+' <small>mm</small>';
 $('#status').textContent='f/'+n(m.ratio)+'   ·   '+n(m.mag)+'×   ·   '+isoPick();
 for(let [k,v] of [['scope',S.scope],['tab',S.tab],['path',m.angled?'diag':'straight']])for(let node of $$('[data-'+k+']')){let on=v===node.dataset[k]&&(!node.dataset.combined||node.dataset.combined===m.mount);node.classList.toggle('active',on);node.setAttribute('aria-pressed',String(on))}
 for(let id of ['labels','rays','night']){$('#'+id).classList.toggle('active',S[id]);$('#'+id).setAttribute('aria-pressed',String(S[id]))}
 $('#float').innerHTML=S.iso?btn('uniso','Kembali ke rakitan','primary','reset'):S.hide.size?btn('unhide','Pasang kembali ('+S.hide.size+')','primary'):S.back||S.front?btn('ota','OTA lengkap','primary','reset'):S.detach&&S.scope==='all'?btn('combine','Gabungkan','primary','attach'):'';
 for(let el of $$('input[data-key]'))syncSlider(el);drawFocus();syncMove()
}
function stop(){cancelAnimationFrame(run);run=0}
function clearChoice(){S.pick=null;S.iso=null;S.hide.clear()}
function normal(scope=S.scope){stop();clearChoice();Object.assign(S,{scope,step:10,guide:false,explode:0,detach:false,back:false,front:false,rays:false,cap:false})}
function update(keep=false,home=false){app.refresh(!home);if(home)app.view();render(keep)}
function setScope(k){normal(k);if(k!=='ota'&&S.tab==='optics')S.tab='build';update(false,true)}
function setModel(c,keep=false){
 let m=solve(c);if(m.errors.length){if($('#result'))report(m.errors);else toast(m.errors[0]);return false}
 try{
  let data=make(c,M);stop();clearChoice();
  if(['A','E'].includes(S.filter))S.filter=m.mount==='az'?'A':'E';
  Object.assign(S,{az:m.az,alt:m.alt,ra:m.ra,dec:m.dec,lat:m.lat,wt:Math.max(145,Math.min(345,m.bal)),step:10,draw:m.draw,detach:false,guide:false,explode:0,cap:false});
  if(!m.angled)S.roll=0;
  app.set(data,keep);model=data;draft=null;render(keep);return true
 }catch(e){console.error(e);toast('Model gagal dibentuk. '+e.message);return false}
}
function change(p,keep=true){return setModel({...model.c,...p},keep)}
function choose(id){
 if(!model.list.some(a=>a.id===id))return;
 let oldScope=S.scope,was=S.iso||S.rays||S.step<10;
 let here=(S.front||S.back)&&app.assembly?.parts[id]?.some(o=>o.g.visible);
 if(['O02','O03'].includes(id)&&!model.m.angled){if(!change({angled:true}))return;toast('Diagonal 90° dipasang untuk dilihat.')}
 stop();S.iso=null;S.pick=id;S.hide.delete(id);if(id==='O02')S.hide.delete('O03');S.rays=false;S.guide=false;S.step=10;if(!here){S.back=false;S.front=false}
 if(isHead(id)&&S.scope==='ota')S.scope='mount';else if(!isHead(id)&&S.scope==='mount')S.scope='ota';
 if(id==='P04')S.cap=true;if(id==='O05')S.finder=true;if(id==='P09'||id==='P10'&&!model.m.masked){S.iso=id;S.explode=0}
 if(id==='P10')S.cap=false;
 if(S.tab!=='parts')S.tab='build';document.body.classList.remove('big');
 update(false,!!was||!!S.iso||oldScope!==S.scope)
}
function picked(){
 let a=model.list.find(x=>x.id===S.pick);if(!a)return '';
 return '<div class="picked"><div class="spread"><span class="code">'+a.id+' &nbsp; / &nbsp; '+a.kind+' × '+a.count+'</span>'+btn('clear',icon('close')+'<span class="sr">Tutup</span>','link')+'</div><h3>'+a.name+'</h3><div class="small strong">'+a.size+'</div><p>'+a.use+'</p><div class="row wrap">'+(app.has(a.id)?btn(S.iso?'uniso':'solo',S.iso?'Semua':'Isolasi','compact primary','cube')+(S.iso?'':btn('hide','Lepas','compact')):'')+(model.cad[a.id]?btn('one',a.id[0]==='P'?'STL':'SVG','compact','download'):'')+'</div></div>'
}
function drawFocus(){
 let m=model.m,diff=S.draw-m.req,ok=Math.abs(diff)<=.05;
 let mark=$('#focusmark');
 if(mark){
  mark.textContent= !m.can?'Di luar langkah · perlu '+mm(m.req):ok?'Fokus tak hingga tercapai':(diff<0?'Geser keluar ':'Geser masuk ')+mm(Math.abs(diff));
  mark.classList.toggle('err',!ok)
 }
 let el=$('#eye');if(!el)return;
 let g=el.getContext('2d'),r=110*.5/m.field;g.clearRect(0,0,220,220);
 let bg=g.createRadialGradient(115,95,20,110,110,113);bg.addColorStop(0,'#122941');bg.addColorStop(1,'#04101e');g.fillStyle=bg;g.fillRect(0,0,220,220);
 let seed=11,rand=()=>((seed=seed*16807%2147483647)-1)/2147483646;
 g.save();g.filter='blur('+Math.min(18,Math.abs(diff)*1.8)+'px)';
 for(let j=0;j<95;j++){
  let x=110+((rand()-.5)*490)/m.field,y=110+((rand()-.5)*490)/m.field;
  g.fillStyle='rgba(200,225,255,'+(.3+.67*rand())+')';g.beginPath();g.arc(x,y,.7+rand()*1.5,0,Math.PI*2);g.fill()
 }
 g.translate(110,110);g.scale(r,r);
 const oval=(x,y,rx,ry,a,col)=>{g.beginPath();g.ellipse(x,y,rx,ry,a,0,Math.PI*2);g.fillStyle=col;g.fill()};
 let fill=g.createRadialGradient(.35,-.25,.2,0,0,1);fill.addColorStop(0,'#fffae9');fill.addColorStop(.85,'#ddd9c9');fill.addColorStop(1,'#b8b4ac');oval(0,0,1,1,0,fill);g.clip();
 for(let [x,y,a,b,t] of [[-.48,-.2,.34,.4,.4],[.08,-.45,.33,.29,0],[.54,-.1,.23,.17,-.21],[.25,.22,.21,.14,.6],[-.68,.32,.22,.31,.7]])oval(x,y,a,b,t,'#848d925f');
 for(let k=0;k<47;k++){let x=rand()*2-1,y=rand()*2-1,a=.02+rand()*.073;oval(x,y,a,a*.93,0,'#7179884a');oval(x+.015,y,a*.82,a*.75,0,'#fef5df6b')}
 oval(-1.29,0,.94,1.5,0,'#102135ec');g.restore()
}
function quickField(k,label,desc,delta){
 let m=model.m,lo=k==='D'?50:k==='F'?330:2,hi=k==='D'?155:k==='F'?1800:60;
 return '<div class="qrow"><label for="quick'+k+'">'+label+'<small>'+desc+' · mm</small></label><div class="counter"><button aria-label="Kurangi '+label+'" data-shift="'+k+'" data-by="-'+delta+'">−</button><input type="number" inputmode="decimal" min="'+lo+'" max="'+hi+'" step="any" id="quick'+k+'" data-short="'+k+'" value="'+m[k]+'"><button aria-label="Tambah '+label+'" data-shift="'+k+'" data-by="'+delta+'">+</button></div></div>'
}
const focusUI=m=>cal('draw','Posisi drawtube',0,m.travel,.1,' mm')+'<div class="spread"><div class="focusmark" id="focusmark"></div>'+btn('focus',m.can?'Ke fokus':'Batas terdekat','compact')+'</div>'+(m.angled?cal('roll','Rotasi diagonal',-180,180,1,'°'):'')+'<div class="row equal mt">'+btn('rear',S.back?'Lihat OTA':'Lihat focuser',S.back?'active compact':'compact','cube')+btn('trace',S.rays?'Tutup sinar':'Jalur cahaya',S.rays?'active compact':'compact','sun')+'</div>';
const dataLine=m=>'<div class="smallnums">'+[['Rasio fokus','f/'+n(m.ratio)],['Pupil keluar',mm(m.pupil)],['Medan ≈',n(m.field)+'°']].map(([l,v])=>'<div><small>'+l+'</small><b>'+v+'</b></div>').join('')+'</div>';
function maskControls(m){
 return '<div class="row wrap">'+btn('mask',m.masked?'Lepas masker':'Pasang masker',m.masked?'active compact':'compact')+'<span class="mini">Bukaan efektif ≈ '+mm(m.stop)+'</span></div>'+(m.masked?'<div class="control"><label class="spread" for="mask">Diameter masker P10 <output id="maskout">'+mm(m.mask)+'</output></label><input type="range" min="25" step="0.5" max="'+m.D+'" id="mask" value="'+m.mask+'" style="--bar:'+((m.mask-25)/(m.D-25)*100)+'%"></div>':'')+'<p class="mini mb0">Masker memperkecil bukaan pada objektif yang sama. Perbesaran tetap. Masker ini tidak aman untuk mengamati Matahari.</p>'
}
function opticsPanel(){
 let m=model.m;
 return '<div class="optcard"><div><div class="sub">PERBESARAN'+(!m.can?' NOMINAL':'')+'</div><div class="mag" aria-live="polite">'+n(m.mag)+'<span>×</span></div><div class="eqn">'+n(m.F)+' mm &nbsp;÷&nbsp; '+mm(m.ep)+'</div></div><div class="scope"><canvas id="eye" width="220" height="220" aria-label="Ilustrasi bidang pandang dengan Bulan berdiameter setengah derajat"></canvas><small>Ilustrasi Bulan 0,5°</small></div></div>'+dataLine(m)+
 (!m.can?'<div class="call error">Fokus belum terjangkau. Koreksi panjang tabung di Ukuran.</div>':'')+
 sep('Lensa dan okuler',quickField('D','Diameter objektif','Bukaan bersih D',5)+quickField('F','Fokus objektif','Focal length F',25)+quickField('ep','Fokus okuler','Eyepiece f',1)+
 '<div class="choices">'+[32,25,15,10,6,4].map(v=>btn('ep'+v,v+' mm',m.ep===v?'active':'')).join('')+'</div>'+
 '<p class="mini mb0">Perbesaran = F ÷ f. Diameter mengubah cahaya yang terkumpul dan rasio fokus.</p>',btn('design','Ukuran','link','tune'))+
 sep('Praktik fokus',focusUI(m),'<span class="pill '+(m.can?'on':'')+'">Target '+mm(m.req)+'</span>')+
 sep('Masker bukaan',maskControls(m))+
 sep('Bandingkan okuler','<table class="smalltable"><thead><tr><th>Okuler</th><th>Perbesaran</th><th>Pupil</th><th>Medan ≈</th></tr></thead><tbody>'+
 [...new Set([m.ep,...lenses])].sort((a,b)=>b-a).map(e=>{let v=optics(m,e);return '<tr class="'+(m.ep===e?'current':'')+'"><td>'+btn('ep'+e,mm(e),'link')+'</td><td>'+n(v.mag)+'×</td><td>'+mm(v.pupil)+'</td><td>'+n(v.field)+'°</td></tr>'}).join('')+'</tbody></table><p class="mini">Perbandingan memakai bidang semu '+n(m.af)+'° dan offset okuler yang sama. Angka nominal tidak menjamin citra tajam. Atur data aktual melalui Ukuran.</p>'+alertInfo(m),btn('powers','CSV','compact','download'))
}
const isHead=id=>id?.[0]==='A'||id?.[0]==='E';
const headName=m=>m.mount==='az'?'Altazimut':'Ekuatorial';
function switchHead(v,scope,tab){
 stop();let next=scope||(S.scope==='mount'?'mount':'all'),old=model.m.mount;
 if(tab)S.tab=tab;
 if(S.filter==='A'||S.filter==='E')S.filter=v==='az'?'A':'E';
 if(old!==v)S.query='';
 normal(next);
 if(v!==old){
  // The two heads share the tube, focus setting and the ten CAD solids.
  let c={...model.c,mount:v},m=solve(c);
  model={...model,c,m,list:inventory(m,model.parts)};draft=null;app.set(model)
 }else{app.refresh();app.view()}
 render()
}
function selector(m){
 return '<div class="mounts" role="group" aria-label="Jenis dudukan">'+[['az','Altazimut'],['eq','Ekuatorial']].map(([v,k])=>'<button data-head="'+v+'" aria-pressed="'+(m.mount===v)+'" class="'+(m.mount===v?'active':'')+'"><span>'+v.toUpperCase()+'</span>'+k+'</button>').join('')+'</div>'
}
const azNames=['Utara','Timur laut','Timur','Tenggara','Selatan','Barat daya','Barat','Barat laut'];
const dirName=()=>S.alt===90?'Zenit':azNames[Math.round(S.az/45)%8];
function dialFace(k){
 let az=k==='az',ticks=Array.from({length:az?36:19},(_,i)=>'<path transform="rotate('+(az?i*10:i*5)+' 44 44)" d="M44 14v'+(i%(az?9:3)?3.1:6)+'" stroke="'+(i%(az?9:3)?'#759aa9':'#c8e0eb')+'" stroke-width="1.3"/>').join('');
 let path=az?'<circle cx="44" cy="44" r="30"/><path d="M17 44h54M44 17v54" stroke-dasharray="2 3"/>':'<path d="M44 14A30 30 0 0 1 74 44H30M44 14v39"/><path d="M44 44L65 23" stroke-dasharray="2 3"/>';
 let labels=az?[[44,10,'U'],[82,47,'T'],[44,85,'S'],[6,47,'B']]:[[43,10,'90°'],[80,51,'0°']];
 return '<svg aria-hidden="true" viewBox="0 0 88 88"><g stroke="#59828e" fill="none">'+path+ticks+'</g>'+labels.map(([x,y,t])=>'<text text-anchor="middle" font-size="9" fill="#daecf2" x="'+x+'" y="'+y+'">'+t+'</text>').join('')+'<g id="hand-'+k+'"><path d="M44 16l5 29-5 14-5-14Z" fill="#ffb45d"/><path d="M44 59l5-14H39Z" fill="#6592a4"/></g><circle cx="44" cy="44" r="3" stroke="#ffce8d" stroke-width="2" fill="#183447"/></svg>'
}
function axisRow(k,text,hi){
 return '<div class="azctrl"><button aria-label="Kurangi '+text+' satu derajat" data-turn="'+k+'" data-dir="-1">−</button><div>'+cal(k,text,0,hi,.5,'°')+'</div><button aria-label="Tambah '+text+' satu derajat" data-turn="'+k+'" data-dir="1">+</button></div>'
}
function movePanel(m){
 if(S.scope==='ota')return '<p class="mini">Pilih jenis dudukan di atas untuk memasang OTA pada tripod.</p>';
 let reset=btn('eqreset','Posisi awal','link',m.mount==='az'?'':'reset');
 if(m.mount==='eq')return '<div class="motor"><div class="spread"><h3>Gerak ekuatorial</h3>'+reset+'</div>'+cal('ra','Sudut putar RA',-180,180,.5,'°')+cal('dec','Sudut putar DEC',-180,180,.5,'°')+cal('lat','Lintang',-90,90,.5,'°')+cal('wt','Jarak pemberat',145,345,.5,' mm')+'<p class="mini">Perkiraan lengan beban '+mm(m.bal)+' untuk OTA '+n(m.mass)+' kg dan pemberat '+n(m.cw)+' kg. Cek keseimbangan dan jarak terhadap tripod secara fisik.</p></div>';
 return '<div class="motor"><div class="pointing"><div>'+dialFace('az')+'<div><small>AZIMUT</small><b id="azi"></b><em id="bear"></em></div></div><div>'+dialFace('alt')+'<div><small>ELEVASI</small><b id="ele"></b><em id="hgt"></em></div></div></div>'+
 axisRow('az','Azimut',360)+axisRow('alt','Elevasi',90)+
 '<div class="azpres">'+['Utara','Timur','Selatan','Barat'].map((l,i)=>'<button class="compact" data-cardinal="'+i*90+'">'+l+'</button>').join('')+'</div>'+
 '<div class="spread mt mb">'+btn('level','Horizon','link')+btn('up','Zenit','link')+btn('north','Dari atas','link')+reset+'</div><div id="reach"></div></div>'
}
function syncMove(){
 if($('#azi')){
  $('#hand-az').setAttribute('transform','rotate('+S.az+' 44 44)');$('#hand-alt').setAttribute('transform','rotate('+(90-S.alt)+' 44 44)');
  $('#azi').textContent=n(S.az)+'°';$('#ele').textContent=n(S.alt)+'°';$('#bear').textContent=dirName();
  $('#hgt').textContent=S.alt===90?'Zenit':S.alt===0?'Horizon':'Dari horizon';
  for(let u of $$('[data-cardinal]')){let v=+u.dataset.cardinal===S.az%360&&S.alt!==90;u.classList.toggle('active',v);u.setAttribute('aria-pressed',v)}
  let m=model.m,sweep=(m.tubeEnd+m.H+S.draw+(m.angled?m.inLeg+m.bar*.85:46)-m.cg)*Math.sin(S.alt*Math.PI/180);
  let warning=S.alt===90?'Zenit. Azimut menunjukkan posisi meja putar.':'';
  if(sweep>m.pivotHeight-570)warning+=' Periksa ruang bebas antara bagian belakang OTA, tuas dan kaki tripod. Gerak tidak dibatasi oleh deteksi benturan.';
  $('#reach').innerHTML=warning?'<div class="call">'+warning+'</div>':''
 }
}
function poseValue(k,v){
 S[k]=v;
 if(['az','alt','ra','dec','lat'].includes(k)){model.c[k]=model.m[k]=v;if(draft)draft[k]=v}
 if(k==='lat'){let e=model.list.find(a=>a.id==='E02');if(e){let r=inventory(model.m,model.parts).find(x=>x.id==='E02');Object.assign(e,r)}}
}
function point(k,v){
 if(k==='az')v=v<0||v>360?((v%360)+360)%360:v;
 if(k==='alt')v=Math.max(0,Math.min(90,v));
 poseValue(k,v);sync();app.refresh(true)
}

const stages=()=>steps(model.m).map((a,i)=>[...a,i+1]).filter(a=>model.m.angled||a[3]!==6);
function tutor(){
 let arr=stages(),i=arr.findIndex(a=>a[3]===S.step),a=arr[i],guide=S.guide;
 return '<div class="box"><div class="spread"><span class="code">'+(guide?'TAHAP '+(i+1)+' / '+arr.length:'PANDUAN PERAKITAN')+'</span><span class="pill on">'+(guide?a[1]:arr.length+' tahap')+'</span></div><h3 class="mt">'+(guide?a[0]:'Dari tabung ke dudukan')+'</h3><p class="desc">'+(guide?a[2]:'Ikuti pemasangan OTA, lalu gabungkan dengan dudukan '+headName(model.m).toLowerCase()+'. Anda bisa mundur satu tahap untuk melepas bagian.')+'</p><div class="row equal">'+(guide?btn('prev','Mundur','compact')+btn('next',i===arr.length-1?'Dari awal':'Berikutnya','compact primary','arrow'):btn('next','Mulai','compact primary','play')+btn('parts','Komponen','compact','list'))+'</div></div><div class="steps">'+arr.map(([label,id,desc,k],i)=>'<button data-step="'+k+'" class="'+(guide&&k===S.step?'active':guide&&k<S.step?'done':'')+'"><i>'+(guide&&k<S.step?'✓':i+1)+'</i>'+label+'<span class="code">'+id+'</span></button>').join('')+'</div>'
}
function buildPanel(){
 let m=model.m;
 return picked()+selector(m)+movePanel(m)+'<div class="spread mech"><h3>Rakit dan lepas</h3>'+btn('reset','Pulihkan','link','reset')+'</div>'+
 '<div class="row equal mt">'+btn('explode',S.explode>49?'Rakit semua':'Urai semua','primary',S.explode>49?'attach':'split')+btn('combine',S.scope!=='all'||S.detach?'Gabung '+m.mount.toUpperCase():'Lepas OTA','',S.scope!=='all'||S.detach?'attach':'split')+'</div>'+
 cal('explode','Jarak antarbagian',0,100,1,'%')+'<div class="row wrap mb">'+(S.scope!=='mount'?btn('front',S.front?'Lihat OTA':'Objektif',S.front?'compact active':'compact')+btn('rear',S.back?'Lihat OTA':'Focuser & okuler',S.back?'compact active':'compact')+btn('side','Samping','compact')+btn('axial','Depan','compact'):btn('home','Sudut awal','compact'))+'</div>'+
 (S.scope!=='mount'?'<div class="row equal">'+btn('cap',S.cap?'Lepas tutup':'Tutup lensa',S.cap?'compact active':'compact')+btn('finder',S.finder?'Lepas pembidik':'Pasang pembidik','compact')+'</div>':'')+tutor()+
 (S.scope!=='mount'?sep('Focuser dan okuler',focusUI(m)):'')+
 '<p class="mini">Ketuk komponen pada model untuk melihat ukuran, mengisolasi atau melepasnya. Posisi terurai memperlihatkan isi modul pabrikan untuk dipelajari.</p>'
}
function designPanel(){
 let c=draft||model.c;
 let extra=[
  ck('autoOD','Ikuti bukaan untuk ukuran kaca dan tabung',c.autoOD)+ck('autoB','Perkirakan BFL dari fokus efektif',c.autoB),
  ck('autoL','Hitung panjang agar fokus di tengah langkah',c.autoL)+'<p class="mini">Matikan pilihan otomatis untuk mengetik ukuran sendiri.</p>',
  '<div class="row equal mt mb">'+[31.75,50.8].map((v,i)=>btn('bar'+i,(i?'2″':'1¼″')+' · '+mm(v),c.bar===v?'active compact':'compact')).join('')+'</div>',
  '',''
 ];
 let hint=[
  'Ø fisik kaca mencakup tepi yang ditahan. EFL menentukan perbesaran. BFL diukur dari permukaan belakang lensa ke fokus tak hingga.',
  'Panjang potong tidak mencakup tudung, sel dan focuser. Kelonggaran tertera untuk diameter, bukan per sisi.',
  'Tinggi minimum termasuk adaptor. Ukur lintasan diagonal dari bahu masuk ke bahu keluar melalui cermin. Offset positif berarti menjauhi objektif sepanjang berkas.',
  'Masukkan bidang semu sesuai spesifikasi okuler. Diameter barrel yang dipilih berlaku untuk seluruh rangkaian belakang.',
  'Parameter massa hanya untuk perkiraan statis. Periksa kapasitas kepala EQ aktual.'
 ];
 return '<div class="spread"><h2>Ukuran OTA</h2>'+btn('default','Awal','link','reset')+'</div><div class="pres">'+presets.map(([d,f],i)=>btn('preset-'+i,d+' / '+f,c.D===d&&c.F===f?'active':'')).join('')+'</div>'+
 '<p class="mini">Preset mengganti objektif dan mengatur ulang dimensi tabung. Untuk kustom, ubah kolom lalu pilih Terapkan.</p><form id="config" novalidate>'+
 fields.filter((slot,i)=>i!==4||c.mount==='eq').map(([h,...rows],i)=>sep(h,extra[i]+'<div class="grid mt">'+rows.map(([key,label,unit,lo,hi])=>'<label class="field">'+label+' <span>'+unit+'</span><input type="number" inputmode="'+(lo<0?'text':'decimal')+'" name="'+key+'" min="'+lo+'" max="'+hi+'" value="'+c[key]+'" step="any" required><small>'+n(lo)+'–'+n(hi)+'</small></label>').join('')+'</div><p class="mini mb0">'+hint[i]+'</p>')).join('')+
 '<div id="result"></div><div class="footer"><div class="spread mb"><span class="mini" id="info"></span><output id="cut"></output></div><div class="row">'+btn('import','Muat','compact','file')+'<button type="submit" class="primary" style="flex:1">Terapkan ke 3D '+icon('arrow')+'</button></div></div></form>'
}
function currentForm(){
 let c={...(draft||model.c)};for(let el of $$('#config input'))c[el.name]=el.type==='checkbox'?el.checked:el.valueAsNumber;
 return normalize(c)
}
function preview(){
 let c=currentForm();draft=c;
 for(let [k,locked] of Object.entries({G:c.autoOD,od:c.autoOD,bfl:c.autoB,L:c.autoL,diag:!c.angled})){
  let e=read(k);e.readOnly=locked;if(locked)e.value=Number.isFinite(c[k])?+c[k].toFixed(6):''
 }
 let m=solve(c);$('#cut').textContent=m.errors.length?'Cek isian':n(m.mag)+'× · f/'+n(m.ratio);
 $('#info').textContent=m.errors.length?m.errors[0]:'Potong '+mm(m.L)+' · '+(m.can?'fokus terjangkau':'di luar fokus');
 $('#info').classList.toggle('bad',!m.can||!!m.errors.length);
 $('#result').innerHTML=m.errors.length?'<div class="call error">'+m.errors.join('<br>')+'</div>':'<h3>Hasil perhitungan</h3>'+met([['Ø luar / dalam',n(m.od)+' / '+mm(m.ri*2)],['Panjang potong',mm(m.L)],['Langkah perlu',mm(m.req)],['Saran panjang',mm(m.ideal)],['Cetakan terlebar',mm(m.largest)],['Margin tiap sisi',mm(m.margin)]])+
 '<p class="mini">Kebutuhan langkah = BFL − 12 − panjang tabung − tinggi minimum − jalur diagonal − offset okuler.</p>'+alertInfo(m)+'<button class="diagram" type="button" data-act="drawing" aria-label="Perbesar skema">'+drawing(m)+'</button>'
}
function report(errors){$('#result').innerHTML='<div class="call error">'+errors.join('<br>')+'</div>';$('#result').scrollIntoView({block:'nearest'})}
function matchList(){
 let q=S.query.toLowerCase(),f=S.filter;
 let matches=model.list.filter(a=>(a.name+' '+a.size+' '+a.id+' '+a.note).toLowerCase().includes(q)&&(f==='all'||f==='ota'&&!isHead(a.id)||f===a.id[0]||f==='buy'&&a.kind==='Beli'||f==='cut'&&a.kind==='Potong'));
 $('#parts').innerHTML='<div class="notice">'+matches.length+' dari '+model.list.length+' jenis · pilih untuk detail</div>'+matches.map(a=>'<button data-part="'+a.id+'" class="part '+(S.pick===a.id?'active':'')+'"><span class="code">'+a.id+'</span><span><strong>'+a.name+'</strong><small>'+a.size+'</small><small>'+a.kind+' · '+a.note+'</small></span><span class="count">×'+a.count+'</span></button>').join('')
}
function partsPanel(){
 return picked()+selector(model.m)+'<div class="spread"><h2>Daftar komponen</h2>'+btn('csv','CSV','compact','download')+'</div><p>Ukuran dalam mm. Kode '+(model.m.mount==='az'?'A untuk altazimut':'E untuk ekuatorial')+'. Isi modul bertanda Termasuk sudah ada di unit induknya.</p><div class="row mb"><input type="search" id="search" placeholder="Cari nama atau kode" aria-label="Cari komponen" style="flex:1"><select id="filter" aria-label="Kelompok komponen" style="width:43%">'+Object.entries({all:'Semua',ota:'OTA saja',P:'Cetak 3D',O:'Optik & alat',T:'Tabung dan mekanik',H:'Pengikat',[model.m.mount==='az'?'A':'E']:headName(model.m),buy:'Beli',cut:'Potong'}).map(([k,t])=>'<option value="'+k+'">'+t+'</option>').join('')+'</select></div><div id="parts"></div>'
}
function render(keep=false){
 let y=panel.scrollTop;panel.innerHTML=({build:buildPanel,optics:opticsPanel,design:designPanel,parts:partsPanel})[S.tab]();
 if($('#search')){$('#search').value=S.query;$('#filter').value=S.filter;matchList()}
 if($('#config')){
  $('#config').onsubmit=e=>{e.preventDefault();if(setModel(currentForm(),true))toast('Model dan daftar ukuran diperbarui.')};
  $$('#config button[data-act]').forEach(el=>el.type='button');preview()
 }
 sync();panel.scrollTop=keep?y:0
}
function popup(title,html){$('#modalTitle').textContent=title;$('#content').innerHTML=html;modal.showModal();modal.scrollTop=0}
const action=(k,t,d,ico,pr=false)=>'<button class="export '+(pr?'primary':'')+'" data-act="'+k+'">'+icon(ico)+'<span>'+t+'<small>'+d+'</small></span></button>';
function exportUI(){
 let m=model.m;
 popup('Ekspor proyek','<p>Ukuran aktif <strong>'+n(m.D)+' / '+n(m.F)+' mm · '+headName(m)+'</strong>. Terapkan perubahan sebelum mengekspor. Berkas dibuat langsung di perangkat Anda.</p>'+
 action('zip','Paket prototipe · ZIP','10 STL, CAD OpenSCAD, SVG, CSV dan JSON sesuai ukuran aktif.','download',true)+
 action('sheet','Lembar rakit · HTML','Enam halaman bergambar. Buka di peramban untuk mencetak atau menyimpan sebagai PDF.','book')+
 action('glb','Rakitan yang terlihat · GLB','Model presentasi 3D dalam meter. Buka di Blender atau penampil glTF.','cube')+
 action('plan','Skema jalur cahaya · SVG','Potongan memanjang 1:1, fokus dan jalur berkas.','sun')+
 action('csv','Daftar komponen · CSV','Nama, bahan, kuantitas, dimensi dan keterangan.','list')+
 action('datum','Koordinat dan panjang · CSV','Posisi lensa, baffle, cermin dan bahu okuler.','tune')+
 action('powers','Perbesaran · CSV','Perbandingan okuler dan perkiraan bidang pandang.','list')+
 action('json','Simpan ukuran · JSON','Impor kembali di studio. Tidak menyimpan kamera.','file')+
 action('import','Impor ukuran · JSON','Muat konfigurasi proyek yang sudah disimpan.','reset')+
 action('png','Gambar model · PNG','Simpan sudut kamera aktif tanpa panel dan label.','photo')+
 '<div class="call">Jangan cetak rakitan GLB sebagai alat fungsional. Bagian cetak bertanda P. Pastikan margin alas dan ukuran kupon uji. '+(m.margin<5?'Komponen melebihi area dengan margin 5 mm.':'')+'</div>')
}
const refs=[
 ['https://aa.usno.navy.mil/faq/alt_az','U.S. Naval Observatory — azimut dan elevasi'],
 ['https://www.celestron.com/blogs/knowledgebase/should-i-use-an-alt-az-or-equatorial-mount','Celestron — dudukan altazimut dan ekuatorial'],
 ['https://skyandtelescope.org/stargazing-and-observing/stargazers-corner/simple-formulas-for-the-telescope-owner/','Sky & Telescope — perbesaran, pupil dan medan'],
 ['https://www.celestron.com/blogs/knowledgebase/how-to-determine-which-eyepieces-to-use-with-your-telescope','Celestron — pemilihan okuler'],
 ['https://www.edmundoptics.com/knowledge-center/application-notes/optics/understanding-optical-lens-geometries/','Edmund Optics — EFL dan BFL'],
 ['https://www.celestron.com/pages/how-to-choose-the-right-telescope-accessories','Celestron — diagonal dan aksesori'],
 ['https://eclipse.aas.org/eye-safety/optics-filters','American Astronomical Society — keselamatan mata']
];
function help(){
 let m=model.m;
 popup('Refraktor R2 · Panduan','<p>SamawatLab Instrument Studio · Muhammad Thoyfur</p><div class="call error"><b>Untuk langit malam.</b> Jangan arahkan teleskop atau pembidik ke Matahari. Masker P10 hanya untuk percobaan bukaan.</div>'+
 '<ol><li><b>Optik.</b> Masukkan diameter objektif dan kedua panjang fokus dalam mm. Tekan Enter atau ketuk di luar kolom. Bandingkan okuler dan geser drawtube untuk mencari fokus. Bulan hanya ilustrasi ukuran relatif. Kekaburan tidak dikalibrasi.</li>'+
 '<li><b>Rakit.</b> Urai rakitan, ikuti tahap, atau ketuk bagian untuk melepas dan mengisolasi. Gunakan Lihat focuser untuk mempelajari cermin. Untuk menampilkan kembali seluruh tabung, pilih OTA.</li>'+
 '<li><b>Ukuran.</b> Matikan pengaturan otomatis untuk memasukkan diameter luar, panjang tabung dan BFL terukur. Ubah lintasan diagonal dan tinggi focuser, lalu pilih Terapkan ke 3D. Ekspor menggunakan data yang sudah diterapkan.</li>'+
 '<li><b>Komponen.</b> Cari kode P untuk prototipe cetak, O untuk optik, T untuk tabung dan mekanik, H untuk perlengkapan, A untuk dudukan altazimut dan E untuk ekuatorial. Daftar dan ekspor mengikuti jenis dudukan yang dipilih. Objek 3D yang terurai tidak menunjukkan urutan servis komponen pabrikan.</li></ol>'+
 '<h3>Dua dudukan, satu tabung</h3><p>Pilih <b>OTA + AZ</b> untuk altazimut atau <b>OTA + EQ</b> untuk ekuatorial. Menu <b>Dudukan</b> menampilkan kepala dan tripod tanpa tabung. Gunakan <b>Lepas OTA</b> untuk melihat jarak antara sadel dan rel. Urai semua memisahkan subrakitan untuk dipelajari.</p>'+
 '<p>Azimut dimulai di utara 0°, bertambah ke timur 90°, selatan 180° dan barat 270°. Elevasi 0° sejajar horizon dan 90° mengarah ke zenit. Di zenit, azimut hanya menunjukkan posisi meja. Gunakan tombol arah atau geser sudut. Pilih Dari atas untuk melihat utara di atas layar. Pada dudukan AZ, diagonal diposisikan ke atas saat rotasi okuler 0°. Sudut, pilihan dudukan dan ukuran ikut tersimpan di JSON R2. JSON R1 akan terbuka dengan EQ.</p>'+
 '<p>Sudut menggerakkan model mekanis. Periksa gerak nyata, keseimbangan dan ruang bebas sebelum memasang optik. Arah pada panel memakai utara acuan dan tidak mengikuti rotasi kamera.</p>'+
 '<h3>Arah dan gerak</h3><p>Seret dengan satu jari untuk memutar. Gunakan dua jari untuk geser dan zoom, atau gunakan tetikus dan roda gulir. Setelah menyentuh area 3D, tombol panah memutar pandangan dan Home memulihkannya. RA dan DEC adalah sudut relatif sumbu mekanis.</p>'+
 '<h3>Fokus dan diagonal</h3><p>Objektif memiliki fokus efektif '+mm(m.F)+'. Fokus belakang '+mm(m.bfl)+' diukur dari titik pusat permukaan kaca paling belakang. Estimasi otomatis EFL dikurangi 5 mm hanya contoh. Lintasan saat ini adalah 12 + '+n(m.L)+' + '+n(m.H)+' + '+n(m.draw)+' + '+n(m.path)+' + ('+n(m.offset)+') = '+mm(m.seat+m.offset)+'.</p>'+
 '<p>Pilih Lurus untuk melepas diagonal beserta cerminnya. Dalam mode panjang otomatis, tabung ikut berubah. Untuk menguji tabung yang sama, kunci panjang secara manual di Ukuran dan periksa apakah perlu selongsong ekstensi. Gunakan mode Sinar untuk melihat lintasan biru dan jingga. Titik tambahan menandai bidang okuler saat fokus meleset.</p>'+
 '<h3>Batas simulasi</h3><p>Rasio fokus dihitung dari EFL dibagi bukaan efektif. Pupil keluar adalah bukaan efektif dibagi perbesaran. Perkiraan medan memakai bidang semu dibagi perbesaran, dibatasi diameter barrel dikurangi 4 mm. Model paraaksial untuk benda jauh ini mengabaikan aberasi dan pemotongan berkas di luar sumbu. Geometri lensa hanya ilustrasi.</p>'+
 '<p>Ukur bagian fisik dan uji fokus dengan jig sebelum memotong tabung. Uji kupon P09 dan gunakan beban tiruan sebelum memasang optik. Periksa kekuatan sambungan dan kapasitas dudukan secara terpisah.</p>'+
 '<h3>Rujukan</h3><ul>'+refs.map(([u,t])=>'<li><a href="'+u+'" target="_blank" rel="noopener noreferrer">'+t+'</a></li>').join('')+'</ul><details><summary>Lisensi pustaka</summary><pre id="licenses" style="font-size:11px;white-space:pre-wrap;overflow-wrap:anywhere"></pre></details>');$('#licenses').textContent=legal
}
function stage(k){let view=k<=8?'ota':k===9?'mount':'all';normal(view);S.step=k;S.guide=true;update(true,true)}
function setTab(t){
 stop();S.tab=t;
 if(t==='optics'&&(S.scope!=='ota'||S.iso||S.front||S.step<10||S.explode||S.hide.size||S.cap||S.pick)){normal('ota');app.refresh();app.view()}
 render()
}
function unfold(){
 let start=S.explode,end=S.explode>49?0:100,home=S.iso||S.rays,{front,back}=S;
 normal();Object.assign(S,{front,back});S.explode=start;render(true);app.refresh(true);if(home)app.view();
 let tick=performance.now();
 let frame=t=>{
  let v=Math.min(1,Math.max(0,(t-tick)/740));S.explode=Math.round(start+(end-start)*v*v*(3-2*v));
  app.refresh(true);sync();if(v<1)run=requestAnimationFrame(frame);else{run=0;render(true)}
 };if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)tick-=1000;run=requestAnimationFrame(frame)
}
function controls(id){
 let m=model.m;
 if(id.startsWith('preset-')||id==='default'){
  let [D,F]=presets[id==='default'?2:+id.slice(7)];normal(S.scope==='mount'?'all':S.scope);let next={...def,D,F,bed:m.bed,mount:m.mount,az:m.az,alt:m.alt,ra:m.ra,dec:m.dec,...(id==='default'?{}:{ep:m.ep,af:m.af,angled:m.angled})};if(setModel(next))toast('Objektif '+D+'/'+F+' diterapkan.');return
 }
 if(id.startsWith('ep')&&Number.isFinite(Number(id.slice(2)))){change({ep:+id.slice(2)});return}
 if(id.startsWith('bar')){draft=currentForm();let two=id==='bar1';draft.bar=two?50.8:31.75;draft.diag=two?110:80;render(true);toast('Lintasan contoh '+mm(draft.diag)+'. Sesuaikan dengan unit Anda.');return}
 if(id==='drawing'){let p=solve(currentForm());if(p.errors.length)return;modal.classList.add('gallery');popup('Jalur cahaya · pratinjau','<div class="diagram">'+drawing(p)+'</div><p>Gambar diperkecil agar muat di layar. Ekspor SVG menggunakan ukuran yang sudah diterapkan.</p>');return}
 if(['one','sheet','powers','plan','glb','csv','datum','zip','json','png','import'].includes(id)){
  if(modal.open)modal.close();let name='Refraktor-'+m.D+'-'+m.F+'-'+m.mount.toUpperCase();
  if(id==='sheet'){
   stop();toast('Menyiapkan lembar rakit…');
   try{download(booklet(model,gl?app.portraits():[],refs),name+'-Lembar-rakit.html','text/html;charset=utf-8');toast('Lembar rakit dibuat.')}catch(err){toast('Ekspor gagal. '+err.message);console.error(err)}
   return
  }
  if(id==='one'){let g=model.cad[S.pick];download(S.pick[0]==='P'?stl(g):svg(g),name+'-'+S.pick+'-x'+g.a.count+(S.pick[0]==='P'?'.stl':'.svg'))}
  if(id==='zip'){toast('Menyiapkan berkas…');setTimeout(()=>{download(archive(model,legal),name+'-Prototipe.zip','application/zip');toast('Paket prototipe dibuat.')},50)}
  if(id==='glb'){toast('Membuat model GLB…');app.glb().then(()=>toast('Model GLB dibuat.')).catch(e=>toast(e.message))}
  if(id==='plan')download(drawing(m),name+'-Optik.svg','image/svg+xml');
  if(id==='csv')download(table(model),name+'-Daftar.csv','text/csv;charset=utf-8');
  if(id==='datum')download(datum(model),name+'-Koordinat.csv','text/csv;charset=utf-8');
  if(id==='powers')download(powers(model),name+'-Perbesaran.csv','text/csv;charset=utf-8');
  if(id==='json')download(configText(model.c),name+'.json','application/json');
  if(id==='import')$('#load').click();if(id==='png')app.snapshot();return
 }
 if(id==='parts'||id==='design'){setTab(id);return}
 if(id==='mask'){change({masked:!m.masked,mask:m.masked?m.D:Math.max(25,Math.round(m.D*.75))});return}
 if(id==='prev'||id==='next'){
  let a=stages(),ix=a.findIndex(v=>v[3]===S.step);if(!S.guide)ix=-1;stage(a[(ix+a.length+(id==='prev'?-1:1))%a.length][3]);return
 }
 if(id==='explode'){unfold();return}
 if(id==='north'){app.view('north');toast('Tampak atas · utara di atas, timur di kanan.');return}
 if(id==='axial'||id==='side'||id==='home'){app.view(id);return}
 if(id==='focus'){S.draw=m.draw;sync();app.refresh(true);return}
 stop();let home=false;
 if(id==='rear'||id==='front'){let k=id==='rear'?'back':'front',t=!S[k];normal('ota');S[k]=t;home=true}
 if(id==='trace'){let t=!S.rays;normal('ota');S.rays=t;home=true}
 if(id==='combine'){let t=S.scope==='all'&&!S.detach;normal('all');S.detach=t;home=true}
 if(id==='reset'||id==='ota'){normal('ota');Object.assign(S,{roll:0,draw:m.draw,finder:true});home=true}
 if(id==='eqreset'){for(let k of m.mount==='az'?['az','alt']:['ra','dec'])poseValue(k,def[k]);S.wt=Math.max(145,Math.min(345,m.bal));home=true}
 if(id==='level'||id==='up'){point('alt',id==='up'?90:0);return}
 if(id==='finder'||id==='cap'){let on=!S[id],k=id==='cap'?'P04':'O05';S[id]=on;S.hide.delete(k);if(S.pick===k)S.pick=null;S.iso=null;S.back=false;S.front=false;S.rays=false;S.step=10;S.guide=false}
 if(id==='solo'&&S.pick){S.iso=S.pick;S.step=10;S.explode=0;S.detach=false;home=true}
 if(id==='uniso'||id==='clear'){S.pick=null;home=!!S.iso;S.iso=null}
 if(id==='hide'&&S.pick){S.hide.add(S.pick);if(S.pick==='O02')S.hide.add('O03');if(S.pick==='P04')S.cap=false;S.pick=null}
 if(id==='unhide'){if(S.hide.has('P04'))S.cap=true;S.hide.clear()}
 update(!['solo','uniso','clear','hide','unhide'].includes(id),home)
}
function setup(){
 $('#save').onclick=exportUI;$('#help').onclick=help;$('#close').onclick=()=>modal.close();
 $('#load').onchange=async e=>{let file=e.target.files[0];if(!file)return;try{if(file.size>1e5)throw Error('JSON terlalu besar.');let c=configFrom(JSON.parse(await file.text()));if(solve(c).errors.length)throw Error(solve(c).errors[0]);normal('all');S.tab='build';if(setModel(c))toast('Ukuran dan dudukan dimuat.')}catch(x){toast('Gagal memuat. '+x.message)}e.target.value=''};
 for(let id of ['home','fit'])$('#'+id).onclick=()=>app.view(id);
 $('#zoomIn').onclick=()=>app.zoom(1.28);$('#zoomOut').onclick=()=>app.zoom(1/1.28);$('#full').onclick=()=>document.body.classList.toggle('big');
 $('#night').onclick=()=>{S.night=document.body.classList.toggle('night');sync()};
 $('#labels').onclick=()=>{S.labels=!S.labels;sync();app.refresh()};
 modal.onclose=()=>modal.classList.remove('gallery');
 $('#rays').onclick=()=>controls('trace');
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape')document.body.classList.remove('big');
  if(e.target.dataset?.short&&e.key==='Enter'){e.preventDefault();e.target.blur();return}
  if(document.activeElement!==$('#area'))return;let k={ArrowLeft:[-.1,0],ArrowRight:[.1,0],ArrowDown:[0,.1],ArrowUp:[0,-.1]}[e.key];if(k){e.preventDefault();app.turn(...k)}if(e.key==='Home')app.view()
 });
 document.addEventListener('click',e=>{
  let el=e.target.closest('button');if(!el)return;let q=el.dataset;
  if(q.combined){switchHead(q.combined,'all','build');return}
  if(q.head){switchHead(q.head,undefined,S.tab);return}
  if(q.turn){point(q.turn,S[q.turn]+Number(q.dir));return}
  if(q.cardinal!==undefined){point('az',Number(q.cardinal));return}
  if(q.scope){if(q.scope==='mount')S.tab='build';setScope(q.scope);return}
  if(q.tab){setTab(q.tab);return}
  if(q.path){
   let angled=q.path==='diag';if(angled===model.c.angled)return;
   let last=model.m.L;if(change({angled},true)&&model.m.autoL)toast('Panjang otomatis berubah dari '+n(last)+' ke '+mm(model.m.L)+'.');return
  }
  if(q.part){choose(q.part);return}
  if(q.shift){let k=q.shift;change({[k]:+(model.c[k]+(+q.by)).toFixed(4)});return}
  if(q.step){stage(+q.step);return}
  if(q.act){e.preventDefault();controls(q.act);return}
 });
 panel.addEventListener('input',e=>{
  let el=e.target,k=el.dataset.key;
  if(el.id==='search'){S.query=el.value;matchList();return}
  if(el.id==='filter'){S.filter=el.value;matchList();return}
  if(el.id==='mask'){$('#maskout').textContent=mm(+el.value);el.style.setProperty('--bar',((el.value-25)/(model.m.D-25)*100)+'%');return}
  if(el.closest('#config')){preview();return}
  if(!k)return;
  poseValue(k,+el.value);if(['az','alt'].includes(k))syncMove();
  if(k==='explode'){stop();S.step=10;S.guide=false;S.detach=false;S.iso=null;S.rays=false;S.hide.clear();S.pick=null}
  if((k==='draw'||k==='roll')&&(S.iso||S.scope==='mount'||S.front||S.step<7)){normal('ota');app.refresh(true)}
  if(k==='draw'||k==='roll')drawFocus();
  syncSlider(el);app.refresh(k==='explode');if(k==='explode'){
   sync();let b=$('[data-act=explode]');if(b)b.innerHTML=icon(S.explode>49?'attach':'split')+(S.explode>49?'Rakit semua':'Urai semua')
  }
 });
 panel.addEventListener('change',e=>{
  let el=e.target,k=el.dataset.key;
  if(el.dataset.short){let f=el.dataset.short;if(!change({[f]:el.valueAsNumber}))el.value=model.c[f];return}
  if(el.id==='mask'){change({mask:+el.value});return}
  if(k==='explode'||(k==='draw'||k==='roll')&&S.tab==='build')render(true);
  if(['az','alt','ra','dec','lat','draw','roll','wt'].includes(k))app.refresh(true)
 })
}
async function start(){
 let wasm=Uint8Array.from(atob('__WASM__'),x=>x.charCodeAt(0)),mo=await Module({wasmBinary:wasm});mo.setup();M=mo.Manifold;
 try{app=studio($('#area'),S,choose)}catch(e){gl=false;console.error(e);const noop=()=>{};app={set:noop,refresh:noop,view:noop,has:()=>false,where:()=>0,zoom:noop,turn:noop,direction:[0,0,1],glb:async()=>{throw Error('WebGL tidak aktif')},snapshot:()=>toast('WebGL tidak aktif')};$('#loading').textContent='Tampilan 3D memerlukan WebGL. Buka index.html di Chrome atau Edge dengan akselerasi grafis aktif. Ukuran, daftar dan STL tetap dapat digunakan.'}
 setup();if(!setModel({...def}))throw Error('Model tidak selesai dibuat');if(gl)$('#loading').remove();
 document.body.dataset.ready='1';
 /*TEST*/
}
start().catch(e=>{console.error(e);if($('#loading'))$('#loading').textContent='Studio tidak dapat dibuka. Coba Chrome atau Edge terbaru. '+e.message});
