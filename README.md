# Website JEF Group

Source code front-end publik PT. Juara Entertainment Film sesuai cakupan fase 1 PRD 17 Desember 2026. Dibangun dengan Next.js App Router, React, TypeScript, Tailwind CSS, Lucide dan font lokal. Gunakan GitHub sebagai repositori dan Vercel untuk menjalankan aplikasi Next.js.

## Cara tercepat untuk menayangkan

1. Ekstrak ZIP ke folder kosong. Pastikan package.json, package-lock.json, app dan public berada pada tingkat yang sama.
2. Buat repositori **private** kosong di [GitHub](https://github.com/new), misalnya jef-group-web. Pilih **uploading an existing file** atau **Add file → Upload files**. Tarik isi folder hasil ekstraksi termasuk subfolder app dan public. Jangan unggah ZIP sebagai satu berkas. Simpan dengan **Commit changes**.
3. Periksa bahwa package.json terlihat di halaman utama repositori. Jangan ubah nama folder khusus app/[[...slug]] atau nama berkas konfigurasi.
4. Buka [Vercel](https://vercel.com/new) dan impor repositori dari akun GitHub. Berikan akses hanya ke repositori yang dipilih. Gunakan preset **Next.js**, Root Directory **./**, Node.js **24.x**, dan pengaturan build serta output bawaan. Bila ada folder pembungkus, arahkan Root Directory ke folder yang berisi package.json.
5. Tekan **Deploy**. Buka alamat yang diberikan Vercel. Saat memakai domain perusahaan, hubungkan melalui Settings → Domains. Sesudah domain aktif, isi NEXT_PUBLIC_SITE_URL dengan alamat https lengkap tanpa garis miring terakhir lalu deploy ulang. Ini dipakai untuk canonical, gambar berbagi dan sitemap. Tanpa variabel ini, aplikasi menggunakan VERCEL_PROJECT_PRODUCTION_URL jika tersedia.
6. Buka /agency/tema, klik Gabung LIVE lalu periksa preferensi TEMA. Uji /bisnis/solusi, /mitra dan /kontak dari ponsel. Pastikan draf terbuka dengan penerima yang benar sebelum membagikan URL.

Tidak perlu database, token, atau akun admin untuk menjalankan fase ini. GitHub Pages tidak digunakan untuk paket ini.

## Menjalankan secara lokal

Gunakan Node.js 24 dan npm. Jalankan perintah berikut dari folder proyek.

```sh
npm ci
npm run dev
```

Buka http://localhost:3000. Hentikan server dengan Ctrl+C sebelum menjalankan build produksi.

```sh
npm run build
npm run check
npm start
```

Untuk menjalankan hanya pada perangkat lokal, gunakan npm start -- -H 127.0.0.1. Jika port sedang dipakai, tambahkan -p 3100. Bila build gagal di Vercel, cek lokasi package.json, versi Node, kapitalisasi nama berkas dan baris error pertama pada build log.

## Panduan pengelolaan

| Berkas | Isi |
| --- | --- |
| app/data.ts | Email, peta, layanan, tim, artikel, arsip, lowongan dan judul rute |
| app/ui.tsx | Menu, beranda, filter, direktori, lowongan dan footer |
| app/forms.tsx | Pemilih program, saran layanan, validasi dan ringkasan |
| app/[[...slug]]/page.tsx | Konten per halaman, metadata dan rute statis |
| app/style.css | Palet, tipografi, komponen dan aturan responsif |
| public | Materi visual yang tersedia untuk publik |

Ubah isi di cabang terpisah dan periksa preview sebelum menggabungkannya ke cabang produksi. Gunakan slug unik tanpa spasi, misalnya cerita-pertama. Untuk menambahkan lowongan, isi jobs dengan slug, title, unit, location, type, end, active, description dan apply. Gunakan tanggal ISO dengan zona +07:00, misalnya 2027-01-31T23:59:59+07:00. Cantumkan tugas, pola kerja dan syarat di description. Gunakan URL lamaran resmi atau mailto pada apply. Hanya posisi aktif yang belum melewati tenggat dapat dilamar.

## Sebelum peluncuran resmi

- Konfirmasi penggunaan nama, logo, izin publikasi poster, artikel, rincian layanan, alamat, narasi privasi dan ketentuan. Lokasi hanya menampilkan area Sawangan. Jam kunjungan belum disertakan.
- Periksa alamat tujuan juara.agency@jefgroup.id untuk kreator dan mitra, serta juara.business@jefgroup.id untuk seluruh brief, termasuk seller. Arahkan seller ke email JSC bila sudah disahkan. Belum ada pengiriman otomatis atau pencatatan prospek. Pengunjung menyalin ringkasan dan menempelkannya ke aplikasi email, lalu mengirim sendiri.
- Tim awal berisi dua pimpinan. Tambahkan 23 profil lain setelah persetujuan HC. Lengkapi kisah kreator, statistik terverifikasi, mitra, informasi resmi perusahaan, dan lowongan di app/data.ts. Bagian kosong disembunyikan atau menampilkan keterangan. Gunakan sumber statistik yang boleh dibaca publik.
- Foto pembuka Kreator.webp adalah ilustrasi AI, bukan testimoni atau profil kreator JEF. Ganti dengan foto resmi berorientasi vertikal. Untuk video, isi showreel.video dan showreel.captions dengan jalur lokal MP4 dan WebVTT yang sudah diizinkan, misalnya /Studio.mp4 dan /Studio.vtt.
- Inventarisasi URL lama dan siapkan pengalihan sebelum memindahkan domain utama. Uji kembali di Safari iOS dan Chrome Android, termasuk tombol email. Pengukuran KPI lapangan memerlukan situs yang sudah tayang.
- Semua berkas di public dan materi klien dapat dilihat publik. Jangan menyimpan data pelamar, kredensial, atau dokumen internal di sini.

## Batas fase

CMS, autentikasi, penyimpanan formulir, admin, CRM, analitik konversi, integrasi TikTok, portal mitra dan kreator serta terjemahan Inggris merupakan pekerjaan fase berikutnya. Tidak ada pengiriman formulir yang diklaim berhasil tanpa backend.

## Sumber aset

Logo Juara.png dan poster Event5.webp, Event6.webp serta Event10.webp berasal dari halaman publik perusahaan. Pastikan izin penggunaan sebelum publikasi ulang.
- https://www.juaraentertainmentfilm.com/assets/images/logo.png
- https://www.juaraentertainmentfilm.com/storage/events/MENUJU%20BINTANG%202.0-1724039876.jpg
- https://www.juaraentertainmentfilm.com/storage/events/BATTLE%20BEYOND%202024-1724039913.jpg
- https://www.juaraentertainmentfilm.com/storage/events/FUN%20GAMES%20JEF%20GROUP-1724917730.jpg
