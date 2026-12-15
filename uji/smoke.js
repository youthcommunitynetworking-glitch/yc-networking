const {start,URL}=require('./lib.js');
(async()=>{
  const {b,p,errs}=await start();
  const t0=Date.now();
  await p.goto(URL,{waitUntil:'load'}); 
  console.log('load ms',Date.now()-t0);
  await p.waitForTimeout(2500);
  console.log('hash',await p.evaluate(()=>location.hash), 'mode', await p.evaluate(()=>window.S&&S.mode));
  await p.screenshot({path:'s_mulai.png',fullPage:false});
  const txt=await p.evaluate(()=>document.body.innerText.slice(0,1500));
  console.log(txt);
  const btns=await p.evaluate(()=>[...document.querySelectorAll('button,a,input,select,textarea,[role=button]')].filter(e=>e.offsetParent).map(e=>e.tagName+'|'+(e.getAttribute('aria-label')||e.innerText||e.placeholder||e.name||'').trim().slice(0,40)+'|'+(e.getAttribute('href')||'')).slice(0,80));
  console.log(btns.join('\n'));
  console.log('ERRS\n'+errs.join('\n'));
  await b.close();
})();
