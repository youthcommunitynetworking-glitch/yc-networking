const {start,URL}=require('./lib.js');
(async()=>{
  const {b,p,errs}=await start({vp:{width:1280,height:900}});
  await p.goto(URL+'#asesmen'); await p.waitForTimeout(1500);
  await p.locator('#view button:has-text("Level komunitasmu")').first().click(); await p.waitForTimeout(500);
  const groups=await p.evaluate(()=>{const g={};document.querySelectorAll('#view input[type=radio]').forEach(r=>{(g[r.name]=g[r.name]||[]).push(r.value)});return g});
  console.log('grup radio:',Object.keys(groups).length, JSON.stringify(Object.values(groups)[0]));
  // answer: all 3 except index 7 (finansial) =1  -> total 28
  const names=Object.keys(groups);
  for(let i=0;i<names.length;i++){ const val=(i===7)?'1':'3'; await p.evaluate(([n,v])=>{const r=[...document.querySelectorAll(`#view input[name="${n}"]`)].find(x=>x.value===v);r.click()},[names[i],val]); }
  await p.waitForTimeout(300);
  await p.evaluate(()=>{document.querySelector('#aSub').click()}); await p.waitForTimeout(800);
  const res=await p.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem('ycn:prog')||'{}').assess));
  console.log('tersimpan:',res);
  console.log('Hasil Cek Kesehatan:',await p.evaluate(()=>(document.querySelector('#view').innerText.match(/.{0,60}(Orbit Awal|Orbit Tumbuh|Orbit Inti).{0,80}/)||[''])[0].replace(/\n/g,' ')));
  await p.screenshot({path:'ases_res.png'});
  await p.evaluate(()=>location.hash='jenjang'); await p.waitForTimeout(800);
  console.log('Halaman Jenjang:',await p.evaluate(()=>document.querySelector('#view').innerText.slice(0,700).replace(/\n+/g,' / ')));
  await p.screenshot({path:'jenjang_res.png'});
  await p.evaluate(()=>location.hash='akademi'); await p.waitForTimeout(800);
  console.log('Akademi:',await p.evaluate(()=>(document.querySelector('#view').innerText.match(/.{0,80}(Orbit Awal|Orbit Tumbuh|Orbit Inti).{0,80}/)||[''])[0].replace(/\n/g,' ')));
  console.log('ERRS',errs.join('\n'));
  await b.close();
})();
