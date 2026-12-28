const {start,URL}=require('./lib.js');
const P=k=>`<img src=x onerror=__x.${k}=1>`;
(async()=>{
  const {b,p,errs}=await start({vp:{width:1280,height:900}});
  await p.addInitScript(()=>{window.__x={}});
  await p.goto(URL); await p.waitForTimeout(1200);
  await p.locator('#spSwBtn:visible, #spSwM:visible').first().click(); await p.waitForTimeout(400);
  await p.getByRole('button',{name:'Tambah komunitas',exact:true}).click(); await p.waitForTimeout(500);
  await p.fill('#spN',P('nama')); await p.fill('#spC',P('bidang')); await p.fill('#spK',P('kota')); await p.fill('#spPv',P('prov')); await p.fill('#spD',P('tentang')); await p.fill('#spH',P('kanal')+', umum');
  await p.getByRole('button',{name:'Daftarkan',exact:true}).click(); await p.waitForTimeout(1500);
  const seen={};
  const rec=async(where)=>{const x=await p.evaluate(()=>Object.keys(window.__x));x.forEach(k=>{if(!seen[k]){seen[k]=where}});};
  await rec('#k awal');
  // click all tabs/buttons in community view
  const n=await p.evaluate(()=>[...document.querySelectorAll('#view button,#view [role=tab]')].filter(e=>e.offsetParent).length);
  for(let i=0;i<Math.min(n,40);i++){ await p.evaluate(i=>{document.querySelector('#modal')&&(document.querySelector('#modal').innerHTML='');if(location.hash!=='#k')location.hash='k';const el=[...document.querySelectorAll('#view button,#view [role=tab]')].filter(e=>e.offsetParent)[i];el&&el.click()},i); await p.waitForTimeout(350); await rec('#k tombol '+i); }
  for(const h of ['beranda','circle','jelajah','profil','acara','ruang','akademi']){ await p.evaluate(h=>location.hash=h,h); await p.waitForTimeout(500); await rec('#'+h);}
  await p.locator('#spSwBtn:visible, #spSwM:visible').first().click(); await p.waitForTimeout(500); await rec('modal ganti komunitas');
  console.log('FIELD -> pertama kali tereksekusi di:'); console.log(JSON.stringify(seen,null,1));
  console.log('pageerrors', errs.filter(e=>e.startsWith('PAGEERROR')).length);
  await b.close();
})();
