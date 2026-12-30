# SamawatLab Instrument Studio · Refraktor R2

**Muhammad Thoyfur / SamawatLab**  
Studio 3D tabung optik refraktor akromat dan dua dudukan lepas pasang, altazimut serta ekuatorial. Acuan awal 80/600 mm, okuler 25 mm, diagonal 90° dan alas cetak 220 × 220 mm. Seluruh angka potong adalah ukuran prototipe. Uji dengan komponen yang Anda miliki.

## Buka atau unggah ke GitHub Pages

1. Untuk membuka di komputer, jalankan `index.html` di peramban modern dengan WebGL dan WebAssembly. Di ponsel, unduh dahulu dan pilih peramban jika pratinjau pengelola berkas tidak menjalankan skrip.
2. Untuk GitHub Pages, letakkan **hanya `index.html`** di direktori teratas repositori khusus. Jika halaman lama juga ingin dipertahankan, gunakan subfolder seperti `refraktor/index.html` di situs yang sudah aktif.
3. Untuk repositori baru, di **Settings → Pages** pilih **Deploy from a branch**, cabang tempat berkas disimpan, dan **/(root)**. Simpan, tunggu penerapan, lalu gunakan alamat yang ditampilkan GitHub.
4. Aplikasi memuat pustaka secara lokal. Komputer pengguna tidak memerlukan Node.js, jaringan, akun maupun proses kompilasi untuk menjalankan HTML. Tautan rujukan pada Panduan memerlukan internet.

Rujukan [pengaturan sumber GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Dua pilihan dudukan

Gunakan **OTA + AZ** untuk altazimut atau **OTA + EQ** untuk ekuatorial. Di tab **Rakit**, pilih **Dudukan** di bawah model untuk menampilkan kepala dan tripod saja. Tombol **Altazimut** dan **Ekuatorial** juga tersedia di panel Rakit dan Komponen. Tekan **Urai semua** untuk memisahkan modul dan **Rakit semua** untuk menyatukannya kembali.

| Fitur | Altazimut (AZ) | Ekuatorial (EQ) |
|---|---|---|
| Penyambung | Sadel samping A06 | Sadel E05 |
| Rel dan tabung | T06 dan OTA yang sama | T06 dan OTA yang sama |
| Pengaturan | Azimut 0°–360°, elevasi 0°–90° | Sudut mekanis RA/DEC, lintang, letak pemberat |
| Percobaan | Pilih Timur, Horizon, lalu Dari atas | Atur lintang, putar sumbu RA dan DEC secara terpisah |
| Bagian khusus | Lengan tunggal, meja putar dan tuas | Poros polar, batang dan pemberat |
| Keluaran | Komponen A01–A07 dan OTA | Komponen E01–E05, E07–E08 dan OTA |

Versi R2 dibuka dengan AZ pada 235° dan elevasi 31°. Pilih jenis lain untuk memindahkan tabung tanpa mengubah ukuran optiknya. Tombol Utara, Timur, Selatan, Barat mengatur azimut dan mempertahankan elevasi. Pada zenit, putaran meja dapat berubah sementara tabung tetap tegak. Seret kanvas untuk menggerakkan kamera saja. Gunakan slider untuk menggerakkan poros alat.

## Praktik singkat

- **Optik** mengatur bukaan objektif, fokus efektif dan panjang fokus okuler. Masukkan nilai lalu tekan Enter atau ketuk di luar kolom. Dengan F 600, coba okuler 25, 10 dan 6 mm. Hasilnya 24×, 60× dan 100×. Kembalikan ke 25 mm dan pasang masker Ø60 mm. Perbesaran tetap 24×, pupil berubah dari 3,33 ke 2,5 mm.
- **Rakit** menampilkan urutan per bagian. Ketuk *Objektif* atau *Focuser & okuler*, lalu *Urai semua* untuk melihat isi subrakitan. Gunakan *Rakit semua* untuk merapatkannya. Klik bagian atau label untuk memeriksa, mengisolasi atau melepas. Tekan *Pulihkan* untuk kembali ke OTA.
- **Ukuran** menyediakan enam preset dan masukan bebas. Matikan *Ikuti bukaan* untuk mengubah diameter kaca serta diameter luar tabung. Matikan *Perkirakan BFL* untuk mengetik hasil pengukuran. Matikan *Hitung panjang* untuk mencoba pipa yang ada. Sesuaikan tinggi focuser, langkah, lintasan diagonal, offset, barrel, alas dan toleransi. Tekan **Terapkan ke 3D**. Setiap penggantian modul di bagian atas memakai ukuran yang sudah diterapkan.
- **Komponen** memuat 27 kode untuk OTA termasuk alat uji dan opsi, serta 7 kode dudukan aktif. Kelompok A untuk altazimut dan E untuk ekuatorial. Pilih filter OTA saja, kelompok cetak atau komponen beli. Satu kode dapat mewakili beberapa benda, misalnya sepasang cincin.
- **Sinar** menampilkan lintasan paraaksial. Uji perubahan drawtube dan rotasi cermin. Ketika panjang otomatis aktif, penggantian diagonal ke jalur lurus juga mengubah panjang potong. Untuk menguji tabung yang sama, matikan panjang otomatis terlebih dahulu.
- **OTA + EQ** memasang rel pada sadel. Coba *Lepas OTA* dan *Gabung EQ*. RA dan DEC adalah sudut mekanis relatif. Simulasi tidak melacak posisi benda langit.
- **Ekspor** mengunduh ukuran aktif berupa JSON, daftar CSV, lembar rakit HTML yang dapat dicetak, gambar PNG, GLB untuk visualisasi, skema SVG atau ZIP berisi prototipe yang diperbarui. Ekspor JSON menyimpan ukuran, tipe dudukan, azimut, elevasi, sudut RA, DEC dan lintang. Kamera, jarak antarbagian, posisi manual drawtube dan pemberat tidak disimpan. JSON lama R1 dimuat sebagai EQ. Muat ulang JSON untuk melanjutkan desain.

## Isi paket

| Lokasi | Fungsi |
|---|---|
| `index.html` | Studio mandiri siap diunggah |
| `Dokumen/` | PDF gabungan tujuh halaman dan lembar HTML untuk tiap dudukan, urutan kerja dan dasar perhitungan |
| `Prototipe/Komponen-AZ.csv`, `Komponen-EQ.csv` | Nama, jumlah, dimensi, asal, bahan dan fungsi |
| `Prototipe/Posisi.csv` | Posisi aksial dari permukaan belakang objektif |
| `Prototipe/Perbesaran.csv` | Perbandingan okuler pada bidang semu yang sama |
| `Prototipe/Dudukan-AZ.glb`, `Dudukan-EQ.glb` | Masing-masing dudukan tanpa tabung |
| `Prototipe/Refraktor-80-600-AZ.glb`, `Refraktor-80-600-EQ.glb` | OTA terpasang pada masing-masing dudukan |
| `Prototipe/OTA-80-600.glb` | Model presentasi dalam meter, termasuk optik ilustratif |
| `Prototipe/STL/`, `CAD/`, `STEP/` | Sepuluh bagian P dalam mm untuk prototipe 80/600. STEP disediakan khusus ukuran bawaan |
| `Prototipe/Irisan-cek/`, `Geometri-optik.svg` | Pemeriksaan penampang dan jalur optik. Uji garis kalibrasi 100 mm pada berkas SVG asli |
| `Prototipe/Refraktor-AZ.json`, `Refraktor-EQ.json` | Setelan bawaan untuk diimpor |
| `Audit/` | Matriks validasi, pengujian numerik dan batas uji |
| `Sumber/`, `Lisensi/` | Kode yang bisa diubah dan lisensi pustaka |

Paket induk memuat kedua pilihan. Ekspor ZIP di aplikasi hanya memuat pilihan aktif. Gunakan satu daftar komponen untuk satu rakitan. Tripod dan pengikat kepala perlu dicocokkan dengan unit yang dibeli. Kepala, sadel dan tripod adalah model visual modul logam komersial. Sepuluh bagian cetak merupakan aksesori dan komponen OTA.

CSV di folder Prototipe memakai UTF-8, pemisah titik koma dan koma desimal. Untuk kustom, ekspor ulang ZIP dari studio. STEP, GLB dan PDF di paket induk mengikuti ukuran awal. Unduh GLB secara terpisah dari menu Ekspor jika ingin menyimpan pose lain.

**Untuk langit malam. Jangan arahkan alat atau pembidik ke Matahari.** P10 hanya masker bukaan. Periksa komponen komersial, fokus, pengikat dan kekuatan dudukan secara fisik sebelum mengandalkan rakitan.
