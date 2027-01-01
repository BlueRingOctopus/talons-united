// draws the ten tribes with the dragon maker's own code: node draw.js <jobs.json>
const fs=require('fs'),path=require('path'),ROOT=process.env.MAKER||'/tmp/mk/src/dragon-maker/';
let src=fs.readFileSync(ROOT+'engine.js','utf8');const sub1=(a,b)=>{if(src.split(a).length!==2)throw Error('patch '+a.slice(0,50));src=src.replace(a,()=>b)};
// three small hooks: a fixed frame, a split between far and near parts (for the polar bear), and extra tail loops
sub1("  const C=Can(w,h,S,x0,y0)","  if(fr.box){x0=fr.box[0];y0=fr.box[1];S=w/fr.box[2]}\n  const C=Can(w,h,S,x0,y0)");
sub1("  // ---- near wing goes behind the back","  let backLayer=null;if(fr.split){backLayer={rgb:C.rgb.slice(),a:C.a.slice()};C.rgb.fill(0);C.a.fill(0)}\n  // ---- near wing goes behind the back");
sub1("  const CT=[],cr=s.spine","  const CT=(P.loops||[]).map(([p,r])=>lin(p,r,14,{m:0,k:[1.5],z:[6],cell:4.6})),cr=s.spine");
sub1("  return{w,h,data:out,","  const flat=L=>{const o=Buffer.alloc(n*4);for(let i=0;i<n;i++){const a=L.a[i];if(a<.002)continue;for(let j=0;j<3;j++)o[i*4+j]=Math.max(0,Math.min(255,L.rgb[i*3+j]/a*255));o[i*4+3]=a*255}return o};\n  return{back:backLayer&&flat(backLayer),bounds:bb,w,h,data:out,");
sub1("return{drawDragon,","return{build,bounds,drawDragon,");
const Engine=new Function(src+';return Engine')(),TRIBES=require(ROOT+'tribes.js');
const J=JSON.parse(fs.readFileSync(path.join(__dirname,'joints.json')));
const W=JSON.parse(fs.readFileSync(path.join(__dirname,'widths.json')));
for(const k in J){const p={...J[k]};const t=W[k]||{};Object.assign(p,t);p.bf=p.bf&&p.bf.map(b=>b.slice(0,3));p.bn=p.bn&&p.bn.map(b=>b.slice(0,3));const S0=Engine.POSES[t.like||'stand'];for(const q of['near','far','bf','bn'])if(!p[q])p[q]=S0[q];if(t.thin)p.prof=p.prof.map(([x,y,r])=>[x,y,r>28?r/t.thin:r]);Engine.POSES['scene-'+k]=p}
// the starting look of each tribe, worked out by the maker's own lines
const app=fs.readFileSync(ROOT+'app.js','utf8').split('\n'),part=n=>{const l=app.filter(x=>x.startsWith('const '+n+'='));if(l.length!==1)throw Error('app '+n);return l[0]};
const lk=new Function('TRIBES',['MANY','TABS','SCAR','EXTRA','GOLD','LOOK','BASE','MORE','look'].map(n=>n==='TABS'?'':part(n)).join('\n')+';return look')(TRIBES);
const look=k=>({tribe:k,tribe2:'',age:'grown',facing:'right',...lk(k)});
module.exports={Engine,TRIBES,look,J};
if(require.main===module){for(const j of JSON.parse(fs.readFileSync(process.argv[2]))){const s={...look(j.tribe),...(j.set||{}),pose:j.pose},r=Engine.drawDragon(s,j.frame);fs.writeFileSync(j.out+'.rgba',r.data);if(r.back)fs.writeFileSync(j.out+'-back.rgba',r.back);fs.writeFileSync(j.out+'.json',JSON.stringify({w:r.w,h:r.h,bounds:r.bounds}));console.log(j.out,r.bounds.map(Math.round).join(' '))}}
