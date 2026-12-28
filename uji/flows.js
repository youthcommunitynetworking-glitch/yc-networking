const {start,URL}=require('./lib.js');
const X='<img src=x onerror="window.__xss=(window.__xss||0)+1">';
const toast=p=>p.evaluate(()=>{const t=document.querySelector('#toast');return t&&!t.hidden?t.innerText:''});
const injected=p=>p.evaluate(()=>[...document.querySelectorAll('#view img[src="x"], #modal img[src="x"], #view script, #view b')].filter(e=>/x$/.test(e.getAttribute('src')||'')||e.tagName==='SCRIPT').length);
(async()=>{
  const {b,p,errs}=await start();
  await p.goto(URL); await p.waitForTimeout(1200);
  // EVENT with poster, check in-session
  await p.evaluate(()=>location.hash='acara');await p.waitForTimeout(400);
  await p.getByRole('button',{name:/Bikin acara/}).first().click();await p.waitForTimeout(400);
  await p.setInputFiles('#ePost',__dirname+'/img/ok.png'); await p.waitForTimeout(1200);
  await p.fill('#eT', X+' ZZEVENT'); await p.fill('#eO','Uji <b>Bold</b>'); await p.fill('#eD','2027-03-15');
  await p.fill('#eX','<script>window.__xss=99</script>');
  await p.getByRole('button',{name:'Terbitkan acara'}).click(); await p.waitForTimeout(800);
  console.log('E1 toast:',await toast(p));
  await p.evaluate(()=>location.hash='acara'); await p.waitForTimeout(600);
  console.log('E2 injected nodes:',await injected(p),'__xss',await p.evaluate(()=>window.__xss),'judul tampil sbg teks:',await p.evaluate(()=>document.querySelector('#view').innerText.includes('<img src=x')));
  const card=await p.evaluate(()=>{const el=[...document.querySelectorAll('#view button,#view a')].find(e=>e.innerText.includes('ZZEVENT'));if(!el)return 'kartu tidak ketemu';el.scrollIntoView({block:'center'});return {poster:!!el.querySelector('img[src^="data:image/jpeg"]'),txt:el.innerText.slice(0,120)}});
  console.log('E3 kartu event:',JSON.stringify(card));
  await p.screenshot({path:'ev_card.png'});
  await p.evaluate(()=>{const el=[...document.querySelectorAll('#view button,#view a')].find(e=>e.innerText.includes('ZZEVENT'));el&&el.click()}); await p.waitForTimeout(700);
  await p.screenshot({path:'ev_detail.png'});
  console.log('E4 detail injected:',await injected(p),'__xss',await p.evaluate(()=>window.__xss), 'hash',await p.evaluate(()=>location.hash));
  // CHAT
  await p.evaluate(()=>location.hash='ruang'); await p.waitForTimeout(500);
  await p.click('text=Kirim'); await p.waitForTimeout(300); console.log('C1 kirim kosong toast:',await toast(p));
  await p.fill('#chatIn','   '); await p.press('#chatIn','Enter'); await p.waitForTimeout(300);
  console.log('C2 spasi saja -> pesan muncul?',await p.evaluate(()=>!document.querySelector('#view').innerText.includes('Belum ada pesan')));
  await p.fill('#chatIn',X+' halo 👋🏽 ZZCHAT'); await p.press('#chatIn','Enter'); await p.waitForTimeout(500);
  await p.fill('#chatIn','a'.repeat(1200)); console.log('C3 panjang input setelah isi 1200 char:',await p.evaluate(()=>document.querySelector('#chatIn').value.length));
  await p.press('#chatIn','Enter'); await p.waitForTimeout(500);
  console.log('C4 chat injected:',await injected(p),'__xss',await p.evaluate(()=>window.__xss),'pesan tampil:',await p.evaluate(()=>document.querySelector('#view').innerText.includes('ZZCHAT')));
  console.log('C5 overflow horizontal setelah pesan panjang:',await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth));
  await p.screenshot({path:'chat.png'});
  // KOMUNITAS
  await p.getByRole('button',{name:/Ganti peran atau komunitas/}).click(); await p.waitForTimeout(400);
  await p.getByRole('button',{name:'Tambah komunitas',exact:true}).click(); await p.waitForTimeout(500);
  const fields=await p.evaluate(()=>[...document.querySelectorAll('#modal input,#modal select,#modal textarea')].map(e=>`${e.tagName}[${e.type}]#${e.id} max=${e.maxLength} req=${e.required} lbl=${(e.closest('label')||{}).innerText?.split('\n')[0]}`).join('\n'));
  console.log('K0 fields:\n'+fields);
  await p.screenshot({path:'kom_form.png'});
  const sub=await p.evaluate(()=>{const f=document.querySelector('#modal form');return f?[...f.querySelectorAll('button')].map(b=>b.innerText).join('|'):'no form'}); console.log('K0 btns',sub);
  // fill text inputs with XSS
  await p.evaluate((X)=>{document.querySelectorAll('#modal input[type=text],#modal textarea').forEach((e,i)=>{e.value=(i===0?X+' ZZKOM':'isi <i>uji</i> '+i)})},X);
  await p.evaluate(()=>{const s=document.querySelectorAll('#modal select');s.forEach(x=>{if(x.options.length>1)x.selectedIndex=1})});
  const fid=await p.evaluate(()=>{const f=document.querySelector('#modal input[type=file]');return f&&f.id}); if(fid) {await p.setInputFiles('#'+fid,__dirname+'/img/ok.png'); await p.waitForTimeout(1200);}
  await p.evaluate(()=>{const f=document.querySelector('#modal form');f.requestSubmit()}); await p.waitForTimeout(900);
  console.log('K1 toast:',await toast(p),'| modal:',await p.evaluate(()=>{const m=document.querySelector('#modal .dialog');return m?m.innerText.slice(0,200).replace(/\n/g,' / '):'tertutup'}),'hash',await p.evaluate(()=>location.hash));
  await p.waitForTimeout(600);
  console.log('K2 injected:',await injected(p),'__xss',await p.evaluate(()=>window.__xss));
  await p.screenshot({path:'kom_after.png'});
  await p.evaluate(()=>location.hash='jelajah'); await p.waitForTimeout(600);
  console.log('K3 di circle:',await p.evaluate(()=>document.querySelector('#view').innerText.includes('ZZKOM')),'injected',await injected(p),'__xss',await p.evaluate(()=>window.__xss));
  // RELOAD
  await p.reload(); await p.waitForTimeout(1500);
  const after=await p.evaluate(async()=>{const r={};for(const h of ['acara','ruang','jelajah']){location.hash=h;await new Promise(x=>setTimeout(x,500));r[h]=document.querySelector('#view').innerText.match(/ZZ(EVENT|CHAT|KOM)/g)}return r});
  console.log('R1 setelah reload:',JSON.stringify(after));
  console.log('ERRS',errs.join('\n'));
  await b.close();
})();
