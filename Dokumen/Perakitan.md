# Dari pilihan optik sampai percobaan malam

R2 dirancang untuk mempelajari antarmuka komponen dan menyiapkan prototipe. Diameter bersih, diameter fisik kaca dan diameter tabung adalah tiga ukuran berbeda. Satuan di bawah dalam mm.

## 1. Belanja sesuai urutan ketergantungan

1. **Tentukan objektif O01 dahulu.** Contoh satu set akromat crown dan flint Ø80 bersih, EFL 600, diameter kaca 84 dan tepi gabungan 10. Ukur tepi, arah depan, BFL dan jenis sel. Pertahankan spacer serta orientasi pabrikan. Bila membeli set lengkap dengan sel logam, pertahankan sel asli. Ganti antarmuka depan sesuai hasil ukur. P01, P02, H01 dan H02 pada R2 mengasumsikan optik tanpa sel.
2. **Pilih satu rangkaian belakang yang cocok.** Untuk awal, satu focuser T02 dengan T03 dan T04, satu diagonal cermin O02 dengan O03, dan satu okuler O04 25 mm. Pilih barrel 1¼ inci atau 2 inci yang seragam. Rangkaian 2 inci membutuhkan pengukuran tebal dan panjang aksesori tersendiri. Pengubah diameter menambah jalur yang harus dihitung.
3. **Rencanakan tabung.** T01 contoh pipa aluminium Ø90 luar, Ø86 dalam. Uji apakah dinding, taper dan ovalitas sesuai soket. Pelapis hitam H06 dan baffle mengurangi pantulan liar. Gunakan pasangan ring logam T05 sesuai OD dan rel T06 yang cocok dengan sadel.
4. **Lengkapi sesuai kebutuhan.** Pembidik O05, masker P10, tutup P04 dan paket AZ atau EQ dicatat terpisah. Periksa isi pembelian agar cermin, drawtube, knop, tripod dan pemberat tidak dibeli ganda. Kode T06 dipakai bersama OTA dan kedua pilihan kepala.
5. Untuk menghemat biaya, coba satu okuler dan barrel 1¼ inci lebih dulu, gunakan kembali ring dan dudukan kompatibel bila tersedia, lalu ukur hasil sebelum menambah aksesori. Jangan mengganti kaca optik dengan permukaan hasil cetak.

## 2. Verifikasi jalur fokus

Gunakan penyangga yang stabil dan dapat digeser. Verifikasi jarak fokus untuk objek astronomi pada malam hari. Pusat permukaan belakang kaca menjadi acuan s = 0. Ukur BFL dari sana sampai bidang bayangan tajam benda sangat jauh. Hindari memakai target dekat untuk menentukan panjang potong akhir. Bila datum tidak terlihat pada sel pabrik, ukur jarak fokus dari bahu yang dapat diakses dan koreksi jaraknya ke datum model. Dudukan depan R2 mengasumsikan bibir tabung 12 mm sesudah s = 0.

Ukur tinggi focuser terpendek dari ujung tabung, termasuk P08. Untuk diagonal cermin, jumlahkan jarak bahu masuk ke pusat cermin dan jarak pusat cermin ke bahu keluar. Panjang hidung yang masuk ke selongsong tidak ditambahkan lagi. Offset okuler dihitung dari bahunya sepanjang arah cahaya menuju mata. Positif jika bidang fokus lebih jauh sepanjang berkas. Ukur setiap okuler karena titik fokus bisa berbeda.

| Besaran contoh | Nilai |
|---|---:|
| Fokus efektif dari bidang utama belakang | 600 |
| BFL dari vertex belakang, asumsi awal | 595 |
| Jarak vertex ke bibir tabung | 12 |
| Panjang potong sementara | 400 |
| Tinggi saat masuk, termasuk adaptor | 78 |
| Langkah keluar tengah | 25 dari 50 |
| Jalur diagonal 1¼ inci | 35,2 + 44,8 = 80 |
| Offset okuler | 0 |
| Jumlah sampai bidang okuler | 595 |

Pada contoh tersebut, tabung 375 sampai 425 memberi fokus nominal di suatu posisi drawtube. Kedua batas tidak memiliki cadangan pada salah satu arah. Tabung 400 menyisakan masing-masing 25 mm. Jika diagonal dilepas pada tabung 400, dibutuhkan langkah 105 mm. Kekurangan pada langkah maksimal sebesar 55 mm. Untuk kembali ke posisi tengah, perlu tambahan lintasan 80 mm melalui tabung 480 atau ekstensi yang sesuai secara mekanis. Ekstensi belum dimodelkan sebagai bagian cetak.

## 3. Ukur dan cetak bertahap

- Cetak P09 terlebih dahulu. Ukur panjang 96, lebar 66 dan tebal 5. Periksa diameter uji 32,20 untuk barrel 31,75 serta pilot 2,5, 3,3, 3,5 dan 4,5. Kelonggaran awal 0,45 berlaku pada diameter, sehingga celah radial nominal 0,225. Perbaiki bila hasil nyata terlalu rapat atau longgar.
- Cetak komponen satu per satu. Komponen terlebar pada model ini 116,90. Sisakan ruang untuk brim serta batas gerak printer. STL menggunakan mm dan diletakkan dengan Z minimum nol. Tentukan orientasi, dukungan dan arah lapisan berdasarkan slicer. Uji bagian pendek dan lubang lebih dahulu. Kalibrasi XY, penyusutan, lubang miring dan deformasi panas memerlukan pemeriksaan nyata.
- Untuk prototipe hitam dof, gunakan material yang cocok dengan printer dan kondisi lapangan. Hindari kilap pada sisi dalam. Pertimbangkan deformasi jangka panjang pada P01 dan P08. Jangan bergantung pada tap plastik yang belum diuji untuk menahan optik. Bila dibutuhkan penguat logam, sesuaikan pilot dan periksa ketebalan dinding sebelum mencetak.
- Jangan gunakan GLB, gambar lembar rakit atau SVG inspeksi sebagai solid untuk dicetak. P09 merupakan kupon lepas. P10 bawaan Ø80 perlu diperkecil di tab Optik dan diekspor ulang agar benar-benar membatasi bukaan.

## 4. Rakit dan periksa

1. Uji fokus pada jig. Setelah yakin, buat kedua ujung T01 siku. Ukur pusat P05, P06 dan P07 dari bibir depan tabung pada 88, 188 dan 280. Lubang bersih masing-masing 70,1, 58,8 dan 48,4. Kunci sekat tanpa tonjolan ke berkas. Cek apakah seluruh objektif terlihat dari pusat bidang fokus.
2. Coba sel P01 pada ujung depan sedalam 24 dan P08 di ujung belakang sedalam 25. Tiga pengikat radial per ujung berada pada azimut lokal 90°, 210°, 330°, sekitar 12 dari bibir. Gunakan soket aktual sebagai mal setelah lulus uji fokus. Cek arah baut dan tonjolan ke berkas. Lepas semua optik sebelum mengebor dan bersihkan seluruh serpihan.
3. Pasang bantalan tepi H01 dan pengganti kaca. Periksa kontak penahan P02 dengan enam pengikat H02 di PCD 94. PCD berarti diameter lingkaran pusat baut. Verifikasi ulir, kedalaman dan retensi sebelum memakai set lensa. Hindari tekanan pada optik. Selubungkan tudung P03, lalu pilih P04 untuk penyimpanan atau P10 untuk percobaan bukaan.
4. Cocokkan flensa focuser dengan pilot P08, contoh empat M4 di PCD 58,75 dimulai pada 45°. Periksa panjang baut aktual dan seluruh langkah T03. Kunci hidung diagonal, kemudian pasang okuler dan kunci kembali. Selalu topang aksesori sewaktu membuka pengunci. Tidak perlu melepas O03 dari O02.
5. Pusat awal T05 berada pada 120 dan 264 dari bibir depan. Rel logam nominal 200 × 44 × 15. Uji panjang pengikat ring dan stopper. Pasang pembidik di belakang bila diperlukan. Atur ulang letak ring berdasarkan titik keseimbangan nyata.
6. **Pilih satu dudukan.** Untuk AZ, ikuti bagian di bawah. Untuk EQ, pasang kepala sesuai panduan produsennya. Gunakan pengaman batang dan pemberat, uji dengan beban tiruan, lalu kunci rel pada sadel. Topang OTA, seimbangkan satu sumbu pada satu waktu, dan kunci kembali sebelum beralih. Periksa benturan terhadap tripod di seluruh gerak yang akan dipakai, terutama pada lintang rendah.
7. Pada malam cerah, mulai dengan okuler 25, fokuskan bintang terang di tengah bidang dan cek ketajaman. Periksa kelurusan dengan dan tanpa diagonal bila tersedia ekstensi. Hentikan penggunaan bila ada kelonggaran, retak, pergeseran kaca atau kemacetan. Saat membongkar, tahan beban, kunci sumbu dan lepaskan OTA sebelum melepas pemberat sesuai petunjuk produsen.

## 5. Pemasangan kepala altazimut

1. Buka tripod A01 dan kunci pengaku. Periksa kekokohan dan kerataan meja. Pastikan ulir dan bidang kontak landasan A02 kompatibel dengan tripod. Jangan menganggap kedua kepala memiliki baut pusat yang sama.
2. Pasang kepala altazimut sesuai petunjuk produsennya. A03 merupakan meja putar azimut, A04 menopang bantalan poros elevasi A05 dan A06 menjepit rel dari samping. Pada model ini ketiganya termasuk satu paket kepala. Pasang tuas A07 pada tempat yang disediakan. Komponen internal ditampilkan terurai untuk belajar.
3. Pastikan klem, stopper dan penyetel friksi berfungsi. Tahan beban tiruan saat menguji sadel samping, kemudian uji kembali dengan aksesori lengkap. Sistem AZ ini tidak memakai batang dan pemberat milik kepala EQ.
4. Tahan OTA, masukkan rel T06 ke sadel A06 dan periksa pengaman kedua ujung. Seimbangkan bagian depan dan belakang dengan menggeser posisi rel atau cincin sesuai petunjuk produsen. Kencangkan kembali, periksa ketahanan terhadap putaran dan atur friksi secukupnya. Putar diagonal ke posisi nyaman sambil menopangnya.
5. Uji gerak perlahan. Periksa ujung belakang, kenop, tuas dan kaki tripod, terutama saat mendekati zenit. Jangan memaksa gerakan melewati batas alat nyata. Simulator tidak membatasi gerak berdasarkan benturan fisik.
6. Sebelum memindahkan OTA antara AZ dan EQ, topang tabung dan kunci gerak kepala. Lepaskan OTA terlebih dahulu, lalu ganti kepala sesuai manual. Ulangi pemeriksaan klem, retensi dan keseimbangan.

## 6. Alat kerja dan catatan pengujian

Siapkan jangka sorong, penggaris, siku, jig aksial, kunci sesuai pengikat, alat potong pipa, penahan kerja, alat deburr, alat ukur kedalaman, bor dan tap sesuai bahan. Gunakan perlindungan mata saat pekerjaan mekanis. Catat hasil nyata pada tabel berikut.

| Parameter | Rancangan | Hasil ukur | Keputusan |
|---|---:|---|---|
| Diameter kaca / tebal tepi | 84 / 10 | | |
| BFL | 595 perkiraan | | |
| Focuser minimum / langkah | 78 / 50 | | |
| Diagonal / offset | 80 / 0 | | |
| Tabung luar / dalam | 90 / 86 | | |
| Cadangan masuk / keluar | 25 / 25 | | |
| Posisi fokus okuler lain | ukur | | |
| Uji beban dan retensi | belum diuji | | |
