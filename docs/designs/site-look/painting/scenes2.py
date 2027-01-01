from real import *
S0=1.25
def start(stops):
    C=Can((0,0,1600,900),S0); X,Y=C.grid(); ys=[q[0] for q in stops]; cs=np.array([hx(q[1]) for q in stops]); C.rgb=np.stack([np.interp(Y,ys,cs[:,i]) for i in range(3)],-1).astype(np.float32); C.a[:]=1; return C,X,Y
flat=lambda C,c:np.broadcast_to(hx(c),C.rgb.shape)
def ridge(C,X,Y,f,top,shade,ink=None,a=1.,blur=.6):
    y=np.interp(X[0],np.arange(0,1601,4),f(np.arange(0,1601,4.)))[None]; m=ss(-blur,blur,Y-y); C.over(top,m*a)
    if ink: C.over(flat(C,ink),np.clip(1.3-np.abs(Y-y)*.9,0,1)*.45)
def pal(b,d,l,m=None,m2=None): return dict(body=hx(b),deep=hx(d),light=hx(l),memb=hx(m or b),memb2=hx(m2 or b))
def T_(c,hi,lo,tex='skin',**k): return dict(c=hx(c),tex=tex,hi=hx(hi),lo=hx(lo),spec=.06,**k)
def bubbles(C,X,Y,pts):
    for x,y,r in pts:
        d=np.hypot(X-x,Y-y); C.over(flat(C,'#e9fffb'),np.clip(1.4-np.abs(d-r)*1.1,0,1)*.75+(d<r)*.10); C.over(flat(C,'#ffffff'),np.clip(1.5-np.hypot(X-x+r*.35,Y-y+r*.35)/(r*.2+.4),0,1)*.9)
def fish(C,x,y,s,f,c1,c2,deep,stripe):
    q=lambda a,b:(x+a*s*f,y+b*s); P=dict(body=hx(c1),deep=hx(deep),light=hx('#fff6d8'),memb=hx(c2),memb2=hx(c1))
    membrane(C,crom([q(-34,0),q(-62,-22),q(-70,-24),q(-58,-2),q(-68,22),q(-60,22),q(-34,0)],8),[np.array([q(-34,0),q(-64,-20)]),np.array([q(-34,0),q(-62,19)]),np.array([q(-34,0),q(-58,0)])],P,q(-30,0),veins=False,billow=3,fold=.4,amb=.5)
    membrane(C,crom([q(20,-18),q(4,-38),q(-22,-32),q(-30,-10),q(20,-18)],8),[np.array([q(6,-16),q(-4,-34)]),np.array([q(-6,-16),q(-18,-30)])],P,q(5,-5),veins=False,billow=3,fold=.4,amb=.5)
    def dec(rgb,I):
        u=(I['X']-x)/s*f; v=(I['Y']-y)/s
        for a,b in((8,17),(-20,-12)): rgb=mix(rgb,hx(stripe),(ss(a-1,a,u+v*v*.012)*ss(b+1,b,u+v*v*.012))[...,None]*.95)
        d=np.hypot(u-33,v+5); rgb=mix(rgb,np.ones(3,np.float32),ss(6,5,d)[...,None]); rgb=mix(rgb,hx('#10222e'),ss(4,3,d)[...,None]); rgb=mix(rgb,np.ones(3,np.float32),ss(1.6,.9,np.hypot(u-34.2,v+6.4))[...,None])
        return mix(rgb,hx(deep)*.6,(ss(1.1,.4,np.abs(v-7+.1*(u-44)))*ss(38,41,u))[...,None])
    solid(C,[lin([q(-40,0),q(-20,-1),q(8,0),q(34,1),q(50,2)],[6*s,16*s,25*s,17*s,5*s],14,m=0,k=[6],cell=5*s)],P,[dict(c=hx(c1),top=hx(c2),topa=.5,tex='scale',hi=hx('#fff6d8'),lo=hx(deep),spec=.1,amp=.15,belly=hx('#ffe9b8') if 0 else hx(c1))],decal=dec,shadow=0,amb=.42)
    membrane(C,crom([q(8,6),q(-14,20),q(-16,8),q(8,6)],8),[np.array([q(8,6),q(-13,16)])],P,q(8,6),veins=False,billow=2,fold=.4,amb=.52)
def tree(o,a,l,w,n,r,T,sp=.55):
    p=[o]; x,y=o; ang=a
    for i in range(3): ang+=r.uniform(-.16,.16); x+=l/3*math.cos(ang); y+=l/3*math.sin(ang); p.append((x,y))
    T.append(lin(p,[w,w*.9,w*.8,w*.78],10,m=0,k=[w*.6]))
    if n:
        for d in(-1,1)+((0,) if r.rand()<.4 else ()): tree((x,y),ang+d*sp*r.uniform(.7,1.2),l*r.uniform(.66,.84),w*.74,n-1,r,T,sp)
def sea():
    C,X,Y=start([(0,'#b9f1ea'),(170,'#7fdbdf'),(430,'#46b7cd'),(700,'#1f8db2'),(900,'#0f6a96')])
    n=C.nz[80]; ang=(X-520)/(Y+260); 
    ray=np.zeros_like(X); r=np.random.RandomState(3)
    for _ in range(13): c=r.uniform(-1.5,3.6); w=r.uniform(.03,.11); ray+=np.exp(-((ang-c)/w)**2)*r.uniform(.4,1)
    C.over(flat(C,'#eafff6'),np.clip(ray,0,1)*.34*ss(760,40,Y))
    ca=np.abs(np.sin(X/38+n*2.2+Y/21)+np.sin(X/61-Y/14+C.nz[28]*.8)); C.over(flat(C,'#ffffff'),ss(.30,.04,ca)*ss(90,0,Y)*.6)
    f=lambda b,a,s:(lambda x:b-a*(np.abs(np.sin(x/190+s))**1.5+.35*np.sin(x/57+s*2)+.12*np.sin(x/21+s)))
    ridge(C,X,Y,f(700,95,.4),mix(flat(C,'#3ea9c2'),hx('#2b93b3'),ss(600,800,Y)[...,None]),0); ridge(C,X,Y,f(770,80,1.9),mix(flat(C,'#2690b0'),hx('#1b7a9f'),ss(680,850,Y)[...,None]),0)
    # kelp
    for x,h,s in((30,330,1),(84,270,2),(146,200,3),(1480,360,4),(1535,470,5),(1580,400,6)):
        p=[(x+math.sin(i*.9+s)*16*(i/8),870-h*i/8) for i in range(9)]; P=pal('#4f9a5a','#12483f','#cdeb9a','#5fae5c','#3d8a57'); C_=crom(p,6)
        for j in range(4,len(C_)-1,4):
            sd=1 if (j//4)%2 else -1; b=C_[j]; leafblade(C,b,(b[0]+sd*46,b[1]-34),9,P,seed=j,amb=.46)
        solid(C,[lin(p,[4.5,3.6,1.4],8,m=0,k=[2])],P,[T_('#4f9a5a','#cdeb9a','#12483f')],shadow=0)
    # sandy floor
    fl=lambda x:842-16*np.sin(x/210+.6)-9*np.sin(x/83)
    rip=np.sin((Y+7*np.sin(X/90)+6*n)/5.2); ridge(C,X,Y,fl,mix(mix(flat(C,'#e9d6a4'),hx('#b9b48f'),ss(840,900,Y)[...,None]),hx('#a99a72'),(ss(.55,1,rip)*.35)[...,None]),0,'#5d6a58')
    r=np.random.RandomState(9)
    def coral(x,y,l,w,n,c,hi,lo,seed,sp=.55):
        T=[]; tree((x,y),-math.pi/2,l,w,n,np.random.RandomState(seed),T,sp); solid(C,T,pal(c,lo,hi),[T_(c,hi,lo)],shadow=.3,amb=.36)
    def brain(x,y,rx,c,hi,lo):
        def d(rgb,I): q=np.sin(I['X']/4.2+C.nz[28]*3.2)+np.sin(I['Y']/4.6+C.nz[9]*.5+C.nz[28]*2.4); return mix(rgb,hx(lo),(ss(.42,.12,np.abs(q))*.5)[...,None])
        solid(C,[lin([(x-rx*.35,y),(x,y-rx*.12),(x+rx*.35,y)],[rx*.62,rx*.72,rx*.6],12,m=0,k=[8])],pal(c,lo,hi),[T_(c,hi,lo)],decal=d,shadow=0,amb=.36)
    def tubes(x,y,c,hi,lo,q):
        for dx,h,w in q:
            solid(C,[lin([(x+dx*.5,y),(x+dx*.8,y-h*.5),(x+dx,y-h)],[w*.8,w*.95,w],12,m=0,k=[6])],pal(c,lo,hi),[T_(c,hi,lo)],shadow=.3,amb=.36)
            e=np.hypot((X-x-dx)/(w*.86),(Y-y+h+w*.42)/(w*.42)); C.over(flat(C,hi),ss(1.1,1.,e)); C.over(flat(C,lo),ss(.82,.7,e))
    def fan(x,y,l,c,hi,lo,seed):
        P=pal(c,lo,hi); e=[(x+l*k*math.cos(a),y+l*k*math.sin(a)) for a,k in zip(np.linspace(-2.75,-.4,11),(.72,.9,.86,1,.94,1.05,.93,1,.86,.9,.7))]; V=[quad((x,y),q,6) for q in e]
        poly=np.array([(x-3,y)]+list(crom(e,8))+[(x+3,y)]); membrane(C,poly,V,P,(x,y),veins=True,billow=4,fold=.5,amb=.46,paint=lambda b,d:mix(b,hx(lo),(ss(.8,.98,np.abs(np.sin(d['rad']*34)))*.25)[...,None])); solid(C,[lin(v[::8],[3.4,2,.8],6,m=0,k=[2]) for v in V],P,[T_(c,hi,lo)],shadow=0)
    fan(250,862,150,'#c86fc0','#f7d0ee','#5d2467',1); coral(400,868,74,12,3,'#ff7f6a','#ffe0c4','#8a2a35',4)
    brain(530,872,70,'#f2b84b','#fff0b8','#8a5320'); tubes(645,872,'#f58fb0','#ffe0ea','#8a2f58',((-34,84,15),(22,120,18),(56,62,13)))
    coral(800,874,66,11,3,'#ffab4a','#fff0c0','#8f4a1c',8); fan(930,872,120,'#ef5f7d','#ffd0d0','#7d1f3f',5); brain(1040,880,58,'#6fc9a4','#e6ffd8','#1f6656')
    coral(1160,872,80,13,3,'#e86aa6','#ffd8ea','#7a1f55',12); tubes(1290,872,'#ffb35a','#fff0c8','#8f4a1c',((-30,96,16),(20,70,14),(50,120,17))); fan(1430,866,150,'#8f7fe0','#e4dcff','#35297a',3); coral(120,874,70,12,3,'#ffd05a','#fff6cc','#8a5a1c',15); brain(30,880,70,'#e58a6a','#ffe2cc','#7d3426')
    for x,y,c in((345,884,'#ff8a5a'),(1100,888,'#ffc04a'),(720,890,'#f0608a')): # sea stars
        a=[(x+(15 if i%2==0 else 6)*math.sin(i*math.pi/5),y-(9 if i%2==0 else 4)*math.cos(i*math.pi/5)) for i in range(11)]; C.over(flat(C,c),C.poly(a)); ln=np.zeros((C.H,C.W),np.float32); C.line(ln,a,1.2,.7); C.over(flat(C,'#6a2418'),ln)
    fish(C,330,628,1.05,1,'#ffb13c','#ff8a2a','#8a3a10','#fff4dc'); fish(C,452,706,.72,1,'#ffb13c','#ff8a2a','#8a3a10','#fff4dc'); fish(C,860,694,.72,-1,'#ff7fa6','#ffd15a','#7a1f4a','#fff2d8')
    bubbles(C,X,Y,[(406,590,6),(418,566,4),(410,545,7),(560,640,5),(568,612,8),(560,590,4),(812,650,4),(806,632,6),(1340,640,6),(1352,612,9),(1345,584,5),(1330,300,6),(180,560,5),(188,536,7),(760,560,5),(768,530,7)])
    return C
def sand():
    C,X,Y=start([(0,'#ffcf7d'),(200,'#ffe2a6'),(420,'#fff3d2'),(900,'#fff3d2')])
    d=np.hypot(X-1290,Y-150); C.over(flat(C,'#fff8dc'),np.exp(-(d/230)**2)*.6); C.over(flat(C,'#fffdf0'),ss(66,63,d))
    n=C.nz[80]; n2=C.nz[28]
    def dune(peaks,base,lt,dk,far,ink,w=5.):
        xs=np.array([p[0] for p in peaks]); ys=np.array([p[1] for p in peaks]); x=np.arange(-200,1801,2.); y=np.interp(x,xs,ys)
        k=np.hanning(41); k/=k.sum(); y2=np.convolve(np.pad(y,20,mode='edge'),k,'valid'); yy=np.interp(X[0],x,y2)[None]
        q=np.zeros_like(X)   # shaded slip face right of each peak, wandering ridge line
        for (px,py),(vx,vy) in zip(peaks[1::2],peaks[2::2]):
            dy=np.clip(Y-py,0,None); edge=px+26*np.sin(dy/34)*np.clip(dy/90,0,1)+dy*.32; right=np.interp(np.clip(X,px,vx),[px,vx],[0,1]); q=np.maximum(q,ss(-1.2,1.2,X-edge)*(X<vx+30)*ss(1.15,.5,right)*(Y>=yy)*ss(330,60,dy))
        rip=ss(.62,1,np.sin((Y*1.0+.30*X+16*np.sin(X/120)+7*n)/w))*far
        a=ss(0,240,Y-yy)[...,None]; col=mix(mix(hx(lt),hx(base),a),hx(dk),(q*.72)[...,None]); col=mix(col,hx(dk),(rip*.30*(1-q))[...,None]); col=mix(col,hx(dk),(ss(.3,2,n2)*.05)[...,None])
        m=ss(-.7,.7,Y-yy); C.over(col.astype(np.float32),m); C.over(flat(C,ink),np.clip(1.2-np.abs(Y-yy)*.8,0,1)*.5)
    dune([(-200,560),(60,470),(330,556),(560,452),(860,560),(1060,470),(1330,560),(1520,462),(1800,560)],'#f3cd88','#fbe3ae','#d9a45e',0,'#a8743a')
    dune([(-200,580),(260,494),(640,612),(900,520),(1240,606),(1440,500),(1800,600)],'#eab868','#f8d692','#c4873f',.6,'#8f5a28',6.5)
    dune([(-200,560),(-40,548),(420,650),(700,606),(1120,640),(1500,590),(1800,640)],'#e2a552','#f2c67c','#bd7a34',.9,'#7d4a1e',7.5)
    x=np.linspace(0,1,2)
    r=np.random.RandomState(4)
    for x,y,s in((70,846,1.2),(300,872,.8),(1500,850,1.),(760,880,.7)): # small stones
        solid(C,[lin([(x-10*s,y),(x+2*s,y-3*s),(x+14*s,y)],[7*s,11*s,6*s],8,m=0,k=[4])],pal('#b57f4a','#5e3212','#fff0c8'),[T_('#b57f4a','#fff0c8','#6b3a18')],shadow=.3)
    P=pal('#a8a04e','#4d4a1c','#f2ecae','#bdb35a','#8f8a3c')
    for x,y in((150,806),(1390,800),(470,874)):
        for a in(-2.3,-1.95,-1.6,-1.25,-.9): l=r.uniform(38,62); leafblade(C,(x,y),(x+l*math.cos(a),y+l*math.sin(a)),4.5,P,seed=3,amb=.5)
    return C
def jungle():
    C,X,Y=start([(0,'#d9f2b4'),(260,'#eefad0'),(520,'#c4e8b0'),(900,'#6fb488')])
    n=C.nz[80]; n2=C.nz[28]; r=np.random.RandomState(8)
    C.over(flat(C,'#fffde0'),np.exp(-((X-560)/420)**2-((Y-260)/300)**2)*.6)
    def leaves(cx,cy,n_,R,rr,c,seed,a=1.):   # soft leaf masses
        q=np.random.RandomState(seed); m=np.zeros((C.H,C.W),np.float32)
        for _ in range(n_):
            x,y=cx+q.normal(0,R[0]),cy+q.normal(0,R[1]); s=rr*q.uniform(.6,1.3); cv2.ellipse(m,(int((x)*S0),int(y*S0)),(int(s*S0),int(s*.42*S0)),q.uniform(0,180),0,360,1.,-1,cv2.LINE_AA)
        C.over(flat(C,c),m*a)
    def trunk(x,w,c,dk,lean=0,seed=1):
        cx=x+lean*(Y-450)/900+9*np.sin(Y/170+seed); W_=w*(1+.10*np.sin(Y/110+seed*2)+.9*ss(760,900,Y)**2+.35*ss(120,-30,Y)); u=(X-cx)/W_; m=ss(1+1/w,1-1/w,np.abs(u))
        st=ss(.5,1,np.abs(np.sin(u*6+n*1.1+n2*.35))); col=mix(mix(hx(c),hx(dk),(ss(-.3,1,u)*.6)[...,None]),hx(dk),(st*.28)[...,None]); C.over(col.astype(np.float32),m); return cx
    for x,w in((70,20),(230,15),(395,22),(520,13),(690,20),(860,15),(985,24),(1130,16),(1290,20),(1430,14),(1560,22)): trunk(x,w,'#b5dba0','#a2cf98',20,x)
    for i in range(9): leaves(i*200,8,46,(90,34),34,('#c0e39a','#b0da94')[i%2],i)
    for i in range(10): leaves(i*180,660,40,(90,30),40,'#a2d39a',i+20)
    for x,w in((-10,46),(330,30),(1010,34),(1370,40)): trunk(x,w,'#93bf82','#6fa577',-26,x)
    for i in range(12): leaves(i*150,752,46,(90,34),44,('#79bb82','#6cb07c')[i%2],i+40)
    P=pal('#5aa85a','#174a34','#d8f0a0','#6fbf62','#4a9a58'); D=pal('#3f8f4c','#123d2a','#c4e88c','#4fa656','#2f7d48')
    T=[trunk(1530,74,'#8a6a48','#5d4430',-20,3)]
    # vines
    V=[]
    for x,h,s in((1400,420,5),(1462,250,2)):
        p=[(x+math.sin(i*.8+s)*10,-10+h*i/7) for i in range(8)]; V.append((p,s)); solid(C,[lin(p,[4,3.6,2],8,m=0,k=[2])],P,[T_('#6a9a4a','#d8f0a0','#174a34')],shadow=0)
        for j,(a,b) in enumerate(p[1:]): sd=1 if j%2 else -1; leafblade(C,(a,b),(a+sd*32,b+20),9,P,seed=j,amb=.5)
    p=[(1462,240),(1490,330),(1540,350),(1590,250)]; solid(C,[lin(p,[3.4,3.4,3.4],14,m=0,k=[2])],P,[T_('#6a9a4a','#d8f0a0','#174a34')],shadow=0)
    def fern(x,y,a,l,P,seed):
        e=(x+l*math.cos(a),y+l*math.sin(a)); m=((x+e[0])/2,(y+e[1])/2-l*.28); s=q3(A(x,y),A(*m),A(*e),40)
        for j in range(5,39,2):
            t=s[j]-s[j-1]; g=math.atan2(t[1],t[0]); k=l*.30*(1-(j/40)**2*.85)*min(1,j/12)
            for sd in(-1,1): leafblade(C,s[j],(s[j][0]+k*math.cos(g+sd*1.05),s[j][1]+k*math.sin(g+sd*1.05)),k*.13+1.5,P,seed=j,amb=.5)
        solid(C,[lin(s[::6],[3.4,2.4,.6],6,m=0,k=[2])],P,[T_('#5aa85a','#d8f0a0','#174a34')],shadow=0)
    def big(x,y,a,l,w,P,seed): leafblade(C,(x,y),(x+l*math.cos(a),y+l*math.sin(a)),w,P,seed=seed,amb=.48)
    for i in range(13): leaves(i*140,880,40,(80,26),46,'#3f8f5a',i+70)
    for x,a,l in((40,-1.0,230),(300,-2.0,190),(560,-1.1,180),(1250,-2.1,220),(1010,-1.0,190),(1480,-2.2,230)): fern(x,905,a,l,P,int(x))
    for x,a,l,w in((-20,-.75,260,50),(10,-1.35,240,44),(170,-1.9,170,38),(420,-1.2,190,42),(470,-2.0,170,36),(690,-1.35,190,42),(740,-2.05,170,36),(880,-1.5,170,38),(1130,-1.1,190,42),(1180,-1.9,180,38),(1380,-1.3,200,44),(1600,-2.2,270,50),(1620,-1.75,270,48)): big(x,915,a,l,w,D,int(x)%7+1)
    for x,y,s,c,c2 in((620,846,1.,'#ff7f9f','#ffd04a'),(1290,838,1.1,'#ffb03a','#fff0a8'),(225,850,1.1,'#ff7f9f','#ffd04a'),(940,868,.8,'#ffb03a','#fff0a8')):
        F=dict(deep=hx('#7a1f3a'),light=hx('#fff0d8'),memb=hx(c),memb2=hx(c2),body=hx(c))
        for a in np.linspace(0,2*math.pi,7)[:-1]: leafblade(C,(x,y),(x+34*s*math.cos(a),y+27*s*math.sin(a)),10*s,F,seed=2,amb=.54)
        d=np.hypot(X-x,Y-y); C.over(flat(C,c2),ss(7*s,6*s,d)); C.over(flat(C,'#7a3a1a'),np.clip(1.2-np.abs(d-6.5*s),0,1)*.7)
    return C
if __name__=='__main__':
    for k in sys.argv[1:]: t=time.time(); C=dict(sea=sea,sand=sand,jungle=jungle)[k](); C.a[:]=1; save(C,f'/home/user/tu/art/scene-{k}.webp',2000,q=82); save(C,f'r/scene-{k}.png',1200); print(k,time.time()-t)
