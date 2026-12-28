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
 for(const w of [360,768,1280]){await p.setViewportSize({width:w,height:800});await go('jelajah');await p.evaluate(()=>openSwitcher());T('tidak melebar '+w,await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&(m=>m.scrollWidth<=m.clientWidth+1)(document.querySelector('.swsheet'))));await p.evaluate(()=>closeModal())}
 T('tanpa error',!errs.length,errs);
 console.log('LULUS',ok,'GAGAL',no);await b.close();process.exit(no?1:0)})();
