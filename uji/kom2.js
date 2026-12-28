const {start,URL}=require('./lib.js');
const X='<img src=x onerror=__xss=1>';
(async()=>{
  const {b,p,errs}=await start();
  await p.goto(URL); await p.waitForTimeout(1200);
  await p.getByRole('button',{name:/Ganti peran atau komunitas/}).click(); await p.waitForTimeout(400);
  await p.getByRole('button',{name:'Tambah komunitas',exact:true}).click(); await p.waitForTimeout(500);
  await p.fill('#spN',X); await p.fill('#spK','Bandung');
  await p.getByRole('button',{name:'Daftarkan',exact:true}).click(); await p.waitForTimeout(1500);
  console.log('__xss setelah buat komunitas =',await p.evaluate(()=>window.__xss));
  console.log('lokasi injeksi:',await p.evaluate(()=>[...document.querySelectorAll('img[src="x"]')].map(i=>{let e=i.parentElement,path=[];for(let k=0;k<4&&e;k++){path.push(e.tagName+'.'+(e.className+'').split(' ')[0]+(e.id?'#'+e.id:''));e=e.parentElement}return path.join(' < ')}).join('\n')));
  await p.screenshot({path:'xss_kom.png'});
  // other routes where community name shows
  for(const h of ['beranda','circle','jelajah','profil']){ await p.evaluate(h=>{window.__xss=0;location.hash=h},h); await p.waitForTimeout(600); console.log(h,'__xss=',await p.evaluate(()=>window.__xss),'img x:',await p.evaluate(()=>document.querySelectorAll('img[src="x"]').length)); }
  await p.getByRole('button',{name:/Ganti peran atau komunitas/}).click(); await p.waitForTimeout(500);
  console.log('modal ganti komunitas img x:',await p.evaluate(()=>document.querySelectorAll('#modal img[src="x"]').length));
  await b.close();
})();
