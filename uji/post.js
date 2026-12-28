const {start,URL}=require('./lib.js');
(async()=>{
  const {b,p,errs}=await start({vp:{width:1280,height:900}});
  await p.addInitScript(()=>{window.__x={}});
  await p.goto(URL); await p.waitForTimeout(1200);
  await p.evaluate(()=>openProfile()).catch(e=>console.log('openProfile n/a',e.message.slice(0,60)));
  await p.waitForTimeout(300);
  if(await p.$('#pfK')){await p.fill('#pfK','<img src=x onerror=__x.kom=1>'); await p.locator('#pf button.primary').click(); await p.waitForTimeout(500);}
  for(const h of ['beranda','jelajah','ruang','profil']){await p.evaluate(h=>{S.jv='feed';location.hash=h},h);await p.waitForTimeout(500);
    if(await p.$('#jc-t:visible')){await p.fill('#jc-t','<img src=x onerror=__x.post=1> ZZPOST');await p.click('#jc button.primary');await p.waitForTimeout(500);}
    if(h==='ruang'){await p.fill('#chatIn','hai ZZC');await p.press('#chatIn','Enter');await p.waitForTimeout(400);}
  }
  for(const h of ['beranda','jelajah','ruang','circle']){await p.evaluate(h=>location.hash=h,h);await p.waitForTimeout(500);}
  console.log('tereksekusi:',await p.evaluate(()=>JSON.stringify(window.__x)),'post tampil:',await p.evaluate(()=>{location.hash='jelajah';return 1}));
  await p.waitForTimeout(500); console.log('ZZPOST di jelajah:',await p.evaluate(()=>document.body.innerText.includes('ZZPOST')));
  await b.close();
})();
