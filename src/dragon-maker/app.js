/* Talons United dragon maker: the page. Steps, buttons, saving. The drawing itself lives in engine.js. */
{
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
// ---------- choices ----------
const STEPS=['Tribe','Age','Pose','Customize','Finish'];
const AGE=[['hatchling','Hatchling','Just out of the egg'],['dragonet','Dragonet','Young and growing'],['grown','Grown-up','Full size'],['elder','Elder','Long horns, worn wings']];
const POSE=[['fly','Flying'],['stand','Standing'],['sit','Sitting up'],['swoop','Swooping'],['sniff','Sniffing around']];
const SLOTS=[['body','Scales'],['belly','Belly'],['pat','Pattern'],['wing','Wings'],['wingPat','Wing pattern'],['horn','Horns and claws'],['eye','Eyes'],['glow','Glow']];
const TABS={Colors:null,Scales:[['pattern','Scale pattern','body',[['plain','Plain'],['patches','Patches'],['stripes','Stripes'],['bands','Wide bands'],['spots','Spots'],['diamonds','Diamonds'],['speckles','Speckles'],['edges','Scale edges'],['saddle','Dark back'],['fade','Dipped']]],['patSize','Pattern size',0,[['small','Small'],['medium','Medium'],['large','Large']]]],
Head:[['horns','Horns','head',[['none','No horns'],['wavy','Wavy'],['swept','Swept back'],['curl','Curled'],['straight','Straight'],['short','Short'],['wood','Twisty'],['antler','Branching'],['crown','Icy crown'],['feelers','Feelers']]],['ears','Ears','head',[['none','No ears'],['fin','Small fin'],['frill','Big ruffle']]],['snout','Snout',0,[['pointed','Pointed'],['square','Square']]],['mood','Mood',0,[['smile','Smiling'],['calm','Calm'],['fierce','Fierce']]]],
Wings:[['wings','Wing shape','wing',[['bat','Dragon wings'],['butterfly','Butterfly'],['clear','See-through']]],['wingPattern','Wing pattern','wing',[['plain','Plain'],['fade','Fading tips'],['edge','Bright edge'],['bands','Bands'],['spots','Spots'],['stars','Stars'],['veins','Leaf veins'],['patches','Patches']]],['wingSize','Wing size',0,[['small','Small'],['medium','Medium'],['big','Big']]]],
Body:[['spine','Along the back','body',[['none','Smooth'],['spikes','Spikes'],['short','Small spikes'],['ice','Icicles'],['sail','Sail'],['mane','Fringe']]],['tail','Tail tip','tail',[['plain','Plain'],['spade','Spade'],['barb','Curved barb'],['fin','Fin'],['ice','Ice spikes'],['leaf','Leaf']]],['build','Body shape',0,[['slim','Slim'],['medium','Medium'],['strong','Strong']]]]};
const EXTRA=[['speckle','Gold scales'],['glowing','Glowing spots'],['gills','Gills'],['webbed','Webbed feet'],['line','Dark belly line'],['fangs','Fangs']];
const COLORS=['#7d1220','#d93a1f','#ff7a2f','#ffb257','#f5b81c','#ffe27a','#fff0bd','#ffffff','#1f4527','#4f8f3a','#8cc152','#d8ec8c','#17a39a','#7fe3d4','#0f7fa8','#063a63','#1f4bb0','#4a7fe0','#7fb4dc','#bfe0f2','#3b2a68','#7b4fd0','#a893e8','#cfc7f5','#5a125f','#b01e6a','#f0559b','#ff9ccb','#40211a','#8f5630','#dca14a','#e6d3b0','#1a1418','#4b4650','#8d8792','#cfcbd2'];
const CNAMES='dark red,red,orange,light orange,gold,yellow,cream,white,dark green,green,leaf green,pale green,teal,mint,sea blue,deep blue,royal blue,blue,sky blue,ice blue,midnight purple,purple,lavender,pale lavender,plum,berry,pink,light pink,dark brown,brown,sand,tan,black,charcoal,gray,silver'.split(',');
const LOOK=['body','belly','pat','wing','wingPat','horn','eye','glow','pattern','patSize','wings','wingPattern','wingSize','build','horns','ears','snout','mood','spine','tail',...EXTRA.map(e=>e[0])];
const BASE={patSize:'medium',wingSize:'medium',snout:'pointed',mood:'smile',glow:'#c9ff8a',speckle:false,glowing:false,gills:false,webbed:false,line:false,fangs:true};
const FROM2=['wings','wingPattern','wingSize','wing','wingPat','horns','horn','tail'];   // what the second tribe gives
const look=t=>{const o={};for(const k of LOOK)o[k]=TRIBES[t][k]??BASE[k];return o};
const lookOf=(a,b)=>{const o=look(a);if(b){const q=look(b);for(const k of FROM2)o[k]=q[k];if(q.wings==='butterfly'&&o.pattern==='plain')o.pat=q.pat}return o};
const fresh=()=>({tribe:'sky',tribe2:'',age:'grown',pose:'fly',scene:'sky',name:'',tagged:true,...lookOf('sky')});

// ---------- what we remember (only in this browser) ----------
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}};
// Three tribes, their places and the features that come from them stay out of sight, with no hint, until a fan has finished book 11
const FROM=11,LATE=['silk','hive','leaf'],BOOKS=16,LATELOOK={wings:['butterfly','clear'],horns:['feelers','wood'],wingPattern:['veins'],tail:['leaf'],pattern:['saddle'],speckle:[true],line:[true]};
let read=Progress.get()??0;   // shared with the rest of the site
const canSee=t=>read>=FROM||!LATE.includes(t),canUse=(k,v)=>read>=FROM||!LATELOOK[k]?.includes(v),late=s=>!!s&&([s.tribe,s.tribe2,s.scene].some(t=>!canSee(t))||Object.keys(LATELOOK).some(k=>!canUse(k,s[k]))),open10=()=>Object.keys(TRIBES).filter(canSee);
const allowed=new Map([['age',AGE],['pose',POSE],...Object.values(TABS).filter(Boolean).flat().map(g=>[g[0],g[3]])]);
function clean(o){ // saved dragons may be old or broken: keep only what we know
  const d=fresh();if(!o||typeof o!=='object')return d;if(TRIBES[o.tribe])Object.assign(d,{tribe:o.tribe},look(o.tribe));if(TRIBES[o.tribe2]&&o.tribe2!==d.tribe)d.tribe2=o.tribe2;d.scene=TRIBES[o.scene]?o.scene:d.tribe;
  for(const[k,l]of allowed)if(l.some(x=>x[0]===o[k]))d[k]=o[k];for(const[k]of SLOTS)if(/^#[0-9a-f]{6}$/i.test(o[k]))d[k]=o[k];for(const[k]of EXTRA)if(typeof o[k]==='boolean')d[k]=o[k];if(typeof o.name==='string')d.name=o.name.slice(0,24);if(typeof o.tagged==='boolean')d.tagged=o.tagged;return d}
let S=fresh(),step=0,tab='Colors',slot='body',mixing=false,closer=false,past=[],future=[],shelf=[],ideas=0,ready=false;

// ---------- drawing, one job at a time so new choices jump the queue ----------
let worker=null,busyJob=null,serial=0;const jobs=[];
try{worker=new Worker('engine.js');worker.onmessage=e=>done(e.data);worker.onerror=()=>{worker=null;const j=busyJob;busyJob=null;if(j)jobs.unshift(j);pump()}}catch{worker=null}
function done(r){const j=busyJob;if(!j||r.id!==j.id)return;busyJob=null;if(r.error)console.error(r.error);else j.cb(r);pump()}
function pump(){if(busyJob||!jobs.length)return $('busy').classList.toggle('on',!!busyJob&&busyJob.pri<2);jobs.sort((a,b)=>a.pri-b.pri||a.id-b.id);const j=busyJob=jobs.shift();$('busy').classList.toggle('on',j.pri<2);
  if(worker)worker.postMessage({id:j.id,spec:j.spec,frame:j.frame});else setTimeout(()=>{let r;try{r=Engine.drawDragon(j.spec,j.frame)}catch(e){r={error:String(e)}}done({id:j.id,...r})},20)}
function ask(kind,pri,spec,frame,cb){for(let i=jobs.length;i--;)if(kind&&jobs[i].kind===kind)jobs.splice(i,1);jobs.push({id:++serial,kind,pri,spec:{...spec},frame,cb});pump()}
const toCanvas=r=>{const c=document.createElement('canvas');c.width=r.w;c.height=r.h;c.getContext('2d').putImageData(new ImageData(r.data,r.w,r.h),0,0);return c};

// ---------- the stage ----------
const cv=$('cv'),cx=cv.getContext('2d'),pics={};let last=null,turn=0;
function scene(id,cb){const p=pics[id]||(pics[id]=new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src='../art/'+TRIBES[id].scene}));p.then(cb);return p}
function compose(ctx,W,H,img,r,dragon,deep){ // place, shadow, dragon
  ctx.clearRect(0,0,W,H);if(img){const iw=img.naturalWidth||1600,ih=img.naturalHeight||900,k=Math.max(W/iw,H/ih);ctx.drawImage(img,(W-iw*k)/2,H-ih*k,iw*k,ih*k)}else{ctx.fillStyle='#cfe3ee';ctx.fillRect(0,0,W,H)}
  if(!dragon)return;const q=W/r.w;if(r.ground&&!r.close){ctx.save();ctx.fillStyle=deep;const y=Math.max(...r.feet.map(f=>f[1]));const sh=(x,y,a,b,o)=>{for(let i=4;i>0;i--){ctx.globalAlpha=o/4;ctx.beginPath();ctx.ellipse(x*q,y*q,a*q*(.55+i*.15),b*q*(.55+i*.15),0,0,7);ctx.fill()}};
    sh(r.mid,y-8*r.S,r.wide*.36,17*r.S,.30);for(const f of r.feet)sh(f[0],f[1]-2*r.S,40*r.S,8*r.S,.36);ctx.restore()}
  ctx.imageSmoothingQuality='high';ctx.drawImage(dragon,0,0,W,H)}
function paintStage(){if(!last)return;const t=turn;scene(last.scene,img=>{if(t===turn)compose(cx,cv.width,cv.height,img,last.r,last.c,TRIBES[last.scene].ui[0])})}
function frameFor(w,h,close){return close?{w,h,view:'head'}:{w,h,pad:.045,foot:.075,top:h/w>.75?.12:.07}}
function draw(){const b=$('view').getBoundingClientRect();if(b.width<10)return;const k=Math.min(devicePixelRatio||1,2,1500/b.width),W=Math.round(b.width*k),H=Math.round(b.height*k),t=++turn,sc=S.scene,cl=closer;
  const use=r=>{if(t!==turn)return;if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}r.close=cl;last={r,c:toCanvas(r),scene:sc};paintStage()};const f=q=>frameFor(Math.round(W*q),Math.round(H*q),cl);
  ask('quick',0,S,f(Math.min(1,420/W)),use);ask('full',1,S,f(1),use);cv.setAttribute('aria-label',describe())}
const kind=()=>S.tribe2?`${TRIBES[S.tribe].name} and ${TRIBES[S.tribe2].name} mix`:TRIBES[S.tribe].name;
const word=(l,k)=>(l.find(x=>x[0]===k)||['',''])[1];
const describe=()=>`${S.name||'Your dragon'}: ${word(AGE,S.age).toLowerCase()} ${kind()}, ${word(POSE,S.pose).toLowerCase()}`;

// ---------- small pictures on the buttons ----------
const thumbs=new Map();
function thumb(el,spec,view){const key=view+JSON.stringify([spec.tribe&&0,...['age','pose',...LOOK].map(k=>spec[k])]),W=view==='all'?300:220,H=view==='all'?206:165;el.width=W;el.height=H;const show=c=>el.getContext('2d').drawImage(c,0,0);const got=thumbs.get(key);if(got)return show(got);
  ask('',2,spec,view==='all'?{w:W,h:H,pad:.05,foot:.05}:{w:W,h:H,view},r=>{const c=toCanvas(r);thumbs.set(key,c);if(thumbs.size>240)thumbs.delete(thumbs.keys().next().value);if(el.isConnected)show(c)})}
function dropThumbs(){for(let i=jobs.length;i--;)if(jobs[i].pri===2)jobs.splice(i,1)}

// ---------- changing things ----------
function set(o,quiet){const was=S;S={...S,...o};if(JSON.stringify(was)===JSON.stringify(S))return;past.push(was);if(past.length>80)past.shift();future=[];after(quiet)}
function after(quiet){store.set('tu-maker-now',S);theme();draw();if(!quiet)render();else tag();$('undo').disabled=!past.length;$('redo').disabled=!future.length}
function theme(){const[a,b,c]=TRIBES[S.tribe].ui,s=document.documentElement.style;s.setProperty('--deep',a);s.setProperty('--sky',b);s.setProperty('--tint',c)}
function tag(){$('tag').querySelector('b').textContent=S.name;$('tag').querySelector('span').textContent=`${word(AGE,S.age)} ${kind()}`}
function say(t){$('say').textContent='';setTimeout(()=>$('say').textContent=t,30)}
const pick=a=>a[Math.random()*a.length|0];
function surprise(){const keys=open10(),may=(k,l)=>pick(l.filter(x=>canUse(k,x[0])))[0],a=pick(keys),b=pick(keys),c=pick(keys),o=look(a),q=look(b),r=look(c);const n={...o,wings:q.wings,wingPattern:may('wingPattern',TABS.Wings[1][3]),wing:q.wing,wingPat:r.wingPat,pat:r.pat,pattern:may('pattern',TABS.Scales[0][3]),horns:may('horns',TABS.Head[0][3].slice(1)),horn:r.horn,ears:pick(['none','fin','frill']),spine:pick(TABS.Body[0][3])[0],tail:may('tail',TABS.Body[1][3]),mood:pick(['smile','smile','calm','fierce']),speckle:canUse('speckle',true)&&Math.random()<.2,glowing:Math.random()<.25};
  if(step<3){const two=a!==b&&Math.random()<.5;mixing=two;set({tribe:a,tribe2:two?b:'',scene:a,...lookOf(a,two?b:''),age:pick(AGE)[0],pose:pick(POSE)[0]})}else set(n);say('New dragon: '+describe())}

// ---------- the panel ----------
const btn=(cls,act,val,on,inner,label)=>`<button type="button" class="${cls}" data-act="${act}" data-val="${esc(val)}" aria-pressed="${!!on}"${label?` aria-label="${esc(label)}"`:''}>${inner}</button>`;
const tribeGrid=(act,cur,skip)=>`<div class="grid">${open10().filter(k=>k!==skip).map(k=>btn('opt',act,k,cur===k,`<img src="../art/head-${k}.webp" alt="" style="background:${TRIBES[k].ui[1]}">${TRIBES[k].name}`)).join('')}</div>`;
const views={
Tribe(){return`<label for="book">What's the last book you finished?</label><select id="book">${Array.from({length:BOOKS+1},(_,i)=>`<option value="${i}"${i===read?' selected':''}>${i?'Book '+i:"I'm still on my first one"}</option>`).join('')}</select>`+`<h2>Pick a tribe</h2><div class="row">${btn('chip','mix','',!mixing,'One tribe')}${btn('chip','mix','1',mixing,'A mix of two')}</div>`+(mixing?`<h3>First tribe: scales, face and body</h3>${tribeGrid('tribe',S.tribe,'')}<h3>Second tribe: wings, horns and tail</h3>${tribeGrid('tribe2',S.tribe2,S.tribe)}${S.tribe2?'<div class="row"><button type="button" class="chip" data-act="swap">Swap the two tribes</button></div>':''}`:`<p>${esc(TRIBES[S.tribe].about)} You can change all of it later.</p>${tribeGrid('tribe',S.tribe,'')}`)},
Age(){return`<h2>How old is your dragon?</h2><div class="grid big">${AGE.map(([k,n,d])=>btn('opt','age',k,S.age===k,`<canvas data-thumb="all" data-set='${JSON.stringify({age:k})}'></canvas>${n}<small>${d}</small>`)).join('')}</div>`},
Pose(){return`<h2>Pick a pose</h2><div class="grid big">${POSE.map(([k,n])=>btn('opt','pose',k,S.pose===k,`<canvas data-thumb="all" data-set='${JSON.stringify({pose:k})}'></canvas>${n}`)).join('')}</div>`},
Customize(){let h=`<h2>Make it yours</h2><div class="row" role="group" aria-label="What to change">${Object.keys(TABS).map(t=>btn('chip','tab',t,tab===t,t)).join('')}</div>`;
  if(tab==='Colors'){const L=SLOTS.filter(([k])=>k!=='glow'||S.glowing);if(!L.some(x=>x[0]===slot))slot='body';const note=slot==='pat'&&S.pattern==='plain'&&S.wings!=='butterfly'?'Pick a scale pattern first to see this color.':slot==='wingPat'&&S.wingPattern==='plain'&&S.wings==='bat'?'Pick a wing pattern first to see this color.':'';
    h+=`<div class="slots">${L.map(([k,n])=>btn('slot','slot',k,slot===k,`<i style="background:${S[k]}"></i>${n}`)).join('')}</div><h3>${word(SLOTS,slot)} color</h3>${note?`<p>${note}</p>`:''}<div class="sw">${COLORS.map((c,i)=>btn('','color',c,S[slot].toLowerCase()===c,'',CNAMES[i]).replace('>',` style="background:${c}">`)).join('')}</div><label class="any" for="anyc"><input type="color" id="anyc" value="${S[slot]}">Any other color</label>`}
  else for(const[k,n,v,every]of TABS[tab]){const l=every.filter(x=>canUse(k,x[0]));if(l.length<2)continue;if(k==='wingPattern'&&S.wings!=='bat'){h+=`<p>${S.wings==='butterfly'?'Butterfly':'See-through'} wings have their own pattern. Change its colors in Colors.</p>`;continue}if(k==='patSize'&&['plain','edges','saddle','diamonds'].indexOf(S.pattern)>-1&&S.pattern!=='diamonds')continue;
    h+=`<h3>${n}</h3>`+(v?`<div class="grid">${l.map(([q,m])=>btn('opt','set:'+k,q,S[k]===q,`<canvas data-thumb="${v}" data-set='${JSON.stringify({[k]:q})}'></canvas>${m}`)).join('')}</div>`:`<div class="row">${l.map(([q,m])=>btn('chip','set:'+k,q,S[k]===q,m)).join('')}</div>`)}
  if(tab==='Body')h+=`<h3>Extras</h3><div class="row">${EXTRA.filter(([k])=>canUse(k,true)).map(([k,n])=>btn('chip','flip',k,S[k],n)).join('')}</div>`;
  return h+`<div class="row"><button type="button" class="chip" data-act="reset">Put the tribe's own look back</button></div>`},
Finish(){const all=nameIdeas(S.tribe,S.tribe2),n=S.tribe2?4:6,p=ideas*n%(Math.ceil(all.length/n)*n),list=all.slice(p,p+n);
  return`<h2>Name your dragon</h2><label for="nm">Make up a dragon name, not your real name.</label><input type="text" id="nm" maxlength="24" autocomplete="off" spellcheck="false" value="${esc(S.name)}"><h3>Stuck? Try one of these</h3><p>${S.tribe2?'They are colors, animals and plants that fit your two tribes.':'They are colors, animals and plants that fit this tribe.'}</p><div class="row">${list.map(n=>btn('chip','name',n,S.name===n,n)).join('')}<button type="button" class="chip" data-act="ideas">More ideas</button></div>
  <h3>Where is your dragon?</h3><div class="grid scenes">${open10().map(k=>btn('opt','scene',k,S.scene===k,`<img src="../art/${TRIBES[k].scene}" alt="">${PLACE[k]}`)).join('')}</div>
  <label class="tick" for="tagged"><input type="checkbox" id="tagged"${S.tagged?' checked':''}>Write the name on the picture</label>
  <button type="button" class="go" data-act="save" style="flex:none">Save my picture</button><button type="button" class="go" data-act="keep" style="flex:none;background:var(--tint);color:var(--deep)">Keep on my shelf</button>
  <h2 style="margin-top:12px">My shelf</h2><p>${shelf.some(d=>!late(d.s))?'Tap a dragon to open it again.':'Dragons you keep will wait here.'} The shelf stays in this browser on this device. Nobody else can see it.</p>${shelf.some(d=>!late(d.s))?`<div class="grid shelf">${shelf.map((d,i)=>late(d.s)?'':`<div>${btn('opt','open',i,false,`<img src="${d.pic}" alt="">${esc(d.s.name||'No name yet')}`)}<button type="button" class="bye" data-act="bye" data-val="${i}" aria-label="Take ${esc(d.s.name||'this dragon')} off the shelf">${bye===i?'Sure?':'Remove'}</button></div>`).join('')}</div>`:''}`}};
const PLACE={sky:'Mountains',sea:'Under the sea',rain:'Rainforest',sand:'Desert',mud:'Swamp',ice:'Glacier',night:'Night sky',silk:'Flower field',hive:'Savannah',leaf:'Jungle'};let bye=-1;
let shown='';
function render(){dropThumbs();const B=$('body'),key=step+tab+mixing,top=key===shown?B.scrollTop:0,f=document.activeElement,fk=f&&B.contains(f)?(f.id?'#'+f.id:`[data-act="${f.dataset.act}"][data-val="${CSS.escape(f.dataset.val||'')}"]`):'';shown=key;
  $('steps').innerHTML=STEPS.map((s,i)=>`<button type="button" data-step="${i}"${i===step?' aria-current="step"':''}><i>${i+1}</i>${s}</button>`).join('');
  B.innerHTML=views[STEPS[step]]();B.scrollTop=top;if(fk){try{B.querySelector(fk)?.focus({preventScroll:true})}catch{}}
  for(const c of B.querySelectorAll('canvas[data-thumb]')){const v=c.dataset.thumb,o=JSON.parse(c.dataset.set);c.style.background=TRIBES[S.tribe].ui[1];thumb(c,{...S,...(v==='all'?{}:{pose:v==='body'?'stand':'fly',age:'grown'}),...o},v)}
  $('back').style.visibility=step?'visible':'hidden';$('next').hidden=step===4;$('next').textContent=step<4?`Next: ${['age','pose','customize','finish'][step]}`:'';tag()}
function go(n){step=Math.max(0,Math.min(4,n));bye=-1;render();$('body').scrollTop=0}
function keepShelf(){if(!store.set('tu-maker-shelf',shelf)){shelf=store.get('tu-maker-shelf',[]);say("This browser can't keep a shelf.");return false}return true}
// a dragon that can't be shown right now is put aside, and comes back when it can
function settle(d){if(late(d)){store.set('tu-maker-aside',d);return fresh()}return d}
function setRead(v){const was=S;read=v;Progress.set(v);let d=settle(S);const a=store.get('tu-maker-aside',null);if(d===was&&v>=FROM&&a){d=clean(a);store.set('tu-maker-aside',null)}
  if(d!==was){S=d;mixing=!!S.tribe2;past=[];future=[];ideas=0;after()}else{past=past.filter(x=>!late(x));future=future.filter(x=>!late(x));after()}}
const act={
mix(v){mixing=!!v;if(!mixing&&S.tribe2)set({tribe2:'',...lookOf(S.tribe)});else render()},
tribe(v){ideas=0;const b=mixing&&S.tribe2!==v?S.tribe2:'';set({tribe:v,tribe2:b,scene:S.scene===S.tribe?v:S.scene,...lookOf(v,b)})},
tribe2(v){ideas=0;set({tribe2:v,...lookOf(S.tribe,v)})},
swap(){ideas=0;set({tribe:S.tribe2,tribe2:S.tribe,scene:S.scene===S.tribe?S.tribe2:S.scene,...lookOf(S.tribe2,S.tribe)})},
age(v){set({age:v})},pose(v){set({pose:v})},tab(v){tab=v;render()},slot(v){slot=v;render()},color(v){set({[slot]:v})},flip(v){set({[v]:!S[v]})},
reset(){set(lookOf(S.tribe,S.tribe2))},name(v){set({name:v})},ideas(){ideas++;render()},scene(v){set({scene:v})},
open(v){const d=shelf[v];if(d&&!late(d.s)){set(clean(d.s));mixing=!!S.tribe2;say(describe());render()}},
bye(v){v=+v;if(bye===v){shelf.splice(v,1);bye=-1;keepShelf()}else bye=v;render()},
keep(){ask('',1,S,{w:240,h:180,pad:.05,foot:.05},r=>{const pic=toCanvas(r).toDataURL('image/webp',.8);shelf.unshift({s:{...S},pic});shelf=shelf.slice(0,24);if(keepShelf())say('Kept on your shelf');render();document.querySelector('.shelf')?.scrollIntoView({block:'nearest'})})},
save(){picture()}};
$('body').addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const[a,k]=b.dataset.act.split(':');if(a==='set')set({[k]:b.dataset.val});else{if(a!=='bye')bye=-1;act[a](b.dataset.val)}});
$('body').addEventListener('change',e=>{if(e.target.id==='book')setRead(+e.target.value)});
let typing=0;
$('body').addEventListener('input',e=>{const t=e.target;if(t.id==='nm'){S={...S,name:t.value.slice(0,24)};store.set('tu-maker-now',S);tag()}
  if(t.id==='anyc'){const v=t.value;clearTimeout(typing);typing=setTimeout(()=>{set({[slot]:v},true);const i=document.querySelector(`.slot[data-val="${slot}"] i`);if(i)i.style.background=v},90)}if(t.id==='tagged'){S={...S,tagged:t.checked};store.set('tu-maker-now',S)}});
$('steps').addEventListener('click',e=>{const b=e.target.closest('[data-step]');if(b)go(+b.dataset.step)});
$('back').onclick=()=>go(step-1);$('next').onclick=()=>go(step+1);
$('undo').onclick=()=>{if(past.length){future.push(S);S=past.pop();mixing=!!S.tribe2;after()}};$('redo').onclick=()=>{if(future.length){past.push(S);S=future.pop();mixing=!!S.tribe2;after()}};
$('surprise').onclick=surprise;$('close').onclick=()=>{closer=!closer;$('close').setAttribute('aria-pressed',closer);$('close').textContent=closer?'See it all':'Look closer';draw()};

// ---------- saving the picture ----------
let blob=null;
const downloads={save({filename,data}){const a=document.createElement('a'),u=URL.createObjectURL(data);a.href=u;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(u),10000)}};
const fileName=()=>(S.name.trim().toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'my-dragon')+'.png';
function how(){$('picsave').hidden=!downloads||!blob;$('pichow').textContent=!blob?'Painting your dragon…':downloads?'':'To save it, right-click the picture, or press and hold it on a phone or tablet.'}
function picture(){const W=1600,H=1000,s={...S};blob=null;$('picimg').removeAttribute('src');$('picimg').alt=describe();how();$('pic').showModal();
  ask('pic',0,s,{w:W,h:H,pad:.045,foot:s.tagged&&s.name?.09:.075,top:.02},r=>{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');Promise.all([scene(s.scene,()=>{}),document.fonts?.load('700 60px Almendra')]).then(([img])=>{compose(x,W,H,img,r,toCanvas(r),TRIBES[s.scene].ui[0]);
    if(s.tagged&&s.name.trim()){const n=s.name.trim();x.font='700 62px Almendra, Georgia, serif';const w=x.measureText(n).width+64,X=W-w-34,Y=34,h=88;x.fillStyle='#fff';x.beginPath();x.roundRect?x.roundRect(X,Y,w,h,[8,34,8,34]):x.rect(X,Y,w,h);x.fill();x.fillStyle=TRIBES[s.tribe].ui[0];x.textBaseline='middle';x.fillText(n,X+32,Y+h/2+3)}
    c.toBlob(b=>{blob=b;$('picimg').src=c.toDataURL('image/png');how();say('Your picture is ready')},'image/png')})})}
$('picsave').onclick=async()=>{if(!downloads||!blob)return;try{await downloads.save({filename:fileName(),data:blob});$('pichow').textContent='Saved.'}catch(e){$('pichow').textContent="It didn't save this time. You can try again, or right-click the picture to save it. On a phone or tablet, press and hold it."}};
$('picclose').onclick=()=>$('pic').close();

// ---------- start ----------
let sized=0;new ResizeObserver(()=>{if(!ready)return;clearTimeout(sized);sized=setTimeout(draw,120)}).observe($('view'));
function start(d){if(ready)return;ready=true;d=d||{};S=settle(clean(d.S||store.get('tu-maker-now',null)));step=d.step|0;if(TABS[d.tab]!==undefined)tab=d.tab;mixing=!!S.tribe2;shelf=store.get('tu-maker-shelf',[]);if(!Array.isArray(shelf))shelf=[];shelf=shelf.filter(x=>x&&x.s&&/^data:image\/(webp|png);base64,[\w+/=]+$/.test(x.pic)).map(x=>({s:clean(x.s),pic:x.pic}));after()}
start();
}
