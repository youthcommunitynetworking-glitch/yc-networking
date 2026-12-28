const {start,URL}=require('./lib.js');
(async()=>{
  const {b,p,errs}=await start({vp:{width:1280,height:900}});
  await p.goto(URL+'#mulai'); await p.waitForTimeout(1200);
  await p.getByRole('button',{name:'Mulai sekarang'}).click(); await p.waitForTimeout(800);
  const btns=await p.evaluate(()=>[...document.querySelectorAll('#view button')].filter(e=>e.offsetParent).map(e=>`${e.disabled?'[DIS]':''}${e.getAttribute('aria-disabled')==='true'?'[ARIA-DIS]':''}${(e.getAttribute('aria-label')||e.innerText).trim().replace(/\s+/g,' ').slice(0,40)}`).join(' | '));
  console.log(btns);
  const full=await p.evaluate(()=>document.querySelector('#view').innerText);
  const i=full.search(/paham|Selesai|selesai/); console.log('ctx:',full.slice(Math.max(0,i-300),i+300).replace(/\n+/g,' / '));
  console.log('XP awal',await p.evaluate(()=>JSON.parse(localStorage.getItem('ycn:prog')||'{}').xp));
  // try clicking any 'paham'/'selesai' control
  const r=await p.evaluate(()=>{const el=[...document.querySelectorAll('#view button,#view input[type=checkbox]')].find(e=>/paham|selesai|Tandai/i.test(e.innerText||e.getAttribute('aria-label')||''));if(!el)return 'tidak ada kontrol';const d=el.disabled;el.click();return 'klik '+(el.innerText||'').trim().slice(0,30)+' disabled='+d});
  await p.waitForTimeout(500); console.log(r,'toast:',await p.evaluate(()=>{const t=document.querySelector('#toast');return t&&!t.hidden?t.innerText:''}));
  console.log('XP setelah',await p.evaluate(()=>JSON.parse(localStorage.getItem('ycn:prog')||'{}').xp));
  await p.screenshot({path:'les.png',fullPage:false});
  console.log('ERRS',errs.join('\n'));
  await b.close();
})();
