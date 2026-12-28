# YC Networking

Aplikasi komunitas pemuda: belajar bertahap (Upgrading Community, Rekaman Kelas, Kelas Fondasi), acara, komunitas, obrolan, XP & peringkat, dan asesmen komunitas.

- `index.html` — seluruh aplikasi dalam satu berkas (vanilla JS, tanpa build step). Versi **v26.4** (pratinjau).
- `patch/v262.py` — skrip patch v26.1 → v26.2 (setiap penggantian dicek jumlah kemunculannya).
- `uji/` — uji Playwright. Jalankan: `npm i playwright && npx playwright install chromium`, lalu `node uji/monkey.js` (atau skrip lain). Set `APP=file:///path/ke/index.html` bila perlu.

## Menjalankan
Buka `index.html` di browser. Di luar Claude, aplikasi berjalan dalam **mode lokal**: data tersimpan di localStorage perangkat itu saja. Saat dibuka sebagai artifact Claude (dengan kapabilitas `db`, `user`, `assets`), data tersimpan di database artifact.

## Istilah orbit dan planet
Nama agenda Stage 1 adalah **Orbit** (dulu Upgrading Community). Level komunitas tampil sebagai **Orbit Awal** (dulu Mikro), **Orbit Tumbuh** (dulu Menengah), dan **Orbit Inti** (dulu Makro). Id internal tetap `mikro`/`menengah`/`makro`; hasil asesmen lama dibaca lewat `lvNm()`. Gambarnya planet SVG (`PLANET`, `orbitLv()`).
Semua acara tanpa tanggal tampil "Coming soon". Pembuat acara (atau admin) mengisinya lewat "Isi tanggal dan poster"; acara program lewat Kelola, yang kini juga menerima poster.

## Tiga pratinjau per akun
`node demo/bangun.js <folder>` membuat `admin/`, `utama/`, dan `pengguna/index.html` dari `index.html` yang sama. Perannya dikunci, isinya data contoh fiktif (`demo/contoh.js`), dan tersimpan di perangkat itu saja, jadi hapus dan reset aman dicoba. `index.html` sendiri tidak memuat data contoh ini. Uji: `node uji/akun.js`.

## Kelola komunitas (v26.4)
Kelola > Komunitas berisi semua komunitas. Admin dan pengelola utama bisa mengubah profil, materi, dan survei komunitas mana pun; perubahan disimpan di dokumen `spaces/{pemilik}`. Tombol hapus hanya untuk pemilik komunitas dan pengelola utama. Catatan: aturan db memberi admin izin tulis ke dokumen `spaces` (`aturan-db.json`), jadi larangan hapus komunitas untuk admin dijaga oleh tampilan, bukan oleh server.

## Satu login, banyak peran
Satu akun bisa berganti peran lewat "Masuk sebagai" (logo atau foto kanan atas): anggota, kreator, atau komunitas yang dikelolanya. Peran aktif ada di `S.prog.sbg`; nama peran di kabar dan obrolan hanya dipakai kalau profilnya memang milik penulisnya (`namaPeran()`).
- Daftar sendiri: komunitas di `spaces/{uid}`, profil kreator di `kreator/{uid}` (satu per akun).
- Data awal: admin mengisi `awal/{id}` di Kelola > Komunitas (satu per satu atau banyak sekaligus). Komunitas anchor di `CIRCLES` ikut jadi data awal. Pemiliknya menekan "Ini komunitasku", permintaannya masuk `klaim/{uid}`, lalu admin menyetujui dan profilnya pindah ke akun pemilik.
- Undangan: tombol Undang di data awal membuat kode sekali pakai dan teks siap kirim. Email dan kode asli ada di `undangan/{id}` (hanya admin), `awal/{id}.kh` hanya menyimpan sidiknya. Aplikasi tidak bisa mengirim email sendiri.
- Formulir pendaftaran mengecek data awal supaya tidak ada profil dobel. Profil berlabel Contoh hanya tampil di pratinjau dan berkas lokal, tidak di aplikasi bersama.
- Aturan database baru: `awal`, `klaim`, `kreator`, `undangan` (lihat `aturan-db.json`).

## Kelas Fondasi di Asesmen
Nilai pribadi (0-100) = kebiasaan 10 karakter (maks. 70) + Kelas Fondasi (maks. 30), bobotnya di `BOBOT_PRI` dan masih usulan. Skor Kelas Fondasi = jumlah nilai kuis terbaik materi yang tuntas (sampai 1 poin per materi, dari 100). Level komunitas tetap hanya dari 10 indikator komunitas.

## Isi Kelas Fondasi bisa diubah penyelenggara
Isi awalnya (keislaman) tetap ada di kode: `AKAR_RAW` dan `AKAR_X`. Admin dan pengelola utama mengubah judul, tiga poin, refleksi, praktik, rujukan, dan kuis lewat Kelola > Acara > Kelas Fondasi, atau tombol "Ubah materi ini" di halaman materi. Perubahan tersimpan di `eventsMeta/F{nomor}` (`fondasi`); kuis otomatis mengikuti tiga poin kecuali ditulis sendiri. Kembali ke isi awal hanya untuk pengelola utama.

## Perubahan v26.4 (istilah mudah, tanpa dobel)
- Satu nama untuk satu hal: Jenjang/Klaster/Jalur → **Level**, Cek Kesehatan → **Asesmen**, Kelas Live → **Rekaman Kelas**, Circle/Jelajah → **Komunitas**, Ruang (chat) → **Obrolan**, Event → **Acara**, Rank → **Peringkat**, LP → **Koin**, Feed → **Kabar**, Glosarium → **Kamus istilah**.
- Bahasa umum: label dan sapaan bernuansa dakwah diganti. Isi materi Kelas Fondasi dan Kelas Kelompok Belajar tidak diubah.
- Satu halaman Komunitas (Cari komunitas, Kabar, Kreator) dan satu formulir "Tambah komunitas". Tautan lama `#circle` dan `#komunitas` diarahkan ke `#jelajah`.
- Halaman depan hanya menampilkan 3 Stage dan level Mikro, Menengah, Makro. Tiap level membuka kumpulan materinya; penjelasan ada di "Tentang level", halaman Coaching/Networking, dan Panduan. Judul materi ditandai sementara.
- Tiap modul punya satu nama di semua halaman; jadwal dan durasi mengikuti PDF.
- **Tanggal acara YC Networking tidak ditulis di kode.** Selama kosong, semua halaman menampilkan "Coming soon". Pengelola mengisinya di menu **Kelola**, termasuk jam, tempat, tautan Zoom, judul acara, dan judul materi. Tersimpan di `eventsMeta/{kode}` (`tgl, mulai, selesai, tempat, judul, materi, zoom`).
- Kartu Stage 2 dan 3 punya tulisan "Coming soon" dan deskripsi yang bisa diubah atau dihilangkan (`eventsMeta/STAGE2`, `STAGE3`). Materi bisa ditambah dan judulnya diubah dari halaman materi tiap level (`materi/{id}`).
- Logo YC Networking (kiri atas) dan Menu (kanan bawah) punya tombol "Tambah komunitas" yang membuka formulir yang sama.
- Yang ringkas di depan, detail dibuka saat ditekan: Beranda (Orbit, komunitas, kreator), Acara, Komunitas, Asesmen, Profil, dan Kelas Fondasi.
- Ruang komunitas punya beranda, Belajar, Acara, Kabar, dan Menu sendiri dengan susunan yang sama seperti YC Networking.
- **Undang narasumber** (dulu Pembicara): direktori per bidang di `speakers` dan `speakersPublic`, dengan kontak person atau email manajemen. Kontak hanya boleh diisi setelah pemiliknya setuju.
- Tiga jenis akun: **Pengelola utama** (pemilik artifact; bisa hapus dan reset), **Admin** (Editor; isi tanggal, judul, rekaman, narasumber), **Pengguna**. Aturan database ada di `aturan-db.json` dan harus ikut dideklarasikan saat dipasang.
- Penjelasan halaman ada di tombol **Info**; Kamus istilah menampilkan istilahnya saja, arti dibuka dengan ketukan.
- Uji baru: `uji/kelola.js`.
- Id internal dan kunci localStorage tidak berubah, jadi data lama tetap terbaca.
- Uji baru: `uji/alur.js` (alur) dan `uji/tombol.js` (menekan semua tombol, bisa per halaman: `node uji/tombol.js beranda,acara`).

## Perubahan v26.3 (selaras PDF "Konsep Utuh & Launching 2027")
- Istilah: "Kelas Serambi" → **Kelas Kelompok Belajar** (lencana "Kelompok Belajar Tuntas"); "Modul Dasar" → **Upgrading Community**; sisa struktur "5 tahap" → 18 pertemuan; glosarium tanpa halaqah/liqa/muwashafat.
- Jadwal Stage 1: Mikro Senin, Menengah Selasa, Makro Rabu (tanggal: lihat menu Kelola), judul sesi sesuai PDF; open room 19.00, acara 19.30–21.30.
- Stage 2 Coaching & Stage 3 Networking: masing-masing 3 sesi, tiap Selasa.
- Event baru: Pre-launch; Showcase & Wisuda diganti **Launching "Komunitas Naik Kelas"**.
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
