const {start,URL}=require('./lib.js');
const bad=/(Serambi|Modul Dasar|Coaching Clinic|halaqah|muwashafat|liqa\b|Orbit|Pelita|webinar|Akar\b|YECON|Summit|12 Challenge|Ikhwan|Akhwat|Kurikulum Jenjang|Modul Orbit|Tahap \d)/gi;
const routes='mulai beranda akademi kelas acara circle ruang profil pembicara asesmen glosarium jelajah jenjang pelita riwayat'.split(' ');
(async()=>{
  const {b,p}=await start({vp:{width:1280,height:900}});
  await p.goto(URL); await p.waitForTimeout(1200);
  const hits={};
  const grab=async(where)=>{const t=await p.evaluate(()=>document.body.innerText+' '+[...document.querySelectorAll('[aria-label],[title],[placeholder]')].map(e=>(e.getAttribute('aria-label')||'')+' '+(e.title||'')+' '+(e.placeholder||'')).join(' '));
    for(const m of t.matchAll(new RegExp('.{0,40}'+bad.source+'.{0,40}','gi'))){const k=m[0].replace(/\s+/g,' ');if(!hits[k])hits[k]=where;}};
  // create community to see space
  await p.locator('#spSwBtn:visible, #spSwM:visible').first().click(); await p.waitForTimeout(400);
  await p.getByRole('button',{name:'Tambah komunitas',exact:true}).click(); await p.waitForTimeout(400);
  await p.fill('#spN','Komunitas Uji'); await p.getByRole('button',{name:'Daftarkan',exact:true}).click(); await p.waitForTimeout(1200);
  await grab('#k');
  const routesAll=['k',...routes];
  for(const r of routesAll){
    await p.evaluate(r=>location.hash=r,r); await p.waitForTimeout(500); await grab('#'+r);
    const n=await p.evaluate(()=>[...document.querySelectorAll('#view button,#view [role=tab],#view a[href^="#"]')].filter(e=>e.offsetParent).length);
    for(let i=0;i<Math.min(n,45);i++){
      await p.evaluate(([r,i])=>{const m=document.querySelector('#modal');if(m)m.innerHTML='';if(location.hash!=='#'+r)location.hash=r;const el=[...document.querySelectorAll('#view button,#view [role=tab],#view a[href^="#"]')].filter(e=>e.offsetParent)[i];el&&el.click()},[r,i]); await p.waitForTimeout(250); await grab('#'+r+' klik '+i);
    }
  }
  for(const [k,v] of Object.entries(hits)) console.log(v.padEnd(18),'|',k);
  await b.close();
})();
