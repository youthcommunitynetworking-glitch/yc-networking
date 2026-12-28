# YC Networking

Aplikasi komunitas pemuda: belajar bertahap (Upgrading Community, Rekaman Kelas, Kelas Fondasi), acara, komunitas, obrolan, XP & peringkat, dan asesmen komunitas.

- `index.html` — seluruh aplikasi dalam satu berkas (vanilla JS, tanpa build step). Versi **v26.4** (pratinjau).
- `patch/v262.py` — skrip patch v26.1 → v26.2 (setiap penggantian dicek jumlah kemunculannya).
- `uji/` — uji Playwright. Jalankan: `npm i playwright && npx playwright install chromium`, lalu `node uji/monkey.js` (atau skrip lain). Set `APP=file:///path/ke/index.html` bila perlu.

## Menjalankan
Buka `index.html` di browser. Di luar Claude, aplikasi berjalan dalam **mode lokal**: data tersimpan di localStorage perangkat itu saja. Saat dibuka sebagai artifact Claude (dengan kapabilitas `db`, `user`, `assets`), data tersimpan di database artifact.

## Perubahan v26.4 (istilah mudah, tanpa dobel)
- Satu nama untuk satu hal: Jenjang/Klaster/Jalur → **Level**, Cek Kesehatan → **Asesmen**, Kelas Live → **Rekaman Kelas**, Circle/Jelajah → **Komunitas**, Ruang (chat) → **Obrolan**, Event → **Acara**, Rank → **Peringkat**, LP → **Koin**, Feed → **Kabar**, Glosarium → **Kamus istilah**.
- Bahasa umum: label dan sapaan bernuansa dakwah diganti. Isi materi Kelas Fondasi dan Kelas Kelompok Belajar tidak diubah.
- Satu halaman Komunitas (Cari komunitas, Kabar, Kreator) dan satu formulir "Daftarkan komunitas". Tautan lama `#circle` dan `#komunitas` diarahkan ke `#jelajah`.
- Halaman depan hanya menampilkan 3 Stage dan level Mikro, Menengah, Makro. Tiap level membuka kumpulan materinya; penjelasan ada di "Tentang level", halaman Coaching/Networking, dan Panduan. Judul materi ditandai sementara.
- Tiap modul punya satu nama di semua halaman; jadwal dan durasi mengikuti PDF.
- Id internal dan kunci localStorage tidak berubah, jadi data lama tetap terbaca.
- Uji baru: `uji/alur.js` (alur) dan `uji/tombol.js` (menekan semua tombol, bisa per halaman: `node uji/tombol.js beranda,acara`).

## Perubahan v26.3 (selaras PDF "Konsep Utuh & Launching 2027")
- Istilah: "Kelas Serambi" → **Kelas Kelompok Belajar** (lencana "Kelompok Belajar Tuntas"); "Modul Dasar" → **Upgrading Community**; sisa struktur "5 tahap" → 18 pertemuan; glosarium tanpa halaqah/liqa/muwashafat.
- Jadwal Stage 1: Mikro Senin, Menengah Selasa, Makro Rabu (Jan–Jun 2027), judul sesi sesuai PDF; open room 19.00, acara 19.30–21.30.
- Stage 2 Coaching & Stage 3 Networking: masing-masing 3 sesi, Selasa, Jul–Sep 2027.
- Event baru: Pre-launch 29 Des 2026; Showcase & Wisuda Des 2027 diganti **Launching "Komunitas Naik Kelas" 26 Jun 2027**.
- Halaman Jenjang berjudul "Jenjang komunitas" (tidak kembar dengan Upgrading Community); tombol kembali kelas kelompok belajar tidak lagi menampilkan kode SVG.

## Perubahan v26.2
- Keamanan: nama komunitas di menu samping & menu "Semua menu" kini di-escape (menutup celah XSS).
- Jenjang memakai klaster terkoreksi (finansial / tata kelola = 1 → maksimal Menengah) di semua halaman.
- Mode lokal: komunitas, event, post, chat, RSVP, dan follow tersimpan di perangkat (tidak hilang saat reload).
- Event tidak bisa bertanggal lampau; toast sesuai poster yang dipakai.
- Modal: fokus keyboard terkunci di dalam modal (Tab/Shift+Tab).
- Angka kuis memakai jumlah pertemuan sebenarnya (18); label gaya poster "orbit" → "Navy".
- Kirim pesan kosong memberi petunjuk; toast tampil lebih lama untuk teks panjang.
- Kenyamanan: target sentuh ≥ 44 px di layar sentuh, strip kanal Ruang tidak lagi tinggi kosong di HP.
