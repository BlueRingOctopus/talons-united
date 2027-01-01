"""paint every background at four times of day: the sky is swapped, the land is tinted"""
import sys,re,inspect,time as tm,subprocess
import scenes4 as Z, scenes3 as S3, scenes2 as S2, paint, numpy as np, cv2, math
from scenes4 import *
from PIL import Image
S2.leafblade=S3.leafblade; S2.solid=S3.solid   # same strokes, much quicker
OUT='/home/user/py4/out/'; REAL=paint.Can.over; st={'n':0,'skip':0,'sky':0.}
def over(s,rgb,a):
    st['n']+=1
    if st['n']>st['skip']: REAL(s,rgb,a)
def start(stops):
    C=Can((0,0,1600,900),S0); X,Y=C.grid(); C.rgb=np.full((C.H,C.W,3),st['sky'],np.float32); C.a[:]=1; st['n']=0; return C,X,Y
DAYNIGHT={'#7a5fb8':'#a9cfa0','#8f76cc':'#bfe0b0','#c3b2ee':'#7fa984','#5f479f':'#7fbf85','#6e55b0':'#93cd92','#b7a4ea':'#5f9a6c','#33236d':'#2f6b4f','#6f58b4':'#8ccf7c','#35256f':'#4f9c5c','#cdbdf5':'#3f7d4c','#5a459c':'#6fb562','#1c1342':'#1f5a38','#cfc2f7':'#e6f8b8','#7a63c0':'#84c66c','#4c398c':'#569c54'}
src=inspect.getsource(S3.night)
for a,b in DAYNIGHT.items(): src=src.replace(a,b)
exec(src.replace('def night','def nightday'),S3.__dict__)
# picture maker, how many first strokes are old sky, horizon height, kind
P=dict(sand=(S2.sand,2,520,'open'),hive=(S3.hive,2,545,'open'),ice=(S3.ice,0,400,'open'),silk=(S3.silk,1,500,'open'),night=(S3.nightday,1,560,'open'),berg=(Z.berg,2,520,'open'),oasis=(Z.oasis,2,520,'open'),cave=(Z.cave,0,470,'cave'),rain=(S2.jungle,1,560,'wood'),leaf=(S3.leaf,1,560,'wood'),mud=(S3.mud,1,560,'wood'),sea=(S2.sea,0,0,'sea'),sky=(None,0,600,'open'))
def layers(k):
    f,skip,_,_=P[k]
    if k=='sky':
        t=open('/home/user/maker/art/land-sky.svg').read(); t=re.sub(r'<circle cx="1130"[^>]*/>','',t); r=[]
        for c in('#000','#fff'):
            open(f'{OUT}{c[1:]}.svg','w').write(t.replace('fill="url(#g)"',f'fill="{c}"')); subprocess.run(['google-chrome','--headless=new','--no-sandbox','--hide-scrollbars','--force-device-scale-factor=1.25','--window-size=1600,1100',f'--screenshot={OUT}{c[1:]}.png',f'file://{OUT}{c[1:]}.svg'],capture_output=True); r.append(np.asarray(Image.open(f'{OUT}{c[1:]}.png').convert('RGB'),np.float32)[:1125,:2000]/255)
        return r[0],np.clip((r[1]-r[0]).mean(-1),0,1)
    paint.Can.over=over; S2.start=S3.start=Z.start=start; st['skip']=skip; r=[]
    for v in((0.,1.) if k!='sea' else (None,)):
        if v is None: S2.start=ORIG; st['skip']=0; st['n']=0
        else: st['sky']=v
        r.append(f().rgb.copy())
    paint.Can.over=REAL; S2.start=S3.start=Z.start=ORIG
    return (r[0],np.clip((r[1]-r[0]).mean(-1),0,1)) if k!='sea' else (r[0],np.zeros(r[0].shape[:2],np.float32))
ORIG=S2.start
SKY=dict(sunrise=('#8ea9df','#d3b2de','#ffc0b6','#ffe9b4'),day=('#6fc0ea','#a4d8f1','#d3eef8','#f6fbf6'),sunset=('#54408e','#b0528e','#f27a5c','#ffcb66'),night=('#141040','#221c5a','#382f7c','#5d50a0'))
WOOD=dict(sunrise=('#e9a9b0','#f9c9b4','#ffe6bf','#f3c3a4'),day=None,sunset=('#c9583f','#ee8a4c','#ffc772','#e08a50'),night=('#10233f','#1d3f59','#3d7280','#1f4658'))
def sky(k,t,X,Y):
    _,_,h,kind=P[k]; c=(WOOD if kind=='wood' else SKY)[t]; ys=[0,h*.38,h*.70,h*1.0]; q=np.array([hx(v) for v in c]); s=np.stack([np.interp(Y,ys,q[:,i]) for i in range(3)],-1).astype(np.float32)
    def on(col,a): nonlocal s; a=np.clip(a,0,1)[...,None]; s=s*(1-a)+hx(col)*a
    sx={'sunrise':430,'day':1180,'sunset':1180,'night':1180}[t]; sy={'sunrise':h-85,'day':165,'sunset':h-70,'night':150}[t]
    if k=='cave': sx={'sunrise':620,'sunset':980}.get(t,930); sy={'sunrise':375,'sunset':385,'night':230}.get(t,230)
    if k=='ice' and t in('sunrise','sunset'): sy=330; 
    d=np.hypot(X-sx,Y-sy)
    if kind=='wood':
        gx,gy=(760,330); g=np.exp(-((X-gx)/430)**2-((Y-gy)/260)**2); on({'sunrise':'#fff3d6','sunset':'#ffe6a0','night':'#8fc6c4'}[t],g*(.75 if t!='night' else .5))
    elif t=='night':
        r=np.random.RandomState(11); m=np.zeros(X.shape,np.float32)
        for _ in range(330): x,y=r.uniform(0,1600),r.uniform(0,1)**1.2*h; cv2.circle(m,(int(x*S0*16),int(y*S0*16)),int(r.choice([.6,.8,1.,1.5])*S0*16),float(r.uniform(.35,1)*(1-.6*y/h)),-1,cv2.LINE_AA,4)
        on('#fdf8ff',m+G(m,2.4)*.8); R=46 if k!='cave' else 40; on('#cfc7ff',np.exp(-(d/150)**2)*.40); on('#fff9e4',ss(R+.7,R-.7,d))
        for a,b,c_ in((-14,-10,9),(12,8,12),(-6,18,6),(16,-18,5)): on('#e6dcc4',ss(c_+.6,c_-.6,np.hypot(X-sx-a,Y-sy-b))*(d<R)*.8)
    elif t=='day': on('#fffbe2',np.exp(-(d/200)**2)*.7); on('#fffdf0',ss(54,51.5,d))
    elif t=='sunrise': on('#fff0c4',np.exp(-(d/260)**2)*.85); on('#fffbe6',ss(60,57.5,d))
    else: on('#ffd97a',np.exp(-(d/280)**2)*.85); on('#fff0b0',ss(70,67.5,d))
    if t in('sunrise','sunset') and kind=='open' and k not in('silk','berg','sky'):   # long thin clouds
        r=np.random.RandomState(5+len(t))
        m=np.zeros(X.shape,np.float32)
        for i in range(9):
            x,y,l=r.uniform(0,1600),h*r.uniform(.18,.78),r.uniform(90,240)
            for j in range(4): cv2.ellipse(m,(int((x+r.uniform(-.5,.5)*l)*S0),int((y+r.uniform(-7,7))*S0)),(int(l*r.uniform(.4,.8)*S0),int(r.uniform(3.5,8)*S0)),0,0,360,1.,-1,cv2.LINE_AA)
        on('#fff0e4' if t=='sunrise' else '#ffb38a',G(m,1.2)*(.6 if t=='sunrise' else .55))
    return s
def tint(c,t,kind,Y):
    g=(c*np.array([.3,.59,.11],np.float32)).sum(-1,keepdims=True); A_=lambda *v:np.array(v,np.float32); v=(Y/900)[...,None]
    if t=='day': return c
    if t=='night':
        c=c*.72+g*.28; return c*(A_(.30,.37,.66) if kind!='cave' else A_(.42,.44,.74))+A_(.025,.03,.085)
    if t=='sunrise': return c*(A_(1.0,.85,.86) if kind!='cave' else A_(1.02,.92,.95))+A_(.05,.02,.05)
    return c*(A_(1.0,.72,.62)*(1.04-.14*v) if kind!='cave' else A_(1.05,.80,.78))+A_(.05,.005,.035)
def sea_(c,t,X,Y):
    A_=lambda *v:np.array(v,np.float32); f=np.exp(-(Y/330)**2)[...,None]
    if t=='night': c=tint(c,t,'sea',Y); return c+f*A_(.10,.13,.20)
    if t=='sunrise': return c*A_(1.0,.90,.96)*(1-f*.55)+f*.55*(c*.35+A_(1.,.80,.74)*.68)
    return c*A_(.95,.74,.84)*(1-f*.72)+f*.72*(c*.30+A_(1.,.60,.36)*.76)
def run(k,ts):
    _,_,h,kind=P[k]; base=None; Y,X=np.mgrid[0:1125,0:2000].astype(np.float32)/S0
    for t in ts:
        if base is None or k=='berg': Z.SX=430 if t=='sunrise' else 1180; Z.GEMS=False; base=layers(k); Z.GEMS=True
        L,m=base
        if kind=='sea': o=sea_(L,t,X,Y)
        else:
            m_=m[...,None]; land=np.clip(L/np.maximum(1-m_,1e-3),0,1); o=sky(k,t,X,Y)*m_+tint(land,t,kind,Y)*(1-m_)
        if k=='cave':
            C=Can((0,0,1600,900),S0); C.rgb=o.astype(np.float32); C.a[:]=1; Z.gems(C,lambda x,y,w:rocks_(C,x,y,w)); 
            if t!='day': q=np.clip(sum(np.exp(-(np.hypot(X-x,(Y-y+40*s))/(95*s))**2) for x,y,s in((300,800,1.15),(1270,812,1.05),(560,690,.5),(1180,690,.45),(70,872,1.3),(1545,880,1.4))),0,1)[...,None]; w=.12 if t=='night' else 0; o=C.rgb*(1-w*(1-q))*1.
            else: o=C.rgb
        im=(np.clip(o,0,1)*255+.5).astype(np.uint8); Image.fromarray(im).save(f'{OUT}t-{k}-{t}.webp',quality=80,method=4); print(k,t,flush=True)
if __name__=='__main__': run(sys.argv[1],sys.argv[2:])
