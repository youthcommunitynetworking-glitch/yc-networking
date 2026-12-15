const {start,URL}=require('./lib.js');
const routes='mulai beranda akademi kelas acara circle ruang profil pembicara asesmen glosarium jelajah jenjang pelita riwayat'.split(' ');
const bad=/\b(Orbit|YECON|Pelita|tangga|12 Challenge|Summit|webinar|Kurikulum Jenjang|Serambi|halaqah|muwashafat|M1[0-2]?\b)/gi;
(async()=>{
  const {b,p}=await start({vp:{width:1280,height:800}});
  await p.goto(URL); await p.waitForTimeout(1500);
  const fs=require('fs'); let all='';
  for(const r of routes){ await p.evaluate(r=>location.hash=r,r); await p.waitForTimeout(600);
    const t=await p.evaluate(()=>document.body.innerText+' '+[...document.querySelectorAll('[aria-label],[title],[placeholder]')].map(e=>(e.getAttribute('aria-label')||'')+' '+(e.title||'')+' '+(e.placeholder||'')).join(' '));
    all+=`\n=== ${r}\n`+t;
    const hits={}; (t.match(bad)||[]).forEach(h=>hits[h]=(hits[h]||0)+1);
    console.log(r, JSON.stringify(hits));
    for(const m of t.matchAll(/.{0,50}(Serambi|Pelita|webinar|Orbit|Summit|tangga).{0,50}/gi)) console.log('   ·',m[0].replace(/\n/g,' '));
  }
  fs.writeFileSync('alltext.txt',all);
  await b.close();
})();
