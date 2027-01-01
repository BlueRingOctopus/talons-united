/* Talons United dragon maker: the page. Steps, buttons, saving. The drawing itself lives in engine.js. */
{
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
// ---------- choices ----------
// every place: its picture, its shadow color, and the time of day the first picture shows. Other times are art/t-place-time.webp
const TIMES=[['sunrise','Sunrise'],['day','Day'],['sunset','Sunset'],['night','Night']],PLACES={};for(const k in TRIBES)PLACES[k]={pic:TRIBES[k].scene,deep:TRIBES[k].ui[0],own:{sky:'sunset',night:'night'}[k]||'day'};
Object.assign(PLACES,{cave:{pic:'scene-cave.webp',deep:'#2c2150',own:'day'},berg:{pic:'scene-berg.webp',deep:'#1d4a7d',own:'day'},oasis:{pic:'scene-oasis.webp',deep:'#5e3212',own:'day'}});
for(const[k,deep]of Object.entries({skypal:'#5e2430',seapal:'#17506f',summer:'#284a7c',mudpal:'#42200f',sandpal:'#6a3c1a',icepal:'#2b5f92',nightpal:'#1f1546',village:'#1f4a2c',hives:'#4a2812',webs:'#5a3a7c',poison:'#0f3034',school:'#33463f',volcano:'#241828',beach:'#8a5a28',clouds:'#4a5a94'}))PLACES[k]={pic:`scene-${k}.webp`,deep,own:'day'};
const timeOf=(id,t)=>TIMES.some(x=>x[0]===t)?t:PLACES[id].own,picOf=(id,t)=>(t=timeOf(id,t))===PLACES[id].own?PLACES[id].pic:`t-${id}-${t}.webp`,deepOf=(id,t)=>timeOf(id,t)==='night'?'#120d2c':PLACES[id].deep;
const STEPS=['Tribe','Age','Pose','Customize','Finish'];
const AGE=[['hatchling','Hatchling','Just out of the egg'],['dragonet','Dragonet','Young and growing'],['grown','Grown-up','Full size'],['elder','Elder','Long horns, worn wings']];
const POSE=[['fly','Flying'],['stand','Standing'],['sit','Sitting up'],['swoop','Swooping'],['sniff','Sniffing around'],['run','Running'],['rear','Rearing up'],['crouch','Ready to pounce'],['lie','Lying down'],['sleep','Sleeping'],['hover','Hovering'],['dive','Diving']];
const SLOTS=[['body','Scales'],['belly','Belly'],['pat','Pattern'],['pat2','Second pattern color'],['legC','Legs'],['wing','Wings'],['boneC','Wing bones'],['wingPat','Wing pattern'],['horn','Horns and claws'],['eye','Eyes'],['glow','Glow'],['gillC','Gills']];
// extra colors for any dragon that is part or all RainWing or SilkWing . Empty means "not picked"
const MANY=[['wingIn','Inner wings'],['wingTip','Wing tips'],['wingEdge','Wing edges'],['wingLow','Lower wings'],['frill','Frill'],['backC','Back'],['faceC','Face'],['tailC','Tail tip']],rich=s=>[s.tribe,s.tribe2].some(t=>t==='rain'||t==='silk');
const TABS={Colors:null,Scales:[['pattern','Scale pattern','body',[['plain','Plain'],['patches','Patches'],['stripes','Stripes'],['bands','Wide bands'],['spots','Spots'],['dots','Spine dots'],['jewels','Jewel dots'],['rings','Rings'],['zigzag','Zigzags'],['splotch','Paint splotches'],['bigsplotch','Big splotches'],['sections','Color sections'],['diamonds','Diamonds'],['speckles','Speckles'],['edges','Scale edges'],['saddle','Dark back'],['fade','Dipped']]],['patSize','Pattern size',0,[['small','Small'],['medium','Medium'],['large','Large']]]],
Head:[['horns','Horns','head',[['none','No horns'],['wavy','Wavy'],['swept','Swept back'],['curl','Curled'],['straight','Straight'],['short','Short'],['wood','Twisty'],['antler','Branching'],['crown','Icy crown'],['feelers','Feelers']]],['ears','Ears','head',[['small','Small ears'],['none','No ears']]],['ruff','Frill','head',[['none','No frill'],['fin','Small frill'],['frill','Big frill']]],['snout','Snout',0,[['pointed','Pointed'],['square','Square'],['spiked','Nose spike']]],['mood','Expression','face',[['smile','Smiling'],['happy','Happy'],['laugh','Laughing'],['calm','Calm'],['shy','Shy'],['sly','Sneaky'],['sleepy','Sleepy'],['surprised','Surprised'],['worried','Worried'],['sad','Sad'],['fierce','Fierce'],['roar','Roaring']]]],
Wings:[['wingState','Are the wings okay?','all',[['whole','Whole'],['ripped','Ripped'],['none','No wings']]],['wings','Wing shape','wing',[['bat','Dragon wings'],['butterfly','Butterfly'],['clear','See-through']]],['wingPattern','Wing pattern','wing',[['plain','Plain'],['fade','Fading tips'],['edge','Bright edge'],['bands','Bands'],['spots','Spots'],['stars','Stars'],['veins','Leaf veins'],['patches','Patches']]],['wingSize','Wing size',0,[['small','Small'],['medium','Medium'],['big','Big']]]],
Body:[['spine','Along the back','body',[['none','Smooth'],['spikes','Spikes'],['short','Small spikes'],['ice','Icicles'],['sail','Sail'],['mane','Fringe']]],['tail','Tail','tail',[['plain','Plain'],['curl','Long and curly'],['spade','Spade'],['barb','Curved barb'],['fin','Fin'],['ice','Icicle whip'],['leaf','Leaf']]],['build','Body shape',0,[['slim','Slim'],['medium','Medium'],['strong','Strong']]]],
Scars:null};
// any number of scars: [name in the saved dragon, words, which close-up shows it]
const SCAR=[['scEyeR','Right eye','face'],['scEyeL','Left eye','face'],['scSnout','Snout','face'],['scJaw','Jaw','face'],['scFace','Talonprint on the face','head'],['scBody','Talonprint on the body','body'],['scThigh','Talonprint on the leg','thigh'],['scClaws','Claw marks','side'],['scBolt','Lightning bolt','chest'],['scNeck','Bite marks','neck'],['scLeg','Leg scratches','legs'],['scTail','Tail scratches','tailside']];
const FACING=[['right','To the right'],['left','To the left']];
// where the gold scales go: any number of places
const GOLD=[['goldSnout','Snout'],['goldWings','Wings'],['goldBack','Back'],['goldBelly','Belly'],['goldLegs','Legs'],['goldFeet','Feet']];
const EXTRA=[['glowing','Glowing spots'],['gills','Gills'],['webbed','Webbed feet'],['line','Dark belly line'],['fangs','Fangs']];
// one row for each kind of color, from dark to light
const COLORS='4a0b14 7d1220 a81c22 d93a1f ff2d2d f0625a ff9a8f ffc9c0 7a2e0c b34a12 e05f14 ff7a2f ff9636 ffb257 ffcf94 ffe6cc 7d5a06 b0820f d9a411 f5b81c ffd12e ffe27a fff28a fff0bd 3d4a12 64781c 7fae2a 8cc152 a6e22e c3f06a d8ec8c edf7c8 0f2e1b 1f4527 2d6b35 4f8f3a 2fa84f 5fcf72 98e3a2 cdf3d2 083f3d 0d6b66 17a39a 1fc8bd 4fe0d2 7fe3d4 b0f1e6 daf9f3 063a63 0b5a84 0f7fa8 1ba3d6 4cc4f0 7fb4dc a3daf5 bfe0f2 10204f 1a3480 1f4bb0 2f6fe0 4a7fe0 7da3f2 a9c2f7 d5e1fb 3b2a68 55349a 7b4fd0 9566ea a893e8 bfa9f5 cfc7f5 e8e2fc 5a125f 7a2fa8 a435b8 c94fd6 e07be8 eca6f0 f5cdf7 fbe6fc 6b0f3f b01e6a d92a80 ff3fa4 f0559b ff9ccb ffbfe0 ffdcec 40211a 5e3420 8f5630 b0733c dca14a cda878 e6d3b0 f3e7d3 1a1418 2f2a33 4b4650 6b6570 8d8792 aeaab4 cfcbd2 ffffff'.split(' ').map(c=>'#'+c);
const CNAMES='deepest red,dark red,brick red,red,bright red,coral,salmon,pale red,rust,burnt orange,dark orange,orange,bright orange,light orange,peach,pale peach,old gold,dark gold,honey,gold,sunflower yellow,yellow,lemon,cream,moss,olive,grass green,leaf green,lime,light lime,pale green,palest lime,deepest green,dark green,forest green,green,emerald,bright green,light green,soft green,deep teal,dark teal,teal,turquoise,bright turquoise,mint,light mint,pale mint,deep blue,ocean blue,sea blue,bright sea blue,bright sky blue,sky blue,light sky blue,ice blue,navy,dark blue,royal blue,bright blue,blue,cornflower blue,light blue,pale blue,midnight purple,dark purple,purple,bright purple,lavender,light lavender,pale lavender,palest lavender,plum,grape,magenta purple,bright magenta,orchid,light orchid,pale orchid,palest orchid,dark berry,berry,dark pink,hot pink,pink,light pink,soft pink,pale pink,dark brown,chocolate,brown,light brown,sand,dusty tan,tan,bone,black,soft black,charcoal,dark gray,gray,light gray,silver,white'.split(',');
const LOOK=['body','belly','pat','pat2','legC','wing','boneC','gillC','wingPat','horn','eye','glow','pattern','patSize','wings','wingState','wingPattern','wingSize','build','horns','ears','ruff','snout','mood','spine','tail','plainHead',...MANY.map(e=>e[0]),...EXTRA.map(e=>e[0]),...SCAR.map(e=>e[0]),...GOLD.map(e=>e[0])];
const BASE={...Object.fromEntries(GOLD.map(e=>[e[0],false])),...Object.fromEntries(SCAR.map(e=>[e[0],false])),...Object.fromEntries(MANY.map(e=>[e[0],''])),plainHead:false,ears:'small',ruff:'none',boneC:'',gillC:'',wingState:'whole',patSize:'medium',wingSize:'medium',snout:'pointed',mood:'smile',glow:'#c9ff8a',glowing:false,gills:false,webbed:false,line:false,fangs:true};
const FROM2=['wings','wingPattern','wingSize','wing','boneC','wingPat','horns','horn','tail'];   // what the second tribe gives
// second pattern color (or spine) and leg color, for the two patterns that use them
const MORE={sky:['#ffe27a','#7d1220'],sea:['#c9ff8a','#063a63'],rain:['#1f4bb0','#17a39a'],sand:['#fff0bd','#8f5630'],mud:['#f5b81c','#40211a'],ice:['#2b6cab','#8d9db5'],night:['#cfc7f5','#7b4fd0'],silk:['#ffe08a','#ff9ccb'],hive:['#d93a1f','#1a1418'],leaf:['#f2b72c','#8f5630']};
const look=t=>{const o={};for(const k of LOOK)o[k]=TRIBES[t][k]??BASE[k];[o.pat2,o.legC]=MORE[t];return o};
const lookOf=(a,b)=>{const o=look(a);if(b){const q=look(b);for(const k of FROM2)o[k]=q[k];if(q.wings==='butterfly'&&o.pattern==='plain')o.pat=q.pat}return o};
const fresh=()=>({tribe:'sky',tribe2:'',age:'grown',pose:'fly',facing:'right',scene:'sky',time:'',name:'',tagged:true,...lookOf('sky')});

// ---------- what we remember (only in this browser) ----------
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}};
// Three tribes, their places and the features that come from them stay out of sight, with no hint, until a fan has finished book 11
const LATEBOOK=11,LATE=['silk','hive','leaf','hives','webs','poison'],BOOKS=16,LATELOOK={wings:['butterfly','clear'],horns:['feelers','wood'],wingPattern:['veins'],tail:['leaf'],pattern:['saddle'],...Object.fromEntries(GOLD.map(e=>[e[0],[true]])),line:[true]};
let read=Progress.get()??0;   // shared with the rest of the site
const canSee=t=>read>=LATEBOOK||!LATE.includes(t),canUse=(k,v)=>read>=LATEBOOK||!LATELOOK[k]?.includes(v),late=s=>!!s&&([s.tribe,s.tribe2,s.scene].some(t=>!canSee(t))||Object.keys(LATELOOK).some(k=>!canUse(k,s[k]))),open10=()=>Object.keys(TRIBES).filter(canSee);
const allowed=new Map([['age',AGE],['pose',POSE],['facing',FACING],...Object.values(TABS).filter(Boolean).flat().map(g=>[g[0],g[3]])]);
// young dragons with butterfly wings have wingbuds, so they can't fly or swoop yet: they stand instead
// wingbuds or no wings means no flying or swooping. The rule itself lives in engine.js, and tests/wingbuds.test.js checks it
const young=()=>Engine.budding(S),land=Engine.land,AIR=Engine.AIR;
const known=t=>typeof t==='string'&&Object.hasOwn(TRIBES,t);
function clean(o){ // saved dragons may be old or broken: keep only what we know
  const d=fresh();if(!o||typeof o!=='object')return d;if(known(o.tribe))Object.assign(d,{tribe:o.tribe},look(o.tribe));if(known(o.tribe2)&&o.tribe2!==d.tribe)d.tribe2=o.tribe2;d.scene=Object.hasOwn(PLACES,o.scene)?o.scene:d.tribe;if(TIMES.some(x=>x[0]===o.time))d.time=o.time;
  for(const[k,l]of allowed)if(l.some(x=>x[0]===o[k]))d[k]=o[k];for(const[k]of SLOTS)if(/^#[0-9a-f]{6}$/i.test(o[k]))d[k]=o[k];for(const k of['boneC','gillC'])if(!/^#[0-9a-f]{6}$/i.test(o[k]))d[k]='';if(rich(d))for(const[k]of MANY)if(/^#[0-9a-f]{6}$/i.test(o[k]))d[k]=o[k];if(o.ears&&!o.ruff){d.ears='small';d.ruff=['fin','frill'].includes(o.ears)?o.ears:'none'}/* dragons saved when the frill was a kind of ear */if(typeof o.speckle==='boolean')d.goldSnout=d.goldFeet=o.speckle;/* dragons saved before there were places to pick */for(const[k]of[...EXTRA,...SCAR,...GOLD])if(typeof o[k]==='boolean')d[k]=o[k];if(typeof o.plainHead==='boolean')d.plainHead=o.plainHead;if(typeof o.name==='string')d.name=o.name.slice(0,24);if(typeof o.tagged==='boolean')d.tagged=o.tagged;return land(d)}
let G=null,S=fresh(),step=0,tab='Colors',slot='body',mixing=false,closer=false,past=[],future=[],shelf=[],ideas=0,ready=false;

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
function scene(id,time,cb){const src=picOf(id,time),p=pics[src]||(pics[src]=new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>{delete pics[src];ok(null)};i.src='../art/'+src}));p.then(cb);return p}
function compose(ctx,W,H,img,r,dragon,deep){ // place, shadow, dragon
  ctx.clearRect(0,0,W,H);if(img){const iw=img.naturalWidth||1600,ih=img.naturalHeight||900,k=Math.max(W/iw,H/ih);ctx.drawImage(img,(W-iw*k)/2,H-ih*k,iw*k,ih*k)}else{ctx.fillStyle='#cfe3ee';ctx.fillRect(0,0,W,H)}
  if(!dragon)return;shade(ctx,r,deep,W/r.w);
  ctx.imageSmoothingQuality='high';ctx.drawImage(dragon,0,0,W,H)}
function shade(ctx,r,deep,q){if(r.ground&&!r.close){ctx.save();ctx.fillStyle=deep;const y=Math.max(...r.feet.map(f=>f[1]));const sh=(x,y,a,b,o)=>{for(let i=4;i>0;i--){ctx.globalAlpha=o/4;ctx.beginPath();ctx.ellipse(x*q,y*q,a*q*(.55+i*.15),b*q*(.55+i*.15),0,0,7);ctx.fill()}};
    sh(r.mid,y-8*r.S,r.wide*.36,17*r.S,.30);for(const f of r.feet)sh(f[0],f[1]-2*r.S,40*r.S,8*r.S,.36);ctx.restore()}}
function paintStage(){if(!last)return;const t=turn;scene(last.scene,last.time,img=>{if(t===turn)compose(cx,cv.width,cv.height,img,last.r,last.c,deepOf(last.scene,last.time))})}
function frameFor(w,h,close){return close?{w,h,view:'head'}:{w,h,pad:.045,foot:.075,top:h/w>.75?.12:.07}}
function draw(){const b=$('view').getBoundingClientRect();if(b.width<10)return;const k=Math.min(devicePixelRatio||1,2,1500/b.width),W=Math.round(b.width*k),H=Math.round(b.height*k),t=++turn,sc=S.scene,tm=S.time,cl=closer;
  const use=r=>{if(t!==turn)return;if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}r.close=cl;last={r,c:toCanvas(r),scene:sc,time:tm};paintStage()};const f=q=>frameFor(Math.round(W*q),Math.round(H*q),cl);
  ask('quick',0,S,f(Math.min(1,420/W)),use);ask('full',1,S,f(1),use);cv.setAttribute('aria-label',describe())}
const slotName=k=>(S.pattern==='sections'&&{body:'Sides',pat:'Back',pat2:'Spine'}[k])||(['splotch','bigsplotch'].includes(S.pattern)&&{pat:'Splotches',pat2:'More splotches'}[k])||({dots:{pat:'Dots',pat2:'More dots'},jewels:{pat:'Dots',pat2:'More dots'},rings:{pat:'Rings',pat2:'More rings'},zigzag:{pat:'Zigzag',pat2:'Second zigzag'}}[S.pattern]||{})[k]||word([...SLOTS,...MANY],k);
const showMany=k=>rich(S)&&(k==='wingLow'?S.wings!=='bat'&&S.wingState!=='none'&&!young():k.startsWith('wing')?S.wingState!=='none':k==='frill'?S.spine==='sail'||S.ruff!=='none':k==='backC'?S.pattern!=='sections':true);
const colorOf=k=>S[k]||(k==='gillC'?'#'+[1,3,5].map(i=>Math.round(parseInt(S.body.slice(i,i+2),16)*.45).toString(16).padStart(2,'0')).join(''):k.startsWith('wing')||k==='frill'?S.wing:S.body); // wing bones match the scales until someone picks a color
const showSlot=k=>k==='glow'?S.glowing:k==='gillC'?S.gills:k==='pat2'?['splotch','bigsplotch','sections','dots','jewels','rings','zigzag'].includes(S.pattern):k==='legC'?S.pattern==='sections':k==='boneC'?S.wingState==='none'||!young():true;
const kind=()=>S.tribe2?`${TRIBES[S.tribe].name} and ${TRIBES[S.tribe2].name} mix`:TRIBES[S.tribe].name;
const word=(l,k)=>(l.find(x=>x[0]===k)||['',''])[1];
const describe=()=>`${S.name||'Your dragon'}: ${word(AGE,S.age).toLowerCase()} ${kind()}, ${word(POSE,S.pose).toLowerCase()}`;

// ---------- small pictures on the buttons ----------
const thumbs=new Map();
function thumb(el,spec,view){const key=view+JSON.stringify([spec.tribe==='rain',...['age','pose','facing',...LOOK].map(k=>spec[k])]),W=view==='all'?300:220,H=view==='all'?206:165;el.width=W;el.height=H;const show=c=>el.getContext('2d').drawImage(c,0,0);const got=thumbs.get(key);if(got)return show(got);
  ask('',2,spec,view==='all'?{w:W,h:H,pad:.05,foot:.05}:{w:W,h:H,view},r=>{const c=toCanvas(r);thumbs.set(key,c);if(thumbs.size>240)thumbs.delete(thumbs.keys().next().value);if(el.isConnected)show(c)})}
function dropThumbs(){for(let i=jobs.length;i--;)if(jobs[i].pri===2)jobs.splice(i,1)}

// ---------- changing things ----------
function set(o,quiet){const was=S;S=land({...S,...o});if(JSON.stringify(was)===JSON.stringify(S))return;past.push(was);if(past.length>80)past.shift();future=[];after(quiet)}
function after(quiet){S=land(S);store.set('tu-maker-now',S);theme();draw();if(!quiet)render();else tag();$('undo').disabled=!past.length;$('redo').disabled=!future.length}
function theme(){const[a,b,c]=TRIBES[S.tribe].ui,s=document.documentElement.style;s.setProperty('--deep',a);s.setProperty('--sky',b);s.setProperty('--tint',c)}
function tag(){$('tag').querySelector('b').textContent=S.name;$('tag').querySelector('span').textContent=`${word(AGE,S.age)} ${kind()}`}
function say(t){const e=$(G?'scsay':'say');e.textContent='';setTimeout(()=>e.textContent=t,30)}
let noteTimer=0;function tell(t){const e=$(G?'scnote':'note');say(t);e.textContent=t;e.hidden=false;clearTimeout(noteTimer);noteTimer=setTimeout(()=>{$('note').hidden=$('scnote').hidden=true},5000)}
const SHELF=24,shelfFull=()=>{if(shelf.filter(d=>!hid(d)).length<SHELF)return false;tell(`Your shelf is full. It holds ${SHELF}. Remove something from it first.`);return true};
const pick=a=>a[Math.random()*a.length|0];
function surprise(){const keys=open10(),may=(k,l)=>pick(l.filter(x=>canUse(k,x[0])))[0],a=pick(keys),b=pick(keys),c=pick(keys),o=look(a),q=look(b),r=look(c);const n={...o,wings:q.wings,wingPattern:may('wingPattern',TABS.Wings.find(x=>x[0]==='wingPattern')[3]),wing:q.wing,boneC:q.boneC||(Math.random()<.35?r.wing:''),pat2:q.wingPat,legC:r.wing,wingPat:r.wingPat,pat:r.pat,pattern:may('pattern',TABS.Scales[0][3]),horns:may('horns',TABS.Head[0][3].slice(1)),horn:r.horn,ears:'small',ruff:pick(['none','fin','frill']),spine:pick(TABS.Body[0][3])[0],tail:may('tail',TABS.Body[1][3]),mood:pick(['smile',...TABS.Head.find(x=>x[0]==='mood')[3].map(x=>x[0])]),glowing:Math.random()<.25};if(canUse('goldBack',true))for(const[k]of GOLD)n[k]=Math.random()<.08;if(Math.random()<.2)n[pick(SCAR.slice(2))[0]]=true;if(rich(S))for(const[k]of MANY)n[k]=Math.random()<(k.startsWith('wing')?.55:.25)?pick(COLORS):'';
  if(step<3){const two=a!==b&&Math.random()<.5;mixing=two;set({tribe:a,tribe2:two?b:'',scene:a,...lookOf(a,two?b:''),age:pick(AGE)[0],pose:pick(POSE)[0]})}else set(n);say('New dragon: '+describe())}

// ---------- the panel ----------
const btn=(cls,act,val,on,inner,label)=>`<button type="button" class="${cls}" data-act="${act}" data-val="${esc(val)}" aria-pressed="${!!on}"${label?` aria-label="${esc(label)}"`:''}>${inner}</button>`;
const tribeGrid=(act,cur,skip)=>`<div class="grid">${open10().filter(k=>k!==skip).map(k=>btn('opt',act,k,cur===k,`<img src="../art/head-${k}.webp" alt="" style="background:${TRIBES[k].ui[1]}">${TRIBES[k].name}`)).join('')}</div>`;
const faceRow=()=>`<h3>Which way does it face?</h3><div class="row">${FACING.map(([k,n])=>btn('chip','face',k,S.facing===k,n)).join('')}</div>`;
const views={
Tribe(){return`<label for="book">What's the last book you finished?</label><select id="book">${Array.from({length:BOOKS+1},(_,i)=>`<option value="${i}"${i===read?' selected':''}>${i?'Book '+i:"I'm still on my first one"}</option>`).join('')}</select>`+`<h2>Pick a tribe</h2><div class="row">${btn('chip','mix','',!mixing,'One tribe')}${btn('chip','mix','1',mixing,'A mix of two')}</div>`+(mixing?`<h3>First tribe: scales, face and body</h3>${tribeGrid('tribe',S.tribe,'')}<h3>Second tribe: wings, horns and tail</h3>${tribeGrid('tribe2',S.tribe2,S.tribe)}${S.tribe2?'<div class="row"><button type="button" class="chip" data-act="swap">Swap the two tribes</button></div>':''}`:`<p>${esc(TRIBES[S.tribe].about)} You can change all of it later.</p>${tribeGrid('tribe',S.tribe,'')}`)},
Age(){return`<h2>How old is your dragon?</h2><div class="grid big">${AGE.map(([k,n,d])=>btn('opt','age',k,S.age===k,`<canvas data-thumb="all" data-set='${JSON.stringify({age:k})}'></canvas>${n}<small>${d}</small>`)).join('')}</div>`},
Pose(){return`<h2>Pick a pose</h2>${S.wingState==='none'?"<p>This dragon has no wings, so it can't fly.</p>":S.wingState==='ripped'&&!young()?"<p>This dragon's wings are ripped, so it can't fly.</p>":young()?"<p>This dragon has wingbuds, so it can't fly yet.</p>":''}<div class="grid big">${POSE.filter(([k])=>!Engine.grounded(S)||!AIR.includes(k)).map(([k,n])=>btn('opt','pose',k,S.pose===k,`<canvas data-thumb="all" data-set='${JSON.stringify({pose:k})}'></canvas>${n}`)).join('')}</div>${faceRow()}`},
Customize(){let h=`<h2>Make it yours</h2><div class="row" role="group" aria-label="What to change">${Object.keys(TABS).map(t=>btn('chip','tab',t,tab===t,t)).join('')}</div>`;
  if(tab==='Colors'){const L=SLOTS.filter(([k])=>showSlot(k)),L2=MANY.filter(([k])=>showMany(k)),chips=l=>`<div class="slots">${l.map(([k,n])=>btn('slot','slot',k,slot===k,`<i style="background:${colorOf(k)}"></i>${slotName(k)}`)).join('')}</div>`;if(![...L,...L2].some(x=>x[0]===slot))slot='body';const note=slot==='pat'&&S.pattern==='plain'&&S.wings!=='butterfly'?'Pick a scale pattern first to see this color.':slot==='wingPat'&&S.wingPattern==='plain'&&S.wings==='bat'?'Pick a wing pattern first to see this color.':'';
    h+=chips(L)+(L2.length?`<h3>Extra colors</h3>`+chips(L2):'')+`<h3>${slotName(slot)} color</h3>${note?`<p>${note}</p>`:''}<label class="any" for="anyc"><input type="color" id="anyc" value="${colorOf(slot)}">Any other color</label>${S[slot]&&(slot==='boneC'||slot==='gillC'||word(MANY,slot))?`<div class="row">${btn('chip','color','',false,'Take this color off')}</div>`:''}<div class="sw">${COLORS.map((c,i)=>btn('','color',c,colorOf(slot).toLowerCase()===c,'',CNAMES[i]).replace('>',` style="background:${c}">`)).join('')}</div>`}
  else for(const[k,n,v,every]of TABS[tab]||[]){const l=every.filter(x=>canUse(k,x[0])&&!(k==='wingState'&&x[0]==='ripped'&&young()));if(l.length<2||tab==='Wings'&&k!=='wingState'&&S.wingState==='none')continue;if(k==='wingPattern'&&S.wings!=='bat'){h+=young()?`<p>This dragon is too young for wings, so it has wingbuds: small, curled-up beginnings of wings. They open into butterfly wings when it's grown up.</p>`:`<p>${S.wings==='butterfly'?'Butterfly':'See-through'} wings have their own pattern. Change its colors in Colors.</p>`;continue}if(k==='patSize'&&['plain','saddle','sections','diamonds'].indexOf(S.pattern)>-1&&S.pattern!=='diamonds')continue;
    h+=`<h3>${n}</h3>`+(v?`<div class="grid">${l.map(([q,m])=>btn('opt','set:'+k,q,S[k]===q||k==='wingState'&&q==='whole'&&young()&&S[k]==='ripped',`<canvas data-thumb="${v}" data-set='${JSON.stringify({[k]:q})}'></canvas>${m}`)).join('')}</div>`:`<div class="row">${l.map(([q,m])=>btn('chip','set:'+k,q,S[k]===q,m)).join('')}</div>`);if(k==='mood'&&S.pose==='sleep')h+="<p>Your dragon is asleep, so its eyes stay closed. This expression shows when it's in another pose.</p>";if(k==='pattern'&&['splotch','bigsplotch','sections','dots','jewels','rings','zigzag'].includes(S.pattern))h+=S.pattern==='sections'?'<p>The spine, back, sides, belly and legs each have their own color. Pick them in Colors.</p>':'<p>This pattern comes in two colors. Pick them in Colors.</p>'}
  if(tab==='Scales'&&!['plain','fade'].includes(S.pattern))h+=`<h3>Pattern on the head</h3><div class="row">${btn('chip','flip','plainHead',S.plainHead,'Leave it off the head')}</div>`;
  if(tab==='Scars'){const both=S.scEyeR&&S.scEyeL;h+=`<h3>Pick as many as you like</h3><div class="grid">${SCAR.map(([k,n,v])=>btn('opt','scar',k,S[k],`<canvas data-thumb="${v}" data-set='${JSON.stringify({[k]:true,...(k==='scEyeR'?{facing:'right'}:k==='scEyeL'?{facing:'left'}:{})})}'></canvas>${n}`)).join('')}</div><div class="row">${btn('chip','noscars','',!SCAR.some(([k])=>S[k]),'No scars')}</div>${faceRow()}<p>${both?'Both eyes have a scar. Turn your dragon around to see the other one.':'You see one side of your dragon at a time. Its right eye shows when it faces right, and its left eye shows when it faces left.'}</p>`}
  if(tab==='Body'&&canUse('goldBack',true))h+=`<h3>Gold scales</h3><p>Pick as many places as you like.</p><div class="row">${GOLD.filter(([k])=>k!=='goldWings'||S.wingState!=='none').map(([k,n])=>btn('chip','flip',k,S[k],n)).join('')}</div>`;
  if(tab==='Body')h+=`<h3>Extras</h3><div class="row">${EXTRA.filter(([k])=>canUse(k,true)).map(([k,n])=>btn('chip','flip',k,S[k],n)).join('')}</div>${S.gills?'<p>Pick a color for the gills in Colors.</p>':''}`;
  return h+`<div class="row"><button type="button" class="chip" data-act="reset">Put the tribe's own look back</button></div>`},
Finish(){const all=nameIdeas(S.tribe,S.tribe2),n=S.tribe2?4:6,p=ideas*n%(Math.ceil(all.length/n)*n),list=all.slice(p,p+n);
  return`<h2>Name your dragon</h2><label for="nm">Make up a dragon name, not your real name.</label><input type="text" id="nm" maxlength="24" autocomplete="off" spellcheck="false" value="${esc(S.name)}"><h3>Stuck? Try one of these</h3><p>${S.tribe2?'They are colors, animals and plants that fit your two tribes.':'They are colors, animals and plants that fit this tribe.'}</p><div class="row">${list.map(n=>btn('chip','name',n,S.name===n,n)).join('')}<button type="button" class="chip" data-act="ideas">More ideas</button></div>
  <h3>Where is your dragon?</h3>${GROUPS.map(([h,l])=>`<p><b>${h}</b></p><div class="grid scenes">${l.filter(canSee).map(k=>btn('opt','scene',k,S.scene===k,`<img loading="lazy" decoding="async" src="../art/${picOf(k,S.time)}" alt="">${PLACE[k]}`)).join('')}</div>`).join('')}<h3>What time of day is it?</h3><div class="row">${TIMES.map(([k,n])=>btn('chip','time',k,timeOf(S.scene,S.time)===k,n)).join('')}</div>
  <label class="tick" for="tagged"><input type="checkbox" id="tagged"${S.tagged?' checked':''}>Write the name on the picture</label>
  <button type="button" class="go" data-act="save" style="flex:none">Save my picture</button><button type="button" class="go" data-act="keep" style="flex:none;background:var(--tint);color:var(--deep)">Keep on my shelf</button>
  <button type="button" class="go" data-act="arrange" style="flex:none;background:var(--tint);color:var(--deep)">Move, resize or add more dragons</button>
  <h2 style="margin-top:12px">My shelf</h2><p>${shelf.some(d=>!hid(d))?'Tap a dragon or a scene to open it again. Tap Add my dragon to put the dragon you just made in the same picture.':'Dragons and scenes you keep will wait here.'} The shelf stays in this browser on this device. Nobody else can see it.</p>${shelf.some(d=>!hid(d))?`<div class="grid shelf">${shelf.map((d,i)=>{if(hid(d))return'';const n=d.g?`Scene with ${d.g.list.length} dragon${d.g.list.length>1?'s':''}`:d.s.name||'No name yet';return`<div>${btn('opt','open',i,false,`<img src="${d.pic}" alt="">${esc(n)}`)}${btn('chip','add',i,false,'Add my dragon',`Add my dragon to ${n}`).replace(' aria-pressed="false"','')}<button type="button" class="bye" data-act="bye" data-val="${i}" aria-label="Take ${esc(n)} off the shelf">${bye===d?'Sure?':'Remove'}</button></div>`}).join('')}</div>`:''}`}};
const PLACE={sky:'Mountains',sea:'Under the sea',rain:'Rainforest',sand:'Desert',mud:'Swamp',ice:'Glacier',night:'Pine hills',silk:'Flower field',hive:'Savannah',leaf:'Jungle',cave:'Crystal cave',berg:'Icy ocean',oasis:'Desert oasis',skypal:'SkyWing palace',seapal:'SeaWing deep palace',summer:'SeaWing summer palace',mudpal:'MudWing palace',sandpal:'SandWing palace',icepal:'IceWing palace',nightpal:'NightWing palace',village:'RainWing village',hives:'The hives',webs:'SilkWing webs',poison:'Poison jungle',school:'Mountain school',volcano:'Volcano island',beach:'Beach',clouds:'Above the clouds'},
  GROUPS=[['Where the tribes live',Object.keys(TRIBES)],['Palaces and villages',['skypal','seapal','summer','mudpal','sandpal','icepal','nightpal','village','hives','webs']],['More places',['cave','berg','oasis','beach','clouds','school','volcano','poison']]];let bye=null; // the dragon or scene whose Remove was tapped once

let shown='';
function render(){dropThumbs();const B=$('body'),key=step+tab+mixing,top=key===shown?B.scrollTop:0,f=document.activeElement,fk=f&&B.contains(f)?(f.id?'#'+f.id:`[data-act="${f.dataset.act}"][data-val="${CSS.escape(f.dataset.val||'')}"]`):'';shown=key;
  $('steps').innerHTML=STEPS.map((s,i)=>`<button type="button" data-step="${i}"${i===step?' aria-current="step"':''}><i>${i+1}</i>${s}</button>`).join('');
  B.innerHTML=views[STEPS[step]]();B.scrollTop=top;if(fk){try{B.querySelector(fk)?.focus({preventScroll:true})}catch{}}
  for(const c of B.querySelectorAll('canvas[data-thumb]')){const v=c.dataset.thumb,o=JSON.parse(c.dataset.set);c.style.background=TRIBES[S.tribe].ui[1];thumb(c,land({...S,...(v==='all'?{}:{pose:['body','side','chest','thigh','neck','legs','tailside'].includes(v)?'stand':'fly',age:'grown',wingState:'whole'}),...o}),v)}
  $('back').style.visibility=step?'visible':'hidden';$('next').hidden=step===4;$('next').textContent=step<4?`Next: ${['age','pose','customize','finish'][step]}`:'';tag()}
function go(n){step=Math.max(0,Math.min(4,n));bye=null;render();$('body').scrollTop=0}
function keepShelf(was){if(!store.set('tu-maker-shelf',shelf)){shelf=was;tell("This browser has no room left. Remove something from your shelf first.");return false}return true}
// a dragon that can't be shown right now is put aside, and comes back when it can
function settle(d){if(late(d)){store.set('tu-maker-aside',d);return fresh()}return d}
function setRead(v){const was=S;read=v;Progress.set(v);let d=settle(S);const a=store.get('tu-maker-aside',null);if(d===was&&v>=LATEBOOK&&a){d=clean(a);store.set('tu-maker-aside',null)}
  if(d!==was){S=d;mixing=!!S.tribe2;past=[];future=[];ideas=0;after()}else{past=past.filter(x=>!late(x));future=future.filter(x=>!late(x));after()}}
const act={
mix(v){mixing=!!v;if(!mixing&&S.tribe2)set({tribe2:'',...lookOf(S.tribe)});else render()},
tribe(v){ideas=0;const b=mixing&&S.tribe2!==v?S.tribe2:'';set({tribe:v,tribe2:b,scene:S.scene===S.tribe?v:S.scene,...lookOf(v,b)})},
tribe2(v){ideas=0;set({tribe2:v,...lookOf(S.tribe,v)})},
swap(){ideas=0;set({tribe:S.tribe2,tribe2:S.tribe,scene:S.scene===S.tribe?S.tribe2:S.scene,...lookOf(S.tribe2,S.tribe)})},
age(v){set({age:v})},pose(v){set({pose:v})},tab(v){tab=v;render()},slot(v){slot=v;render()},color(v){set({[slot]:v})},flip(v){set({[v]:!S[v]})},
// an eye scar is on one side of the face, so picking it turns the dragon to show that side
scar(v){const on=!S[v],o={[v]:on};if(on&&v==='scEyeR')o.facing='right';if(on&&v==='scEyeL')o.facing='left';set(o)},noscars(){set(Object.fromEntries(SCAR.map(([k])=>[k,false])))},face(v){set({facing:v})},
reset(){set(lookOf(S.tribe,S.tribe2))},name(v){set({name:v})},ideas(){ideas++;render()},scene(v){set({scene:v})},time(v){set({time:v})},
open(v){const d=shelf[v];if(!d||hid(d))return;if(d.g)stageScene(d.g,d);else{set(clean(d.s));mixing=!!S.tribe2;say(describe());render()}},
bye(v){const d=shelf[v];if(!d)return;if(bye===d){const was=shelf;shelf=shelf.filter(x=>x!==d);bye=null;keepShelf(was)}else bye=d;render()},
keep(){if(shelfFull())return;const mine={...S};ask('',1,mine,{w:240,h:180,pad:.05,foot:.05},r=>{const pic=toCanvas(r).toDataURL('image/webp',.8);if(shelfFull())return;const was=shelf;shelf=[{s:mine,pic},...shelf];if(keepShelf(was))say('Kept on your shelf');render();document.querySelector('.shelf')?.scrollIntoView({block:'nearest'})})},
save(){picture()},
arrange(){stageScene({scene:S.scene,time:S.time,list:[spot(S,.5)]})},
// the dragon being made joins a scene from the shelf. A single dragon on the shelf becomes a new scene, and stays on the shelf too
add(v){const d=shelf[v];if(!d||hid(d))return;const g=d.g?{...d.g,list:[...d.g.list]}:{scene:d.s.scene,time:d.s.time,list:[{...spot(d.s,.28),k:.62}]};if(g.list.length>=MOST)return tell(`This scene is full. It holds ${MOST} dragons.`);g.list.push({...spot(S,d.g?.5:.73),k:.62});stageScene(g,d.g?d:null,true)}};
$('body').addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const[a,k]=b.dataset.act.split(':');if(a==='set')set({[k]:b.dataset.val});else{if(a!=='bye')bye=null;act[a](b.dataset.val)}});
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
let picName='';const fileName=()=>(picName.trim().toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'my-dragon')+'.png';
function how(){$('picsave').hidden=!downloads||!blob;$('pichow').textContent=!blob?'Painting your dragon…':downloads?'':'To save it, right-click the picture, or press and hold it on a phone or tablet.'}
function picture(){const W=1600,H=1000,s={...S};blob=null;picName=S.name;$('pich').textContent='Your dragon picture';$('picimg').removeAttribute('src');$('picimg').alt=describe();how();$('pic').showModal();
  ask('pic',0,s,{w:W,h:H,pad:.045,foot:s.tagged&&s.name?.09:.075,top:.02},r=>{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');Promise.all([scene(s.scene,s.time,()=>{}),document.fonts?.load('700 60px Almendra')]).then(([img])=>{compose(x,W,H,img,r,toCanvas(r),deepOf(s.scene,s.time));
    if(s.tagged&&s.name.trim()){const n=s.name.trim();x.font='700 62px Almendra, Georgia, serif';const w=x.measureText(n).width+64,X=W-w-34,Y=34,h=88;x.fillStyle='#fff';x.beginPath();x.roundRect?x.roundRect(X,Y,w,h,[8,34,8,34]):x.rect(X,Y,w,h);x.fill();x.fillStyle=TRIBES[s.tribe].ui[0];x.textBaseline='middle';x.fillText(n,X+32,Y+h/2+3)}
    c.toBlob(b=>{blob=b;$('picimg').src=c.toDataURL('image/png');how();say('Your picture is ready')},'image/png')})})}
$('picsave').onclick=async()=>{if(!downloads||!blob)return;try{await downloads.save({filename:fileName(),data:blob});$('pichow').textContent='Saved.'}catch(e){$('pichow').textContent="It didn't save this time. You can try again, or right-click the picture to save it. On a phone or tablet, press and hold it."}};
$('picclose').onclick=()=>$('pic').close();

// ---------- a scene with one or more dragons ----------
// g = {scene, time, list:[{s: the dragon, x, y: where its feet are (0 to 1 across and down), k: its size}]}
const MOST=8,SW=1600,SH=1000,num=(v,a,b,d)=>typeof v==='number'&&isFinite(v)?Math.min(b,Math.max(a,v)):d,spot=(s,x)=>({s:{...s},x,y:AIR.includes(s.pose)?.80:.92,k:.8});
function cleanScene(g){g=g&&typeof g==='object'?g:{};return{scene:typeof g.scene==='string'&&Object.hasOwn(PLACES,g.scene)?g.scene:'sky',time:TIMES.some(x=>x[0]===g.time)?g.time:'',list:(Array.isArray(g.list)?g.list:[]).filter(d=>d&&d.s).slice(0,MOST).map(d=>({s:clean(d.s),x:num(d.x,-1,2,.5),y:num(d.y,-1,3,.92),k:num(d.k,.2,1.6,.8)}))}}
const hid=d=>d.g?!canSee(d.g.scene)||d.g.list.some(x=>late(x.s)):late(d.s);
let pick1=0,from=null,kept=true,leaving=false,keeping=null,edits=0,sprites=new Map(),gframe=0;
const gname=d=>{const nm=q=>q.s.name.trim()||TRIBES[q.s.tribe].name,n=nm(d),same=G?G.list.filter(q=>nm(q)===n):[];return same.length>1?`${n} ${same.indexOf(d)+1}`:n};
function stageScene(g,item,changed){G={...g,list:g.list.map(d=>({...d}))};from=item||null;pick1=G.list.length-1;kept=!changed&&!!item;leaving=false;$('sc').showModal();scenePanel();sceneDraw();if(changed)say('Your dragon is in the scene. Drag it to move it.')}
// every dragon is painted once, then only moved and stretched
function sprite(d,w,pri,cb){const key=JSON.stringify(d.s)+w;const p=sprites.get(key);if(p){if(!p.busy)cb(p);else p.wait.push(cb);return}const n={busy:true,wait:[cb]};sprites.set(key,n);if(sprites.size>40)sprites.delete(sprites.keys().next().value);
  ask('',pri,d.s,{w,h:Math.round(w*SH/SW),pad:.045,foot:.075,top:.02},r=>{n.c=toCanvas(r);n.r=r;n.base=r.low??r.h;n.mid=r.mid??r.w/2;n.busy=false;n.wait.forEach(f=>f(n));n.wait=0})}
const put1=(d,p,W,H)=>{const q=W/p.c.width*d.k;return{q,x:d.x*W-p.mid*q,y:d.y*H-p.base*q}};
// no more than about a third of a dragon can go past each edge, so none can get lost
function fit(d,p){const o=put1(d,p,SW,SH),b=outline(p),x=(o.x+(b[0]+b[2])/2*o.q)/SW,y=(o.y+(b[1]+b[3])/2*o.q)/SH;const mx=Math.min(.5,(b[2]-b[0])*o.q/SW*.15),my=Math.min(.5,(b[3]-b[1])*o.q/SH*.15);d.x+=Math.min(1-mx,Math.max(mx,x))-x;d.y+=Math.min(1-my,Math.max(my,y))-y}
function paintScene(ctx,W,H,img,L,g){compose(ctx,W,H,img);for(const[d,p]of L){if(!p||!p.c)continue;const o=put1(d,p,W,H);ctx.save();ctx.translate(o.x,o.y);shade(ctx,p.r,deepOf(g.scene,g.time),o.q);ctx.imageSmoothingQuality='high';ctx.drawImage(p.c,0,0,p.c.width*o.q,p.c.height*o.q);ctx.restore()}}
const live=d=>{const p=sprites.get(JSON.stringify(d.s)+900);return p&&!p.busy?p:null};
function outline(p){if(p.box)return p.box;const w=p.c.width,h=p.c.height,a=p.c.getContext('2d').getImageData(0,0,w,h).data;let x0=w,y0=h,x1=0,y1=0;for(let y=0;y<h;y+=3)for(let x=0;x<w;x+=3)if(a[(y*w+x)*4+3]>40){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}p.a=a;return p.box=[x0,y0,x1,y1]}
function sceneDraw(){if(!G||gframe)return;gframe=1;requestAnimationFrame(()=>{gframe=0;if(!G)return;const c=$('sccv'),x=c.getContext('2d'),g=G;scene(G.scene,G.time,img=>{if(G!==g)return;const L=G.list.map(d=>{const p=live(d);if(p)fit(d,p);return[d,p]});paintScene(x,SW,SH,img,L,G);
  const d=G.list[pick1],p=d&&live(d);if(p){const o=put1(d,p,SW,SH),b=outline(p);x.save();x.lineWidth=5;x.setLineDash([18,12]);for(const[col,off]of[['#24141c',0],['#fff',15]]){x.strokeStyle=col;x.lineDashOffset=off;x.beginPath();x.rect(o.x+b[0]*o.q-10,o.y+b[1]*o.q-10,(b[2]-b[0])*o.q+20,(b[3]-b[1])*o.q+20);x.stroke()}x.restore()}
  $('scbusy').hidden=L.every(q=>q[1])})});for(const d of G.list)if(!sprites.has(JSON.stringify(d.s)+900))sprite(d,900,0,sceneDraw)}
function scenePanel(){const d=G.list[pick1],o=(l,v)=>l.map(([k,n])=>`<option value="${k}"${k===v?' selected':''}>${esc(n)}</option>`).join(''),was=document.activeElement,here=$('scbody').contains(was)?was.id?'#'+was.id:`[data-act="${was.dataset.act}"][data-val="${was.dataset.val}"]`:'',more=[['me',S,''],...shelf.map((q,i)=>!q.g&&!hid(q)?[i,q.s,q.pic]:0).filter(Boolean)];
  $('scbody').innerHTML=`${d?`<h3>Which dragon?</h3><div class="row">${G.list.map((q,i)=>btn('chip','pick',i,i===pick1,esc(gname(q)))).join('')}</div>
  <label for="scsize"><b>Size</b></label><div class="size"><span aria-hidden="true">Small</span><input type="range" id="scsize" min="20" max="160" step="1" value="${Math.round(d.k*100)}" aria-label="Size of ${esc(gname(d))}"><span aria-hidden="true">Big</span></div>
  <div class="row">${btn('chip','turn','',0,'Turn around')}${G.list.length>1?btn('chip','front','',0,'Bring to the front'):''}${btn('chip','out','',0,'Take out')}</div>`.replaceAll(' aria-pressed="false" data',' data'):'<p>There are no dragons in this scene. Add one below.</p>'}
  <h3>Add a dragon</h3>${G.list.length>=MOST?`<p>This scene is full. It holds ${MOST} dragons.</p>`:`<div class="grid">${more.map(([k,q,pic])=>btn('opt','join',k,false,`${pic?`<img src="${pic}" alt="">`:`<canvas id="scme" width="240" height="180"></canvas>`}${k==='me'?'The one I am making':esc(q.name||'No name yet')}`)).join('')}</div>`}
  <div class="two"><label for="scplace"><b>Place</b><select id="scplace">${GROUPS.map(([h,l])=>`<optgroup label="${h}">${o(l.filter(canSee).map(k=>[k,PLACE[k]]),G.scene)}</optgroup>`).join('')}</select></label><label for="sctime"><b>Time of day</b><select id="sctime">${o(TIMES,timeOf(G.scene,G.time))}</select></label></div>`;
  const m=$('scme');if(m&&G.list.length<MOST){m.style.background=TRIBES[S.tribe].ui[1];thumb(m,S,'all')}$('scquit').textContent=leaving?'Leave without keeping it?':'Back to my dragon';if(here)($('scbody').querySelector(here)||$('scbody').querySelector('button')).focus({preventScroll:true})}
function sceneSet(o,quiet){if(!G||o&&!G.list[pick1])return;edits++;if(o)Object.assign(G.list[pick1],o);kept=false;if(leaving){leaving=false;$('scquit').textContent='Back to my dragon'}if(!quiet)scenePanel();sceneDraw()}
const sact={pick(v){drag=null;pick1=+v;scenePanel();sceneDraw()},turn(){const d=G.list[pick1];sceneSet({s:{...d.s,facing:d.s.facing==='left'?'right':'left'}})},front(){drag=null;G.list.push(...G.list.splice(pick1,1));pick1=G.list.length-1;sceneSet()},
  out(){drag=null;G.list.splice(pick1,1);pick1=Math.max(0,G.list.length-1);sceneSet()},join(v){drag=null;if(G.list.length>=MOST)return;const s=v==='me'?S:shelf[v]?.s;if(!s||late(s))return;G.list.push({...spot(s,[.3,.7,.5,.2,.8,.4,.6,.5][G.list.length]),k:.55});pick1=G.list.length-1;sceneSet()}};
$('scbody').addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b&&G)sact[b.dataset.act](b.dataset.val)});
$('scbody').addEventListener('input',e=>{if(e.target.id==='scsize')sceneSet({k:num(+e.target.value/100,.2,1.6,.8)},true)});
$('scbody').addEventListener('change',e=>{const t=e.target;if(t.id==='scplace'){G.scene=t.value;sceneSet()}if(t.id==='sctime'){G.time=t.value;sceneSet()}});
let drag=null;const at=e=>{const b=$('sccv').getBoundingClientRect();return[(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height]};
function under([x,y]){let near=-1;for(let i=G.list.length-1;i>=0;i--){const d=G.list[i],p=live(d);if(!p)continue;const o=put1(d,p,SW,SH),b=outline(p),u=(x*SW-o.x)/o.q|0,v=(y*SH-o.y)/o.q|0;if(u<b[0]||u>b[2]||v<b[1]||v>b[3])continue;if(p.a[(v*p.c.width+u)*4+3]>40)return i;if(near<0||i===pick1)near=i}return near}
$('sccv').addEventListener('pointerdown',e=>{if(!G||drag)return;const q=at(e),i=under(q);if(i<0)return;if(i!==pick1){pick1=i;scenePanel()}const d=G.list[i];drag={id:e.pointerId,dx:d.x-q[0],dy:d.y-q[1]};$('sccv').setPointerCapture(e.pointerId);sceneDraw()});
$('sccv').addEventListener('pointermove',e=>{if(!G||!drag||e.pointerId!==drag.id)return;const q=at(e);sceneSet({x:num(q[0]+drag.dx,-1,2,.5),y:num(q[1]+drag.dy,-1,3,.9)},true)});
for(const t of['pointerup','pointercancel'])$('sccv').addEventListener(t,e=>{if(drag?.id===e.pointerId)drag=null});
$('sccv').addEventListener('keydown',e=>{const d=G?.list[pick1],m={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.02],ArrowDown:[0,.02]}[e.key];if(!d)return;if(m){e.preventDefault();sceneSet({x:num(d.x+m[0],-1,2,.5),y:num(d.y+m[1],-1,3,.9)},true)}else if(e.key==='+'||e.key==='='||e.key==='-'){e.preventDefault();sceneSet({k:num(d.k+(e.key==='-'?-.05:.05),.2,1.6,.8)})}});
// paint the scene without the dashed box. Each dragon is drawn at the size it has in the picture, so it stays sharp
function sceneShot(g,W,H,sharp,cb){const L=[];let left=g.list.length;const done=()=>scene(g.scene,g.time,img=>{const c=document.createElement('canvas');c.width=W;c.height=H;paintScene(c.getContext('2d'),W,H,img,L,g);cb(c)});if(!left)return done();g.list.forEach((d,i)=>sprite(d,sharp?Math.round(Math.max(480,Math.min(2000,W*d.k))):900,0,p=>{L[i]=[d,p];if(!--left)done()}))}
$('sckeep').onclick=()=>{if(!G?.list.length)return tell('Add a dragon first');if(keeping===G)return;if(!shelf.includes(from)&&shelfFull())return;
  // drawing takes a moment, and by then another scene may be open: remember what was kept, and where it goes
  const open=G,at0=edits,old=from,g=cleanScene(G);keeping=G;sceneShot(g,320,200,false,c=>{if(keeping===open)keeping=null;let pic=c.toDataURL('image/webp',.82);if(!pic.startsWith('data:image/webp'))pic=c.toDataURL('image/jpeg',.82);
  const was=shelf,i=old?shelf.indexOf(old):-1,it={g,pic};if(i<0&&shelfFull())return;shelf=i<0?[it,...shelf]:shelf.map((x,n)=>n===i?it:x);if(!keepShelf(was))return render();
  if(G===open){from=it;if(edits===at0){kept=true;leaving=false}$('sckeep').textContent='Kept!';setTimeout(()=>$('sckeep').textContent='Keep on my shelf',1600)}if(G)scenePanel();say('Kept on your shelf');render()})};
$('scsave').onclick=()=>{if(!G?.list.length)return tell('Add a dragon first');blob=null;picName='dragon-scene';$('picimg').removeAttribute('src');$('picimg').alt=`A scene with ${G.list.length} dragon${G.list.length>1?'s':''}`;$('pich').textContent='Your scene';how();$('pic').showModal();sceneShot(cleanScene(G),1600,1000,true,c=>c.toBlob(b=>{blob=b;$('picimg').src=c.toDataURL('image/png');how();say('Your picture is ready')},'image/png'))};
function sceneQuit(){if(!kept&&G?.list.length&&!leaving){leaving=true;$('scquit').textContent='Leave without keeping it?';say('You have not kept this scene yet');return false}G=null;drag=null;sprites=new Map();$('sc').close();return true}
$('scquit').onclick=sceneQuit;$('sc').addEventListener('cancel',e=>{e.preventDefault();sceneQuit()});

// ---------- start ----------
let sized=0;new ResizeObserver(()=>{if(!ready)return;clearTimeout(sized);sized=setTimeout(draw,120)}).observe($('view'));
function start(d){if(ready)return;ready=true;d=d||{};S=settle(clean(d.S||store.get('tu-maker-now',null)));step=d.step|0;if(TABS[d.tab]!==undefined)tab=d.tab;mixing=!!S.tribe2;shelf=store.get('tu-maker-shelf',[]);if(!Array.isArray(shelf))shelf=[];shelf=shelf.filter(x=>x&&(x.s||x.g)&&/^data:image\/(webp|png|jpeg);base64,[\w+/=]+$/.test(x.pic)).map(x=>x.g?{g:cleanScene(x.g),pic:x.pic}:{s:clean(x.s),pic:x.pic}).filter(x=>!x.g||x.g.list.length);after()}
start();
}
