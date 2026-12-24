# YC Networking

Aplikasi komunitas pemuda: belajar bertahap (Upgrading Community, Kelas Live, Kelas Fondasi), event, circle, ruang ngobrol, XP & rank, dan cek kesehatan komunitas.

- `index.html` — seluruh aplikasi dalam satu berkas (vanilla JS, tanpa build step). Versi **v27**.
- `patch/v262.py` — skrip patch v26.1 → v26.2 (setiap penggantian dicek jumlah kemunculannya).
- `uji/` — uji Playwright. Jalankan: `npm i playwright && npx playwright install chromium`, lalu `node uji/monkey.js` (atau skrip lain). Set `APP=file:///path/ke/index.html` bila perlu.

## Menjalankan
Buka `index.html` di browser. Di luar Claude, aplikasi berjalan dalam **mode lokal**: data tersimpan di localStorage perangkat itu saja. Saat dibuka sebagai artifact Claude (dengan kapabilitas `db`, `user`, `assets`), data tersimpan di database artifact.

## Perubahan v27 (tampilan tenang)
- Arah: pola situs YN Academy dan Mosfeed (menu sedikit, satu ajakan utama per layar, jalur belajar bernomor, kaki halaman lengkap), dengan identitas YC Networking sendiri.
- Warna dan huruf mengikuti halaman Brand di Konsep Utuh 2027: Midnight Navy, Horizon Indigo/Blue, Sunrise Orange, Mist; Poppins untuk judul, Inter untuk isi. Logo YC digambar ulang sebagai vektor dari PDF (`<symbol id="yc">`).
- Navigasi: 5 menu (Beranda, Belajar, Event, Komunitas, Profil) dengan tab di dalamnya. Semua halaman juga terdaftar di kaki halaman. Rute, data, dan kunci `localStorage` tidak berubah.
- Oranye hanya untuk "langkah berikutnya" atau "posisimu sekarang". Garis tipis menggantikan sebagian besar kartu, teks menggantikan ikon dan emoji hiasan.
- Dihapus: peta orbit beranimasi dan kolom kanan. Isinya pindah ke Beranda, lonceng, dan Profil.
- Gaya v27 ada di blok `v27 · tampilan tenang` pada akhir `<style>`.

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
