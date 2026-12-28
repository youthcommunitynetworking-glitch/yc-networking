/* Data contoh untuk tiga pratinjau akun. Semua nama, komunitas, dan isi di bawah ini fiktif.
   Tidak ikut masuk ke aplikasi utama: hanya disisipkan oleh demo/bangun.js. */
(function(){
 const kini=Date.now(),jam=36e5,hari=24*jam,role=+'__ROLE__';
 const tgl=n=>{const d=new Date(kini+n*hari);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
 const nama={'c-rani':'Rani (contoh)','c-bagas':'Bagas (contoh)','c-sinta':'Sinta (contoh)','c-yoga':'Yoga (contoh)'};
 const kom=(id,by,n,emo,col,cat,kota,prov,d,x)=>Object.assign({id,by,n,emo,col,cat,kota,prov,d,bid:[],basis:'Hybrid',since:'2023',size:'< 100 anggota',kuat:[],butuh:[],logo:'',poster:'',ch:['umum','diskusi','pengumuman'],pub:true,at:kini-20*hari},x);
 const v7spaces=[
  kom('c-taman-baca','c-rani','Taman Baca Contoh','📚','#0A7D79','Membaca bareng tiap akhir pekan','Bandung','Jawa Barat','Komunitas contoh. Anggota bertemu tiap Sabtu untuk membaca dan bertukar buku.',{kur:[{id:'c-kur1',u:'Sesi 1 · Dasar',t:'Menyiapkan pojok baca (contoh)',jenis:'bacaan',url:'',note:'Daftar perlengkapan dan pembagian tugas.',dur:'15 menit',poin:['Pilih tempat','Bagi jadwal jaga']}]}),
  kom('c-lari-sore','c-bagas','Lari Sore Contoh','🏃','#C2410C','Lari santai untuk pemula','Surabaya','Jawa Timur','Komunitas contoh. Lari 3 km tiap Rabu sore.',{}),
  kom('c-kebun-kota','c-sinta','Kebun Kota Contoh','🌿','#15803D','Berkebun di lahan sempit','Yogyakarta','DI Yogyakarta','Komunitas contoh. Belajar menanam sayur di rumah.',{}),
  kom('c-kelas-desain','c-yoga','Kelas Desain Contoh','🎨','#6D28D9','Belajar desain dari nol','Online','','Komunitas contoh yang hanya terbuka untuk anggota.',{pub:false})];
 const local={
  posts:[{id:'c-p1',sp:'c-taman-baca',by:'c-rani',kom:'Taman Baca Contoh',text:'Contoh kabar: Sabtu ini kita tukar buku, bawa satu buku favoritmu ya.',at:kini-3*jam,likes:['c-bagas','c-sinta'],replies:[]},
   {id:'c-p2',sp:'orbit',by:'c-sinta',kom:'Kebun Kota Contoh',text:'Contoh kabar: panen kangkung pertama kami berhasil. Ada yang mau bibitnya?',at:kini-9*jam,likes:['c-rani'],replies:[]},
   {id:'c-p3',sp:'c-lari-sore',by:'c-bagas',kom:'Lari Sore Contoh',text:'Contoh kabar: titik kumpul Rabu pindah ke lapangan utama.',at:kini-30*jam,likes:[],replies:[]}],
  communities:[],
  recordings:[{id:'c-r1',session:'M1',title:'Rekaman contoh pertemuan 1',url:'https://zoom.us/',segments:[{t:'Pembukaan (contoh)',start:'00:00',end:'10:00',note:'Ringkasan contoh.'},{t:'Isi materi (contoh)',start:'10:00',end:'40:00',note:'Ringkasan contoh.'}],at:kini-5*hari,by:'c-rani'}],
  msgs:{umum:[{id:'c-m1',text:'Halo semua, ini pesan contoh.',kom:'Lari Sore Contoh',by:'c-bagas',at:kini-2*jam},{id:'c-m2',text:'Halo juga! Ini balasan contoh.',kom:'Taman Baca Contoh',by:'c-rani',at:kini-jam}]},
  rsvp:{e:{}},hadir:[{id:'c-rani',e:{PRE:'going',M1:'going'}},{id:'c-bagas',e:{PRE:'going'}},{id:'c-sinta',e:{PRE:'going'}}],follows:[],
  cevents:[{id:'c-e1',t:'Tukar Buku (contoh)',orgName:'Taman Baca Contoh',org:'sp:c-taman-baca',sp:'c-taman-baca',d:tgl(9),s:'09:00',mode:'Offline',place:'Taman kota',aud:'Umum',fee:'Gratis',desc:'Acara contoh dari komunitas.',tpl:'__TPL__',poster:'',by:'c-rani',at:kini-2*hari},
   {id:'c-e2',t:'Lari Bareng 3 km (contoh)',orgName:'Lari Sore Contoh',org:'sp:c-lari-sore',sp:'c-lari-sore',d:tgl(16),s:'16:00',mode:'Offline',place:'Lapangan utama',aud:'Umum',fee:'Gratis',desc:'Acara contoh dari komunitas.',tpl:'__TPL__',poster:'',by:'c-bagas',at:kini-hari}],
  materi:[{id:'c-mt1',lv:'mikro',t:'Materi tambahan contoh',isi:'Contoh materi yang ditambahkan admin.',url:'',draf:false,at:kini-4*hari,by:'c-rani'}]};
 const spk=[{id:'c-s1',session:'M1',name:'Pembicara Contoh A',role:'headliner',info:'Data contoh',status:'umum',at:kini},{id:'c-s2',session:'M1',name:'Pembicara Contoh B',role:'praktisi',info:'Data contoh',status:'kandidat',at:kini}];
 const isi={v7spaces,v7joined:['orbit','c-taman-baca'],local,spk,prog:{kom:role?'':'Taman Baca Contoh'}};
 // hanya di pratinjau pengelola utama: satu tanggal dan judul contoh supaya tombol reset ada hasilnya
 if(role===2)isi.meta={M1:{tgl:'2030-01-01',materi:'Judul contoh untuk dicoba reset'}};
 window.YCN_DEMO={role,nama,isi};
})();
