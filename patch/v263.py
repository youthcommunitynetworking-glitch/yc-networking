import sys,re
src,dst=sys.argv[1],sys.argv[2]
s=open(src,encoding='utf-8').read()
log=[]
def R(old,new,n=1,label=''):
    global s
    c=s.count(old)
    if c!=n: sys.exit(f'GAGAL [{label}]: ditemukan {c}x, harap {n}x')
    s=s.replace(old,new); print(f'ok {label} ({c}x)')

# --- Kelas Serambi -> Kelas Kelompok Belajar (nama tampilan saja; id/rute 'serambi' & data tetap) ---
R("const SRB_NAME='Serambi'","const SRB_NAME='Kelompok Belajar'",1,'srb nama')
R("['b-srb','Serambi Terang','Tuntas 24 sesi kelas Serambi bersama komunitas','🕌']","['b-srb','Kelompok Belajar Tuntas','Tuntas 24 sesi Kelas Kelompok Belajar bersama komunitas','🕌']",1,'srb lencana')
R("if(bk&&/Kembali/.test(bk.textContent)&&!/Serambi/.test(bk.textContent)){bk.textContent=ico('back')+' Kembali ke kelas Serambi';",
  "if(bk&&/Kembali/.test(bk.textContent)&&!/Kelompok Belajar/.test(bk.textContent)){bk.innerHTML=ico('back')+' Kembali ke Kelas Kelompok Belajar';",1,'srb tombol kembali (+bug svg tampil sbg teks)')
R("eb.textContent=SRB_EMO+' Serambi · Sesi '","eb.textContent=SRB_EMO+' Kelompok Belajar · Sesi '",1,'srb eyebrow')
R("Di materi Serambi disebut juga ukhuwah.","Di Kelas Kelompok Belajar disebut juga ukhuwah.",1,'glos ukhuwah')
R("Banyak komunitas menyebutnya halaqah, kajian, atau liqa. Kelas Serambi dirancang untuk dibahas di forum seperti ini.',['kelompok belajar','halaqah']]",
  "Banyak komunitas menyebutnya kajian rutin. Kelas Kelompok Belajar dirancang untuk dibahas di forum seperti ini.',['kelompok belajar','Kelompok Belajar']]",1,'glos kelompok belajar')
R("dirujuk dari Risalah Ta’lim (Hasan al-Banna). Dalam naskah aslinya disebut muwashafat. Yang dinilai",
  "dirujuk dari Risalah Ta’lim (Hasan al-Banna). Yang dinilai",1,'glos 10 karakter')
R("['10 Karakter','muwashafat','Muwashafat']]","['10 Karakter','10 karakter']]",1,'glos alias')
# sisa string tampilan "Serambi"
for old,new in [("Kelas Serambi","Kelas Kelompok Belajar"),("kelas Serambi","Kelas Kelompok Belajar"),("Sesi Serambi terbaru","Sesi kelompok belajar terbaru"),("Semua sesi Serambi","Semua sesi Kelompok Belajar"),("Serambi dirancang untuk didiskusikan","Kelompok Belajar dirancang untuk didiskusikan"),("Serambi melengkapi","Kelas Kelompok Belajar melengkapi")]:
    c=s.count(old)
    if c: s=s.replace(old,new); print(f'ok srb "{old}" ({c}x)')
s=s.replace("['serambi','Kelas Kelompok Belajar','book']","['serambi','Kelas Kelompok Belajar','book']")

# --- Modul Dasar -> Upgrading Community ---
for old,new in [("Kuis Modul Dasar","Kuis Upgrading Community"),("kuis tiap tahap Modul Dasar","kuis tiap pertemuan Upgrading Community"),("Tonton video di Modul Dasar","Tonton video di Upgrading Community"),("terhubung ke Modul Dasar","terhubung ke Upgrading Community"),("Pelajari lebih dalam di Modul Dasar","Pelajari lebih dalam di Upgrading Community"),("Video & kuis di Modul Dasar","Video & kuis di Upgrading Community")]:
    R(old,new,1,'MD '+old)

# --- sisa struktur "5 tahap" -> 18 pertemuan ---
R("${epCount()?'Lanjut belajar':'Mulai Tahap 1'}","${epCount()?'Lanjut belajar':'Mulai Pertemuan 1'}",1,'tahap tombol')
R("${epCount()?'Lanjut belajar':'Mulai Tahap 1, gratis'}","${epCount()?'Lanjut belajar':'Mulai belajar, gratis'}",1,'tahap hero')
R("Selesai 5 tahap","Selesai 18 pertemuan",1,'tahap selesai')
R("Materi lengkapnya ada di Upgrading Community, Tahap 5.","Materi lengkapnya ada di Upgrading Community, Modul #10.",1,'tahap kolab')
R("02 · Peta tahap</span>","02 · Peta belajar</span>",1,'peta')
R("'3 pilar konten (dari Tahap 1)'","'3 pilar konten (dari Modul #1)'",1,'tahap1a')
R("Pakai 3 pilar pesan dari Tahap 1.","Pakai 3 pilar pesan dari Modul #1.",1,'tahap1b')

R("'Serambi · Sesi '+T.n","'Kelompok Belajar · Sesi '+T.n",1,'srb judul sesi')
# --- halaman Jenjang tidak kembar dengan Upgrading Community ---
R('<span class="eyebrow">Upgrading Community · Jenjang</span><h1>Upgrading Community</h1>','<span class="eyebrow">Upgrading Community · Jenjang</span><h1>Jenjang komunitas</h1>',1,'jenjang h1')
R("head('layers','o','Upgrading Community · Jenjang','Upgrading Community',","head('layers','o','Upgrading Community · Jenjang','Jenjang komunitas',",1,'jenjang h1 lama')

# ================= Selaras PDF "Konsep Utuh & Launching 2027" (14 Des 2026) =================
# Stage 1: tiap jalur punya hari sendiri (Senin Mikro, Selasa Menengah, Rabu Makro)
R("const S1_TGL=['2027-01-04','2027-02-01','2027-03-01','2027-04-05','2027-05-03','2027-06-07'];",
  "const S1_TGL=['2027-01-04','2027-02-01','2027-03-29','2027-04-12','2027-05-03','2027-06-07'];\n// tanggal per jalur (PDF Konsep Utuh, Des 2026): Senin Mikro · Selasa Menengah · Rabu Makro\nconst S1_TGLJ={mikro:S1_TGL,menengah:['2027-01-05','2027-02-02','2027-03-30','2027-04-13','2027-05-04','2027-06-08'],makro:['2027-01-06','2027-02-03','2027-03-31','2027-04-14','2027-05-05','2027-06-09']};\nconst S1_JUDUL=['Bikin Anggota Bangga Jadi Bagian','Logo yang Bercerita','Dari Penonton Jadi Penggerak','Program yang Ditunggu','Konten yang Bikin Orang Mau Gabung','Rekrut Orang yang Tepat','Komunitas yang Jalan Tanpa Nunggu Ketua','Kader Tumbuh, Pengurus Nggak Tumbang','Bikin Anggota Betah >3 Bulan','Satu Program, Dampaknya Terasa','Stop Patungan: Dana Berlapis','Dampakmu Sudah Tercatat?','Amanah yang Tertulis','Siapa Penerusmu?','Komunitas yang Menghidupi Dirinya','Dari Satu Kota ke Banyak Kota','Kolaborasi, Bukan Logo Bareng','Dampak Terjaga, Pengurus Beregenerasi'];",1,'PDF s1 tanggal')
R("// c = M1..M18 = nomor modul; pertemuan ke-n tiap jalur jatuh pada tanggal yang sama (ruang terpisah)\nconst MODULES=S1_DATA.map((a,i)=>({c:'M'+(i+1),d:S1_TGL[i%6],t:a[0],k:a[1],j:JALUR[Math.floor(i/6)].n,pk:(i%6)+1}));",
  "// c = M1..M18 = nomor modul; tiap jalur punya hari sendiri (Senin/Selasa/Rabu), judul sesi dari PDF Konsep Utuh\nconst MODULES=S1_DATA.map((a,i)=>({c:'M'+(i+1),d:S1_TGLJ[JALUR[Math.floor(i/6)].id][i%6],t:a[0],k:a[1],j:JALUR[Math.floor(i/6)].n,pk:(i%6)+1,jd:S1_JUDUL[i]}));",1,'PDF modules')
R("t:'Pertemuan '+m.pk+' · '+m.j+' · '+m.t,st:'s1',place:'Zoom',who:'Jalur '+m.j+' · pertemuan '+m.pk+' dari 6 · ruang Zoom terpisah tiap jalur'}",
  "t:'Pertemuan '+m.pk+' · '+m.j+' · '+m.jd,st:'s1',place:'Zoom',who:'Jalur '+m.j+' · pertemuan '+m.pk+' dari 6 · modul: '+m.t+' · open room 19.00 WIB'}",1,'PDF event s1')
# Stage 2 & 3: 3 sesi masing-masing, Selasa, Jul–Sep 2027
R(" ['C1','2027-07-08','Dari Diagnosis ke Rencana Aksi','Rencana Aksi 90 Hari'],['C2','2027-07-22','Tata Kelola yang Jalan Tanpa Founder','Struktur + 3 SOP inti'],\n ['C3','2027-08-05','Program yang Bisa Dibuktikan Dampaknya','TOC + rencana pengukuran'],['C4','2027-08-19','Klinik Proposal & Pendanaan','Proposal final + daftar target'],\n ['C5','2027-09-02','Pendapatan Mandiri','Hasil uji pasar kecil'],['C6','2027-09-16','Tim, Relawan & Regenerasi','Role cards + succession plan'],\n ['C7','2027-10-14','Campaign yang Menghasilkan','Campaign brief + target'],['C8','2027-11-11','Kolaborasi Antarkomunitas','Collab proposal 1 halaman'],\n ['C9','2027-12-09','Review 9 Bulan & Roadmap Tahun 2','Rapor akhir + roadmap']]",
  " ['C1','2027-07-06','Dari Stage 1 ke Rencana Aksi 90 Hari','Rencana Aksi 90 Hari (usulan)'],['C2','2027-08-03','Cek Progres Rencana Aksi','Progres + hambatan (usulan)'],\n ['C3','2027-09-07','Review 90 Hari & Langkah Lanjut','Rapor rencana aksi (usulan)']]",1,'PDF clinic')
R("const INTI=[['I1','2027-07-23','Peta kekuatan & pembentukan Collab Squad'],['I2','2027-08-27','Rencana kolaborasi & kebutuhan jejaring'],['I3','2027-09-24','Network Session: mitra sesuai kebutuhan'],['I4','2027-10-22','Review progres & pemecahan hambatan'],['I5','2027-11-26','Gladi showcase & rencana scale 2028']]",
  "const INTI=[['I1','2027-07-20','Peta kekuatan & pembentukan proyek kolaborasi'],['I2','2027-08-24','Rencana kolaborasi & kebutuhan jejaring'],['I3','2027-09-21','Network Session: mitra sesuai kebutuhan']]",1,'PDF inti')
R("{c:'FIN',d:'2027-12-25',d2:'2027-12-26',s:'',e:'',t:'Showcase & Wisuda · penutup tahun',st:'boot',place:'Offline · kota menyusul (kandidat: Yogyakarta · Bandung · Jakarta)',who:'2 hari 1 malam untuk semua komunitas yang menyelesaikan program. Peserta dan undangan diumumkan panitia'},",
  "{c:'PRE',d:'2026-12-29',s:'19:30',e:'21:30',t:'Pre-launch · Udah Berjuang, Kok Belum Naik Level?',st:'pre',place:'Zoom',who:'Bedah komunitas + asesmen level. Open room 19.00 WIB. Pemateri kandidat'},\n {c:'FIN',d:'2027-06-26',s:'19:30',e:'21:30',t:'Launching · Komunitas Naik Kelas',st:'boot',place:'Hibrida · kota tuan rumah (usulan Bandung; opsi Jakarta, Yogyakarta) + Zoom + YouTube Live',who:'Rapor naik level, YCN Awards 2027, pembukaan Stage 2 & 3. Open room 19.00 WIB. Tiket gratis untuk komunitas Stage 1'},",1,'PDF launching')
R("boot:'Penutup'}","boot:'Launching'}",1,'PDF label launching')
R("{id:'clinic',t:'Coaching',sub:'Stage 2 · 9 sesi · Jul–Des 2027',","{id:'clinic',t:'Coaching',sub:'Stage 2 · 3 sesi · Jul–Sep 2027',",1,'PDF course s2')
R("{id:'inti',t:'Networking',sub:'Stage 3 · 5 sesi · Jul–Nov 2027',","{id:'inti',t:'Networking',sub:'Stage 3 · 3 sesi · Jul–Sep 2027',",1,'PDF course s3')
R("{k:'s1',n:'Stage 1',t:'Upgrading Community',d:'18 pertemuan · Jan–Jun 2027',x:'Tiga jalur: Mikro, Menengah, Makro. Tiap jalur 6 pertemuan, sebulan sekali, 120 menit lewat Zoom.',",
  "{k:'s1',n:'Stage 1',t:'Upgrading Community',d:'18 pertemuan · Jan–Jun 2027',x:'Tiga level: Mikro (Senin), Menengah (Selasa), Makro (Rabu). Tiap level 6 pertemuan, sebulan sekali lewat Zoom, 19.30–21.30 WIB.',",1,'PDF tahap s1')
R("{k:'s2',n:'Stage 2',t:'Coaching',d:'9 sesi · Jul–Des 2027',x:'Klinik bareng mentor untuk komunitas terpilih: bedah kasus nyata dan rencana 30 hari.',",
  "{k:'s2',n:'Stage 2',t:'Coaching',d:'3 sesi · Jul–Sep 2027',x:'Coaching kelompok kecil per level untuk komunitas yang rutin hadir dan loyal: menggarap rencana aksi 90 hari.',",1,'PDF tahap s2')
R("{k:'s3',n:'Stage 3',t:'Networking',d:'5 sesi · Jul–Nov 2027',x:'Kenalan dengan mitra, bentuk kolaborasi antarkomunitas, lalu tampil di showcase akhir tahun.',",
  "{k:'s3',n:'Stage 3',t:'Networking',d:'3 sesi · Jul–Sep 2027',x:'Mempertemukan komunitas lintas kota dan minat, membentuk proyek kolaborasi, dan membuka akses ke mitra.',",1,'PDF tahap s3')
R("Upgrading Community dimulai Senin, 4 Januari 2027 pukul 19.30 WIB lewat Zoom. Ada 18 pertemuan: Mikro 6, Menengah 6, Makro 6. Pertemuan jalur berlangsung sebulan sekali, 120 menit. Mulai dari Cek Kesehatan biar tahu jenjangmu. Jadwal adalah usulan sampai disepakati panitia.",
  "Pre-launch “Udah Berjuang, Kok Belum Naik Level?” Selasa, 29 Desember 2026 lewat Zoom. Upgrading Community mulai 4 Januari 2027: 18 pertemuan, Mikro tiap Senin, Menengah Selasa, Makro Rabu, sebulan sekali, 19.30–21.30 WIB (open room 19.00). Mulai dari Cek Kesehatan biar tahu levelmu. Jadwal adalah usulan sampai disepakati panitia.",1,'PDF pin s1')
R("Juli–Desember 2027 ada Stage 2 Coaching (9 sesi) dan Stage 3 Networking (5 sesi) untuk komunitas terpilih. Ditutup dengan showcase dan wisuda 25–26 Desember 2027. Kota menyusul.",
  "Launching “Komunitas Naik Kelas” Sabtu, 26 Juni 2027 (hibrida). Setelah itu Juli–September 2027 ada Stage 2 Coaching dan Stage 3 Networking, masing-masing 3 sesi tiap Selasa. Syarat masuk masih usulan, diputuskan 31 Maret 2027.",1,'PDF pin s2')
R("['pra','Persiapan','Program & tahapan','Rangkaian sebelum program dimulai: Listening Session 5 anchor (25 Oktober 2026) dan Youth Community Networking (22 November 2026).',['Pra-program']]",
  "['pra','Persiapan','Program & tahapan','Rangkaian sebelum program dimulai: Listening Session 5 anchor (25 Oktober 2026), FGD Youth Community Networking (22 November 2026), dan pre-launch “Udah Berjuang, Kok Belum Naik Level?” (29 Desember 2026).',['Pra-program','pre-launch','Pre-launch']]",1,'PDF glos pra')
R("Tahap pertama untuk semua komunitas: 18 pertemuan dalam tiga jalur, yaitu Mikro, Menengah, dan Makro (masing-masing 6 pertemuan), sebulan sekali Januari–Juni 2027. Jalurmu ditentukan hasil Cek Kesehatan. Tiap pertemuan 120 menit lewat Zoom, dengan modul, lembar kerja, dan kuis.",
  "Tahap pertama untuk semua komunitas: 18 pertemuan dalam tiga level, yaitu Mikro (Senin), Menengah (Selasa), dan Makro (Rabu), masing-masing 6 pertemuan, sebulan sekali Januari–Juni 2027. Levelmu ditentukan hasil asesmen (Cek Kesehatan). Tiap pertemuan lewat Zoom, open room 19.00, acara 19.30–21.30 WIB, dengan modul, lembar kerja, kuis, dan Misi 14 hari.",1,'PDF glos s1')
R("Tahap untuk komunitas terpilih: 9 sesi coaching, Juli–Desember 2027. Syarat usulan: menyelesaikan Stage 1, wawancara 30 menit (ketua + 1 pengurus), dan surat komitmen.",
  "Coaching kelompok kecil per level untuk komunitas yang rutin hadir dan loyal selama Stage 1: 3 sesi, Selasa minggu pertama (6 Jul, 3 Agu, 7 Sep 2027), menggarap rencana aksi 90 hari. Syarat dan harga diputuskan 31 Maret 2027 (usulan: hadir ≥ 4 dari 6 pertemuan).",1,'PDF glos s2')
R("Tahap kolaborasi untuk komunitas terpilih, Juli–November 2027: 5 sesi untuk mengenal mitra dan membentuk kolaborasi antarkomunitas, ditutup showcase. Syarat usulan: sudah melewati Stage 1 dan lolos seleksi singkat (presentasi 10 menit).",
  "Networking antarkomunitas untuk komunitas yang mau berkolaborasi dan berkontribusi (tetap ikut Stage 2): 3 sesi, Selasa minggu ketiga (20 Jul, 24 Agu, 21 Sep 2027). Mempertemukan komunitas lintas kota dan minat, membentuk proyek kolaborasi, membuka akses ke mitra. Syarat diputuskan 31 Maret 2027.",1,'PDF glos s3')
R("['boot','Showcase & Wisuda','Program & tahapan','Pertemuan tatap muka 2 hari 1 malam pada 25–26 Desember 2027 sebagai penutup tahun. Kota menyusul; kandidatnya Yogyakarta, Bandung, atau Jakarta.',['Showcase & Wisuda']]",
  "['boot','Launching Komunitas Naik Kelas','Program & tahapan','Sabtu malam, 26 Juni 2027, 19.30–21.30 WIB (open room 19.00), hibrida: panggung di kota tuan rumah (usulan Bandung; opsi Jakarta, Yogyakarta, diputuskan 31 Januari 2027) + Zoom + YouTube Live. Isinya rapor naik level, YCN Awards 2027, dan pembukaan Stage 2 & 3.',['Launching','launching','Komunitas Naik Kelas']]",1,'PDF glos launching')
R("Sesi belajar daring lewat Zoom, 120 menit, di ruang terpisah tiap jalur: check-in 10 menit, materi inti 25, bedah kasus 20, workshop 40, gallery dan umpan balik 15, lalu komitmen 14 hari.",
  "Sesi belajar daring lewat Zoom, maksimal 2,5 jam: open room 19.00, check-in & ice breaker 10 menit, materi inti 30, bedah kasus 20, workshop breakout 35, gallery & umpan balik 15, lalu komitmen, kuis, dan doa 10. Pulang membawa Misi 14 hari.",1,'PDF glos pertemuan')
R("'Sesi praktik Stage 2 selama 120 menit, Kamis malam, untuk membedah 3–4 kasus komunitas bersama mentor. Peserta pulang membawa tugas 30 hari; rangkuman dan rekaman terbit H+3.',['Coaching Clinic','coaching clinic']]",
  "'Sesi Stage 2, Selasa malam minggu pertama: coaching kelompok kecil per level untuk menggarap rencana aksi 90 hari bersama coach. Rangkuman dan rekaman terbit H+3.',['coaching']]",1,'PDF glos coaching')
R("Lulus Stage 1 (usulan): selesaikan ≥ 5 dari 6 pertemuan di jalurmu dan unggah toolkit tiap pertemuan.","Tiket Stage 2 (usulan): hadir ≥ 4 dari 6 pertemuan di levelmu dan setor Misi 14 hari.",1,'PDF syarat')

R("orbit:['M11','C4']","orbit:['M11']",1,'ref C4')
R("orbit:['M2','M6','C5']","orbit:['M2','M6']",1,'ref C5')
R("orbit:['M8','C6']","orbit:['M8']",1,'ref C6')
R("lalu tampil di showcase akhir tahun.',['Collab Squad'","lalu melapor hasilnya di akhir Stage 3 (September 2027).',['Collab Squad'",1,'glos squad')
R("- Showcase: Hasil dipresentasikan di showcase akhir tahun.","- Laporan: Hasil dipresentasikan di akhir Stage 3.",1,'notes showcase')
c=s.count("persiapan showcase akhir tahun"); s=s.replace("persiapan showcase akhir tahun","persiapan laporan akhir Stage 3"); print('ok notes persiapan',c)

open(dst,'w',encoding='utf-8').write(s); print('tulis',dst)
