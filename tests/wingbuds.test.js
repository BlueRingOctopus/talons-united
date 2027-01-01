/* Regression test: a dragon with wingbuds can never fly or swoop. (Same rule for a dragon with ripped wings or no wings.)
   Run it after any change to the dragon maker:   node tests/wingbuds.test.js
   It needs nothing but Node. It uses the real progress.js, tribes.js, names.js, engine.js and app.js, with a pretend page around them,
   and presses the real buttons. It stops with an error if the rule is ever broken. */
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert'),{test}=require('node:test');
const ROOT=path.join(__dirname,'../src/dragon-maker'),read=f=>fs.readFileSync(path.join(ROOT,f),'utf8');
const ENGINE=require(path.join(ROOT,'engine.js')),TRIBES=require(path.join(ROOT,'tribes.js'));
const AIR=['fly','swoop','hover','dive'],AGES=['hatchling','dragonet','grown','elder'],YOUNG=['hatchling','dragonet'],POSES=Object.keys(ENGINE.POSES);
// written out here on purpose, not borrowed from engine.js, so a change there can't quietly change the test
const cannotFly=s=>(s.wings==='butterfly'&&YOUNG.includes(s.age))||s.wingState==='none'||s.wingState==='ripped';

/* a pretend page, just big enough for app.js */
function open(saved={}){
  const kept=new Map(Object.entries({'talons-united-read':11,...saved}).map(([k,v])=>[k,JSON.stringify(v)])),els={},drawn=[],waiting=[];   // pictures of places load only when a test says so
  const el=id=>{const on={};const e={id,dataset:{},style:{setProperty(){}},classList:{toggle(){}},hidden:false,innerHTML:'',textContent:'',scrollTop:0,open:false,isConnected:false,
    addEventListener:(t,f)=>on[t]=f,fire:(t,ev)=>on[t](ev),querySelector:()=>el('x'),querySelectorAll:()=>[],contains:()=>false,setAttribute(){},removeAttribute(){},focus(){},scrollIntoView(){},showModal(){},close(){},
    getBoundingClientRect:()=>({width:600,height:400}),getContext:()=>({clearRect(){},translate(){},drawImage(){},fillRect(){},putImageData(){},save(){},restore(){},beginPath(){},ellipse(){},fill(){},measureText:()=>({width:9})}),toDataURL:()=>'data:image/webp;base64,AA==',toBlob(){}};return e};
  const document={getElementById:id=>els[id]||(els[id]=el(id)),createElement:()=>el('new'),querySelector:()=>null,documentElement:el('html'),activeElement:null};
  // the drawing worker: note what it is asked to draw, and answer at once with a tiny picture
  class Worker{postMessage(m){drawn.push(m.spec);queueMicrotask(()=>this.onmessage({data:{id:m.id,w:1,h:1,data:new Uint8ClampedArray(4),feet:[],S:1}}))}}
  const box={document,Worker,console,queueMicrotask,devicePixelRatio:1,CSS:{escape:x=>x},ImageData:class{},Image:class{set src(v){waiting.push(this)}},ResizeObserver:class{observe(){}},setTimeout:()=>0,requestAnimationFrame:()=>0,clearTimeout(){},
    localStorage:{getItem:k=>kept.has(k)?kept.get(k):null,setItem:(k,v)=>kept.set(k,String(v))}};box.window=box;vm.createContext(box);
  vm.runInContext(['../js/progress.js','tribes.js','names.js','engine.js','app.js'].map(read).join('\n;\n'),box,{filename:'maker'});
  const now=()=>JSON.parse(kept.get('tu-maker-now')),body=document.getElementById('body');
  const check=why=>{const s=now();assert(!(cannotFly(s)&&AIR.includes(s.pose)),`${why}: a ${s.age} with ${s.wingState==='none'?'no wings':s.wingState==='ripped'?'ripped wings':'wingbuds'} is in the "${s.pose}" pose`);return s};
  const press=(act,val='')=>{body.fire('click',{target:{closest:()=>({dataset:{act,val:String(val)}})}});return check(`after pressing ${act} ${val}`)};
  const button=id=>{document.getElementById(id).onclick();return check(`after pressing ${id}`)};
  const step=n=>document.getElementById('steps').fire('click',{target:{closest:()=>({dataset:{step:n}})}});
  const poses=()=>{step(2);return[...body.innerHTML.matchAll(/data-act="pose" data-val="(\w+)"/g)].map(m=>m[1])};
  check('when the page opens');
  return{land:async()=>{for(let i=0;i<20;i++){for(const p of waiting.splice(0))p.onload();await new Promise(r=>setImmediate(r))}},now,press,button,step,poses,drawn,body,check,kept,book:v=>{body.fire('change',{target:{id:'book',value:v}});return check('after changing the book')}}}

test('the test itself can see butterfly wings, all ages and all poses',()=>{
  const m=open();assert.deepStrictEqual(m.poses().sort(),[...POSES].sort());for(const p of AIR)assert(POSES.includes(p),`the "${p}" pose is gone or has a new name: update this test`);
  m.press('set:wings','butterfly');assert.strictEqual(m.now().wings,'butterfly');for(const a of AGES){m.press('age',a);assert.strictEqual(m.now().age,a)}});

test('every order of picking age, wings and pose keeps wingbuds on the ground',()=>{
  const orders=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
  for(const age of YOUNG)for(const pose of POSES)for(const o of orders){const m=open(),does=[()=>m.press('age',age),()=>m.press('set:wings','butterfly'),()=>m.press('pose',pose)];for(const i of o)does[i]();
    const s=m.now();assert(s.age===age&&s.wings==='butterfly');assert(!AIR.includes(s.pose))}});

test('the Pose step never offers flying or swooping to wingbuds, and still does to other dragons',()=>{
  for(const t of Object.keys(TRIBES))for(const age of AGES)for(const wings of['bat','butterfly','clear']){const m=open();m.press('tribe',t);m.press('age',age);m.press('set:wings',wings);const p=m.poses();
    if(cannotFly(m.now()))assert(!p.some(x=>AIR.includes(x))&&p.length>0,`${age} ${t}`);else assert(AIR.every(x=>p.includes(x)),`${age} ${t} with ${wings} wings should be able to fly`)}});

test('picking a SilkWing, or a mix that brings butterfly wings, lands a flying young dragon',()=>{
  for(const age of YOUNG)for(const pose of AIR){let m=open();m.press('age',age);m.press('pose',pose);m.press('tribe','silk');assert.strictEqual(m.now().wings,'butterfly');assert(!AIR.includes(m.now().pose));
    m=open();m.press('age',age);m.press('pose',pose);m.press('mix','1');m.press('tribe2','silk');assert.strictEqual(m.now().wings,'butterfly');m.press('swap');m.press('reset')}});

test('dragons saved before the rule existed are landed when the page, the shelf or a put-away dragon opens',()=>{
  for(const age of YOUNG)for(const pose of AIR){const old={tribe:'silk',tribe2:'',age,pose,wings:'butterfly',scene:'silk'};
    let m=open({'tu-maker-now':old});assert.strictEqual(m.now().age,age);
    m=open({'tu-maker-shelf':[{s:old,pic:'data:image/webp;base64,AA=='}]});m.press('open',0);assert.strictEqual(m.now().age,age);assert.strictEqual(m.now().wings,'butterfly');
    m=open({'talons-united-read':0,'tu-maker-aside':old});m.book(11);assert.strictEqual(m.now().tribe,'silk')}});

test('Surprise me, Undo and Redo never break the rule',()=>{
  const m=open();let seen=0;for(let i=0;i<1500;i++){m.step(i%5);m.button('surprise');if(cannotFly(m.now()))seen++;if(i%7===0){m.button('undo');m.button('undo');m.button('redo')}}
  assert(seen>10,'Surprise me never made a dragon with wingbuds, so this test checked nothing')});

test('thousands of random button presses never break the rule',()=>{
  let q=7;const r=n=>{q=(q*48271)%2147483647;return q%n},pick=l=>l[r(l.length)],m=open(),T=Object.keys(TRIBES);
  const moves=[()=>m.press('age',pick(AGES)),()=>m.press('pose',pick(POSES)),()=>m.press('set:wings',pick(['bat','butterfly','clear'])),()=>m.press('set:wingState',pick(['whole','whole','ripped','none'])),()=>m.press('mix',pick(['','1'])),()=>m.press('tribe',pick(T)),()=>{const t=pick(T);if(t!==m.now().tribe)m.press('tribe2',t)},()=>m.press('reset'),()=>m.button('undo'),()=>m.button('redo'),()=>m.button('surprise'),()=>m.book(pick([0,10,15,15,15]))];
  let seen=0;for(let i=0;i<6000;i++){pick(moves)();if(cannotFly(m.now()))seen++}assert(seen>100)
  for(const s of m.drawn)if(cannotFly(s))assert(!AIR.includes(s.pose),'the page asked for a drawing of a flying dragon that has no wings to fly with')});

test('even if the page got it wrong, the drawing itself would not show wingbuds flying',()=>{
  const f={w:120,h:84},same=(a,b)=>Buffer.compare(Buffer.from(ENGINE.drawDragon(a,f).data),Buffer.from(ENGINE.drawDragon(b,f).data))===0;
  for(const age of YOUNG)for(const pose of AIR){const s={...TRIBES.silk,age,pose};assert.strictEqual(s.wings,'butterfly');assert(same(s,{...s,pose:'stand'}),`${age} ${pose}`)}
  const g={...TRIBES.silk,age:'grown'};assert(!same({...g,pose:'fly'},{...g,pose:'stand'}),'a grown-up with butterfly wings should still fly')});

test('a dragon with ripped wings or no wings stays on the ground too',()=>{
  for(const hurt of['ripped','none'])for(const wings of['bat','butterfly','clear'])for(const age of AGES)for(const pose of AIR){const m=open();m.press('age',age);m.press('set:wings',wings);m.press('pose',pose);m.press('set:wingState',hurt);assert(!AIR.includes(m.now().pose));assert(!m.poses().some(x=>AIR.includes(x)))}});

test('the drawing itself keeps ripped and missing wings on the ground, and they mend when the wings are whole again',()=>{
  const f={w:120,h:84},same=(a,b)=>Buffer.compare(Buffer.from(ENGINE.drawDragon(a,f).data),Buffer.from(ENGINE.drawDragon(b,f).data))===0;
  for(const wingState of['ripped','none'])for(const pose of AIR){const s={...TRIBES.sky,age:'grown',wingState,pose};assert(same(s,{...s,pose:'stand'}),`${wingState} ${pose}`)}
  const m=open();m.press('set:wingState','ripped');m.press('set:wingState','whole');assert(AIR.every(p=>m.poses().includes(p)))});

test('dragons saved before gold places and the frill choice keep their look',()=>{
  const sea=open({'tu-maker-now':{tribe:'sea',age:'grown',pose:'stand',ears:'fin',speckle:true}}).now();
  assert.deepStrictEqual([sea.ears,sea.ruff,sea.goldSnout,sea.goldFeet,sea.goldWings],['small','fin',true,true,false]);
  assert.strictEqual(open({'tu-maker-now':{tribe:'sea',age:'grown',pose:'stand',ears:'none'}}).now().ruff,'none');
  assert.strictEqual(open({'tu-maker-now':{tribe:'sky',age:'grown',pose:'stand',ears:'none',ruff:'frill'}}).now().ears,'none');
  for(const tribe of['__proto__','constructor',7])assert(open({'tu-maker-now':{tribe,tribe2:tribe,scene:tribe}}).now().tribe in TRIBES)});

test('gold scales stay hidden before book 11, and Surprise me picks real wing patterns',()=>{
  for(const book of[10,11]){const m=open({['talons-united-read']:book});m.step(3);m.press('tab','Body');assert.strictEqual(/gold/i.test(m.body.innerHTML),book>10);
    const seen=new Set();for(let i=0;i<300;i++){m.button('surprise');const s=m.now();seen.add(s.wingPattern);if(book<11)assert(!Object.keys(s).some(k=>/^gold/.test(k)&&s[k]))}
    assert(seen.size>1&&!['bat','butterfly','clear'].some(x=>seen.has(x)),[...seen].join())}});

test('feet and claws stay inside the picture in every pose',()=>{
  for(const t of Object.keys(TRIBES))for(const pose of POSES)for(const[w,h,pad]of[[300,206,.05],[240,180,.05]]){const r=ENGINE.drawDragon({tribe:t,...TRIBES[t],webbed:t!=='sky',age:'grown',pose},{w,h,pad,foot:pad});
    for(let x=0;x<w;x++)assert(r.data[((h-1)*w+x)*4+3]<60,`${t} ${pose} touches the bottom edge`)}});

/* scenes with more than one dragon */
const PIC='data:image/webp;base64,AA==',inScene=(s,scene='sky')=>({g:{scene,time:'',list:[{s:{tribe:'sky'},x:.3,y:.9,k:.5},{s,x:.7,y:.9,k:.5}]},pic:PIC});
test('a dragon that cannot fly is landed when a kept scene opens',async()=>{
  for(const s of[{tribe:'silk',age:'hatchling',pose:'fly',wings:'butterfly'},{tribe:'sky',pose:'swoop',wingState:'none'},{tribe:'sky',pose:'dive',wingState:'ripped'}]){
    const m=open({'tu-maker-shelf':[inScene(s)]});m.drawn.length=0;m.press('open',0);await new Promise(r=>setImmediate(r));
    assert(m.drawn.some(d=>d.tribe===s.tribe&&cannotFly(d)),'the scene is drawn');for(const d of m.drawn)if(cannotFly(d))assert.ok(!AIR.includes(d.pose),d.pose)}
});
test('scenes with a tribe or place from after book 11 stay hidden until then',()=>{
  const shelf=[inScene({tribe:'hive'}),inScene({tribe:'sea'},'poison'),inScene({tribe:'sea'})],shown=n=>{const m=open({'talons-united-read':n,'tu-maker-shelf':shelf});m.step(4);return m.body.innerHTML};
  const before=shown(10),after=shown(11);
  assert.strictEqual(before.split('data-act="open"').length-1,1);assert.strictEqual(after.split('data-act="open"').length-1,3);
  assert.doesNotMatch(before.replace(/<[^>]*>/g,' '),/hive|web|poison|silk|leaf/i);
  for(const k of['hive','silk','leaf','poison']){assert.ok(!before.includes(`data-val="${k}"`),k);assert.ok(after.includes(`data-val="${k}"`),k)}
});
test('a kept scene is never replaced by another one, even when keeping takes a while',async()=>{
  const one=tribe=>({s:{tribe,pose:'sit'},pic:PIC}),held=m=>JSON.parse(m.kept.get('tu-maker-shelf')).map(d=>d.g?d.g.list.map(x=>x.s.tribe).join('+'):d.s.tribe),leave=m=>{m.button('scquit');m.button('scquit')};
  const me={'tu-maker-now':{tribe:'mud',pose:'sit'}};
  // keep a new scene, leave, and start another new one before the first is on the shelf
  let m=open({...me,'tu-maker-shelf':[one('sand'),one('sea')]});m.press('add',0);m.button('sckeep');leave(m);m.press('add',1);await m.land();m.button('sckeep');await m.land();
  assert.deepStrictEqual(held(m).sort(),['sand','sand+mud','sea','sea+mud']);
  // keep a changed scene, leave, and open the same one again before the change is on the shelf
  m=open({...me,'tu-maker-shelf':[{g:{scene:'sand',time:'',list:[{s:{tribe:'sand',pose:'sit'},x:.3,y:.9,k:.5}]},pic:PIC}]});m.press('add',0);m.button('sckeep');leave(m);m.press('open',0);await m.land();m.button('sckeep');await m.land();
  assert(held(m).includes('sand+mud'),held(m).join(' | '));
});
test('any part can be rainbow, and a saved rainbow dragon stays rainbow',()=>{
  const m=open({});m.step(3);m.press('tab','Colors');
  for(const k of['body','wing','belly','eye','horn']){m.press('slot',k);m.press('color','rainbow');assert.strictEqual(m.now()[k],'rainbow')}
  const again=open({'tu-maker-now':m.now()});assert.strictEqual(again.now().body,'rainbow');
  m.press('slot','body');m.press('color','#d93a1f');assert.strictEqual(m.now().body,'#d93a1f');
  const bad=open({'tu-maker-now':{...m.now(),wing:'rainbows'}});assert.notStrictEqual(bad.now().wing,'rainbows')});
test('a rainbow picture has many colors, and the same outline as a plain one',()=>{
  const base={tribe:'sky',pose:'stand',age:'grown',...TRIBES.sky},f={w:200,h:140},a=ENGINE.drawDragon({...base,body:'rainbow'},f),b=ENGINE.drawDragon(base,f),hues=new Set();
  for(let i=0;i<a.data.length;i+=4){assert(Math.abs(a.data[i+3]-b.data[i+3])<2);const[r,g,l]=a.data.subarray(i,i+3);if(a.data[i+3]>250&&Math.max(r,g,l)-Math.min(r,g,l)>70)hues.add(r>g?(g>l?'warm':'pink'):g>l?'green':'blue')}
  assert(hues.size>=4,[...hues].join())});
test('the Rainbow button is there for every part, and a rainbow pattern gives each star or dot one color',()=>{
  const m=open({});m.step(3);m.press('tab','Colors');for(const k of['body','pat','wing','wingPat','eye']){m.press('slot',k);assert(/data-act="color" data-val="rainbow"/.test(m.body.innerHTML),k)}
  const f={w:520,h:340},base={tribe:'night',pose:'stand',age:'grown',...TRIBES.night,wingPattern:'stars',wing:'#201a3a'},kinds=s=>{const d=ENGINE.drawDragon({...base,...s},f).data,n={};
    for(let y=0;y<170;y++)for(let x=0;x<230;x++){const i=(y*f.w+x)*4,[r,g,b]=d.subarray(i,i+3),hi=Math.max(r,g,b),lo=Math.min(r,g,b);if(d[i+3]<250||hi<150||hi-lo<70)continue;const k=hi===r?(g>b+50?'yellow':b>g+40?'pink':'red'):hi===g?'green':'blue';n[k]=(n[k]||0)+1}return Object.keys(n).length};
  assert(kinds({wingPat:'rainbow'})>=4,'stars next to each other have different colors');assert(kinds({wingPat:'#ffffff'})<=1)});
test('each rainbow diamond is one color, not two halves',()=>{
  const f={w:760,h:500,view:'side'},spec={tribe:'sand',pose:'stand',age:'grown',...TRIBES.sand,pattern:'diamonds',body:'#8a8a8a',wingPat:'#222222'},d=ENGINE.drawDragon({...spec,pat:'rainbow'},f).data,m=ENGINE.drawDragon({...spec,pat:'#ff00ff'},f).data;
  // find the dot in the middle of each diamond with a plain picture, then look at its color in the rainbow one
  const N=f.w*f.h,on=i=>m[i*4+3]>250&&m[i*4]>m[i*4+1]+90&&m[i*4+2]>m[i*4+1]+90,seen=new Uint8Array(N),hue=i=>{const[r,g,b]=d.subarray(i*4,i*4+3),h=Math.max(r,g,b),l=Math.min(r,g,b);return h-l<60?null:(h===r?(g-b)/(h-l)+6:h===g?(b-r)/(h-l)+2:(r-g)/(h-l)+4)*60%360};let dots=0;
  for(let a=0;a<N;a++){if(seen[a]||!on(a))continue;const q=[a];seen[a]=1;for(let k=0;k<q.length;k++)for(const e of[q[k]-1,q[k]+1,q[k]-f.w,q[k]+f.w])if(e>=0&&e<N&&!seen[e]&&on(e)){seen[e]=1;q.push(e)}
    const xs=q.map(i=>i%f.w),ys=q.map(i=>i/f.w|0),w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys);if(q.length<60||w>45||h>45)continue;
    const c=q.map(hue).filter(v=>v!==null);if(c.length<40)continue;dots++;const x=c.reduce((t,v)=>t+Math.cos(v*Math.PI/180),0),y=c.reduce((t,v)=>t+Math.sin(v*Math.PI/180),0);assert(Math.hypot(x,y)/c.length>.985,'a diamond has more than one color')}
  assert(dots>=2,'found '+dots+' diamonds to check')});
