const {start,URL}=require('./lib.js');
const X='<img src=x onerror="window.__xss=(window.__xss||0)+1">';
const toast=p=>p.evaluate(()=>{const t=document.querySelector('#toast');return t&&!t.hidden?t.innerText:''});
const modalTxt=p=>p.evaluate(()=>{const m=document.querySelector('#modal .dialog');return m?m.innerText.replace(/\n+/g,' / ').slice(0,300):'(modal tertutup)'});
async function openEv(p){await p.evaluate(()=>location.hash='acara');await p.waitForTimeout(400);await p.getByRole('button',{name:/Bikin event/}).first().click();await p.waitForTimeout(400);}
(async()=>{
  const {b,p,errs}=await start();
  await p.goto(URL); await p.waitForTimeout(1200);
  // 1 empty submit
  await openEv(p);
  await p.getByRole('button',{name:'Terbitkan event'}).click(); await p.waitForTimeout(500);
  console.log('T1 kosong -> toast:',await toast(p),'| validity:',await p.evaluate(()=>document.querySelector('#eT')&&document.querySelector('#eT').validationMessage),'| modal masih terbuka:',!!await p.$('#modal .dialog'));
  // 2 uploads
  for(const f of ['text.jpg','fake.png','real.svg','anim.gif','big.jpg','ok.webp','ok.png']){
    errs.length=0;
    try{ await p.setInputFiles('#ePost',__dirname+'/img/'+f);}catch(e){console.log('setfile err',e.message.slice(0,80))}
    await p.waitForTimeout(f==='big.jpg'?4000:1200);
    const st=await p.evaluate(()=>{const m=document.querySelector('#modal .dialog');const img=m&&m.querySelector('img[src^="data:"]');return {img:img?img.src.slice(0,30)+' len='+img.src.length:'none', note:m?[...m.querySelectorAll('.err,.hint,.muted,small,[role=alert],.note')].map(e=>e.innerText).filter(Boolean).join(' # ').slice(0,250):''}});
    console.log(`T2 upload ${f}: toast="${await toast(p)}" preview=${st.img} ${errs.length?'ERR '+errs.join('|'):''}`);
    console.log('    notes:',st.note);
  }
  // 3 XSS + emoji, past date
  await p.fill('#eT', X+' 🎉🔥'); await p.fill('#eO','Komunitas <b>Uji</b> 😀'); await p.fill('#eD','2020-01-01'); await p.fill('#eS','19:30');
  await p.fill('#eP','Zoom'); await p.fill('#eF','Gratis'); await p.fill('#eX','<script>window.__xss=99</script> deskripsi "kutip" \'tunggal\' & ampersand');
  await p.getByRole('button',{name:'Terbitkan event'}).click(); await p.waitForTimeout(800);
  console.log('T3 tanggal lampau -> toast:',await toast(p),'| modal:',await modalTxt(p));
  await p.fill('#eD','2027-03-15').catch(()=>{});
  if(await p.$('#modal .dialog #eT')){ await p.getByRole('button',{name:'Terbitkan event'}).click(); await p.waitForTimeout(800); }
  console.log('T3b tanggal depan -> toast:',await toast(p));
  await p.evaluate(()=>location.hash='acara'); await p.waitForTimeout(600);
  const found=await p.evaluate(()=>document.body.innerHTML.includes('onerror=')?'RAW HTML MASUK DOM':'aman: '+(document.body.innerText.includes('<img src=x')?'teks ter-escape tampil':'judul tidak terlihat'));
  console.log('T4 xss di daftar:',found,'__xss=',await p.evaluate(()=>window.__xss));
  await p.screenshot({path:'ev_list.png'});
  const evcard=p.getByText('🎉🔥').first(); if(await evcard.count()){ await evcard.click(); await p.waitForTimeout(700); await p.screenshot({path:'ev_detail.png'}); console.log('T5 detail:',(await modalTxt(p)).slice(0,300),'__xss=',await p.evaluate(()=>window.__xss));}
  // persistence
  await p.reload(); await p.waitForTimeout(1500); await p.evaluate(()=>location.hash='acara'); await p.waitForTimeout(700);
  console.log('T6 setelah reload event masih ada:',await p.evaluate(()=>document.body.innerText.includes('🎉🔥')),' poster custom:',await p.evaluate(()=>[...document.querySelectorAll('img[src^="data:image/jpeg"]')].length));
  console.log('LS sizes',await p.evaluate(()=>Object.keys(localStorage).map(k=>k+':'+localStorage[k].length).join(' ')));
  console.log('ERRS',errs.join('\n'));
  await b.close();
})();
