/* Coming soon, halaman Kelola, 3 jenis akun, dan tombol info */
const {start,URL}=require('./lib.js');
let ok=0,no=0;const T=(n,c,x)=>{c?ok++:no++;if(!c)console.log('GAGAL',n,x===undefined?'':x)};
const go=async(p,h)=>{await p.evaluate(x=>{closeModal();location.hash=x},h);await p.waitForTimeout(120)};
const isi=p=>p.evaluate(()=>document.querySelector('#view').textContent+document.querySelector('#rail').textContent+document.querySelector('#modal').textContent);
/* tiruan claude.use: db di memori dengan izin per tingkat */
const tiruan=({pem,edit,id,dbAda=true})=>{const D={},L=[];const lv=pem?3:edit?2:id?1:0;
 const adm=['eventsMeta','materi','speakers','speakersPublic','recordings','episodes','awal','undangan'],sendiri=['rsvp','kreator','klaim','spaces','spaceData','members','board','follows','feedback'];
 const boleh=p=>{const a=p.split('/');if(a[0]==='data')return a[2]===id;if(adm.includes(a[0]))return lv>=2;if(sendiri.includes(a[0]))return lv>=(['spaces','kreator','klaim'].includes(a[0])?2:3)||(lv>=1&&a[1]===id);return lv>=1};
 const tolak=()=>{const e=new Error('x');e.code='permission_denied';throw e};
 const snap=c=>({docs:Object.keys(D).filter(k=>k.startsWith(c+'/')&&k.split('/').length===c.split('/').length+1).map(k=>({id:k.split('/').pop(),data:()=>D[k]}))});
 const kabar=()=>L.forEach(([c,f])=>f(snap(c)));
 const baca=c=>!['klaim','undangan'].includes(c)||lv>=2;const q=c=>({orderBy:()=>q(c),limit:()=>q(c),onSnapshot:(f,g)=>{if(!baca(c)){window.__tolak=c;g&&g();return()=>{}}L.push([c,f]);setTimeout(()=>f(snap(c)),5);return()=>{}},add:async d=>{const k=c+'/n'+Math.random().toString(36).slice(2);if(!boleh(k))tolak();D[k]=d;kabar()}});
 const doc=k=>({onSnapshot:f=>{const g=()=>f({exists:!!D[k],data:()=>D[k]});L.push([k,g]);setTimeout(g,5);return()=>{}},get:async()=>({exists:!!D[k],data:()=>D[k]}),set:async d=>{if(!boleh(k))tolak();D[k]=d;kabar()},update:async d=>{if(!boleh(k))tolak();D[k]={...D[k],...d};kabar()},delete:async()=>{if(!boleh(k))tolak();delete D[k];kabar()}});
 window.__D=D;D['spaces/u-lain']={at:1,list:['a','b'].map(x=>({id:'kl-'+x,n:'Komunitas '+x.toUpperCase(),emo:'🌿',col:'#0A7D79',cat:'',d:'',ch:['umum'],pub:x==='b',kur:[{id:'m1',u:'',t:'Materi awal',jenis:'bacaan'}]}))};D['posts/p1']={text:'Kabar orang lain',by:'u-lain',at:Date.now(),sp:'orbit',likes:[],replies:[]};D['eventsMeta/PRE']={tgl:'2031-05-06'};
 const user={id:async()=>id,isOwner:async()=>pem,canEdit:async()=>edit,profiles:async()=>({})};
 window.claude={use:async n=>n==='user'?user:n==='db'?(dbAda?{collection:q,doc}:null):null}};
(async()=>{
 {const {b,p,errs}=await start();await p.goto(URL);await p.waitForTimeout(400);
 /* 1. tidak ada tanggal program yang bocor */
 const kode=require('fs').readFileSync(require('path').join(__dirname,'..','index.html'),'utf8');
 T('kode tanpa tanggal rencana',!/2027-0[1-9]-\d\d|2026-12-29|29 Desember|26 Juni/.test(kode.replace(/\{id:'s5'[^\n]*/,'')));
 const bocor=/(Senin|Selasa|Rabu|Sabtu), \d+ \w+ 2027|(Januari|Juni|Juli|September) 2027|Jan–Jun|Jul–Sep/;
 for(const h of ['beranda','akademi','coaching','networking','kelas','acara','mulai','glosarium','jelajah','jenjang','pembicara','profil','kelola']){await go(p,h);T('tanpa tanggal: '+h,!bocor.test(await isi(p)))}
 await p.evaluate(()=>{S.k={course:'webinar',lesson:null}});await go(p,'kelas');T('kelas coming soon',/Coming soon/.test(await isi(p)));
 for(const c of ['PRE','M1','C1','I3','FIN']){await p.evaluate(x=>openEvent(x),c);const t=await isi(p);T('detail '+c,/Coming soon/.test(t)&&!/Google Calendar/.test(t)&&!/Infinity|NaN|undefined|Invalid/.test(t))}
 await p.evaluate(()=>closeModal());await go(p,'acara');T('acara: bagian coming soon',await p.evaluate(()=>document.querySelectorAll('.soonbox [data-ev]').length===26));
 await p.click('.soonbox [data-ev=PRE]');await p.click('#modal [data-rs="PRE|going"]');await p.waitForTimeout(150);T('hadir tanpa tanggal',await p.evaluate(()=>myRsvp().PRE==='going'));
 T('tanpa check-in',await p.evaluate(()=>!canCheckin('PRE')&&upcomingGoing(14).length===0));
 for(const [w,vw] of [['mine','poster'],['mine','list'],['up','list']]){await p.evaluate(([a,c])=>{closeModal();S.ev.when=a;S.ev.view=c;render()},[w,vw]);T('acara '+w+vw,!/NaN|undefined|Infinity/.test(await isi(p)))}
 /* 2. isi tanggal dan judul dari Kelola */
 await go(p,'kelola');await p.click('[data-klg=s1-mikro] summary');await p.click('[data-atur=M1]');
 await p.fill('#atS','20:00');await p.fill('#atE','19:00');await p.click('#atF button.primary');T('jam terbalik ditolak',await p.isVisible('#atX'));
 await p.fill('#atE','21:00');await p.fill('#atD','2030-03-04');await p.fill('#atJ','ACARA <img src=x onerror=window.__x=1>');await p.fill('#atM','MATERI & <b>Baru</b>');await p.fill('#atZ','https://evil.com/j/1');await p.click('#atF button.primary');T('zoom palsu ditolak',await p.isVisible('#atX'));
 await p.fill('#atZ','https://us06web.zoom.us/j/1');await p.click('#atF button.primary');await p.waitForTimeout(200);
 T('tertutup dan grup tetap terbuka',await p.evaluate(()=>!document.querySelector('#modal .card')&&document.querySelector('[data-klg=s1-mikro]').open));
 const M='MATERI & <b>Baru</b>';
 T('judul materi sama di semua data',await p.evaluate(m=>MODULES[0].t===m&&JST[0].t===m&&TAHAP[0].t===m&&MODUL.CD1.t===m,M));
 for(const [h,f] of [['akademi',()=>{S.akLv='mikro';S.ak={}}],['kelas',()=>{S.k={course:'webinar',lesson:null}}],['jenjang',()=>{S.jj={open:'mi1'}}]]){await p.evaluate(f);await go(p,h);T('judul baru di '+h,(await isi(p)).includes(M))}
 await p.evaluate(()=>{S.ev={src:'orbit',mode:'all',aud:'all',when:'up',view:'poster'}});await go(p,'acara');let t=await isi(p);T('tanggal tampil di acara',/4 Mar 2030/.test(t)&&t.includes('ACARA <img'));
 await p.evaluate(()=>openEvent('M1'));t=await isi(p);T('detail bertanggal',/4 Mar 2030 · 20:00–21:00 WIB/.test(t)&&/Google Calendar/.test(t));
 T('tidak ada kode yang jalan',await p.evaluate(()=>!window.__x));
 await p.reload();await p.waitForTimeout(400);T('tersimpan setelah muat ulang',await p.evaluate(m=>evOf('M1').d==='2030-03-04'&&MODUL.CD1.t===m,M));
 await p.evaluate(()=>openAtur('M1'));await p.fill('#atD','');await p.click('#atF button.primary');await p.waitForTimeout(150);T('kosong kembali coming soon',await p.evaluate(()=>evOf('M1').d===''&&S.meta.M1.zoom.includes('zoom')));
 await p.evaluate(()=>openAtur('M14'));await p.fill('#atM','Judul Orbit Inti Uji');await p.click('#atF button.primary');await p.waitForTimeout(150);T('judul video ikut',await p.evaluate(()=>TAHAP[13].ep[0].t.startsWith('Judul Orbit Inti Uji')));
 /* reset */
 await p.evaluate(()=>{S.kl={tab:'hapus',buka:''}});await go(p,'kelola');await p.click('#rsJ');await p.click('#modal [data-close]');T('batal tidak mereset',await p.evaluate(()=>TAHAP[13].t==='Judul Orbit Inti Uji'));
 await p.click('#rsJ');await p.click('#ykOk');await p.waitForTimeout(150);T('reset judul',await p.evaluate(()=>TAHAP[13].t===BAWAAN.ses.M14&&TAHAP[13].ep[0].t.startsWith(BAWAAN.ses.M14)));
 await p.click('#rsH');await p.click('#ykOk');await p.waitForTimeout(150);T('reset hadir',await p.evaluate(()=>!Object.keys(myRsvp()).length));
 /* lihat sebagai pengguna */
 await p.click('[data-klt=akun]');await p.click('[data-lihat="0"]');await p.waitForTimeout(200);T('tampilan pengguna tanpa Kelola',await p.evaluate(()=>!document.querySelector('#nav a[href="#kelola"]')&&!!document.querySelector('#lihatX')&&route()==='beranda'));
 await go(p,'kelola');T('kelola tertutup',/khusus pengelola/.test(await isi(p)));await p.click('#lihatX');await p.waitForTimeout(100);T('kembali ke akun',await p.evaluate(()=>isUtama()&&!!document.querySelector('#nav a[href="#kelola"]')));
 /* tulisan Stage 2 dan 3 */
 await go(p,'beranda');const kt=()=>p.evaluate(()=>[...document.querySelectorAll('.fs2')].map(x=>x.innerText.replace(/\s+/g,' ')));
 T('stage 2 dan 3 coming soon',(await kt()).every(x=>/Coming soon$/.test(x)),await kt());
 await p.click('[data-ubst=coaching]');await p.fill('#stL','Segera <i>x</i>');await p.fill('#stD','Kelompok kecil & coach');await p.click('#stF button.primary');await p.waitForTimeout(150);
 T('tulisan dan deskripsi berubah',/Segera <i>x<\/i> Kelompok kecil & coach$/.test((await kt())[0])&&/Coming soon$/.test((await kt())[1]),await kt());
 await p.click('[data-ubst=coaching]');await p.uncheck('#stOn');await p.fill('#stD','');await p.click('#stF button.primary');await p.waitForTimeout(150);await p.reload();await p.waitForTimeout(400);
 T('tulisan hilang dan tetap hilang',/^Stage 2 Coaching$/i.test((await kt())[0]),await kt());
 await p.click('.fs2[href="#coaching"]');await p.waitForTimeout(150);T('halaman ikut',await p.evaluate(()=>!document.querySelector('.stgx .soonp')&&!!document.querySelector('.stgx [data-ubst]')));
 await p.click('.stgx [data-ubst]');await p.check('#stOn');await p.click('#stF button.primary');await p.waitForTimeout(150);T('bisa dimunculkan lagi',await p.evaluate(()=>!!document.querySelector('.stgx .soonp')));
 /* tambah dan ubah materi */
 await p.evaluate(()=>{S.akLv='menengah';S.ak={}});await go(p,'akademi');T('6 materi awal',await p.locator('.matlist[aria-label^=Kumpulan] .mat').count()===6);
 await p.click('[data-ubmat=CD8]');await p.fill('#jmT','JUDUL DARI HALAMAN');await p.click('#jmF button.primary');await p.waitForTimeout(150);T('judul diubah di tempat',await p.evaluate(()=>MODULES[6].t==='JUDUL DARI HALAMAN'&&document.querySelector('[data-mat] b').textContent==='JUDUL DARI HALAMAN'));
 await p.click('#matAdd');await p.fill('#mtT','Baru <img src=x onerror=window.__x=1>');await p.fill('#mtI','## Poin\n- <b>satu</b>');await p.evaluate(()=>{const u=document.querySelector('#mtU');u.type='text';u.value='javascript:alert(1)'});await p.click('#mtF button.primary');T('tautan berbahaya ditolak',await p.isVisible('#mtX'));
 await p.fill('#mtU','https://contoh.id/a.pdf');await p.click('#mtF button.primary');await p.waitForTimeout(150);T('materi bertambah',await p.locator('.matlist[aria-label^=Kumpulan] .mat').count()===7);
 await p.reload();await p.waitForTimeout(400);T('materi tersimpan',await p.evaluate(()=>S.materi.length===1&&S.materi[0].lv==='menengah'));
 await p.evaluate(()=>{S.akLv='menengah';S.ak={};render()});await p.click('[data-mtb]');T('isi materi tampil aman',await p.evaluate(()=>/<b>satu<\/b>/.test(document.querySelector('#modal').textContent)&&!window.__x));await p.click('#mtD');await p.waitForTimeout(100);T('materi tuntas',await p.locator('.mat.done').count()===1);
 await p.click('[data-ubmt]');await p.selectOption('#mtL','makro');await p.uncheck('#mtV');await p.click('#mtF button.primary');await p.waitForTimeout(150);T('pindah level dan disembunyikan',/Disembunyikan/.test(await isi(p))&&await p.evaluate(()=>S.akLv==='makro'));
 await p.evaluate(()=>{S.lihat=0;render()});T('peserta tidak melihat yang disembunyikan',await p.evaluate(()=>document.querySelectorAll('.matlist[aria-label^=Kumpulan] .mat').length===6&&!document.querySelector('[data-ubmat],[data-ubmt],#matAdd')));
 await p.evaluate(()=>{S.lihat=1;render()});await p.click('[data-ubmt]');T('admin tanpa hapus',!await p.locator('#mtDel').count());await p.evaluate(()=>{closeModal();S.lihat=null;render()});
 await p.click('[data-ubmt]');await p.click('#mtDel');await p.click('#ykOk');await p.waitForTimeout(150);T('materi dihapus',await p.evaluate(()=>!S.materi.length&&document.querySelectorAll('.matlist[aria-label^=Kumpulan] .mat').length===6));
 /* logo dan menu kanan bawah membuka formulir komunitas yang sama */
 await go(p,'beranda');for(const buka of ['.mbrand','#spSwM','#moreBtn']){await p.click(buka);await p.locator('#modal button',{hasText:'Tambah komunitas'}).click();T('formulir komunitas dari '+buka,await p.locator('#spf').count()===1);await p.evaluate(()=>closeModal())}
 await p.setViewportSize({width:1280,height:800});await p.click('#brandBtn');await p.click('#swNew');T('formulir komunitas dari logo laptop',await p.locator('#spf').count()===1);await p.fill('#spN','Uji Logo');await p.click('#spf button.primary');await p.waitForTimeout(300);T('komunitas baru jadi',await p.evaluate(()=>mySpaceList().some(x=>x.n==='Uji Logo')));await p.evaluate(()=>{closeModal();setCur('orbit')});await p.setViewportSize({width:390,height:844});
 /* 3. info & kamus */
 await go(p,'acara');T('info tertutup',await p.isHidden('#ph-info'));await p.click('.infob');T('info terbuka',await p.isVisible('#ph-info'));await p.evaluate(()=>render());T('tetap terbuka saat digambar ulang',await p.isVisible('#ph-info'));
 await go(p,'glosarium');T('kamus tertutup semua',await p.evaluate(()=>document.querySelectorAll('.gcard').length>40&&!document.querySelector('.gcard[open]')));
 await p.click('#gl-klaster summary');T('arti terbuka',await p.isVisible('#gl-klaster p'));
 await p.evaluate(()=>{S.glFocus='xp';render()});await p.waitForTimeout(150);T('dari istilah langsung terbuka',await p.isVisible('#gl-xp p'));
 T('tanpa error',!errs.length,errs);await b.close()}
 /* 3b. isi Kelas Fondasi diubah penyelenggara */
 {const {b,p,errs}=await start();await p.goto(URL);await p.waitForTimeout(400);const X='<img src=x onerror="window.__x=1"><b class="sus">';
 T('isi awal utuh',await p.evaluate(()=>AKAR.length===100&&AKAR.every((T,i)=>T.id==='A'+(i+1)&&T.quiz.length===5&&T.quiz.every(q=>q[1].length===4&&new Set(q[1]).size===4&&q[2]>=0)&&T.isi===AKAR_AWAL[i])));
 await go(p,'pelita');await p.click('#fdBuka');await p.waitForTimeout(150);T('dari kelas ke daftar materi',await p.isVisible('[data-fd="1"]')&&await p.locator('[data-fd]').count()===100);
 await p.click('[data-fd="1"]');T('kuis awalnya otomatis',await p.isHidden('#fdKs'));
 await p.fill('#fdT','');await p.click('#fdF button.primary');T('judul kosong ditolak',await p.isVisible('#fdE'));
 await p.fill('#fdT','Judul baru '+X);await p.fill('#fdS','Ringkas '+X);await p.fill('#fdH0','Poin baru '+X);await p.fill('#fdN0','Penjelasan baru '+X);await p.fill('#fdR','Refleksi '+X);await p.fill('#fdA','Praktik '+X);await p.fill('#fdJ','');
 await p.click('#fdF button.primary');await p.waitForTimeout(150);T('kuis otomatis ikut poin baru',await p.evaluate(()=>{const q=AKAR[0].quiz;return q.length===5&&q[0][1][q[0][2]].startsWith('Penjelasan baru')&&!S.meta.F1.fondasi.quiz}));
 await p.click('[data-fd="1"]');await p.check('#fdK');T('soal sendiri terisi awal',await p.locator('#fdKs .fd-q').count()===5&&(await p.inputValue('#fdO0-0')).length>0);
 await p.fill('#fdO1-2','');await p.click('#fdF button.primary');T('jawaban kosong ditolak',/Soal 2: jawaban 3/.test(await p.textContent('#fdE')));
 await p.fill('#fdO1-2',await p.inputValue('#fdO1-1'));await p.click('#fdF button.primary');T('jawaban kembar ditolak',/sama/.test(await p.textContent('#fdE')));
 await p.fill('#fdQ1','Soal sendiri '+X);for(const j of [0,1,2,3])await p.fill('#fdO1-'+j,'Jawaban '+j+' '+X);await p.check('input[name=fdB1][value="2"]');await p.click('#fdF button.primary');await p.waitForTimeout(150);
 await p.reload();await p.waitForTimeout(400);T('isi dan kuis tersimpan',await p.evaluate(()=>AKAR[0].t.startsWith('Judul baru')&&AKAR[0].quiz[1][0].startsWith('Soal sendiri')&&AKAR[0].quiz[1][2]===2&&AKAR[1].isi===AKAR_AWAL[1]));
 await go(p,'pelita');for(const ak of [{},{mod:'islam-A1'},{ep:0},{quiz:true}]){await p.evaluate(a=>{S.ak={t:'A1',ep:null,quiz:false,mod:null,...a};if(a.quiz){S.prog.game=S.prog.game||{};G().ep=G().ep||{}}location.hash='akademi';render()},ak);await p.waitForTimeout(150);
  T('peserta melihat isi baru '+JSON.stringify(ak),await p.evaluate(()=>/Judul baru <img/.test(document.querySelector('#view').textContent)&&!document.querySelector('.sus')&&!window.__x&&!/undefined|NaN/.test(document.querySelector('#view').textContent)))}
 await p.evaluate(()=>{S.ak={t:'A1',ep:null,quiz:false,mod:null};render()});T('tanpa rujukan tidak ada label rujukan',!/[Rr]ujukan/.test(await isi(p)));
 await p.click('#fdUbah');await p.click('#fdAwal');await p.click('#ykOk');await p.waitForTimeout(150);T('kembali ke isi awal',await p.evaluate(()=>AKAR[0].isi===AKAR_AWAL[0]&&AKAR[0].t===AKAR_RAW[0][0]&&JSON.stringify(AKAR[0].quiz)===JSON.stringify(akarKuis(1,AKAR_AWAL[0].poin))));
 T('isi rusak diabaikan',await p.evaluate(()=>{for(const m of [5,'x',{},{t:'a',poin:[1,2,3]},{t:'a',poin:null}]){S.meta.F2={fondasi:m};terapkanAtur();if(AKAR[1].isi!==AKAR_AWAL[1])return false}delete S.meta.F2;terapkanAtur();return true}));
 T('fondasi tanpa error',!errs.length,errs);await b.close()}
 /* 4. tiga akun dengan data bersama */
 for(const [n,o,h] of [['utama',{pem:true,edit:true,id:'u1'},[1,1,1]],['admin',{pem:false,edit:true,id:'u2'},[1,0,0]],['pengguna',{pem:false,edit:false,id:'u3'},[0,0,0]],['tamu luar',{pem:false,edit:false,id:null},[0,0,0]],['belum masuk',{pem:false,edit:false,id:null,dbAda:false},[0,0,0]]]){
  const {b,p,errs}=await start();await p.addInitScript(tiruan,o);await p.goto(URL);await p.waitForTimeout(500);
  T(n+': menu Kelola',await p.evaluate(()=>!!document.querySelector('#nav a[href="#kelola"]'))===!!h[0]);
  T(n+': tanggal bersama terbaca',await p.evaluate(()=>evOf('PRE').d)===(o.dbAda===false?'':'2031-05-06'));
  T(n+': tombol Ubah di Stage',await p.evaluate(()=>document.querySelectorAll('[data-ubst]').length)===(h[0]?2:0));
  await p.evaluate(()=>{S.kl={tab:'hapus',buka:''}});await go(p,'kelola');T(n+': hapus & reset',await p.evaluate(()=>!!document.querySelector('#rsT'))===!!h[1]);
  await p.evaluate(()=>{S.jv='feed'});await go(p,'jelajah');T(n+': hapus kabar orang',await p.evaluate(()=>!!document.querySelector('[data-delpost=p1]'))===!!h[2]);
  await p.evaluate(()=>openEvent('PRE'));T(n+': atur acara',await p.evaluate(()=>!!document.querySelector('#evAtur'))===!!h[0]);
  await p.evaluate(()=>{closeModal();S.k={course:null}});await go(p,'kelas');T(n+': tambah rekaman',await p.evaluate(()=>!!document.querySelector('#addRec'))===!!h[0]);
  await p.evaluate(()=>{S.ak={}});await go(p,'akademi');T(n+': tambah materi',!!await p.locator('#matAdd').count()===!!h[0]);
  if(h[0]){await p.click('#matAdd');await p.fill('#mtT','Bersama');await p.click('#mtF button.primary');await p.waitForTimeout(150);await p.click('[data-ubmt]');await p.fill('#mtT','Bersama 2');await p.click('#mtF button.primary');await p.waitForTimeout(150);T(n+': materi bersama',await p.evaluate(()=>Object.entries(__D).filter(([k,v])=>k.startsWith('materi/')&&v.t==='Bersama 2'&&v.lv==='mikro').length===1))}
  if(h[0]){await p.evaluate(()=>openAtur('C1'));await p.fill('#atD','2031-01-02');await p.click('#atF button.primary');await p.waitForTimeout(150);T(n+': simpan bersama',await p.evaluate(()=>__D['eventsMeta/C1'].tgl==='2031-01-02'&&evOf('C1').d==='2031-01-02'))}
  await go(p,'pelita');T(n+': tombol ubah isi fondasi',await p.locator('#fdBuka').count()===(h[0]?1:0));await p.evaluate(()=>openFondasi(1));T(n+': formulir fondasi',await p.locator('#fdF').count()===(h[0]?1:0));
  if(h[0]){await p.fill('#fdT','Fondasi bersama');await p.click('#fdF button.primary');await p.waitForTimeout(150);T(n+': fondasi bersama',await p.evaluate(()=>__D['eventsMeta/F1'].fondasi.t==='Fondasi bersama'&&AKAR[0].t==='Fondasi bersama'));await p.evaluate(()=>openFondasi(1));T(n+': kembalikan isi awal',await p.locator('#fdAwal').count()===(h[1]?1:0));await p.evaluate(()=>closeModal())}
  if(h[1]){await p.evaluate(()=>{S.kl={tab:'hapus',buka:''}});await go(p,'kelola');await p.click('#rsF');await p.click('#ykOk');await p.waitForTimeout(150);T('reset isi fondasi',await p.evaluate(()=>AKAR.every((T,i)=>T.isi===AKAR_AWAL[i])))}
  /* data awal, ambil alih, dan peran */
  T(n+': tanpa profil contoh di aplikasi bersama',await p.evaluate(()=>!allCircles().some(c=>c.contoh)&&!allEvents().some(e=>e.contoh)&&!allPosts().some(x=>x.contoh)&&!allSpaces().some(x=>x.contoh)));
  T(n+': tidak membaca permintaan orang',await p.evaluate(()=>!window.__tolak));
  if(n==='pengguna'){await p.evaluate(()=>openKlaim('better-youth'));await p.fill('#kmP','Ketua');await p.click('#kmF button.primary');await p.waitForTimeout(150);
   T('permintaan tersimpan di dokumen sendiri',await p.evaluate(()=>__D['klaim/u3'].list[0].id==='better-youth'&&klaimKu().length===1&&!__D['awal/better-youth']));
   T('pengguna tidak bisa menyetujui sendiri',await p.evaluate(async()=>{try{await setujuKlaim({...klaimKu()[0],uid:'u3'});return false}catch(e){return e.code==='permission_denied'&&!__D['awal/better-youth']}}));
   await p.evaluate(()=>openKreatorForm());await p.fill('#cN','Kreator U3');await p.fill('#cT','x');await p.fill('#cW','Garut');await p.click('#cfm2 button.primary');await p.waitForTimeout(150);T('profil kreator di dokumen sendiri',await p.evaluate(()=>__D['kreator/u3'].name==='Kreator U3'&&sbg().k==='kre'));
   await p.evaluate(()=>sendSpPost('Halo dari kreator','orbit'));await p.waitForTimeout(150);T('kabar atas nama kreator',await p.evaluate(()=>{const x=S.posts.find(y=>y.text==='Halo dari kreator');return x.sbg==='kre'&&namaPeran(x)==='Kreator U3'}));
   T('nama peran palsu diabaikan',await p.evaluate(()=>namaPeran({by:'u-x',sbg:'kre'})===''&&namaPeran({by:'u3',sbg:'kom:kl-a'})===''&&namaPeran({by:'u3',sbg:{}})===''))}
  if(h[0]){await p.evaluate(()=>{S.klaim=[]});await p.evaluate(()=>window.claude.use('db').then(d=>d.doc('klaim/u-lain').set({list:[{id:'better-youth',n:'Better Youth',type:'komunitas',pesan:'Ketua <img src=x onerror=window.__x=1>',at:1,st:''},{id:'inaspeakup',n:'Inaspeakup',type:'komunitas',pesan:'?',at:1,st:''}]})));await p.waitForTimeout(100);
   await go(p,'kelola');await p.evaluate(()=>{S.kl={tab:'kom',buka:''};render()});T(n+': permintaan masuk',await p.locator('[data-kok]').count()===2&&await p.evaluate(()=>!window.__x));
   await p.click('[data-kok="0"]');await p.waitForTimeout(200);T(n+': profil pindah ke pemiliknya',await p.evaluate(()=>{const l=__D['spaces/u-lain'].list;return l.length===3&&l[2].dari==='better-youth'&&__D['awal/better-youth'].uid==='u-lain'&&__D['klaim/u-lain'].list[0].st==='ok'&&allCircles().filter(c=>c.n==='Better Youth').length===1&&allCircles().find(c=>c.n==='Better Youth').anchor===true}));
   await p.click('[data-kno="0"]');await p.waitForTimeout(200);T(n+': permintaan ditolak',await p.evaluate(()=>__D['klaim/u-lain'].list[1].st==='no'&&!__D['awal/inaspeakup']&&!klaimMasuk().length));
   T(n+': tidak bisa diambil dua orang',await p.evaluate(async()=>{try{await setujuKlaim({id:'better-youth',n:'Better Youth',uid:'u9'});return false}catch(e){return e.code==='sudah_diambil'&&!__D['spaces/u9']}}));
   await p.evaluate(()=>openAwalBanyak());await p.fill('#abT','Komunitas | Satu Uji | Bandung | Lingkungan | Bersih kota\nKreator | Dua Uji | | | | dua@contoh.example\nKomunitas | satu uji\nKomunitas | Inaspeakup');await p.click('#abF button.primary');await p.waitForTimeout(200);T(n+': isi banyak tanpa dobel',await p.evaluate(()=>S.awal.filter(a=>/uji/i.test(a.n)).length===2&&awalList().filter(a=>nmKey(a.n)==='satu uji').length===1));
   T(n+': email hanya di dokumen admin',await p.evaluate(()=>S.undangan.some(u=>u.email==='dua@contoh.example')&&!Object.entries(__D).some(([k,v])=>!k.startsWith('undangan/')&&JSON.stringify(v).includes('dua@contoh'))));
   await p.evaluate(()=>openUndang(awalList().find(a=>a.n==='Dua Uji').id));await p.waitForSelector('#udT');const kd=(await p.inputValue('#udT')).match(/kode: ([A-Z0-9-]+)/)[1];T(n+': undangan siap kirim',kd.length===14&&(await p.getAttribute('#udM','href')).startsWith('mailto:dua%40contoh.example?'));
   T(n+': kode asli tidak terbaca umum',await p.evaluate(k=>!Object.entries(__D).some(([q,v])=>q.startsWith('awal/')&&JSON.stringify(v).includes(k)),kd));
   await p.evaluate(k=>{const a=awalList().find(x=>x.n==='Dua Uji');return window.claude.use('db').then(async d=>{await d.doc('kreator/u-baru').set({name:'Dua Uji',dari:a.id});await d.doc('klaim/u-baru').set({list:[{id:a.id,n:a.n,type:'kreator',kode:rapiKode(k),st:'kode',at:1}]})})},kd);await p.waitForTimeout(200);
   T(n+': kode terpakai dirapikan dan email dihapus',await p.evaluate(()=>awalList(1).find(a=>a.n==='Dua Uji').uid==='u-baru'&&!S.undangan.length&&__D['klaim/u-baru'].list[0].st==='ok'));
   await p.evaluate(()=>openAwal(awalList().find(a=>a.n==='Satu Uji').id));T(n+': hapus data awal',await p.locator('#awDel').count()===(h[1]?1:0));await p.fill('#awN','Inaspeakup');await p.click('#awF button.primary');T(n+': nama dobel ditolak',await p.isVisible('#awE'));await p.evaluate(()=>closeModal());
   await p.evaluate(()=>window.claude.use('db').then(d=>d.doc('spaces/u-lain').set({at:1,list:__D['spaces/u-lain'].list.slice(0,2)})));await p.waitForTimeout(100)}
  if(h[1]){await p.evaluate(()=>{S.jv='feed'});await go(p,'jelajah');await p.click('[data-delpost=p1]');await p.click('#ykOk');await p.waitForTimeout(150);T('kabar terhapus',await p.evaluate(()=>!__D['posts/p1']));
   await go(p,'kelola');await p.evaluate(()=>{S.kl.tab='hapus';render()});await p.click('#rsT');await p.click('#ykOk');await p.waitForTimeout(200);T('reset tanggal bersama',await p.evaluate(()=>EVENTS.filter(e=>e.d).length===0))}
  /* semua komunitas bisa diatur admin; hapus hanya pengelola utama; tersimpan di dokumen pemiliknya */
  await go(p,'kelola');await p.evaluate(()=>{S.kl={tab:'kom',buka:''};render()});T(n+': daftar komunitas',await p.locator('[data-katur]').count()===(h[0]?2:0));
  if(h[0]){await p.click('[data-katur=kl-a]');T(n+': tombol hapus komunitas',await p.locator('#spDel').count()===(h[1]?1:0));await p.fill('#spN','Nama dari admin');await p.click('#spf button.primary');await p.waitForTimeout(150);
   T(n+': ubah komunitas orang',await p.evaluate(()=>{const l=__D['spaces/u-lain'].list;return l.length===2&&l[0].n==='Nama dari admin'&&!('by' in l[0])&&l[0].kur.length===1&&!Object.keys(__D).some(k=>/^(spaces|members)\/(?!u-lain)/.test(k))&&location.hash==='#kelola'&&S.prog.kom===''}))}
  await p.evaluate(()=>{S.kt='tentang';ls.set('cur','kl-a')});await go(p,'k');T(n+': tombol atur di komunitas',await p.locator('#kEdit').count()===(h[0]?1:0));
  await p.evaluate(()=>{S.kt='materi';render()});if(await p.evaluate(()=>!!spOf('kl-a')))T(n+': ruang tertutup',/Komunitas khusus anggota/.test(await isi(p))===!h[0]);
  if(h[0]){await p.locator('[data-kmo]').first().click();T(n+': hapus materi komunitas',await p.locator('[data-kdel]').count()===(h[1]?1:0));await p.keyboard.press('Escape');await p.click('#kurAdd');await p.fill('#kuT','Materi admin');await p.click('#kurf button.primary');await p.waitForTimeout(150);T(n+': tambah materi komunitas',await p.evaluate(()=>__D['spaces/u-lain'].list[0].kur.length===2))}
  if(h[1]){await p.evaluate(()=>{S.kt='tentang';render()});await p.click('#kEdit');await p.click('#spDel');await p.click('#spDel');await p.waitForTimeout(200);T('hapus komunitas orang',await p.evaluate(()=>__D['spaces/u-lain'].list.length===1&&__D['spaces/u-lain'].list[0].id==='kl-b'))}
  if(n==='pengguna'){const g=await p.evaluate(async()=>{try{await metaSave('M1',{tgl:'2031-01-01'});return 'lolos'}catch(e){return e.code}});T('server menolak pengguna',g==='permission_denied'&&await p.evaluate(()=>evOf('M1').d===''))}
  T(n+': tanpa error',!errs.length,errs);await b.close()}
 console.log('LULUS',ok,'GAGAL',no);process.exit(no?1:0)})();
