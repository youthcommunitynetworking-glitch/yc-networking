const {start,URL}=require('./lib.js');
const routes='mulai beranda akademi kelas acara circle ruang profil pembicara asesmen glosarium jelajah jenjang pelita serambi riwayat'.split(' ');
const vps={'360':{width:360,height:740},'768':{width:768,height:1024},'1280':{width:1280,height:800}};
(async()=>{
 for(const [vn,vp] of Object.entries(vps)) for(const scheme of ['light','dark']){
  const {b,p,errs}=await start({vp,scheme});
  await p.goto(URL); await p.waitForTimeout(1500);
  if(scheme==='dark') await p.evaluate(()=>{document.documentElement.setAttribute('data-th','dark')});
  for(const r of routes){
    errs.length=0;
    await p.evaluate(r=>location.hash=r,r); await p.waitForTimeout(700);
    const m=await p.evaluate(()=>{
      const de=document.documentElement;
      const over=de.scrollWidth-de.clientWidth;
      const wide=[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return e.offsetParent&&r.width>0&&(r.right>de.clientWidth+1)&&getComputedStyle(e).position!=='fixed'}).slice(0,3).map(e=>e.tagName+'.'+(e.className+'').slice(0,30));
      const ints=[...document.querySelectorAll('button,a[href],input,select,textarea,[role=button],[tabindex="0"]')].filter(e=>e.offsetParent);
      const small=ints.filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&(r.width<24||r.height<24)}).length;
      const under44=ints.filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&(r.width<44&&r.height<44)}).length;
      const noname=ints.filter(e=>!(e.getAttribute('aria-label')||e.innerText.trim()||e.title||e.placeholder||e.getAttribute('aria-labelledby')||(e.labels&&e.labels.length)||e.querySelector('img[alt]:not([alt=""])'))).map(e=>e.tagName+'#'+(e.id||'')+'.'+(e.className+'').slice(0,25)).slice(0,4);
      const imgs=[...document.querySelectorAll('img')].filter(i=>i.offsetParent&&!i.hasAttribute('alt')).length;
      const view=document.querySelector('#view')||document.body;
      return {over,wide,small,under44,noname,imgs,len:view.innerText.length,h1:(document.querySelector('#view h1,#view h2')||{}).innerText};
    });
    console.log(`${vn} ${scheme} #${r} over=${m.over} small<24=${m.small} <44=${m.under44} imgNoAlt=${m.imgs} txt=${m.len} h=${(m.h1||'').slice(0,30)} ${m.wide.length?'WIDE:'+m.wide:''} ${m.noname.length?'NONAME:'+m.noname:''} ${errs.length?'ERR:'+errs.join(' || '):''}`);
    if(vn==='360') await p.screenshot({path:`r_${vn}_${scheme}_${r}.png`});
  }
  await b.close();
 }
})();
