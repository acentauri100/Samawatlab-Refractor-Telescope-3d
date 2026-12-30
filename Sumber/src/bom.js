import {fmt as n} from './model.js'
export function inventory(m,parts){
 let {D,F,G,edge,bar,tubeEnd,H,travel,diag,inLeg,outLeg,pcd,cg,spacing,ep,af,od,wall,ri,L,arm,bal,cw,mask,cell,R,fit}=m;
 let out=[],ad=(id,name,count,size,use,kind='Beli',note='Optik')=>out.push({id,name,count,size,use,kind,note});
 ad('O01','Objektif akromat',1,'Ø'+n(D)+' bersih · Ø'+n(G)+' fisik · F '+n(F),'Satu set dua elemen crown dan flint, tebal tepi gabungan '+n(edge)+' mm. Pertahankan orientasi, tanda dan spacer pabrikan. Model hanya menggambarkan susunan. Jangan membelah lensa yang direkatkan.');
 ad('O02','Diagonal cermin 90°',1,'Barrel Ø'+n(bar)+' · lintasan '+n(diag),'Satu unit dengan hidung, badan, cermin dan penjepit okuler. Bahu masuk ke pusat cermin '+n(inLeg)+' mm, keluar '+n(outLeg)+' mm pada ilustrasi. Ukur jarak antardua bahu sepanjang jalur terlipat.',m.angled?'Beli':'Opsional','Set diagonal');
 ad('O03','Cermin diagonal 45°',1,'Bidang contoh '+n(bar-4)+' × '+n((bar-4)*Math.SQRT2)+' · t 3','Permukaan depan mengarahkan berkas ke okuler. Termasuk di dalam O02. Ditampilkan terpisah untuk belajar. Jangan membongkar unit optik pabrikan.','Termasuk','Di dalam O02');
 ad('O04','Okuler / eyepiece',1,'F '+n(ep)+' · Ø'+n(bar)+' · '+n(af)+'°','Membesarkan bayangan pada bidang fokus. Offset bidang fokus dari bahu okuler '+n(m.offset)+' mm. Ukur pada setiap okuler. Diameter barrel tidak menentukan perbesaran.');
 ad('O05','Pembidik dan dudukan',1,'Contoh 6×30 · badan Ø34 × 125','Pembidik lepas pasang dan sepatu logam. Kencangkan pada cincin belakang. Sejajarkan sumbu dengan OTA pada target malam.','Opsional','Pembidik');
 ad('T01','Tabung utama',1,'Ø'+n(od)+' / '+n(ri*2)+' × '+n(L),'Dinding '+n(wall)+' mm. Kedua ujung harus siku. Buat lubang radial di bawah panduan P01 dan P08 setelah uji fokus pada jig sementara.','Potong','Aluminium');
 ad('T02','Badan focuser',1,'Bahu minimum '+n(H)+' dari bibir tabung','Focuser mekanis untuk barrel Ø'+n(bar)+'. Tinggi minimum mencakup dasar P08 setebal 10 mm. Diasumsikan 4 baut M4 pada PCD '+n(pcd)+'. Periksa flange unit pembelian.','Beli','Set focuser');
 ad('T03','Drawtube',1,'Ø'+n(bar+7)+' / '+n(bar)+' × '+n(m.drawLength)+' · langkah '+n(travel),'Selongsong geser di dalam T02. Jarak keluar yang dibutuhkan '+n(m.req)+' mm dari posisi terdalam. Nilai di luar langkah menandakan desain perlu disesuaikan.','Termasuk','Di dalam T02');
 ad('T04','Knop dan poros fokus',1,'2 knop Ø31 · poros ±'+n(bar+66),'Pasangan knop pada satu poros. Animasi menunjukkan arah putaran. Perbandingan gigi disederhanakan.','Termasuk','Di dalam T02');
 ad('T05','Cincin tabung',2,'ID berlapis Ø'+n(od)+' · lebar 22','Pilih sepasang ring logam berengsel dan berlapis felt. Jarak pusat '+n(spacing)+' mm. Geser untuk menyeimbangkan setelah seluruh aksesori terpasang.','Beli','Logam');
 ad('T06','Rel dovetail',1,'Contoh '+n(spacing+56)+' × 44 × 15','Kunci ring pada rel logam dengan pengaman ujung. Cek lebar, sudut rahang dan lubang pada sadel aktual.','Beli','Logam');
 ad('H01','Pelapis tepi lensa',2,'Ø'+n(G)+' / '+n(D)+' × 0,5','Dua cincin bantalan tipis pada keliling terluar. Bedakan dari spacer optik antar elemen bawaan. Periksa tebal terpasang dan tekanan.','Potong','Pelapis lunak');
 ad('H02','Baut cincin objektif',6,'M3 × 12 · PCD '+n(G+10),'Pasang merata. Gunakan shim agar P02 tidak menjepit kaca. Uji ulir dan pengaman lepas dengan kaca tiruan.','Beli','Logam');
 ad('H03','Pengikat ujung tabung',6,'M3 kepala rendah + ring dan mur','Tiga tiap ujung pada 90°, 210°, 330°. Kepala rendah di dalam tabung. Tentukan panjang sesuai dinding, soket dan mur aktual. Cek intrusi ke jalur cahaya.','Beli','Logam');
 ad('H04','Baut flensa focuser',4,'M4 · PCD '+n(pcd)+' · mulai 45°','Panjang sesuai tebal flensa beli dengan ulir efektif pada P08 yang tidak menonjol. Cek pengunci sebelum membawa beban okuler.','Beli','Logam');
 ad('H05','Baut ring dan stopper',1,'2 pengikat ring + 2 penahan rel','Gunakan baut bawaan yang sesuai ring dan rel. Jangan menganggap M6 dan ¼ inci dapat saling ditukar.','Beli','Set pengikat');
 ad('H06','Pelapis antirefleksi',1,'Perkiraan '+n(Math.PI*2*ri,1)+' × '+n(L)+' mm','Gunakan finishing hitam dof. Bila memakai felt, perhitungkan ulang diameter dalam dan posisi baffle.','Opsional','Finishing');
 if(m.mount==='az'){
  ad('A01','Tripod dan pengaku AZ',1,'Tinggi meja ~633 · radius kaki 390','Kaki, pengunci, baki dan penahan bukaan. Gunakan tripod kompatibel. Tripod pada model AZ dan EQ memiliki geometri yang sama.','Beli','Paket AZ');
  ad('A02','Landasan tetap AZ',1,'Ø148 × 32 · contoh','Landasan penghubung kepala ke tripod. Periksa ukuran baut pusat, bidang tumpu dan pin pemosisi sesuai pabrikan.','Termasuk','Kepala AZ');
  ad('A03','Meja putar azimut',1,'Ø140 × 36 · gerak 0–360°','Poros vertikal, bantalan, skala dan pengatur friksi. Arahkan nol ke utara untuk mengikuti konvensi simulator. Putar dasar untuk mengubah arah mendatar.','Beli','Kepala AZ');
  ad('A04','Lengan tunggal AZ',1,'Tinggi sumbu dari meja tripod ~263 · lebar 66','Satu sisi menopang poros elevasi. Jarak mendatar sumbu azimut ke pusat OTA sekitar '+n(m.azReach)+' mm. Gunakan satu unit logam yang sesuai dengan massa dan panjang OTA.','Termasuk','Kepala AZ');
  ad('A05','Poros elevasi',1,'Rumah Ø116 · sumbu horizontal','Kopling, bantalan dan penyetel friksi elevasi. Tahan tabung saat mengendurkan pengunci. Rentang simulasi dari horizon sampai zenit.','Termasuk','Kepala AZ');
  ad('A06','Sadel samping AZ',1,'Alas 122 × 76 · rel ±44','Menerima T06 dari samping. Pastikan sudut dan lebar rahang cocok dengan rel, kencangkan kedua penjepit dan periksa stopper.','Termasuk','Kepala AZ');
  ad('A07','Tuas pengarah',1,'Batang Ø14 · pegangan Ø30 × 105','Tuas mengikuti gerakan poros elevasi dan meja azimut. Gerakkan dengan tangan setelah menyetel friksi sesuai manual. Periksa ruang gerak tuas.','Termasuk','Kepala AZ');
 }else{
 ad('E01','Tripod & pengaku',1,'Contoh tinggi 630 · bentang kaki R390','Gunakan satu set dengan kepala EQ, pengikat pusat dan penahan bukaan kaki. Pastikan kaki tidak menghalangi beban saat lintang rendah.','Beli','Paket EQ');
 ad('E02','Dasar penyetel lintang',1,'Contoh Ø138 · sudut '+n(Math.abs(m.lat))+'°','Komponen kepala EQ. Arahkan poros ke kutub langit '+(m.lat<0?'selatan':'utara')+'. Periksa rentang lintang sebelum membeli.','Beli','Paket EQ');
 ad('E03','Unit sumbu RA',1,'Selubung ilustratif Ø98 × 156','Poros polar, bantalan, pengunci dan penggerak halus. Gunakan unit logam berkapasitas sesuai, beserta E02 dan E04.','Beli','Paket EQ');
 ad('E04','Unit sumbu DEC',1,'Selubung ilustratif Ø106 × 182','Sumbu deklinasi tegak lurus RA. Ujung atas ke sadel dan ujung bawah ke batang pemberat.','Beli','Paket EQ');
 ad('E05','Sadel penjepit EQ',1,'Untuk rel sekitar 44 mm','Cocokkan profil rahang dengan T06 secara fisik. Kencangkan pengunci dan penahan lepas.','Beli','Paket EQ');
 ad('E07','Batang pemberat & stopper',1,'Contoh Ø20 · pusat 145–345 dari RA','Gunakan bawaan kepala EQ, lengkap baut pengaman ujung. Jangan pernah melepas stopper saat beban bisa jatuh.','Beli','Paket EQ');
 ad('E08','Pemberat geser',1,n(cw)+' kg · lubang sesuai E07','Contoh beban awal. Lengan teleskop '+n(arm)+' mm, estimasi pusat beban '+n(bal)+' mm dari RA. Uji seimbang dengan seluruh aksesori.','Beli','Paket EQ');
 }
 return [...out,...parts]
}
const baseSteps=[
 ['Tabung dan baffle','T01','Pastikan kedua ujung siku. Pasang tiga sekat hitam dari bukaan terbesar ke terkecil menuju focuser. Ukur posisi dari bibir depan.'],
 ['Sel objektif','P01','Coba soket sebelum mengebor. Masukkan tabung sejauh 24 mm. Uji penahan lensa dengan pengganti kaca.'],
 ['Lensa dan penahan','O01','Dudukkan set akromat sesuai tanda pabrik. Gunakan bantalan tepi dan enam baut penahan tanpa memberi tekanan pada kaca.'],
 ['Tudung embun','P03','Pasang di luar sel dan pastikan kepala baut bebas. Tutup debu digunakan saat penyimpanan.'],
 ['Focuser','T02','Pasang adaptor belakang dan unit focuser. Periksa gerak drawtube dan kelurusan sumbunya.'],
 ['Diagonal cermin','O02','Masukkan hidung diagonal pada drawtube dan kunci. Tahan unit saat mengubah orientasi. Cermin menghadap berkas pada sudut 45°.'],
 ['Okuler','O04','Pasang barrel okuler dan kunci. Awali dengan perbesaran rendah. Periksa sisa langkah masuk dan keluar.'],
 ['Ring, rel dan pembidik','T05','Pasang kedua cincin logam serta rel. Tambahkan pembidik bila diperlukan. Uji dengan beban tiruan sebelum membawa optik.'],
 ['Dudukan ekuatorial','E01','Bentangkan tripod dan pasang kepala logam dengan kedua sumbu terkunci. Tahan pemberat dan pasang stopper sebelum memuat tabung.'],
 ['Gabungkan dan uji','T06','Jepit rel ke sadel, kunci dan pasang pengaman. Seimbangkan DEC dengan menggeser tabung, kemudian RA dengan pemberat sambil menopang alat.']
];

export const steps=m=>m.mount==='eq'?baseSteps:[...baseSteps.slice(0,8),
 ['Tripod dan kepala AZ','A01','Bentangkan tripod, kunci pengaku dan ratakan meja. Pasang landasan dan kepala AZ sesuai petunjuk pabrikan. Atur friksi kedua poros sambil menopang tuas.'],
 ['Gabungkan dan arahkan','A06','Tahan OTA saat menjepit rel T06 di sadel samping. Kunci rahang dan pengaman. Sesuaikan keseimbangan, lalu coba azimut dan elevasi perlahan sambil memeriksa jarak terhadap kaki tripod.']
];
