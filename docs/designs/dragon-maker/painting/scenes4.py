import sys; sys.path.insert(0,'/home/user/py2')
from scenes3 import *
SX=1090; GEMS=True   # where the light falls on the sea; whether to draw the crystals
def ell(C,X,Y,x,y,a,b): return np.hypot((X-x)/a,(Y-y)/b)
def edge(C,d,ink,w=1.3,a=.6): C.over(flat(C,ink),np.clip(w-np.abs(d)*.9,0,1)*a)
def crystals(C,x,y,s,c,hi,lo,glow,spec,ink):
    X,Y=C.grid(); C.over(flat(C,glow),np.exp(-(np.hypot(X-x,(Y-y+34*s)*1.1)/(105*s))**2)*.42)
    for dx,h,b,l in spec:
        p=lambda a,q:(x+(dx+a+l*(-q)/h)*s,y+q*s); C.over(flat(C,c),C.poly([p(-b,8),p(-b*.8,-h*.72),p(0,-h),p(b*.8,-h*.66),p(b,8)])); C.over(flat(C,hi),C.poly([p(-b,8),p(-b*.8,-h*.72),p(0,-h),p(-b*.15,-h*.6),p(-b*.25,8)])*.9); C.over(flat(C,lo),C.poly([p(b*.35,8),p(b*.3,-h*.58),p(0,-h),p(b*.8,-h*.66),p(b,8)])*.85)
        ln=np.zeros((C.H,C.W),np.float32); C.line(ln,[p(-b,8),p(-b*.8,-h*.72),p(0,-h),p(b*.8,-h*.66),p(b,8)],1.4,.8); C.over(flat(C,ink),ln)
def rocks_(C,x,y,w):
    for dx,q in((-.62,.55),(.60,.62),(0,.80)): solid(C,[lin([(x+(dx-.34)*w,y+w*.10),(x+dx*w,y-w*.02*q),(x+(dx+.34)*w,y+w*.10)],[w*.24*q,w*.36*q,w*.22*q],8,m=0,k=[4])],pal('#8a739f','#2c2150','#ecd3e4'),[T_('#8a739f','#ecd3e4','#43346c')],shadow=.3)
def gems(C,rocks):
    CY=('#6fe0d8','#d6fff4','#2f9fb4','#8ff5e6'); PK=('#f59ad0','#ffe2f4','#b8509c','#ffb0e0'); INK='#2c2150'
    for x,y,s,c in((300,800,1.15,CY),(1270,812,1.05,PK),(560,690,.5,PK),(1180,690,.45,CY),(70,872,1.3,PK),(1545,880,1.4,CY)): crystals(C,x,y,s,*c,((-30,58,11,-10),(28,70,12,12),(0,104,15,0),(48,36,9,16)),INK); rocks(x+8*s,y+6*s,62*s)
def cave():
    C,X,Y=start([(0,'#ffe9bd'),(330,'#fff6de'),(620,'#ffdfae'),(900,'#ffdfae')]); n=C.nz[80]; n2=C.nz[28]; r=np.random.RandomState(4)
    # hills far outside the way out
    ridge(C,X,Y,lambda x:470-34*np.sin(x/120+1)-10*np.sin(x/41),flat(C,'#cfe0ae'),0,'#93ad7c'); ridge(C,X,Y,lambda x:520-18*np.sin(x/90+3),flat(C,'#aecb8c'),0,'#7d9c66')
    def spike(x,w,h,y0,up):   # stalactite or stalagmite: distance-like field, positive inside
        q=np.clip((Y-y0)*(1 if up<0 else -1)/h,0,1.02); wd=w*(1-q)**1.25+.6; bend=7*np.sin(q*3+x); rib=1+.10*np.sin(q*16+x); return np.where((q<1.0),wd*rib-np.abs(X-x-bend),-9.)
    def layer(cx,cy,a,b,c,dk,hi,ink,tac,mites,sd,glow=.5):
        th=np.arctan2(Y-cy,X-cx); e=ell(C,X,Y,cx,cy,a,b)+.050*np.sin(5*th+sd)+.035*np.sin(11*th+sd*2)+.018*np.sin(23*th+sd)+.018*n; d=(e-1)*min(a,b)
        for x,w,h,y0 in tac: d=np.maximum(d,spike(x,w,h,y0,-1))
        for x,w,h,y0 in mites: d=np.maximum(d,spike(x,w,h,y0,1))
        st=ss(.35,1,np.sin(th*17+3*n+1.2*n2+sd)); st2=ss(.55,1,np.sin(Y/13.+4*n+1.4*np.sin(X/70+sd)))
        col=mix(flat(C,c),hx(dk),ss(0,190,d)[...,None]*.85); col=mix(col,hx(dk),(st*.30+st2*.16)[...,None]); col=mix(col,hx(hi),(ss(26,0,d)*glow)[...,None])
        C.over(col.astype(np.float32),ss(-.8,.8,d)); edge(C,d,ink)
    layer(800,420,470,300,'#c9a9b8','#a486ad','#ffe6c4','#7c5f8c',[(560,24,120,150),(690,18,90,115),(930,26,130,120),(1050,16,80,165)],[],1)
    layer(800,440,590,372,'#9f82ae','#785f98','#f3c9bf','#553f78',[(420,30,170,120),(520,18,100,95),(1000,20,120,70),(1130,34,190,110),(1230,18,110,170)],[(330,34,120,700),(1290,40,140,705)],2.3)
    ground(C,X,Y,lambda x:640+14*np.sin(x/210+1)+6*np.sin(x/63),'#c0a0b4','#6a5490','#4a3870',8,.22,230)
    C.over(flat(C,'#ffe9c8'),np.exp(-((X-800)/420)**2-((Y-690)/70)**2)*.5)   # light on the floor
    # a still pool that shows the light
    for x,y,a,b in((1090,742,200,24),(420,716,120,13)):
        e=ell(C,X,Y,x,y,a,b)+.07*np.sin(np.arctan2(Y-y,X-x)*5+x)+.03*n2; C.over(flat(C,'#5a4680'),ss(1.13,1.04,e)*.8); C.over(mix(flat(C,'#7fd0d8'),hx('#3f7fae'),ss(y-b,y+b,Y)[...,None]).astype(np.float32),ss(1.0,.96,e)); C.over(flat(C,'#f4fff4'),ss(.75,1,np.sin(Y/2.6+X/70+n))*ss(.95,.7,e)*.55)
    layer(800,430,770,470,'#6f5a96','#46386f','#c9a3c6','#2c2150',[(210,44,250,20),(330,26,150,0),(470,18,96,-10),(640,14,70,-14),(860,16,84,-14),(1010,20,100,-10),(1180,30,170,0),(1330,46,260,10),(1440,26,190,60)],[],4.1,.55)
    T=lambda c,hi,lo:[T_(c,hi,lo)]
    rocks=lambda x,y,w: rocks_(C,x,y,w)
    for x,y,h,w in((150,812,230,62),(236,830,130,40),(1392,816,200,58),(1492,838,270,70),(1312,832,96,32)):   # near stalagmites
        d=spike(x,w,h,y,1); u=(X-x)/w; bands=ss(.5,1,np.sin(Y/7.+2.4*np.sin(X/26+x)+2*n)); col=mix(flat(C,'#9a82b6'),hx('#43346c'),(ss(-.35,.75,u)*.75+bands*.18)[...,None]); col=mix(col,hx('#e8cde0'),(ss(-.05,-.5,u)*.35)[...,None]); C.over(col.astype(np.float32),ss(-.8,.8,d)*(Y<y)); edge(C,np.where(Y<y,d,9),'#2c2150',1.5,.7); rocks(x,y,w*1.25)
    if GEMS: gems(C,rocks)
    for x,y,s in((470,850,1.1),(505,862,.7),(1010,868,1.),(760,884,.7),(1120,846,.6)): solid(C,[lin([(x-16*s,y),(x+2*s,y-6*s),(x+20*s,y)],[10*s,16*s,9*s],8,m=0,k=[4])],pal('#8a739f','#33265a','#ecd3e4'),T('#8a739f','#ecd3e4','#43346c'),shadow=.3)
    m=np.zeros((C.H,C.W),np.float32)
    for _ in range(60): cv2.circle(m,(int(r.uniform(380,1220)*S0*16),int(r.uniform(180,640)*S0*16)),int(r.uniform(.8,2.2)*S0*16),float(r.uniform(.3,.8)),-1,cv2.LINE_AA,4)
    C.over(flat(C,'#fffbe8'),np.clip(m+G(m,2.5)*.6,0,1)); return C
def berg():
    C,X,Y=start([(0,'#7cc3ec'),(230,'#b5e0f5'),(440,'#e9f7fb'),(900,'#e9f7fb')]); n=C.nz[80]; n2=C.nz[28]; H0=520
    d=np.hypot(X-1090,Y-190); C.over(flat(C,'#fffbe6'),np.exp(-(d/210)**2)*.7); C.over(flat(C,'#fffdf2'),ss(52,49,d))
    for x,y,s in((360,150,1.2),(760,90,.8),(1300,300,.9),(560,300,.7),(120,290,1.),(1520,120,1.)):
        m=np.zeros((C.H,C.W),np.float32)
        for dx,dy,q in((-66,8,26),(-24,-10,38),(26,-6,34),(70,10,22),(0,12,34)): cv2.ellipse(m,(int((x+dx*s)*S0),int((y+dy*s)*S0)),(int(q*1.5*s*S0),int(q*.60*s*S0)),0,0,360,1.,-1,cv2.LINE_AA)
        C.over(flat(C,'#a9d3ea'),np.roll(G(m,2),int(5*S0),0)*.5); C.over(flat(C,'#ffffff'),G(m,1.5)*.88)
    # sea
    t=np.clip((Y-H0)/(900-H0),0,1); col=mix(flat(C,'#7fcbdc'),hx('#1f7fae'),(t**.75)[...,None]); per=3+26*t; u_=np.log1p((Y-H0).clip(0)/14)*17; wv=np.sin(u_+.9*np.sin(X/(46+120*t)+u_*.35)+.6*np.sin(X/(21+60*t)-u_*.6)+.35*n)
    col=mix(col,hx('#d8f6f6'),(ss(.80,1,wv)*ss(-.5,.5,np.sin(X/(70+90*t)+u_*1.7+n))*.65)[...,None]); col=mix(col,hx('#14618f'),(ss(-.72,-1,wv)*.35)[...,None]); col=mix(col,hx('#fff8dc'),(np.exp(-((X-SX)/(50+150*t))**2)*ss(.2,1,np.sin(Y/2.6+X/50+n))*.55*(1-t))[...,None]); C.over(col.astype(np.float32),ss(-.7,.7,Y-H0)); edge(C,Y-H0,'#4a9ac0',1.1,.4)
    def ice_(x,y,s,pts,cuts,far=0,seed=1):
        """pts: outline above the water, left to right; cuts: [top point, foot point] of each shaded face"""
        P=[(x+a*s,y-b*s) for a,b in pts]; lt,sh,ink=('#eaf6fc','#a9d6ec','#7fb8d8') if far else ('#f8fdff','#8fcdea','#3f86b4')
        w=(P[-1][0]-P[0][0]); cx=(P[0][0]+P[-1][0])/2; k=max(b for _,b in pts)*s
        # shape below the water, and its mirror
        C.over(flat(C,'#bfeef0'),G(C.poly([(P[0][0]+6*s,y),(cx-w*.36,y+k*.20),(cx-w*.05,y+k*.33),(cx+w*.32,y+k*.18),(P[-1][0]-4*s,y)]),2.*S0)*(.55 if not far else .4))
        m=C.poly(P); st=ss(.45,1,np.sin((Y+.22*X+10*n)/(6.5*max(s,.5)))); col=mix(flat(C,lt),hx(sh),(st*.16+ss(y-k*.45,y,Y)*.28)[...,None]); C.over(col.astype(np.float32),m)
        for i,(pk,ft,rt) in enumerate(cuts):
            a,b,c=[(x+q[0]*s,y-q[1]*s) for q in(pk,ft,rt)]; md=((a[0]+b[0])/2+9*s,(a[1]+b[1])/2); f=C.poly([a,((a[0]*2+b[0])/3-7*s,(a[1]*2+b[1])/3),md,b,c])*m; C.over(mix(flat(C,sh),hx('#5fb0d8' if not far else '#8fc6e2'),ss(a[1],y,Y)[...,None]).astype(np.float32),f*.92)
        ln=np.zeros((C.H,C.W),np.float32); C.line(ln,P,1.6 if not far else 1.,.8); C.over(flat(C,ink),ln*.8)
        fo=np.exp(-((Y-y-1.5*np.sin(X/9.))/(2.6*max(s,.5)))**2)*ss(P[0][0]-14*s,P[0][0],X)*ss(P[-1][0]+14*s,P[-1][0],X); C.over(flat(C,'#ffffff'),np.clip(fo,0,1)*.9)
    A1=[(-120,0),(-112,40),(-84,66),(-66,128),(-38,150),(-14,212),(12,226),(30,186),(58,170),(74,104),(104,78),(122,30),(130,0)]; K1=[((12,226),(26,0),(130,0)),((-38,150),(-40,0),(-8,0))]
    A2=[(-150,0),(-146,56),(-120,70),(-60,76),(-20,92),(40,90),(96,80),(134,62),(142,0)]; K2=[((96,80),(80,0),(142,0))]
    A3=[(-80,0),(-72,60),(-40,96),(-22,170),(-6,182),(14,120),(40,96),(58,40),(76,0)]; K3=[((-6,182),(6,0),(76,0))]
    for x,y,s,(p,k) in((120,528,.50,(A2,K2)),(330,530,.42,(A3,K3)),(640,528,.55,(A2,K2)),(800,530,.36,(A1,K1)),(1230,530,.55,(A3,K3)),(1480,529,.52,(A1,K1)),(980,527,.26,(A2,K2))): ice_(x,y,s,p,k,1)
    ice_(1240,612,1.12,A1,K1); ice_(310,596,1.02,A3,K3); ice_(500,628,.44,A2,K2); ice_(30,640,1.0,A2,K2); ice_(1560,650,.9,A3,K3); ice_(960,600,.40,A2,K2)
    for x,y,s in((700,650,1.),(1060,676,1.3),(180,694,1.4),(420,680,.9),(1420,700,1.2)):   # little floating pieces
        p=[(x-34*s,y),(x-26*s,y-11*s),(x-4*s,y-15*s),(x+22*s,y-10*s),(x+34*s,y)]; C.over(flat(C,'#bfeef0'),G(C.poly([(x-30*s,y),(x-10*s,y+13*s),(x+24*s,y+8*s),(x+32*s,y)]),2.)*.6); C.over(flat(C,'#f8fdff'),C.poly(p)); C.over(flat(C,'#8fcdea'),C.poly([(x+4*s,y-13*s),(x+22*s,y-10*s),(x+34*s,y),(x+2*s,y)])*.8); ln=np.zeros((C.H,C.W),np.float32); C.line(ln,p+[p[0]],1.4,.8); C.over(flat(C,'#3f86b4'),ln*.8)
    # wide sheet of ice at the front, so a dragon has somewhere to stand
    top=752+9*np.sin(X/150+.5)+5*np.sin(X/47)+3*np.sin(X/19); th=20+5*np.sin(X/33)+4*np.sin(X/90); L=60+10*np.sin(Y/17); R_=1545+10*np.sin(Y/14+2)
    C.over(flat(C,'#ffffff'),np.exp(-((Y-top+6)/7)**2)*.6)
    c2=mix(flat(C,'#fbfeff'),hx('#bfe2f3'),(ss(752,900,Y)*.75)[...,None]); c2=mix(c2,hx('#9fd2ec'),(ss(.5,1,np.sin((Y+.05*X+9*n)/8.5))*.26)[...,None]); C.over(c2.astype(np.float32),ss(-.8,.8,Y-top)); edge(C,Y-top,'#3f86b4',1.4,.6)
    for x0,y0,l,w_ in((250,806,300,6),(900,796,380,7),(560,858,420,10),(1180,862,330,9)):
        t_=np.linspace(0,1,26); q=np.random.RandomState(int(x0)); j=np.cumsum(q.randn(26))*2.2; j-=np.linspace(j[0],j[-1],26); x=x0+l*t_; y=y0+j+t_*12; h=w_*np.sin(math.pi*t_)**.7
        C.over(flat(C,'#ffffff'),C.poly(list(zip(x,y-h-3))+list(zip(x[::-1],(y+h)[::-1])))*.9); C.over(mix(flat(C,'#2f8fc4'),hx('#9ad6ee'),ss(-w_,w_,Y-np.interp(X,x,y))[...,None]).astype(np.float32),C.poly(list(zip(x,y-h))+list(zip(x[::-1],(y+h)[::-1]))))
    return C
def palm(C,x,y,h,lean,s,seed,far=0):
    r=np.random.RandomState(seed); P=pal('#6aa84c','#1f4a2c','#e4f3a4','#7fbf56','#4f9448') if not far else pal('#a3bf78','#6f8f58','#eef5c0','#adc884','#93b06c'); W=pal('#a87443','#4a2a16','#f0cf9a')
    t=(x+lean*h,y-h); p=[(x,y+6),(x+lean*h*.10,y-h*.34),(x+lean*h*.45,y-h*.70),t]
    def fr(a,l,back):
        e=(t[0]+l*math.cos(a),t[1]+l*math.sin(a)+l*.42*abs(math.cos(a))+l*.10); m=(t[0]+l*.55*math.cos(a),t[1]+l*.62*math.sin(a)-l*.20); q=q3(A(*t),A(*m),A(*e),34)
        for j in range(4,33,2):
            v=q[j]-q[j-1]; g_=math.atan2(v[1],v[0]); k=l*.34*(1-(j/34)**2*.72)*min(1,j/9)
            for sd in(-1,1): fb(C,tuple(q[j]),(q[j][0]+k*math.cos(g_+sd*.82),q[j][1]+k*math.sin(g_+sd*.82)+k*.22),max(1.2,k*.10),*((('#4f9448','#2f6e3c') if back else ('#7fbf56','#4f9448')) if not far else ('#adc884','#93b06c')),'#1f4a2c' if not far else '#6f8f58',.5)
        solid(C,[lin(q[::6],[3.2*s,2.2*s,.6],6,m=0,k=[2])],P,[T_('#8fc862' if not far else '#b4cc8c','#e4f3a4','#1f4a2c')],shadow=0)
    F=[(-2.9,1.),(-2.45,.95),(-2.0,.8),(-1.45,.78),(-1.05,.82),(-.65,.95),(-.2,1.)]
    for a,k in F: fr(a+r.uniform(-.1,.1)-.12,h*.44*k*r.uniform(.92,1.05),1)
    solid(C,[lin(p,[13*s,9.5*s,8*s,8.5*s],14,m=0,k=[5])],W,[dict(c=hx('#b98350' if not far else '#c9a878'),tex='ring',ring=11*s,hi=hx('#f0cf9a'),lo=hx('#5a3218' if not far else '#94754a'),spec=.05)],shadow=0,amb=.36)
    for a,k in F[1:6:2]+[(-3.25,.8),(.1,.8)]: fr(a+r.uniform(-.1,.1)+.1,h*.42*k,0)
    if not far:
        for dx,dy in((-9,7),(8,9),(0,13)): solid(C,[lin([(t[0]+dx*s-3*s,t[1]+dy*s),(t[0]+dx*s,t[1]+dy*s+1),(t[0]+dx*s+3*s,t[1]+dy*s)],[6*s,7*s,6*s],6,m=0,k=[2])],pal('#9a5a2c','#3d2010','#f0c890'),[T_('#9a5a2c','#f0c890','#4a2812')],shadow=0)
def oasis():
    C,X,Y=start([(0,'#6fc6e6'),(230,'#b9e6ee'),(430,'#fff1cf'),(900,'#fff1cf')]); n=C.nz[80]; n2=C.nz[28]; r=np.random.RandomState(8)
    d=np.hypot(X-430,Y-150); C.over(flat(C,'#fff8dc'),np.exp(-(d/220)**2)*.75); C.over(flat(C,'#fffdf0'),ss(56,53,d))
    def dune(peaks,lt,dk,ink):
        x=np.arange(-200,1801,2.); y=np.interp(x,[p[0] for p in peaks],[p[1] for p in peaks]); k=np.hanning(41); k/=k.sum(); yy=np.interp(X[0],x,np.convolve(np.pad(y,20,mode='edge'),k,'valid'))[None]; q=np.zeros_like(X)
        for (px,py),(vx,vy) in zip(peaks[1::2],peaks[2::2]): dy=np.clip(Y-py,0,None); q=np.maximum(q,ss(-1.2,1.2,X-px-22*np.sin(dy/30)*np.clip(dy/80,0,1)-dy*.3)*(X<vx+30)*ss(1.15,.5,(X-px)/(vx-px))*ss(260,40,dy))
        C.over(mix(flat(C,lt),hx(dk),(q*.7)[...,None]).astype(np.float32),ss(-.7,.7,Y-yy)); edge(C,Y-yy,ink,1.2,.5)
    dune([(-200,540),(90,440),(360,540),(620,452),(880,545),(1120,436),(1400,540),(1560,466),(1800,540)],'#fbe0a8','#e2ae6a','#b98448')
    dune([(-200,560),(300,492),(700,574),(960,506),(1280,572),(1480,500),(1800,570)],'#f5cd88','#d1964e','#a06a34')
    for x,h,l,sd in((520,120,.10,3),(585,96,-.12,4),(1010,110,.14,5),(1075,132,-.06,6)): palm(C,x,592,h,l,.42,sd,1)
    for i in range(16): massL(C,i*108,592,16,(46,8),18,('#a9bf74','#98b266')[i%2],i+60,1,.45)
    ground(C,X,Y,lambda x:596+6*np.sin(x/200)+3*np.sin(x/61),'#f3cf8c','#d9a05a','#a8743a',7,.25,240)
    # the pool
    wx,wy,a,b=800,662,520,48; th=np.arctan2(Y-wy,X-wx); e=ell(C,X,Y,wx,wy,a,b)+.05*np.sin(3*th+1)+.03*np.sin(7*th)+.012*n2
    C.over(flat(C,'#a9c56a'),ss(1.17,1.08,e)); C.over(flat(C,'#7fa84e'),ss(1.10,1.05,e)); C.over(flat(C,'#b07a42'),ss(1.05,1.02,e))
    w=mix(flat(C,'#9fe6dd'),hx('#1f94b4'),ss(620,712,Y)[...,None]); w=mix(w,hx('#e9fff6'),(ss(.72,1,np.sin((Y+3*n+.02*X)/2.7+1.5*np.sin(X/64+n)))*.5)[...,None]); w=mix(w,hx('#3f9a86'),(ss(646,618,Y)*.55)[...,None]); C.over(w.astype(np.float32),ss(1.015,1.0,e)); edge(C,(e-1.0)*46,'#2c6a72',1.2,.5)
    for x,y,s in((560,672,1.),(610,686,1.25),(1020,664,.9),(1075,680,1.2),(840,640,.7)):
        q=ell(C,X,Y,x,y,30*s,8*s); an=np.arctan2((Y-y)*3.6,X-x); C.over(flat(C,'#7dbb58'),ss(1.05,.98,q)*(1-ss(.30,.24,np.abs(an+.8)))); C.over(flat(C,'#3f7a3a'),np.clip(1.3-np.abs(q-1)*18*s,0,1)*.55)
        if s>.9: bloom(C,X,Y,x+6*s,y-6*s,.36*s,'#ff9ac0','#ffe08a')
    G1=pal('#79b050','#2a5a30','#ecf7b0','#8cc45c','#5f9c4a'); G2=pal('#5f9c4a','#1f4a2c','#d9ee9c','#6fae52','#4a8a44')
    palm(C,250,668,330,.10,.95,1); palm(C,345,650,240,.20,.72,7); palm(C,1385,672,350,-.14,1.,2); palm(C,1290,650,230,-.22,.70,9); palm(C,120,660,260,-.16,.8,12); palm(C,1500,660,280,.16,.82,14)
    for x in list(range(60,480,24))+list(range(1140,1560,24)): tuft(C,x+r.uniform(-8,8),674+r.uniform(-14,26),r.uniform(34,64),(G1,G2)[r.randint(2)],int(x),6,.07,.7)
    # sandy bank at the front
    ground(C,X,Y,lambda x:726+12*np.sin(x/230+.8)+6*np.sin(x/74),'#f7d694','#cf914c','#9a6530',7.5,.42,200)
    for _ in range(26): x=r.choice([r.uniform(0,420),r.uniform(1180,1600)]); y=r.uniform(752,890); tuft(C,x,y,20+(y-740)*.20,G1,int(x),5,.07,.7)
    for x,y,s,c,c2 in((300,800,.62,'#ff7f9f','#ffe08a'),(362,842,.75,'#ffb03a','#fff0a8'),(1262,806,.62,'#ffb03a','#fff0a8'),(1330,850,.8,'#ff7f9f','#ffe08a')): tuft(C,x,y+16*s,44*s,G2,int(x),5); bloom(C,X,Y,x,y,s,c,c2)
    for x,y,s in((560,860,1.1),(600,872,.7),(1080,848,.9),(820,884,.6)): solid(C,[lin([(x-14*s,y),(x+2*s,y-4*s),(x+18*s,y)],[9*s,14*s,8*s],8,m=0,k=[4])],pal('#c08a54','#5e3212','#fff0c8'),[T_('#c08a54','#fff0c8','#7a4520')],shadow=.3)
    return C
if __name__=='__main__':
    for k in sys.argv[1:]: t=time.time(); C=globals()[k](); C.a[:]=1; save(C,f'/home/user/py4/r/scene-{k}.webp',2000,q=82); save(C,f'/home/user/py4/r/{k}.png',1000); print(k,round(time.time()-t),flush=True)
