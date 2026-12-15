const {start,URL}=require('./lib.js');
(async()=>{const {b,p}=await start({vp:{width:360,height:740}});await p.goto(URL);await p.waitForTimeout(1200);
for(const h of ['beranda','profil','jenjang','akademi']){await p.evaluate(h=>location.hash=h,h);await p.waitForTimeout(600);
 console.log('#'+h, await p.evaluate(()=>[...document.querySelectorAll('button,a[href],input,select,[role=button]')].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return {t:(e.getAttribute('aria-label')||e.innerText||e.tagName).trim().replace(/\s+/g,' ').slice(0,22),w:Math.round(r.width),h:Math.round(r.height)}}).filter(x=>x.w>0&&(x.h<32||x.w<32)).slice(0,10).map(x=>`${x.t}(${x.w}x${x.h})`).join(', ')));}
// Esc closes modal + focus return
await p.evaluate(()=>location.hash='acara');await p.waitForTimeout(500);
const btn=p.getByRole('button',{name:/Bikin event/}).first();await btn.focus();await p.keyboard.press('Enter');await p.waitForTimeout(400);
console.log('modal buka:',!!await p.$('#modal .dialog'),'fokus di dalam modal:',await p.evaluate(()=>!!document.activeElement.closest('#modal')));
for(let i=0;i<30;i++)await p.keyboard.press('Tab');
console.log('setelah 30x Tab fokus masih di modal (focus trap):',await p.evaluate(()=>!!document.activeElement.closest('#modal')));
await p.keyboard.press('Escape');await p.waitForTimeout(300);
console.log('Esc menutup modal:',!await p.$('#modal .dialog'),'fokus kembali ke:',await p.evaluate(()=>(document.activeElement.innerText||document.activeElement.tagName).trim().slice(0,25)));
// focus visible style
console.log('outline fokus tombol:',await p.evaluate(()=>{const b=document.querySelector('#view button');b.focus();const s=getComputedStyle(b);return s.outlineStyle+' '+s.outlineWidth+' '+s.boxShadow.slice(0,40)}));
console.log('lang:',await p.evaluate(()=>document.documentElement.lang),'reduced motion opsi ada:',await p.evaluate(()=>document.body.innerHTML.includes('rm')));
await b.close();})();
