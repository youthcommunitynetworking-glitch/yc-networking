const {start,URL}=require('./lib.js');
const routes='mulai beranda akademi kelas acara circle ruang profil pembicara asesmen glosarium jelajah jenjang pelita riwayat'.split(' ');
(async()=>{
  const {b,p,errs}=await start({vp:{width:390,height:844}});
  await p.goto(URL); await p.waitForTimeout(1200);
  let total=0, dead=[];
  for(const r of routes){
    await p.evaluate(r=>{location.hash=r},r); await p.waitForTimeout(500);
    const n=await p.evaluate(()=>[...document.querySelectorAll('#view button, #view [role=button]')].filter(e=>e.offsetParent&&!e.disabled).length);
    let clicked=0;
    for(let i=0;i<Math.min(n,60);i++){
      errs.length=0;
      await p.evaluate(r=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());if(location.hash!=='#'+r)location.hash=r},r); await p.waitForTimeout(250);
      const info=await p.evaluate(i=>{const el=[...document.querySelectorAll('#view button, #view [role=button]')].filter(e=>e.offsetParent&&!e.disabled)[i]; if(!el) return null; el.scrollIntoView({block:'center'}); const before=document.body.innerHTML.length+location.hash; el.click(); return {label:(el.getAttribute('aria-label')||el.innerText||'').trim().replace(/\s+/g,' ').slice(0,40),before};},i);
      if(!info) break;
      await p.waitForTimeout(350);
      const after=await p.evaluate(()=>document.body.innerHTML.length+location.hash);
      clicked++; total++;
      if(errs.length) console.log(`#${r} [${info.label}] ERR: ${errs.join(' | ')}`);
      if(after===info.before) dead.push(`#${r} [${info.label}]`);
    }
    console.log(`#${r}: ${clicked}/${n} tombol diklik`);
  }
  console.log('TOTAL',total);
  console.log('NO VISIBLE CHANGE ('+dead.length+'):\n'+dead.join('\n'));
  console.log('LS keys', await p.evaluate(()=>Object.keys(localStorage)));
  await b.close();
})();
