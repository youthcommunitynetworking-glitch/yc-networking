/* Tiga pratinjau per akun: node uji/akun.js (membangun dulu lewat demo/bangun.js). FOTO=<folder> menyimpan tangkapan layar. */
const {start}=require('./lib.js'),path=require('path'),fs=require('fs'),os=require('os'),{execFileSync}=require('child_process');
let ok=0,no=0;const T=(n,c,x)=>{c?ok++:no++;if(!c)console.log('GAGAL',n,x===undefined?'':x)};
const out=fs.mkdtempSync(path.join(os.tmpdir(),'ycn-'));execFileSync('node',[path.join(__dirname,'..','demo','bangun.js'),out]);
const go=async(p,h)=>{await p.evaluate(x=>{closeModal();location.hash=x},h);await p.waitForTimeout(150)};
const foto=async(p,n)=>{if(process.env.FOTO)await p.screenshot({path:path.join(process.env.FOTO,n+'.png')})};
(async()=>{for(const [map,role,nama] of [['admin',1,'Admin'],['utama',2,'Pengelola utama'],['pengguna',0,'Pengguna']]){
 const {b,p,errs}=await start({vp:{width:390,height:844}});await p.goto('file://'+path.join(out,map,'index.html'));await p.waitForTimeout(400);
 T(map+': judul',(await p.title()).endsWith('Pratinjau '+nama));T(map+': peran',await p.evaluate(()=>S.role)===role);
 T(map+': bilah',(await p.textContent('.lihatbar')).includes('Pratinjau '+nama));await foto(p,map+'-1');
 for(const h of ['beranda','akademi','coaching','networking','kelas','acara','jelajah','ruang','pembicara','profil','asesmen','kelola','k']){await go(p,h);T(map+': '+h+' muat',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&!!document.querySelector('.lihatbar')&&!/undefined|NaN|\[object/.test(document.querySelector('#view').textContent)))}
 await p.evaluate(()=>{ls.set('cur','c-taman-baca');S.kt='tentang'});await go(p,'k');T(map+': atur di komunitas',await p.locator('#kEdit').count()===(role?1:0));
 await go(p,'kelola');T(map+': tab hapus',await p.locator('[data-klt=hapus]').count()===(role===2?1:0));T(map+': tab komunitas',await p.locator('[data-klt=kom]').count()===(role?1:0));
 if(role){await p.click('[data-klt=akun]');T(map+': peran terkunci',await p.locator('[data-lihat]').count()===0);await p.click('[data-klt=kom]');T(map+': 4 komunitas',await p.locator('[data-katur]').count()===4);await foto(p,map+'-2');
  await p.click('[data-katur=c-lari-sore]');T(map+': hapus di formulir',await p.locator('#spDel').count()===(role===2?1:0));await p.fill('#spN','Lari Pagi Contoh');await p.click('#spf button.primary');await p.waitForTimeout(150);
  T(map+': pemilik tetap',await p.evaluate(()=>local7.spaces.length===4&&local7.spaces.find(x=>x.id==='c-lari-sore').by==='c-bagas'));
  await p.reload();await p.waitForTimeout(300);T(map+': tersimpan',await p.evaluate(()=>spOf('c-lari-sore').n==='Lari Pagi Contoh'))}
 if(role===2){await go(p,'kelola');await p.click('[data-klt=hapus]');await foto(p,map+'-3');T('isi untuk dihapus',await p.evaluate(()=>[...document.querySelectorAll('[data-klg^=h-] summary .small')].every(x=>+x.textContent>0)));
  for(const k of ['kabar','acara','kom','materi','rekaman','bicara']){const s=`[data-klg=h-${k}]`;if(!await p.evaluate(x=>document.querySelector(x).open,s))await p.click(s+' summary');const n=+await p.textContent(s+' summary .small');await p.locator(s+' [data-hp]').first().click();await p.click('#ykOk');await p.waitForTimeout(120);T('hapus '+k,+await p.textContent(s+' summary .small')===n-1)}
  T('sebelum reset',await p.evaluate(()=>!!evOf('M1').d&&goingIds('PRE').length===3));
  for(const r of ['rsT','rsJ','rsH']){await p.click('#'+r);await p.click('#ykOk');await p.waitForTimeout(150)}
  T('sesudah reset',await p.evaluate(()=>!evOf('M1').d&&goingIds('PRE').length===0&&MODULES[0].t===BAWAAN.ses.M1));
  await p.reload();await p.waitForTimeout(300);T('reset tersimpan',await p.evaluate(()=>!evOf('M1').d&&userSpaces().length===3&&S.spkAll.length===1))}
 if(!role){await go(p,'beranda');T('tiga planet',await p.locator('.orb .planet').count()===3&&/Orbit Awal/.test(await p.textContent('.orb')));
  await go(p,'acara');T('acara tanpa tanggal',await p.evaluate(()=>allEvents().every(e=>!e.d)&&!/20(26|27|30)/.test(document.querySelector('#view').textContent)));
  await p.click('[data-ev=u-c-e1]');await p.click('#tglEv');await p.fill('#tgD','2031-05-06');await p.setInputFiles('#tgP',{name:'p.png',mimeType:'image/png',buffer:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==','base64')});await p.waitForSelector('#tgPPrev img');await p.click('#tgF button.primary');await p.waitForTimeout(200);
  T('Coming soon jadi tanggal dan poster',await p.evaluate(()=>{const c=document.querySelector('[data-ev=u-c-e1]');return /6 Mei 2031/.test(c.textContent)&&!!c.querySelector('img.posterimg')}));await p.click('[data-ev=u-c-e2]');T('acara orang lain tidak bisa diisi',await p.locator('#tglEv').count()===0);
  await p.evaluate(()=>openEventForm());await p.fill('#eT','Tanpa tanggal');await p.fill('#eO','Tes');await p.click('#ef button.primary');await p.waitForTimeout(150);T('bikin acara tanpa tanggal',/Coming soon/.test(await p.locator('.pcard',{hasText:'Tanpa tanggal'}).first().textContent()));
  await p.evaluate(()=>{S.ak={}});await go(p,'akademi');T('pengguna tanpa tambah materi',await p.locator('#matAdd').count()===0);
  await p.evaluate(()=>openSpaceForm());await p.fill('#spN','Komunitas Coba');await p.click('#spf button.primary');await p.waitForTimeout(200);T('pengguna punya komunitas sendiri',await p.evaluate(()=>mySpaceList().length===1&&userSpaces().length===5));
  await p.evaluate(()=>{S.kt='tentang';render()});T('pemilik bisa mengatur',await p.locator('#kEdit').count()===1);await p.evaluate(()=>document.querySelector('#kEdit').click());T('pemilik bisa menghapus',await p.locator('#spDel').count()===1);await p.evaluate(()=>closeModal())}
 await p.click('#ulangDt');await p.waitForTimeout(500);T(map+': data contoh kembali',await p.evaluate(()=>userSpaces().length===4&&spOf('c-lari-sore').n==='Lari Sore Contoh'&&S.spkAll.length===2));
 T(map+': tanpa error',!errs.length,errs);await b.close()}
fs.rmSync(out,{recursive:true});console.log('LULUS',ok,'GAGAL',no);process.exit(no?1:0)})();
