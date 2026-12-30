# Kode sumber

HTML di tingkat teratas sudah lengkap. Folder ini hanya dibutuhkan untuk pengembangan.

Untuk membangun ulang di folder Sumber, instal dependensi dengan `npm install` lalu jalankan `npm run build`. Proses ini memakai Node.js dan folder Lisensi di direktori induk. Hasilnya menjadi index.html di dalam Sumber. Versi publik bawaan telah memuat Three.js, Manifold dan fflate secara lokal.

- model.js menghitung ukuran dan memeriksa rentang.
- parts.js menyusun operasi geometri dan ekspor OpenSCAD.
- bom.js mencatat komponen, pengikat dan urutan.
- files.js menulis STL, CSV, SVG, ZIP dan konfigurasi.
- plan.js membentuk proyeksi jalur optik.
- scene.js mengatur hierarki poros, tampilan, ekspor GLB dan kamera.
- main.js menautkan masukan dan simulasi ke model.
- page.html dan style.css membentuk antarmuka.
- sheet.js menghasilkan lembar rakit bergambar dari konfigurasi dan kamera khusus.

### Uji dan ekspor CAD dari kode

Gunakan Node.js yang mendukung import.meta.resolve. Setelah instalasi, jalankan `node test.mjs` untuk menguji rumus optik, pembentukan setiap preset dan penolakan masukan salah. Untuk paket kustom baru, jalankan `node export.mjs konfigurasi.json` dengan berkas JSON keluaran studio. Tanpa argumen, kode menggunakan preset 80/600.

Hasil masuk ke `build/`. Bila perlu STEP untuk ukuran kustom, jalankan `python3 step.py` setelah mengekspor di atas, dengan CadQuery 2.7 tersedia. Skrip membaca kembali setiap solid untuk memeriksa validitas dasar dan jumlah solid. Periksa semua ukuran hasilnya sebelum produksi. STEP tambahan dibuat di komputer Anda.

Setelan JSON R2 mencakup mount (az atau eq), az, alt, ra dan dec dalam derajat. Berkas R1 otomatis mendapat dudukan eq. Profil bawaan R2 adalah az.
