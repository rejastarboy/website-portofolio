# Personal Developer Portfolio

Portfolio statis untuk siswa SMK jurusan Pengembangan Perangkat Lunak dan Gim (PPLG). Dibuat dengan HTML, CSS, dan JavaScript vanilla; siap di-host di GitHub Pages.

> Semua nama, sekolah, email, tautan sosial, riwayat, level kemampuan, dan proyek yang ditandai placeholder/demo perlu diperbarui dengan informasi yang benar sebelum dipublikasikan.

## Fitur

- Tema gelap/terang dengan preferensi tema tersimpan di browser.
- Bahasa Indonesia dan Inggris.
- Navigasi responsif, smooth scrolling, tombol kembali ke atas, dan animasi reveal yang menghormati preferensi reduced motion.
- Pencarian proyek dan filter kategori (Web, Mobile, Game, UI/UX).
- Statistik ringkas dengan angka yang dianimasikan saat masuk viewport.
- Detail proyek, contoh Studyspace berlabel DEMO/PLACEHOLDER, serta notifikasi untuk tautan demo/source yang belum tersedia.
- CV PDF placeholder dibuat langsung di browser tanpa mengirim data ke server.
- Form kontak membuka aplikasi email menggunakan `mailto:`; website tidak menyimpan atau mengirim data melalui backend.
- Bagian profil, pendidikan, skill, kegiatan, sertifikat, dan kontak yang dapat disunting.

## Teknologi

- HTML5, CSS3, JavaScript vanilla
- Google Fonts (DM Sans, Manrope, DM Mono)
- Lucide Icons
- SVG lokal untuk ilustrasi avatar dan thumbnail proyek

## Menjalankan secara lokal

Buka `index.html` di browser. Untuk pengalaman yang konsisten, gunakan ekstensi server statis di editor (mis. Live Server). Tidak ada build step, backend, atau konfigurasi server wajib.

## Personalisasi

1. Nama portfolio diatur pada `PROFILE.name` di `js/script.js`; sesuaikan `[Nama Sekolah]`, rentang pendidikan, email, dan tautan sosial dengan informasi milikmu.
2. Sesuaikan objek `PROFILE` di `js/script.js` agar isi CV dan alamat tujuan form kontak cocok dengan informasi pada halaman.
3. Ubah skill dan indikator `--level` pada `index.html` sesuai kemampuan sebenarnya.
4. Ganti kartu, gambar, dan URL proyek hanya dengan karya dan tautan yang tersedia. Hapus penanda demo setelah proyek benar-benar siap.
5. Sertifikat HTML Fundamentals dari Coddy ditampilkan pada bagian perjalanan dan pendidikan. PDF dan thumbnail-nya berada di `assets/certificates/`; perbarui tautan dan thumbnail saat menambahkan sertifikat lain.
6. Sesuaikan terjemahan pada objek `translations` di `js/script.js` bila konten halaman diedit.

## Deploy ke GitHub Pages

1. Unggah file dan folder proyek ke repository GitHub.
2. Buka **Settings → Pages** pada repository.
3. Pilih **Deploy from a branch**, pilih branch (umumnya `main`) dan folder `/ (root)`, lalu simpan.
4. Tunggu proses deploy dan buka URL Pages yang disediakan GitHub.

Semua aset lokal menggunakan relative path. Google Fonts dan Lucide Icons dimuat dari CDN; tanpa koneksi internet, konten utama dan fitur inti tetap dapat digunakan, tetapi font/ikon eksternal mungkin tidak tampil.
