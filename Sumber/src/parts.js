import {pol,RD,fmt as n} from './model.js'
const O=[0,0,0],cy=(r,h,x=0,y=0,z=0,N=r>40?160:r>12?96:r>5?64:36)=>['c',r,h,[x,y,z],N],box=(x,y,z,a=0,b=0,c=0)=>['b',[x,y,z],[a,b,c]],tr=(o,p=O,a=O)=>['t',p,a,o],sub=(x,...y)=>['d',x,...y],add=(...y)=>['u',...y];
const loop=(k,f,angle=0)=>Array.from({length:k},(_,i)=>f(360*i/k+angle,i));
const cut=(r,a,d,h=30)=>cy(d/2,h,...pol(r,a));
export function designs(m){
 const {D,G,od,edge,fit,cell,bolt,planeFace,hood,cover,front,shield,flange,pcd,bar,baffles,R,ri,mask}=m;
 const arr=[],part=(id,name,count,size,use,shape,slice=0,note='PETG / ASA')=>arr.push({id,name,count,size,use,shape,slice,kind:'Cetak',note});
 const screwRing=(r,z,qty,h,d,rot=0)=>loop(qty,a=>cy(d/2,h,...pol(r,a),z),rot);
 const sideHoles=(z,r,o)=>loop(3,a=>tr(cy(1.75,o-r+8),[...pol((o+r)/2,a),z],[0,90,a]),90);
 // z = 0 di vertex belakang lensa, +Z ke langit. Sadel lensa di +1.5.
 let start=-36;
 let cellGeo=sub(cy(cell,planeFace-start,0,0,(planeFace+start)/2),cy(D/2,100),cy(R+fit/2,26,0,0,-25),cy((G+fit)/2,edge+3,0,0,1.5+(edge+3)/2),...screwRing(bolt,planeFace-5.5,6,13,2.5,30),...sideHoles(-24,R,cell));
 part('P01','Sel objektif',1,'Ø'+n(cell*2)+' × '+n(planeFace+36)+' · soket Ø'+n(od+fit),'Dudukan lensa di depan tabung. Masukkan tabung 24 mm. Enam pilot Ø2,5 pada PCD '+n(2*bolt)+' untuk tap M3, tiga lubang radial Ø3,5.',cellGeo,planeFace-4);
 part('P02','Cincin penahan lensa',1,'Ø'+n(2*cell)+' / '+n(D)+' × 5','Enam lubang Ø3,5. Beri pelapis lunak di sisi lensa. Hindari menekan kaca atau mengubah celah kedua elemen.',sub(cy(cell,5),cy(D/2,9),...screwRing(bolt,0,6,8,3.5,30)));
 let sleeve=front+2;
 part('P03','Tudung embun',1,'Ø'+n(hood*2)+' / '+n(2*cell+fit)+' × '+n(sleeve),'Selongsong berongga. Panjang bebas '+n(shield)+' mm di depan kepala baut. Gunakan lapisan hitam dof di sisi dalam dan pita tipis agar tidak melorot.',sub(cy(hood,sleeve),cy(cell+fit/2,sleeve+4)));
 let cap=sub(cy(cover,15),cy(hood+fit/2,14,0,0,-2.5));
 part('P04','Tutup debu',1,'Ø'+n(cover*2)+' × 15 · masuk 12','Masukkan pada ujung tudung saat disimpan. Lepas sebelum pengamatan. Tutup ini tidak boleh digunakan sebagai filter Matahari.',cap);
 baffles.forEach(({s,hole},i)=>part('P0'+(i+5),'Baffle '+(i+1),1,'Ø'+n(2*ri-fit)+' / '+n(hole)+' × 3','Sekat cahaya liar. Pusat '+n(s-12)+' mm dari bibir depan tabung, menuju focuser. Hitamkan tepi bukaan dan kunci posisinya.',sub(cy(ri-fit/2,3),cy(hole/2,7)),0,'PETG / ASA hitam'));
 let back=sub(cy(flange,35,0,0,7.5),cy(R+fit/2,27,0,0,13.5),cy((bar+10)/2,40),...screwRing(pcd/2,-5,4,14,3.3,45),...sideHoles(12,R,flange));
 part('P08','Adaptor focuser',1,'Ø'+n(2*flange)+' × 35 · lubang Ø'+n(bar+10),'Tabung masuk 25 mm, flensa 10 mm. Empat pilot Ø3,3 pada PCD '+n(pcd)+' untuk tap M4. Cocokkan gambar flensa focuser aktual sebelum dicetak.',back,-5);
 part('P09','Kupon toleransi',1,'96 × 66 × 5','Uji ukuran luar dengan jangka sorong. Cek barrel Ø'+n(bar)+' di lubang Ø'+n(bar+fit)+' serta pilot dan baut Ø2,5, 3,3, 3,5 dan 4,5 mm.',sub(box(96,66,5),cy((bar+fit)/2,9,-14),...[2.5,3.3,3.5,4.5].map((d,i)=>cy(d/2,9,30,i*13.5-20.25))));
 part('P10','Masker bukaan',1,'Ø'+n(2*cover)+' × 15 · buka Ø'+n(mask),'Opsional. Pasang di depan tudung menggantikan tutup. Atur diameter bukaannya di Optik, lalu ekspor ulang. Bukan filter Matahari.',sub(cap,cy(mask/2,20)),6,'PETG / ASA hitam');
 return arr
}
export function evaluate(node,M){
 const [op,a,b,c,d]=node;
 let s;
 if(op==='c'||op==='b'){
  let primitive=op==='c'?M.cylinder(b,a,a,d,true):M.cube(a,true);
  s=primitive.translate(op==='c'?c:b);primitive.delete()
 }else if(op==='t'){
  let primitive=evaluate(c,M),ro=primitive.rotate(b);s=ro.translate(a);ro.delete();primitive.delete()
 }else{
  let xs=node.slice(1).map(x=>evaluate(x,M));s=op==='d'?M.difference(xs):M.union(xs);xs.forEach(x=>x.delete())
 }
 return s
}
export function scad(node){
 let [op,a,b,c,d]=node;
 if(op==='c')return 'translate(['+c+']) cylinder(r='+a+',h='+b+',$fn='+d+',center=true);';
 if(op==='b')return 'translate(['+b+']) cube(['+a+'],center=true);';
 if(op==='t')return 'translate(['+a+']) rotate(['+b+']) '+scad(c);
 return (op==='d'?'difference':'union')+'(){\n'+node.slice(1).map(scad).join('\n')+'\n}';
}
