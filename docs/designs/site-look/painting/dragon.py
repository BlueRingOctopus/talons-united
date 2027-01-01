import numpy as np, math
f=lambda v:f"{v:.1f}".rstrip('0').rstrip('.')
P=lambda p:f(p[0])+" "+f(p[1])
A=lambda *a:np.array(a,float)
def crom(pts,n=14):
    pts=[A(*p) for p in pts]; pts=[2*pts[0]-pts[1]]+pts+[2*pts[-1]-pts[-2]]; o=[]
    for i in range(1,len(pts)-2):
        a,b,c,d=pts[i-1:i+3]
        for k in range(n):
            t=k/n; o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    o.append(pts[-2]); return np.array(o)
def smooth(pts,close=True):
    # catmull to bezier path
    n=len(pts); s="M"+P(pts[0]); R=n if close else n-1
    g=lambda i:pts[i%n] if close else pts[min(max(i,0),n-1)]
    for i in range(R):
        a,b,c,d=g(i-1),g(i),g(i+1),g(i+2)
        s+="C"+P(b+(c-a)/6)+" "+P(c-(d-b)/6)+" "+P(c)
    return s+("Z" if close else "")
def path(d,fill,extra=""): return f'<path d="{d}" fill="{fill}" {extra}/>'
def poly(pts): return "M"+"L".join(P(p) for p in pts)+"Z"
def bone(a,b,w0,w1,c,bend=0):
    d=b-a; L=np.linalg.norm(d); n=A(-d[1],d[0])/L; m=(a+b)/2+n*bend; w=(w0+w1)/2
    return path("M"+P(a+n*w0)+"Q"+P(m+n*w)+" "+P(b+n*w1)+"L"+P(b-n*w1)+"Q"+P(m-n*w)+" "+P(a-n*w0)+"Z",c)
def rib(a,b,bend):  
    d=b-a; L=np.linalg.norm(d); return (a+b)/2+A(-d[1],d[0])/L*bend

def batwing(S,tips,W,E,H,c1,c2,cb,depth=.22,claw=None,stars=None,stripes=None):
    """S shoulder E elbow W wrist, tips from leading to trailing, H hip attach"""
    o=""
    ends=tips+[H]; bends=[-26,-20,-14,-8,0]
    base=lambda i: W if i<len(tips) else E
    for i in range(len(ends)-1):
        a,b=ends[i],ends[i+1]; A0=W; 
        mid=(a+b)/2; pull=mid+(W-mid)*depth
        ca=rib(W,a,bends[i]); last=i==len(ends)-2
        if last: d="M"+P(W)+"Q"+P(ca)+" "+P(a)+"Q"+P(mid+(E-mid)*depth*.9)+" "+P(b)+"L"+P(S)+"L"+P(E)+"Z"
        else:
            cb_=rib(W,b,bends[i+1]); d="M"+P(W)+"Q"+P(ca)+" "+P(a)+"Q"+P(pull)+" "+P(b)+"Q"+P(cb_)+" "+P(W)+"Z"
        o+=path(d,c1)
        # shadow half of each panel
        if last: o+=path("M"+P(W)+"Q"+P(ca)+" "+P(a)+"Q"+P(mid+(E-mid)*depth*.9*.6+(a-mid)*.45)+" "+P(mid+(E-mid)*depth*.45)+"Q"+P((mid+W)/2+A(18,0))+" "+P(W)+"Z",c2)
        else:
            q=.25*a+.5*pull+.25*b
            o+=path("M"+P(W)+"Q"+P(ca)+" "+P(a)+"Q"+P((a+pull)/2)+" "+P(q)+"Q"+P(rib(W,q,bends[i]*.8))+" "+P(W)+"Z",c2)
    if stars:
        rng=np.random.RandomState(4)
        for k in range(46):
            i=rng.randint(0,len(tips)-1); u,v=rng.rand(2); p=W+((1-u)*tips[i]+u*tips[i+1]-W)*(.25+.55*v)
            r=rng.choice([1.8,2.4,3.6,5]); o+=path("M"+P(p-A(0,r*1.6))+"Q"+P(p)+" "+P(p+A(r*1.2,0))+"Q"+P(p)+" "+P(p+A(0,r*1.6))+"Q"+P(p)+" "+P(p-A(r*1.2,0))+"Q"+P(p)+" "+P(p-A(0,r*1.6))+"Z",stars)
    if stripes:
        for i in range(len(tips)-1):
            for t in (.45,.6,.75):
                a=W+(tips[i]-W)*t; b=W+(tips[i+1]-W)*t; m=(a+b)/2+(W-(a+b)/2)*.1
                a=a+(b-a)*.2; b=b-(b-a)*.25
                o+=f'<path d="M{P(a)}Q{P(m)} {P(b)}" fill="none" stroke="{stripes}" stroke-width="{f(3+5*t)}" stroke-linecap="round"/>'
    for i,t in enumerate(tips): o+=bone(W,t,6.5-i*.6,1.6,cb,bends[i])
    o+=bone(S,E,17,10,cb,8)+bone(E,W,10,7,cb,-10)+f'<circle cx="{f(E[0])}" cy="{f(E[1])}" r="10" fill="{cb}"/><circle cx="{f(W[0])}" cy="{f(W[1])}" r="8" fill="{cb}"/>'
    o+=path("M"+P(W+A(-8,4))+"Q"+P(W+A(4,-30))+" "+P(W+A(26,-34))+"Q"+P(W+A(12,-14))+" "+P(W+A(9,4))+"Z",claw or cb)
    return o
def blade(S,T,w,c1,c2,cb,kind='leaf',back=.5,spot=None):
    """single-membrane wing from S to T. leaf / silk / hive"""
    d=T-S; L=np.linalg.norm(d); u=d/L; n=A(u[1],-u[0]) # n: up/left side leading
    if n[0]<0: n=-n
    q=lambda t,s:S+d*t+n*s*w
    if kind=='leaf': pts=[q(0,.04),q(.18,.42),q(.45,.62),q(.75,.42),q(1,0),q(.8,-.5),q(.5,-.78),q(.2,-.5),q(0,-.08)]
    elif kind=='silk': pts=[q(0,.04),q(.25,.22),q(.6,.4),q(.92,.42),q(1.02,.1),q(.9,-.35),q(.72,-.6),q(.55,-.85),q(.3,-.7),q(.1,-.3)]
    else: pts=[q(0,.04),q(.3,.16),q(.65,.26),q(.95,.2),q(1.02,-.05),q(.85,-.38),q(.5,-.42),q(.2,-.22)]
    s=smooth(pts); o=path(s,c1)
    low=[q(0,0),q(.3,.02),q(.7,.02)]+([q(1,0)]+pts[5:] if kind=='leaf' else pts[4:])
    o+=path(smooth(low),c2)
    m={'leaf':.62,'silk':.4,'hive':.25}[kind]
    for t in (.16,.3,.44,.58,.72):
        up=.42*m/.62*math.sin(math.pi*min(1,t+.12)); dn={'leaf':-.62,'silk':-.62,'hive':-.34}[kind]*math.sin(math.pi*min(.95,t+.1))
        o+=bone(q(t,0),q(t+.14,up),2.6,.8,cb)+bone(q(t,0),q(t+.12,dn),2.6,.8,cb,4)
    o+=bone(S,q(.97,0.0),9,1.5,cb,0)
    if spot:
        for t,s_,r in ((.86,.12,.09),(.72,-.32,.1),(.5,-.5,.08)) if kind=='silk' else ((.8,.02,.07),(.6,-.2,.08),(.4,-.2,.06)):
            c=q(t,s_); o+=f'<circle cx="{f(c[0])}" cy="{f(c[1])}" r="{f(r*w)}" fill="{spot}"/><circle cx="{f(c[0])}" cy="{f(c[1])}" r="{f(r*w*.5)}" fill="{c1}"/>'
    return o

def lamp(q,r,c,d=None,op=1):
    # glowing scale: soft halo, bright core, pointed along d
    d=A(1,0) if d is None else d; n=A(-d[1],d[0]); a,b=q-d*r*1.7,q+d*r*1.7
    return f'<g opacity="{op}"><circle cx="{f(q[0])}" cy="{f(q[1])}" r="{f(r*2.3)}" fill="{c}" opacity=".22"/>'+path("M"+P(a)+"Q"+P(q+n*r*1.7)+" "+P(b)+"Q"+P(q-n*r*1.7)+" "+P(a)+"Z",c)+path("M"+P(q-d*r*.8)+"Q"+P(q+n*r*.7)+" "+P(q+d*r*.8)+"Q"+P(q-n*r*.7)+" "+P(q-d*r*.8)+"Z","#f7ffe0")+'</g>'
def dragon(p):
    c=p['c']; B,D,L,M,M2,AC=c['body'],c['deep'],c['light'],c['memb'],c['memb2'],c['acc']
    k=p.get('bulk',1)
    sp=crom([(30,560),(95,618),(190,610),(275,545),(360,470),(455,425),(550,398),(620,345),(655,268),(712,214),(768,200)],16)
    n=len(sp); t=np.linspace(0,1,n)
    w=np.interp(t,[0,.12,.28,.4,.5,.6,.7,.8,.9,1],[1.5,6,14,30*k,43*k,47*k,37*k,25,21,22])
    d=np.gradient(sp,axis=0); d/=np.linalg.norm(d,axis=1)[:,None]; N=np.stack([d[:,1],-d[:,0]],1) # up normal
    up=sp+N*w[:,None]; dn=sp-N*w[:,None]
    S=A(545,366); o=""
    K=p.get('wing','bat')
    far=c.get('far',D); far2=c.get('far2',c['deep'])
    if K=='bat':
        ws=p.get('wspan',1); ws=A(*ws) if isinstance(ws,tuple) else ws
        F=lambda *q:[S+(A(*x)-S)*ws for x in q]
        dep=p.get('depth',.24)
        o+=batwing(S+A(30,-6),F((1010,60),(1030,205),(950,318),(820,372)),*F((770,95),(668,205)),A(560,420),far,far2,D,dep)
        near=batwing(S,F((95,40),(35,215),(80,360),(205,440)),*F((405,55),(500,215)),A(372,452),M,M2,D if p.get('darkbone',1) else B,dep,AC,p.get('stars'),p.get('stripes'))
    else:
        kind=K; sc=1
        if K=='leaf':
            o+=blade(S+A(30,-6),A(960,70),190,far,far2,D,'leaf')
            near=blade(S,A(130,60),250,M,M2,D,'leaf')
        else:
            ww={'silk':(230,190),'hive':(230,190)}[K]
            o+=blade(S+A(30,-6),A(985,100),ww[0],far,far2,D,kind,spot=None)
            near=blade(S+A(-40,22),A(70,300),ww[1],M2,M,D,kind,spot=AC)+blade(S,A(215,10),ww[0]*1.08,M,M2,D,kind,spot=AC)
    if p.get('winglamps'):
        def wl(tips,W_,k_,op):
            z=''
            for i,tp in enumerate(tips):
                c_=rib(W_,tp,[-26,-20,-14,-8][i])
                for u_ in (.3,.46,.62,.78,.92):
                    q=(1-u_)**2*W_+2*u_*(1-u_)*c_+u_*u_*tp; dd=(tp-W_)/np.linalg.norm(tp-W_); z+=lamp(q,k_*(7.5-4*u_),AC,dd,op)
            return z
        near+=wl(F((95,40),(35,215),(80,360),(205,440)),F((405,55))[0],1,1)
        o+=wl(F((1010,60),(1030,205),(950,318),(820,372)),F((770,95))[0],.85,.6)
    # far legs
    def leg(h,kn,an,col,s=1):
        h,kn,an=map(lambda z:A(*z),(h,kn,an)); q=bone(h,kn,25*s,13*s,col,-5)+bone(kn,an,13*s,6.5*s,col,5)+f'<circle cx="{f(kn[0])}" cy="{f(kn[1])}" r="{f(13*s)}" fill="{col}"/>'
        dr=(an-kn)/np.linalg.norm(an-kn)
        if p.get('web'):
            R=lambda a:A(dr[0]*math.cos(a)-dr[1]*math.sin(a),dr[0]*math.sin(a)+dr[1]*math.cos(a))
            an_=[(-.95,38),(-.32,47),(.3,46),(.9,36)]; E_=[an+R(a)*l*s for a,l in an_]
            d_="M"+P(an-dr*8)+"L"+P(E_[0])
            for u_,v_ in zip(E_,E_[1:]): d_+="Q"+P((u_+v_)/2+(an-(u_+v_)/2)*.42)+" "+P(v_)
            q+=path(d_+"Z",M if col==B else far)
            for (a,l),e_ in zip(an_,E_): q+=bone(an-dr*5,e_,5.5*s,2.6*s,col)+bone(e_-R(a)*3*s,e_+R(a)*15*s+A(0,3),3.4*s,.6,AC)
            if p.get('lamps'):
                for a0,b0,ts in((h,kn,(.45,.75)),(kn,an,(.2,.5,.8))):
                    for t_ in ts: q+=lamp(a0+(b0-a0)*t_,(6.2-2*t_)*s,AC,(b0-a0)/np.linalg.norm(b0-a0),1 if col==B else .55)
            return q
        for a in (-.75,-.2,.35):
            r=A(dr[0]*math.cos(a)-dr[1]*math.sin(a),dr[0]*math.sin(a)+dr[1]*math.cos(a)); q+=bone(an-dr*3,an+r*17*s,5.5*s,4*s,col)+bone(an+r*15*s,an+r*31*s+A(0,4),4*s,.6,AC)
        return q
    o+=leg((420,470),(400,540),(330,570),D,.9)+leg((590,400),(650,450),(712,440),D,.8)
    # spine crest
    cr=p.get('crest','spikes'); hs=''
    if cr in('spikes','ice','leafs'):
        step=6 if cr!='ice' else 4
        for i in range(8,n-6,step):
            h=np.interp(t[i],[0,.3,.6,.85,1],[8,22,30,24,18])*(1.25 if cr=='ice' else 1); b=up[i]-N[i]*4
            tip=b+N[i]*h*1.1-d[i]*h*.75
            hs+=path("M"+P(b-d[i]*9)+"Q"+P(b-d[i]*4+N[i]*h*.5)+" "+P(tip)+"Q"+P(b+d[i]*6+N[i]*h*.5)+" "+P(b+d[i]*11)+"Z",AC)
    elif cr=='sail':
        a=range(10,n-4,1); top=[]
        e=up+N*(np.interp(t,[0,.1,.35,.6,.85,1],[2,16,30,38,34,10])*(0.8+.2*np.cos(np.arange(n)*.8)))[:,None]-d*10
        hs+=path("M"+"L".join(P(x) for x in e[10:n-3])+"L"+"L".join(P(x) for x in sp[10:n-3][::-1])+"Z",M)
        for i in range(12,n-4,5): hs+=bone(up[i],e[i],2.5,1,D)
    elif cr=='mane':
        for i in range(4,n-5,2):
            h=np.interp(t[i],[0,.3,.6,.85,1],[6,10,16,26,24]); b=up[i]-N[i]*4
            hs+=path("M"+P(b-d[i]*5)+"Q"+P(b+N[i]*h*.9)+" "+P(b+N[i]*h-d[i]*h*1.2)+"Q"+P(b+N[i]*h*.4)+" "+P(b+d[i]*6)+"Z",D)
    o+=hs
    # tail end
    T=sp[0]; tl=p.get('tail','spade'); td=-d[0]; tn=N[0]
    if tl=='spade': o+=path("M"+P(sp[4])+"Q"+P(T+tn*22-td*4)+" "+P(T+td*46)+"Q"+P(T-tn*22-td*4)+" "+P(sp[4])+"Z",AC)
    if tl=='barb':
        o+=path("M"+P(sp[3]+tn*4)+"C"+P(T+td*20+tn*20)+" "+P(T+td*40-tn*2)+" "+P(T+td*26+tn*52)+"C"+P(T+td*62+tn*8)+" "+P(T+td*36-tn*28)+" "+P(sp[3]-tn*6)+"Z",D)
    if tl=='fin': 
        for s in(1,-1): o+=path("M"+P(sp[6])+"Q"+P(T+tn*34*s-td*10)+" "+P(T+td*42+tn*44*s)+"Q"+P(T+td*10+tn*16*s)+" "+P(T+td*22)+"Q"+P(T)+" "+P(sp[6])+"Z",M if s>0 else M2)
    if tl=='ice':
        for a,h in((-.9,40),(-.45,56),(0,66),(.45,56),(.9,40)): o+=bone(T-td*6,T+td*h*math.cos(a)+tn*h*math.sin(a),5,.6,AC)
    if tl=='leaf': o+=blade(sp[3],T+td*66+tn*20,46,M,M2,D,'leaf')
    if tl=='coil':
        q=crom([(30,560),(0,520),(12,478),(48,476),(56,506),(32,514)],10)
        for i in range(len(q)-1): o+=f'<path d="M{P(q[i])}L{P(q[i+1])}" stroke="{B}" stroke-width="{f(5.5-3*i/len(q))}" stroke-linecap="round"/>'
    if tl=='sting': o+=bone(sp[3],T+td*52+tn*6,5,.5,D)
    # body
    body=np.vstack([up[::3],[up[-1]],[dn[-1]],dn[::-3]])
    o+=path(smooth(body),B)
    # shadow plane + belly
    lo=sp-N*(w*.12)[:,None]; bl=sp-N*(w*.52)[:,None]
    o+=path(poly(np.vstack([lo[6:n],dn[6:n][::-1]])),D,'opacity=".38"')
    ii=np.arange(int(n*.2),n)
    o+=path(poly(np.vstack([bl[ii],dn[ii][::-1]])),L)
    for i in ii[2::3]: o+=f'<path d="M{P(bl[i])}Q{P((bl[i]+dn[i])/2-d[i]*5)} {P(dn[i])}" stroke="{D}" stroke-opacity=".45" stroke-width="2" fill="none"/>'
    # scales
    sc="";
    for row,(fr) in enumerate((.72,.42,.12)):
        for i in range(int(n*.12)+row%2*2,n-4,4):
            if w[i]*.28<4 or (p.get('gills') and t[i]>.74): continue
            r=w[i]*.17; q=sp[i]+N[i]*w[i]*fr
            sc+="M"+P(q+N[i]*r-d[i]*1)+"Q"+P(q-d[i]*r*1.9)+" "+P(q-N[i]*r)
    o+=f'<path d="{sc}" fill="none" stroke="{c.get("scale",L)}" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>'
    if p.get('bands'):
        for i in range(12,n-6,9):
            j=min(n-1,i+4); o+=path(poly([up[i],up[j],sp[j]-N[j]*w[j]*.5,sp[i]-N[i]*w[i]*.5]),D)
    if p.get('glow'):
        for i in range(int(n*.2),n-6,6): q=sp[i]+N[i]*w[i]*.1; o+=bone(q-d[i]*8,q+d[i]*8,1,4,AC)
    if p.get('lamps'):
        for i in range(5,int(n*(.74 if p.get('gills') else .95)),5): o+=lamp(sp[i]+N[i]*w[i]*.12,np.interp(t[i],[0,.3,.6,1],[2.6,5.5,7.5,5]),AC,d[i])
    if p.get('gills'):
        for j,i in enumerate(range(int(n*.775),int(n*.775)+16,5)):
            a_,b_=sp[i]+N[i]*w[i]*.72,sp[i]-N[i]*w[i]*.8; m_=(a_+b_)/2-d[i]*17
            o+=path("M"+P(a_)+"Q"+P(m_)+" "+P(b_)+"Q"+P(m_+d[i]*13)+" "+P(a_)+"Z",D)+f'<path d="M{P(a_)}Q{P(m_-d[i]*3)} {P(b_)}" fill="none" stroke="{L}" stroke-width="3.4" stroke-linecap="round"/>'
    # rim light
    o+=f'<path d="{smooth((up-N*2)[20:n:4],False)}" fill="none" stroke="{L}" stroke-width="3" opacity=".75" stroke-linecap="round"/>'
    # near legs + wing
    legs=leg((392,480),(352,548),(268,572),B)+leg((560,415),(598,482),(668,494),B,.9)
    o+=legs+near
    # head
    h="";hc=p.get('horn','swept')
    e=lambda x,y:P((x,y))
    ear=p.get('ear','fin')
    if hc=='swept': h+=path("M2 -14Q-34 -40 -92 -34Q-44 -20 -16 2Z",D)+path("M20 -20Q-14 -62 -84 -66Q-30 -40 -4 -8Z",AC)
    if hc=='wavy':
        for (x0,y0,x1,y1,w0,am,col) in ((0,-14,-176,-62,11,-14,D),(20,-20,-186,-112,13,15,AC)):
            a_,b_=A(x0,y0),A(x1,y1); u=(b_-a_)/np.linalg.norm(b_-a_); m_=A(-u[1],u[0]); tt=np.linspace(0,1,25)
            cen=np.array([a_+(b_-a_)*q+m_*(am*math.sin(q*math.pi*3)*(.35+.65*q)-26*math.sin(q*math.pi)*.6) for q in tt])
            g_=np.gradient(cen,axis=0); g_/=np.linalg.norm(g_,axis=1)[:,None]; nn=np.stack([-g_[:,1],g_[:,0]],1)*(w0*(1-tt)**.8+.6)[:,None]
            h+=path(smooth(list((cen+nn)[::2])+list((cen-nn)[::-2])),col)
    if hc=='curl': h+=path("M18 -18C-10 -70 -70 -60 -66 -22C-64 -2 -40 0 -36 -14C-52 -14 -50 -40 -28 -34C-14 -30 -8 -18 -2 -6Z",AC)
    if hc=='straight': h+=path("M4 -16L-96 -52L-14 2Z",D)+path("M22 -20L-80 -82L-4 -8Z",AC)
    if hc=='crown':
        for a,l in((-2.95,70),(-2.7,92),(-2.45,86),(-2.2,64)): h+=bone(A(2,-8),A(2+l*math.cos(a),-8+l*math.sin(a)),7,.6,AC)
    if hc=='antler': h+=bone(A(8,-16),A(-60,-62),7,1,AC,-10)+bone(A(-26,-42),A(-34,-82),4.5,.8,AC,4)+bone(A(-8,-26),A(6,-66),4.5,.8,AC,-4)
    if hc=='feelers':
        h+='<path d="M20 -20C20 -70 -10 -90 -50 -92" fill="none" stroke="%s" stroke-width="5" stroke-linecap="round"/><circle cx="-52" cy="-92" r="8" fill="%s"/><path d="M30 -22C40 -64 24 -92 -4 -108" fill="none" stroke="%s" stroke-width="5" stroke-linecap="round"/><circle cx="-6" cy="-109" r="8" fill="%s"/>'%(D,AC,D,AC)
    if ear=='fin': h+=path("M4 -4Q-30 -20 -62 -8Q-46 0 -52 14Q-34 12 -34 28Q-14 18 4 16Z",M)+bone(A(2,2),A(-58,-6),3,.8,D)+bone(A(2,6),A(-48,13),3,.8,D)+bone(A(2,10),A(-32,26),3,.8,D)
    if ear=='frill':
        h+=path("M8 -14Q-30 -86 -78 -78Q-64 -58 -92 -40Q-70 -26 -88 -2Q-62 2 -66 30Q-36 24 -28 48Q-4 30 6 20Z",M)
        for q in((-76,-76),(-90,-39),(-86,-2),(-64,29),(-28,46)): h+=bone(A(4,0),A(*q),3.5,.8,D)
    jaw="M-14 16Q10 34 44 31Q78 29 112 16Q104 10 92 10L20 12Z"
    h+=path(jaw,L)+path("M20 12L92 10Q104 10 112 16Q80 21 40 20Z",D)
    for x in(60,74,88,100): h+=path(f"M{x} 9l5 11l5 -11Z","#fff")
    h+=path("M-24 -20Q-6 -26 14 -24Q30 -34 46 -25Q62 -14 92 -12Q104 -20 116 -10Q126 0 118 11Q92 14 62 10Q40 8 26 16Q4 27 -18 23Q-40 2 -24 -20Z",B)
    h+=path("M-22 2Q10 8 30 4Q70 2 119 4Q121 8 118 11Q92 14 62 10Q40 8 26 16Q4 26 -20 22Z",D,'opacity=".4"')
    h+=f'<path d="M-10 -22Q4 -25 15 -22Q30 -31 45 -23Q62 -12 92 -10" fill="none" stroke="{L}" stroke-width="3" opacity=".8" stroke-linecap="round"/>'
    h+=path("M28 -9Q42 -22 60 -8Q44 -1 28 -9Z",c.get('eye','#fff'))+path("M43 -16Q49 -10 44 -4Q39 -10 43 -16Z","#1a0d14")+('<circle cx="47" cy="-11" r="2.6" fill="#fff"/>' if c.get('glint') else '')+path("M22 -14Q42 -26 64 -9Q44 -17 22 -14Z",D)+path("M106 -7q6 -3 8 2q-5 1 -8 -2Z",D)
    if p.get('lamps'):
        for x,y,q_ in((-12,-9,4.6),(2,-15,3.8),(14,1,4.6),(30,3,4.2),(46,3,3.8),(62,1,3.3),(77,-1,2.8),(90,-3,2.3)): h+=lamp(A(x,y),q_,AC)
    a=p.get('headrot',14); s=p.get('hs',1.12)
    o+=f'<g transform="translate(772 203) rotate({a}) scale({s})">{h}</g>'
    return o
TR={
'sky':dict(c=dict(body='#d93a1f',deep='#7d1220',light='#ffb257',memb='#ff7a2f',memb2='#ec5520',acc='#ffd65a',far='#a91f22',far2='#8f1722',eye='#ffe27a'),wspan=(1.25,1.5),horn='wavy',ear='fin',tail='none'),
'sea':dict(c=dict(body='#0f7fa8',deep='#063a63',light='#7fe3d4',memb='#23b3b5',memb2='#1594a6',acc='#c9ff8a',far='#0b5580',far2='#094a72',eye='#e8ffb0'),horn='swept',ear='frill',crest='sail',tail='fin',web=1,gills=1,lamps=1,winglamps=1,stripes='#c9ff8a',depth=.12),
'rain':dict(c=dict(body='#f0559b',deep='#4a1420',light='#ffe27a',memb='#f27db0',memb2='#ffd03f',acc='#ffd03f',far='#c42a70',far2='#a81f5c',eye='#fff'),horn='curl',ear='frill',crest='sail',tail='coil',darkbone=1),
'sand':dict(c=dict(body='#dca14a',deep='#7a4318',light='#fff0bd',memb='#f3c878',memb2='#e6b05a',acc='#5a2d12',far='#b47a34',far2='#a56c2a',eye='#1a0d08',glint=1),horn='straight',ear='none',crest='mane',tail='barb'),
'mud':dict(c=dict(body='#8f5630',deep='#40211a',light='#e8a860',memb='#b5713d',memb2='#9c5c31',acc='#f0c890',far='#5f3524',far2='#532d20',eye='#ffc64a'),bulk=1.2,horn='swept',ear='none',crest='none',tail='spade',wspan=.94),
'ice':dict(c=dict(body='#bfe0f2',deep='#3c6fa8',light='#ffffff',memb='#e4f5fd',memb2='#c5e4f5',acc='#5fb0e8',far='#8dbbe0',far2='#7dadd6',eye='#1d5fb0',scale='#6fa3d2'),bulk=.92,horn='crown',ear='none',crest='ice',tail='ice',depth=.34),
'night':dict(c=dict(body='#3b2a68',deep='#150d33',light='#a893e8',memb='#2b1f55',memb2='#231848',acc='#cfc7f5',far='#1e1440',far2='#1a1138',eye='#e8f2ff'),horn='straight',ear='fin',crest='spikes',tail='spade',stars='#e6e2ff'),
'silk':dict(c=dict(body='#4a7fe0',deep='#3a2a8a',light='#ffc4e2',memb='#ff9ccb',memb2='#f27db8',acc='#ffe08a',far='#8a5fd0',far2='#7a50c0',eye='#fff'),wing='silk',bulk=.86,horn='feelers',ear='none',crest='none',tail='spade'),
'hive':dict(c=dict(body='#f5b81c',deep='#2a1712',light='#ffe9a0',memb='#ffcf5c',memb2='#f7a63a',acc='#e2431e',far='#c9741c',far2='#b56417',eye='#fff'),wing='hive',bulk=.88,horn='feelers',ear='none',crest='none',tail='sting',bands=1),
'leaf':dict(c=dict(body='#4f8f3a',deep='#1f4527',light='#d8ec8c',memb='#8cc152',memb2='#6da844',acc='#b8763a',far='#3a7034',far2='#32632f',eye='#fff2a0'),wing='leaf',horn='antler',ear='none',crest='leafs',tail='leaf'),
}
