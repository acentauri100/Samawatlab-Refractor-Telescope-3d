import {fmt as f} from './model.js';
export function drawing(m){
 const {L,D,F,R,ri,cell,hood,front,tubeEnd,bfl,delta,mirror,shoulder,bar,drawLength,inLeg,outLeg,angled,offset,edge,stop}=m;
 let x0=front+38,X=s=>s+x0,Y=y=>cy-y,cy=104+Math.max(hood+20,outLeg+62,angled?bfl-mirror+10:0),bottom=cy+hood+22,w=Math.ceil(X(Math.max(bfl,mirror+bar+60))+100),h=Math.ceil(bottom+110);
 const line=(x,y,u,v,c='#344e60',t=.48,da='')=>'<path d="M'+x+' '+y+'L'+u+' '+v+'" fill="none" stroke="'+c+'" stroke-width="'+t+'" stroke-dasharray="'+(da||'none')+'"/>',
 tx=(x,y,txt,sz=5,anc='start',c='#172d44')=>'<text x="'+x+'" y="'+y+'" font-weight="500" text-anchor="'+anc+'" font-size="'+sz+'" fill="'+c+'">'+txt+'</text>',
 rect=(x,y,l,t,c)=>'<rect x="'+x+'" y="'+y+'" width="'+l+'" height="'+t+'" fill="'+c+'"/>',
 dim=(a,b,y,v)=>line(a,y,b,y)+[a,b].map(x=>line(x-1.5,y+2,x+1.5,y-2)).join('')+tx((a+b)/2,y-3,v,5,'middle'),
 dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 let drawing='',beam='',texts='';
 for(let j of [-1,1]){
  drawing+=rect(X(-front),Y(j*hood)-1,front+2,2,'#158081')+rect(X(12),Y(j*R)-(j<0?m.wall:0),L,m.wall,'#263e56');
  drawing+=rect(X(-edge-7.5),Y(j>0?cell:D/-2),19.5+edge,cell-D/2,'#264961');
  drawing+=rect(X(tubeEnd),Y(j*(bar/2+8))-3,m.H-10,6,'#163248')+rect(X(shoulder-drawLength),Y(j*(bar/2+1.75))-1.75,drawLength,3.5,'#718ba2');
  for(let q of m.baffles)drawing+=line(X(q.s),Y(j*q.hole/2),X(q.s),Y(j*ri),'#263e56',3);
  let y=stop*j/2;
  beam+=line(17,Y(y),X(-delta),Y(y),'#1684b2',.8);
  if(angled&&mirror<bfl){
   let hi=y*(bfl-mirror)/(F+y),xi=mirror+hi;
   beam+=line(X(-delta),Y(y),X(xi),Y(hi),'#e17b21',.9)+line(X(xi),Y(hi),X(mirror),Y(bfl-mirror),'#e17b21',.9)
  }else beam+=line(X(-delta),Y(y),X(bfl),cy,'#e17b21',.9)
 }
 drawing+='<path d="M'+X(-2-edge)+' '+Y(m.G/2)+'q-4 '+m.G/2+' 0 '+m.G+'h'+edge+'q4 '+(-m.G/2)+' 0 '+(-m.G)+'Z" fill="#b1e2e9" stroke="#216678" stroke-width=".5"/>';
 drawing+=line(21,cy,w-33,cy,'#7793a0',.4,'4 3')+line(X(-delta),Y(hood+10),X(-delta),bottom,'#398183',.45,'4 2');
 if(angled){
  let t=(bar-4)/2;
  drawing+=line(X(mirror-t),Y(-t),X(mirror+t),Y(t),'#116670',2);
  for(let j of [-1,1])drawing+=rect(X(mirror+j*(bar/2+2))-2,Y(outLeg),4,outLeg-bar*.5,'#435974');
  drawing+=rect(X(mirror-bar*.57),Y(outLeg+31),bar*1.14,31,'#314960');
  drawing+=line(X(mirror-bar*.65),Y(outLeg+offset),X(mirror+bar*.65),Y(outLeg+offset),'#e37218',.8);
  texts+=tx(X(mirror+bar*.75),Y(outLeg+10),'Okuler '+f(m.ep)+' mm',4.7)+tx(X(mirror+bar*.6),cy+19,'Cermin 45°',4.7);
 }else drawing+=rect(X(shoulder),cy-bar*.56,38,bar*1.12,'#314960');
 let folded=angled&&mirror<bfl;
 beam+=dot(X(folded?mirror:bfl),Y(folded?bfl-mirror:0),2.1,'#e87312');
 texts+=tx(16,20,'SamawatLab   /   Refraktor R2     '+f(D)+'–'+f(F)+' mm',8.5)+tx(16,33,'Bidang meridian  ·  Panjang dalam mm  ·  Geometri nominal 1:1  ·  Model paraaksial, bukan profil gerinda lensa',4.6);
 texts+=tx(X(-edge),Y(hood+18),'Objektif Ø'+f(D),5,'middle')+tx(X(tubeEnd-2),Y(hood+18),'Flensa',5,'middle');
 for(let s of [12,tubeEnd])texts+=line(X(s),cy+R+1,X(s),bottom+12,'#728494',.4,'2 1');
 texts+=dim(X(12),X(tubeEnd),bottom+8,'Panjang tabung  '+f(L)+' mm')+tx(16,bottom+28,'BFL '+f(bfl)+' mm   /   kebutuhan langkah '+f(m.req)+' mm dari '+f(m.travel)+' mm   /   '+(m.can?'fokus terjangkau':'di luar jangkauan'),5.4);
 texts+=tx(16,bottom+41,'Lintasan sampai bidang okuler = 12 + '+f(L)+' + '+f(m.H)+' + '+f(m.draw)+' + '+f(m.path)+' + ('+f(offset)+') = '+f(m.seat+offset)+' mm.',5)+tx(16,bottom+53,'Biru masuk   /   Jingga terfokus   /   Titik jingga menandai fokus ideal   /   Gambar komponen disederhanakan.',4.6);
 texts+=tx(16,bottom+65,'EFL '+f(F)+' mm   ·   Okuler '+f(m.ep)+' mm   ·   '+f(m.mag)+'×   ·   BFL '+(m.autoB?'asumsi, ukur dahulu':'manual, verifikasi pada jig')+'.',5.2)+dim(16,116,bottom+88,'Kalibrasi 100 mm');
 return '<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'mm" height="'+h+'mm" viewBox="0 0 '+w+' '+h+'" font-family="Arial,sans-serif"><title>Jalur optik refraktor</title>'+rect(0,0,w,h,'white')+'<g id="OPTICS">'+drawing+'</g><g id="RAYS">'+beam+'</g><g id="LABELS">'+texts+'</g></svg>'
}
