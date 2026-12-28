// Tekan semua tombol tiap halaman: cari galat, tombol mati, dan istilah lama. Pakai: node tombol.js [halaman,halaman]
const {start,URL}=require('./lib.js');
const LAMA=/\bcircles?\b|\bfollow|jenjang|jelajah|linimasa|\brank\b|toolkit|feedback|\bpain\b|\bgain\b|\bevents?\b|glosarium|headliner|klaster|cek kesehatan|kelas live|assalam|alhamdu|dakwah|kajian|keislaman|amalan|masjid|ukhuwah|learning point|undefined|\bNaN\b|\[object|segmen\b|engagement|post-test|pre-test|\bLP\b|tahap [1-5]\b|120 menit|\bkanal\b/ig;
const OKE=/Good Circle|berbasis kajian & karya/g;
const routes=(process.argv[2]||'mulai,beranda,akademi,kelas,acara,ruang,profil,pembicara,asesmen,glosarium,jelajah,jelajah:feed,jelajah:kre,jenjang,coaching,networking,serambi,riwayat,k').split(',');
(async()=>{const {b,p,errs}=await start({vp:{width:390,height:844}});await p.goto(URL);await p.waitForTimeout(600);
 await p.evaluate(()=>{document.documentElement.insertAdjacentHTML('beforeend','<style>*{animation:none!important;transition:none!important}</style>');window.open=()=>null});
 const hit={},dead=[];let n=0;const S0='#view button,#view [role=button],#view a[href^="#"],#view .mtop button';
 for(const r of routes){const reset=()=>p.evaluate(r=>{closeModal();document.querySelector('#toast').innerHTML='';ls.set('startHide',0);Object.assign(S,{jv:r.split(':')[1]||'kom',jk:'all',jq:'',jbid:'',jtp:'',jt:'semua',jlvf:'all',ev:null});S.ak={t:null,ep:null,quiz:false,mod:null};S.jj={open:null};S.asm='ring';S.kt='feed';S.k={course:null,lesson:null};S.ci={open:null};if(r==='k'){local7.joined=['orbit','langkah-hijau'];ls.set('cur','langkah-hijau')}else ls.set('cur','orbit');const h='#'+r.split(':')[0];if(location.hash!==h)location.hash=h;render()},r);
  await reset();await p.waitForTimeout(150);const c=await p.evaluate(q=>[...document.querySelectorAll(q)].filter(e=>e.offsetParent&&!e.disabled).length,S0);
  for(let i=-1;i<Math.min(c,70);i++){errs.length=0;await reset();await p.waitForTimeout(25);
   const lb=i<0?'(awal)':await p.evaluate(([q,i])=>{const e=[...document.querySelectorAll(q)].filter(e=>e.offsetParent&&!e.disabled)[i];if(!e)return '';window.__b=document.body.innerHTML+location.hash;const l=(e.getAttribute('aria-label')||e.innerText).trim().replace(/\s+/g,' ').slice(0,40);e.click();return l+(e.getAttribute('aria-pressed')==='true'||e.getAttribute('aria-selected')==='true'||e.getAttribute('href')===location.hash?' *':'')},[S0,i]);
   await p.waitForTimeout(70);n++;
   const t=await p.evaluate(()=>['#view','#modal','#nav','#bottom','#rail','#toast'].map(q=>(document.querySelector(q)||{}).innerText||'').join('\n')+[...document.querySelectorAll('[aria-label],[placeholder],[title]')].map(e=>[e.getAttribute('aria-label'),e.placeholder,e.title].join(' ')).join('\n'));
   for(const m of t.replace(OKE,'').matchAll(LAMA)){const k=t.replace(OKE,'').slice(Math.max(0,m.index-35),m.index+35).replace(/\s+/g,' ');hit[k]=hit[k]||`#${r} [${lb}]`}
   const e=errs.filter(x=>!/ERR_|Failed to load/.test(x));if(e.length)console.log('GALAT',r,lb,e[0]);
   if(i>=0&&!/\*$/.test(lb)&&await p.evaluate(()=>window.__b===document.body.innerHTML+location.hash))dead.push(r+': '+lb)}}
 console.log(n+' tombol ditekan');console.log('MATI:',dead.join(' | ')||'-');for(const [k,v] of Object.entries(hit))console.log('ISTILAH',v,'|',k);await b.close()})();
