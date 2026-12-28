/* Membuat tiga pratinjau dari index.html yang sama: node demo/bangun.js <folder keluaran> */
const fs=require('fs'),path=require('path'),akar=path.join(__dirname,'..'),out=process.argv[2];
if(!out){console.error('Pakai: node demo/bangun.js <folder keluaran>');process.exit(1)}
const html=fs.readFileSync(path.join(akar,'index.html'),'utf8'),data=fs.readFileSync(path.join(__dirname,'contoh.js'),'utf8');
const tpl=(html.match(/TPL=\{\s*'?([\w-]+)'?:/)||[])[1];
const ganti=(s,a,b)=>{if(!s.includes(a))throw new Error('Tidak ketemu: '+a);return s.replace(a,()=>b)};
if(!tpl)throw new Error('Gaya poster tidak ketemu');
for(const [map,role,nama] of [['admin',1,'Admin'],['utama',2,'Pengelola utama'],['pengguna',0,'Pengguna']]){
 const isi=data.replace('__ROLE__',role).split('__TPL__').join(tpl);
 let h=ganti(html,'<title>YC Networking</title>','<title>YC Networking · Pratinjau '+nama+'</title>');
 h=ganti(h,'\n<script>','\n<script>\n'+isi+'</script>\n<script>');
 const dir=path.join(out,map);fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),h);console.log(path.join(dir,'index.html'))}
