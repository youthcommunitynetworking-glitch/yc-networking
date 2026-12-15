import sys
src,dst=sys.argv[1],sys.argv[2]
s=open(src,encoding='utf-8').read()
def R(old,new,n=1,label=''):
    global s
    c=s.count(old)
    if c!=n: sys.exit(f'GAGAL [{label}]: ditemukan {c}x, harap {n}x')
    s=s.replace(old,new); print(f'ok {label} ({c}x)')

# BUG-01 XSS: escape route labels in nav and menu sheet
R("return `<a href=\"#${id}\" ${r===id?'aria-current=\"page\"':''}>${ico(i)}${l}${id==='akademi'",
  "return `<a href=\"#${id}\" ${r===id?'aria-current=\"page\"':''}>${ico(i)}${esc(l)}${id==='akademi'",1,'B01 nav')
R("data-close ${r===id?'aria-current=\"page\"':''}>${ico(i)}${l}</a>`",
  "data-close ${r===id?'aria-current=\"page\"':''}>${ico(i)}${esc(l)}</a>`",1,'B01 menu')

# BUG-02 jenjang pakai klaster terkoreksi
R("function myLevel(){const a=S.prog.assess;return a?jLevelOf(a.total):null}",
  "function myLevel(){const a=S.prog.assess;if(!a)return null;const c=String(a.cl||'').toLowerCase();return ['mikro','menengah','makro'].includes(c)?c:jLevelOf(a.total)}",1,'B02')

# BUG-03 mode lokal: simpan di perangkat
R("const local={posts:[],communities:[],recordings:[],msgs:{},rsvp:{e:{}},follows:[],cevents:[]};",
  "const local=Object.assign({posts:[],communities:[],recordings:[],msgs:{},rsvp:{e:{}},follows:[],cevents:[]},ls.get('local',{}));\nfunction persistLocal(){if(S.mode!=='live')ls.set('local',local)}",1,'B03 init')
R(" if(coll.startsWith('chat/')){const ch=coll.split('/')[1];(local.msgs[ch]=local.msgs[ch]||[]).push(row);S.msgs[ch]=local.msgs[ch]}else{local[coll].unshift(row);S[coll]=local[coll]}\n}",
  " if(coll.startsWith('chat/')){const ch=coll.split('/')[1];(local.msgs[ch]=local.msgs[ch]||[]).push(row);S.msgs[ch]=local.msgs[ch]}else{(local[coll]=local[coll]||[]).unshift(row);S[coll]=local[coll]}\n persistLocal();\n}",1,'B03 save')
R("function goLocal(){if(S.mode==='live')return;S.mode='local';S.myId=null;render()}",
  "function goLocal(){if(S.mode==='live')return;S.mode='local';S.myId=null;\n ['posts','communities','recordings','cevents'].forEach(k=>{if(local[k]&&local[k].length)S[k]=local[k]});S.msgs=Object.assign(S.msgs||{},local.msgs);\n if(!S._lpInt){S._lpInt=setInterval(persistLocal,4000);addEventListener('pagehide',persistLocal);document.addEventListener('visibilitychange',persistLocal)}\n render()}",1,'B03 goLocal')

# BUG-04 tanggal event tidak boleh lampau
R('<label>Tanggal<input type="date" id="eD" required></label>',
  '<label>Tanggal<input type="date" id="eD" required min="${new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10)}"></label>',1,'B04 min')
R("$('#ef').onsubmit=async ev=>{ev.preventDefault();",
  "$('#ef').onsubmit=async ev=>{ev.preventDefault();if($('#eD').min&&$('#eD').value<$('#eD').min){toast('Tanggalnya sudah lewat. Pilih hari ini atau setelahnya ya');$('#eD').focus();return}",1,'B04 cek')

# BUG-06 toast sesuai poster
R("try{await save('cevents',doc);closeModal();render();toast('Event terbit dengan poster otomatis 🎉')}catch(x){}};",
  "try{await save('cevents',doc);closeModal();render();toast(doc.poster?'Event terbit dengan postermu 🎉':'Event terbit dengan poster otomatis 🎉')}catch(x){}};",1,'B06')

# BUG-07 penyebut kuis
R("Kuis tahap lulus</span><b>${TAHAP.filter(quizPassed).length}/5</b>",
  "Kuis pertemuan lulus</span><b>${TAHAP.filter(quizPassed).length}/${TAHAP.filter(T=>T.lv!=='akar'&&T.lv!=='serambi').length}</b>",1,'B07 riwayat')
R("tq+'/5','tahap lulus · '+Object.keys(G().mcek||{}).length+'/7 modul dicek'",
  "tq+'/'+TAHAP.filter(T=>T.lv!=='akar'&&T.lv!=='serambi').length,'kuis pertemuan lulus · '+Object.keys(G().mcek||{}).length+' modul dicek'",1,'B07 asesmen')

# BUG-08 nama gaya poster
R("const TPL={orbit:",
  "const TPL_NAMA={orbit:'Navy',teal:'Teal',sunset:'Senja',paper:'Krem'};\nconst TPL={orbit:",1,'B08 map')
R("<span style=\"background:linear-gradient(135deg,${c[0]} 60%,${c[1]} 60%)\"></span>${k}</label>`",
  "<span style=\"background:linear-gradient(135deg,${c[0]} 60%,${c[1]} 60%)\"></span>${TPL_NAMA[k]||k}</label>`",1,'B08 label')

# BUG-05 focus trap modal
R("document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#gpop')){closePop(true);return}closeModal()}});",
  "document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#gpop')){closePop(true);return}closeModal()}\n if(e.key==='Tab'){const d=$('#modal .dialog');if(!d)return;const f=[...d.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex=\"-1\"])')].filter(x=>x.offsetParent!==null);if(!f.length)return;const a=f[0],z=f[f.length-1];\n  if(!d.contains(document.activeElement)){e.preventDefault();a.focus();return}\n  if(e.shiftKey&&(document.activeElement===a||document.activeElement===d.querySelector('h2'))){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});",1,'B05')

# BUG-10 umpan balik kirim pesan kosong
R("async function sendMsg(){const i=$('#chatIn'),t=i.value.trim();if(!t)return;",
  "async function sendMsg(){const i=$('#chatIn'),t=i.value.trim();if(!t){toast('Tulis pesannya dulu ya ✍️');i.focus();return}",1,'B10')

# BUG-11 teks buka tahap
R("Konfirmasi paham, lulus kuis, tahap berikutnya kebuka.","Konfirmasi paham, lulus kuis, pertemuan tercatat tuntas.",1,'B11 panduan')
R("<b>Lulus kuis</b><small>Minimal 4 dari 5, tahap berikutnya kebuka.</small>","<b>Lulus kuis</b><small>Minimal 4 dari 5, pertemuan tercatat tuntas.</small>",1,'B11 mulai')

# UX: toast lebih lama, bisa dibaca
R("tt=setTimeout(()=>el.hidden=true,3200)","tt=setTimeout(()=>el.hidden=true,Math.max(3200,Math.min(7000,t.length*70)))",1,'UX toast')

# UX CSS (dipasang paling akhir agar menang)
css="""
/* ===== v26.2 · kenyamanan pakai ===== */
.rk-stats .btn,.btn.sm{min-height:40px}
@media (pointer:coarse){.btn,.btn.sm,.chip,.chan-chip,.rk-stats .btn{min-height:44px}.term,[data-term]{padding:2px 3px}}
.rk-stats [data-term],.rk-meta [data-term]{display:inline-block;min-width:24px;min-height:24px;line-height:24px;text-align:center}
.chans{align-items:stretch}
@media (max-width:760px){.chans{align-items:center}.chans button{align-self:center}.chat{grid-template-rows:auto minmax(0,1fr)}}
input:invalid:not(:placeholder-shown):not(:focus){border-color:var(--orange)}
.dialog .card{scroll-padding:16px}
@media (prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}
"""
R("</style>",css+"</style>",1,'UX css')
R('<title>YC Networking</title>','<title>YC Networking</title>\n<meta name="claude:search" content="Aplikasi komunitas pemuda YC Networking: belajar bertahap lewat Upgrading Community, Kelas Live, dan Kelas Fondasi, lalu ikut event, ngobrol di ruang kanal, dan kenalan dengan circle komunitas lain. Ada XP, rank, kuis, cek kesehatan komunitas, dan upload poster event. Tampilan mobile-first dengan mode terang dan gelap.">',1,'meta')
open(dst,'w',encoding='utf-8').write(s); print('tulis',dst,len(s))
