from scenes2 import *
import copy
class local:
    """work on a small window of the canvas, then put it back"""
    def __init__(s,C,x0,y0,x1,y1):
        s.C=C; a,b=C.px((x0,y0)).astype(int); c,d=C.px((x1,y1)).astype(int)+1; s.a,s.b,s.c,s.d=max(a,0),max(b,0),min(c,C.W),min(d,C.H)
    def __enter__(s):
        C=s.C; c=copy.copy(C); s.c=max(s.c,s.a+2); s.d=max(s.d,s.b+2); q=np.s_[s.b:s.d,s.a:s.c]; s.q=q; c.rgb=C.rgb[q].copy(); c.a=C.a[q].copy(); c.H,c.W=c.a.shape; c.x0=C.x0+s.a/C.S; c.y0=C.y0+s.b/C.S; c.nz={k:v[q] for k,v in C.nz.items()}; s.k=c; return c
    def __exit__(s,*e): s.C.rgb[s.q]=s.k.rgb; s.C.a[s.q]=s.k.a
_lb=leafblade
def leafblade(C,a,b,w,c,**k):
    m=w*1.5+14; lo=np.minimum(a,b)-m; hi=np.maximum(a,b)+m
    if (hi[0]<C.x0)|(hi[1]<C.y0)|(lo[0]>C.x0+C.W/C.S)|(lo[1]>C.y0+C.H/C.S): return
    with local(C,*lo,*hi) as q:
        if q.poly([A(*a),A(*b),A(*b)+A(2,2),A(*a)+A(2,2)]).max()>.5 and min(q.H,q.W)>8:
            try: _lb(q,a,b,w,c,**k)
            except IndexError: pass
def fb(C,a,b,w,c,dk,ink,ia=.55):
    a,b=A(*a),A(*b); d=b-a; n=A(-d[1],d[0])/(np.linalg.norm(d)+1e-6)*w; m=w+4; lo=np.minimum(a,b)-m; hi=np.maximum(a,b)+m
    if (hi[0]<C.x0)|(hi[1]<C.y0)|(lo[0]>C.x0+C.W/C.S)|(lo[1]>C.y0+C.H/C.S): return
    with local(C,*lo,*hi) as q:
        t=np.linspace(0,1,16); p=np.sin(math.pi*t**.8)**.8; up=[a+d*u+n*v for u,v in zip(t,p)]; dn=[a+d*u-n*v for u,v in zip(t,p)]
        q.over(flat(q,c),q.poly(up+dn[::-1])); q.over(flat(q,dk),q.poly(dn+[b,a])*.55); ln=np.zeros((q.H,q.W),np.float32); q.line(ln,up+dn[::-1],.8,1.); q.over(flat(q,ink),ln*ia)
_so=solid
def solid(C,T,*a,**k):
    P=np.vstack([t['P'] for t in T]); r=max(t['R'].max() for t in T)+22
    with local(C,*(P.min(0)-r),*(P.max(0)+r)) as q:
        if min(q.H,q.W)>30: _so(q,T,*a,**k)
def massL(C,cx,cy,n,R,rr,c,seed,a=1.,sq=.42):
    q=np.random.RandomState(seed); m=np.zeros((C.H,C.W),np.float32)
    for _ in range(n):
        x,y=cx+q.normal(0,R[0]),cy+q.normal(0,R[1]); s=rr*q.uniform(.6,1.3); cv2.ellipse(m,(int(x*S0),int(y*S0)),(int(s*S0),max(1,int(s*sq*S0))),q.uniform(-25,25) if sq<.4 else q.uniform(0,180),0,360,1.,-1,cv2.LINE_AA)
    C.over(flat(C,c),m*a); return m
def trunkL(C,X,Y,x,w,c,dk,lean=0,seed=1,top=-50,bot=950,flare=.9):
    n=C.nz[80]; n2=C.nz[28]; cx=x+lean*(Y-450)/900+9*np.sin(Y/170+seed); W_=w*(1+.10*np.sin(Y/110+seed*2)+flare*ss(bot-150,bot,Y)**2); u=(X-cx)/W_; m=ss(1+1/w,1-1/w,np.abs(u))*(Y>top)*ss(bot+2,bot-2,Y+5*np.sin(X/9.))
    st=ss(.5,1,np.abs(np.sin(u*6+n*1.1+n2*.35))); C.over(mix(mix(flat(C,c),hx(dk),(ss(-.3,1,u)*.6)[...,None]),hx(dk),(st*.28)[...,None]).astype(np.float32),m)
def ground(C,X,Y,f,lt,dk,ink,sp=5.,rip=.3,far=240):
    y=np.interp(X[0],np.arange(0,1601,4),f(np.arange(0,1601,4.)))[None]; d=Y-y; col=mix(flat(C,lt),hx(dk),ss(0,far,d)[...,None]); q=ss(.55,1,np.sin((Y+.05*X+7*np.sin(X/130)+7*C.nz[80]+3*C.nz[28])/sp)); col=mix(col,hx(dk),(q*rip*ss(0,60,d))[...,None]); ridge(C,X,Y,f,col.astype(np.float32),0,ink)
def tuft(C,x,y,h,P,seed,n=6,w=.09,spread=.75):
    r=np.random.RandomState(seed); hx_=lambda v:'#%02x%02x%02x'%tuple(int(255*q) for q in np.clip(v,0,1)); c,dk,ink=hx_(P['memb']),hx_(P['memb2']),hx_(P['deep'])
    for a in np.linspace(-spread,spread,n): l=h*r.uniform(.6,1)*(1-.25*abs(a)); fb(C,(x+a*h*.14,y),(x+l*math.sin(a+r.uniform(-.1,.1)),y-l*math.cos(a)),max(1.1,h*w*.62),c,dk,ink,.42)
def mud():
    C,X,Y=start([(0,'#d6a878'),(210,'#e8c596'),(430,'#f5e2bd'),(900,'#f5e2bd')]); n=C.nz[80]; r=np.random.RandomState(3)
    d=np.hypot(X-900,Y-330); C.over(flat(C,'#fff3cf'),np.exp(-(d/300)**2)*.7)
    for x,w in((40,14),(150,10),(300,16),(430,9),(560,12),(700,9),(850,13),(1000,9),(1130,14),(1260,10),(1390,16),(1530,12)): trunkL(C,X,Y,x,w,'#d2b184','#bf9c70',14,x,bot=560)
    for i in range(6,12): massL(C,i*145,196,30,(70,26),30,('#cdb07f','#c4a675')[i%2],i,.95,.3)
    for i in range(14): massL(C,i*122,540,26,(60,14),26,'#b79a68',i+30,1,.36)
    for x,w in((190,22),(520,18),(790,18)): trunkL(C,X,Y,x,w,'#c9a878','#b5925f',-22,x,bot=600,flare=1.6)
    for x,w in((1110,24),(1370,30),(1585,24)): trunkL(C,X,Y,x,w,'#a5834f','#86673c',-22,x,bot=610,flare=1.6)
    for x,y in((1110,150),(1370,130),(1580,150)):
        massL(C,x,y,40,(92,22),34,'#a3a05c',int(x)+3,1,.3); massL(C,x+30,y-34,30,(70,18),30,'#b4b06a',int(x)+4,1,.3)
        ln=np.zeros((C.H,C.W),np.float32)
        for _ in range(30): a=x+r.normal(0,85); l=r.uniform(40,120); C.line(ln,[(a,y),(a+3,y+l*.5),(a-1,y+l)],r.uniform(1.2,3),.8)
        C.over(flat(C,'#8f8f55'),ln*.85)
    # still water with light on it
    f=lambda x:586+3*np.sin(x/90); w=mix(flat(C,'#d9c08c'),hx('#8b7a4c'),ss(586,760,Y)[...,None]); w=mix(w,hx('#fbefc8'),(ss(.72,1,np.sin((Y+3*n+.02*X)/3.2+1.5*np.sin(X/70+n)))*ss(900,250,np.abs(X-900))*.55)[...,None]); ridge(C,X,Y,f,w.astype(np.float32),0,'#6b5530')
    for i,(x,y,s) in enumerate(((430,640,1),(500,662,1.2),(1240,628,.9),(1310,655,1.2),(980,634,.9))): 
        e=np.hypot((X-x)/(30*s),(Y-y)/(8*s)); an=np.arctan2((Y-y)*3.6,X-x); m=ss(1.05,.98,e)*(1-ss(.30,.24,np.abs(an+.8))); C.over(flat(C,'#7d9a4c'),m); C.over(flat(C,'#4d6a30'),np.clip(1.3-np.abs(e-1)*18*s,0,1)*.6)
    # mud bank to stand on
    ground(C,X,Y,lambda x:690+16*np.sin(x/240+.6)+8*np.sin(x/77),'#a8713f','#6e4326','#4a2a18',6.5,.4,200)
    for x,y,a,b in((250,812,130,17),(1180,842,170,20),(700,872,120,12)): # wet puddles
        e=np.hypot((X-x)/a,(Y-y)/b)+.10*np.sin(np.arctan2(Y-y,X-x)*5+x)+.05*C.nz[28]; C.over(flat(C,'#54311c'),ss(1.12,1.02,e)*.8); C.over(mix(flat(C,'#c9a676'),hx('#8a6a44'),ss(y-b,y+b,Y)[...,None]),ss(1.0,.95,e)); C.over(flat(C,'#f7e6c0'),ss(.8,1,np.sin(Y/2.4+X/60+n))*ss(.95,.7,e)*.55)
    P=PALg; 
    for x,y,h in((60,730,170),(120,760,210),(20,790,230),(330,712,110),(1430,724,180),(1500,752,230),(1570,780,250),(1090,712,100)):
        for j in range(4):
            a=x+(j-1.5)*15; hh=h*r.uniform(.75,1.1); t=(a+r.uniform(-14,14),y-hh); leafblade(C,(a+6,y+4),(a+r.uniform(-36,36),y-hh*.72),4.6,P,seed=j,amb=.48)
            solid(C,[lin([(a,y+4),(a,y-hh*.5),t],[2,1.7,1.4],8,m=0,k=[1])],P,[T_('#8a9a4c','#e8eeaa','#3f4a1e')],shadow=0)
            if j%2==0: solid(C,[lin([(t[0],t[1]+20),(t[0],t[1]-12)],[5.4,5.4],m=0,k=[1])],pal('#7a4522','#331a0c','#e0a870'),[T_('#7a4522','#e0a870','#3d2010')],shadow=0)
    return C
PALg=pal('#8a9a4c','#3a441c','#eaf0ac','#96a650','#738440')
def leaf():
    C,X,Y=start([(0,'#d4efae'),(260,'#eefad0'),(520,'#cdebb4'),(900,'#6fb488')]); n=C.nz[80]; n2=C.nz[28]
    C.over(flat(C,'#fffde0'),np.exp(-((X-760)/480)**2-((Y-300)/280)**2)*.7)
    for x,w in((70,20),(230,15),(395,22),(520,13),(690,18),(860,15),(985,22),(1130,16),(1290,20),(1430,14),(1560,22)): trunkL(C,X,Y,x,w,'#bbe0a6','#a8d49c',20,x,bot=600)
    for i in range(9): massL(C,i*200,4,46,(90,30),34,('#c0e39a','#b0da94')[i%2],i)
    for i in range(12): massL(C,i*150,570,36,(76,24),36,'#a2d39a',i+20)
    for x,w in((-10,44),(300,26),(1060,28),(1400,40)): trunkL(C,X,Y,x,w,'#98c386','#74aa7a',-26,x,bot=640)
    for i in range(12): massL(C,i*150,634,34,(80,18),36,('#7fc085','#72b47e')[i%2],i+40)
    trunkL(C,X,Y,1545,72,'#8a6a48','#5d4430',-20,3,bot=730,flare=1.2)
    def gr(f,lt,dk,ink): ground(C,X,Y,f,lt,dk,ink,7,.22,230)
    gr(lambda x:648+12*np.sin(x/230+1)+6*np.sin(x/71),'#8ccb6c','#4f9c50','#2f6e3c')
    r=np.random.RandomState(5); G1=pal('#63b050','#1f5a30','#dff3a0','#78c05a','#4f9f4c'); D=pal('#3f8f4c','#123d2a','#c4e88c','#4fa656','#2f7d48')
    # a dirt path that starts by the house
    for _ in range(70):
        x,y=r.uniform(0,1600),r.uniform(672,890); 
        tuft(C,x,y,14+(y-660)*.16,G1,int(x),4)
    for x,h,s in((1400,400,5),(1462,240,2)):
        p=[(x+math.sin(i*.8+s)*10,-10+h*i/7) for i in range(8)]; solid(C,[lin(p,[4,3.6,2],8,m=0,k=[2])],D,[T_('#6a9a4a','#d8f0a0','#174a34')],shadow=0)
        for j,(a,b) in enumerate(p[1:]): sd=1 if j%2 else -1; leafblade(C,(a,b),(a+sd*32,b+20),9,G1,seed=j,amb=.5)
    for x,y,a,l,w in((-20,910,-.75,250,48),(10,915,-1.35,220,42),(130,915,-1.9,150,34),(250,915,-1.2,130,30),(1400,915,-1.5,150,34),(1490,915,-1.9,180,38),(1610,915,-2.2,260,48),(1620,915,-1.75,250,46)): leafblade(C,(x,y),(x+l*math.cos(a),y+l*math.sin(a)),w,D,seed=int(x)%7+1,amb=.48)
    for x,y,s,c,c2 in((330,850,.9,'#ff7f9f','#ffd04a'),(1290,846,1.,'#ffb03a','#fff0a8'),(440,740,.5,'#ffb03a','#fff0a8'),(1180,726,.5,'#ff7f9f','#ffd04a')): bloom(C,X,Y,x,y,s,c,c2)
    return C
pwf=lambda y:40+150*float(ss(650,900,np.float64(y)))
def bloom(C,X,Y,x,y,s,c,c2,k=6):
    F=dict(deep=hx('#6a2440'),light=hx('#fff4e0'),memb=hx(c),memb2=hx(c2) if s>.45 else hx(c),body=hx(c))
    x0,x1,y0,y1=[int(v) for v in(max((x-60*s)*S0,0),(x+60*s)*S0,max((y-60*s)*S0,0),(y+60*s)*S0)]
    for a in np.linspace(0,2*math.pi,k+1)[:-1]: fb(C,(x+5*s*math.cos(a),y+4*s*math.sin(a)),(x+34*s*math.cos(a),y+26*s*math.sin(a)),max(1.6,(9.5 if k<7 else 6.2)*s),c,'#%02x%02x%02x'%tuple(int(255*v) for v in np.clip(hx(c)*.86,0,1)),'#6a2440',.6)
    with local(C,x-14,y-14,x+14,y+14) as q:
        if min(q.H,q.W)<4: return
        X_,Y_=q.grid(); d=np.hypot(X_-x,(Y_-y)*1.15); q.over(flat(q,c2),ss(8*s+.6,7*s-.4,d)); q.over(flat(q,'#7a3a1a'),np.clip(1.1-np.abs(d-7.5*s),0,1)*.6)
def night():
    C,X,Y=start([(0,'#1d1448'),(240,'#33226e'),(470,'#5a429c'),(640,'#8a6cc4'),(900,'#8a6cc4')]); r=np.random.RandomState(7); st=np.zeros((C.H,C.W),np.float32)
    for _ in range(330): x,y=r.uniform(0,1600),r.uniform(0,1)**1.3*540; cv2.circle(st,(int(x*S0*16),int(y*S0*16)),int(r.choice([.6,.8,1.,1.5])*S0*16),float(r.uniform(.35,1)*(1-y/620)),-1,cv2.LINE_AA,4)
    C.over(flat(C,'#fdf8ff'),np.clip(st+G(st,2.4)*.8,0,1))
    ridge(C,X,Y,lambda x:560-70*np.abs(np.sin(x/260+.4))**1.3-18*np.sin(x/90),mix(flat(C,'#7a5fb8'),hx('#8f76cc'),ss(520,660,Y)[...,None]),0,'#c3b2ee',1)
    ridge(C,X,Y,lambda x:640-46*np.sin(x/300+2.2)-12*np.sin(x/83),mix(flat(C,'#5f479f'),hx('#6e55b0'),ss(600,760,Y)[...,None]),0,'#b7a4ea',1)
    tm=np.zeros((C.H,C.W),np.float32)
    for x,h in((30,150),(82,110),(140,170),(196,96),(1380,120),(1436,170),(1492,130),(1552,190),(1600,140)):
        b=690-14*math.sin(x/300)
        for j in range(6): t=j/6; w=h*.30*(1-t*.86); y=b-h*t; tm=np.maximum(tm,C.poly([(x-w,y),(x-w*.35,y-h*.10),(x,y-h*.32),(x+w*.35,y-h*.10),(x+w,y)]))
        tm=np.maximum(tm,C.poly([(x-3,b+10),(x-3,b-6),(x+3,b-6),(x+3,b+10)]))
    C.over(flat(C,'#33236d'),tm)
    ground(C,X,Y,lambda x:688-14*np.sin(x/300)-5*np.sin(x/64),'#6f58b4','#35256f','#cdbdf5',8,.16,210)
    P=pal('#5a459c','#1c1342','#cfc2f7','#7a63c0','#4c398c')
    for _ in range(46): x,y=r.uniform(0,1600),r.uniform(712,892); tuft(C,x,y,14+(y-700)*.15,P,int(x),4)
    return C
def silk():
    C,X,Y=start([(0,'#ffb3d6'),(220,'#ffd2e2'),(430,'#fff1e0'),(900,'#fff1e0')]); r=np.random.RandomState(4)
    d=np.hypot(X-760,Y-430); C.over(flat(C,'#fffbe8'),np.exp(-(d/330)**2)*.7)
    for x,y,s in((250,360,.8),(1120,130,1.1),(700,250,.7),(1480,300,.9)):
        m=np.zeros((C.H,C.W),np.float32)
        for dx,dy,q in((-60,6,26),(-22,-10,38),(26,-6,34),(66,8,22),(0,10,30)): cv2.ellipse(m,(int((x+dx*s)*S0),int((y+dy*s)*S0)),(int(q*1.5*s*S0),int(q*.62*s*S0)),0,0,360,1.,-1,cv2.LINE_AA)
        C.over(flat(C,'#ffffff'),G(m,1.5)*.72)
    ridge(C,X,Y,lambda x:520-44*np.sin(x/280+1)-14*np.sin(x/97),mix(flat(C,'#cfdfb4'),hx('#dcebbf'),ss(470,620,Y)[...,None]),0,'#8fae80')
    for x,y,s in((90,500,1.),(180,506,.7),(1290,486,.8),(1370,500,1.1),(1480,512,.8)): massL(C,x,y,18,(26*s,13*s),20*s,'#a9cc92',int(x),1,.7)
    ridge(C,X,Y,lambda x:576-30*np.sin(x/330+3)-9*np.sin(x/110),mix(flat(C,'#b5d98c'),hx('#c4e59a'),ss(560,700,Y)[...,None]),0,'#7faa62')
    ground(C,X,Y,lambda x:628+14*np.sin(x/310+.5)+5*np.sin(x/80),'#b4dd80','#74b558','#5e9a48',7,.18,260)
    P=pal('#7fbf58','#2f6a34','#ecf7b0','#93cf66','#66ac4e'); L=[]
    # far flowers are dots; near ones have petals
    cs=[('#ff7fb0','#ffe08a'),('#ffffff','#ffc93a'),('#a57ae6','#ffe9a0'),('#ffcf4a','#e07a2a'),('#6fa8f2','#fff0a8'),('#ff9a6a','#fff0a8')]
    dt=[np.zeros((C.H,C.W),np.float32) for _ in cs]
    for i in range(420): t=r.uniform(0,1)**1.5; x,y=r.uniform(0,1600),584+t*130; j=r.randint(len(cs)); cv2.ellipse(dt[j],(int(x*S0*16),int(y*S0*16)),(int((1.2+t*3)*S0*16),int((.9+t*2.2)*S0*16)),0,0,360,1.,-1,cv2.LINE_AA,4)
    for m,(c,_) in zip(dt,cs): C.over(flat(C,c),m)
    for i in range(92):
        t=r.uniform(0,1)**.9; L.append((694+t*200,r.uniform(0,1600),r.randint(len(cs))))
    for y,x,j in sorted(L):
        s=.26+(y-694)/200*.55; tuft(C,x+4,y+20*s,46*s,P,int(x),4); solid(C,[lin([(x,y+34*s),(x+2*s,y+10*s),(x,y)],[2.4*s,2*s,1.6*s],6,m=0,k=[1])],P,[T_('#6fb04c','#ecf7b0','#2f6a34')],shadow=0); bloom(C,X,Y,x,y,s,*cs[j],k=8 if j==1 else 6)
    return C
def hive():
    C,X,Y=start([(0,'#ffbf4a'),(220,'#ffd880'),(440,'#fff0c4'),(900,'#fff0c4')]); r=np.random.RandomState(6)
    d=np.hypot(X-640,Y-420); C.over(flat(C,'#fff7d8'),np.exp(-(d/280)**2)*.7); C.over(flat(C,'#fffbe6'),ss(75,72,d))
    ridge(C,X,Y,lambda x:548-26*np.abs(np.sin(x/330+.4))-6*np.sin(x/90),flat(C,'#efc988'),0,'#c79550'); ridge(C,X,Y,lambda x:574-9*np.sin(x/260),flat(C,'#eabf72'),0,'#c08a42')
    def acacia(x,y,h,c,dk,lf,lf2,seed):
        q=np.random.RandomState(seed); w=PALw; T=[lin([(x,y),(x+h*.02,y-h*.35),(x-h*.04,y-h*.52)],[h*.045,h*.032,h*.026],10,m=0,k=[3])]
        for dx,dy in((-.42,-.80),(-.20,-.86),(.06,-.88),(.30,-.84),(.46,-.76)): T.append(lin([(x-h*.02,y-h*(.44+.05*q.rand())),(x+dx*h*.45,y-h*.68),(x+dx*h,y+dy*h)],[h*.024,h*.016,h*.006],10,m=0,k=[4]))
        massL(C,x,y-h*.84,int(60),(h*.25,h*.030),h*.10,lf2,seed+1,1,.26); solid(C,T,w,[T_(c,'#e9c08a',dk)],shadow=0); massL(C,x-h*.02,y-h*.90,60,(h*.26,h*.026),h*.095,lf,seed,1,.24); massL(C,x-h*.06,y-h*.93,26,(h*.18,h*.014),h*.06,'#c9bd62' if lf!='#d2bd74' else '#dccb86',seed+3,.9,.24)
    PALw=pal('#8a5a34','#3d2212','#e9c08a')
    for x,y,h in((330,582,90),(480,586,64),(920,580,84),(1080,584,60),(1560,582,96)): acacia(x,y,h,'#b98a55','#9a6c3e','#d2bd74','#c4ac62',int(x))
    ground(C,X,Y,lambda x:600+8*np.sin(x/280+1)+3*np.sin(x/66),'#f0c265','#c98a3a','#a86c2a',6,.30,280)
    acacia(90,650,160,'#8a5a34','#4a2a16','#aca04a','#8f8a3c',3); acacia(1400,690,330,'#8a5a34','#4a2a16','#aca04a','#8f8a3c',9)
    for x,y,s in((560,740,.8),(610,752,.5),(1180,770,1.1),(300,846,1.2)): solid(C,[lin([(x-20*s,y),(x+2*s,y-9*s),(x+26*s,y)],[13*s,20*s,11*s],10,m=0,k=[4])],pal('#b9874f','#5a3212','#fff0c8'),[T_('#b9874f','#fff0c8','#6b3a18')],shadow=.3)
    P=pal('#e0ac4a','#7a4a16','#fff0b4','#ecc060','#c98f38'); L=sorted((r.uniform(612,900),r.uniform(0,1600)) for _ in range(330))
    for y,x in L: tuft(C,x,y,12+(y-612)*.19,P,int(x),4 if y<800 else 6,.045,.6)
    return C
def ice():
    C,X,Y=start([(0,'#a4d3f2'),(260,'#cfe8f8'),(480,'#edf7fd'),(900,'#edf7fd')]); r=np.random.RandomState(5); n=C.nz[80]; n2=C.nz[28]
    def peaks(pts,lt,sh,ink,dn):
        xs=np.array([p[0] for p in pts],float); ys=np.array([p[1] for p in pts],float); y=np.interp(X[0],xs,ys)[None]+0*X; y=y+(2.6*np.sin(X/13.+n)+3*np.sin(X/29.)); m=ss(-.8,.8,Y-y); q=np.zeros_like(X)
        for (px,py),(vx,vy) in zip(pts[1::2],pts[2::2]): dy=np.clip(Y-py,0,None); e=px+dy*.12+13*np.sin(dy/19)*np.clip(dy/50,0,1); q=np.maximum(q,ss(-1.5,1.5,X-e)*(X<vx)*1.)
        col=mix(flat(C,lt),hx(sh),(q*ss(dn,dn-190,Y)*.85)[...,None]); C.over(col.astype(np.float32),m); C.over(flat(C,ink),np.clip(1.1-np.abs(Y-y)*.8,0,1)*.5)
    peaks([(-60,470),(120,330),(280,470),(430,380),(600,490),(800,350),(980,480),(1130,392),(1290,480),(1450,310),(1680,480)],'#e6f3fb','#a5cdea','#7fb0d6',560)
    peaks([(-60,540),(40,470),(220,556),(620,498),(760,560),(1060,480),(1240,556),(1540,452),(1700,540)],'#f3fafe','#b7d9f0','#86b6da',620)
    # glacier: wall of blue ice, then a wide cracked sheet
    top=lambda x:566+12*np.sin(x/170)+5*np.abs(np.sin(x/23.)); yt=top(X); yb=668+16*np.sin(X/210+2)+5*np.sin(X/47); w=np.clip((Y-yt)/(yb-yt),0,1)
    fl=np.sin(X/17+2.2*np.sin(X/61)+n*.8); col=mix(flat(C,'#cfeafa'),hx('#6fb4e0'),(ss(-.2,1,fl)*.6+w*.25)[...,None]); col=mix(col,hx('#3f8cc6'),(ss(.90,.99,np.sin(X/31+1.6*np.sin(X/83)))*.55)[...,None]); col=mix(col,hx('#ffffff'),(ss(.62,.95,np.sin(X/17+2.2*np.sin(X/61)+n*.8+2.2))*.6)[...,None]); col=mix(col,hx('#8cc6ea'),(ss(.6,1,np.sin(Y/9+n*2+X/90))*.22)[...,None])
    m=ss(-.8,.8,Y-yt); C.over(col.astype(np.float32),m); C.over(flat(C,'#4a8fc4'),np.clip(1.2-np.abs(Y-yt)*.8,0,1)*.6)
    c2=mix(flat(C,'#f7fcff'),hx('#c3e0f3'),(ss(660,900,Y)*.7)[...,None]); c2=mix(c2,hx('#a9d1ec'),(ss(.45,1,np.sin((Y+.04*X+9*n)/9.))*.28)[...,None]); C.over(c2.astype(np.float32),ss(-.8,.8,Y-yb)); C.over(flat(C,'#5f9fce'),np.clip(1.4-np.abs(Y-yb)*.6,0,1)*.5)
    for x0,y0,l,w_ in((60,742,360,9),(520,716,260,5),(900,764,420,11),(1240,722,320,6),(330,832,420,14),(1080,856,460,15)):
        t=np.linspace(0,1,26); q=np.random.RandomState(int(x0)); j=np.cumsum(q.randn(26))*2.6; j-=np.linspace(j[0],j[-1],26); x=x0+l*t; y=y0+j+t*18; h=w_*np.sin(math.pi*t)**.7
        C.over(flat(C,'#ffffff'),C.poly(list(zip(x,y-h-3))+list(zip(x[::-1],(y+h)[::-1])))*.9); P_=list(zip(x,y-h))+list(zip(x[::-1],(y+h)[::-1])); m=C.poly(P_); C.over(mix(flat(C,'#2f7fbf'),hx('#8fcbee'),ss(-w_,w_,Y-np.interp(X,x,y))[...,None]).astype(np.float32),m)
    for x,y,s in((110,700,1.),(1500,708,1.3),(1420,716,.7),(700,694,.6)):
        for dx,h,b in((-26,52,15),(4,88,19),(32,44,13)): p=lambda a,c:(x+(dx+a)*s,y+c*s); C.over(flat(C,'#e8f6fe'),C.poly([p(-b,6),p(-b*.5,-h*.7),p(0,-h),p(b*.2,8)])); C.over(flat(C,'#83bfe6'),C.poly([p(b*.2,8),p(0,-h),p(b*.6,-h*.62),p(b,4)])); ln=np.zeros((C.H,C.W),np.float32); C.line(ln,[p(-b,6),p(-b*.5,-h*.7),p(0,-h),p(b*.6,-h*.62),p(b,4),p(b*.2,8),p(-b,6)],1.1,.7); C.line(ln,[p(0,-h),p(b*.2,8)],1.,.5); C.over(flat(C,'#2f6fa8'),ln)
    for lay,(k,a,b) in enumerate(((420,1.2,2.),(230,2.2,3.4),(70,3.8,6.))):
        s=np.zeros((C.H,C.W),np.float32); 
        for _ in range(k): cv2.circle(s,(int(r.uniform(0,1600)*S0*16),int(r.uniform(0,900)*S0*16)),int(r.uniform(a,b)*S0*16),1.,-1,cv2.LINE_AA,4)
        s=G(s,(.5,.7,1.6)[lay]*S0); sh=G(np.roll(s,(2,2),(0,1)),1.2); C.over(flat(C,'#7fb0d6'),sh*.28); C.over(flat(C,'#ffffff'),s*(.9,.95,.85)[lay])
    return C
if __name__=='__main__':
    for k in sys.argv[1:]: t=time.time(); C=globals()[k](); C.a[:]=1; save(C,f'/home/user/tu/art/scene-{k}.webp',2000,q=82); save(C,f'r/scene-{k}.png',1000); print(k,round(time.time()-t),flush=True)
