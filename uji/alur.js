// Uji alur v26.4: satu istilah, satu pintu masuk, data lama tetap aman.
const {start,URL}=require('./lib.js');
let ok=0,no=0;const T=(n,c,x='')=>{c?ok++:no++;console.log((c?'LULUS ':'GAGAL ')+n+(c?'':' '+JSON.stringify(x)))};
const LAMA=/\bcircle\b(?<!Good Circle)|\bfollow|jenjang|jelajah|linimasa|\brank\b|toolkit|feedback|\bpain\b|\bgain\b|\bevents?\b|glosarium|headliner|klaster|cek kesehatan|kelas live|assalam|alhamdu|dakwah|islam|learning point|undefined|\bNaN\b|\[object/i;
const go=async(p,h)=>{await p.evaluate(h=>{location.hash=h},h);await p.waitForTimeout(250)};
const view=p=>p.evaluate(()=>document.querySelector('#view').innerText);
const toast=p=>p.evaluate(()=>{const t=document.querySelector('#toast');return t&&!t.hidden?t.innerText:''});
(async()=>{
 const {b,ctx,p,errs}=await start({vp:{width:1280,height:900}});
 await p.goto(URL);await p.waitForTimeout(900);
 // istilah lama tidak muncul di halaman mana pun (isi materi Kelas Fondasi memang tetap)
 for(const h of ['mulai','beranda','akademi','kelas','acara','ruang','profil','pembicara','asesmen','glosarium','jelajah','jenjang','coaching','networking','serambi','riwayat']){await go(p,h);
  const t=(await p.evaluate(()=>document.body.innerText)).replace(/Good Circle/g,''),m=t.match(LAMA);T('istilah '+h,!m,m&&t.slice(Math.max(0,m.index-30),m.index+30))}
 // satu pintu: tiap tujuan muncul sekali di menu
 await go(p,'beranda');
 const nav=await p.evaluate(()=>[...document.querySelectorAll('#nav a')].map(a=>[a.getAttribute('href'),a.innerText.trim()]));
 T('menu tanpa tujuan ganda',new Set(nav.map(x=>x[0])).size===nav.length&&new Set(nav.map(x=>x[1])).size===nav.length,nav);
 T('topbar tidak mengulang menu',await p.evaluate(()=>![...document.querySelectorAll('.mtop a[href],.mtop [data-tour]')].length));
 T('dibuka langsung ke beranda',await p.evaluate(()=>route()==='beranda'));
 T('beranda: 3 Stage, 3 level, komunitas, kreator',await p.evaluate(()=>{const t=[...document.querySelectorAll('#view .fst h2,#view .orb b,#view .baris h2')].map(x=>x.innerText.replace(/[^A-Za-z ]/g,'').trim()).join();return t==='Orbit,Orbit Awal,Orbit Tumbuh,Orbit Inti,Coaching,Networking,Komunitas,Kreator'&&document.querySelectorAll('#view .mk').length>8&&document.querySelector('#view').innerText.length<900}));
 for(const [l,i] of [['mikro',0],['menengah',1],['makro',2]]){await go(p,'beranda');await p.click(`[data-flv=${l}]`);await p.waitForTimeout(250);T('kumpulan materi '+l,await p.evaluate(i=>document.querySelectorAll('.matlist[aria-label^=Kumpulan] .mat').length===6&&document.querySelector('#view h1').innerText==='Materi '+JLV[i].t&&/dapat berubah sewaktu-waktu/.test(document.querySelector('#view .catatan:last-child').innerText)&&!!document.querySelector('.fondasi[href="#pelita"]')&&!!document.querySelector('.mat[href="#kelas"]'),i))}
 await p.click('[data-mat]');await p.waitForTimeout(250);T('materi terbuka',await p.evaluate(()=>!!document.querySelector('.tahap-hero')));await p.click('#back');await p.waitForTimeout(200);T('kembali ke level yang sama',(await p.evaluate(()=>document.querySelector('#view h1').innerText))==='Materi Orbit Inti');
 await p.click('#matInfo');await p.waitForTimeout(250);T('penjelasan level terlipat',await p.evaluate(()=>document.querySelector('#view h1').innerText==='Tentang level Orbit Inti'&&document.querySelectorAll('#view details').length>=7&&!document.querySelector('#view details[open]')));
 await p.click('#nvB');await p.waitForTimeout(250);T('tombol Kembali menjaga level',(await p.evaluate(()=>document.querySelector('#view h1').innerText))==='Materi Orbit Inti');
 for(const h of ['coaching','networking']){await go(p,'beranda');await p.click(`#view a[href="#${h}"]`);await p.waitForTimeout(250);T('Stage '+h,await p.evaluate(()=>document.querySelectorAll('.mat').length===3));await p.click('.mat');T('jadwal terbuka '+h,await p.evaluate(()=>/Coming soon/.test(document.querySelector('#modal').innerText)));await p.keyboard.press('Escape')}
 await go(p,'mulai');T('panduan memuat langkah awal, peta, tahap',await p.evaluate(()=>!!document.querySelector('.start')&&document.querySelectorAll('.onode').length>5&&/Coming soon/.test(document.querySelector('#view').textContent)));
 await go(p,'beranda');
 T('beranda tanpa kolom tulis',await p.evaluate(()=>!document.querySelector('#view textarea')));
 // tautan lama
 for(const h of ['circle','komunitas']){await go(p,h);T('tautan lama #'+h,(await p.evaluate(()=>document.querySelector('#view h1').innerText))==='Komunitas')}
 // daftar sekali
 await go(p,'jelajah');await p.click('#jNew');await p.fill('#spN','Uji Muda <b>X</b>');await p.fill('#spC','Tagline uji');
 await p.check('#modal [name=bid][value=hijau]');await p.check('#modal [name=bid][value=didik]');
 T('bidang maks 2',await p.evaluate(()=>document.querySelector('#modal [name=bid][value=tek]').disabled));
 await p.fill('#spK','Garut');await p.click('#modal details summary');await p.fill('#spKu','Relawan, Desain');await p.fill('#spBu','Pendanaan');
 await p.click('#spf button.primary');await p.waitForTimeout(500);
 T('masuk ruang sendiri',(await p.evaluate(()=>location.hash))==='#k');
 T('komunitas saya terisi',(await p.evaluate(()=>S.prog.kom))==='Uji Muda <b>X</b>');
 await go(p,'jelajah');await p.evaluate(()=>{S.jq='uji muda';render()});
 T('muncul sekali di direktori',(await p.evaluate(()=>[...document.querySelectorAll('.kcard .kname')].map(x=>x.innerText))).length===1);
 T('nama aman dari HTML',await p.evaluate(()=>!document.querySelector('.kname b')));
 await p.click('.kcard .kname');await p.click('#siProf');await p.waitForTimeout(300);
 const pr=await p.evaluate(()=>document.querySelector('#view').textContent);T('profil lengkap',/Relawan/.test(pr)&&/Pendanaan/.test(pr)&&/Garut/.test(pr)&&/Lingkungan/.test(pr),pr.slice(0,400));
 T('menu Komunitas tetap aktif di profil',await p.evaluate(()=>[...document.querySelectorAll('#nav a[aria-current]')].map(a=>a.getAttribute('href')).join()==='#jelajah'));
 await p.click('#back');await p.waitForTimeout(250);T('kembali ke Komunitas',(await p.evaluate(()=>location.hash))==='#jelajah');
 // nama sama ditolak
 await p.evaluate(()=>{S.jq='';render();openSpaceForm()});await p.fill('#spN','langkah hijau');await p.click('#spf button.primary');await p.waitForTimeout(200);
 T('nama ganda ditolak',/sudah terdaftar/.test(await toast(p)),await toast(p));await p.keyboard.press('Escape');
 // anchor gabung ruang contoh, tidak dobel
 const names=await p.evaluate(()=>komDir().map(x=>x.n.toLowerCase()));T('direktori tanpa nama ganda',new Set(names).size===names.length,names.filter((x,i)=>names.indexOf(x)!==i));
 T('semua komunitas lama tetap ada',await p.evaluate(()=>[...SPX,...CIRCLES.filter(c=>c.type==='komunitas')].every(x=>komDir().some(k=>k.n===x.n))));
 T('semua kreator tetap ada',await p.evaluate(()=>{S.jv='kre';render();return document.querySelectorAll('.kr').length===CIRCLES.filter(c=>c.type==='kreator').length}));
 // ikuti kreator + ajak kolaborasi → kabar
 await p.click('.kr [data-follow]');await p.waitForTimeout(150);T('ikuti kreator',await p.evaluate(()=>followIds().length===1));
 await p.click('.kr [data-circ]');await p.waitForTimeout(250);await p.click('#kolab');await p.fill('#kT','ZZKOLAB');await p.click('#kf2 button.primary');await p.waitForTimeout(300);
 await p.evaluate(()=>{S.jv='feed';location.hash='jelajah'});await p.waitForTimeout(300);T('ajakan muncul di Kabar',/ZZKOLAB/.test(await view(p)));
 // tulis kabar dengan topik, saring
 await p.fill('#jc-t','ZZKABAR');await p.selectOption('#jc-s','orbit');await p.selectOption('#jc-p','stage-1');await p.click('#jc button.primary');await p.waitForTimeout(250);
 await p.selectOption('#jTp','stage-1');await p.waitForTimeout(200);const kb=await view(p);T('saring topik',/ZZKABAR/.test(kb)&&!/ZZKOLAB/.test(kb));await p.selectOption('#jTp','');
 // gabung komunitas contoh → acaranya ada di halaman Acara
 await p.evaluate(async()=>{await joinSp('teman-mengaji')});await go(p,'acara');T('acara komunitas sendiri tampil',/Teman Belajar/.test(await view(p)));
 await p.evaluate(()=>setCur('teman-mengaji'));await p.waitForTimeout(250);
 for(const k of ['home','feed','diskusi','event','materi','cek','asesmen','feedback','anggota','tentang']){await p.evaluate(k=>{S.kt=k;render()},k);const m=(await view(p)).replace(/Lanjut sesi.*/g,'').match(LAMA);T('ruang tab '+k,!m,m&&m[0])}
 T('label tab unik',await p.evaluate(()=>{S.kt='feed';render();document.querySelector('#ktMore').click();const l=[...document.querySelectorAll('[data-kt3],#modal [data-ktg] b')].map(x=>x.innerText);closeModal();return new Set(l).size===l.length&&l.length===10}));
 await p.evaluate(()=>setCur('orbit'));
 // acara, asesmen, belajar
 await go(p,'acara');await p.click('#newEv');await p.fill('#eT','ZZACARA');await p.fill('#eO','Uji Muda <b>X</b>');await p.fill('#eD','2027-03-15');await p.click('#ef button.primary');await p.waitForTimeout(300);
 T('acara terbit',/ZZACARA/.test(await view(p)));T('acara tersambung ke komunitas',await p.evaluate(()=>circleEvents(allCircles().find(c=>/Uji Muda/.test(c.n))).length===1));
 await p.evaluate(()=>{const e=allEvents().find(x=>x.t==='ZZACARA');openAnyEvent(e.id)});await p.click('#modal [data-rs$="|going"]');await p.waitForTimeout(200);T('hadir',/1 orang hadir/.test(await p.evaluate(()=>document.querySelector('#modal').innerText)));await p.keyboard.press('Escape');
 await go(p,'jenjang');await p.click('.jbukti summary');await p.click('.jpath [data-js]');await p.waitForTimeout(200);const ps=await view(p);T('pertemuan sesuai konsep',/Misi 14 hari/.test(ps)&&!/120 menit|2 pekan|LAMA/.test(ps));
 await p.click('#view [data-om]');await p.waitForTimeout(300);T('pertemuan membuka modul',/#akademi/.test(await p.evaluate(()=>location.hash)));
 T('hitungan modul sama',await p.evaluate(()=>{S.ak={t:null};render();return /0\/18/.test(document.querySelector('#rail').innerText)}));
 // semua istilah di kamus bisa dibuka
 await go(p,'glosarium');T('kamus tanpa istilah ganda',await p.evaluate(()=>new Set(GLOSS.map(g=>g[1])).size===GLOSS.length&&GLOSS.every(g=>GCATS.includes(g[2]))&&[...document.querySelectorAll('.gcard')].length===GLOSS.length));
 T('istilah yang ditautkan ada artinya',await p.evaluate(()=>['klaster','anchor','lp','xp','rank','h',...Object.values(STT)].every(k=>GLOSS.some(g=>g[0]===k))));
 // muat ulang
 await p.reload();await p.waitForTimeout(800);T('tetap ada setelah dimuat ulang',await p.evaluate(()=>userSpaces().length===1&&S.prog.kom==='Uji Muda <b>X</b>'&&followIds().length===1&&S.posts.length>=2));
 T('tanpa galat',!errs.filter(e=>!/ERR_|Failed to load/.test(e)).length,errs);await b.close();
 // data lama v26.3
 {const {b,p,errs}=await start({vp:{width:390,height:844}});
 await p.addInitScript(()=>{const K=window.__seed;});
 await p.goto(URL);await p.waitForTimeout(500);
 await p.evaluate(()=>{local.communities=[{id:'c1',type:'komunitas',name:'Komunitas Lama',tag:'t',city:'Garut, Jawa Barat',bid:['didik'],desc:'d',basis:'Offline',since:'2020',size:'< 100 anggota',kuat:['a'],butuh:['b'],at:1,by:'me'},{id:'c2',type:'kreator',name:'Kreator Lama',tag:'t',city:'Solo',bid:['tek'],plat:'x',open:['y'],at:1,by:'me'}];local.posts=[{id:'p1',text:'KABARLAMA',space:'stage-2',kom:'Komunitas Lama',by:'me',at:1,likes:[]}];local.follows=['averrous','kak-nara'];local.msgs={circle:[{id:'m1',text:'PESANLAMA',by:'me',at:1}]};persistLocal();ls.set('v7spaces',[{id:'lama-ab12',n:'Ruang Lama',emo:'🌟',col:'#3A4590',cat:'Pendidikan',d:'x',pub:1,ch:['umum'],at:1}]);ls.set('v7joined',['orbit','aveuros','lama-ab12'])});
 await p.goto(URL+'#circle');await p.reload();await p.waitForTimeout(800);
 const d=await p.evaluate(()=>komDir().map(x=>x.n));T('data lama: profil & ruang tampil',d.includes('Komunitas Lama')&&d.includes('Ruang Lama')&&d.includes('Averrous'),d);
 await p.evaluate(()=>{S.jv='kre';render()});T('data lama: kreator',/Kreator Lama/.test(await view(p)));
 await p.evaluate(()=>{S.jv='feed';render()});T('data lama: kabar',/KABARLAMA/.test(await view(p)));
 await p.evaluate(()=>{S.chan='circle'});await go(p,'ruang');T('data lama: obrolan',/PESANLAMA/.test(await view(p)));
 await p.evaluate(()=>{const k=allCircles().find(c=>c.n==='Komunitas Lama');S.ci={open:k.id};location.hash='circle';render()});await p.waitForTimeout(250);T('data lama: buka profil',/Komunitas Lama/.test(await view(p)));
 await p.click('#moreBtn');T('menu HP lengkap, tanpa isi bilah bawah',await p.evaluate(()=>['ruang','profil','asesmen','mulai','glosarium','pembicara'].every(h=>document.querySelectorAll('#modal a[href="#'+h+'"]').length===1)&&['beranda','akademi','kelas','pelita','acara','jelajah'].every(h=>!document.querySelector('#modal a[href="#'+h+'"]'))&&['beranda','akademi','acara','jelajah'].every(h=>!!document.querySelector('#bottom a[href="#'+h+'"]'))));
 await p.keyboard.press('Escape');T('tanpa galat (data lama)',!errs.filter(e=>!/ERR_|Failed to load/.test(e)).length,errs);await b.close()}
 // tata letak
 for(const [w,s] of [[360,'dark'],[768,'light'],[1280,'dark']]){const {b,p,errs}=await start({vp:{width:w,height:800},scheme:s});await p.goto(URL);await p.waitForTimeout(500);const bad=[];
  for(const h of ['mulai','beranda','akademi','kelas','pelita','acara','jelajah','ruang','profil','asesmen','jenjang','coaching','networking','glosarium','pembicara','serambi']){await go(p,h);const o=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(o>1)bad.push(h+' '+o)}
  for(const jv of ['feed','kre']){await p.evaluate(j=>{S.jv=j;location.hash='jelajah';render()},jv);await p.waitForTimeout(150);const o=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(o>1)bad.push(jv+' '+o)}
  T('tata letak '+w+' '+s,!bad.length&&!errs.filter(e=>!/ERR_|Failed to load/.test(e)).length,[bad,errs]);await b.close()}
 console.log(`\n${ok} lulus, ${no} gagal`);process.exit(no?1:0)
})();
