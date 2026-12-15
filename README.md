# YC Networking

Aplikasi komunitas pemuda: belajar bertahap (Upgrading Community, Kelas Live, Kelas Fondasi), event, circle, ruang ngobrol, XP & rank, dan cek kesehatan komunitas.

- `index.html` — seluruh aplikasi dalam satu berkas (vanilla JS, tanpa build step). Versi **v26.2**.
- `patch/v262.py` — skrip patch v26.1 → v26.2 (setiap penggantian dicek jumlah kemunculannya).
- `uji/` — uji Playwright. Jalankan: `npm i playwright && npx playwright install chromium`, lalu `node uji/monkey.js` (atau skrip lain). Set `APP=file:///path/ke/index.html` bila perlu.

## Menjalankan
Buka `index.html` di browser. Di luar Claude, aplikasi berjalan dalam **mode lokal**: data tersimpan di localStorage perangkat itu saja. Saat dibuka sebagai artifact Claude (dengan kapabilitas `db`, `user`, `assets`), data tersimpan di database artifact.

## Perubahan v26.2
- Keamanan: nama komunitas di menu samping & menu "Semua menu" kini di-escape (menutup celah XSS).
- Jenjang memakai klaster terkoreksi (finansial / tata kelola = 1 → maksimal Menengah) di semua halaman.
- Mode lokal: komunitas, event, post, chat, RSVP, dan follow tersimpan di perangkat (tidak hilang saat reload).
- Event tidak bisa bertanggal lampau; toast sesuai poster yang dipakai.
- Modal: fokus keyboard terkunci di dalam modal (Tab/Shift+Tab).
- Angka kuis memakai jumlah pertemuan sebenarnya (18); label gaya poster "orbit" → "Navy".
- Kirim pesan kosong memberi petunjuk; toast tampil lebih lama untuk teks panjang.
- Kenyamanan: target sentuh ≥ 44 px di layar sentuh, strip kanal Ruang tidak lagi tinggi kosong di HP.
