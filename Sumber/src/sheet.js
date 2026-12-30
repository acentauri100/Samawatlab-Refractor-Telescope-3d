import {fmt as n,lenses,optics} from './model.js'
import {drawing} from './plan.js'
export function booklet({m,list},images,refs){
 const title='Refraktor '+n(m.D)+' / '+n(m.F)+' mm',mm=x=>n(x)+' mm';
 const start=(k,name,sub)=>'<article><header><b>Samawat<span>Lab</span> &nbsp; / &nbsp; INSTRUMENT STUDIO</b><i>REFRAKTOR &nbsp; R2 &nbsp; / &nbsp; '+m.mount.toUpperCase()+' &nbsp; · &nbsp; '+String(k).padStart(2,'0')+' / 06</i></header><h1>'+name+'</h1><div class="sub">'+sub+'</div>';
 const end='<footer><span>Muhammad Thoyfur &nbsp; · &nbsp; SamawatLab</span><span>'+title+' &nbsp; / &nbsp; Prototipe digital</span></footer></article>';
 const ill=i=>images[i]?'<img alt="Ilustrasi rakitan" src="'+images[i]+'">':'';
 const call=x=>'<div class="note">'+x+'</div>';
 let pages=start(1,title,'Rangkaian optik &nbsp; / &nbsp; '+(m.angled?'Diagonal cermin 90°':'Okuler lurus')+' &nbsp; / &nbsp; Barrel Ø'+mm(m.bar))+ill(0)+
 '<div class="stats">'+[['Bukaan efektif',mm(m.stop)],['Perbesaran',n(m.mag)+'×'],['Rasio fokus','f/'+n(m.ratio)],['Pupil keluar',mm(m.pupil)]].map(([a,b])=>'<div>'+a+'<strong>'+b+'</strong></div>').join('')+'</div>'+
 '<h2>Panjang tabung dan fokus</h2><p>Ø luar '+mm(m.od)+' &nbsp; · &nbsp; Ø dalam '+mm(m.ri*2)+' &nbsp; · &nbsp; Dinding '+mm(m.wall)+' &nbsp; · &nbsp; Panjang potong sementara <b>'+mm(m.L)+'</b>.</p>'+
 '<p>Kebutuhan langkah = BFL − 12 − panjang potong − tinggi minimum focuser − jalur diagonal − offset.</p><div class="formula">'+n(m.bfl)+' − 12 − '+n(m.L)+' − '+n(m.H)+' − '+n(m.path)+' − ('+n(m.offset)+') = '+mm(m.req)+' &nbsp; / &nbsp; langkah tersedia 0–'+mm(m.travel)+'</div>'+
 '<p>'+(m.can?'Fokus nominal terjangkau.':'<b>Di luar jangkauan.</b>')+' Untuk posisi tengah, pakai panjang potong '+mm(m.ideal)+'. '+(m.autoB?'BFL menggunakan perkiraan EFL − 5 mm.':'BFL menggunakan masukan manual.')+' Uji pada jig sebelum memotong tabung.</p>'+
 '<div class="plan">'+drawing(m)+'</div><div class="micro">Skema di halaman ini diperkecil. Pakai SVG asli untuk memeriksa skala nominal.</div>'+
 call('<b>Khusus langit malam.</b> Jangan arahkan teleskop atau pembidik ke Matahari. Uji pengikat dengan pengganti kaca dan beban tiruan sebelum memasang optik.')+end;
 const groups=[
 ['Sel dan lensa objektif','O01 H01 P01 P02 H02 P03 P04 P10','Periksa orientasi crown dan flint pada set lensa bawaan. Jaga spacer dan arah aslinya. Gambar terurai hanya menjelaskan susunan optik.','Posisikan dua bantalan di tepi. Uji dengan kaca tiruan. Pastikan penahan tidak menekan kaca. P04 dan P10 bergantian di bibir tudung. Bukaan masker saat ini Ø'+mm(m.mask)+'.'],
 ['Tabung, sekat dan rel','T01 H03 H06 P05 P06 P07 P09 T05 T06 H05','Ukur dari bibir depan tabung ke arah okuler. Pusat sekat berada pada '+m.baffles.map(v=>mm(v.s-12)).join(', ')+'.','Alas persegi '+mm(m.bed)+'. Komponen cetak terlebar '+mm(m.largest)+'. Margin nominal tiap sisi '+mm(m.margin)+'. '+(m.margin<5?'Tinjau alas sebelum mencetak. ':'')+'Uji toleransi dengan P09 lebih dahulu.'],
 ['Focuser, diagonal dan okuler','P08 H04 T02 T03 T04 O02 O03 O04','Pasang modul sesuai kode. T03 dan T04 mengikuti T02. O03 sudah ada di dalam O02.','Periksa kelurusan dan pengunci. '+(m.angled?'Jarak dari bahu masuk ke pusat cermin '+mm(m.inLeg)+'. Dari pusat ke bahu keluar '+mm(m.outLeg)+'. Pembagian ini hanya ilustrasi. Ukur kedua jarak pada diagonal pembelian.':'Jalur lurus aktif. Lewati O02 dan O03. Okuler masuk ke drawtube.')],
 m.mount==='az'?['Pembidik dan dudukan AZ','O05 A01 A02 A03 A04 A05 A06 A07','Altazimut berlengan tunggal dengan rel samping. A02 dan A04 hingga A07 diasumsikan bagian dari kepala. Verifikasi isi paket.','Azimut '+n(m.az)+'° dan elevasi '+n(m.alt)+'°. Kunci tripod dan landasan. Tahan tabung saat mengencangkan sadel. Cek keseimbangan, friksi dan ruang bebas sepanjang pergerakan. Tanpa batang pemberat EQ.']:
 ['Pembidik dan dudukan EQ','O05 E01 E02 E03 E04 E05 E07 E08','Bagian E merupakan subrakitan satu sistem ekuatorial opsional. Periksa kelengkapan paket sebelum membeli.','Kunci sumbu dan pasang pengaman pemberat. Tahan OTA saat memasang rel pada sadel. Perkiraan lengan beban '+mm(m.bal)+' dengan OTA '+n(m.mass)+' kg dan pemberat '+n(m.cw)+' kg. Tetap uji keseimbangan dan ruang bebas dengan aksesori terpasang.']
 ];
 groups.forEach(([head,codes,subtitle,note],i)=>{
  let lines=codes.split(' ').map(id=>list.find(x=>x.id===id));
  pages+=start(i+2,head,subtitle)+ill(i+1)+
  '<table><thead><tr><th>Kode</th><th>Komponen</th><th>Jml.</th><th>Asal</th><th>Ukuran nominal dalam mm</th></tr></thead><tbody>'+lines.map(o=>'<tr><td><b>'+o.id+'</b></td><td>'+o.name+'</td><td>'+o.count+'</td><td>'+o.kind+'</td><td>'+o.size+'</td></tr>').join('')+'</tbody></table>'+call(note)+
  '<p class="micro">Setiap baris menunjukkan jumlah di dalam rakitan. Periksa isi modul pabrikan. Gambar komponen berat dan elemen optik bersifat ilustratif.</p>'+end
 });
 pages+=start(6,'Pilihan okuler','Fokus objektif '+mm(m.F)+' &nbsp; / &nbsp; bidang semu '+n(m.af)+'° &nbsp; / &nbsp; bukaan efektif '+mm(m.stop))+
  '<table><thead><tr><th>Fokus okuler</th><th>Perbesaran</th><th>Pupil keluar</th><th>Medan kira-kira</th></tr></thead><tbody>'+
  [...new Set([m.ep,...lenses])].sort((a,b)=>b-a).map(e=>{let v=optics(m,e);return '<tr class="'+(e===m.ep?'on':'')+'"><td>'+mm(e)+(e===m.ep?' &nbsp; ✓':'')+'</td><td>'+n(v.mag)+'×</td><td>'+mm(v.pupil)+'</td><td>'+n(v.field)+'°</td></tr>'}).join('')+'</tbody></table>'+
  '<p>Perbesaran nominal = fokus efektif objektif ÷ fokus okuler. Diameter memengaruhi rasio fokus dan pupil keluar. Bidang dibatasi perkiraan bukaan barrel. Setiap okuler dapat memerlukan posisi fokus berbeda.</p>'+
  (m.warn.length?call(m.warn.join(' ')):'')+
  '<h2>Acuan dan batas penggunaan</h2><p>Model paraaksial ideal untuk objek jauh. Kinerja optik, kemampuan menahan beban, toleransi dan kolimasi fisik belum diuji. Gunakan data komponen terukur pada rancangan akhir.</p><ul>'+refs.map(([u,t])=>'<li><a href="'+u+'">'+t+'</a></li>').join('')+'</ul>'+end;
 return '<!DOCTYPE html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Lembar rakit '+title+'</title><style>'+css+'</style><main>'+pages+'</main></html>'
}
const css=`
@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;color:#1a3248;background:#e8edf2;font:3.15mm/1.43 Arial,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
article{position:relative;padding:12mm 14mm 21mm;background:#fff;width:210mm;min-height:296mm;margin:6mm auto;break-after:page}article:last-child{break-after:auto}
header,footer{display:flex;justify-content:space-between;align-items:center;font-size:2.65mm;letter-spacing:.27mm;color:#245767}header{padding-bottom:3mm;border-bottom:.42mm solid #0b8a89}header span{color:#c16a13}i{font-style:normal;font-weight:bold}
h1{font-size:7.6mm;letter-spacing:-.24mm;margin:5.5mm 0 .6mm}h2{font-size:4.7mm;letter-spacing:-.1mm;margin:4mm 0 1.3mm}p,.sub{margin:1.4mm 0 2mm}.sub{color:#526979}.stats{display:grid;grid-template-columns:repeat(4,1fr);background:#18374a;color:#cdf1ef;font-size:2.7mm;padding:3mm 5mm;border-radius:2.5mm}.stats strong{font-size:5.6mm;color:white;display:block}
img{display:block;width:100%;height:59mm;object-fit:contain;background:#f1f5f8;margin:4mm 0;border-radius:2.8mm}.plan{height:49mm;border:1px solid #cbdce3;display:flex;justify-content:center;margin:3mm 0 1mm}.plan svg{height:100%;width:100%}
.formula{padding:2mm 3mm;background:#ebf5f6;color:#096362;font-weight:bold}.note{border-left:1mm solid #ed9438;background:#fff5e6;padding:3mm 4mm;margin:4mm 0}.micro{color:#526979;font-size:2.75mm}
table{width:100%;margin-top:5mm;border-collapse:collapse;font-size:3mm}td,th{padding:2.1mm 1.7mm;text-align:left;border-bottom:.25mm solid #d7e2e6}td:first-child,b{color:#075b65}td:nth-child(2){width:26%}td:nth-child(4),td:nth-child(1),th{white-space:nowrap}th{color:white;background:#18374a}tr:nth-child(even){background:#f3f7f8}tr.on{background:#d3efea;font-weight:bold}a{color:#0a646f}li{margin:.8mm 0}ul{padding-left:5mm}footer{position:absolute;left:14mm;right:14mm;bottom:9mm;border-top:.25mm solid #afcdd2;padding-top:3mm;font-size:2.55mm;letter-spacing:.05mm}
@media print{body{background:white}article{margin:0}}@media screen and (max-width:800px){article{width:100%;min-height:100vh;padding:18px 12px 70px;margin:0 auto 12px}table{font-size:11px}td,th{padding:6px 2px;white-space:normal!important}header,footer{font-size:9px;letter-spacing:0;gap:7px}footer{left:12px;right:12px}.stats{grid-template-columns:1fr 1fr;gap:10px}img{height:auto}}
`
