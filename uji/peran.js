/* Satu login banyak peran, data awal, dan pencarian komunitas (data lokal) */
const {start,URL}=require('./lib.js');
let ok=0,no=0;const T=(n,c,x)=>{c?ok++:no++;if(!c)console.log('GAGAL',n,x===undefined?'':x)};
(async()=>{const {b,p,errs}=await start();await p.goto(URL);await p.waitForTimeout(400);
 const go=async h=>{await p.evaluate(x=>{closeModal();location.hash=x},h);await p.waitForTimeout(150)};
 /* cari komunitas */
 await go('jelajah');const n0=await p.locator('.kcard').count();T('kartu tampil',n0>=6);
 await p.click('.gchip[data-jgb=hijau]');await p.waitForTimeout(100);T('saring bidang sekali ketuk',await p.evaluate(()=>S.jbid==='hijau')&&await p.locator('.kcard').count()<n0);await p.click('.gchip[data-jgb=hijau]');T('ketuk lagi membatalkan',await p.evaluate(()=>S.jbid===''));
 await p.click('#jAcak');const a1=await p.textContent('.kejut h2');await p.click('#kjA');T('acak lagi berganti',await p.textContent('.kejut h2')!==a1);await p.click('#kjL');await p.waitForTimeout(150);T('kenalan membuka profil',await p.evaluate(()=>location.hash==='#circle'||!!document.querySelector('#siJoin')));
 /* data awal tidak didaftarkan dua kali */
 await go('jelajah');await p.evaluate(()=>openSpaceForm());await p.fill('#spN','better you');T('petunjuk data awal',await p.isVisible('#modal [data-klaim=better-youth]'));await p.fill('#spN','Better  Youth'.replace('  ',' '));await p.click('#spf button.primary');T('nama persis diarahkan ke ambil alih',await p.locator('#kmF').count()===1);
 await p.fill('#kmP','Ketua');await p.click('#kmF button.primary');await p.waitForTimeout(150);T('permintaan tercatat',await p.evaluate(()=>klaimKu().length===1&&!mySpaceList().length));
 await p.click('#spSwM');T('status tampil',/Menunggu persetujuan/.test(await p.textContent('#modal')));
 /* setelah disetujui: jadi milik sendiri dan bisa diisi */
 await p.evaluate(()=>setujuKlaim({...klaimKu()[0],uid:'me'}));await p.evaluate(()=>{closeModal();render();openSwitcher()});await p.click('#modal [data-pr^="kom:"]');await p.waitForTimeout(150);
 T('masuk sebagai komunitas',await p.evaluate(()=>location.hash==='#k'&&sbg().k==='kom'&&sbg().n==='Better Youth'&&isMember(curSp())));
 await p.evaluate(()=>sendSpPost('Halo dari komunitas','orbit'));T('kabar atas nama komunitas',await p.evaluate(()=>{const x=allPosts().find(y=>y.text==='Halo dari komunitas');return x.kom==='Better Youth'&&namaPeran(x)==='Better Youth'}));
 T('tidak dobel di daftar',await p.evaluate(()=>allCircles().filter(c=>c.n==='Better Youth').length===1&&komDir().filter(c=>c.n==='Better Youth').length===1));
 /* kreator */
 await p.click('#spSwM');await p.click('#swKre');await p.fill('#cN','Uji <b>K</b>');await p.fill('#cT','Tips');await p.fill('#cW','Garut');await p.click('#cfm2 button.primary');await p.waitForTimeout(200);
 T('langsung masuk sebagai kreator',await p.evaluate(()=>sbg().k==='kre'&&location.hash==='#circle'&&document.querySelector('.pk h1').textContent==='Uji <b>K</b>'));
 await p.click('#pkUbah');T('profil terisi saat diubah',await p.inputValue('#cT')==='Tips');await p.fill('#cT','Tips baru');await p.click('#cfm2 button.primary');await p.waitForTimeout(150);T('satu profil kreator per akun',await p.evaluate(()=>S.kreator.length===1&&S.kreator[0].tag==='Tips baru'));
 await p.click('#spSwM');T('semua peran di satu tempat',await p.locator('#modal [data-pr]').count()===3&&await p.locator('#swKre').count()===0);
 await p.reload();await p.waitForTimeout(400);T('peran diingat',await p.evaluate(()=>sbg().k==='kre'));
 await p.click('#spSwM');await p.click('#modal [data-pr=""]');await p.waitForTimeout(150);T('kembali jadi anggota',await p.evaluate(()=>sbg().k===''&&location.hash==='#beranda'&&!('sbg' in capPeran())));
 T('peran tidak sah jatuh ke anggota',await p.evaluate(()=>['kom:orbit','kom:langkah-hijau','kom:x','zzz'].every(x=>{S.prog.sbg=x;return sbg().k===''})));
 /* hasil Kelas Fondasi masuk ke nilai pribadi, level komunitas tidak berubah */
 T('nilai awal nol',await p.evaluate(()=>nilaiFondasi().skor===0&&nilaiPribadi(1,100)===100&&nilaiPribadi(.5,0)===35));
 await p.evaluate(()=>{closeModal();const g=G(),lulus=(T,b)=>{T.ep.forEach(e=>{g.ep[e.id]=1});g.quiz[T.id]={best:b,n:1,pass:true}};AKAR.slice(0,10).forEach(T=>lulus(T,5));AKAR.slice(10,20).forEach(T=>lulus(T,4));asmPush('pri',{sc:{},avg:.5,focus:[],fd:nilaiFondasi().skor});saveProg()});
 T('skor dari materi tuntas dan kuis',await p.evaluate(()=>{const f=nilaiFondasi();return f.tuntas===20&&f.skor===18&&f.unit[0].skor===100&&f.unit[1].skor===80&&f.unit[2].skor===0}),await p.evaluate(()=>JSON.stringify(nilaiFondasi())));
 await p.evaluate(()=>{S.asm='ring'});await go('asesmen');T('tampil di asesmen',/40\/100/.test(await p.textContent('[data-asm=pri]'))&&/18\/100/.test(await p.textContent('[data-asm=fon]')));
 await p.click('[data-asm=fon]');T('halaman hasil fondasi',/5 dari 30 poin/.test(await p.textContent('#view'))&&/Materi 21/.test(await p.textContent('#fonLanjut')));
 await p.evaluate(()=>{S.asm='pri';render()});T('nilai gabungan di asesmen pribadi',await p.textContent('section[aria-label="Nilai pribadi"] .score')==='40');
 await p.evaluate(()=>{S.asm='hist';render()});T('tercatat di riwayat',/Nilai pribadi 40\/100/.test(await p.textContent('#view')));
 T('level komunitas tetap',await p.evaluate(()=>!S.prog.assess&&myLevel()===null));
 await go('pelita');await p.click('#keNilai');await p.waitForTimeout(150);T('dari kelas ke nilainya',await p.evaluate(()=>S.asm==='fon'&&location.hash==='#asesmen'));
 for(const w of [360,768,1280]){await p.setViewportSize({width:w,height:800});await go('jelajah');await p.evaluate(()=>openSwitcher());T('tidak melebar '+w,await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&(m=>m.scrollWidth<=m.clientWidth+1)(document.querySelector('.swsheet'))));await p.evaluate(()=>closeModal())}
 /* kode undangan langsung memberi profilnya */
 await p.evaluate(async()=>{closeModal();await tulisDoc('awal','uji-kode',{type:'komunitas',n:'Uji Kode',tag:'a',w:'Bandung',bid:['seni'],kh:await sidik('ABCD-EFGH-JKLM'),at:1})});
 await p.evaluate(()=>openSwitcher());await p.click('#swKode');await p.fill('#kdT','SALAH');await p.click('#kdF button.primary');await p.waitForTimeout(150);T('kode salah ditolak',await p.isVisible('#kdE'));
 await p.fill('#kdT','abcd efgh jklm');await p.click('#kdF button.primary');await p.waitForTimeout(300);T('kode benar langsung jadi pemilik dan diminta melengkapi',await p.evaluate(()=>sbg().n==='Uji Kode'&&document.querySelector('#spN').value==='Uji Kode'&&!awalList().some(a=>a.id==='uji-kode')));
 await p.fill('#spN','Uji Kode Baru');await p.click('#spf button.primary');await p.waitForTimeout(200);T('ganti nama tidak memunculkan data awal lagi',await p.evaluate(()=>!allCircles().some(c=>c.id==='uji-kode')&&mySpaceList().some(x=>x.n==='Uji Kode Baru'&&x.dari==='uji-kode')));
 T('kode tidak bisa dipakai dua kali',await p.evaluate(async()=>{const h=await sidik('ABCDEFGHJKLM');return !awalList().some(a=>a.kh===h)}));
 T('tanpa error',!errs.length,errs);
 console.log('LULUS',ok,'GAGAL',no);await b.close();process.exit(no?1:0)})();
