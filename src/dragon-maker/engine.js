/* Talons United dragon maker: the drawing engine.
   drawDragon(spec, frame) paints one dragon and returns { w, h, data, feet, ground }.
   It runs in a worker (see the end of the file) or straight on the page, and in Node for tests.
   All shapes are "tubes": a curved line with a thickness that changes along it.  */
const Engine = (() => {
'use strict';
// ---------- small helpers ----------
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]], sub=(a,b)=>[a[0]-b[0],a[1]-b[1]], mul=(a,s)=>[a[0]*s,a[1]*s];
const lerp=(a,b,t)=>a+(b-a)*t, mixp=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
const len=a=>Math.hypot(a[0],a[1]), unit=a=>mul(a,1/(len(a)+1e-9));
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x;
const ss=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const mod=(a,b)=>a-b*Math.floor(a/b);
const interp=(x,xs,ys)=>{const n=xs.length;if(x<=xs[0])return ys[0];if(x>=xs[n-1])return ys[n-1];let i=1;while(xs[i]<x)i++;return lerp(ys[i-1],ys[i],(x-xs[i-1])/(xs[i]-xs[i-1]||1))};
const even=(t,ys)=>{const n=ys.length-1;if(!n)return ys[0];const q=clamp(t)*n,i=Math.min(n-1,q|0);return lerp(ys[i],ys[i+1],q-i)};
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hash=(a,b)=>{const q=Math.sin(a*127.1+b*311.7)*43758.5453;return q-Math.floor(q)};
// "rainbow" can stand in for any color. Each place starts at its own spot in the rainbow, so a rainbow belly still shows on rainbow scales.
const RAINBOW=['#f5333f','#ff8c1a','#ffdc2b','#3ccb5a','#1fa8f0','#6d55ee','#ee4fb4'],BOW={body:0,belly:6,pat:3,pat2:5,legC:1,wing:2,boneC:5,wingPat:4,horn:3,glow:4,gillC:3,wingIn:4,wingTip:6,wingEdge:5,wingLow:3,frill:4,backC:2,faceC:1,tailC:4},bowed=s=>Object.keys(BOW).filter(k=>s[k]==='rainbow');
const hx=h=>h==='rainbow'?[1,1,1]:[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const mix=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
const scale=(a,s)=>[a[0]*s,a[1]*s,a[2]*s], WHITE=[1,1,1];
const lum=c=>.3*c[0]+.59*c[1]+.11*c[2];
function crom(p,n=14){const P=[sub(mul(p[0],2),p[1]),...p,sub(mul(p[p.length-1],2),p[p.length-2])],o=[];
  for(let i=1;i<P.length-2;i++){const[a,b,c,d]=[P[i-1],P[i],P[i+1],P[i+2]];
    for(let k=0;k<n;k++){const t=k/n,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);o.push([f(0),f(1)])}}
  o.push(P[P.length-2]);return o}
const curve=(a,c,b,n=30)=>Array.from({length:n},(_,i)=>{const t=i/(n-1),u=1-t;return[u*u*a[0]+2*t*u*c[0]+t*t*b[0],u*u*a[1]+2*t*u*c[1]+t*t*b[1]]});
const quad=(a,b,bend,n=40)=>{const d=sub(b,a),L=len(d)+1e-9;return curve(a,add(mixp(a,b,.5),[-d[1]/L*bend,d[0]/L*bend]),b,n)};
const every=(a,k)=>a.filter((_,i)=>i%k===0);
/* tube through pts with radii r: numbers spread evenly, or [t,r] pairs */
function lin(pts,r,n=12,o={}){
  const sp=pts.length>2?crom(pts,n):Array.from({length:24},(_,i)=>mixp(pts[0],pts[1],i/23));
  const cum=[0];for(let i=1;i<sp.length;i++)cum.push(cum[i-1]+len(sub(sp[i],sp[i-1])));
  const L=cum[cum.length-1]||1e-6,m=Math.max(L/.9|0,8),X=new Float32Array(m),Y=new Float32Array(m),T=new Float32Array(m),U=new Float32Array(m);let R=new Float32Array(m),j=1;
  const pr=Array.isArray(r[0]),rt=pr?r.map(q=>q[0]):null,rr=pr?r.map(q=>q[1]):r;
  for(let i=0;i<m;i++){const u=L*i/(m-1);while(j<sp.length-1&&cum[j]<u)j++;const f=(u-cum[j-1])/(cum[j]-cum[j-1]||1);X[i]=lerp(sp[j-1][0],sp[j][0],f);Y[i]=lerp(sp[j-1][1],sp[j][1],f);U[i]=u;T[i]=u/L;R[i]=pr?interp(T[i],rt,rr):even(T[i],rr)}
  if(m>30){const e=Math.max(2,m/20|0),q=new Float32Array(m);let ker=[],s=0;for(let i=-e;i<=e;i++){const w=.5+.5*Math.cos(Math.PI*i/(e+1));ker.push(w);s+=w}
    for(let i=0;i<m;i++){let a=0;for(let k=-e;k<=e;k++)a+=ker[k+e]*R[clamp(i+k,0,m-1)];q[i]=a/s}
    if(R[m-1]<2)for(let i=0;i<m;i++)if(T[i]>.93)q[i]=R[i];R=q}
  const TX=new Float32Array(m),TY=new Float32Array(m);
  for(let i=0;i<m;i++){const a=Math.max(0,i-1),b=Math.min(m-1,i+1),dx=X[b]-X[a],dy=Y[b]-Y[a],l=Math.hypot(dx,dy)+1e-9;TX[i]=dx/l;TY[i]=dy/l}
  const t={n:m,X,Y,R,T,U,TX,TY,k:[4],z:[0],m:0,...o};
  t.p=i=>[X[i],Y[i]];t.t=i=>[TX[i],TY[i]];t.nn=i=>[TY[i],-TX[i]];t.at=q=>Math.round(clamp(q)*(m-1));return t}

// ---------- canvas made of plain numbers ----------
function Can(w,h,S,x0,y0){const n=w*h;const C={W:w,H:h,S,x0,y0,rgb:new Float32Array(n*3),a:new Float32Array(n),nz:{}};
  C.noise=k=>C.nz[k]||(C.nz[k]=noise(C,k));return C}
/* smooth noise tied to the drawing, not to the pixels, so small and big pictures match */
function noise(C,k){const c=k/3*1.7,{W,H,S,x0,y0}=C,i0=Math.floor(x0/c)-1,j0=Math.floor(y0/c)-1,nw=Math.ceil(W/S/c)+5,nh=Math.ceil(H/S/c)+5,o=new Float32Array(W*H),tmp=new Float32Array(W*nh);
  const g=(i,j)=>(hash(i+i0+k*7.3,j+j0)+hash(i+i0+91,j+j0+k*3.1)-1)*3.4;const lat=new Float32Array(nw*nh);for(let j=0;j<nh;j++)for(let i=0;i<nw;i++)lat[j*nw+i]=g(i,j);
  const w4=f=>{const a=1-f;return[a*a*a/6,(3*f*f*f-6*f*f+4)/6,(3*a*a*a-6*a*a+4)/6,f*f*f/6]};
  for(let x=0;x<W;x++){const q=(x/S+x0)/c-i0,i=Math.floor(q),w=w4(q-i);for(let j=0;j<nh;j++){const b=j*nw+i;tmp[j*W+x]=w[0]*lat[b-1]+w[1]*lat[b]+w[2]*lat[b+1]+w[3]*(lat[b+2]||0)}}
  for(let y=0;y<H;y++){const q=(y/S+y0)/c-j0,j=Math.floor(q),w=w4(q-j),a=(j-1)*W,b=j*W,d=(j+1)*W,e=Math.min(nh-1,j+2)*W,r=y*W;for(let x=0;x<W;x++)o[r+x]=1.55*(w[0]*tmp[a+x]+w[1]*tmp[b+x]+w[2]*tmp[d+x]+w[3]*tmp[e+x])}
  return o}
function blur(src,W,H,s){ // gaussian; short kernel when small, three box passes when wide
  if(s<.32)return Float32Array.from(src);const a=new Float32Array(W*H),b=new Float32Array(W*H);
  if(s<2.6){const r=Math.ceil(s*2.6),k=[];let t=0;for(let i=0;i<=r;i++){k[i]=Math.exp(-i*i/(2*s*s));t+=i?2*k[i]:k[i]}for(let i=0;i<=r;i++)k[i]/=t;
    for(let y=0;y<H;y++){const o=y*W;for(let x=0;x<W;x++){let v=src[o+x]*k[0];if(x>=r&&x<W-r)for(let i=1;i<=r;i++)v+=k[i]*(src[o+x-i]+src[o+x+i]);else for(let i=1;i<=r;i++)v+=k[i]*(src[o+Math.max(0,x-i)]+src[o+Math.min(W-1,x+i)]);a[o+x]=v}}
    for(let y=0;y<H;y++){const o=y*W;for(let x=0;x<W;x++)b[o+x]=a[o+x]*k[0];for(let i=1;i<=r;i++){const u=Math.max(0,y-i)*W,d=Math.min(H-1,y+i)*W,q=k[i];for(let x=0;x<W;x++)b[o+x]+=q*(a[u+x]+a[d+x])}}return b}
  const ideal=Math.sqrt(4*s*s+1);let wl=Math.floor(ideal);if(wl%2===0)wl--;const mm=Math.round((12*s*s-3*wl*wl-12*wl-9)/(-4*wl-4));let A=src,B=a,D=b;
  for(let p=0;p<3;p++){const r=((p<mm?wl:wl+2)-1)/2,q=1/(2*r+1);
    for(let y=0;y<H;y++){const o=y*W,f=A[o],l=A[o+W-1];let v=f*(r+1);for(let i=0;i<r;i++)v+=A[o+Math.min(i,W-1)];for(let x=0;x<W;x++){v+=(x+r<W?A[o+x+r]:l);v-=(x-r-1>=0?A[o+x-r-1]:f);B[o+x]=v*q+(x===-1?0:0)}}
    const sum=new Float32Array(W),out=D;for(let x=0;x<W;x++)sum[x]=B[x]*(r+1);for(let i=0;i<r;i++){const o=Math.min(i,H-1)*W;for(let x=0;x<W;x++)sum[x]+=B[o+x]}
    for(let y=0;y<H;y++){const o=y*W,u=Math.min(H-1,y+r)*W,d=Math.max(0,y-r-1)*W;for(let x=0;x<W;x++){sum[x]+=B[u+x]-B[d+x];out[o+x]=sum[x]*q}}
    if(p===0){A=out;D=new Float32Array(W*H)}else{const t=A===src?new Float32Array(W*H):A;A=out;D=t}}
  return A}
function edt(zero,W,H){ // exact distance to the nearest marked pixel
  const INF=1e12,f=new Float64Array(Math.max(W,H)),g=new Float32Array(W*H),v=new Int32Array(Math.max(W,H)),z=new Float64Array(Math.max(W,H)+1);
  const pass=(n,get,set)=>{let k=0;v[0]=0;z[0]=-INF;z[1]=INF;for(let q=0;q<n;q++)f[q]=get(q);for(let q=1;q<n;q++){let s;do{const p=v[k];s=((f[q]+q*q)-(f[p]+p*p))/(2*q-2*p)}while(s<=z[k]&&--k>=0);k++;v[k]=q;z[k]=s;z[k+1]=INF}k=0;for(let q=0;q<n;q++){while(z[k+1]<q)k++;const d=q-v[k];set(q,d*d+f[v[k]])}};
  for(let y=0;y<H;y++){const o=y*W;let d=1e5;for(let x=0;x<W;x++){d=zero[o+x]?0:d+1;g[o+x]=d}d=1e5;for(let x=W-1;x>=0;x--){d=zero[o+x]?0:d+1;if(d<g[o+x])g[o+x]=d}}
  for(let x=0;x<W;x++)pass(H,q=>g[q*W+x]**2,(q,val)=>{g[q*W+x]=val});
  for(let i=0;i<g.length;i++)g[i]=Math.sqrt(g[i]);return g}
function polymask(B,pts){ // soft-edged filled shape inside box B
  const{w,h}=B,m=new Float32Array(w*h),n=pts.length,X=pts.map(p=>(p[0]-B.wx)*B.S),Y=pts.map(p=>(p[1]-B.wy)*B.S),Q=4;
  for(let y=0;y<h;y++)for(let s=0;s<Q;s++){const yy=y+(s+.5)/Q,xs=[];for(let i=0,j=n-1;i<n;j=i++)if((Y[i]>yy)!==(Y[j]>yy))xs.push(X[i]+(yy-Y[i])/(Y[j]-Y[i])*(X[j]-X[i]));xs.sort((a,b)=>a-b);
    for(let i=0;i+1<xs.length;i+=2){const a=Math.max(0,xs[i]),b=Math.min(w,xs[i+1]);if(b<=a)continue;const ia=a|0,ib=Math.min(w-1,b|0);if(ia===ib)m[y*w+ia]+=(b-a)/Q;else{m[y*w+ia]+=(ia+1-a)/Q;for(let x=ia+1;x<ib;x++)m[y*w+x]+=1/Q;m[y*w+ib]+=(b-ib)/Q}}}
  return m}
function stroke(B,m,pts,wd,v=1){const{w,h,S}=B,r=Math.max(.5,wd*S/2);for(let i=1;i<pts.length;i++){const ax=(pts[i-1][0]-B.wx)*S,ay=(pts[i-1][1]-B.wy)*S,bx=(pts[i][0]-B.wx)*S,by=(pts[i][1]-B.wy)*S,dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy+1e-9;
  const x0=Math.max(0,Math.min(ax,bx)-r-1|0),x1=Math.min(w-1,Math.max(ax,bx)+r+1|0),y0=Math.max(0,Math.min(ay,by)-r-1|0),y1=Math.min(h-1,Math.max(ay,by)+r+1|0);
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const t=clamp(((x+.5-ax)*dx+(y+.5-ay)*dy)/L),q=clamp(r+.5-Math.hypot(x+.5-ax-t*dx,y+.5-ay-t*dy))*v;if(q>m[y*w+x])m[y*w+x]=q}}}
function box(C,pts,pad){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of pts){a=Math.min(a,p[0]);b=Math.min(b,p[1]);c=Math.max(c,p[0]);d=Math.max(d,p[1])}
  const x0=Math.max(0,Math.floor((a-pad-C.x0)*C.S)),y0=Math.max(0,Math.floor((b-pad-C.y0)*C.S)),x1=Math.min(C.W,Math.ceil((c+pad-C.x0)*C.S)),y1=Math.min(C.H,Math.ceil((d+pad-C.y0)*C.S));
  if(x1-x0<2||y1-y0<2)return null;return{x:x0,y:y0,w:x1-x0,h:y1-y0,S:C.S,wx:C.x0+x0/C.S,wy:C.y0+y0/C.S}}
const put=(C,i,r,g,b,a)=>{const q=1-a,j=i*3;C.rgb[j]=r*a+C.rgb[j]*q;C.rgb[j+1]=g*a+C.rgb[j+1]*q;C.rgb[j+2]=b*a+C.rgb[j+2]*q;C.a[i]=a+C.a[i]*q};

// ---------- light ----------
const LT=(()=>{const v=[-.42,-.68,.6],l=Math.hypot(...v);return v.map(q=>q/l)})(),HV=(()=>{const v=[LT[0],LT[1],LT[2]+1],l=Math.hypot(...v);return v.map(q=>q/l)})();
const steps=(l,c,v,e=.035)=>{let o=v[0];for(let i=0;i<c.length;i++)o+=(v[i+1]-v[i])*ss(c[i]-e,c[i]+e,l);return o};
const C1=[.24,.44,.66,.88],V1=[.36,.46,.60,.76,.92],C2=[.36,.54,.72,.9],V2=[.50,.58,.68,.80,.95];
function hatch(l,X,Y,S,n9,n28,k,th){n9*=.16;const f=(q,p,d)=>clamp((d-Math.abs(mod(q/p,1)-.5)*2)*p*S*.55);const a=X*.8+Y*.6+1.1*n28,b=X*.95-Y*.31+1.1*n28;
  if(l+n9*.3>th)return 0;return clamp(f(a,4.6,.10+.55*clamp((th-l+n9*.3)*2.2,0,.6))*ss(th,th-.10,l+n9*.3)*.62+f(b,5.4,.32)*ss(th-.2,th-.3,l+n9*.3)*.5)*k}
let sh=0,sid=0,se=0; // one scale: height, a random number for it, and how far in from its edge we are
function scaleAt(a,b){sh=0;sid=0;se=0;const fa=Math.floor(a);for(let q=2;q>0;q--){const j=fa+q,da=(j-a)/1.62;if(da>=1)continue;const off=.5*mod(j,2),k=Math.floor(b-off+.5),db=Math.abs(b-off-k),w=.6*Math.sqrt(Math.max(0,1-Math.pow(da,2.2)));if(db>w)continue;
  const e=db/(w+1e-3);sh=(.3+.7*da)*(1-.55*e*e*e)*(1-ss(.86,1,da)*.6)+.1*(1-clamp(db*6));sid=hash(j,k);se=Math.min(w-db,(1-da)*1.1);return}}

// for a rainbow: shrink a box to the part where this color shows
function trim(C,B){if(!B||!C.by)return B;let a=1e9,b=1e9,c=-1,d=-1;for(let y=0;y<B.h+8;y+=8)for(let x=0;x<B.w+8;x+=8)if(C.by(x+B.x,y+B.y)){a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)}
  if(c<0)return null;a=Math.max(0,a-8);b=Math.max(0,b-8);c=Math.min(B.w,c+8);d=Math.min(B.h,d+8);return c-a<2||d-b<2?null:{...B,x:B.x+a,y:B.y+b,w:c-a,h:d-b,wx:B.wx+a/B.S,wy:B.wy+b/B.S}}
/* smoothly joined tubes, lit as one form */
function solid(C,tubes,pal,mats,o={}){
  const{amb=.24,contrast=1,pattern=null,decal=null,shadow=.45}=o;tubes=tubes.filter(Boolean);if(!tubes.length)return;
  const all=[];for(const t of tubes){t.rm=0;for(let i=0;i<t.n;i++)if(t.R[i]>t.rm)t.rm=t.R[i];for(let i=0;i<t.n;i+=4)all.push([t.X[i],t.Y[i]]);all.push(t.p(t.n-1))}
  const B0=box(C,all,Math.max(...tubes.map(t=>t.rm))+14);if(!B0)return;const at=C.sh?C.sh.k++:0,Bx=trim(C,B0);if(!Bx)return;const{w:W,h:H,S}=Bx,N=W*H,wx=Bx.wx,wy=Bx.wy;
  const F=()=>new Float32Array(N),z=F().fill(-60),sd=F().fill(60),best=F().fill(-1e3),U=F(),V=F(),T=F(),RR=F().fill(1),CEL=F().fill(1),M=new Int8Array(N).fill(-1),TI=new Int16Array(N).fill(-1),BV=F().fill(-9);
  const cand=new Int32Array(4096);
  tubes.forEach((t,ti)=>{const km=Math.max(...t.k),pad=t.rm+km+3,fl=t.flat||1;let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=0;i<t.n;i++){a=Math.min(a,t.X[i]);c=Math.max(c,t.X[i]);b=Math.min(b,t.Y[i]);d=Math.max(d,t.Y[i])}
    const x0=Math.max(0,Math.floor((a-pad-wx)*S)),x1=Math.min(W,Math.ceil((c+pad-wx)*S)),y0=Math.max(0,Math.floor((b-pad-wy)*S)),y1=Math.min(H,Math.ceil((d+pad-wy)*S)),G=8,st=8,hd=G*.7072/S+.5;
    for(let by=y0;by<y1;by+=G)for(let bx=x0;bx<x1;bx+=G){if(C.by&&!C.by(bx+G/2+Bx.x,by+G/2+Bx.y))continue;const cx=wx+(bx+G/2)/S,cy=wy+(by+G/2)/S;let dm=1e9;for(let i=st/2|0;i<t.n;i+=st){const q=(t.X[i]-cx)**2+(t.Y[i]-cy)**2;if(q<dm)dm=q}
      dm=Math.sqrt(dm);if(dm>pad+hd+st)continue;const lim=(dm+2*hd+st)**2;let nc=0;for(let i=st/2|0;i<t.n+st/2;i+=st){const q=Math.min(i,t.n-1);if((t.X[q]-cx)**2+(t.Y[q]-cy)**2<=lim)cand[nc++]=i-(st/2|0)}
      const ye=Math.min(by+G,y1),xe=Math.min(bx+G,x1);
      for(let y=by;y<ye;y++)for(let x=bx;x<xe;x++){const px=wx+(x+.5)/S,py=wy+(y+.5)/S;let bd=1e12,bi=0;for(let q=0;q<nc;q++)for(let i=cand[q],e=Math.min(i+st,t.n);i<e;i++){const dx=t.X[i]-px,dy=t.Y[i]-py,g=dx*dx+dy*dy;if(g<bd){bd=g;bi=i}}
        const ds=Math.sqrt(bd);if(ds>pad)continue;const r=t.R[bi],rx=px-t.X[bi],ry=py-t.Y[bi],side=rx*t.TY[bi]-ry*t.TX[bi],al=rx*t.TX[bi]+ry*t.TY[bi],k=even(t.T[bi],t.k),sdi=ds-r,rs=Math.max(r,.3);if(t.trunk&&sdi<0)BV[y*W+x]=side/rs;if(t.hip&&t.T[bi]<t.hip&&BV[y*W+x]>-.30)continue; // a leg starts at the top of the underbelly
        const zi=(sdi<0?Math.sqrt(Math.max(0,1-(ds/rs)**2))*r*fl:-sdi*(1+14/Math.max(k,1)))+even(t.T[bi],t.z),j=y*W+x;
        let h=Math.max(0,k-Math.abs(z[j]-zi))/k;z[j]=Math.max(z[j],zi)+h*h*k*.25;h=Math.max(0,k-Math.abs(sd[j]-sdi))/k;sd[j]=Math.min(sd[j],sdi)-h*h*k*.25;
        if(zi>best[j]){best[j]=zi;U[j]=t.U[bi]+al;V[j]=clamp(side/rs,-1,1);T[j]=t.T[bi];RR[j]=r;M[j]=t.m;TI[j]=ti;CEL[j]=t.cell||clamp(r*.27,2.6,9)}}}});
  // average scale size for each material
  const cs=mats.map(()=>[0,0]);for(let i=0;i<N;i++)if(sd[i]<2&&M[i]>=0){cs[M[i]][0]+=CEL[i];cs[M[i]][1]++}
  const cel=C.sh&&C.sh.i?C.sh.cel[at]:cs.map(q=>q[1]?q[0]/q[1]:1);if(C.sh&&!C.sh.i)C.sh.cel[at]=cel;
  const n3=C.noise(3),n9=C.noise(9),n28=C.noise(28),n80=C.noise(80),bump=F(),tone=F(),bs=new Float32Array(N*3),FW=F(),D={f:0}; // FW: how much of a face color is here, so its highlights and shadows match it
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(sd[i]>=2||M[i]<0)continue;const m=mats[M[i]],g=(y+Bx.y)*C.W+x+Bx.x,u=U[i],v=V[i],t=T[i],r=RR[i],b=Math.asin(v)*r,ce=cel[M[i]]*(pattern&&m.pat&&pattern.cell||1);let c=m.c;
    if(m.top)c=mix(c,m.top,ss(.15,.95,v)*(m.topa??.55));if(m.end)c=mix(c,m.end,ss(m.e0??.2,1,t));
    let bu=0,to=0;if(m.tex==='scale')scaleAt(u/ce,b/ce);
    if(pattern&&m.pat){D.u=u;D.v=v;D.t=t;D.r=r;D.b=b;D.m=M[i];D.x=wx+(x+.5)/S;D.y=wy+(y+.5)/S;D.n=n28[g];D.n2=n80[g];D.n9=n9[g];D.id=sid;D.h=sh;D.e=se;D.leg=tubes[TI[i]].leg;c=pattern(c,D);FW[i]=D.f}
    if(m.tex==='scale'){bu=sh*(m.amp??.3)*ce*ss(1.02,.8,Math.abs(v));to=(sid-.5)*(m.var??.22)+(sh-.62)*.34;
      if(m.belly){const be=ss(-.24,-.42,v);if(be>0){const pl=mod(u/(m.plate||8.5),1),ph=Math.pow(pl,.8)*(1-ss(.88,1,pl));c=mix(c,m.belly,be);if(m.bline)c=mix(c,m.bline,ss(.115,.075,Math.abs(v+.33))*.95);bu=lerp(bu,ph*2.1,be);to=lerp(to,(ph-.55)*.3,be)}}}
    else if(m.tex==='ring'){const pl=mod(u/(m.ring||5)+.5*v*v,1),ph=pl*(1-ss(.8,1,pl)),q=ss(1,.35,t);bu=ph*1.1*q*clamp(r/6);to=(ph-.4)*.25*q+.06*n3[g]}
    else{bu=.16*n3[g];to=.05*n9[g]}
    bump[i]=bu;tone[i]=to;bs[i*3]=c[0];bs[i*3+1]=c[1];bs[i*3+2]=c[2]}
  // soften colour and scales where a leg or the neck joins the body
  const sk=new Uint8Array(N),ed=new Uint8Array(N),hp=new Uint8Array(N),lg=i=>tubes[TI[i]].leg;let any=0,hips=0;for(let i=0;i<N;i++)sk[i]=sd[i]<2&&(M[i]===0||M[i]===1||M[i]===5)?1:0;
  for(let y=1;y<H;y++)for(let x=1;x<W;x++){const i=y*W+x;if(!sk[i])continue;for(const j of[i-1,i-W])if(sk[j]&&TI[j]!==TI[i]){if(M[j]!==M[i]&&(lg(i)||lg(j))&&!(lg(i)&&lg(j))){hp[i]=1;hips=1}else{ed[i]=1;any=1}}}
  let seam=F();if(any){const dd=edt(ed,W,H);for(let i=0;i<N;i++)if(sk[i])seam[i]=Math.exp(-((dd[i]/S/clamp(RR[i]*.42,2.5,13))**2));seam=blur(seam,W,H,1.5*S);
    const sf=Float32Array.from(sk),den=blur(sf,W,H,7*S);for(let q=0;q<3;q++){const ch=F();for(let i=0;i<N;i++)ch[i]=sk[i]?bs[i*3+q]:0;const f=blur(ch,W,H,7*S);for(let i=0;i<N;i++)if(sk[i])bs[i*3+q]=lerp(bs[i*3+q],f[i]/Math.max(den[i],.01),seam[i])}
    for(let i=0;i<N;i++){if(!sk[i]){seam[i]=0;continue}bump[i]*=1-.75*seam[i];tone[i]*=1-.8*seam[i]}}
  let zc=F();for(let i=0;i<N;i++)zc[i]=Math.max(z[i],-6);zc=blur(zc,W,H,.9*S);const zb=F(),zd=F();for(let i=0;i<N;i++){zb[i]=zc[i]+bump[i];zd[i]=zc[i]+1.25*bump[i]}
  const g7=blur(zc,W,H,7*S),g16=blur(zb,W,H,1.6*S),g11=blur(zd,W,H,1.1*S),g22=blur(zc,W,H,2.2*S);let l=F();const NX=F(),NY=F(),NN=F(),BY=F(),BN=F();
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(sd[i]>2.5)continue;const a=x?i-1:i,b=x<W-1?i+1:i,c=y?i-W:i,d=y<H-1?i+W:i;
    let gx=(zb[b]-zb[a])*S/2,gy=(zb[d]-zb[c])*S/2,n=1/Math.sqrt(gx*gx+gy*gy+1);NX[i]=-gx*n;NY[i]=-gy*n;NN[i]=n;const dl=NX[i]*LT[0]+NY[i]*LT[1]+n*LT[2];
    gx=(zc[b]-zc[a])*S/2;gy=(zc[d]-zc[c])*S/2;n=1/Math.sqrt(gx*gx+gy*gy+1);BY[i]=-gy*n;BN[i]=n;const fm=-gx*n*LT[0]-gy*n*LT[1]+n*LT[2];
    const ao=clamp((g7[i]-zc[i])/16)*.5+clamp((g16[i]-zb[i])/2.2)*.55;
    l[i]=clamp(amb+contrast*(.62*clamp(fm)+.36*clamp(dl,-.3,1))+tone[i]*.8-ao*.26+.16*clamp(BY[i]*.9-.35),0,1.15)}
  const l0=blur(l,W,H,.7*S),AL=F();for(let i=0;i<N;i++)AL[i]=clamp(.5-sd[i]*S);
  if(shadow){const q=blur(AL,W,H,7*S),dx=3*S|0,dy=7*S|0,k=pal.deep.map(v=>v*.35);for(let y=dy;y<H;y++)for(let x=dx;x<W;x++){const i=y*W+x,t=q[i-dy*W-dx]*(1-AL[i])*shadow*.5;if(t<.004)continue;const g=((y+Bx.y)*C.W+x+Bx.x),tt=t*C.a[g];for(let c=0;c<3;c++)C.rgb[g*3+c]=C.rgb[g*3+c]*(1-tt)+k[c]*tt}}
  const hd=hips?edt(hp,W,H):null,ink=pal.deep.map(v=>v*.42),c=[0,0,0],I={},fq=ss(.35,1.35,S);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,al=AL[i];if(al<=0||C.on&&!C.on(x+Bx.x,y+Bx.y))continue;const m=mats[Math.max(0,M[i])],g=(y+Bx.y)*C.W+x+Bx.x,X=wx+(x+.5)/S,Y=wy+(y+.5)/S,L=lerp(steps(l0[i],C1,V1),l[i],.3),him=m.himix??.62,lom=m.lomix??.4,lk=m.lom??.5;
    const hn=ss(.55,1.15,L),ln=ss(0,.55,L),sp=clamp(NX[i]*HV[0]+NY[i]*HV[1]+NN[i]*HV[2]),spc=ss(.10,.16,Math.pow(sp,38)*(m.spec??.25))*.16,rim=clamp(1-BN[i])**3*clamp(-BY[i])*.10;
    const ht=hatch(l0[i],X,Y,S,n9[g],n28[g],.2,.42)*al,fine=clamp((g11[i]-zd[i]-.16)/.34)*.5*fq,cr=clamp((g22[i]-zc[i]-.42)/.75)*.45*ss(0,3,-sd[i])*(1-.65*seam[i]),out=clamp((sd[i]+.95+.45*clamp(BY[i],-1,1)+.22*n28[g])*S*.8+.5)*.93,k=Math.max(fine,cr,out,hd?clamp((.8-hd[i]/S)*S*.8+.5)*.78:0);
    for(let q=0;q<3;q++){const b=bs[i*3+q],fw=FW[i],hi=lerp(b,lerp(m.hi[q],b*.6+.4,fw),him),lo=lerp(b*lk,lerp(m.lo[q],b*.34,fw*.7),lom);let v=L<.55?lerp(lo,b,ln):lerp(b,hi,hn);v+=spc*(q===2?.9:1);v=lerp(v,hi*1.1,rim);v=lerp(v,ink[q],ht);c[q]=lerp(v,ink[q],k)}
    if(decal){I.X=X;I.Y=Y;I.U=U[i];I.V=V[i];I.T=T[i];I.M=M[i];I.l=L;decal(c,I)}
    put(C,g,clamp(c[0]),clamp(c[1]),clamp(c[2]),al)}}

/* thin skin of a wing, ear or sail, stretched over bones */
function membrane(C,poly,bones,pal,W0,o={}){
  const{amb=.4,seed=1,paint=null,billow=13,fold=1,alpha=1}=o,B=box(C,poly,4);if(!B)return;const{w:W,h:H,S}=B,N=W*H,at=C.sh?C.sh.w++:0,old=C.sh&&C.sh.i?C.sh.skin[at]:null;let m,db,de,df=null,l,L=0;const n9=C.noise(9),n28=C.noise(28),n80=C.noise(80);for(const p of poly)L=Math.max(L,len(sub(p,W0)));L*=.96;const d={L},ink=pal.deep.map(v=>v*.42);
  if(old)({m,db,de,df,l}=old);else{m=polymask(B,poly);
  const lineM=new Float32Array(N);for(const b of bones)stroke(B,lineM,b,1/S,1);const zero=new Uint8Array(N),out=new Uint8Array(N);let any=0;for(let i=0;i<N;i++){if(lineM[i]>.5){zero[i]=1;any=1}if(m[i]<=.5)out[i]=1}
  db=any?edt(zero,W,H):new Float32Array(N).fill(1e3);de=edt(out,W,H);if(pal.wingEdge){const lead=new Float32Array(N).fill(0),near=new Uint8Array(N),open=new Uint8Array(N);for(const b of[...bones,...(o.lead||[])])stroke(B,lead,b,1/S,1);for(let i=0;i<N;i++)if(lead[i]>.5)near[i]=1;const dl=edt(near,W,H);
    for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(out[i]&&dl[i]/S>6&&!(out[i-1]&&out[i+1]&&out[i-W]&&out[i+W]))open[i]=1}df=edt(open,W,H)} // how far to the nearest edge that has no bone
  const r=rng(seed*77),fz=[[23,1],[41,.7],[77,.45]].map(([f,a])=>[f,a,r()*6,.012*(r()-.5)]);let z=new Float32Array(N);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;db[i]/=S;de[i]/=S;if(!m[i])continue;const dx=B.wx+(x+.5)/S-W0[0],dy=B.wy+(y+.5)/S-W0[1],rad=Math.hypot(dx,dy),th=Math.atan2(dy,dx),n=n80[(y+B.y)*C.W+x+B.x];let q=0;if(fold)for(const f of fz)q+=f[1]*Math.sin(th*f[0]+f[2]+1.6*n+rad*f[3]);
    z[i]=billow*(1-Math.exp(-db[i]/20))+fold*q*.55*ss(0,.5,rad/L)*clamp(db[i]/9)}
  z=blur(z,W,H,.8*S);l=new Float32Array(N);for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x,gx=(z[i+1]-z[i-1])*S/2,gy=(z[i+W]-z[i-W])*S/2,n=1/Math.sqrt(gx*gx+gy*gy+1);l[i]=clamp(amb+.72*clamp((-gx*LT[0]-gy*LT[1]+LT[2])*n)-.02,0,1.1)}
  l=blur(l,W,H,.8*S);if(C.sh)C.sh.skin[at]={m,db,de,df,l}}
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(m[i]<=0||C.on&&!C.on(x+B.x,y+B.y))continue;const g=(y+B.y)*C.W+x+B.x,X=B.wx+(x+.5)/S,Y=B.wy+(y+.5)/S,rad=Math.hypot(X-W0[0],Y-W0[1])/L;let b=mix(pal.memb2,pal.memb,ss(.1,.95,clamp(rad)+.05*n28[g]));
    if(paint){d.X=X;d.Y=Y;d.rad=rad;d.db=db[i];d.de=de[i];d.free=df?ss(11,4,df[i]/S-de[i]):0;d.n28=n28[g];d.n80=n80[g];d.th=Math.atan2(Y-W0[1],X-W0[0]);b=paint(b,d)}
    b=mix(b,pal.deep,Math.exp(-db[i]/5)*.20+Math.exp(-de[i]/2.2)*.16);const L_=lerp(steps(l[i],C2,V2),l[i],.35),hn=ss(.62,1.15,L_),ln=ss(0,.62,L_);
    const ht=hatch(l[i]+.10*(1-Math.exp(-db[i]/12)),X,Y,S,n9[g],n28[g],.12,.60)*clamp(de[i]/3),e=clamp((1.15+.25*n28[g]-de[i])*S*.8+.5)*.93,c=[0,0,0];
    for(let q=0;q<3;q++){const lo=lerp(b[q]*.62,pal.deep[q],.28),hi=lerp(b[q],lerp(pal.light[q],1,.4),.4);let v=L_<.62?lerp(lo,b[q],ln):lerp(b[q],hi,hn);v=lerp(v,ink[q],ht);c[q]=clamp(lerp(v,ink[q],e))}
    put(C,g,c[0],c[1],c[2],Math.min(1,m[i])*alpha)}}

// ---------- poses: where every joint goes (drawing units) ----------
const POSES={
fly:{head:[776,196,14],sp:[[30,560],[95,618],[190,612],[275,552],[360,480],[455,432],[550,402],[622,346],[656,272],[700,218],[768,200]],neck:6,hip:3,r0:1.2,
 prof:[[95,618,7],[190,612,13.5],[275,552,21],[340,498,30],[400,458,36],[470,427,37],[545,403,45],[590,378,43],[630,330,31],[656,272,23.5],[690,228,20]],t0:[95,618],Sh:[545,366],
 H1:[[[405,462],[378,505],[348,543],[312,556],[272,574]],[36,31,16,10.5,8.5],1],F1:[[[566,408],[584,448],[604,481],[636,489],[672,494]],[33,23,13,10,8],.9],
 H2:[[[440,452],[424,498],[402,538],[370,553],[332,572]],[32,27,14,9.5,7.6],.88],F2:[[[606,384],[630,416],[652,448],[684,446],[716,440]],[27,19,11,8.6,7],.8],
 near:{so:[549,380],e:[474,226],w:[405,55],tips:[[95,40],[35,215],[80,360],[205,440]],h:[356,480],under:[559,414],lead:[601,362],b:[-30,-22,-14,-6],th:[[-2,4],[4,-14],[24,-33]]},
 far:{so:[577,362],e:[690,216],w:[770,95],tips:[[1010,60],[1030,205],[950,318],[820,372]],h:[575,424],under:[587,396],lead:[543,344],b:[30,22,14,6],th:[[-2,4],[4,-14],[24,-33]]},depth:.24,
 bf:[[[577,362],[1008,60],1],[[581,372],[985,290],.78]],bn:[[[519,394],[46,300],.85],[[549,380],[150,-10],1]]},
stand:{ground:1,head:[850,166,6],sp:[[20,560],[70,604],[140,596],[200,530],[262,456],[346,408],[440,390],[530,390],[616,374],[688,326],[732,262],[774,200],[844,168]],neck:8,hip:4,r0:1.4,
 prof:[[70,604,6],[140,596,11.5],[200,530,18],[262,456,26],[346,408,35],[410,394,38],[480,390,39],[560,388,44],[616,374,41],[680,332,30],[732,262,23.5],[774,200,20.5]],t0:[140,596],Sh:[566,376],
 H1:[[[346,412],[352,474],[312,522],[320,580],[344,608]],[40,32,16.5,11.5,9.8],1.05],F1:[[[592,406],[602,470],[590,520],[606,576],[630,606]],[33,24,14.5,11.5,9.8],1],
 H2:[[[406,404],[432,464],[412,512],[432,564],[456,590]],[34,27,14.5,10.4,9],.95],F2:[[[642,390],[668,448],[664,500],[688,550],[714,582]],[27,19,12.5,10,8.5],.9],
 near:{so:[556,362],e:[486,248],w:[560,92],tips:[[236,-62],[144,60],[158,196],[250,310]],h:[360,372],under:[568,388],lead:[612,350],b:[-40,-30,-18,-8],th:[[3,3],[10,-12],[30,-26]]},
 far:{so:[606,356],e:[640,246],w:[742,112],tips:[[1010,-20],[1040,130],[970,250],[850,318]],h:[690,340],under:[610,372],lead:[660,310],b:[34,24,14,6],th:[[-3,3],[0,-14],[-12,-32]]},depth:.17,
 bf:[[[606,356],[900,-120],1],[[610,360],[1040,60],.78]],bn:[[[536,374],[110,170],.85],[[556,362],[290,-110],1]]},
sit:{ground:1,head:[742,56,-20],sp:[[120,560],[60,600],[78,650],[170,668],[268,640],[340,572],[396,492],[450,420],[510,356],[566,290],[604,214],[642,136],[684,82],[738,60]],neck:9,hip:5,r0:1.5,
 prof:[[60,600,6],[78,650,9],[170,668,15],[268,640,27],[340,572,42],[396,492,45],[450,420,46],[510,356,44],[566,290,33],[604,214,25],[660,116,21]],t0:[170,668],Sh:[496,386],
 H1:[[[352,566],[434,560],[452,612],[404,660],[452,684]],[46,40,20,13,10.5],1.08],F1:[[[516,398],[502,478],[536,548],[546,622],[570,676]],[36,26,15.5,12.5,10.5],1.05],
 H2:[[[404,548],[486,548],[502,598],[470,640],[520,664]],[36,30,16,11,9],.92],F2:[[[556,386],[566,466],[604,530],[622,596],[650,646]],[29,21,13,11,9],.92],
 near:{so:[486,372],e:[372,300],w:[392,146],tips:[[70,40],[-20,200],[22,340],[110,440]],h:[300,500],under:[500,404],lead:[556,310],b:[-34,-26,-16,-8],th:[[3,3],[6,-14],[22,-32]]},
 far:{so:[536,350],e:[462,236],w:[500,70],tips:[[236,-90],[150,20],[160,140],[240,240]],h:[410,420],under:[540,372],lead:[592,270],b:[-34,-26,-16,-8],th:[[3,3],[6,-14],[22,-32]]},depth:.20,
 bf:[[[520,356],[330,-90],.92]],bn:[[[462,420],[10,420],.8],[[478,380],[100,30],1]]},
swoop:{head:[838,352,20],sp:[[20,96],[66,60],[128,70],[196,128],[262,196],[340,250],[430,284],[520,300],[604,300],[676,288],[744,288],[800,312],[836,350]],neck:8,hip:5,r0:1.5,
 prof:[[66,60,6],[128,70,11],[196,128,18],[262,196,26],[340,250,32],[410,278,35],[470,292,36],[550,302,41],[604,300,39],[670,290,28],[744,288,22]],t0:[128,70],Sh:[560,290],
 H1:[[[352,272],[330,332],[276,340],[236,320],[200,300]],[33,28,15,10.5,8.5],1],F1:[[[582,334],[560,394],[596,440],[646,452],[690,462]],[31,22,13,10.4,8.6],1],
 H2:[[[400,300],[392,362],[346,384],[306,374],[268,360]],[29,24,13,9.5,7.8],.9],F2:[[[630,322],[636,376],[682,408],[730,408],[772,412]],[25,18,11.5,9.2,7.8],.88],
 near:{so:[550,284],e:[470,150],w:[500,-14],tips:[[214,-190],[96,-60],[106,86],[196,186]],h:[366,254],under:[562,304],lead:[612,268],b:[-34,-26,-16,-8],th:[[-2,4],[4,-14],[24,-33]]},
 far:{so:[592,280],e:[690,156],w:[752,16],tips:[[1016,-110],[1064,36],[1000,170],[880,250]],h:[690,296],under:[602,296],lead:[640,250],b:[34,24,14,6],th:[[2,4],[-2,-14],[-16,-33]]},depth:.22,
 bf:[[[590,280],[880,-110],1],[[588,290],[1020,50],.78]],bn:[[[536,292],[120,-70],.85],[[550,274],[352,-170],1]]},
sniff:{ground:1,head:[836,528,30],sp:[[52,176],[20,226],[20,300],[66,366],[150,398],[240,392],[330,372],[430,368],[530,384],[622,402],[692,404],[752,430],[796,474],[832,528]],neck:9,hip:5,r0:1.4,
 prof:[[20,226,6],[20,300,9.5],[66,366,14],[150,398,20],[240,392,28],[300,378,35],[370,369,39],[450,370,40],[550,388,46],[610,400,43],[670,404,33],[720,412,26],[780,455,22]],t0:[20,300],Sh:[566,386],
 H1:[[[318,392],[322,456],[286,506],[296,566],[318,596]],[41,33,17,12,10],1.05],F1:[[[590,410],[594,470],[574,524],[588,574],[606,602]],[34,25,15,12,10],1.02],
 H2:[[[376,392],[398,452],[378,500],[396,552],[420,580]],[35,28,15,10.5,9],.95],F2:[[[640,404],[664,456],[656,508],[676,554],[698,582]],[28,20,13,10,8.5],.9],
 near:{so:[556,372],e:[452,286],w:[540,150],tips:[[196,34],[138,136],[152,234],[236,318]],h:[356,372],under:[566,396],lead:[606,372],b:[-40,-30,-18,-8],th:[[3,3],[12,-10],[36,-20]]},
 far:{so:[604,372],e:[560,262],w:[650,140],tips:[[372,-6],[300,70],[306,170],[380,260]],h:[440,362],under:[610,392],lead:[656,384],b:[-38,-28,-16,-8],th:[[3,3],[12,-10],[36,-20]]},depth:.20,
 bf:[[[596,372],[560,-60],1]],bn:[[[536,384],[160,150],.85],[[552,372],[330,-20],1]]}};
// more poses. Their wings start from the wings above, moved to the new shoulder, turned and resized
{const wing=(q,so,turn,k,o)=>{const c=Math.cos(turn)*k,d=Math.sin(turn)*k,f=p=>{const x=p[0]-q.so[0],y=p[1]-q.so[1];return[so[0]+x*c-y*d,so[1]+x*d+y*c]};return{so,e:f(q.e),w:f(q.w),tips:q.tips.map(f),h:f(q.h),under:f(q.under),lead:f(q.lead),b:q.b.map(v=>v*k),th:q.th,...o}};
const{fly,stand,sit,swoop,sniff}=POSES,R1=[40,32,16.5,11.5,9.8],R2=[33,24,14.5,11.5,9.8],R3=[34,27,14.5,10.4,9],R4=[27,19,12.5,10,8.5];
POSES.run={ground:1,head:[872,220,10],sp:[[-10,400],[50,420],[110,428],[190,420],[266,404],[350,392],[440,392],[530,396],[616,380],[690,342],[742,290],[796,244],[866,222]],neck:8,hip:4,r0:1.4,
 prof:[[50,420,6],[110,428,11.5],[190,420,18],[266,404,27],[346,392,35],[410,392,38],[480,394,39],[560,392,44],[616,380,41],[684,346,30],[742,290,23.5],[796,244,20.5]],t0:[110,428],Sh:[566,384],
 H1:[[[340,416],[326,484],[262,512],[228,562],[222,598]],R1,1.05],F1:[[[592,412],[640,460],[694,478],[748,500],[786,520]],R2,1],H2:[[[400,406],[440,462],[412,512],[446,564],[478,588]],R3,.95],F2:[[[642,392],[700,424],[752,424],[806,436],[846,448]],R4,.9],
 near:wing(stand.near,[556,370],-.16,.94,{h:[362,384],under:[568,396],lead:[612,358]}),far:wing(stand.near,[610,362],.10,.80,{h:[440,372],under:[616,380],lead:[664,330]}),depth:.19,
 bf:[[[606,364],[820,-90],1]],bn:[[[536,382],[90,230],.85],[[556,370],[230,-70],1]]};
POSES.rear={ground:1,head:[694,36,-12],sp:[[60,640],[40,690],[90,716],[180,700],[258,630],[322,530],[366,446],[410,366],[462,292],[514,226],[552,156],[592,92],[636,52],[690,40]],neck:9,hip:5,r0:1.5,
 prof:[[40,690,6],[90,716,9],[180,700,15],[258,630,26],[322,530,38],[366,446,42],[410,366,44],[462,292,43],[514,226,33],[552,156,25],[606,78,21]],t0:[180,700],Sh:[446,320],
 H1:[[[318,552],[376,596],[324,646],[338,704],[368,728]],[44,37,19,13,10.5],1.08],F1:[[[468,332],[496,404],[548,424],[592,404],[626,402]],[35,25,15,12,10],1],H2:[[[366,520],[428,566],[388,618],[408,672],[440,698]],[35,29,16,11,9],.95],F2:[[[506,318],[548,372],[602,380],[642,352],[674,342]],[28,20,13,10.5,8.8],.9],
 near:wing(sit.near,[434,310],0,1,{h:[300,488],under:[448,342],lead:[504,246]}),far:wing(sit.far,[484,288],.06,1,{h:[368,398],under:[490,310],lead:[544,206]}),depth:.20,
 bf:[[[470,294],[300,-150],.92]],bn:[[[410,358],[-40,350],.8],[[426,318],[50,-30],1]]};
POSES.crouch={ground:1,head:[846,412,4],sp:[[60,130],[30,190],[60,250],[130,300],[214,340],[300,372],[390,402],[480,440],[566,480],[640,500],[706,486],[766,452],[836,416]],neck:9,hip:5,r0:1.4,
 prof:[[30,190,6],[60,250,10],[130,300,16],[214,340,27],[300,372,37],[390,402,39],[480,440,42],[566,480,42],[640,500,32],[706,486,25],[780,444,21]],t0:[60,250],Sh:[530,464],
 H1:[[[272,386],[302,458],[250,514],[262,574],[288,602]],R1,1.05],F1:[[[556,500],[540,560],[600,592],[656,600],[694,606]],R2,1],H2:[[[336,404],[378,470],[350,518],[372,566],[400,588]],R3,.95],F2:[[[606,500],[620,552],[676,572],[728,580],[764,586]],R4,.9],
 near:wing(sniff.near,[520,444],.10,.95,{h:[338,370],under:[534,466],lead:[584,470]}),far:wing(sniff.far,[566,456],.14,.95,{h:[420,400],under:[574,474],lead:[626,486]}),depth:.20,
 bf:[[[560,452],[560,20],1]],bn:[[[500,452],[130,190],.85],[[518,444],[310,40],1]]};
POSES.lie={ground:1,head:[832,310,4],sp:[[-10,560],[30,604],[90,622],[170,616],[256,584],[346,556],[440,544],[530,542],[612,524],[672,472],[712,404],[756,342],[826,312]],neck:8,hip:4,r0:1.4,
 prof:[[30,604,6],[90,622,10],[170,616,17],[256,584,28],[346,556,38],[440,544,40],[530,542,43],[612,524,40],[672,472,30],[712,404,23.5],[756,342,20.5]],t0:[90,622],Sh:[560,524],
 H1:[[[312,566],[386,562],[336,608],[382,622],[420,624]],[42,37,18,12,10],1.02],F1:[[[586,552],[556,600],[616,616],[676,622],[712,624]],R2,1],H2:[[[384,556],[446,564],[404,600],[444,610],[478,610]],R3,.9],F2:[[[634,540],[634,588],[690,600],[740,606],[774,608]],R4,.9],
 near:wing(sniff.near,[540,508],-.20,.92,{h:[340,530],under:[552,532],lead:[600,490]}),far:wing(sniff.far,[586,500],-.14,.92,{h:[430,520],under:[594,520],lead:[640,470]}),depth:.20,
 bf:[[[580,498],[480,90],1]],bn:[[[520,516],[110,330],.85],[[538,506],[270,130],1]]};
POSES.sleep={ground:1,head:[826,586,4],sp:[[70,520],[10,552],[6,614],[84,646],[176,634],[266,604],[356,576],[446,562],[536,562],[618,570],[690,584],[752,594],[816,592]],neck:9,hip:5,r0:1.4,
 prof:[[10,552,6],[6,614,9],[84,646,14],[176,634,21],[266,604,32],[356,576,39],[446,562,41],[536,562,42],[618,570,36],[690,584,26],[760,594,21]],t0:[6,614],Sh:[550,542],
 H1:[[[312,586],[386,584],[336,626],[382,640],[420,642]],[42,37,18,12,10],1.02],F1:[[[570,574],[540,618],[600,636],[656,642],[692,644]],R2,1],H2:[[[384,576],[446,582],[404,618],[444,628],[478,630]],R3,.9],F2:[[[620,570],[624,612],[680,626],[730,632],[764,634]],R4,.9],
 near:wing(sniff.near,[530,526],-.62,.74,{h:[330,552],under:[542,550],lead:[590,520]}),far:wing(sniff.far,[574,524],-.50,.72,{h:[420,540],under:[584,542],lead:[630,522]}),depth:.20,
 bf:[[[570,520],[400,150],1]],bn:[[[510,532],[90,420],.85],[[528,524],[210,210],1]]};
POSES.hover={head:[726,66,4],sp:[[150,780],[176,722],[226,676],[284,624],[332,562],[368,492],[400,420],[436,350],[484,288],[534,230],[574,166],[616,110],[664,78],[720,70]],neck:9,hip:5,r0:1.4,
 prof:[[176,722,6],[226,676,10],[284,624,17],[332,562,27],[368,492,37],[400,420,42],[436,350,44],[484,288,42],[534,230,32],[574,166,25],[640,90,21]],t0:[226,676],Sh:[462,318],
 H1:[[[362,514],[420,566],[384,622],[396,676],[416,706]],[40,33,17,11.5,9.4],1],F1:[[[488,322],[512,396],[566,412],[608,440],[636,462]],[33,24,14,11,9],.95],H2:[[[404,486],[464,530],[440,584],[460,632],[484,656]],[32,27,14,10,8.2],.9],F2:[[[524,306],[562,360],[616,362],[656,384],[686,402]],[27,19,12,9.6,8],.85],
 near:wing(fly.near,[452,304],.06,1,{h:[318,500],under:[462,338],lead:[516,246]}),far:wing(fly.far,[496,278],.02,1,{h:[520,350],under:[506,312],lead:[548,216]}),depth:.24,
 bf:[[[496,280],[920,-60],1],[[500,292],[900,190],.78]],bn:[[[424,334],[-50,250],.85],[[450,304],[60,-80],1]]};
POSES.dive={head:[756,552,44],sp:[[60,-60],[110,-40],[160,0],[210,60],[262,126],[322,190],[390,246],[460,296],[532,340],[598,388],[656,440],[706,492],[750,546]],neck:8,hip:5,r0:1.5,
 prof:[[110,-40,6],[160,0,11],[210,60,18],[262,126,26],[322,190,33],[390,246,36],[460,296,41],[532,340,39],[598,388,28],[656,440,22]],t0:[160,0],Sh:[482,300],
 H1:[[[330,214],[316,282],[262,292],[216,264],[184,240]],[33,28,15,10.5,8.5],1],F1:[[[492,346],[462,406],[412,412],[368,388],[336,368]],[31,22,13,10.4,8.6],.95],H2:[[[370,240],[366,306],[316,318],[272,294],[240,274]],[29,24,13,9.5,7.8],.9],F2:[[[532,366],[510,424],[462,434],[420,414],[390,396]],[25,18,11.5,9.2,7.8],.85],
 near:wing(swoop.near,[472,290],-.10,1,{h:[304,166],under:[486,312],lead:[546,324]}),far:wing(swoop.near,[520,308],.34,.94,{h:[400,236],under:[530,330],lead:[580,352]}),depth:.22,
 bf:[[[520,310],[640,-130],1]],bn:[[[456,286],[40,60],.85],[[472,290],[190,-170],1]]}}
const AGES={
 hatchling:{R:1.20,head:1.46,horn:.80,spike:.5,eye:1.42,snout:.70,wing:.60,neck:.70,tail:.74,leg:1.06,foot:1.1,size:.66,round:1},
 dragonet:{R:1.09,head:1.20,horn:.96,spike:.8,eye:1.18,snout:.86,wing:.82,neck:.86,tail:.88,leg:1.02,foot:1.05,size:.84},
 grown:{R:1,head:1,horn:1.18,spike:1,eye:1,snout:1,wing:1,neck:1,tail:1,leg:1,foot:1,size:1},
 elder:{R:1.05,head:1.05,horn:1.45,spike:1.25,eye:.92,snout:1.05,wing:1.06,neck:1.02,tail:1.04,leg:1,foot:1.06,size:1,old:1}};
const BUILD={slim:.86,medium:1,strong:1.17},WING={small:.8,medium:1,big:1.2};

/* extra long tail that rolls up at the end like a monkey's, for each pose: the way out from the hips, then the roll [x, y, radius, first angle, turning way] */
const CURLS={fly:[[[190,625],[95,662],[8,640],[-50,592]],[2,552,64,Math.PI,1]],stand:[[[196,536],[120,590],[30,598],[-50,556]],[-20,470,64,Math.PI,1]],sit:[[[268,640],[170,668],[60,668],[-34,636]],[-14,556,62,Math.PI,1]],
 swoop:[[[262,196],[196,128],[120,62],[34,20],[-58,28]],[-36,98,60,Math.PI,-1]],sniff:[[[150,398],[62,380],[4,318]],[-72,236,62,0,-1]],
 run:[[[190,420],[110,428],[20,424],[-50,390]],[-20,304,64,Math.PI,1]],rear:[[[258,630],[180,700],[80,716],[-10,690]],[14,608,62,Math.PI,1]],crouch:[[[214,340],[130,300],[70,240]],[-6,158,62,0,-1]],
 lie:[[[170,616],[90,624],[10,616],[-54,570]],[-24,486,62,Math.PI,1]],sleep:[[[176,634],[90,648],[6,636],[-58,594]],[-30,512,60,Math.PI,1]],hover:[[[332,562],[284,624],[216,676],[130,690],[60,650]],[88,566,62,Math.PI,1]],dive:[[[262,126],[210,60],[150,0],[70,-30],[0,-10]],[22,60,60,Math.PI,-1]]};
function curlTail(P,A,name){const[way,[cx,cy,R,a0,dir]]=CURLS[name]||CURLS.fly,T=P.sp[P.hip],k=A.tail,f=p=>add(T,[(p[0]-T[0])*k,(p[1]-T[1])*(P.ground?lerp(1,k,.35):k)]),roll=(c,q)=>Array.from({length:19},(_,j)=>{const u=j/18,w=a0+dir*u*Math.PI*3.3,h=R*q*(1-.80*u);return[c[0]+Math.cos(w)*h,c[1]+Math.sin(w)*h]}),
  mk=(g,q)=>[...way.map(g),...roll(g([cx,cy]),q)].reverse();return{raw:mk(p=>p,1),now:mk(f,k),c:f([cx,cy]),n:way.length+19,roll:19,R:R*k}}

// ---------- the whole dragon ----------
function build(s){ // turn choices into joints
  const P=POSES[s.pose]||POSES.fly,A=AGES[s.age]||AGES.grown,bk=BUILD[s.build]||1,ws=A.wing*(WING[s.wingSize]||1);
  const N0=P.sp[P.neck],T0=P.sp[P.hip],n=P.sp.length,nk=p=>add(N0,mul(sub(p,N0),A.neck));
  const sp=P.sp.map((p,i)=>i>P.neck?nk(p):i<P.hip?add(T0,[(p[0]-T0[0])*A.tail,(p[1]-T0[1])*(P.ground?lerp(1,A.tail,.35):A.tail)]):p);
  const ct=s.tail==='curl'?curlTail(P,A,POSES[s.pose]?s.pose:'fly'):null,raw=crom(ct?[...ct.raw,...P.sp.slice(P.hip)]:P.sp,16),now=crom(ct?[...ct.now,...sp.slice(P.hip)]:sp,16),cum=[0];for(let i=1;i<now.length;i++)cum.push(cum[i-1]+len(sub(now[i],now[i-1])));
  const at=(x,y)=>{let b=1e9,k=0;raw.forEach((p,i)=>{const d=(p[0]-x)**2+(p[1]-y)**2;if(d<b){b=d;k=i}});return cum[k]/cum[cum.length-1]};
  let pr=[[0,P.r0],...P.prof.map(([x,y,r],i)=>[at(x,y),r*(i>2&&r>28?bk:1)]),[1,20]];const im=pr.reduce((a,q,i)=>q[1]>pr[a][1]?i:a,0);
  pr=pr.map(([t,q],i)=>[t,q*(i===0?1.12:i<4?1.24:i<=im?1.42:i===im+1?1.70:i===im+2?1.98:2.08)*(i?A.R:1)*(i>im+1?lerp(1,A.head,.35):1)]);
  // stretch: how much longer the whole line is, so the neck keeps its places
  let q0=1,tc=0;if(ct){const tot=cum[cum.length-1],tt=i=>cum[i*16]/tot,m=P.hip-1,th=tt(ct.n),tb=tt(ct.n-1),rb=P.prof[m-1][2]*1.24;tc=tt(ct.roll-1);let o=0;const w=crom(sp,16);for(let i=1;i<w.length;i++)o+=len(sub(w[i],w[i-1]));q0=o/tot;
    pr=[[0,3],[tc*.12,6],[tc*.5,8.6],[tc,11],[lerp(tc,tb,.5),Math.max(13,rb*.8)],[tb,rb]].map(([t,r])=>[t,r*A.R]).concat(pr.slice(P.hip))}
  const hd=nk([P.head[0],P.head[1]]),W=q=>{const f=p=>add(P.Sh,mul(sub(p,P.Sh),ws));return{...q,e:f(q.e),w:f(q.w),tips:q.tips.map(f),h:mixp(q.so,q.h,Math.min(1,.45+.55*ws))}};
  const B=lin(ct?[...ct.now,...sp.slice(P.hip)]:sp,pr,16,{m:0,k:[10,14],z:[0,0,0,0,0,0,0,-2,-22],trunk:1});
  // the near legs start at the top of the underbelly, so slide their top joints down to it
  const low=p=>{let b=1e9,i=0;for(let j=0;j<B.n;j++){const d=(B.X[j]-p[0])**2+(B.Y[j]-p[1])**2;if(d<b){b=d;i=j}}const n=B.nn(i),v=((p[0]-B.X[i])*n[0]+(p[1]-B.Y[i])*n[1])/B.R[i];return v>-.42?sub(p,mul(n,(v+.42)*B.R[i])):p},down=L=>[L[0].map((p,i)=>i<2?low(p):p),L[1],L[2]];
  const bl=q=>q&&q.map(([a,b,w])=>[a,add(a,mul(sub(b,a),ws)),w]);
  return{P:{...P,H1:down(P.H1),F1:down(P.F1)},base:P,A,bk,ws,sp,pr,at,B,HC:hd,HS:1.40*A.head,HA:P.head[2]*Math.PI/180,near:W(P.near),far:W(P.far),bf:bl(P.bf),bn:bl(P.bn),ct,on:t=>1-(1-t)*q0,off:t=>Math.max(0,1-(1-t)/q0),t0:ct?tc*1.6:at(...P.t0)}}
function blade([a,b,wk],bf){const d=sub(b,a),L=len(d),u=mul(d,1/L),K=L/400,wd=(bf?225:118)*wk*Math.min(1.1,K);let nn=[u[1],-u[0]];if(nn[1]>0)nn=mul(nn,-1);
      const q=(t,v)=>add(add(a,mul(d,t)),mul(nn,v*wd)),out=(bf?[[0,.02],[.2,.2],[.5,.42],[.82,.5],[1,.34],[1.03,.08],[.95,-.2],[.97,-.42],[.82,-.62],[.66,-.62],[.52,-.8],[.34,-.66],[.14,-.3]]:[[0,.03],[.25,.2],[.6,.36],[.9,.34],[1.03,.08],[.95,-.25],[.74,-.5],[.45,-.52],[.18,-.28]]).map(p=>q(...p));return{L,K,q,out}}
/* the IceWing tail: goes on from the end of the body as a long thin whip */
function whip(g){const B=g.B,E=B.p(0),td=mul(B.t(0),-1),tn=mul(B.nn(0),[POSES.sit,POSES.sniff,POSES.rear,POSES.crouch,POSES.sleep].includes(g.base)?-1:1),k=g.A.tail*1.05,f=(a,b)=>add(E,add(mul(td,a*k),mul(tn,b*k))),line=crom([f(-26,0),f(0,0),f(36,-7),f(74,-4),f(106,12),f(128,34),f(140,60)],8),n=line.length,tip=line[n-1],d=unit(sub(tip,line[n-5]));return{line,tip,d,u:[-d[1],d[0]],k}}
/* wingbuds: young dragons with butterfly wings have these small curled-up beginnings of wings instead */
const budding=s=>s.wings==='butterfly'&&(s.age==='hatchling'||s.age==='dragonet');
/* THE RULE: a dragon with wingbuds, or with no wings, never flies or swoops. It stands instead.
   The page and the drawing both use this, and tests/wingbuds.test.js checks it. */
const AIR=['fly','swoop','hover','dive'],grounded=s=>budding(s)||s.wingState==='none'||s.wingState==='ripped',land=s=>grounded(s)&&(AIR.includes(s.pose)||!POSES[s.pose])?{...s,pose:'stand'}:s;
/* ripped wings: cut holes in a shape (the path walks to each hole and back, so the middle is left empty) */
const holed=(poly,holes)=>[...poly,poly[0],...holes.flatMap(h=>[...h,h[0],poly[0]])];
const tatter=(c,r,R)=>{const n=9;return Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2,q=r*(.62+.62*R());return[c[0]+Math.cos(a)*q,c[1]+Math.sin(a)*q*.8]})};
function buds(s,g){const B=g.B,P=g.P,q=(s.age==='hatchling'?1.12:1.32)*(WING[s.wingSize]||1);let i0=0,d=1e9;for(let i=0;i<B.n;i++){const l=len(sub(B.p(i),P.Sh));if(l<d){d=l;i0=i}}
  // [step along the back, how far up the side, size, turn]: a crumpled little wing whose tip is rolled up like a new fern
  const one=([a,v,k,turn])=>{const i=clamp(Math.round(i0+a),0,B.n-1),t=B.t(i),n=B.nn(i),z=q*k,o=add(B.p(i),mul(n,B.R[i]*v)),c=Math.cos(turn),e=Math.sin(turn),at=(x,y)=>{const X=x*c+y*e,Y=y*c-x*e;return add(o,add(mul(t,-X*z),mul(n,Y*z)))},R=21,cx=33,cy=74,roll=[];
    for(let j=0;j<=20;j++){const f=j/20,w=Math.PI*.94-f*Math.PI*3.1,h=R*(1-.82*f);roll.push(at(cx+Math.cos(w)*h,cy+Math.sin(w)*h))}
    const lead=[at(2,-10),at(-3,20),at(2,48),roll[0]],back=[at(58,70),at(74,52),at(64,41),at(72,22),at(57,14),at(56,-10)];
    return{p:[...lead,...roll,...back],lead,roll,z,o:at(8,-10),poly:[...crom([...lead,roll[2],roll[4]],8),...crom(back,8)],folds:[[56,66],[72,50],[70,22]].map(([x,y],j)=>quad(at(8,-10),at(x,y),(j-1.4)*9*z))}};
  return{near:[[-62,.66,.84,.66],[16,.62,1.06,.02]].map(one),far:[[-24,.84,.78,.34],[52,.84,.92,-.12]].map(one)}}
// where a torn-off wing's stump sits: it always sticks up out of the back, whatever the pose or age
function stub(g,q,f){const B=g.B;let i=0,m=1e9;for(let j=0;j<B.n;j++){const l=len(sub(B.p(j),q.so));if(l<m){m=l;i=j}}i=clamp(i+(f?34:0),0,B.n-1);
  const n=B.nn(i),t=B.t(i),k=clamp(B.R[i]/62,.5,1.05),L=(f?74:88)*k,d=unit(sub(n,mul(t,.42))),b=unit(add(mul(t,-1),mul(n,-.10))),o=add(B.p(i),mul(n,B.R[i]*.86));return{o,d,b,L,k,tip:add(o,mul(d,L))}}
function bounds(s,g){const p=[];const B=g.B;for(let i=0;i<B.n;i+=6)p.push([B.X[i]-B.R[i],B.Y[i]-B.R[i]],[B.X[i]+B.R[i],B.Y[i]+B.R[i]]);
  if(s.tail==='ice'){const w=whip(g);for(const q of w.line)p.push(add(q,[-8,-8]),add(q,[8,8]));for(const[a,b]of[[78,0],[46,48],[46,-48],[8,36],[8,-36]])p.push(add(w.tip,add(mul(w.d,a*w.k),mul(w.u,b*w.k))))}
  else if(s.tail!=='plain'&&!g.ct){const e=B.p(0),t=B.t(0),q=[e[0]-t[0]*30,e[1]-t[1]*30];p.push([q[0]-30,q[1]-30],[q[0]+30,q[1]+30])}
  for(const k of['H1','F1','H2','F2'])for(const q of g.P[k][0])p.push([q[0]-10,q[1]-10],[q[0]+34,q[1]+(s.webbed?46:34)*Math.max(1,g.A.foot)]);
  const h=130*g.HS,c=Math.cos(g.HA),d=Math.sin(g.HA);p.push(add(g.HC,[h*c,h*d]),add(g.HC,[-40,-75*g.HS]));
  if(s.wingState==='none')p.push(add(g.HC,[-40,-125*g.HS])),[g.near,g.far].forEach((q,f)=>{const t=stub(g,q,f),u=add(t.tip,mul(t.d,28*t.k));p.push(add(u,[-10,-6]),add(u,[10,6]),add(t.o,mul(t.b,t.L*1.5)),add(add(t.tip,mul(t.d,24*t.k)),mul(t.b,t.L*.3)))});
  else if(budding(s)){const b=buds(s,g);for(const l of[...b.near,...b.far])for(const q of l.p)p.push(add(q,[-12,-12]),add(q,[12,12]))}
  else if(s.wings==='butterfly'||s.wings==='clear')for(const l of[g.bn,g.bf])for(const q of l){const b=blade(q,s.wings==='butterfly');p.push(...b.out)}
  else for(const w of[g.near,g.far])p.push(...w.tips,w.w,add(w.w,[0,-30]));
  const at=(x,y)=>{if(x>30)x=30+(x-30)*g.A.snout;return add(g.HC,mul([x*c-y*d,x*d+y*c],g.HS))};for(const l of horns(s,g.A,at))for(const t of l)for(let i=0;i<t.n;i+=6)p.push([t.X[i],t.Y[i]-4]);if(s.ruff&&s.ruff!=='none')for(const q of s.ruff==='frill'?[[-60,-86],[-98,-10],[-36,50]]:[[-66,-20]])p.push(at(...q));
  const x=p.map(q=>q[0]),y=p.map(q=>q[1]);return[Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)]}
// in a rainbow pattern every star, dot, stripe or section gets one color of its own, picked by its number
const HUES=RAINBOW.map(hx),each=(k,on,add=0)=>on?i=>HUES[mod(Math.floor(i)+add,7)]:()=>k,tile=(i,j)=>i*2+j*3;
function patch(x,y,n){const k=95,a=(x+9*n)/k,e=(y-9*n)/k,i0=Math.floor(a),j0=Math.floor(e);let b=9,b2=9,w=0,w2=0;for(let i=i0-1;i<=i0+1;i++)for(let j=j0-1;j<=j0+1;j++){const l=Math.hypot(a-i-.15-.7*hash(i,j+4),e-j-.15-.7*hash(j,i+9));if(l<b){b2=b;w2=w;b=l;w=tile(i,j)}else if(l<b2){b2=l;w2=tile(i,j)}}
  return mix(HUES[mod(w,7)],HUES[mod(w2,7)],ss(.05,0,b2-b)*.5)} // soft patches: the nearest middle decides the color
function palette(s){const on=k=>!!s.bow&&s.bow.includes(k),c={bp:on('pat'),bq:on('wingPat'),b2:on(s.pat2?'pat2':'wingPat'),body:hx(s.body),light:hx(s.belly),memb:hx(s.wing),pat:hx(s.pat),wpat:hx(s.wingPat),horn:hx(s.horn),eye:hx(s.eye),glow:hx(s.glow||'#c9ff8a'),pat2:hx(s.pat2||s.wingPat),leg:hx(s.legC||s.wing),bone:s.boneC?hx(s.boneC):null,gill:s.gillC?hx(s.gillC):null};
  if(s.age==='elder'){const g=lum(c.body);c.body=mix(c.body,[g,g,g],.16)}
  const l=lum(c.body),b=c.body,g=lum(b);c.deep=[0,1,2].map(i=>clamp(lerp(g,b[i],1.5))*lerp(.40,.34,l)+[.035,.015,.05][i]);if(l>.62)c.deep=[0,1,2].map(i=>clamp(lerp(g,b[i],2.6))*.52);
  c.memb2=mix(scale(c.memb,.86),c.body,.18);for(const k of['wingIn','wingTip','wingEdge','wingLow','frill','backC','faceC','tailC'])c[k]=s[k]?hx(s[k]):null; // extra colors, only when picked
  return c}
// a rainbow dragon is the same picture drawn once in each rainbow color, then blended from one to the next across its body
function drawDragon(s,fr){
  const ks=bowed(s);if(!ks.length)return drawOne(s,fr);
  // the first color is drawn whole. The others are drawn only where they show, and reuse what the first one worked out
  const n=RAINBOW.length,sh={nz:{},cel:[],skin:[]},all=RAINBOW.map((_,i)=>drawOne({...s,bow:ks,...Object.fromEntries(ks.map(k=>[k,RAINBOW[(i+BOW[k])%n]]))},fr,{...sh,i,k:0,w:0})),o=all[0],{w,h}=o,out=new Uint8ClampedArray(w*h*4),f=o.hue,left=s.facing==='left';
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const j=(y*w+x)*4;if(!o.data[j+3])continue;const v=f(left?w-1-x:x,y),a=v|0,t=v-a,p=all[a%n].data,q=all[(a+1)%n].data;
    for(let c=0;c<3;c++)out[j+c]=p[j+c]+(q[j+c]-p[j+c])*t;out[j+3]=o.data[j+3]}
  delete o.hue;return{...o,data:out}}
function drawOne(s,fr,sh){
  s=land(s);
  const g_=build(s),{P,A,bk,ws,B,HC,HS,HA,t0}=g_,bb=bounds(s,g_),w=fr.w,h=fr.h;
  // fit into the frame: whole dragon, or a close look at one part
  let S,x0,y0;const v=fr.view||'all';
  if(v==='all'){const k=fr.raw?1:A.size,m=fr.pad??.05,bw=bb[2]-bb[0],bh=bb[3]-bb[1];S=Math.min(w*(1-2*m)/bw,h*(1-2*m-(fr.top||0))/bh)*k;x0=(bb[0]+bb[2])/2-w/2/S;
    if(P.ground)y0=bb[3]-h*(1-(fr.foot??m))/S;else y0=(bb[1]+bb[3])/2-h*(.5+(fr.top||0)/2)/S}
  else{const B0=B.p(0),jw=jawOf(s),hc=Math.cos(HA),hs=Math.sin(HA),z={face:[add(HC,[(50*hc-12*hs)*HS,(50*hs+12*hc)*HS]),172*HS],head:[add(HC,[8*HS,(-20+62*jw)*HS]),(300+110*jw)*HS/1.4],tail:g_.ct?[add(g_.ct.c,[25,10]),g_.ct.R*3.6]:s.tail==='ice'?[mixp(B0,whip(g_).tip,.62),310]:[mixp(B0,B.p(B.at(.12)),.55),230],wing:s.wingState==='none'?[stub(g_,g_.near,0).tip,330]:budding(s)?[buds(s,g_).near[1].folds[1][28],330]:[mixp(g_.near.w,g_.near.h,.42),470*ws+60],body:[B.p(B.at(g_.on(.52))),330],neck:[B.p(B.at(g_.on(.83))),230],side:[B.p(B.at(g_.on(.475))),270],chest:[B.p(B.at(g_.on(.715))),250],thigh:[mixp(P.H1[0][0],P.H1[0][1],.6),250],legs:[add(P.F1[0][2],[0,-10]),260],tailside:[B.p(B.at(.19)),240]}[v];S=Math.min(w/z[1],h/z[1]*1.25);x0=z[0][0]-w/2/S;y0=z[0][1]-h/2/S}
  const C=Can(w,h,S,x0,y0);let hue;if(sh){const n=RAINBOW.length,L=(bb[2]-bb[0])*.85+(bb[3]-bb[1])*.5;hue=(x,y)=>{const f=((x/S+x0-bb[0])*.85+(y/S+y0-bb[1])*.5)/L*n*1.15;return(f%n+n)%n};C.nz=sh.nz;C.sh=sh;
    if(sh.i){const m=(24+10/S)/L*n*1.15,near=(x,y,m)=>{const d=Math.abs(hue(x,y)-sh.i);return Math.min(d,n-d)<1+m};C.on=(x,y)=>near(x,y,.01);C.by=(x,y)=>near(x,y,m)}}
  const c=palette(s),ho=[mix(c.horn,c.deep,.45),mix(c.horn,WHITE,.35)],kind=s.wings,r2=rng(5);
  const g=(x,y)=>{if(x>30)x=30+(x-30)*A.snout;return[HC[0]+HS*(x*Math.cos(HA)-y*Math.sin(HA)),HC[1]+HS*(x*Math.sin(HA)+y*Math.cos(HA))]};
  const cH=Math.cos(HA),sH=Math.sin(HA),loc=(X,Y)=>{const dx=(X-HC[0])/HS,dy=(Y-HC[1])/HS;let x=dx*cH+dy*sH;if(x>30)x=30+(x-30)/A.snout;return[x,-dx*sH+dy*cH]};
  const far={...c,body:mix(c.body,c.deep,.30)};
  const tint=(b,d)=>{const q=d.rad+.04*d.n28;if(c.wingIn)b=mix(b,c.wingIn,ss(.62,.12,q)*.95);if(c.wingTip)b=mix(b,c.wingTip,ss(.50,.92,q)*.95);return b},rim=(b,d,w=1)=>c.wingEdge?mix(b,c.wingEdge,ss(13*w,7*w,d.de+2*d.n28)*.95*d.free):b,
    dye=(pal,k)=>c[k]?{...pal,memb:c[k],memb2:mix(scale(c[k],.86),c.body,.1)}:pal,coat=f=>(b,d)=>rim(f(tint(b,d),d),d),cf=dye(c,'frill');
  const vivid=!['plain','patches','fade','saddle'].includes(s.pattern);const M=f=>{const v=vivid?{himix:.32,lomix:.2,lom:.56}:{},ph=x=>vivid?WHITE:x;const b=f?far.body:c.body,q=f?.5:1,hl=mix(b,c.light,lum(c.light)>lum(b)?.45:0),hi=mix(hl,WHITE,.16),d=c.deep,hz=mix(ho[1],WHITE,.4);return[
    {c:b,top:mix(b,d,.62),topa:.55,belly:mix(c.light,b,.14+.4*f),bline:s.line?mix(d,[.13,.09,.08],.75):null,tex:'scale',hi:ph(hi),lo:d,spec:.2*q,pat:1,...v},
    {c:b,top:mix(b,d,.7),topa:.18,tex:'scale',hi:ph(hi),lo:d,spec:.16*q,pat:1,...v,amp:.24},
    {c:mix(ho[0],d,.4*f),end:mix(ho[1],d,.35*f),e0:.05,tex:'ring',hi:hz,lo:mix(scale(ho[0],.5),d,.4),spec:.45*q},
    {c:mix(b,d,f?.6:.5),end:mix(b,d,.72),e0:.1,tex:'skin',hi:mix(b,c.light,.35),lo:d,spec:.14*q},
    {c:mix(ho[0],d,.2+.3*f),end:mix(ho[1],d,.4*f),e0:.15,tex:'skin',hi:hz,lo:d,spec:.5*q},
    {c:b,top:mix(b,d,.7),topa:.5,tex:'scale',hi:ph(hi),lo:d,spec:.2*q,pat:1,...v,amp:.4},
    {c:mix(c.light,b,.18),tex:'scale',hi:mix(c.light,WHITE,.3),lo:d,spec:.15,amp:.16,var:.1},
    {c:mix(d,[.42,.10,.14],.6),tex:'skin',hi:[.7,.3,.32],lo:scale(d,.4),spec:.05},
    {c:mix(c.memb,d,.35*f),end:mix(c.wpat,d,.35*f),e0:.5,top:mix(c.pat,d,.1+.3*f),topa:.6,tex:'skin',hi:mix(c.memb,WHITE,.55),lo:mix(scale(c.memb,.5),d,.35),spec:.22*q},...(c.bone?[boneMat(f,0),boneMat(f,1)]:[])]};
  const pattern=patternFn(s,c,loc),boneMat=(f,skin)=>{const k=f?mix(c.bone,c.deep,.3):c.bone,d=mix(scale(c.bone,.38),c.deep,.3);return{c:k,top:mix(k,d,.5),topa:.3,end:skin?mix(k,d,.25):null,e0:.3,tex:skin?'skin':'scale',hi:mix(k,WHITE,.4),lo:d,spec:.16*(f?.5:1),amp:.24}},farPattern=s.pattern==='sections'?patternFn(s,{...c,leg:mix(c.leg,c.deep,.3)},loc):pattern,feet=[];if(s.pattern==='edges')pattern.cell={small:1.5,medium:2,large:2.7}[s.patSize]||2;
  const leg=(q,f)=>{const pts=q[0].map((p,i)=>p),sc=q[2]*1.28*A.foot,k0=[f?1.3:1.10,f?1.5:1.42,1.72,1.72,1.6],rr=q[1].map((r,i)=>r*k0[i]*(i<2?bk:1)*A.leg*lerp(1,A.R,.7)),z=f?0:28,o=[lin(pts,rr,16,{m:1,k:[3,6,10,6],z:f?[0]:[38,34,30,28],cell:5.2*sc,hip:f?0:.5})];
    const an=pts[4],pv=pts[3],d=unit(sub(an,pv)),R=a=>[d[0]*Math.cos(a)-d[1]*Math.sin(a),d[0]*Math.sin(a)+d[1]*Math.cos(a)],web=s.webbed,L=(web?31:25)*sc,ends=[];
    for(const a of web?[-.85,-.32,.18,.66]:[-.62,-.12,.4]){const a1=add(an,mul(R(a*.8),8*sc)),a2=add(add(an,mul(R(a),L*.62)),mul(R(a-1.57),3.5*sc*(d[0]>0?1:-1))),a3=add(add(an,mul(R(a*1.06),L)),[0,2]);
      o.push(lin([sub(an,mul(d,5*sc)),a1,a2,a3],[7*sc,5.4*sc,4.7*sc,3.6*sc],10,{m:1,k:[7,3],z:[z,z+3],cell:3.2*sc}));const e=unit(sub(a3,a2));ends.push(a3);let dn=[-e[1],e[0]];if(dn[1]<0)dn=mul(dn,-1);
      o.push(lin([sub(a3,mul(e,3)),add(add(a3,mul(e,7*sc)),mul(dn,.5)),add(add(a3,mul(e,15*sc)),mul(dn,5*sc))],[3.5*sc,2.8*sc,.35],12,{m:4,k:[2.5,1],z:[z+4,z+2]}))}
    o.push(lin([sub(an,mul(d,4)),add(sub(an,mul(d,9*sc)),mul(R(2.4),7*sc)),add(sub(an,mul(d,10*sc)),mul(R(2.2),15*sc))],[4.5*sc,3.2*sc,.4],10,{m:4,k:[3,1],z:[z,z]}));
    for(const x of o)x.leg=1;feet.push([an[0]+d[0]*12*sc,Math.max(...ends.map(e=>e[1]))+5*sc]);return[o,[an,ends,d]]};
  const[H2,h2]=leg(P.H2,1),[F2,f2]=leg(P.F2,1),[H1,h1]=leg(P.H1,0),[F1,f1]=leg(P.F1,0);
  const webs=([an,ends,d],pal)=>{let p=[sub(an,mul(d,8))];for(let i=1;i<ends.length;i++){const m=mixp(ends[i-1],ends[i],.5);p.push(...curve(ends[i-1],mixp(m,an,.5),ends[i],12))}membrane(C,p,ends.map(e=>[an,e]),pal,an,{amb:.42,billow:3,fold:0})};
  // ---- bat-shaped wings
  const bat=(q,pal,f,sd)=>{const q0=q,{so,e:El,w:Wr,tips}=q,fing=tips.map((t,i)=>quad(Wr,t,q.b[i]*ws)),r=rng(sd),ends=[...tips,q.h];let edge=[...fing[0]];
    for(let i=0;i+1<ends.length;i++){const a=ends[i],b=ends[i+1],mid=mixp(a,b,.5),anc=i<3?Wr:mixp(Wr,El,.6),e=curve(a,add(mid,mul(sub(anc,mid),P.depth*(i<3?1.35:.9))),b,60),dn=unit(sub(anc,mid));let k=0;const nz=e.map(()=>k+=(r()-.5)*.55),tat=A.old?[r()*30+12|0,r()*14+42|0]:[],rip=torn&&(f?[1,3]:[0,2]).includes(i)?[[22+r()*16,.50+.18*r()]]:[],deep=len(sub(anc,mid))*(i<3?.95:.6);
      e.forEach((p,j)=>{let u=(nz[j]-nz[59]*j/59)*1.3;if(A.old)for(const t of tat)u+=Math.max(0,1-Math.abs(j-t)/3.2)*15;for(const[t,h]of rip)u+=Math.max(0,1-Math.abs(j-t)/(3.4+1.6*Math.sin(t*9)))*h*deep;edge.push(add(p,mul(dn,u)))})}
    const poly=[...edge,q.under,so,El,Wr],arm=every(lin([so,mixp(so,El,.5),El,mixp(El,Wr,.5),Wr],[1,1],14).p?crom([so,mixp(so,El,.5),El,mixp(El,Wr,.5),Wr],14):[],1);
    membrane(C,[...arm,...curve(Wr,mixp(mixp(Wr,q.lead,.5),El,.38),q.lead,40)],[arm],pal,Wr,{amb:.36,billow:8,fold:.4});
    const gaps=torn?(f?[[2,.56,16]]:[[1,.62,19]]).map(([i,t,z])=>tatter(mixp(fing[i][(t+.06*(r()-.5))*39|0],fing[i+1][t*39|0],.38+.24*r()),z*Math.min(1.2,.35+.65*ws),r)):[];
    membrane(C,holed(poly,gaps),[...fing,arm],pal,Wr,{amb:.40,seed:sd,paint:coat(wingPaint(s,c,fing,ws,f))});
    if(s.goldWings){const R=rng(sd+40),q=[];const F4=[...fing,quad(Wr,q0.h,0)];for(let i=0;i<120;i++){const j=R()*4|0,t=(j>2?.3:.16)+(j>2?.4:.58)*Math.sqrt(R()),e=.1+.8*R();q.push([mixp(F4[j][t*39|0],F4[j+1][t*39|0],e),(2.6+2.6*R())*Math.min(1,.4+.6*ws)])}speckles(C,q)}
    const k=lerp(.72,1,Math.min(1,ws)),T=[lin([so,add(mixp(so,El,.45),[f?-4:5,0]),El,mixp(El,Wr,.4),Wr],[[0,31],[.18,25],[.42,15.5],[.52,14.5],[.64,15],[.85,10],[1,9.5]].map(([a,b])=>[a,b*k]),14,{m:c.bone?9:1,k:[34,16,6],z:[0,5,9],cell:5})];
    fing.forEach((fg,i)=>T.push(lin(every(fg,6).concat([fg[39]]),[[0,6.6-i*.5],[.05,5],[.33,3.6],[.36,4.4],[.40,3.2],[.68,2.3],[.71,3],[.74,2],[1,.7]].map(([a,b])=>[a,b*k]),8,{m:c.bone?10:3,k:[6,2],z:[7,2]})));
    T.push(lin(q.th.map(p=>add(Wr,mul(p,lerp(.6,1,k)))),[6.5*k,5*k,.4],12,{m:4,k:[5,1],z:[9,9]}));return T};
  const insect=(list,pal,f)=>{const T=[];list.forEach(([a,b,wk],n)=>{const bf=kind==='butterfly',{L,K,q,out}=blade([a,b,wk],bf),o=crom([...out,out[0]],14),R=rng(31+n*7+(f?50:0));
      if(torn){const N=o.length,at=(bf?(n?[.62]:[.47,.70]):[n?.52:.60]).map(t=>[(t+.03*(R()-.5))*N,.20+.24*R(),2.6+2.4*R()]);for(let i=0;i<N;i++){let u=0;for(const[t,h,w]of at)u=Math.max(u,Math.max(0,1-Math.abs(i-t)/w)*h);if(u)o[i]=mixp(o[i],a,u)}}
      const ends=(bf?[[1,.3],[1,.02],[.93,-.3],[.8,-.55],[.55,-.72],[.32,-.56]]:[[.98,.22],[1,-.02],[.86,-.32],[.62,-.46],[.36,-.42]]).map(p=>q(...p)),Vn=ends.map((e,i)=>quad(q(.03,0),e,(14-6*i)*(f?1:-1)*K)),lead=o.slice(8,o.length*(bf?.36:.42)|0),cross=[];
      for(let i=0;i+1<Vn.length;i++)for(const t of bf?[.5,.74]:[.34,.5,.66,.82])cross.push(quad(Vn[i][t*39|0],Vn[i+1][(t+(i%2?.05:-.04))*39|0],5,10));
      const gaps=torn?(n?[]:bf?[[.70,-.14,16]]:[[.62,-.12,11]]).map(([t,v,z])=>tatter(q(t+.05*(R()-.5),v),z*K*1.5,R)):[];
      membrane(C,torn?holed(o,gaps):o,bf?[...Vn,...cross.filter((_,i)=>i%2),lead]:[lead],wk<1?dye(pal,'wingLow'):pal,a,{amb:.47,seed:4+n,billow:bf?5:4,fold:bf?.35:.15,alpha:bf?1:.84,paint:bf?(f=>(b,d)=>f(tint(b,d),d))(butterflyPaint(c,K,edgeDots(o,a,L,K),Vn)):coat(clearPaint(c,C,o,Vn,cross))});
      if(s.goldWings){const G=rng(70+n*5+(f?30:0)),g=[];for(let i=0;i<(bf?55:34);i++)g.push([q(.22+.70*G(),-.48+(bf?.84:.70)*G()),(2.4+2.4*G())*Math.min(1,.4+.6*ws)]);speckles(C,g)}
      T.push(lin([a,mixp(a,lead[20],.5),...every(lead.slice(20),8)],[[0,22],[.1,13],[.25,7.5],[.55,4.6],[1,1.5]],8,{m:c.bone?9:1,k:[34,12,3],z:[0,4],cell:4.4}));if(bf)for(const v of Vn)T.push(lin(every(v,6),[[0,7],[.15,3],[1,.6]],8,{m:c.bone?10:3,k:[14,3,1],z:[0,4]}))});return T};
  const bud=budding(s)&&s.wingState!=='none'?buds(s,g_):null,curl=(l,pal,f)=>l.flatMap(({lead,roll,poly,folds,o,z},n)=>{membrane(C,poly,folds,pal,o,{amb:.45,lead:[lead],seed:11+n,billow:6,fold:.5,paint:(b,d)=>mix(mix(tint(b,d),c.pat,(c.wingTip?0:.55)*ss(.55,.98,d.rad)),c.wingEdge||c.wpat,c.wingEdge?.95*d.free*ss(9*z,5*z,d.de):.8*Math.exp(-d.de/(3.2*z)))});
    if(s.goldWings){const G=rng(90+n*7+(f?20:0)),g=[];for(let i=0;i<14;i++)g.push([mixp(folds[i%3][14+20*G()|0],lead[1+2*G()|0],.55*G()),(1.8+1.4*G())*z]);speckles(C,g)}
    return[lin([...lead,...roll.slice(1,4)],[[0,14],[.2,7.5],[.55,4.6],[1,4]].map(([a,b])=>[a,b*z]),10,{m:1,k:[20,5,2],z:[0,6],cell:4.2}),lin(roll,[[0,7.6],[.35,7],[.7,5],[1,3.2]].map(([a,b])=>[a,b*z]),8,{m:8,k:[2,1],z:[8,12]}),...folds.map(v=>lin(every(v,6),[[0,5*z],[.2,2.4*z],[1,.6]],8,{m:3,k:[8,2,1],z:[0,3]}))]});
  const bare=s.wingState==='none',torn=s.wingState==='ripped',batty=!bare&&kind!=='butterfly'&&kind!=='clear';
  // no wings: they were torn off long ago, so a short ragged stump is left, with a torn scrap of wing still on it
  const stump=(q,pal,f)=>{const R=rng(f?61:23),st=stub(g_,q,f),{o,tip,d,b,L,k}=st,at=(x,y)=>add(o,add(mul(d,x*L),mul(b,y*L))),e=[[.98,-.16],[1.20,-.10],[1.02,.04],[1.34,.20],[.98,.30],[1.16,.56],[.78,.56],[.98,.92],[.60,.84],[.74,1.26],[.40,1.12],[.42,1.52],[.14,1.36],[-.10,1.60]].map(([x,y])=>at(x+.07*(R()-.5),y+.07*(R()-.5))),poly=[];
    e.forEach((p,i)=>{if(i)for(let j=0;j<6;j++)poly.push(mixp(e[i-1],p,j/6))});poly.push(e[e.length-1],at(-.3,0),at(.5,-.14));
    membrane(C,poly,[[o,tip],[o,at(.86,.44)],[o,at(.56,1.0)]],pal,o,{amb:.42,seed:f?5:9,billow:4,fold:.35,paint:(b,q)=>mix(b,c.deep,.5*Math.exp(-q.de/2.6))});
    const m=c.bone?9:1,T=[lin([at(-.45,-.02),at(.35,-.05),tip],[[0,24],[.45,15],[.85,9],[1,5]].map(([a,b])=>[a,b*k]),14,{m,k:[30,10,4],z:[0,5,9],cell:5})];
    for(const y of[.44,1.0])T.push(lin([o,at(y<.5?.86:.56,y)],[7*k,1.6*k],8,{m:c.bone?10:3,k:[6,2],z:[7,2]}));return T};
  const T2=bare?stump(g_.far,far,1):bud?curl(bud.far,far,1):batty?bat(g_.far,far,1,3):insect(g_.bf,far,1);if(s.webbed){webs(h2,far);webs(f2,far)}
  solid(C,[...H2,...F2],c,M(1),{amb:.16,contrast:.72,shadow:0,pattern:farPattern});solid(C,T2,c,M(0),{pattern,amb:.33});
  // ---- near wing goes behind the back
  const T1=bare?stump(g_.near,c,0):bud?curl(bud.near,c,0):batty?bat(g_.near,c,0,7):insect(g_.bn,c,0);if(s.webbed){webs(h1,c);webs(f1,c)}
  // ---- spine
  const CT=[],cr=s.spine,bp=i=>B.p(i),bn=i=>B.nn(i),bt=i=>B.t(i),clearOf=i=>len(sub(add(bp(i),mul(bn(i),B.R[i])),P.Sh))>=46;
  if(['spikes','short','ice','mane'].includes(cr)){const n={spikes:30,ice:50,short:17,mane:64}[cr];for(let j=0;j<n;j++){const t=lerp(t0*.7,.965,j/(n-1)),i=B.at(t);if(!clearOf(i))continue;
    const hh=interp(g_.off(t),[0,.3,.6,.86,1],[8,20,25,27,20])*{spikes:1,short:.55,ice:[1.05,1.75,1.25,2.05][j%4],mane:.72}[cr]*(1+.14*Math.sin(j*2.4))*A.spike,b=add(bp(i),mul(bn(i),B.R[i]-5)),wd=clamp(hh*(cr==='short'?.36:.24),1.6,5.5);
    CT.push(lin([add(b,mul(bt(i),3)),add(b,mul(bn(i),hh*.55)),sub(add(b,mul(bn(i),hh+4)),mul(bt(i),hh*.75))],[wd*1.25,wd*.8,.3],8,{m:4,k:[6,1],z:[-7,-4]}))}}
  if(cr==='sail'){const ii=[];for(let i=B.at(t0*.8);i<B.at(.97);i+=2)ii.push(i);const rays=ii.filter((_,j)=>j>=4&&(j-4)%9===0),H_=i=>interp(g_.off(B.T[i]),[0,.15,.4,.6,.85,1],[4,17,32,37,34,22])*lerp(1,A.spike,.7),
      top=ii.map(i=>{const ph=mod((i-rays[0])/18,1),q=H_(i);return sub(add(bp(i),mul(bn(i),B.R[i]+q*(1-.30*Math.sin(Math.PI*ph)))),mul(bt(i),q*.45))}),rl=rays.map(i=>[add(bp(i),mul(bn(i),B.R[i]*.7)),sub(add(bp(i),mul(bn(i),B.R[i]+H_(i))),mul(bt(i),H_(i)*.45))]);
    membrane(C,[...top,...ii.reverse().map(bp)],rl,cf,bp(B.at(.5)),{amb:.4,billow:5,fold:0,paint:(b,d)=>mix(b,c.wpat,.45*Math.exp(-d.de/6))});for(const r of rl)CT.push(lin([r[0],add(mixp(r[0],r[1],.5),[.3,0]),r[1]],[2.4,1.6,.5],6,{m:3,k:[3,1],z:[-7,-4]}))}
  // ---- tail tip
  const E0=bp(0),td=mul(bt(0),-1),tn=bn(0),tq=lerp(.75,1,A.spike)*1.12,e=(a,b)=>add(E0,add(mul(td,a*tq),mul(tn,b*tq))),tl=s.tail;
  if(tl==='spade'){const p=[e(-8,0),e(6,9),e(18,13),e(48,0),e(18,-13),e(6,-9)];membrane(C,crom([...p,p[0]],8),[[e(-8,0),e(44,0)]],{...c,memb:mix(c.body,ho[1],.45),memb2:c.body},e(-20,0),{billow:5,fold:.3});CT.push(lin([bp(14),e(12,0),e(42,0)],[2.6,2.2,.3],8,{m:3,k:[4,1],z:[2]}))}
  if(tl==='barb')CT.push(lin([bp(22),e(6,0),e(22,8)],[5,9.5,6].map(q=>q*tq),12,{m:1,k:[8,4],z:[1]}),lin([e(14,5),e(31,17),e(27,42),e(14,56)],[7.5,5.6,3,.3].map(q=>q*tq),12,{m:4,k:[5,1],z:[2]}));
  if(tl==='ice'){const w=whip(g_),{line:l,tip,d,u,k}=w,n=l.length,q=k*lerp(.8,1,A.spike),ic=(o,a,len_,r)=>{const v=add(mul(d,Math.cos(a)),mul(u,Math.sin(a))),m=add(mul(d,-Math.sin(a)),mul(u,Math.cos(a)));CT.push(lin([sub(o,mul(v,3*q)),add(o,add(mul(v,len_*.45*q),mul(m,1.5*q))),add(o,mul(v,len_*q))],[r*q,r*.66*q,.3],10,{m:4,k:[1.2,.6],z:[2]}))};
    CT.push(lin(every(l,3).concat([tip]),[[0,8],[.14,7.2],[.35,5],[.65,3.4],[1,2.6]].map(([a,b])=>[a,b*lerp(.7,1,k)]),12,{m:1,k:[9,3],z:[1]}));
    for(const[a,z,r]of[[-1.3,34,3.4],[-.82,50,4],[-.36,64,4.4],[.06,74,4.8],[.48,60,4.4],[.95,46,3.8]])ic(tip,a,z,r);
    for(const[t,z]of[[.88,28],[.76,22],[.64,16]])for(const e_ of[-1,1])ic(l[t*(n-1)|0],e_*1.0,z,3.2)}
  if(tl==='fin')for(const d of[1,-1]){const x=[e(34,40*d),e(42,20*d),e(27,6*d)],ry=x.map(p=>quad(e(-6,0),p,4*d)),pl=[...quad(bp(18),x[0],9*d),...curve(x[0],add(mixp(x[0],x[1],.5),mul(td,-7)),x[1],10),...curve(x[1],add(mixp(x[1],x[2],.5),mul(td,-8)),x[2],10),E0];membrane(C,pl,ry,c,E0,{billow:4,fold:.2,amb:.42});for(const r of ry)CT.push(lin(every(r,8),[2.6,1.5,.4],6,{m:3,k:[4,1],z:[-1]}))}
  if(tl==='leaf'){const a=e(-6,0),b=e(66,20),d=sub(b,a),u=[d[1]/len(d),-d[0]/len(d)],sh_=(t,v)=>add(add(a,mul(d,t)),mul(u,v*24*tq)),up=[[0,.05],[.2,.72],[.42,1],[.64,.78],[.85,.3],[1,0]],pl=crom([...up.map(p=>sh_(...p)),...up.slice(1,5).reverse().map(([t,v])=>sh_(t,-v))],8),mid=[a,mixp(a,b,.5),b],vs=[mid];for(const t of[.18,.36,.54,.7])for(const v of[1,-1])vs.push([sh_(t,0),sh_(t+.17,v*.75)]);
    membrane(C,pl,vs,c,a,{billow:4,fold:.2,amb:.45,paint:(b,q)=>mix(b,c.wpat,.4*Math.exp(-q.db/2))});CT.push(lin([bp(14),mixp(a,b,.4),mixp(a,b,.95)],[2.8,1.8,.3],8,{m:3,k:[4,1],z:[1]}))}
  // ---- frill
  if(s.ruff&&s.ruff!=='none'){const fr_=s.ruff==='frill',tips=(fr_?[[-60,-86],[-88,-52],[-98,-10],[-76,30],[-36,50]]:[[-66,-20],[-62,8],[-40,28]]).map(p=>g(p[0]*lerp(1,.8,A.round||0),p[1]*lerp(1,.8,A.round||0))),a=fr_?g(6,0):g(4,4),ry=tips.map(p=>quad(a,p,-3)),pl=[...ry[0]];
    for(let i=0;i+1<tips.length;i++)pl.push(...curve(tips[i],mixp(mixp(tips[i],tips[i+1],.5),a,.42),tips[i+1],14));membrane(C,pl,ry,cf,a,{amb:.44,billow:7,fold:.35,seed:6,paint:(b,d)=>mix(b,c.wpat,.5*Math.exp(-d.de/6))});
    solid(C,ry.map(r=>lin(every(r,8),[3.4,2.2,.5],6,{m:0,k:[4,1]})),c,[{c:mix(c.memb,c.deep,.55),tex:'skin',hi:c.light,lo:c.deep}],{shadow:0})}
  // ---- head
  const J=jawOf(s),gj=(x,y)=>g(...turnJaw(x,y,J)),gm=(x,y)=>g(...turnJaw(x,y,J*.5)),[hf,hn]=horns(s,A,g),X=5,sq=s.snout==='square',K=a=>a.map(q=>q*HS),HD=[
    lin([gm(14,15),gm(50,15),gm(J?72:76,15.5),gm(J?84:97,16)],K([4,J?4+24*J:6,J?3+28*J:6,J?2+12*J:5]),12,{m:7,k:[1],z:[-12]}), // inside of the mouth
    lin([g(-34,0),g(-8,-5),g(20,-8),g(44,-6)],K([24,27.5,25.5,20.5]),12,{m:X,k:[22,8],z:[1,3],cell:5}),
    lin(sq?[g(28,-8),g(52,-6),g(76,-3),g(96,-2),g(106,-2)]:[g(28,-7),g(52,-6),g(80,-1),g(102,1),g(113,3)],K(sq?[20,18.6,17,16.4,13.8]:[20.5,19,17,15.6,12.4]),12,{m:X,k:[12,5],z:[3,3],cell:4}),
    lin([gj(-10,24),gj(20,30.5),gj(56,30.5),gj(84,28.5),gj(101,26)],K(sq?[17,16,14,13.2,11.6]:[17,15.8,13.4,12.6,11.2]),12,{m:X,k:[8,3],z:[1,1],cell:4}),
    lin([gj(97,24),gj(101.5,26),gj(101.5,30)],K([10,10,9]),12,{m:X,k:[6,3],z:[1,1],cell:4}),
    lin([g(-25,2),g(-19,21),g(0,30)],K([16.5,19,14]),12,{m:X,k:[8,4],z:[7,9],cell:4.8}),
    lin([g(-14,6),g(2,9),g(22,10)],K([12,15,8]),10,{m:X,k:[9,7],z:[6,5],cell:4.6}),
    lin([g(-6,13),g(12,13),g(28,14),g(42,16)],K([11,12,10,4]),12,{m:X,k:[10,9],z:[7,3],cell:4.6}), // cheek: closes the jaw crease behind the mouth, so the drawn mouth line is the only one
    lin([g(8,-20),g(26,-23),g(46,-19),g(62,-10)],[3.5,6.2,5.4,2.4],10,{m:X,k:[7,6],z:[9,10],cell:3.4}),
    lin([g(30,2),g(44,4),g(62,2),g(84,4)],[2.5,4,3.6,1.6],10,{m:X,k:[7,7],z:[9,8],cell:3.2}),
    lin(sq?[g(84,-11),g(101,-19),g(111,-14)]:[g(97,-9),g(105,-10),g(112,-5)],sq?[4.5,8,5.6]:[3.4,5.4,3.4],10,{m:X,k:[6,5],z:[5,5],cell:3})];
  if(!A.round){for(const[x,q]of[[66,5],[78,4.4],[89,3.8]])HD.push(lin([g(x,-7+(x-66)*.18),g(x-3,-13-q+(x-66)*.2)],[3,.5],12,{m:4,k:[4,2],z:[-3,-3]}));
    [[-18,17,20],[-8,24,16],[-24,8,17]].forEach(([x,y,l],j)=>{l*=A.old?1.5:1;HD.push(lin([g(x+6,y-3),g(x-l*.5,y+2),g(x-l,y+3+j)],[4.2,2.6,.3],8,{m:4,k:[5,1],z:[2,3]}))})}
  if(s.snout==='spiked'){const q=lerp(.62,1,Math.min(1,A.horn));HD.push(lin([g(103,-11),g(105,-11-7*q),g(102,-11-14.5*q)],[5,3.3,.3],12,{m:4,k:[4,1],z:[6,8]}))}
  if(A.old)for(const[x,l]of[[10,18],[24,23],[38,18],[52,13]])HD.push(lin([gj(x,41),gj(x-l*.35,42+l*.5),gj(x-l*.9,43+l*.9)],[4,2.6,.3],8,{m:4,k:[4,1],z:[-2,-2]})); // elder's beard
  const face0=faceFn(s,c,A,loc,B,g_.on),marks=scarLines(s,g_,g,gj),heal=marks.length&&scarFn(marks,c),goldOn=['goldSnout','goldWings','goldBack','goldBelly','goldLegs','goldFeet'].some(k=>s[k]),seen=goldOn&&new Int8Array(w*h).fill(-1),
    face=heal||goldOn?(o,I)=>{face0(o,I);if(heal)heal(o,I);if(seen){const x=(I.X-x0)*S|0,y=(I.Y-y0)*S|0;if(x>=0&&x<w&&y>=0&&y<h)seen[y*w+x]=I.M}}:face0;
  solid(C,[...CT,B,...T1,...H1,...F1,...hf,...HD,...hn],c,M(0),{pattern,decal:face,amb:.33});
  // ---- small ears
  if(s.ears!=='none'){const k=A.round?.5:.44,a=[-5,-27],b=[a[0]-44*k,a[1]-22*k],d=sub(b,a),u=[-d[1]/len(d),d[0]/len(d)],e=(t,v)=>g(a[0]+d[0]*t+u[0]*v*15*k,a[1]+d[1]*t+u[1]*v*15*k),pl=crom([[-.06,0],[.06,.52],[.32,.86],[.62,.62],[.86,.26],[1,0],[.80,-.34],[.52,-.62],[.24,-.60],[.03,-.34],[-.06,0]].map(p=>e(...p)),8),pal={...c,memb:c.faceC?fade(c.body,c.faceC,faceAt(5,1,-14,0)):c.body,memb2:mix(c.body,c.deep,.15)};
    membrane(C,pl,[[e(0,0),e(.5,.04),e(.96,0)]],pal,e(0,0),{amb:.46,billow:5,fold:.2,seed:13,paint:(q,o)=>mix(q,mix(c.light,c.body,.25),ss(3,8,o.de)*.8)});
    solid(C,[lin([e(-.05,0),e(.06,.52),e(.32,.86),e(.62,.62),e(.86,.26),e(1,0)],[3,3.2,2.8,2.2,1.5,.5],10,{m:0,k:[3,1]})],c,[{c:mix(pal.memb,c.deep,.12),tex:'skin',hi:c.light,lo:c.deep}],{shadow:0})}
  // ---- extras
  if(goldOn){const r=rng(12),q=[];for(let i=0;i<130;i++){const x=r()*62+50,y=r()*22-15;if(Math.hypot((x-41)/1.25,y+8)>14*A.eye&&y>-17+(x-48)*.17&&Math.hypot(x-106,y+1.5)>7){const z=1.7+r()*1.5;if(s.goldSnout)q.push([g(x,y),z])}}
    for(const L of[P.H1,P.F1]){let p=crom(L[0],12);p=p.slice(p.length*2/3|0);for(let i=0;i<34;i++){const z=[add(p[Math.min(p.length-1,Math.pow(r(),.7)*p.length|0)],[(r()-.5)*22,r()*21-9]),1.7+r()*1.3];if(s.goldFeet)q.push(z)}}speckles(C,q);
    const G=rng(31),on=g_.on,along=(t0,t1,v0,v1,n)=>{const o=[];for(let i=0;i<n;i++){const j=B.at(on(t0+(t1-t0)*G())),v=v0+(v1-v0)*G();o.push([add(B.p(j),mul(B.nn(j),B.R[j]*v)),(1.9+2.3*G())*Math.min(1,.35+B.R[j]/50)])}return o};
    if(s.goldBack)speckles(C,along(.06,.93,.40,.96,230),seen,[0]);if(s.goldBelly)speckles(C,along(.10,.92,-.92,-.36,210),seen,[0]);
    if(s.goldLegs)for(const L of[P.H1,P.F1]){const p=crom(L[0],12),e=[];for(let i=0;i<46;i++){const t=G()*.74,j=Math.min(p.length-2,t*p.length|0),d=unit(sub(p[j+1],p[j])),w=even(t,L[1])*1.35*A.leg*(G()*2-1)*.85;e.push([add(p[j],[-d[1]*w,d[0]*w]),1.9+2*G()])}speckles(C,e,seen,[1])}}
  if(s.glowing){const q=[],st=B.n*.021|0||1;for(let i=B.at(.03);i<B.at(.80);i+=st)q.push([add(bp(i),mul(bn(i),B.R[i]*.14)),interp(B.T[i],[0,.3,.6,1],[2,3.6,4.6,3.2])]);for(let i=B.at(.2);i<B.at(.97);i+=st)q.push([add(bp(i),mul(bn(i),B.R[i]*.62)),interp(B.T[i],[0,.3,.6,1],[1.2,2,2.6,2])]);
    for(const L of[P.H1,P.F1])crom(L[0],8).slice(7).filter((_,i)=>i%5===0).forEach((p,i)=>q.push([p,3.8-.25*i]));for(const[x,y,r]of[[-14,-6,3],[-2,-13,2.6],[4,6,3],[20,10,2.8],[36,7,2.4],[52,5,2.2],[68,5,2],[82,5,1.8],[94,4,1.5]])q.push([g(x,y),r]);
    if(batty)for(const f of g_.near.tips.map((t,i)=>quad(g_.near.w,t,P.near.b[i]*ws)))for(const u of[.2,.32,.44,.56,.68,.8,.92])q.push([f[u*39|0],3.9-1.9*u]);glow(C,q,c.glow)}
  // ---- finished pixels
  const n=w*h,out=new Uint8ClampedArray(n*4);for(let i=0;i<n;i++){const a=C.a[i];if(a<.002)continue;out[i*4]=C.rgb[i*3]/a*255;out[i*4+1]=C.rgb[i*3+1]/a*255;out[i*4+2]=C.rgb[i*3+2]/a*255;out[i*4+3]=a*255}
  // facing left is the same picture turned round, which shows the dragon's left side
  const back=s.facing==='left',fx=x=>back?w-x:x;if(back){const px=new Uint32Array(out.buffer);for(let y=0;y<h;y++)px.subarray(y*w,y*w+w).reverse()}
  return{w,h,data:out,...(hue&&!sh.i&&{hue}),ground:!!P.ground,feet:feet.filter(p=>p[1]>Math.max(...feet.map(q=>q[1]))-45).map(p=>[fx((p[0]-x0)*S),(p[1]-y0)*S]),S,low:(bb[3]-y0)*S,mid:fx(((bb[0]+bb[2])/2-x0)*S),wide:(bb[2]-bb[0])*S}}

// ---------- horns ----------
function horns(s,A,g){const f=[],n=[],hl=A.horn,H=(p,r,l,m=2,z=12)=>{const o=s.horns==='crown'?(q=>mul(q,16))(unit(sub(p[2],p[0]))):s.horns==='feelers'?[0,0]:[-3,-8],q=p.map(v=>[p[0][0]+o[0]+(v[0]-p[0][0])*hl,p[0][1]+o[1]+(v[1]-p[0][1])*hl]);l.push(lin(q.map(v=>g(...v)),r.map(v=>Array.isArray(v)?[v[0],v[1]*lerp(.62,1,Math.min(1,hl))]:v*lerp(.62,1.06,Math.min(1.2,hl))),14,{m,k:[7,2],z:[z*.3,z]}))};
  switch(s.horns){
  case'wavy':H([[2,-14],[-30,-26],[-66,-30],[-104,-44],[-136,-52],[-170,-74]],[10,8.6,7.2,5.4,3.4,.4],f,2,-6);H([[16,-16],[-14,-36],[-54,-46],[-92,-66],[-126,-78],[-158,-104],[-186,-112]],[11.5,10.4,8.8,7,5,3,.4],n);break;
  case'swept':H([[2,-12],[-32,-28],[-66,-32],[-96,-30]],[9.5,8,5,.4],f,2,-6);H([[18,-16],[-10,-38],[-46,-54],[-88,-60]],[11,9.6,6.4,.4],n);break;
  case'curl':H([[14,-16],[-10,-38],[-42,-50],[-66,-38],[-66,-16],[-48,-8]],[12.5,11.5,9.4,7,4.6,.5],n);break;
  case'straight':H([[4,-14],[-44,-34],[-100,-52]],[8.5,6,.4],f,2,-6);H([[18,-17],[-28,-48],[-88,-84]],[10,7.4,.4],n);break;
  case'short':H([[2,-13],[-22,-30],[-54,-42]],[8.5,6,.4],f,2,-6);H([[18,-17],[-8,-40],[-46,-62]],[11,8,.4],n);break;
  case'wood':H([[2,-13],[-28,-28],[-60,-31],[-92,-44],[-122,-46]],[9.5,8.4,6.8,4.4,.5],f,2,-6);H([[16,-16],[-10,-38],[-46,-45],[-80,-64],[-112,-70],[-140,-88]],[12,10.8,8.8,6.4,4,.5],n);break;
  case'antler':H([[4,-14],[-24,-34],[-50,-46],[-80,-66]],[7.5,6,4,.5],f,2,-6);H([[12,-15],[-16,-40],[-44,-56],[-66,-84]],[9.5,8,5.6,.5],n);H([[-22*1,-44],[-30,-66],[-26,-88]],[5.4,3.8,.4],hl>.6?n:[]);H([[-46,-58],[-72,-62],[-92,-74]],[4.8,3.2,.4],hl>.6?n:[]);H([[2,-28],[6,-50],[16,-68]],[5,3.4,.4],n);break;
  case'crown':for(const[a,l]of[[-3,62],[-2.78,86],[-2.56,98],[-2.34,84],[-2.12,60]])H([[2,-6],[2+l*.5*Math.cos(a),-9+l*.5*Math.sin(a)],[2+l*Math.cos(a),-6+l*Math.sin(a)]],[7.5,5,.35],n,2,4);for(const[x,y,a,l]of[[22,-20,-2.05,46],[34,-20,-1.95,30],[-14,-8,-2.95,70],[-20,2,3.05,58],[-22,12,2.85,46],[10,-14,-2.25,70]])H([[x,y],[x+l*.5*Math.cos(a),y+l*.5*Math.sin(a)-2],[x+l*Math.cos(a),y+l*Math.sin(a)]],[6,3.8,.35],n,2,2);break;
  case'feelers':H([[14,-16],[12,-46],[-8,-76],[-42,-92],[-70,-86]],[[0,4.2],[.1,2.6],[.72,1.9],[.86,3.8],[.97,2.6],[1,.6]],f,4,-4);H([[26,-18],[32,-52],[20,-86],[-10,-110],[-40,-112]],[[0,4.2],[.1,2.6],[.72,1.9],[.86,3.8],[.97,2.6],[1,.6]],n,4,8)}
  return[f,n]}

// ---------- scale patterns ----------
// a face color covers the face, then fades out over the back of the head and down the neck
const faceAt=(m,t,x,n)=>m===5?.36+.6*ss(-34,44,x+5*n):m===0?.36*ss(.80,.97,t+.012*n):0;
// two strong colors can turn gray halfway between them: this keeps the middle of the fade bright
const sat=c=>Math.max(...c)-Math.min(...c),fade=(a,b,t)=>{const o=mix(a,b,t),g=(o[0]+o[1]+o[2])/3,want=lerp(sat(a),sat(b),t),k=Math.min(1.7,Math.max(1,want/Math.max(.001,sat(o))));return o.map(v=>g+(v-g)*k)};
function patternFn(s,c,loc){const P=each(c.pat,c.bp),Q=each(c.wpat,c.bq,3),P2=each(c.pat2,c.b2,3),p=s.pattern,big={small:.7,medium:1,large:1.4}[s.patSize]||1,rain=s.tribe==='rain',calm=rain&&['stripes','bands','diamonds','zigzag'].includes(p);return(col,d)=>{const{u,v,t,b,m,n,n2,n9}=d;col=mix(col,c.deep,ss(.5,2.2,n)*.05);const back=m===0?ss(-.34,-.2,v):1;
  if(c.backC)col=mix(col,c.backC,(m===0?ss(.18,.72,v):m===5?(q=>ss(-6,-16,q[1]-q[0]*.16)*ss(72,40,q[0]))(loc(d.x,d.y)):0)*.95);
  if(c.tailC&&m===0)col=mix(col,c.tailC,ss(.36,.10,t+.02*n)*.95);const fc=c.faceC?faceAt(m,t,m===5?loc(d.x,d.y)[0]:0,n):0;d.f=fc;if(fc)col=fade(col,c.faceC,fc);
  if(m===5&&s.plainHead)return col; // the fan left the pattern off the head
  // RainWings never have striped or zigzag heads or legs. Those parts get dots, and the pattern stays on the body
  switch(calm&&(m===5||m===1||d.leg)?'jewels':p){
  case'patches':col=mix(col,c.bp?patch(d.x,d.y,n):c.pat,ss(.05,1.25,n2/big**.4+.45*n)*.72*(1-fc));break;
  case'stripes':{const f=Math.abs(mod(u/(40*big)+.05*n+.05*n9,1)-.5)*2,w=m===0?lerp(-.05,.52,ss(-.35,.9,v)):.34;col=mix(col,P(u/(40*big)+.05*n+.05*n9),ss(w+.05,w-.05,f)*.94*back);break}
  case'bands':{const f=Math.abs(mod(u/(76*big),1)-.5)*2;col=mix(col,P(u/(76*big)),ss(.56,.48,f)*.92*back);break}
  case'spots':{const k=21*big,a=u/k,e=b/k+.5*mod(Math.floor(a),2),i=Math.floor(a),j=Math.floor(e),r=.22+.2*hash(i,j),dd=Math.hypot(a-i-.5-.16*(hash(j,i)-.5),e-j-.5)+.035*n9;col=mix(col,P(tile(i,j)),ss(r+.045,r-.045,dd)*.95*back);if(big>1)col=mix(col,Q(tile(i,j)),ss(r*.5+.04,r*.5-.04,dd)*back);break}
  case'diamonds':if(m===0){const per=54*big,f=Math.abs(mod(u/per,1)-.5)*2,dd=(1-f)/.70+Math.abs(v-.40)/.46,o=u/per+.5,z=u/27/big;col=mix(col,P(o),ss(1.02,.94,dd));col=mix(col,Q(o),ss(.72,.64,dd));col=mix(col,P(o),ss(.24,.16,dd));const zz=-.16+.13*(1-2*Math.abs(mod(u/27/big,1)-.5));col=mix(col,Q(z),ss(.085,.055,Math.abs(v-zz)));col=mix(col,P(z),ss(.06,.035,Math.abs(v-zz+.13)));col=mix(col,Q(o-.5),ss(5.4,4.2,Math.hypot(f*per/2,(v-.6)*26)))}
    else if(m===1){const o=u/34/big+.34*Math.abs(v),q=mod(o,1);col=mix(col,P(o),ss(.40,.44,q)*ss(.90,.86,q));col=mix(col,Q(o),ss(.53,.57,q)*ss(.77,.73,q))}
    else if(m===5){const[lx,ly]=loc(d.x,d.y),o=(lx+.55*Math.abs(ly+4))/27,q=mod(o,1),on=clamp(ss(30,22,lx)+ss(62,70,lx));col=mix(col,P(o),ss(.42,.47,q)*ss(.94,.89,q)*on);col=mix(col,Q(o),ss(.56,.61,q)*ss(.80,.75,q)*on)}break;
  case'speckles':col=mix(col,P(d.id*997),ss(1-.26*big,1-.26*big+.03,d.id)*.92*back);break;
  case'edges':col=mix(col,P(d.id*997),ss(.27,.18,d.e)*.97*back);col=mix(col,c.deep,ss(.085,.035,d.e)*.75*back);break; // a clear outline round every scale, on bigger scales (see cell below)
  case'saddle':if(m===5){const[lx,ly]=loc(d.x,d.y);col=mix(col,P(rain?0:lx/26),ss(-6,-15,ly-lx*.16+2*n)*.9)}else if(m===0)col=mix(col,P(u/(44*big)),ss(.18,.5,v+.08*n)*.92);break;
  case'fade':{const q=m===0?ss(.42*big,.02,t+.02*n):m===1?ss(.45,.9,t):0;col=mix(col,c.pat,q*.95);break}
  case'splotch':case'bigsplotch':{const B=p==='bigsplotch',k=(B?88:33)*big,aa=B?.011:.025,a=d.x/k,e=d.y/k,i0=Math.floor(a),j0=Math.floor(e);for(let i=i0-1;i<=i0+1;i++)for(let j=j0-1;j<=j0+1;j++){const h=hash(i,j);if(h<(B?.12:.2))continue;const h2=hash(j+7,i),h3=hash(i+31,j-5),x=a-i-.2-.6*h2,y=e-j-.2-.6*h3,q=Math.atan2(y,x),R=B?.25+.15*h:.15+.17*h,f=R*(1+.20*Math.sin(2*q+h2*6.3)+.11*Math.sin(3*q+h3*6.3)+.09*Math.sin(5*q+h*40)+.06*Math.sin(8*q+h2*30));
    let o=ss(f+aa,f-aa,Math.hypot(x,y));for(let w=0;w<(B?2:3);w++){const g=h*20+w*2.2+h2,l=R*((B?1.38:1.55)+(B?.2:.5)*hash(i+w,j)),z=.030+.035*hash(j,i+w);o=Math.max(o,ss(z+aa*.8,z-aa*.8,Math.hypot(x-Math.cos(g)*l,y-Math.sin(g)*l)))}if(o)col=mix(col,h3>.55?P2(tile(i,j)):P(tile(i,j)),o*.95*back)}break}
  case'dots':{ // big dots down the spine in two colors, a row of small ones under them, and little ones down the legs
    if(m===0){const k=46*big,a=u/k,i=Math.floor(a),x=(a-i-.5)*k,y=(v-.60)*Math.max(d.r,7),R=Math.min(13.5*big,d.r*.36),e=Math.hypot(x,y),C1=i&1?P2(i):P(i);col=mix(col,C1,ss(R+.9,R-.9,e)*.97);col=mix(col,mix(C1,WHITE,.45),ss(R*.45+.8,R*.45-.8,e)*.9);
      const a2=a+.5,i2=Math.floor(a2),R2=R*.42,e2=Math.hypot((a2-i2-.5)*k,(v-.14)*Math.max(d.r,7));col=mix(col,i2&1?P(i2+4):P2(i2+4),ss(R2+.8,R2-.8,e2)*.95)}
    else if(d.leg){const k=27*big,a=u/k,i=Math.floor(a),R=Math.min(5.6*big,d.r*.3);col=mix(col,i&1?P2(i):P(i),ss(R+.8,R-.8,Math.hypot((a-i-.5)*k,(v-.15)*d.r))*.95)}
    else if(m===5){const[lx,ly]=loc(d.x,d.y),k=21,a=(lx+34)/k,i=Math.floor(a),y=ly+22-lx*.13,R=4.6*Math.min(1.15,big);if(lx<74)col=mix(col,i&1?P2(i):P(i),ss(R+.7,R-.7,Math.hypot((a-i-.5)*k,y))*.96)}break}
  case'jewels':{ // RainWings: ringed dots with beads round them down the spine, a looping line and beads under them, and the same idea on legs and head
    const LT=i=>mix(P(i),WHITE,.55),dot=(x,y,R,C,a=.97)=>{const l=Math.hypot(x,y);if(l<R+1)col=mix(col,C,ss(R+.7,R-.7,l)*a)},
      gem=(x,y,R,A,B,n)=>{const l=Math.hypot(x,y);if(l>R*1.75+1)return;dot(x,y,R,A);col=mix(col,B,ss(R*.80+.5,R*.80-.5,l)*ss(R*.48-.5,R*.48+.5,l)*.97);dot(x,y,R*.27,mix(A,WHITE,.5));
        if(n){const q=Math.atan2(y,x)/(2*Math.PI)*n,f=(mod(q,1)-.5)*2*Math.PI/n,rr=R*1.45;dot(l*Math.cos(f)-rr,l*Math.sin(f),Math.max(.8,R*.17),B)}};
    if(m===0){const k=50*big,a=u/k,i=Math.floor(a),x=(a-i-.5)*k,r=Math.max(d.r,6),R=Math.min(12.5*big,r*.27),A=i&1?P2(i):P(i),B=i&1?P(i):P2(i),a2=a+.5,i2=Math.floor(a2),x2=(a2-i2-.5)*k,w=Math.max(.9,r*.028);
      gem(x,(v-.57)*r,R,A,B,12);
      dot(x2,(v-.80)*r,R*.34,LT(i2));dot(x2,(v-.57)*r,R*.26,i2&1?P(i2+1):P2(i2+1));dot(x2,(v-.38)*r,R*.40,LT(i2+2));
      const lo=.25-.17*Math.sqrt(Math.abs(Math.cos(Math.PI*(a-i-.5)))),e=(v-lo)*r,g=(v-lo+.085)*r;col=mix(col,P(i+2),ss(w+.6,w-.5,Math.abs(e))*.96);col=mix(col,P2(i+2),ss(w*.6+.5,w*.6-.4,Math.abs(g))*.96);
      dot(x2,(v-.10)*r,R*.36,i2&1?P2(i2):P(i2));dot(x2,(v+.045)*r,R*.22,LT(i2+5));
      const k3=k/6,a3=u/k3,i3=Math.floor(a3);dot((a3-i3-.5)*k3,(v+.155)*r,Math.min(2.1*big,r*.045),i3&1?P(i3):P2(i3))}
    else if(d.leg){const k=27*big,a=u/k,i=Math.floor(a),r=d.r,R=Math.min(5.4*big,r*.27),x=(a-i-.5)*k,a2=a+.5,i2=Math.floor(a2),x2=(a2-i2-.5)*k;gem(x,(v-.22)*r,R,i&1?P2(i):P(i),i&1?P(i):P2(i),9);dot(x2,(v-.50)*r,R*.36,LT(i2));dot(x2,(v-.10)*r,R*.34,i2&1?P(i2+1):P2(i2+1));dot(x2,(v+.28)*r,R*.44,LT(i2+3));dot(x,(v+.52)*r,R*.34,i&1?P(i+4):P2(i+4))}
    else if(m===5){const[lx,ly]=loc(d.x,d.y),B=Math.min(1.1,big),G=(x,y,R,A,C,n)=>gem(lx-x,ly-y,R*B,A,C,n),T=(x,y,R,C)=>dot(lx-x,ly-y,R*B,C);
      G(-20,-10,5.4,P(0),P2(0),10);G(2,-15,4.6,P2(2),P(2),10);
      T(-9,-22,1.7,LT(2));T(-8,-3,1.9,LT(4));T(8,1,1.6,P(6));T(13,9,1.9,P2(8));T(8,20,1.6,LT(10));T(-20,5,2,P(12));T(21,-19,1.8,LT(14));T(-20,18,1.7,LT(16));
      for(let j=0;j<8;j++){const q=2.5+j*.56;T(41+21*Math.cos(q),-9+15*Math.sin(q),1.5,j&1?P(j):P2(j))}
      for(let j=0;j<6;j++){const q=j/5;T(64+34*q,-15+6*q,2.3-.9*q,j&1?P2(j):P(j));if(j<5)T(67+32*q,-8+4.5*q,1.2-.3*q,LT(j+3))}}break}
  case'rings':{ // round rings with a dot in the middle, all over
    const k=44*big,a=d.x/k,e=d.y/k+.5*mod(Math.floor(a),2),i=Math.floor(a),j=Math.floor(e),h=hash(i,j),R=k*(.25+.09*h),l=Math.hypot(a-i-.5-.14*(hash(j,i)-.5),e-j-.5)*k,C1=h>.5?P(tile(i,j)):P2(tile(i,j)),C2=h>.5?P2(tile(i,j)):P(tile(i,j));col=mix(col,C1,ss(R+.9,R-.9,l)*.96*back);col=mix(col,c.body,ss(R*.68+.8,R*.68-.8,l)*back);col=mix(col,C2,ss(R*.36+.8,R*.36-.8,l)*.96*back);break}
  case'zigzag':{ // two zigzag lines from nose to tail, and zigzags round the legs
    const zz=(q,p)=>1-2*Math.abs(mod(q/p,1)-.5)*2;if(m===0){const p=38*big,z=zz(u,p)*.17;col=mix(col,P(u/p),ss(.125,.095,Math.abs(v-.52-z))*.96);col=mix(col,P2(u/p),ss(.075,.048,Math.abs(v-.16-z))*.96)}
    else if(m===1){const o=(u+7*zz(b,Math.max(d.r,6)*1.1))/(34*big),q=mod(o,1);col=mix(col,P(o),ss(.30,.34,q)*ss(.58,.54,q)*.95);col=mix(col,P2(o),ss(.70,.73,q)*ss(.86,.83,q)*.95)}
    else if(m===5){const[lx,ly]=loc(d.x,d.y),y=ly+15-lx*.10,z=zz(lx,26)*5;col=mix(col,P(lx/26),ss(4.4,3.4,Math.abs(y+4-z))*ss(80,72,lx)*.96);col=mix(col,P2(lx/26),ss(2.4,1.6,Math.abs(y-7-z))*ss(80,72,lx)*ss(-2,2,Math.abs(lx-41)-18)*.96)}break}
  case'sections':if(d.leg)col=mix(col,c.leg,.97);else if(m===5){const[lx,ly]=loc(d.x,d.y),q=ly-lx*.16+1.5*n;col=mix(col,P(rain?0:lx/30),ss(-9,-11.5,q)*.97);col=mix(col,P2(rain?0:lx/30),ss(-21,-23,q)*.97)}
    else if(m===0){const w=v+.018*n;col=mix(col,P(u/60),ss(.26,.30,w)*.97);col=mix(col,P2(u/60),ss(.72,.76,w)*.97)}else col=mix(col,P(u/60),.97);break;
  }return col}}
// ---------- wing patterns ----------
function wingPaint(s,c,fing,ws){const Q=c.wpat,Qi=each(c.wpat,c.bq),Pi=each(c.pat,c.bp),p=s.wingPattern;return(b,d)=>{const{rad:r,db,de,th}=d;
  switch(p){
  case'fade':return mix(b,Q,ss(.35,1.05,r+.03*d.n28)*.85);
  case'edge':return mix(b,Q,ss(26,14,de+3*d.n28)*.92);
  case'patches':return mix(b,c.bq?patch(d.X,d.Y,d.n28):Q,ss(.2,.95,d.n80+.4*d.n28)*.7);
  case'stars':{let q=0,w=0;for(const k of[11,17]){const a=d.X/k,e=d.Y/k,i=Math.floor(a),j=Math.floor(e),h=hash(i+k,j);if(h>.62){const R=k*(.05+.11*hash(j,i+k)),x=(i+.25+.5*hash(i,j+3))*k,y=(j+.25+.5*hash(j,i+5))*k,l=Math.hypot(d.X-x,d.Y-y);const g=Math.max(ss(R+.5,R-.4,l),.35*Math.exp(-l/2.4));if(g>q){q=g;w=tile(i,j)+k}}}return mix(b,Qi(w),q*ss(5,9,de))}
  case'bands':{const R=r-.0042*Math.min(db,34),w=(a,e)=>ss(a-.006,a+.006,R)*ss(e+.006,e-.006,R);b=mix(b,Qi(0),w(.30,.40)*.95);b=mix(b,Qi(2),w(.52,.56)*.95);b=mix(b,Qi(4),ss(.70,.712,R)*.95);const k=Math.hypot((mod(th*15,1)-.5)*Math.max(r,.1)*2,(mod(r*11,1)-.5)*.62);return mix(b,Pi(tile(Math.floor(th*15),Math.floor(r*11))),ss(.17,.13,k)*(R>.74&&db>5&&de>7?1:0))}
  case'spots':{const k=30,a=d.X/k,e=d.Y/k+.5*mod(Math.floor(a),2),i=Math.floor(a),j=Math.floor(e),R=.2+.16*hash(i,j),l=Math.hypot(a-i-.5,e-j-.5)+.03*d.n28;return mix(b,Qi(tile(i,j)),ss(R+.05,R-.05,l)*ss(4,9,de)*.92)}
  case'veins':{let q=Math.exp(-db/2.6)*.45,w=0;let bi=-1,bd=1e9,bt=0,b2=1e9;for(let f=0;f<fing.length;f++){const g=fing[f];let m=1e9;for(let i=2;i<40;i+=3){const l=(g[i][0]-d.X)**2+(g[i][1]-d.Y)**2;if(l<m)m=l;if(l<bd){if(bi!==f)b2=bd;bd=l;bi=f;bt=i}}if(bi!==f&&m<b2)b2=m;}
    if(bi>=0){const g=fing[bi],i=Math.min(38,bt),dx=g[i+1][0]-g[i-1][0],dy=g[i+1][1]-g[i-1][1],l=Math.hypot(dx,dy),al=i*Math.hypot(g[39][0]-g[0][0],g[39][1]-g[0][1])/39+((d.X-g[i][0])*dx+(d.Y-g[i][1])*dy)/l,sd=Math.abs((d.X-g[i][0])*dy-(d.Y-g[i][1])*dx)/l,f=Math.abs(mod((al-sd*1.05)/74+.5,1)-.5)*74*.69;w=bi*3+Math.round((al-sd*1.05)/74);q=Math.max(q,ss(1.9,.6,f)*ss(.86,.5,Math.sqrt(bd/b2))*ss(95,60,sd)*.62*ss(2,6,de)*ss(16,40,al))}return mix(b,Qi(w),q)}
  }return b}}
function butterflyPaint(c,K,dots,veins){const e=mix(c.deep,c.pat,.18),Yi=each(c.wpat,c.bq),Qi=each(c.pat,c.bp,3);const eb=c.wingEdge||e;/* butterfly wings have the edge color all the way around */return(b,d)=>{let n=0;if(c.bq||c.bp)for(const v of veins){const i=clamp(d.rad*39|0,0,38),a=v[i],z=v[i+1];if((d.X-a[0])*(z[1]-a[1])>(d.Y-a[1])*(z[0]-a[0]))n++}const Y=Yi(n*2),Q=Qi(n*2),{db,de,rad}=d,q=de-.55*Math.min(db,22),w=(a,z,f=1.6)=>ss(a-f,a+f,q)*ss(z+f,z-f,q),rr=rad+.004*Math.min(db,26),cell=ss(3.2,5.2,db);
  b=mix(b,mix(b,WHITE,.55),ss(.62,.05,rr)*.6);b=mix(b,mix(Q,c.deep,.35),ss(62*K,16*K,q)*.7);b=mix(b,mix(Y,WHITE,.2),w(20*K,34*K)*cell*.95);b=mix(b,Q,w(44*K,52*K)*cell*.9);b=mix(b,Y,w(66*K,71*K,1.4)*cell*.6);
  const s=.006*Math.min(db,14);b=mix(b,e,ss(3.4,5.4,db)*ss(.195,.235,rr)*ss(.475+s,.44+s,rr)*(q>74*K?.8:0));b=mix(b,mix(mix(Y,WHITE,.5),Y,ss(.25,.45,rr)),ss(6,9,db)*ss(.22,.27,rr)*ss(.44+s,.40+s,rr)*(q>74*K?1:0));
  b=mix(b,eb,ss(13*K,9*K,q)*.96);if(rad>.42&&de<11*K){let m=1e9,o=0;dots.forEach((p,i)=>{const l=(p[0]-d.X)**2+(p[1]-d.Y)**2;if(l<m){m=l;o=i}});b=mix(b,mix(Yi(o),WHITE,c.bq?.35:.75),ss(3*K,2.2*K,Math.sqrt(m)))}return mix(b,e,Math.exp(-db/2.4)*.85)}}
function edgeDots(o,a,L,K){const r=[];let w=0,area=0;for(let i=1;i<o.length;i++)area+=o[i-1][0]*o[i][1]-o[i][0]*o[i-1][1];const sg=area>0?1:-1;
  for(let i=1;i<o.length;i++){const d=sub(o[i],o[i-1]),l=len(d);let q=0;while(w<l-q){q+=w;const p=add(o[i-1],mul(d,q/(l||1)));if(len(sub(p,a))>.42*L)r.push(add(p,mul([-d[1]/l,d[0]/l],6.8*K*sg)));w=13*K}w-=l-q}return r}
function clearPaint(c,C,o,V,cross){const B=box(C,o,4),m=B&&new Float32Array(B.w*B.h);if(B){for(const v of V)stroke(B,m,v,1.5,1);for(const v of cross)stroke(B,m,v,1,.8)}const lt=mix(c.memb,WHITE,.72),vn=mix(c.wpat,WHITE,.35);
  return(b,d)=>{b=mix(b,lt,ss(2,30,d.de)*.6);b=mix(b,c.wpat,ss(20,2,d.de)*.35);const x=(d.X-B.wx)*B.S|0,y=(d.Y-B.wy)*B.S|0;return mix(b,vn,m[y*B.w+x]*.75)}}

// ---------- face ----------
/* facial expressions. up: how far the mouth corner lifts. T, B: how open the upper and lower lid are. tilt: slant of the lid.
   pupil: its size. brow: [height, bend, slant]. jaw: how far the mouth opens. Extras: shut eyes, a tear, a blush, a wobbly mouth */
const MOODS={
  asleep:{up:5,tilt:0,shut:1,down:1,brow:[13,-.03,.04]},smile:{up:7,tilt:.5,brow:[13.5,-.03,.05]},calm:{up:1.5,tilt:.5,brow:[12.4,-.02,-.04]},fierce:{up:-7,tilt:1.6,brow:[10.5,0,-.30]},
  happy:{up:9,tilt:0,shut:1,brow:[14.5,-.035,.04]},laugh:{up:8,tilt:0,shut:1,jaw:.20,brow:[15,-.035,.06]},shy:{up:4,tilt:-.4,T:.72,blush:1,brow:[13.4,-.02,.16]},
  sly:{up:10,tilt:1.3,T:.48,B:.85,brow:[12.2,-.035,.16]},sleepy:{up:0,tilt:-.3,T:.10,B:.95,brow:[11.6,-.02,.02]},surprised:{up:-4.5,tilt:0,T:1.38,B:1.45,pupil:.72,jaw:.17,brow:[17.5,-.035,0]},
  worried:{up:-7.5,tilt:-1.5,T:1.08,B:1.1,pupil:.8,wob:1,brow:[13.6,-.005,.30]},sad:{up:-11.5,tilt:-2,T:.74,tear:1,brow:[12.2,-.004,.34]},roar:{up:-3,tilt:1.8,T:.86,jaw:.34,brow:[10.2,0,-.34]}};
const moodOf=s=>s.pose==='sleep'?MOODS.asleep:MOODS[s.mood]||MOODS.smile,jawOf=s=>(moodOf(s).jaw||0)*(s.pose==='sniff'?.3:1),JP=[2,19],turnJaw=(x,y,a)=>{const c=Math.cos(a),q=Math.sin(a),u=x-JP[0],v=y-JP[1];return[JP[0]+u*c-v*q,JP[1]+u*q+v*c]};
const bowAt=t=>{const f=t*RAINBOW.length,a=f|0,n=RAINBOW.length;return mix(hx(RAINBOW[a%n]),hx(RAINBOW[(a+1)%n]),f-a)};
function faceFn(s,c,A,loc,B,on){
  const jl=[...curve([-33,2],[-35,38],[-6,43],16),...curve([-6,43],[40,47],[84,40],16)],E=A.eye,ex=41-(A.round?3:0),ey=-8.5,sq=s.snout==='square',mood=s.mood||'smile',F=moodOf(s),J=jawOf(s),FT=F.T??1,FB=F.B??1,PU=F.pupil||1,tongue=hx('#e0677c'),dk=(k)=>c.deep.map(v=>v*k),d2=dk(.2),d28=dk(.28),d4=dk(.4),d55=dk(.55),lip=mix(c.body,c.light,.6),chk=mix(c.body,c.light,.5),ivory=hx('#fffbe9'),iv2=hx('#b9a98a'),teeth=s.fangs!==false;
  const to=(o,k,t)=>{if(t<=.002)return;o[0]=lerp(o[0],k[0],t);o[1]=lerp(o[1],k[1],t);o[2]=lerp(o[2],k[2],t)};
  const gl=s.gills?[.775,.81,.845,.88].map(t=>{const i=B.at(on(t)),p=B.p(i),n=B.nn(i),d=B.t(i),R=B.R[i],a=add(p,mul(n,R*.46)),b=sub(p,mul(n,R*.46));return{p,R,e:curve(a,sub(mixp(a,b,.5),mul(d,11)),b,24)}}):[];
  const up=F.up;
  return(o,I)=>{
    for(const q of gl){if(Math.abs(I.X-q.p[0])>q.R+16||Math.abs(I.Y-q.p[1])>q.R+16)continue;let bd=1e9,j=0;for(let i=0;i<24;i++){const l=(q.e[i][0]-I.X)**2+(q.e[i][1]-I.Y)**2;if(l<bd){bd=l;j=i}}bd=Math.sqrt(bd);const f=Math.sqrt(Math.sin(Math.PI*j/23)+1e-6);to(o,c.gill||d55,Math.exp(-bd/3.4)*f*(c.gill?.45:.28));to(o,c.gill||d4,clamp(1.3-bd/1.5)*f*(c.gill?.85:.55))}
    const[x,y]=loc(I.X,I.Y);if(x<-52||x>132||y<-62||y>66)return;
    if(I.M===4||I.M===2)return;
    const[x2,y2]=J?turnJaw(x,y,-J):[x,y];
    if(I.M===7&&J){to(o,tongue,clamp((1-((x2-54)/33)**2-((y2-12.5)/(4+10*J))**2)*5));to(o,mix(tongue,d2,.5),Math.exp(-(((y2-11.5)/1)**2))*ss(26,36,x2)*ss(80,66,x2)*.5)}
    const my=12.6+1.8*Math.sin((x-20)/24)+(F.wob?1.5*Math.sin(x/5.2)*ss(8,22,x)*ss(104,90,x):0)-ss(38,4,x)*(4.5+up),inm=ss(4,14,x)*(1-ss(110,115,x)),d=y-my;
    to(o,d28,Math.exp(-((d/1.25)**2))*inm*.95);if(I.M!==7||!J)to(o,d55,Math.exp(-(((d-3)/2.6)**2))*inm*.4);to(o,lip,Math.exp(-(((d+2.7)/1.3)**2))*inm*.33);
    if(up>3)to(o,d4,Math.exp(-((Math.hypot(x-8,y-my)/3.4)**2))*.5);
    if(teeth)for(const[tx,h0]of A.round?[[88,5.4],[98,4.2]]:[[50,5],[61,6.2],[72,5],[82,4.4],[92,6.4],[101,4.6]]){const h=h0*(A.old?1.12:1),q=(y-(12.6+1.8*Math.sin((tx-20)/24))+.6)/h;if(q>0&&q<1){const a=clamp((1.9*(1-q)-Math.abs(x-tx+1.2*q))*2.2);if(a>0)to(o,mix(ivory,iv2,clamp((x-tx)/3+.3,0,.6)),a)}}
    if(J&&teeth)for(const[tx,h]of A.round?[[90,4]]:[[46,3.6],[57,4.2],[68,4.2],[79,4.6],[90,6]]){const q=(17-y2)/h;if(q>0&&q<1&&d>1){const a=clamp((1.7*(1-q)-Math.abs(x2-tx+q))*2.2);if(a>0)to(o,mix(ivory,iv2,clamp((x2-tx)/3+.3,0,.6)),a)}}
    if(F.blush)to(o,mix(c.body,hx('#ff5a7a'),.72),Math.exp(-Math.pow(((x-24)/13)**2+((y-5.5)/6.5)**2,1.3))*.75);
    if(x2>-46&&x2<92&&y2>-8&&y2<64){let bd=1e9,j=0;for(let i=0;i<32;i++){const l=(jl[i][0]-x2)**2+(jl[i][1]-y2)**2;if(l<bd){bd=l;j=i}}
      const a=jl[Math.max(0,j-1)],b=jl[Math.min(31,j+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);bd=j>0&&j<31?Math.abs((x2-a[0])*(b[1]-a[1])-(y2-a[1])*(b[0]-a[0]))/l:Math.sqrt(bd);const uu=Math.pow(clamp(1-Math.abs(j-14)/18),.7);to(o,d55,Math.exp(-((bd/5.5)**2))*uu*.5);to(o,dk(.35),Math.exp(-((bd/1.25)**2))*uu*.95)}
    to(o,chk,Math.exp(-Math.pow(((x+4)/13)**2+((y-13)/11)**2,1.4))*.2);
    {const Y=sq?y+12.5:y,q=((x-106)*.9+(Y+1.5)*.44)**2/16+((Y+1.5)*.9-(x-106)*.44)**2/3;to(o,d2,clamp(1.5-q*1.2))}
    {const wj=I.M===7?0:ss(29,37,y2+3*ss(60,100,x2))*ss(-14,26,x2)*(y2<62?1:0);if(wj>0){const q=clamp(lum(o)/Math.max(lum(c.body),.05),.35,1.12);to(o,[clamp(c.light[0]*q),clamp(c.light[1]*q),clamp(c.light[2]*q)],wj*.9)}}
    // eye
    const sx=x>30?30+(x-30)*A.snout:x,exs=30+(ex-30)*A.snout,rx=(sx-exs)/E,ry=(y-ey)/E;if(Math.abs(rx)>30||Math.abs(ry)>26)return;
    const u=rx*.97+ry*.22,vv=ry*.97-rx*.22,W=11.5,q=1-(u/W)**2,lt=-(A.round?8:mood==='fierce'?5.4:6.6)*q*FT-.08*u*F.tilt,lb=(A.round?6:mood==='smile'?4.2:4.6)*q*FB,op=F.shut?0:clamp((vv-lt)*1.6)*clamp((lb-vv)*1.6)*(Math.abs(u)<W?1:0);
    if(!F.shut)to(o,d4,Math.exp(-Math.pow((u/15)**2+(vv/9)**2,1.5))*.4);
    if(op>0){const ir=Math.hypot(u,vv),ec=s.eye==='rainbow'?bowAt((Math.atan2(vv,u)/Math.PI+1)/2):c.eye;let e=mix(mix(ec,WHITE,.35),scale(mix(ec,c.deep,s.eye==='rainbow'?.25:.55),.85),ss(1,8.6,ir));const rib=1+.12*Math.sin(Math.atan2(vv,u)*26);e=scale(e,rib);const pw=(A.round?4.6:1.9)*PU,ph=(A.round?5.6:6)*PU;e=mix(e,[.03,.02,.03],clamp((1-(u/pw)**2-(vv/ph)**2)*2.4));e=scale(e,.5+.5*ss(-6,0,vv));e=mix(e,WHITE,clamp(2.4-Math.hypot(u-2.6,vv+2.4)*(A.round?.95:1.25))*.95);if(A.round)e=mix(e,WHITE,clamp(1.6-Math.hypot(u+3,vv-2.4)*1.4)*.7);to(o,e.map(v=>clamp(v)),op)}
    if(F.shut){const e=F.down?vv-(3.6-.040*u*u)*(A.round?1.25:1):vv-(-4.6+.058*u*u)*(A.round?1.25:1);to(o,dk(.25),clamp(2.3-Math.abs(e)*1.25)*ss(13.2,11.4,Math.abs(u)));to(o,d4,Math.exp(-((Math.abs(vv-5.5+.03*u*u)/.8)**2))*ss(8,4,Math.abs(u))*(F.down?0:.5))}
    else if(FT<.6)to(o,d4,Math.exp(-(((vv+(A.round?8:6.6)*q+1)/.8)**2))*ss(12,9,Math.abs(u))*.6);
    if(F.tear){const tx=u+5,ty=vv-(A.round?12.5:10.5),w=ty<0?2.3*clamp(1+ty/5.5):Math.sqrt(Math.max(0,2.3*2.3-ty*ty)),a=ty>-5.5&&ty<2.4?clamp((w-Math.abs(tx))*2+.4):0;to(o,hx('#7cc8f2'),a*.95);to(o,WHITE,clamp(1.3-Math.hypot(tx+.7,ty)*1.5)*a)}
    const ql=F.shut?9:Math.min(Math.abs(vv-lt)*.62,Math.abs(lb-vv));if(Math.abs(u)<13&&vv>lt-3&&vv<lb+1.6)to(o,dk(.3),clamp(1.7-ql*1.3)*.95);
    const bw=vv+F.brow[0]+F.brow[1]*u*u+F.brow[2]*u;to(o,d4,Math.exp(-((bw/.85)**2))*ss(13,8,Math.abs(u+1))*.75)}}
// ---------- scars ----------
// each scar is a few healed lines in the dragon's own shape: [points, half width, part of the body it sits on, even width?]
const SCARS=['scEyeR','scEyeL','scSnout','scJaw','scFace','scBody','scThigh','scNeck','scClaws','scBolt','scLeg','scTail'];
function talonprint(at,z,M){const o=[];o.push([[at(-.22*z,.02*z),at(.0,-.04*z),at(.2*z,.03*z)],.2*z,M,1]);
  for(const[x0,x1,x2,y1,y2]of[[-.24,-.50,-.62,-.52,-.86],[-.06,-.14,-.12,-.66,-1.08],[.14,.24,.34,-.62,-1.02]])o.push([[at(x0*z,-.16*z),at(x1*z,y1*z),at(x2*z,y2*z)],.095*z,M],[[at(x2*1.04*z,(y2-.07)*z),at((x2*1.3-x1*.22)*z,(y2-.34)*z)],.05*z,M]);
  o.push([[at(.24*z,.06*z),at(.52*z,.0),at(.74*z,-.24*z)],.09*z,M]);return o}
function scarLines(s,g_,g,gj){const{B,P,A}=g_,o=[],on=g_.on,E=A.eye,left=s.facing==='left';
  const body=(t,v)=>{const i=B.at(on(t)),p=B.p(i),n=B.nn(i),d=B.t(i),R=B.R[i],c=add(p,mul(n,R*v));return{R,at:(x,y)=>add(c,add(mul(d,x*R),mul(n,-y*R)))}};
  const limb=(L,t,v)=>{const p=crom(L[0],12),i=Math.min(p.length-2,t*(p.length-1)|0),d=unit(sub(p[i+1],p[i])),n=[-d[1],d[0]],c=add(p[i],mul(n,v));return(x,y)=>add(c,add(mul(d,x),mul(n,y)))};
  if(s[left?'scEyeL':'scEyeR']){const t=-8.5-8.2*E,b=-8.5+6.6*E;o.push([[g(50,t-13),g(47,t-6),g(44.5,t)],2.3,5],[[g(39,b),g(36.5,b+5),g(32,b+12)],2.4,5])}
  if(s.scSnout)o.push([[g(68,-13),g(75,-4),g(80,8)],2.1,5],[[g(77,-9),g(82,-3),g(85,3)],1.3,5]);
  if(s.scJaw)o.push([[gj(36,24),gj(47,30),gj(61,37)],2.1,5],[[gj(43,35),gj(50,30),gj(55,24)],1.6,5]);
  if(s.scFace)o.push(...talonprint((x,y)=>g(-4+x*.92+y*.38,1+y*.92-x*.38),25,5));
  if(s.scBody){const q=body(.60,.16);o.push(...talonprint(q.at,.70,0).map(l=>[l[0],l[1]*q.R,l[2],l[3]]))}
  if(s.scThigh){const r=P.H1[1][0]*A.leg,at=limb(P.H1,.33,0);o.push(...talonprint((x,y)=>at(y,-x),r*.86,1))}
  if(s.scNeck){const q=body(.83,.20);for(const k of[-1,1])for(let i=0;i<5;i++){const a=(i-2)*.36,x=Math.sin(a)*.72,y=k*(.12+Math.cos(a)*.32),z=.07+.02*(i%2);o.push([[q.at(x,y-z),q.at(x*1.04,y+z)],q.R*.085,0,1])}}
  if(s.scClaws){const q=body(.475,.20);[-.36,0,.36].forEach((x,i)=>o.push([[q.at(x+.30,-.52+.06*i),q.at(x+.10,-.05),q.at(x-.22,.46-.05*i)],q.R*.062,-1]))}
  if(s.scBolt){const q=body(.715,.16);o.push([[[.34,-.5],[.02,-.16],[.26,-.06],[-.08,.2],[.12,.28],[-.2,.62]].map(p=>q.at(...p)),q.R*.05,0,2])}
  if(s.scLeg){const at=limb(P.F1,.42,0),r=P.F1[1][2]*1.6*A.leg;for(const[x,k]of[[-9,.8],[0,1],[9,.7]])o.push([[at(x-3,-r*k),at(x,0),at(x+3,r*k)],2.3,1])}
  if(s.scTail){const i=B.at(.17),p=B.p(i),n=B.nn(i),d=B.t(i),R=B.R[i];for(const[x,k]of[[-.55,.75],[.1,.95],[.7,.7]])o.push([[add(add(p,mul(n,R*k)),mul(d,(x+.25)*R)),add(p,mul(d,x*R)),add(add(p,mul(n,-R*k*.5)),mul(d,(x-.2)*R))],R*.1,0])}
  return o.map(([p,w,M,even])=>{const q=even===2?p:crom(p,8);let a=1e9,b=1e9,c=-1e9,d=-1e9,L=[0];q.forEach((v,i)=>{a=Math.min(a,v[0]);b=Math.min(b,v[1]);c=Math.max(c,v[0]);d=Math.max(d,v[1]);if(i)L.push(L[i-1]+len(sub(v,q[i-1])))});const e=w*2+3;return{q,w,M,even,L,a:a-e,b:b-e,c:c+e,d:d+e}})}
function scarFn(l,c){const dark=lum(c.body)<.62,skin=dark?mix(mix(c.body,WHITE,.62),hx('#f6c9bd'),.5):mix(mix(c.body,c.deep,.35),hx('#a8544f'),.6),edge=dark?c.deep.map(v=>v*.5):mix(c.deep,hx('#5a2024'),.5).map(v=>v*.7);
  return(o,I)=>{let m=-9,hi=0;for(const s of l){if((s.M<0?I.M>1:I.M!==s.M)||I.X<s.a||I.X>s.c||I.Y<s.b||I.Y>s.d)continue;const q=s.q,T=s.L[q.length-1]||1;
      for(let i=1;i<q.length;i++){const ax=q[i-1][0],ay=q[i-1][1],dx=q[i][0]-ax,dy=q[i][1]-ay,k=clamp(((I.X-ax)*dx+(I.Y-ay)*dy)/(dx*dx+dy*dy+1e-9)),x=I.X-ax-dx*k,y=I.Y-ay-dy*k,f=(s.L[i-1]+k*(s.L[i]-s.L[i-1]))/T,w=s.w*(s.even===1?1:Math.pow(Math.max(0,Math.sin(Math.PI*clamp(f,.02,.98))),.6)),e=w-Math.hypot(x,y);if(e>m){m=e;hi=y/(w+.5)}}}
    if(m<-2)return;const L=.62+.5*clamp(I.l),r=clamp((m+1.5)/1.1)*.6;for(let k=0;k<3;k++)o[k]=lerp(o[k],edge[k],r);
    const t=clamp(m*1.1+.55)*.93,v=L*(1-.13*hi);for(let k=0;k<3;k++)o[k]=lerp(o[k],clamp(skin[k]*v),t)}}
function speckles(C,q,seen,on){const keep=[];for(const[p,s]of q)if(keep.every(([o,t])=>len(sub(p,o))>s+t+.6))keep.push([p,s]);const a0=hx('#5a3a0c'),a1=hx('#f2b72c'),a2=hx('#fff0a8');
  for(const[p,s]of keep){const x=(p[0]-C.x0)*C.S,y=(p[1]-C.y0)*C.S,R=5*C.S+1;for(let j=Math.max(0,y-R|0);j<Math.min(C.H,y+R);j++)for(let i=Math.max(0,x-R|0);i<Math.min(C.W,x+R);i++){const g=j*C.W+i;if(seen&&!on.includes(seen[g]))continue;const dx=(i+.5-x)/C.S,dy=(j+.5-y)/C.S,e=Math.hypot(dx/1.25,dy)/s,al=C.a[g];for(const[m,k]of[[ss(1.38,1.18,e)*.75,a0],[ss(1.08,.92,e),a1],[ss(.62,.3,Math.hypot((dx+s*.35)/1.3,dy+s*.35)/s)*.85,a2]]){const t=m*al;if(t>0)for(let c=0;c<3;c++)C.rgb[g*3+c]=C.rgb[g*3+c]*(1-t)+k[c]*t}}}}
function glow(C,q,ac){const N=C.W*C.H,co=new Float32Array(N),cs=Math.cos(-.44),sn=Math.sin(-.44);for(const[p,r]of q){const x=(p[0]-C.x0)*C.S,y=(p[1]-C.y0)*C.S,R=r*1.4*C.S+2;for(let j=Math.max(0,y-R|0);j<Math.min(C.H,y+R);j++)for(let i=Math.max(0,x-R|0);i<Math.min(C.W,x+R);i++){const dx=i+.5-x,dy=j+.5-y,e=Math.hypot((dx*cs+dy*sn)/1.25,(-dx*sn+dy*cs)/.85),v=clamp(r*C.S+.5-e),g=j*C.W+i;if(v>co[g])co[g]=v}}
  const a=blur(co,C.W,C.H,5*C.S),b=blur(co,C.W,C.H,1.8*C.S),f=blur(co,C.W,C.H,.8*C.S);for(let i=0;i<N;i++){const al=C.a[i];if(!al)continue;const g=clamp(a[i]*2.6+b[i]*.9)*al*al*.62;for(let c=0;c<3;c++)C.rgb[i*3+c]=1-(1-C.rgb[i*3+c])*(1-ac[c]*g);const w=f[i]**3*.75,k=co[i]*al;if(k>0)put(C,i,lerp(ac[0],1,w),lerp(ac[1],1,w),lerp(ac[2],1,w),k)}}
return{drawDragon,SCARS,POSES,AGES,AIR,budding,grounded,land}})();
if(typeof module!=='undefined')module.exports=Engine;
else if(typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope)self.onmessage=e=>{const{id,spec,frame}=e.data;try{const r=Engine.drawDragon(spec,frame);self.postMessage({id,...r},[r.data.buffer])}catch(err){self.postMessage({id,error:String(err&&err.stack||err)})}};
