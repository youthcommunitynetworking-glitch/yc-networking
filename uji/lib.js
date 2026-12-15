const { chromium } = require('playwright');
const URL=''+(process.env.APP||require('url').pathToFileURL(require('path').join(__dirname,'..','index.html')).href)+'';
async function start(opts={}){
  const b = await chromium.launch({  });
  const ctx = await b.newContext({ viewport: opts.vp||{width:390,height:844}, colorScheme: opts.scheme||'light' });
  const p = await ctx.newPage();
  const errs=[];
  p.on('console', m=>{ if(m.type()==='error'||m.type()==='warning') errs.push(m.type()+': '+m.text().slice(0,200)); });
  p.on('pageerror', e=>errs.push('PAGEERROR: '+String(e.stack||e).slice(0,400)));
  p.on('dialog', d=>{errs.push('DIALOG: '+d.message().slice(0,100)); d.dismiss();});
  return {b,ctx,p,errs};
}
module.exports={start,URL};
