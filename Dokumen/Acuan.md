# Model optik dan batas pengukuran

**SamawatLab Refraktor R2 · Muhammad Thoyfur**  
Tujuan model ini adalah merencanakan OTA untuk pengamatan visual malam dan memahami letak komponen. Desain refraktor ini dikembangkan secara parametrik. Geometri modul optik dan dudukan komersial adalah contoh. Data katalog atau pengukuran unit Anda harus menggantikan nilai awal.

## Perhitungan dalam studio

| Simbol | Definisi |
|---|---|
| D, G | Diameter bersih objektif dan diameter fisik kaca |
| F, B | Panjang fokus efektif dan panjang fokus belakang dalam udara |
| e, A | Fokus okuler dan bidang semu okuler dalam derajat |
| H, T | Tinggi minimum dari ujung tabung ke bahu focuser, dan langkah maksimum |
| J, o | Jalur diagonal dan offset bidang fokus okuler dari bahunya |
| L, x | Panjang potong dan jarak keluar drawtube |
| s | Jarak sepanjang sumbu dari vertex belakang kaca menuju okuler, bertambah ke belakang |

Semua panjang dalam mm. Untuk objek di tak hingga, perbesaran sudut nominal M = F / e. Rasio fokus efektif = F / D efektif. Pupil keluar = D efektif / M. Berdasarkan pendekatan medan semu, medan sebenarnya sekitar A / M. Batas perkiraan kedua memakai 2 atan((barrel − 4) / (2F)), dikonversi ke derajat. Studio mengambil nilai lebih kecil. Angka 4 mm adalah asumsi penyempitan diameter. Gunakan diameter field stop terukur dan distorsi okuler untuk analisis lebih teliti.

Contoh F = 600 dan e = 25 menghasilkan M = 24. Pada D = 80 tanpa pemotongan, pupil 3,33 dan rasio f/7,5. Bila bukaan dibatasi 60, pupil menjadi 2,5 dan rasio f/10. Bila e menjadi 10 pada bukaan 80, M menjadi 60 dan pupil 1,33. Perubahan panjang pipa saja tidak mengganti fokus efektif lensa. Jika fokus tidak dapat dicapai, angka perbesaran tetap menunjukkan nilai nominal pasangan objektif dan okuler.

## Datum, panjang dan pantulan

Bidang utama belakang diletakkan di s = B − F. Bibir depan tabung berada pada s = 12. Bidang fokus untuk benda jauh berada sejauh B dari vertex sepanjang lintasan. Kebutuhan langkah adalah x = B − 12 − L − H − J − o. Fokus terjangkau ketika 0 ≤ x ≤ T. Pada mode panjang otomatis, L = B − 12 − H − J − o − T/2. Jalur lurus memakai J = 0. Saat B belum diketahui, nilai contoh F − 5 dipakai untuk menjelaskan pangkal pengukuran yang berbeda. Selisih tersebut harus diukur dan dapat memiliki tanda lain.

Dalam model 3D, s = −Z lokal. Cahaya datang sejajar −Z. Setelah cermin 45°, arah keluar pada rotasi nol adalah +Y. Rotasi positif mengikuti kaidah tangan kanan terhadap +Z. Arah keluar u = (−sin θ, cos θ, 0). Bila s pusat cermin = c, bidang cermin memenuhi s = c + u·r untuk komponen melintang r. Berkas dari r₀ di bidang utama menuju fokus memiliki parameter perpotongan t = (c + F − B + u·r₀) / (F + u·r₀). Berkas pantul diarahkan ke s = c pada jarak B − c sepanjang u. Pengujian memeriksa hasil ini terhadap refleksi v − 2(v·n)n. Pada jalur terlalu panjang dengan fokus sebelum cermin, gambar berhenti di fokus pertama.

Pembagian jalur diagonal 44% masuk dan 56% keluar dipakai untuk ilustrasi. Sudut tekuk 90° mengubah arah berkas. Cermin datar ideal tidak menambah perbesaran. Bila membeli diagonal prisma, lintasan efektifnya harus ditentukan kembali.

## Dudukan altazimut

Pada bidang horizontal, utara mengarah ke −Z dunia, timur ke +X dan zenit ke +Y. Gunakan azimut A dari utara searah jarum jam dan elevasi h dari horizon. Vektor menuju objektif dalam urutan X, Y, Z adalah (sin A cos h, sin h, −cos A cos h). Derajat diubah ke radian sebelum evaluasi. Gerak 3D menerapkan rotasi Y sebesar 180° − A pada meja dan X lokal sebesar −h pada poros elevasi. Rotasi tetap −90° di sekitar sumbu tabung memasangkan rel ke sadel samping. Saat tabung tepat di zenit, arah ke objek tidak memiliki azimut tunggal. Angka azimut masih menyatakan posisi meja.

Pada posisi terpasang, pusat poros model berada 896 mm di atas acuan alas. Jarak radial pusat tabung terhadap sumbu vertikal adalah 124 + 38 + OD/2. Untuk tabung Ø90, hasilnya 207 mm. Perhitungan ini dipakai untuk menempatkan rel T06 pada sadel A06. Ukuran contoh tidak menyatakan spesifikasi kepala yang dijual. Simulasi sudut tidak menghitung kapasitas, torsi, kekakuan, gangguan tripod atau kestabilan. Peringatan jarak pada elevasi tinggi hanya memakai proyeksi ujung belakang.

Pengujian arah membandingkan transformasi 3D dengan vektor analitik pada 84 kombinasi, termasuk batas 0°/360° dan zenit. Pada setiap pose, pusat permukaan luar rel dibandingkan dengan datum sadel. Lihat `Audit/arah-altazimut.csv`.

## Batas rancangan

- Masukan D 50–155, F 330–1800, e 2–60, OD tabung 60–196, L 170–1750, tebal dinding 1–5, rasio nominal f/3,5 hingga f/25. Rentang ini adalah batas pemodelan R2. Sebagian kombinasi tidak cocok secara bersamaan.
- Ø kaca otomatis mengikuti D + 4. OD awal dipilih dari bukaan, ukuran barrel, dinding dan ruang pemasangan. Baffle mengikuti amplop linier berkas dari diameter D ke bidang contoh Ø12 serta tambahan 2 pada diameter. Model memperkirakan bukaan aksial terlewat dari diameter setiap hambatan dan posisi sepanjang kerucut. Bukaan penuh di tepi medan tidak dijamin.
- Gambar Bulan memakai diameter sudut ilustratif 0,5° dalam bidang tampilan dan efek kabur relatif. Tidak ada efemeris, koreksi aberasi, difraksi, seeing, pelacakan bintang atau prediksi kinerja fotografi.
- RA dan DEC memakai derajat relatif terhadap posisi model. Kepala EQ dimiringkan sebesar nilai mutlak lintang. Estimasi lengan pemberat dari kesetimbangan m OTA × lengan OTA = m beban × lengan beban. Momen kepala, rel, eksentrisitas dan kelenturan diabaikan. Pergerakan bebas tidak menjamin bebas benturan.
- Estimasi galat terburuk untuk x adalah jumlah batas galat B, datum 12, L, H, J dan o. Sebagai contoh saja, bila masing-masing memiliki batas ±0,5 mm maka jumlahnya ±3 mm. Tambahkan setengah batas galat langkah T untuk menghitung L di posisi tengah. Nilai BFL asumsi tidak memiliki batas galat terukur. Angka desimal di layar tidak menyatakan toleransi alat.
- Perbedaan volume STL dan STEP sebagian berasal dari diskretisasi keliling. Periksa kalibrasi, kesikuan, penahanan, konsentrisitas dan fokus nyata. Simulasi melayani perencanaan awal.

## Rujukan

1. [Sky & Telescope, Simple Formulas for the Telescope Owner](https://skyandtelescope.org/stargazing-and-observing/stargazers-corner/simple-formulas-for-the-telescope-owner/) untuk hubungan fokus, perbesaran, pupil dan medan.
2. [Celestron, pemilihan okuler](https://www.celestron.com/blogs/knowledgebase/how-to-determine-which-eyepieces-to-use-with-your-telescope) untuk penggunaan okuler dengan fokus berbeda.
3. [Edmund Optics, Understanding Optical Lens Geometries](https://www.edmundoptics.com/knowledge-center/application-notes/optics/understanding-optical-lens-geometries/) untuk acuan EFL dan BFL.
4. [Celestron, aksesori teleskop](https://www.celestron.com/pages/how-to-choose-the-right-telescope-accessories) untuk fungsi diagonal dan aksesori.
5. [American Astronomical Society, optik dan filter](https://eclipse.aas.org/eye-safety/optics-filters) untuk keselamatan pengamatan.

6. [U.S. Naval Observatory, Computing Altitude and Azimuth](https://aa.usno.navy.mil/faq/alt_az) untuk konvensi azimut dan elevasi.
7. [Celestron, Should I use an Alt-Az or Equatorial Mount?](https://www.celestron.com/blogs/knowledgebase/should-i-use-an-alt-az-or-equatorial-mount) untuk fungsi kedua tipe dudukan.

Semua dimensi mekanis, hambatan, celah, dudukan, profil lensa ilustratif, pembagian jalur cermin serta angka BFL contoh merupakan asumsi atau pilihan desain R2. Atribusi pustaka terletak di folder Lisensi.
