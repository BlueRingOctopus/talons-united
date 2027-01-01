import numpy as np, cv2, math
from scipy.spatial import cKDTree
from scipy.ndimage import distance_transform_edt as edt
from dragon import crom, A
G=lambda a,s:cv2.GaussianBlur(a,(0,0),max(s,.3))
def hx(h):
    import re; h=(re.findall(r'#[0-9a-fA-F]{3,6}',h) or ['#888888'])[0]; h='#'+''.join(q*2 for q in h[1:]) if len(h)==4 else h
    return np.array([int(h[i:i+2],16) for i in(1,3,5)],np.float32)/255
mix=lambda a,b,t:a+(b-a)*t
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def lin(pts,r,n=12,**k):
    """tube through pts with radii r"""
    sp=crom(pts,n) if len(pts)>2 else np.linspace(A(*pts[0]),A(*pts[1]),24)
    L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(sp,axis=0),axis=1))]; m=max(int(L[-1]/.8),8); u=np.linspace(0,L[-1],m)
    P=np.stack([np.interp(u,L,sp[:,i]) for i in(0,1)],1); t=u/L[-1]
    if np.ndim(r[0])==0: rt=np.linspace(0,1,len(r)); rr=r
    else: rt,rr=zip(*r)
    R=np.interp(t,rt,rr)
    if len(R)>30:
        ker=np.hanning(max(5,len(R)//10|1)+2); ker/=ker.sum(); e=len(ker)//2; R2=np.convolve(np.pad(R,e,mode='edge'),ker,'valid')[:len(R)]; R=np.where(t>.93,R,R2) if R[-1]<2 else R2
    d=np.gradient(P,axis=0); d/=np.linalg.norm(d,axis=1)[:,None]+1e-9
    return dict(P=P,R=R,t=t,u=u,T=d,N=np.stack([d[:,1],-d[:,0]],1),**k)
class Can:
    def __init__(s,vb,S): 
        s.x0,s.y0,w,h=vb; s.S=S; s.W,s.H=int(w*S),int(h*S)
        s.rgb=np.zeros((s.H,s.W,3),np.float32); s.a=np.zeros((s.H,s.W),np.float32)
        r=np.random.RandomState(5); s.nz={}
        for k in(3,9,28,80): 
            q=max(1,int(k*S/3)); sm=r.randn(s.H//q+3,s.W//q+3).astype(np.float32); n=cv2.resize(G(sm,1.2),(s.W+q,s.H+q),interpolation=cv2.INTER_CUBIC)[:s.H,:s.W]; s.nz[k]=n/n.std()
    def grid(s): 
        y,x=np.mgrid[0:s.H,0:s.W].astype(np.float32); return x/s.S+s.x0,y/s.S+s.y0
    def px(s,p): return (np.asarray(p,float)-[s.x0,s.y0])*s.S
    def poly(s,pts):
        m=np.zeros((s.H,s.W),np.uint8); cv2.fillPoly(m,[np.round(s.px(pts)*16).astype(np.int32)],255,cv2.LINE_AA,4); return m.astype(np.float32)/255
    def line(s,m,pts,w,v=1.):
        cv2.polylines(m,[np.round(s.px(pts)*16).astype(np.int32)],False,float(v),max(1,int(round(w*s.S))),cv2.LINE_AA,4)
    def over(s,rgb,a):
        a=np.clip(a,0,1); s.rgb=rgb*a[...,None]+s.rgb*(1-a[...,None]); s.a=a+s.a*(1-a)   # premultiplied
    def shade_under(s,m,amt,col=(0,0,0)):
        t=np.clip(m*amt,0,1)[...,None]*s.a[...,None]; s.rgb=s.rgb*(1-t)+np.array(col,np.float32)*t
LT=np.array([-.42,-.68,.6],np.float32);LT/=np.linalg.norm(LT)
def light(z,S,flat=1.):
    gy,gx=np.gradient(z*S); n=1/np.sqrt(gx*gx+gy*gy+flat); return -gx*n,-gy*n,np.sqrt(flat)*n
def steps(l,cuts=(.24,.44,.66,.88),vals=(.36,.46,.60,.76,.92),e=.035):
    o=np.full_like(l,vals[0])
    for c,a,b in zip(cuts,vals,vals[1:]): o+=(b-a)*ss(c-e,c+e,l)
    return o
def hatch(C,l,X,Y,k=1.,th=.42):
    """pencil strokes that get denser in shadow"""
    a=(X*.80+Y*.60)+1.1*C.nz[28]; b=(X*.95-Y*.31)+1.1*C.nz[28]; n=.16*C.nz[9]
    f=lambda q,p,d:np.clip((d-np.abs(np.mod(q/p,1)-.5)*2)*p*C.S*.55,0,1)
    return np.clip(f(a,4.6,.10+.55*np.clip((th-l+n*.3)*2.2,0,.6))*ss(th,th-.10,l+n*.3)*.62+f(b,5.4,.32)*ss(th-.2,th-.3,l+n*.3)*.5,0,1)*k
def scales(a,b):
    """overlapping scales pointing to -a. returns height 0..1 and random id"""
    h=np.zeros_like(a); rid=np.zeros_like(a); done=np.zeros(a.shape,bool); fa=np.floor(a)
    for j in (fa+2,fa+1):
        da=(j-a)/1.62; off=.5*(np.mod(j,2)); k=np.floor(b-off+.5); db=b-off-k
        w=.6*np.sqrt(np.clip(1-da**2.2,0,1)); ins=(da<1)&(np.abs(db)<=w+1e-6)&~done
        q=np.abs(db)/(w+1e-3); hh=(.3+.7*da)*(1-.55*q**3)*(1-ss(.86,1,da)*.6)+.1*(1-np.clip(np.abs(db)*6,0,1))
        h=np.where(ins,hh,h); rid=np.where(ins,np.mod(np.sin(j*127.1+k*311.7)*43758.5,1),rid); done|=ins
    return h,rid
def solid(C,tubes,pal,mats,amb=.24,contrast=1.,pattern=None,decal=None,shadow=.45):
    """smoothly joined tubes, lit as one form"""
    H,W,S=C.H,C.W,C.S; X,Y=C.grid()
    z=np.full((H,W),-60,np.float32); sd=np.full((H,W),60,np.float32); best=np.full((H,W),-1e3,np.float32)
    U=np.zeros((H,W),np.float32);V=np.zeros_like(U);T=np.zeros_like(U);RR=np.ones_like(U);M=np.full((H,W),-1,np.int16);CEL=np.ones_like(U);TI=np.full((H,W),-1,np.int16)
    for ti,t in enumerate(tubes):
        P,R=t['P'],t['R']; k=np.broadcast_to(np.interp(t['t'],np.linspace(0,1,len(t.get('k',[4]))),t.get('k',[4])),R.shape)
        zo=np.interp(t['t'],np.linspace(0,1,len(t.get('z',[0]))),t.get('z',[0]))
        pad=R.max()+k.max()+3; lo=np.maximum(C.px(P.min(0)-pad).astype(int),0); hi=np.minimum(C.px(P.max(0)+pad).astype(int)+1,[W,H])
        if (hi<=lo).any(): continue
        sl=np.s_[lo[1]:hi[1],lo[0]:hi[0]]; x,y=X[sl],Y[sl]
        # coarse reject
        c=6; q=np.stack([x[::c,::c],y[::c,::c]],-1); tr=cKDTree(P); dd,_=tr.query(q.reshape(-1,2),workers=-1); near=cv2.resize((dd.reshape(q.shape[:2])<pad+8/S*2).astype(np.uint8),(x.shape[1],x.shape[0]),interpolation=cv2.INTER_NEAREST).astype(bool)
        near=cv2.dilate(near.astype(np.uint8),np.ones((9,9))).astype(bool)
        pts=np.stack([x[near],y[near]],-1); ds,i=tr.query(pts,workers=-1); rel=pts-P[i]; side=(rel*t['N'][i]).sum(1); al=(rel*t['T'][i]).sum(1); r=R[i]
        fl=t.get('flat',1.); sdi=ds-r; v=np.clip(side/np.maximum(r,.3),-1,1)
        inside=np.sqrt(np.clip(1-(ds/np.maximum(r,.3))**2,0,1))*r*fl
        zi=np.where(sdi<0,inside,-sdi*(1+14/np.maximum(k[i],1.)))+zo[i]; ki=k[i]
        zs,sds,bs=z[sl],sd[sl],best[sl]; za,sa=zs[near],sds[near]
        h=np.clip(ki-np.abs(za-zi),0,None)/ki; zs[near]=np.maximum(za,zi)+h*h*ki*.25
        h=np.clip(ki-np.abs(sa-sdi),0,None)/ki; sds[near]=np.minimum(sa,sdi)-h*h*ki*.25
        win=zi>bs[near]; 
        for arr,val in((best,zi),(U,(t['u'][i]+al)),(V,v),(T,t['t'][i]),(RR,r),(M,t['m']),(CEL,t.get('cell',np.clip(r*.27,2.6,9))),(TI,ti)):
            sub=arr[sl]; cur=sub[near]; cur[win]=(np.broadcast_to(val,win.shape))[win]; sub[near]=cur
    al=np.clip(.5-sd*S,0,1)
    zc=G(np.maximum(z,-6),.9*S)
    # surface detail
    bump=np.zeros_like(z); tone=np.zeros_like(z); base=np.zeros((H,W,3),np.float32); spec=np.zeros_like(z); hi=np.zeros((H,W,3),np.float32); lo=np.zeros((H,W,3),np.float32)
    ins=sd<2
    for mi,m in enumerate(mats):
        w=(M==mi)&ins
        if not w.any(): continue
        u,v,t,r,cel=U[w],V[w],T[w],RR[w],CEL[w]; b=np.arcsin(np.clip(v,-1,1))*r
        col=np.broadcast_to(m['c'],(len(u),3)).copy(); 
        if 'top' in m: col=mix(col,m['top'],(ss(.15,.95,v)*m.get('topa',.55))[:,None])
        if 'end' in m: col=mix(col,m['end'],ss(m.get('e0',.2),1,t)[:,None])
        if pattern and m.get('pat'): col=pattern(col,dict(u=u,v=v,t=t,r=r,m=mi,x=X[w],y=Y[w],n=C.nz[28][w],n2=C.nz[80][w],n9=C.nz[9][w]))
        if m.get('tex')=='scale':
            cs=np.median(cel) if m.get('uni') else cel
            # integrate cell size along u using coarse smooth function
            h,rid=scales(u/cs if np.ndim(cs)==0 else u/np.maximum(cel.mean(),1),b/(cs if np.ndim(cs)==0 else cel.mean()))
            fade=ss(1.02,.8,np.abs(v)); bump[w]=h*m.get('amp',.3)*np.mean(cel)*fade; tone[w]=(rid-.5)*m.get('var',.22)+ (h-.62)*.34
            if 'belly' in m:
                be=ss(-.24,-.42,v+.05*C.nz[28][w]*0); pl=np.mod(u/m.get('plate',8.5),1); ph=pl**.8*(1-ss(.88,1,pl)); 
                col=mix(col,m['belly'],be[:,None]); col=mix(col,m['bline'],(ss(.115,.075,np.abs(v+.33))*.95)[:,None]) if 'bline' in m else col; bump[w]=mix(bump[w],ph*2.1,be); tone[w]=mix(tone[w],(ph-.55)*.3,be)
        elif m.get('tex')=='ring':
            pl=np.mod(u/m.get('ring',5.)+.5*v*v,1); ph=pl*(1-ss(.8,1,pl)); g=ss(1,.35,t); bump[w]=ph*1.1*g*np.clip(r/6,0,1); tone[w]=(ph-.4)*.25*g+.06*C.nz[3][w]
        elif m.get('tex')=='skin': bump[w]=.16*C.nz[3][w]; tone[w]=.05*C.nz[9][w]
        base[w]=col; hi[w]=mix(col,m['hi'],m.get('himix',.62)); lo[w]=mix(col*m.get('lom',.50),m['lo'],m.get('lomix',.40)); spec[w]=m.get('spec',.25)
    base=G(base*al[...,None],.5*S)/np.maximum(G(al,.5*S),1e-3)[...,None]
    sk=np.isin(M,(0,1,5))&ins; ed=np.zeros((H,W),np.uint8)
    for ax in(0,1): ed|=((np.roll(TI,1,ax)!=TI)&sk&np.roll(sk,1,ax)).astype(np.uint8)
    seam=np.zeros((H,W),np.float32)
    if ed.any():
        dd=cv2.distanceTransform(1-ed,cv2.DIST_L2,5)/S; w=np.exp(-(dd/np.clip(RR*.42,2.5,13))**2)*sk; sf=sk.astype(np.float32); f=lambda a,q:G(a*(sf if a.ndim==2 else sf[...,None]),q*S)/np.maximum(G(sf,q*S),1e-2)[...,None][...,0 if a.ndim==2 else slice(None)]
        ww=G(w.astype(np.float32),1.5*S)*sk; seam=ww; base=mix(base,f(base,7),ww[...,None]); hi=mix(hi,f(hi,7),ww[...,None]); lo=mix(lo,f(lo,7),ww[...,None]); bump=bump*(1-.75*ww); tone=tone*(1-.8*ww)
    nx,ny,nn=light(zc+bump,S); d=nx*LT[0]+ny*LT[1]+nn*LT[2]
    bx,by,bn=light(zc,S); form=bx*LT[0]+by*LT[1]+bn*LT[2]
    ao=np.clip((G(zc,7*S)-zc)/16,0,1)*.5+np.clip((G(zc+bump,1.6*S)-zc-bump)/2.2,0,1)*.55
    l=amb+contrast*(.62*np.clip(form,0,1)+.36*np.clip(d,-.3,1))+tone*.8-ao*.26
    l+=.16*np.clip(-by*-1*.9-.35,0,1)  # bounce from below
    l=np.clip(l,0,1.15); l0=G(l,.7*S); l=mix(steps(l0),l,.30)[...,None]
    rgb=np.where(l<.55,mix(lo,base,ss(0,.55,l)),mix(base,hi,ss(.55,1.15,l)))
    hv=LT+np.array([0,0,1],np.float32); hv/=np.linalg.norm(hv); sp=np.clip(nx*hv[0]+ny*hv[1]+nn*hv[2],0,1)**38*spec
    rgb+=(ss(.10,.16,sp)*.16)[...,None]*np.array([1,.97,.9],np.float32)
    rim=np.clip(1-bn,0,1)**3*np.clip(-by,0,1)*.10; rgb=mix(rgb,hi*1.1,rim[...,None])
    ink=pal['deep']*.42; zb=zc+bump*1.25
    fine=np.clip(((G(zb,1.1*S)-zb)-.16)/.34,0,1)*.50
    crease=np.clip(((G(zc,2.2*S)-zc)-.42)/.75,0,1)*.45*ss(0,3,-sd)*(1-.65*seam)
    wd=.95+.45*np.clip(by,-1,1)+.22*C.nz[28]; out=np.clip((sd+wd)*S*.8+.5,0,1)*.93
    rgb=mix(rgb,ink,(hatch(C,l0,X,Y,.20)*al)[...,None]); rgb=mix(rgb,ink,np.maximum(np.maximum(fine,crease),out*(sd<2))[...,None])
    info=dict(U=U,V=V,T=T,R=RR,M=M,TI=TI,z=z,sd=sd,X=X,Y=Y,l=l[...,0])
    if decal is not None: rgb=decal(rgb,info)
    rgb=np.clip(rgb,0,1)
    shadow*=.5
    if shadow: C.shade_under(np.roll(G(al,7*S),(int(7*S),int(3*S)),(0,1))*(1-al),shadow,pal['deep']*.35)
    C.over(rgb,al); return info,al
def membrane(C,poly,bones,pal,W0,fr=None,amb=.4,seed=1,veins=True,rim=None,paint=None,billow=13,fold=1.,alpha=1.,sh=.0):
    S=C.S; m=C.poly(poly) if not isinstance(poly,np.ndarray) or poly.ndim==2 else poly; H,W=C.H,C.W; X,Y=C.grid()
    bl=np.ones((H,W),np.uint8)
    for b in bones: cv2.polylines(bl,[np.round(C.px(b)).astype(np.int32)],False,0,1)
    db=cv2.distanceTransform(bl,cv2.DIST_L2,5)/S; de=cv2.distanceTransform((m>.5).astype(np.uint8),cv2.DIST_L2,5)/S
    dx,dy=X-W0[0],Y-W0[1]; rad=np.hypot(dx,dy); th=np.arctan2(dy,dx); L=np.percentile(rad[m>.5],98)
    r=np.random.RandomState(seed); fz=np.zeros_like(rad)
    for f,a in((23,1.),(41,.7),(77,.45)): fz+=a*np.sin(th*f+r.rand()*6+1.6*C.nz[80]+.012*rad*(r.rand()-.5))
    z=billow*(1-np.exp(-db/20))+fold*fz*.55*ss(0,.5,rad/L)*np.clip(db/9,0,1)
    vm=np.zeros((H,W),np.float32)
    if veins:
        for b in bones:
            b=np.asarray(b); n=len(b)
            for q in np.linspace(.16,.95,10):
                for sg in(-1,1):
                    i=min(int(q*n),n-2); d=b[i+1]-b[i]; d/=np.linalg.norm(d)+1e-9; ang=math.atan2(d[1],d[0])+sg*r.uniform(.45,.8); p=b[i].copy(); pts=[p.copy()]
                    for _ in range(r.randint(8,20)): ang+=r.normal(0,.16)-sg*.03; p=p+3.2*np.array([math.cos(ang),math.sin(ang)]); pts.append(p.copy())
                    C.line(vm,pts,.55,.75)
                    if len(pts)>9: 
                        p=pts[len(pts)//2].copy(); a2=ang+sg*.7; p2=[p.copy()]
                        for _ in range(7): a2+=r.normal(0,.2); p=p+2.6*np.array([math.cos(a2),math.sin(a2)]); p2.append(p.copy())
                        C.line(vm,p2,.4,.5)
    z=G(z,.8*S); nx,ny,nn=light(z+vm*.5,S); d=nx*LT[0]+ny*LT[1]+nn*LT[2]
    q=np.clip(rad/L,0,1); base=mix(pal['memb2'],pal['memb'],ss(.1,.95,q+.05*C.nz[28])[...,None])
    if paint: base=paint(base,dict(X=X,Y=Y,rad=q,db=db,de=de,nz=C.nz,th=th))
    base=mix(base,pal['deep'],(np.exp(-db/5)*.20+np.exp(-de/2.2)*.16+vm*.10)[...,None])
    l0=np.clip(amb+.72*np.clip(d,0,1)-.02,0,1.1); l0=G(l0,.8*S); l=mix(steps(l0,(.36,.54,.72,.9),(.50,.58,.68,.80,.95)),l0,.35)[...,None]
    lo=mix(base*.62,pal['deep'],.28); hi=mix(base,np.ones(3,np.float32),.28) if pal.get('own') else mix(base,pal['light'],.5)
    rgb=np.where(l<.62,mix(lo,base,ss(0,.62,l)),mix(base,hi,ss(.62,1.15,l)))
    ink=pal['deep']*.42; ln=np.maximum(np.clip((1.15+.25*C.nz[28]-de)*S*.8+.5,0,1)*.93,np.clip(vm*1.25,0,1)*.13)
    rgb=mix(rgb,ink,(hatch(C,l0+.10*(1-np.exp(-db/12)),X,Y,.12,.60)*np.clip(de/3,0,1))[...,None]); rgb=mix(rgb,ink,ln[...,None])
    C.over(np.clip(rgb,0,1),m*alpha); return m,db,de
