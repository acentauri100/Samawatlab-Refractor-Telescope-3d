import * as T from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';

import {GLTFExporter} from 'three/examples/jsm/exporters/GLTFExporter.js';
import {toCreasedNormals} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {pol,RD,fmt as n} from './model.js';
import {download} from './files.js';
const V=(...a)=>new T.Vector3(...a),zero=[0,0,0],X=V(1,0,0),Y=V(0,1,0),Z=V(0,0,1);
function group(parent,x=0,y=0,z=0){let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g}
function geom(g){let b=new T.BufferGeometry();b.setAttribute('position',new T.BufferAttribute(g.v,3));b.setIndex(new T.BufferAttribute(g.index,1));let sm=toCreasedNormals(b,.45);b.dispose();return sm}
function mat(color,metalness=.22,roughness=.48){
 let m=new T.MeshPhongMaterial({color,specular:new T.Color().setScalar(.06+metalness*.49),shininess:Math.round(12+Math.pow(1-roughness,2)*100),side:T.DoubleSide});
 m.userData={metalness,roughness};return m
}
function studioLight(){
 const faces=[];
 for(let i=0;i<6;i++){
  let c=document.createElement('canvas');c.width=c.height=128;let ctx=c.getContext('2d');
  let g=ctx.createLinearGradient(0,0,0,128);
  for(let [v,col] of [[0,'#d7edff'],[.32,'#fafcff'],[.48,'#657e93'],[.52,'#37495b'],[.66,'#acbcc9'],[1,'#36495c']])g.addColorStop(v,col);
  ctx.fillStyle=i===2?'#e0ecf2':i===3?'#435163':g;ctx.fillRect(0,0,128,128);
  if(i!==2&&i!==3){ctx.fillStyle='#e5f4ff';ctx.fillRect(15,0,6,112);ctx.fillStyle='white';ctx.fillRect(95,0,20,88)}
  faces.push(c)
 }
 let map=new T.CubeTexture(faces);map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true;return map
}
const materials={black:mat(0x10192b,.43,.38),rubber:mat(0x101827,.05,.78),mid:mat(0x38495b,.54,.32),steel:mat(0x71879b,.77,.26),chrome:mat(0xd1e1e9,.86,.23),blue:mat(0x255da1,.33,.38),orange:mat(0xf17a12,.31,.39),gold:mat(0xffb537,.58,.3),ice:mat(0xe4edf0,.28,.39),glass:mat(0x98cee7,.84,.11),wood:mat(0xcd9660,.03,.72),wood2:mat(0x906540,.04,.76),aqua:mat(0x049f9b,.2,.33),ray:new T.MeshBasicMaterial({color:0xff711c}),incoming:new T.MeshBasicMaterial({color:0x0084bf}),lens:mat(0x136080,.46,.14),pick:mat(0x00bab5,.17,.39)};
Object.assign(materials,{snow:mat(0xfafafa,.32,.29),coat:mat(0x135d93,.55,.18),copper:mat(0xf38c36,.59,.28),teal:mat(0x107e89,.52,.3),deep:mat(0x072c4c,.34,.27),ghost:new T.MeshBasicMaterial({color:0x7198af,transparent:true,opacity:.099,depthWrite:false,side:T.FrontSide}),focus:new T.MeshBasicMaterial({color:0xef6432})});
const cols={P01:'mid',P02:'black',P03:'snow',P04:'rubber',P05:'rubber',P06:'rubber',P07:'rubber',P08:'mid',P09:'teal',P10:'black'};
function builder(model,S){
 let root=new T.Group(),{m,cad}=model,parts={},records=[],geos=new Set(),cg={},cache=new Map();
 const {D,F,G,R,bar,H,edge,ri,od,L,fit,cell,hood,front,cover,planeFace,tubeEnd,bfl,ep,pcd,spacing,flange}=m;let texs=[];
 for(let [k,g] of Object.entries(cad)){cg[k]=geom(g);geos.add(cg[k])}
 function get(key,fn){if(!cache.has(key)){let g=fn();geos.add(g);cache.set(key,g)}return cache.get(key)}
 function piece(parent,id,step,move=zero,pos=zero){
  let g=group(parent,...pos);g.name=id+' '+(model.list.find(a=>a.id===id)?.name||'');g.userData.id=id;
  let rec={g,id,step,move:V(...move),base:V(...pos)};records.push(rec);(parts[id]??=[]).push(rec);return g
 }
 function mesh(o,g,color,pos=zero){
  let a=new T.Mesh(g,materials[color]);a.userData.c=color;a.position.set(...pos);o.add(a);return a
 }
 function cyl(o,color,r,h,pos,axis='z',rr=r,seg=40){
  let g=get(['c',r,h,rr,seg].join(),()=>new T.CylinderGeometry(rr,r,h,seg));let a=mesh(o,g,color,pos);
  if(axis==='z')a.rotation.x=Math.PI/2;if(axis==='x')a.rotation.z=-Math.PI/2;return a
 }
 function box(o,col,w,h,l,pos){return mesh(o,get(['b',w,h,l].join(),()=>new T.BoxGeometry(w,h,l)),col,pos)}
 function line(o,col,r,a,b,seg=12){let v=V(...a),w=V(...b),h=w.distanceTo(v),ob=cyl(o,col,r,h,v.clone().lerp(w,.5).toArray(),'y',r,seg);ob.quaternion.setFromUnitVectors(Y,w.sub(v).normalize());return ob}
 function ring(o,col,r1,r2,h,pos,axis='z'){
  let g=get(['a',r1,r2,h].join(),()=>{let shape=new T.Shape(),hole=new T.Path();shape.absarc(0,0,r1,0,Math.PI*2,false);hole.absarc(0,0,r2,0,Math.PI*2,true);shape.holes.push(hole);let g=new T.ExtrudeGeometry(shape,{depth:h,curveSegments:46,bevelEnabled:false});g.translate(0,0,-h/2);return toCreasedNormals(g,.39)});
  let a=mesh(o,g,col,pos);if(axis==='y')a.rotation.x=-Math.PI/2;if(axis==='x')a.rotation.y=Math.PI/2;return a
 }
 function printed(o,id,step,move,pos,rot=zero){let a=piece(o,id,step,move,pos);mesh(a,cg[id],cols[id]).rotation.set(...rot.map(x=>x*RD),'ZYX');return a}
 function screw(o,pos,axis='z',radius=4,col='steel'){return cyl(o,col,radius,4,pos,axis,radius,6)}
 function dial(g,rad,z,ang='z'){
  let holder=group(g);if(ang==='y')holder.rotation.x=-Math.PI/2;
  cyl(holder,'chrome',rad,15,[0,0,z]);for(let i=0;i<60;i++){let line=box(holder,i%5?'mid':'black',i%5?.78:1.6,1,i%5?5:11,[...pol(rad,i*6),z]);line.rotation.z=(90+i*6)*RD}
 }
 let support=group(root),eq=group(support),ota=group(root),free=group(root),coupon=group(root);
 let trig=piece(support,m.mount==='az'?'A01':'E01',9,[0,-90,0]);
 cyl(trig,'black',72,45,[0,610,0],'y',78);cyl(trig,'orange',75,6,[0,630,0],'y');
 for(let i=0;i<3;i++){
  let h=group(trig);h.rotation.y=(180+120*i)*RD;
  let a=[0,605,59],b=[0,16,390],v=V(...b).sub(V(...a)),g=group(h,...a);g.quaternion.setFromUnitVectors(Y,v.clone().normalize());let len=v.length();
  for(let [r,l,y,col] of [[26,len*.61,len*.305,'steel'],[28,70,26,'black'],[26,20,70,'orange'],[19,len*.39,len*.805,'chrome'],[28,48,len*.61,'black'],[23,30,len-4,'rubber']])cyl(g,col,r,l,[0,y,0],'y');
  cyl(g,'mid',14,21,[30,len*.61,0],'x');cyl(g,'black',9,14,[40,len*.61,0],'x');
  cyl(h,'steel',11,70,[0,602,69],'x');screw(h,[36,602,69],'x',8);line(h,'mid',7,[0,403,0],[0,357,198]);box(h,'black',28,25,29,[0,358,196]);
 }
 cyl(trig,'mid',11,260,[0,492,0],'y');cyl(trig,'black',115,9,[0,403,0],'y');cyl(trig,'orange',24,23,[0,386,0],'y');
 let base=piece(eq,'E02',7,[0,0,0]);cyl(base,'steel',69,20,[0,644,0],'y');cyl(base,'black',64,46,[0,675,0],'y',51);
 for(let side of [-1,1]){let x=side*62;box(base,'ice',17,83,79,[x,704,0]);cyl(base,'ice',39.5,17,[x,745,0],'x');cyl(base,'steel',23,12,[x+side*12,745,0],'x');cyl(base,'black',15,17,[x+side*22,745,0],'x');cyl(base,'orange',12,5,[x+side*31,745,0],'x');cyl(base,'black',10,35,[side*70,657,0],'x')}
 let tilt=group(eq,0,745,0),polar=piece(tilt,'E03',8,[0,0,88]);
 cyl(polar,'ice',49,156,[0,0,12]);for(let [z,rad,l,col] of [[-75,48,20,'black'],[-94,35,22,'mid'],[-108,30,10,'black'],[80,50,8,'orange'],[108,38,26,'black'],[123,32,12,'steel']])cyl(polar,col,rad,l,[0,0,z]);
 dial(polar,50,93);box(polar,'ice',95,58,102,[0,-2,7]);cyl(polar,'black',16,61,[47,0,47],'x');cyl(polar,'orange',19,15,[78,0,47],'x');box(polar,'black',11,52,10,[77,-20,47]);
 let ra=group(tilt,0,0,178),decUnit=piece(ra,'E04',8,[0,0,203]);cyl(decUnit,'ice',53,182,[0,0,0],'y');cyl(decUnit,'mid',54,16,[0,-83,0],'y');cyl(decUnit,'black',37,20,[0,-101,0],'y');dial(decUnit,54,88,'y');
 cyl(decUnit,'black',46,20,[0,106,0],'y');cyl(decUnit,'orange',47,6,[0,117,0],'y');
 cyl(decUnit,'mid',16,47,[61,31,0],'x');cyl(decUnit,'black',21,18,[88,31,0],'x');cyl(decUnit,'orange',14,6,[99,31,0],'x');
 let dec=group(ra),saddle=piece(dec,'E05',8,[0,82,203]);box(saddle,'mid',95,28,124,[0,134,0]);box(saddle,'black',18,12,114,[-31,154,0]);box(saddle,'black',17,12,114,[31,154,0]);for(let z of [-34,34]){cyl(saddle,'steel',5,24,[43,143,z],'x');cyl(saddle,'orange',13,24,[61,143,z],'x',13,18)}
 let cwrod=piece(ra,'E07',9,[0,-111,203]);cyl(cwrod,'chrome',10,293,[0,-256,0],'y');cyl(cwrod,'orange',18,9,[0,-405,0],'y');cyl(cwrod,'black',13,10,[0,-414,0],'y');
 let slider=group(ra),weight=piece(slider,'E08',9,[0,-310,203]);let wr=Math.min(87,61*Math.cbrt(m.cw/4)),wh=1000000*m.cw/(7.85*Math.PI*(wr*wr-11*11));
 ring(weight,'black',wr,11,wh,[0,0,0],'y');for(let s of [-1,1])ring(weight,'mid',wr-5,11,6,[0,s*(wh/2+3),0],'y');
 cyl(weight,'steel',5,24,[wr,0,0],'x');cyl(weight,'orange',14,21,[wr+17,0,0],'x',14,14);
 // The horizontal plane is XZ. North is -Z, east +X and the zenith +Y.
 let azHead=group(support),yaw=group(azHead),pitch=group(yaw,0,m.pivotHeight,0);
 let foot=piece(azHead,'A02',9,[0,0,0]);
 cyl(foot,'mid',74,21,[0,643,0],'y',71,80);
 cyl(foot,'black',71,11,[0,659,0],'y',71,96);
 cyl(foot,'copper',72,3,[0,653,0],'y',72,96);
 for(let i=0;i<72;i++){
  let [x,z]=pol(71.1,5*i),mark=box(foot,i%6?'steel':'snow',1.5,i%6?5:9,i%6?1:2.7,[x,661,z]);mark.rotation.y=-5*i*RD
 }
 let disc=piece(yaw,'A03',9,[0,80,0]);
 cyl(disc,'teal',70,5,[0,667,0],'y',70,96);
 cyl(disc,'black',70,25,[0,682,0],'y',67,96);
 cyl(disc,'steel',64,6,[0,697.5,0],'y',63,96);
 box(disc,'orange',4,10,2,[0,671,70]);
 cyl(disc,'chrome',6,33,[0,681,-81]);cyl(disc,'black',15,20,[0,681,-101],'z',15,18);
 cyl(disc,'copper',13,4,[0,681,-113]);
 for(let i=0;i<6;i++){let [x,z]=pol(54,60*i+30);screw(disc,[x,702,z],'y',4,'black')}
 let arm=piece(yaw,'A04',9,[0,187,0]);
 // Machined upright with a relief opening and rounded collars.
 let profile=new T.Shape();
 profile.moveTo(-44,-195.5);profile.lineTo(44,-195.5);profile.lineTo(44,-174);profile.lineTo(29,-133);profile.lineTo(31,-66);
 profile.quadraticCurveTo(33,-50,45,-33);profile.lineTo(-45,-33);profile.quadraticCurveTo(-33,-50,-31,-66);profile.lineTo(-29,-133);profile.lineTo(-44,-174);profile.closePath();
 let hole=new T.Path();hole.moveTo(-14,-140);hole.lineTo(-14,-82);hole.bezierCurveTo(-14,-62,14,-62,14,-82);hole.lineTo(14,-140);hole.bezierCurveTo(14,-160,-14,-160,-14,-140);hole.closePath();profile.holes.push(hole);
 let block=new T.ExtrudeGeometry(profile,{depth:60,bevelEnabled:true,bevelThickness:2,bevelSize:2,bevelSegments:3});geos.add(block);
 let pillar=mesh(arm,block,'ice',[-30,m.pivotHeight,0]);pillar.rotation.y=-Math.PI/2;pillar.position.x=30;
 cyl(arm,'ice',58,66,[0,896,0],'x',58,84);
 for(let s of [-1,1]){
  cyl(arm,'black',55,9,[s*37.5,896,0],'x',55,84);
  cyl(arm,'copper',52,4,[s*44,896,0],'x',52,84);
  for(let k=0;k<4;k++){let [y,z]=pol(44,45+k*90);screw(arm,[s*48,896+y,z],'x',4.2,'chrome')}
  box(arm,'mid',6,14,82,[s*33,711,0]);
  for(let z of [-29,29])screw(arm,[s*37,711,z],'x',4.6,'steel');
 }
 let axle=piece(pitch,'A05',9,[0,312,0]);
 cyl(axle,'mid',37,190,[-3,0,0],'x',37,76);
 cyl(axle,'black',44,17,[80,0,0],'x',44,80);
 cyl(axle,'teal',44,4,[90,0,0],'x',44,80);
 cyl(axle,'black',45,22,[-62,0,0],'x',45,84);
 cyl(axle,'steel',46,13,[-61,0,0],'x',46,84);
 for(let i=0;i<72;i++){let [y,z]=pol(46.2,5*i);let t=box(axle,'black',i%3?6:11,1,i%3?1:1.8,[-61,y,z]);t.rotation.x=5*i*RD}
 box(arm,'orange',8,3.1,4,[-50,942,0]);
 cyl(axle,'black',30,38,[-92,0,0],'x',30,60);
 cyl(axle,'copper',29,5,[-112,0,0],'x');
 cyl(axle,'mid',23,6,[-116,0,0],'x');
 screw(axle,[-121,0,0],'x',9,'steel');
 let jaw=piece(pitch,'A06',9,[140,320,0]);
 cyl(jaw,'mid',31,10,[97,0,0],'x');
 box(jaw,'black',22,76,122,[113,0,0]);
 for(let s of [-1,1]){box(jaw,'mid',13,15,118,[130.5,s*30,0]).rotation.z=-s*.18;
  cyl(jaw,'chrome',5,25,[126,-42,s*36],'y');cyl(jaw,'black',12,21,[126,-63,s*36],'y',12,18);cyl(jaw,'orange',10,3,[126,-75,s*36],'y')
 }
 let handle=piece(pitch,'A07',9,[-166,285,0]);
 cyl(handle,'mid',14,21,[-94,0,-33]);
 line(handle,'chrome',7,[-94,0,-36],[-131,-72,-231]);line(handle,'black',11,[-94,0,-36],[-102,-15,-77]);
 let u=V(-37,-72,-195).normalize(),v=V(-131,-72,-231);
 line(handle,'copper',15,v.toArray(),v.clone().addScaledVector(u,5).toArray());
 line(handle,'rubber',15,v.clone().addScaledVector(u,5).toArray(),v.clone().addScaledVector(u,110).toArray(),32);
 for(let j=0;j<8;j++)line(handle,'mid',15.5,v.clone().addScaledVector(u,14+j*11).toArray(),v.clone().addScaledVector(u,16+j*11).toArray(),32);
 // Position of the objective rear vertex is zero. Incoming light travels along -Z.
 let sleeve=front+2,oc=piece(ota,'O01',3,[0,0,147]),orb=G/2;
 function glassProfile(points,color,offset){
  let shape=new T.LatheGeometry(points.map(([r,y])=>new T.Vector2(r,y)),128);geos.add(shape);
  const a=mesh(oc,shape,color);a.rotation.x=Math.PI/2;return a
 }
 function curved(a,b,rev=false){let arr=Array.from({length:17},(_,i)=>{let p=i/16;return [orb*p,a+(b-a)*p*p]});return rev?arr.reverse():arr}
 const split=2+edge*.53;
 let flint=glassProfile([...curved(0,2),...curved(split-.85,split-.08,true)],'deep'),
 crown=glassProfile([...curved(split-.76,split),...curved(4+edge,2+edge,true)],'coat');
 // Coating at the front is an illustrative reflection, independent of refractive data.
 function mapCanvas(w,h,paint){let el=document.createElement('canvas');el.width=w;el.height=h;let ctx=el.getContext('2d');paint(ctx,w,h);let tx=new T.CanvasTexture(el);tx.colorSpace=T.SRGBColorSpace;texs.push(tx);return tx}
 let film=mapCanvas(512,512,(c,w,h)=>{
  let g=c.createLinearGradient(110,0,345,512);for(let [v,col] of [[0,'#073a65'],[.25,'#0a5169'],[.4,'#0a2d49'],[.65,'#142140'],[.85,'#4b5095'],[1,'#3271a8']])g.addColorStop(v,col);c.fillStyle=g;c.fillRect(0,0,w,h);
  c.save();c.translate(270,252);c.rotate(-.58);for(let [dy,a,k] of [[-145,.22,74],[-58,.10,13],[187,.14,36]]){c.fillStyle='rgba(126,242,255,'+a+')';c.fillRect(-340,dy,680,k)}c.restore();
  let l=c.createRadialGradient(200,172,6,200,172,265);l.addColorStop(0,'#58e8c64e');l.addColorStop(1,'#4deef200');c.fillStyle=l;c.fillRect(0,0,w,h)
 });
 let coat=new T.MeshPhongMaterial({map:film,side:T.DoubleSide,shininess:86,specular:0x414963});materials.ar=coat;
 let uv=crown.geometry.attributes.uv,pt=crown.geometry.attributes.position;
 for(let i=0;i<uv.count;i++)uv.setXY(i,.5+.5*pt.getX(i)/orb,.5+.5*pt.getZ(i)/orb);
 crown.material=coat;crown.userData.c='ar';
 printed(ota,'P01',2,[0,0,64],[0,0,0]);
 printed(ota,'P02',3,[0,0,218],[0,0,planeFace+2.5]);
 let shield=printed(ota,'P03',4,[0,0,351],[0,0,front-sleeve/2]);
 for(let [z,h,c] of [[sleeve/2-3,6,'black'],[-sleeve/2+5,10,'black'],[-sleeve/2+12,4,'copper']])ring(shield,c,hood+.45,hood-.08,h,[0,0,z]);
 printed(ota,'P04',4,[0,0,451],[0,0,front-4.5]);
 printed(ota,'P10',4,[0,0,451],[0,0,front-4.5]);
 printed(coupon,'P09',1,zero,zero);
 for(let j of [-1,1]){
  let p=piece(ota,'H01',3,[0,0,j<0?106:187]);ring(p,'mid',orb,D/2,.5,[0,0,j<0?1.75:2.25+edge])
 }
 let lensScrew=piece(ota,'H02',3,[0,0,275]);
 for(let i=0;i<6;i++){
  let q=pol(m.bolt,i*60+30);cyl(lensScrew,'steel',1.5,12,[...q,planeFace-1]);screw(lensScrew,[...q,planeFace+6.55],'z',2.45,'steel')
 }
 let tube=piece(ota,'T01',1),body=ring(tube,'snow',R,ri,L,[0,0,-12-L/2]);
 let lining=piece(ota,'H06',1,[0,-232,172]);ring(lining,'rubber',ri,ri-.05,L-54,[0,0,-12-L/2]);
 // A curved inscription on the metal tube.
 let print=mapCanvas(1024,214,(c,w,h)=>{
  c.fillStyle='#172e41';c.font='bold 111px Arial';c.textAlign='center';c.fillText('SamawatLab',512,111);
  c.fillStyle='#097c79';c.font='bold 49px Arial';c.fillText('A C H R O M A T    /    '+n(D)+'   ·   '+n(F),512,191)
 });
 materials.mark=new T.MeshBasicMaterial({map:print,transparent:true,depthWrite:false,side:T.FrontSide});
 function inscription(){
  let w=Math.min(spacing-26,150),half=Math.min(.29,w*.102/R),g=new T.BufferGeometry(),v=[],uv=[],ind=[];
  for(let i=0;i<=20;i++){
   let u=i/20,a=half*(2*u-1);
   for(let j=0;j<2;j++){v.push((R+.18)*Math.cos(a),(R+.18)*Math.sin(a),-m.cg+(j===0?1:-1)*w/2);uv.push(j,u)}
   if(i!==20){let j=2*i;ind.push(j,j+1,j+2,j+2,j+1,j+3)}
  }
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ind);g.computeVertexNormals();geos.add(g);mesh(tube,g,'mark')
 }
 inscription();
 for(let i=0;i<3;i++)printed(ota,'P0'+(5+i),1,[0,145+i*28,45-i*51],[0,0,-m.baffles[i].s]);
 printed(ota,'P08',5,[0,0,-93],[0,0,-tubeEnd]);
 for(let side of [-1,1])for(let i=0;i<3;i++){
  let a=90+i*120,pr=side===1?cell:flange,ss=side===1?-24:-tubeEnd+12,c=piece(ota,'H03',side>0?2:5,[...pol(49,a),side>0?64:-93]);let g=group(c,0,0,ss);g.rotation.z=a*RD;
  cyl(g,'steel',1.5,pr-ri+5,[(pr+ri)/2+2,0,0],'x');screw(g,[pr+2,0,0],'x',3.3,'black')
 }
 let back=piece(ota,'T02',5,[0,0,-165],[0,0,-tubeEnd]),ba=bar/2;
 ring(back,'black',m.pcd/2+5,ba+4.15,7,[0,0,-13.5]);
 ring(back,'mid',ba+11,ba+4.1,H-31,[0,0,-17-(H-31)/2]);
 for(let [z,w,rr,col] of [[-19,4,12,'copper'],[-H+18,11,13,'black'],[-H+13,3,12,'teal']])ring(back,col,ba+rr,ba+4.05,w,[0,0,z]);
 for(let i=0;i<4;i++){
  let h=piece(ota,'H04',5,[...pol(21,i*90+45),-208]);let xy=pol(pcd/2,i*90+45);screw(h,[...xy,-tubeEnd-19],'z',3.2)
 }
 let knobs=piece(ota,'T04',5,[0,-105,-166],[0,-ba-13,-tubeEnd-34]);
 cyl(knobs,'chrome',4,bar+65,zero,'x');box(knobs,'black',bar+7,14,21,zero);
 for(let s of [-1,1]){
  let x=s*(ba+27);cyl(knobs,'black',15.5,16,[x,0,0],'x');cyl(knobs,'copper',13,2.6,[x+9*s,0,0],'x');cyl(knobs,'mid',8.5,2.8,[x+10*s,0,0],'x');
  for(let k=0;k<24;k++){let a=k*15,q=box(knobs,'mid',12,1.4,1.6,[x,...pol(15.6,a)]);q.rotation.x=a*RD}
 }
 let slide=group(ota),drawTube=piece(slide,'T03',5,[0,0,-256]);
 ring(drawTube,'steel',ba+3.5,ba+.15,m.drawLength,[0,0,m.drawLength/2]);ring(drawTube,'black',ba+8,ba+.15,10,[0,0,5]);ring(drawTube,'copper',ba+8.2,ba+7,2,[0,0,7.6]);
 cyl(drawTube,'black',3,12,[ba+10,0,5],'x');cyl(drawTube,'mid',6,7,[ba+17,0,5],'x');
 for(let i=0;i<=m.travel;i+=2)box(drawTube,'black',.22,i%10?3:6,.5,[ba+3.5,0,i+11]);
 let turn=group(slide),diag=piece(turn,'O02',6,[0,0,-391]),dHalf=ba+3,half=(bar-4)/2,leg=m.inLeg,exit=m.outLeg;
 let wedge=group(diag,0,0,-leg);
 ring(diag,'chrome',ba,ba-2,26,[0,0,13]);
 if(m.angled){
  ring(diag,'black',dHalf+1,ba-2,leg-dHalf,[0,0,-(leg-dHalf)/2]);
  ring(diag,'copper',dHalf+1.3,ba+2,2,[0,0,-3]);
  ring(wedge,'black',dHalf+2,ba+.17,exit-dHalf,[0,(exit+dHalf)/2,0],'y');
  ring(wedge,'copper',dHalf+2.6,dHalf,3,[0,exit-5,0],'y');
  cyl(wedge,'steel',2.2,14,[dHalf+7,exit-10,0],'x');cyl(wedge,'black',5,9,[dHalf+12,exit-10,0],'x');
  const a=dHalf,t=6;
  let profile=new T.Shape();profile.moveTo(a,a);profile.lineTo(-a,a);profile.lineTo(-a,a-t);profile.lineTo(a-t,-a);profile.lineTo(a,-a);profile.closePath();
  let g=new T.ExtrudeGeometry(profile,{depth:3,bevelEnabled:false});geos.add(g);
  for(let side of [-1,1]){
   let wall=mesh(wedge,g,'mid',[side===1?a-3:-a,0,0]);wall.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(Y,Z,X));
   for(let [y,z] of [[a-4,a-4],[a-4,-a+5],[-a+5,a-4]])screw(wedge,[side*(a+1),y,z],'x',2.25,'steel')
  }
  let coverB=box(wedge,'black',2*a,5,Math.SQRT2*(2*a-3),[0,-4.2,-4.2]);coverB.rotation.x=45*RD;
  let plate=piece(turn,'O03',6,[31,-95,-391],[0,0,-leg]);
  let mirror=box(plate,'glass',bar-4,3,Math.SQRT2*(bar-4),[0,-1.061,-1.061]);mirror.rotation.x=45*RD;
 }
 let ey=piece(turn,'O04',7,[0,m.angled?150:0,m.angled?-391:-425],[0,exit,-leg]);
 if(!m.angled)ey.rotation.x=-Math.PI/2;
 ring(ey,'chrome',ba,ba-2,24,[0,-12,0],'y');
 let eo=ba+5;
 for(let [s,h,r,c] of [[3,6,eo,'black'],[9,6,eo+.4,'teal'],[18,12,eo+1,'rubber'],[27,7,eo-.6,'mid'],[31,2,eo,'copper'],[35.5,7,eo,'black']])ring(ey,c,r,ba*.56,h,[0,s,0],'y');
 for(let i=0;i<24;i++){let [x,z]=pol(eo+1,15*i);cyl(ey,'black',.62,10,[x,18,z],'y',.62,7)}
 ring(ey,'rubber',eo,ba*.72,6,[0,42,0],'y');cyl(ey,'coat',ba*.75,2.3,[0,39.5,0],'y');
 for(let s of [-1,1]){
  let z=-m.cg+s*spacing/2,h=piece(ota,'T05',8,[0,-98,s*48],[0,0,z]);
  ring(h,'black',R+9,R+1.3,22,zero);ring(h,'rubber',R+1.3,R+.05,21,zero);ring(h,'teal',R+9.15,R+8.8,3,[0,0,7.8]);
  box(h,'mid',33,17,22,[0,-R-14.5,0]);box(h,'black',19,8,19,[0,R+12,0]);cyl(h,'steel',4,26,[R+9,0,0],'z');cyl(h,'mid',4.2,24,[-R-7,0,0]);cyl(h,'copper',7,9,[0,R+20,0],'y',7,15)
 }
 let dove=piece(ota,'T06',8,[0,-154,-38],[0,-R-30.5,-m.cg]),dlen=spacing+56;
 box(dove,'mid',40,15,dlen,zero);for(let j of [-1,1]){box(dove,'copper',4,12,dlen,[j*20,-1,0]).rotation.z=j*.21;let bolt=piece(ota,'H05',8,[0,-186,j*18-38]);screw(bolt,[0,-R-38,-m.cg+j*spacing/2],'y',5);screw(bolt,[0,-R-40,-m.cg+j*(dlen/2-8)],'y',4)}
 let fz=-m.cg-spacing/2;let finder=piece(ota,'O05',8,[-20,153,-145],[0,0,fz]);finder.rotation.z=.43;
 let fy=R+47;box(finder,'black',22,25,24,[0,R+19,0]);box(finder,'steel',28,5,40,[0,R+9,0]);cyl(finder,'mid',17,97,[0,fy,0]);cyl(finder,'black',19,27,[0,fy,43]);cyl(finder,'copper',19.25,3,[0,fy,53]);cyl(finder,'coat',15,1,[0,fy,56.6]);cyl(finder,'black',12,20,[0,fy,-58.5]);ring(finder,'black',21,17,18,[0,fy,0]);cyl(finder,'chrome',3,9,[0,fy+22,0],'y');cyl(finder,'black',6,6,[0,fy+28,0],'y');
 let rays=group(ota),raylinks=[];
 for(let a=0;a<360;a+=45){
  let [x,y]=pol(m.stop*.492,a);line(rays,'incoming',.8,[x,y,front+44],[x,y,m.delta]);for(let j=0;j<2;j++)raylinks.push({x,y,j,obj:cyl(rays,'ray',.79,1,zero,'y',.79,9)})
 }
 let spot=cyl(rays,'focus',2.6,2.6,zero,'y'),seating=cyl(rays,'aqua',2,2,zero,'y');
 function trace(){
  let Sdraw=tubeEnd+H+S.draw,sm=Sdraw+leg,th=S.roll*RD,dir=V(-Math.sin(th),Math.cos(th),0),bounce=m.angled&&sm<bfl;
  let dest=bounce?dir.clone().multiplyScalar(bfl-sm).add(V(0,0,-sm)):V(0,0,-bfl);
  spot.position.copy(dest);seating.position.copy(m.angled?dir.clone().multiplyScalar(exit+m.offset).add(V(0,0,-sm)):V(0,0,-sm-m.offset));seating.visible=Math.abs(S.draw-m.req)>.02;
  for(let {x,y,j,obj} of raylinks){
   let input=V(x,y,m.delta),t=(sm+m.delta+dir.x*x+dir.y*y)/(F+dir.x*x+dir.y*y),hit=bounce?input.clone().lerp(V(0,0,-bfl),t):dest;
   obj.visible=!j||bounce;if(!obj.visible)continue;
   let v=j?hit:input,w=j?dest:hit;obj.position.copy(v).lerp(w,.5);obj.scale.y=w.distanceTo(v);obj.quaternion.setFromUnitVectors(Y,w.clone().sub(v).normalize())
  }
 }
 const groupFront=['P01','P02','P03','P04','P10','O01','H01','H02'];
 const groupBack=['O02','O03','O04','T02','T03','T04','P08','H04'];
 function apply(){
  let solo=S.scope==='ota',mount=S.scope==='mount',cut=S.step,ex=S.explode/100;
  let az=m.mount==='az';support.visible=!solo;eq.visible=!az;azHead.visible=az;
  yaw.rotation.y=(180-S.az)*RD;pitch.rotation.x=-S.alt*RD;
  coupon.visible=S.iso==='P09';ota.visible=!mount;
  tilt.rotation.x=-Math.abs(S.lat)*RD;ra.rotation.z=S.ra*RD;dec.rotation.y=S.dec*RD;slider.position.y=-S.wt;
  slide.position.z=-(tubeEnd+H+S.draw);turn.rotation.z=m.angled?(S.roll+(!solo&&az?90:0))*RD:0;knobs.rotation.x=S.draw/5;
  crown.position.z=ex*23;flint.position.z=-ex*20;
  ota.rotation.z=0;
  if(solo){free.add(ota);free.rotation.set((S.rays?-7:-24)*RD,(S.rays?-86:-45)*RD,0,'YXZ');ota.position.set(0,0,tubeEnd/2)}
  else if(az){
   pitch.add(ota);ota.rotation.z=-Math.PI/2;
   ota.position.set(m.azReach+(S.detach?235:0)+ex*355,ex*395,m.cg)
  }
  else{dec.add(ota);ota.position.set(0,m.arm+(S.detach?230:0)+ex*290,m.cg)}
  rays.visible=S.rays&&ex<.001&&cut>=7&&!S.iso&&!S.cap&&!S.hide.size;if(rays.visible)trace();
  for(let q of records){
   let {g,id,step,base,move}=q;g.position.copy(base).addScaledVector(move,ex);g.visible=step<=cut;
   if(id==='P04')g.visible&&=S.cap;if(id==='P10')g.visible&&=m.masked&&!S.cap;
   if(id==='O02'||id==='O03')g.visible&&=m.angled;
   if(id==='O05')g.visible&&=S.finder;
   if(id==='P09')g.visible=false;
   if(S.front)g.visible=g.visible&&groupFront.includes(id);
   if(S.back)g.visible=groupBack.includes(id)&&(!['O02','O03'].includes(id)||m.angled);
   if(S.iso)g.visible=id===S.iso;if(S.hide.has(id))g.visible=false;
   if(rays.visible&&['T05','T06','H05','O05','T04','H06'].includes(id))g.visible=false;
   g.traverse(o=>{if(!o.isMesh)return;o.userData.id=id;
    o.material=materials[id===S.pick&&!S.iso?'pick':rays.visible&&!['P05','P06','P07','O03'].includes(id)?'ghost':o.userData.c]})
  }
  root.updateMatrixWorld(true)
 }
 return {root,records,parts,ota,eq,ra,dec,yaw,pitch,azHead,rays,apply,dispose(){geos.forEach(x=>x.dispose());texs.forEach(x=>x.dispose());coat.dispose();materials.mark.dispose()}}
}
export function studio(node,S,choose){
 let batches=null,scene=new T.Scene(),camera=new T.OrthographicCamera(-500,500,500,-500,1,30000);
 let renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.setClearColor(0,0);
 const canvas=renderer.domElement;canvas.setAttribute('aria-label','Model 3D interaktif. Geser untuk memutar, cubit untuk zoom.');node.prepend(canvas);
 const controls=new OrbitControls(camera,canvas);controls.enableDamping=false;controls.zoomSpeed=1.23;controls.minZoom=.08;controls.maxZoom=50;controls.screenSpacePanning=true;
 camera.position.set(2500,1500,3700);controls.update();
 let reflection=studioLight();
 for(let mat of Object.values(materials)){if(mat.userData.metalness>.23){mat.envMap=reflection;mat.reflectivity=mat.userData.metalness>.7?.41:.039;mat.combine=T.MixOperation;mat.needsUpdate=true}}
 let key=new T.DirectionalLight(0xfff7f0,1.9);key.position.set(800,1500,1000);scene.add(key);
 let rim=new T.DirectionalLight(0xd9eaff,1.45);rim.position.set(-1500,1200,-1000);scene.add(rim);scene.add(new T.HemisphereLight(0xf0f6ff,0xc2c7d3,1.65));
 let raycaster=new T.Raycaster(),width=1,height=1,assembly=null,model=null,dirty=true,flag=0,down=null;
 let grid=new T.GridHelper(4000,40,0x8a9fb3,0x9aaec0);grid.material.opacity=.15;grid.material.transparent=true;grid.material.depthWrite=false;grid.position.y=-7;scene.add(grid);
 let shadecanvas=document.createElement('canvas');shadecanvas.width=shadecanvas.height=256;let ctx=shadecanvas.getContext('2d'),gradient=ctx.createRadialGradient(128,128,0,128,128,126);gradient.addColorStop(0,'rgba(32,49,78,.21)');gradient.addColorStop(.52,'rgba(43,67,100,.12)');gradient.addColorStop(1,'rgba(32,49,78,0)');ctx.fillStyle=gradient;ctx.fillRect(0,0,256,256);
 let shadow=new T.Mesh(new T.PlaneGeometry(1200,1200),new T.MeshBasicMaterial({map:new T.CanvasTexture(shadecanvas),transparent:true,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.position.y=-6;scene.add(shadow);
 const ui=node.querySelector('.markers');
 function visible(o){while(o){if(!o.visible)return false;o=o.parent}return true}
 function crop(){
  let bb=new T.Box3();assembly.root.updateMatrixWorld(true);camera.updateMatrixWorld();
  let inv=camera.matrixWorldInverse;
  assembly.root.traverseVisible(o=>{if(!o.isMesh)return;let g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();bb.union(g.boundingBox.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld)))});
  if(bb.isEmpty())return;
  let sz=bb.getSize(V()),center=bb.getCenter(V()).applyMatrix4(camera.matrixWorld),d=camera.position.clone().sub(controls.target).normalize();
  controls.target.copy(center);camera.position.copy(center).addScaledVector(d,7600);camera.zoom=1;controls.update();let slim=width<550,gap=slim?.818:S.labels&&!S.iso?.82:.88;
  let extra=Math.max(sz.x/(width*gap),sz.y/(height*(S.iso?.8:.91)),.03);
  let offset=width<550?Math.min(.047,17/width):0;camera.left=-width*extra*(.5+offset);camera.right=width*extra*(.5-offset);camera.top=height*extra/2;camera.bottom=-height*extra/2;camera.updateProjectionMatrix();
  grid.visible=shadow.visible=!S.iso&&S.scope!=='ota'&&S.explode<8&&S.step>=7;shadow.scale.setScalar(1)
 }
 function view(mode='home'){
  let d=S.scope==='ota'?(S.rays?V(.08,.19,1):S.back?V(.56,.48,1):S.front?V(.47,.18,1):V(-.14,.31,1)):model.m.mount==='az'?(S.scope==='mount'?V(-1.08,.29,.54):V(-.90,.18,-.45)):S.scope==='mount'?V(1.24,.24,.35):V(.4,.38,1.04);
  if(S.iso)d=V(-.12,.59,1);
  if(mode==='side'||mode==='top')d=(mode==='side'?X:Y).clone().applyQuaternion(assembly.ota.getWorldQuaternion(new T.Quaternion()));
  if(mode==='north')d=V(0,1,.00001);
  if(mode==='axial'){assembly.root.updateMatrixWorld(true);d=Z.clone().applyQuaternion(assembly.ota.getWorldQuaternion(new T.Quaternion()))}
  if(mode!=='fit'){camera.position.copy(controls.target).addScaledVector(d.normalize(),7600);controls.update()}
  crop();draw()
 }
 function paintLabels(){
  if(!S.labels||S.iso||!assembly||width<270){ui.innerHTML='';return}
  let arr=S.front?[['P03','Tudung'],['O01','Objektif'],['P02','Penahan'],['P01','Sel lensa'],['H02','Baut']]:S.back?[['P08','Adaptor'],['T04','Knop'],['T03','Drawtube'],['O03','Cermin 45°'],['O04','Okuler']]:S.scope==='ota'?[['O01','Objektif'],['O04','Okuler'],['T01','Tabung'],['O02','Diagonal'],['T02','Focuser'],['P03','Tudung']]:[['O01','Objektif'],['O04','Okuler'],['E03','Sumbu RA'],['E08','Pemberat'],['E01','Tripod'],['E04','Sumbu DEC']];
  if(S.scope!=='ota'&&model.m.mount==='az'){
   arr=S.scope==='mount'?[['A03','Azimut'],['A05','Elevasi'],['A01','Tripod'],['A04','Lengan'],['A06','Sadel'],['A07','Tuas']]:[['O01','Objektif'],['A05','Elevasi'],['A03','Azimut'],['O04','Okuler'],['A01','Tripod'],['A07','Tuas']]
  }
  if(S.rays)arr=[['O01','Objektif'],['O03','Cermin 45°'],['O04','Okuler'],['P06','Baffle']];
  if(S.cap&&!S.iso)arr=arr.filter(a=>a[0]!=='O01'),arr.unshift(['P04','Tutup']);if(S.pick)arr.unshift([S.pick,model.list.find(a=>a.id===S.pick)?.name||S.pick]);
  let points=[],line='',labels='',limit=width<540?3:6;
  for(let [id,caption] of arr){
   if(points.some(p=>p.id===id)||points.length>=limit)continue;
   let obj=assembly.parts[id]?.find(({g})=>visible(g))?.g;if(!obj)continue;
   let center=new T.Box3().setFromObject(obj).getCenter(V());if(id==='A03')center=V(0,680,25).applyMatrix4(obj.matrixWorld);if(id==='A07')center=V(-133,-81,-270).applyMatrix4(obj.matrixWorld);if(id==='E01'||id==='A01')center=V(171,357,99).applyMatrix4(obj.matrixWorld);if(id==='O01')center=V(-model.m.D*.19,0,model.m.edge+4).applyMatrix4(obj.matrixWorld);
   if(id==='P03')center=V(.5*model.m.hood,.84*model.m.hood,0).applyMatrix4(obj.matrixWorld);
   if(id==='T02')center=V(model.m.bar/2+11,0,-model.m.H*.43).applyMatrix4(obj.matrixWorld);
   if(id==='T01')center=V(model.m.R*.9,model.m.R*.35,-model.m.cg+model.m.spacing*.22).applyMatrix4(obj.matrixWorld);
   if(id==='O02')center=V((model.m.bar*.5+4)*.7,-3,-model.m.inLeg).applyMatrix4(obj.matrixWorld);
   center.project(camera);let x=(center.x+1)*width/2,y=(1-center.y)*height/2;if(x<0||x>width||y<0||y>height)continue;
   let side=x>width/2?1:-1,small=width<540,ty=y+(side===1?-24:22),w=Math.min(small?105:174,(small?5.3:6.15)*caption.length+(small?16:47)),pad=small?8:23;
   let tx=side===1?Math.min(width-w-pad,Math.max(x+44,width*.74)):Math.max(pad,Math.min(x-42-w,width*.24-w));
   if(S.scope==='ota'&&!S.explode&&!S.back&&!S.front){
    if(id==='P03'){ty=y-height*.15;tx=width*.18}
    if(id==='O01'){ty=y+height*.28;tx=width*.095}
    if(id==='T01'||id==='P06'){ty=height*.15;tx=small?width*.55:width*.36}
    if(id==='O04'){ty=y-height*.21;tx=width*.79}
    if(id==='T02'){ty=y+height*.165;tx=width*.52}
    if(id==='O02'||id==='O03'){ty=y+height*.15;tx=width*.82}
    tx=Math.min(width-w-8,Math.max(tx,10));
    if(ty<64&&tx<180)ty=66;side=tx<x?-1:1
   }
   if(S.back&&!S.explode){
     let pos={P08:[.14,.14],T04:[.18,.86],O03:[.78,.80],T03:[.46,.17],O04:[.76,.10]}[id];if(pos){tx=Math.max(7,Math.min(width-w-8,width*pos[0]));ty=height*pos[1];side=tx<x?-1:1}
   }
   if(S.front&&S.explode&&width>520){
     let pos={P03:[.12,.28],O01:[.51,.19],H02:[.32,.27],P01:[.74,.30],P02:[.38,.70]}[id];if(pos){tx=Math.max(7,Math.min(width-w-8,width*pos[0]));ty=height*pos[1];side=tx<x?-1:1}
   }
   if(id==='A03')ty=y+60;
   if(id==='A05'){ty=y-30;if(width>540&&!S.explode){tx=width*.175;side=-1;ty=y-54}}
   if(id==='A07')ty=y+48;
   if(id==='E03')ty=y+61;if(id==='E08')ty=y+28;
   ty=Math.min(height-29,Math.max(25,ty));
   for(let j=0;j<5&&points.some(v=>Math.abs(v.y-ty)<33&&v.s===side);j++)ty+=ty>height*.6?-36:36;
   if(tx<202&&ty<(width<550?26:58))ty=width<550?32:63;
   if(tx<58&&ty>height*.5-118&&ty<height*.5+118)tx=width<540?45:64;if(ty<15||ty>height-18||points.some(v=>Math.abs(v.y-ty)<30&&v.s===side))continue;
   if(x>=tx&&x<=tx+w)side=x<tx+w/2?1:-1;let end=tx+(side<0?w:0);line+='<path d="M'+x+' '+y+' L'+(end-16*side)+' '+ty+' H'+end+'"/><circle cx="'+x+'" cy="'+y+'" r="3.2"/>';
   labels+='<button data-id="'+id+'" class="tag '+(id===S.pick?'selected':'')+'" style="top:'+ty+'px;left:'+tx+'px;width:'+w+'px">'+(small?'':'<b>'+id+'</b>')+caption+'</button>';
   points.push({id,y:ty,s:side})
  }
  ui.innerHTML='<svg width="100%" height="100%">'+line+'</svg>'+labels
 }
 function batching(root){
  let pool=new Map(),meshSet=new T.Group();scene.add(meshSet);
  root.traverse(o=>{
   if(!o.isMesh)return;
   let k=o.geometry.uuid+o.userData.c;
   if(!pool.has(k))pool.set(k,{geo:o.geometry,regular:materials[o.userData.c],n:0});
   let p=pool.get(k);p.n++;o.batch=p
  });
  for(let bucket of pool.values()){
   let instance=new T.InstancedMesh(bucket.geo,bucket.regular,bucket.n);
   instance.instanceMatrix.setUsage(T.DynamicDrawUsage);instance.frustumCulled=false;
   bucket.normal=instance;meshSet.add(instance)
  }
  function update(){
   for(let p of pool.values()){p.normal.count=0;if(p.mark)p.mark.count=0;if(p.ghost)p.ghost.count=0}
   root.traverseVisible(o=>{
    if(!o.isMesh)return;
    let p=o.batch,highlight=o.material===materials.pick;
    if(highlight&&!p.mark){p.mark=new T.InstancedMesh(p.geo,materials.pick,p.n);p.mark.frustumCulled=false;p.mark.count=0;meshSet.add(p.mark)}
    if(o.material===materials.ghost&&!p.ghost){p.ghost=new T.InstancedMesh(p.geo,materials.ghost,p.n);p.ghost.frustumCulled=false;p.ghost.count=0;meshSet.add(p.ghost)}
    let i=highlight?p.mark:o.material===materials.ghost?p.ghost:p.normal;i.setMatrixAt(i.count++,o.matrixWorld)
   });
   for(let b of meshSet.children){b.visible=b.count>0;if(b.visible)b.instanceMatrix.needsUpdate=true}
  }
  return {update,dispose(){scene.remove(meshSet);meshSet.children.forEach(x=>x.dispose())}}
 }
 function draw(){if(flag)return;flag=requestAnimationFrame(()=>{flag=0;renderer.render(scene,camera);paintLabels()})}
 function resize(){let w=node.clientWidth,h=node.clientHeight;if(!(w*h))return;width=w;height=h;renderer.setSize(w,h,false);if(assembly)crop();draw()}
 new ResizeObserver(resize).observe(node);resize();controls.addEventListener('change',draw);
 canvas.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY]});
 canvas.addEventListener('pointerup',e=>{
  if(!down||!assembly||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;down=null;
  let b=canvas.getBoundingClientRect();raycaster.setFromCamera({x:(e.clientX-b.x)/b.width*2-1,y:1-(e.clientY-b.y)/b.height*2},camera);
  let hits=raycaster.intersectObject(assembly.root,true).filter(i=>visible(i.object)&&i.object.userData.id);if(hits.length)choose(hits[0].object.userData.id)
 });
 ui.addEventListener('click',e=>{let el=e.target.closest('[data-id]');if(el)choose(el.dataset.id)});
 return {
  set(m,keep=false){if(assembly){batches.dispose();assembly.dispose()}model=m;assembly=builder(m,S);batches=batching(assembly.root);assembly.apply();batches.update();view(keep?"fit":"home")},
  refresh(fit=false){assembly.apply();batches.update();if(fit)crop();draw()},view,
  zoom(x){camera.zoom=T.MathUtils.clamp(camera.zoom*x,.08,50);camera.updateProjectionMatrix();draw()},
  has:id=>!!assembly.parts[id],where:id=>assembly.parts[id]?.[0]?.step,
  turn(x,y){let v=camera.position.clone().sub(controls.target),s=new T.Spherical().setFromVector3(v);s.theta+=x;s.phi+=y;s.makeSafe();camera.position.copy(controls.target).add(v.setFromSpherical(s));controls.update()},
  snapshot(){renderer.render(scene,camera);let cc=document.createElement('canvas');cc.width=canvas.width;cc.height=canvas.height;let c=cc.getContext('2d');c.fillStyle=S.night?'#101d2d':'#eef3f6';c.fillRect(0,0,cc.width,cc.height);c.drawImage(canvas,0,0);cc.toBlob(b=>download(b,'Refraktor-R2.png','image/png'))},
  portraits(){
   let saved={...S},w=1380,h=500,ratio=renderer.getPixelRatio(),size=renderer.getSize(new T.Vector2()),images=[];
   try{
    renderer.setPixelRatio(1);renderer.setSize(w,h,false);renderer.setClearColor(0xf1f5f8,1);grid.visible=shadow.visible=false;
    let state={scope:'ota',step:10,explode:0,detach:false,iso:null,hide:new Set(),front:false,back:false,cap:false,rays:false,pick:null,roll:0,draw:model.m.draw,finder:true,az:model.m.az,alt:model.m.alt,dec:model.m.dec,ra:model.m.ra,wt:Math.max(145,Math.min(345,model.m.bal)),lat:model.m.lat};
    let imagesets=[[{},V(-.08,.11,1)],[{front:true,explode:100},V(.49,.18,1)],[{explode:93},V(.55,.13,1)],[{back:true,explode:100},V(.55,.18,1)],[{scope:'all'},model.m.mount==='az'?V(-.90,.18,-.45):V(.4,.38,1.04)]];
    for(let [pose,d] of imagesets){
     Object.assign(S,state,pose);assembly.apply();batches.update();
     let cam=new T.OrthographicCamera(-690,690,250,-250,1,30000);
     cam.position.copy(d.normalize()).multiplyScalar(7700);cam.lookAt(0,0,0);cam.updateMatrixWorld(true);
     let bb=new T.Box3();
     assembly.root.traverseVisible(obj=>{if(!obj.isMesh)return;let g=obj.geometry;if(!g.boundingBox)g.computeBoundingBox();bb.union(g.boundingBox.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(cam.matrixWorldInverse,obj.matrixWorld)))});
     let focus=bb.getCenter(V()).applyMatrix4(cam.matrixWorld),b=bb.getSize(V());
     cam.position.copy(focus).addScaledVector(d,7700);cam.lookAt(focus);cam.zoom=.94/Math.max(b.x/w,b.y/h);cam.updateProjectionMatrix();
     renderer.render(scene,cam);images.push(canvas.toDataURL('image/jpeg',.94))
    }
   }finally{
    Object.assign(S,saved);assembly.apply();batches.update();renderer.setClearColor(0,0);renderer.setPixelRatio(ratio);renderer.setSize(size.x,size.y,false);
    grid.visible=shadow.visible=!S.iso&&S.scope!=='ota'&&S.explode<8&&S.step>=7;draw()
   }
   return images
  },
  async glb(){let g=new T.Group();g.scale.setScalar(.001);let copy=assembly.root.clone(),mats={};copy.traverse(o=>{if(!o.isMesh||!o.userData.c)return;let key=o.material===materials.ghost?'ghost':o.userData.c,a=materials[key];mats[key]??=new T.MeshStandardMaterial({color:a.color,map:a.map||null,opacity:a.opacity,transparent:a.transparent,...a.userData,side:T.DoubleSide});o.material=mats[key]});g.add(copy);let data=await new GLTFExporter().parseAsync(g,{binary:true,onlyVisible:true});download(data,'Refraktor-'+model.m.D+'-'+model.m.F+'-'+(S.scope==='ota'?'OTA':model.m.mount.toUpperCase())+'.glb','model/gltf-binary')},
  get direction(){return Z.clone().applyQuaternion(assembly.ota.getWorldQuaternion(new T.Quaternion())).toArray()},
  get assembly(){return assembly}
 }
}
