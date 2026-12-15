const {start,URL}=require('./lib.js');
(async()=>{const {b,p,errs}=await start({vp:{width:1280,height:900}});await p.goto(URL+'#acara');await p.waitForTimeout(1200);
console.log(await p.evaluate(()=>EVENTS.filter(e=>['PRE','FIN','M1','M7','M13','C1','C3','I3'].includes(e.c)).map(e=>e.c+' '+e.d+' '+e.t).join('\n')));
console.log(await p.evaluate(()=>COURSES.map(c=>c.t+' · '+c.sub).join('\n')));
await p.evaluate(()=>location.hash='glosarium');await p.waitForTimeout(500);
console.log('glos launching:',await p.evaluate(()=>document.body.innerText.includes('Launching Komunitas Naik Kelas')));
console.log('ERRS',errs.join('|'));await b.close();})();
