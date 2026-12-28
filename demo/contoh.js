/* Data contoh untuk tiga pratinjau akun. Semua nama, komunitas, dan isi di bawah ini fiktif.
   Tidak ikut masuk ke aplikasi utama: hanya disisipkan oleh demo/bangun.js. */
(function(){
 const kini=Date.now(),jam=36e5,hari=24*jam,role=+'__ROLE__';
 const nama={'c-rani':'Rani (contoh)','c-bagas':'Bagas (contoh)','c-sinta':'Sinta (contoh)','c-yoga':'Yoga (contoh)'};
 const kom=(id,by,n,emo,col,cat,kota,prov,d,x)=>Object.assign({id,by,n,emo,col,cat,kota,prov,d,bid:[],basis:'Hybrid',since:'2023',size:'< 100 anggota',kuat:[],butuh:[],logo:'',poster:'',ch:['umum','diskusi','pengumuman'],pub:true,at:kini-20*hari},x);
 const v7spaces=[
  kom('c-taman-baca','c-rani','Taman Baca Contoh','📚','#0A7D79','Membaca bareng tiap akhir pekan','Bandung','Jawa Barat','Komunitas contoh. Anggota bertemu tiap pekan untuk membaca dan bertukar buku.',{kur:[{id:'c-kur1',u:'Sesi 1 · Dasar',t:'Menyiapkan pojok baca (contoh)',jenis:'bacaan',url:'',note:'Daftar perlengkapan dan pembagian tugas.',dur:'15 menit',poin:['Pilih tempat','Bagi jadwal jaga']}]}),
  kom('c-lari-sore','c-bagas','Lari Sore Contoh','🏃','#C2410C','Lari santai untuk pemula','Surabaya','Jawa Timur','Komunitas contoh. Lari 3 km tiap pekan.',{}),
  kom('c-kebun-kota','c-sinta','Kota Bersih Contoh','♻️','#15803D','Memilah sampah dari rumah','Yogyakarta','DI Yogyakarta','Komunitas contoh. Belajar memilah sampah di rumah.',{}),
  kom('c-kelas-desain','c-yoga','Kelas Desain Contoh','🎨','#6D28D9','Belajar desain dari nol','Online','','Komunitas contoh yang hanya terbuka untuk anggota.',{pub:false})];
 const local={
  posts:[{id:'c-p1',sp:'c-taman-baca',by:'c-rani',kom:'Taman Baca Contoh',text:'Contoh kabar: Pekan ini kita tukar buku, bawa satu buku favoritmu ya.',at:kini-3*jam,likes:['c-bagas','c-sinta'],replies:[]},
   {id:'c-p2',sp:'orbit',by:'c-sinta',kom:'Kota Bersih Contoh',text:'Contoh kabar: aksi pilah sampah pertama kami berhasil. Ada yang mau ikut?',at:kini-9*jam,likes:['c-rani'],replies:[]},
   {id:'c-p3',sp:'c-lari-sore',by:'c-bagas',kom:'Lari Sore Contoh',text:'Contoh kabar: titik kumpul pindah ke lapangan utama.',at:kini-30*jam,likes:[],replies:[]}],
  communities:[],
  kreator:[{id:'c-sinta',name:'Sinta Bercerita (contoh)',tag:'Cerita pendek soal hidup minim sampah',city:'Yogyakarta',bid:['hijau'],desc:'Profil contoh yang diisi sendiri oleh pemiliknya.',plat:'Instagram',reach:'5–10 rb pengikut',open:['Kolaborasi konten'],url:'',dari:'',at:kini-6*hari}],
  awal:[{id:'c-aw1',type:'komunitas',n:'Klub Foto Contoh',tag:'Hunting foto keliling kota',w:'Semarang',bid:['seni'],desc:'Data awal contoh yang disiapkan admin.',url:'',contoh:1,kh:'7d973e3f488732fd0bc857197b9b66c819d6e291f969db590dc323b31a97703c',at:kini-4*hari},
   {id:'c-aw2',type:'kreator',n:'Kreator Musik Contoh',tag:'Belajar gitar dari nol',w:'Medan',bid:['seni'],desc:'Data awal contoh yang disiapkan admin.',url:'',contoh:1,at:kini-4*hari}],
  undangan:role?[{id:'c-aw1',email:'klub.foto@contoh.example',kode:'COBA-COBA-COBA',at:kini-4*hari}]:[],
  klaim:role?[{id:'c-yoga',list:[{id:'c-aw1',n:'Klub Foto Contoh',type:'komunitas',pesan:'Contoh: saya ketuanya, bisa dicek di Instagram resmi klub.',at:kini-hari,st:''}]}]:[],
  recordings:[{id:'c-r1',session:'M1',title:'Rekaman contoh pertemuan 1',url:'https://zoom.us/',segments:[{t:'Pembukaan (contoh)',start:'00:00',end:'10:00',note:'Ringkasan contoh.'},{t:'Isi materi (contoh)',start:'10:00',end:'40:00',note:'Ringkasan contoh.'}],at:kini-5*hari,by:'c-rani'}],
  msgs:{umum:[{id:'c-m1',text:'Halo semua, ini pesan contoh.',kom:'Lari Sore Contoh',by:'c-bagas',at:kini-2*jam},{id:'c-m2',text:'Halo juga! Ini balasan contoh.',kom:'Taman Baca Contoh',by:'c-rani',at:kini-jam}]},
  rsvp:{e:{}},hadir:[{id:'c-rani',e:{PRE:'going',M1:'going'}},{id:'c-bagas',e:{PRE:'going'}},{id:'c-sinta',e:{PRE:'going'}}],follows:[],
  cevents:[{id:'c-e1',t:'Tukar Buku (contoh)',orgName:'Taman Baca Contoh',org:'sp:c-taman-baca',sp:'c-taman-baca',d:'',s:'09:00',mode:'Offline',place:'Taman kota',aud:'Umum',fee:'Gratis',desc:'Acara contoh dari komunitas.',tpl:'__TPL__',poster:'',by:role?'c-rani':'me',at:kini-2*hari},
   {id:'c-e2',t:'Lari Bareng 3 km (contoh)',orgName:'Lari Sore Contoh',org:'sp:c-lari-sore',sp:'c-lari-sore',d:'',s:'16:00',mode:'Offline',place:'Lapangan utama',aud:'Umum',fee:'Gratis',desc:'Acara contoh dari komunitas.',tpl:'__TPL__',poster:'',by:'c-bagas',at:kini-hari}],
  materi:[{id:'c-mt1',lv:'mikro',t:'Materi tambahan contoh',isi:'Contoh materi yang ditambahkan admin.',url:'',draf:false,at:kini-4*hari,by:'c-rani'}]};
 const nara=(id,name,bid,info,kota,topik,status)=>({id,name,bid,info,kota,topik,bio:'Profil contoh untuk memperlihatkan tampilan. Bukan orang sungguhan.',cp:'Tim manajemen (contoh)',mail:'manajemen@contoh.example',wa:'',contoh:1,status,at:kini});
 const spk=[nara('c-s1','Narasumber Contoh A','didik','Fasilitator belajar anak muda','Bandung',['Cara mengajar yang seru','Membuat kelas kecil'],'umum'),
  nara('c-s2','Narasumber Contoh B','ekraf','Praktisi usaha kecil','Surabaya',['Usaha pertama','Kelola keuangan'],role?'kandidat':'umum'),
  nara('c-s3','Narasumber Contoh C','mental','Pendamping kesehatan mental','Online',['Kelola stres','Teman curhat yang baik'],'umum'),
  nara('c-s4','Narasumber Contoh D','tek','Pengembang aplikasi','Yogyakarta',['Kenalan dengan AI','Website komunitas'],'umum'),
  nara('c-s5','Narasumber Contoh E','hijau','Pegiat lingkungan','Malang',['Kelola sampah','Aksi bersih'],'umum'),
  nara('c-s6','Narasumber Contoh F','seni','Desainer visual','Jakarta',['Desain poster','Konten media sosial'],'umum')];
 const isi={v7spaces,v7joined:['orbit','c-taman-baca'],local,spk,prog:{kom:role?'':'Taman Baca Contoh'}};
 // hanya di pratinjau pengelola utama: satu tanggal dan judul contoh supaya tombol reset ada hasilnya
 if(role===2)isi.meta={M1:{tgl:'2030-01-01',materi:'Judul contoh untuk dicoba reset'}};
 window.YCN_DEMO={role,nama,isi};
})();
