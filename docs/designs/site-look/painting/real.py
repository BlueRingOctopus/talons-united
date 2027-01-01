import sys,time
from paint import *
from dragon import TR
HC,HS=A(776,196),1.40; HA=math.radians(14)
def g(x,y): return HC+HS*A(x*math.cos(HA)-y*math.sin(HA),x*math.sin(HA)+y*math.cos(HA))
def loc(X,Y):
    dx,dy=(X-HC[0])/HS,(Y-HC[1])/HS; return dx*math.cos(HA)+dy*math.sin(HA),-dx*math.sin(HA)+dy*math.cos(HA)
def quad(a,b,bend,n=40):
    a,b=A(*a),A(*b); d=b-a; L=np.linalg.norm(d); c=(a+b)/2+A(-d[1],d[0])/L*bend; t=np.linspace(0,1,n)[:,None]; return (1-t)**2*a+2*t*(1-t)*c+t*t*b
def q3(a,c,b,n=30): t=np.linspace(0,1,n)[:,None]; return (1-t)**2*a+2*t*(1-t)*c+t*t*b
FEAT=dict(sky=dict(tail='none',crest='spike',horn='wavy',ear='fin'),sea=dict(tail='fin',crest='sail',horn='short',ear='frill',web=1,gills=1,lamps=1),
 rain=dict(tail='coil',crest='sail',horn='curl',ear='frill'),sand=dict(tail='barb',crest='mane',horn='straight',ear='none'),mud=dict(tail='spade',crest='low',horn='swept',ear='none',bulk=1.30),
 ice=dict(tail='ice',crest='ice',horn='crown',ear='none',bulk=.94),night=dict(tail='spade',crest='spike',horn='straight',ear='fin'),silk=dict(tail='none',crest='none',horn='feeler',ear='none',bulk=.88,wing='silk'),
 hive=dict(tail='none',crest='hive',horn='hook',ear='none',bulk=.9,wing='hive'),leaf=dict(tail='none',crest='leaf',horn='wood',ear='none'))
HORN=dict(sky=('#8a4a1c','#ffdf86'),sea=('#2b6b6a','#dcf7a8'),rain=('#d98a1c','#ffe9a0'),sand=('#3b1d0d','#a8713a'),mud=('#6d4628','#f2d6a4'),ice=('#4d8fc9','#eaf8ff'),night=('#4a4270','#e4def8'),silk=('#8a6a2a','#ffe9a8'),hive=('#1d1210','#4a2c1c'),leaf=('#6a4020','#dcae70'))
HEAD0=(HC,HS,HA)
def make(k,S,vb=(-30,-80,1080,740),pose=None):
    global HC,HS,HA
    HC,HS,HA=pose['head'] if pose else HEAD0; HC=A(*HC)
    p=TR[k];F=FEAT[k];c={a:hx(b) for a,b in p['c'].items() if isinstance(b,str)}; C=Can(vb,S); bk=F.get('bulk',1)
    ho=[hx(h) for h in HORN[k]]; body,deep,light_=c['body'],c['deep'],c['light']
    far={**c,'body':mix(body,deep,.30),'memb':c['memb'],'memb2':c['memb2']}
    if k=='hive': body=c['body']=hx('#f7c022'); far['body']=hx('#dd9a18')
    if k=='mud': c['memb2']=far['memb2']=hx('#b0561f'); c['memb']=far['memb']=hx('#9a5e33')
    RN=k=='rain'
    if RN: far['body']=hx('#d63d82'); c['own']=far['own']=1
    def mats(f=0):
        o=mats_(f)
        if k=='hive':
            for i in(0,1,5): o[i]['top']=hx('#ee6f14') if not f else hx('#c95a12'); o[i]['topa']=(.95,.35,.9)[(0,1,5).index(i)]
            o[0]['belly']=hx('#f0801e') if not f else hx('#cc6a18'); o[0]['bline']=hx('#231815'); o[6]['c']=hx('#ee7f20'); o[6]['hi']=hx('#ffc070')
        if k=='mud':
            for i in(0,1,5): o[i]['top']=hx('#b4481a') if not f else hx('#8a3a18'); o[i]['topa']=(.55,.3,.5)[(0,1,5).index(i)]
            o[3]['c']=mix(o[3]['c'],hx('#b4481a'),.35)
        if RN:
            for i,m in enumerate(o):
                m['lomix']=.12; m['lom']=.60; m['hi']=np.ones(3,np.float32); m['himix']=.34
                if 'top' in m: m['top']=hx('#d2357c')
                if i==3: m['c']=hx('#f5b82e'); m['end']=hx('#ffcf4a'); m['himix']=.4
                if i in(2,4): m['lo']=hx('#a85a1c')
        return o
    def mats_(f=0):
        b=far['body'] if f else body; q=.5 if f else 1
        hl=mix(b,light_,.55); 
        return [dict(c=b,top=mix(b,deep,.75),topa=.6,belly=mix(light_,b,.16+.4*(f)),tex='scale',hi=hl,lo=deep,spec=.2*q,pat=1),
         dict(c=b,top=mix(b,deep,.7),topa=.18,tex='scale',hi=hl,lo=deep,spec=.16*q,pat=1,amp=.24),
         dict(c=mix(ho[0],deep,.5*f),end=mix(ho[1],deep,.4*f),e0=.05,tex='ring',hi=mix(ho[1],np.ones(3,np.float32),.4),lo=mix(ho[0]*.5,deep,.4),spec=.45*q),
         dict(c=mix(b,deep,.5 if not f else .6),end=mix(b,deep,.72),e0=.1,tex='skin',hi=mix(b,light_,.35),lo=deep,spec=.14*q,pat=0),
         dict(c=mix(ho[0],deep,.3+.3*f),end=mix(ho[1],deep,.4*f),e0=.15,tex='skin',hi=mix(ho[1],np.ones(3,np.float32),.5),lo=deep,spec=.5*q),
         dict(c=b,top=mix(b,deep,.7),topa=.5,tex='scale',hi=hl,lo=deep,spec=.2*q,pat=1,amp=.2,belly=mix(light_,b,.2),plate=5.5) if 0 else dict(c=b,top=mix(b,deep,.7),topa=.5,tex='scale',hi=hl,lo=deep,spec=.2*q,pat=1,amp=.40),
         dict(c=mix(light_,b,.22),tex='scale',hi=light_,lo=deep,spec=.15,amp=.16,var=.1)]
    # ---- body line
    tl0=F['tail']; tail=[(30,560),(95,618),(190,612)]
    if F['tail']=='coil': tail=[(38,512),(50,498),(42,480),(18,476),(-2,500),(2,535),(32,575),(95,618),(190,612)]
    sp=tail+[(275,552),(360,480),(455,432),(550,402),(622,346),(656,272),(700,218),(768,200)]
    if tl0=='ice': sp=[(58,446),(24,458),(3,500),(12,552),(46,594)]+sp[1:]
    if pose: sp=pose['sp']
    b0=lin(sp,[1]*2,16); un=b0['P']
    # radius from landmarks (project)
    tr=cKDTree(un); at=lambda x,y:b0['t'][tr.query((x,y))[1]]
    prof=[(0,1.2),(at(95,618),7),(at(190,612),13.5),(at(275,552),21),(at(340,498),30*bk),(at(400,458),36*bk),(at(470,427),37*bk),(at(545,403),45*bk),(at(590,378),43*bk),(at(630,330),31*bk),(at(656,272),23.5),(at(690,228),20),(1,20)]
    if F['tail']=='coil': prof=[(0,1.6),(at(-2,500),3.4)]+prof[1:]
    if tl0=='ice': prof=[(0,2.4),(at(12,552),4)]+prof[1:]
    if pose: prof=[(0,pose['r0'])]+[(at(x,y),q) for x,y,q in pose['prof']]+[(1,pose.get('r1',20))]
    im=int(np.argmax([q[1] for q in prof])); prof=[(t_,q*(1.12 if i==0 else 1.24 if i<4 else 1.42 if i<=im else 1.70 if i==im+1 else 1.98 if i==im+2 else 2.08)) for i,(t_,q) in enumerate(prof)]
    B=lin(sp,prof,16,m=0,k=[10,14],z=[0,0,0,0,0,0,0,-2,-22]); BP,BN,BT,BR=B['P'],B['N'],B['T'],B['R']; idx=lambda t:int(np.clip(t,0,1)*(len(BP)-1))
    Sh=A(*pose['Sh']) if pose else A(545,366)
    # ---- limbs
    def leg(pts,rr,ang,sc,f=0,hind=0):
        rr=[q*(bk if i<2 else 1) for i,q in enumerate(rr)] if pose else rr; rr=[q*w for q,w in zip(rr,(1.3,1.5,1.72,1.72,1.6))]; sc=sc*1.28; o=[]; m=1; z0=[0,10,24,28] if not f else [0]; kk=[34,26,12,6]
        o.append(lin(pts,rr,16,m=m,k=kk,z=z0,cell=5.2*sc))
        an,pv=A(*pts[-1]),A(*pts[-2]); d=(an-pv)/np.linalg.norm(an-pv); R=lambda a:A(d[0]*math.cos(a)-d[1]*math.sin(a),d[0]*math.sin(a)+d[1]*math.cos(a)); z=0 if f else 28
        ends=[]; web=F.get('web'); L=(31 if web else 25)*sc
        for j,a in enumerate((-.85,-.32,.18,.66) if web else (-.62,-.12,.4)):
            a1=an+R(a*.8)*8*sc; a2=an+R(a)*L*.62+R(a-1.57)*3.5*sc*(1 if d[0]>0 else -1); a3=an+R(a*1.06)*L+A(0,2)
            o.append(lin([an-d*5*sc,a1,a2,a3],[7*sc,5.4*sc,4.7*sc,3.6*sc],10,m=m,k=[7,3],z=[z,z+3],cell=3.2*sc)); e=(a3-a2)/np.linalg.norm(a3-a2); ends.append(a3)
            dn=A(-e[1],e[0]); dn=dn if dn[1]>0 else -dn
            o.append(lin([a3-e*3,a3+e*7*sc+dn*.5,a3+e*15*sc+dn*5*sc],[3.5*sc,2.8*sc,.35],12,m=4,k=[2.5,1],z=[z+4,z+2]))
        o.append(lin([an-d*4,an-d*9*sc+R(2.4)*7*sc,an-d*10*sc+R(2.2)*15*sc],[4.5*sc,3.2*sc,.4],10,m=4,k=[3,1],z=[z,z]))
        return o,(an,ends,d)
    H1,h1=leg(*pose['H1']) if pose else leg([(405,462),(378,505),(348,543),(312,556),(272,574)],[36*bk,31*bk,16,10.5,8.5],0,1,0,1)
    F1,f1=leg(*pose['F1']) if pose else leg([(566,408),(584,448),(604,481),(636,489),(672,494)],[33*bk,23*bk,13,10,8],0,.9)
    H2,h2=leg(*pose['H2']) if pose else leg([(440,452),(424,498),(402,538),(370,553),(332,572)],[32*bk,27*bk,14,9.5,7.6],0,.88,1,1)
    F2,f2=leg(*pose['F2']) if pose else leg([(606,384),(630,416),(652,448),(684,446),(716,440)],[27*bk,19*bk,11,8.6,7],0,.8,1)
    def webs(leg_,pal,f):
        an,ends,d=leg_; poly=[an-d*8]; 
        for u,v in zip(ends,ends[1:]): mid=(u+v)/2; poly+=list(q3(u,mid+(an-mid)*.5,v,12))
        membrane(C,np.array(poly),[np.array([an,e]) for e in ends],pal,an,amb=.42,veins=False,billow=3,fold=.0)
    # ---- wings
    ws=p.get('wspan',1); ws=A(*ws) if isinstance(ws,tuple) else ws; kind=F.get('wing','bat')
    Fw=lambda *q:[Sh+(A(*x)-Sh)*ws for x in q]
    def batwing(so,tips,Wr,El,Hp,pal,f,sd,q=None):
        q=q or {}
        fing=[quad(Wr,t,b) for t,b in zip(tips,(-30,-24,-15,-6) if not f else (30,24,15,6))]
        fing=[quad(Wr,t,b*(1 if not f else -1)*(1 if not f else 1)) for t,b in zip(tips,q.get('b',(-30,-22,-14,-6)))]
        r=np.random.RandomState(sd); edge=list(fing[0]); ends=tips+[Hp]
        for i,(a,b) in enumerate(zip(ends,ends[1:])):
            mid=(a+b)/2; anc=Wr if i<3 else mix(Wr,El,.6); e=q3(a,mid+(anc-mid)*(pose or p).get('depth',p.get('depth',.24))*(1.35 if i<3 else .9),b,60); n=np.cumsum(r.randn(60))*.22; n-=np.linspace(n[0],n[-1],60); d=(anc-mid)/np.linalg.norm(anc-mid); edge+=list(e+d*n[:,None]*1.3)
        poly=np.array(edge+[A(*q['under']) if q else so+A(10,34),so,El,Wr]); arm=lin([so,mix(so,El,.5),El,mix(El,Wr,.5),Wr],[1,1],14)['P']
        # leading skin between shoulder and wrist
        lead=A(*q['lead']) if q else (so+A(52,-18) if not f else so+A(-34,-18))
        pro=np.array(list(arm)+list(q3(Wr,mix(mix(Wr,lead,.5),El,.38),lead,40)))
        membrane(C,pro,[arm],pal,Wr,amb=.36,veins=False,billow=8,fold=.4,paint=wpaint(k,c,f) if k=='rain' else None)
        def stars(base,i):
            if not p.get('stars'): return base
            return base
        membrane(C,poly,fing+[arm],pal,Wr,amb=.40,seed=sd,paint=wpaint(k,c,f,fing+[arm],C),veins=k not in('leaf','rain'))
        T=[lin([so,mix(so,El,.45)+(A(5,0) if not f else A(-4,0)),El,mix(El,Wr,.4),Wr],[(0,31),(.18,25),(.42,15.5),(.52,14.5),(.64,15),(.85,10),(1,9.5)],14,m=3 if f or k=='rain' else 1,k=[34,16,6],z=[0,5,9],cell=5)]
        for i,fg in enumerate(fing):
            T.append(lin(fg[::6],[(0,6.6-i*.5),(.05,5),(.33,3.6),(.36,4.4),(.40,3.2),(.68,2.3),(.71,3.),(.74,2),(1,.7)],8,m=3,k=[6,2],z=[7,2]))
        s_=1 if not f else .8; T.append(lin([Wr+A(*q.get('th',((-2,4),(4,-14),(24,-33)))[0]),Wr+A(*q.get('th',((-2,4),(4,-14),(24,-33)))[1]),Wr+A(*q.get('th',((-2,4),(4,-14),(24,-33)))[2])],[6.5*s_,5*s_,.4],12,m=4,k=[5,1],z=[9,9]))
        return T,fing
    lampsW=[]
    if pose and pose.get('pre'): pose['pre'](C)
    W_=lambda q,f,sd:batwing(A(*q['so']),[A(*t) for t in q['tips']],A(*q['w']),A(*q['e']),A(*q['h']),far if f else c,f,sd,q)
    if kind!='bat': T2,fg2=blades(C,k,c,far,Sh,1,pose and pose['bf']),[]
    elif pose: T2,fg2=W_(pose['far'],1,3)
    elif kind=='bat':
        fe,wr=Fw((690,216),(770,95)); T2,fg2=batwing(Sh+A(32,-4),Fw((1010,60),(1030,205),(950,318),(820,372)),wr,fe,A(575,424),far,1,3)
    else: T2,fg2=blades(C,k,c,far,Sh,1),[]
    (solid(C,H2+F2,c,mats(1),amb=.16,contrast=.72,shadow=.0),solid(C,T2,c,mats(0),pattern=pattern(k,c),amb=.33)) if not F.get('web') else (webs(h2,far,1),webs(f2,far,1),solid(C,H2+F2,c,mats(1),amb=.16,contrast=.72,shadow=0),solid(C,T2,c,mats(0),pattern=pattern(k,c),amb=.33))
    if F.get('lamps'): lamps(C,[(fg[int(q*39)],(3.2-1.3*q),.6) for fg in fg2 for q in(.3,.45,.6,.75,.9)]+([(pt,2.4,.6) for L_ in(pose['H2'],pose['F2']) for pt in crom(L_[0],8)[12::6]] if pose and F.get('lamps') else [(A(*q),2.4,.6) for q in((622,412),(640,436),(664,449),(690,445),(412,522),(395,545),(366,556))]),c)
    if pose and pose.get('mid'): pose['mid'](C)
    # ---- crest behind body
    cr=F['crest']; CT=[]; n=len(BP); t0=at(95,618) if not pose else at(*pose['t0']); t1=.965
    if cr in('spike','ice','leaf','low','mane','hive'):
        N={'spike':30,'ice':54,'leaf':26,'low':30,'mane':64,'hive':17}[cr]
        for j,t in enumerate(np.linspace(t0*.7,t1,N)):
            i=idx(t)
            if np.linalg.norm(BP[i]+BN[i]*BR[i]-Sh)<46 : continue
            h=np.interp(t,[0,.3,.6,.86,1],[8,20,25,27,20])*{'spike':1,'hive':.62,'ice':(1.05,1.75,1.25,2.05)[j%4],'leaf':1,'low':.42,'mane':.72}[cr]*(1+.14*math.sin(j*2.4)); b=BP[i]+BN[i]*(BR[i]-5)
            w=np.clip(h*(.24 if cr!='hive' else .34),1.6,5.5); CT.append(lin([b+BT[i]*3,b+BN[i]*h*.55+BT[i]*0,b+BN[i]*(h+4)-BT[i]*h*.75],[w*1.25,w*.8,.3],8,m=4,k=[6,1],z=[-7,-4]))
    if cr=='sail':
        ii=np.arange(idx(t0*.8),idx(.97),2); hh=np.interp(B['t'][ii],[0,.15,.4,.6,.85,1],[4,17,32,37,34,22]); 
        rays=ii[4::9]; rh=dict(zip(rays,hh[4::9])); top=[]
        for i,h in zip(ii,hh): 
            ph=((i-rays[0])/18.)%1; top.append(BP[i]+BN[i]*(BR[i]+h*(1-.30*math.sin(math.pi*ph)))-BT[i]*h*.45)
        poly=np.array(top+[BP[i] for i in ii[::-1]]); rl=[np.array([BP[i]+BN[i]*BR[i]*.7,BP[i]+BN[i]*(BR[i]+rh[i])-BT[i]*rh[i]*.45]) for i in rays]
        membrane(C,poly,rl,c,BP[idx(.5)],amb=.4,veins=False,billow=5,fold=0,paint=lambda b,d:mix(b,light_,(.35*np.exp(-d['de']/5))[...,None]))
        CT+=[lin([r[0],(r[0]+r[1])/2+A(.3,0),r[1]],[2.4,1.6,.5],6,m=3,k=[3,1],z=[-7,-4]) for r in rl]
    # tail end
    T0,td,tn=BP[0],-BT[0],BN[0]; tl=F['tail']
    if tl=='spade':
        P_=[T0-td*8,T0+td*6+tn*9,T0+td*18+tn*11,T0+td*46,T0+td*18-tn*11,T0+td*6-tn*9]; membrane(C,crom(P_+[P_[0]],8),[np.array([T0-td*8,T0+td*44])],{**c,'memb':mix(body,ho[1],.45),'memb2':body},T0-td*20,veins=False,billow=5,fold=.3); CT.append(lin([BP[14],T0+td*12,T0+td*42],[2.6,2.2,.3],8,m=3,k=[4,1],z=[2]))
    if tl=='barb':
        CT+=[lin([BP[22],T0+td*6,T0+td*22+tn*8],[5,9.5,6],12,m=1,k=[8,4],z=[1]),lin([T0+td*14+tn*5,T0+td*31+tn*17,T0+td*27+tn*42,T0+td*14+tn*56],[7.5,5.6,3,.3],12,m=4,k=[5,1],z=[2])]
    if tl=='sting': CT+=[lin([BP[24],T0+td*4,T0+td*18],[4.5,8.5,4.5],12,m=1,k=[8,3],z=[1]),lin([T0+td*12,T0+td*32+tn*3,T0+td*56+tn*12],[4.6,2.6,.3],12,m=4,k=[4,1],z=[1])]
    if tl=='ice':
        for a,h,w in((-1.25,30,4.2),(-.62,42,5),(0,50,5.6),(.62,42,5),(1.25,30,4.2)): CT.append(lin([T0-td*5,T0+td*h*.45*math.cos(a)+tn*h*.45*math.sin(a),T0+td*h*math.cos(a)+tn*h*math.sin(a)],[w,w*.72,.3],10,m=4,k=[3,1],z=[-2,1]))
    if tl=='fin':
        for s in(1,-1):
            e=[T0+td*34+tn*40*s,T0+td*42+tn*20*s,T0+td*27+tn*6*s]; ry=[quad(T0-td*6,x,4*s) for x in e]; P_=np.array(list(quad(BP[18],e[0],9*s))+list(q3(e[0],(e[0]+e[1])/2-td*7,e[1],10))+list(q3(e[1],(e[1]+e[2])/2-td*8,e[2],10))+[T0])
            membrane(C,P_,ry,c,T0,veins=False,billow=4,fold=.2,amb=.42); CT+=[lin(q[::8],[2.6,1.5,.4],6,m=3,k=[4,1],z=[-1]) for q in ry]
    if tl=='leaf': leafblade(C,BP[8],T0+td*54+tn*22,22,c,seed=9); CT.append(lin([BP[14],T0+td*20+tn*3,T0+td*50+tn*20],[2.8,1.8,.3],8,m=3,k=[4,1],z=[1]))
    # ---- near wing sits behind the back
    if kind!='bat': T1,fg1=blades(C,k,c,c,Sh,0,pose and pose['bn']),[]
    elif pose: T1,fg1=W_(pose['near'],0,7); nw=A(*pose['near']['w'])
    elif kind=='bat':
        ne,nw=Fw((474,226),(405,55)); T1,fg1=batwing(Sh+A(4,14),Fw((95,40),(35,215),(80,360),(205,440)),nw,ne,A(356,480),c,0,7)
    else: T1,fg1=blades(C,k,c,c,Sh,0),[]
    if F.get('web'): webs(h1,c,0)
    # ---- head
    horns_f,horns_n,fr=horns(k,F,ho); ears(C,k,F,c,light_)
    hm=5
    MU=k=='mud'
    HD=[lin([g(-34,0),g(-8,-5),g(20,-8),g(44,-6)],[24*HS,27.5*HS,25.5*HS,20.5*HS],12,m=hm,k=[22,8],z=[1,3],cell=5),
        lin([g(28,-8),g(52,-6),g(76,-3),g(96,-2),g(106,-2)] if MU else [g(28,-7),g(52,-6),g(80,-1),g(102,1),g(113,3)],[20*HS,18.6*HS,17*HS,16.4*HS,13.8*HS] if MU else [20.5*HS,19*HS,17*HS,15.6*HS,12.4*HS],12,m=hm,k=[12,5],z=[3,3],cell=4),
        lin([g(-10,24),g(20,30.5),g(56,30.5),g(84,28.5),g(101,26)],[17*HS,16*HS,14*HS,13.2*HS,11.6*HS] if MU else [17*HS,15.8*HS,13.4*HS,12.6*HS,11.2*HS],12,m=hm,k=[8,3],z=[1,1],cell=4),
        lin([g(97,24),g(101.5,26),g(101.5,30)],[10*HS,10*HS,9*HS],12,m=hm,k=[6,3],z=[1,1],cell=4),
        lin([g(-25,2),g(-19,21),g(0,30)],[16.5*HS,19*HS,14*HS],12,m=hm,k=[8,4],z=[7,9],cell=4.8),
        lin([g(-14,6),g(2,9),g(22,10)],[12*HS,15*HS,8*HS],10,m=hm,k=[9,7],z=[6,5],cell=4.6),
        lin([g(8,-20),g(26,-23),g(46,-19),g(62,-10)],[3.5,6.2,5.4,2.4],10,m=hm,k=[7,6],z=[9,10],cell=3.4),
        lin([g(30,2),g(44,4),g(62,2),g(84,4)],[2.5,4,3.6,1.6],10,m=hm,k=[7,7],z=[9,8],cell=3.2),
        lin([g(84,-14),g(95,-20),g(104,-22),g(112,-14)] if MU else [g(97,-9),g(105,-10),g(112,-5)],[4,9,10.5,7] if MU else [3.4,5.4,3.4],10,m=hm,k=[6,5],z=[5,5],cell=3)]
    for x,h in((66,5),(78,4.4),(89,3.8)): HD.append(lin([g(x,-7+(x-66)*.18),g(x-3,-13-h+(x-66)*.2)],[3,.5],m=4,k=[4,2],z=[-3,-3]))
    if k=='sand': HD.append(lin([g(103,-4),g(109,-17),g(119,-33)],[8,5,.4],12,m=4,k=[5,1],z=[8,8]))
    if k not in('silk','hive'):
        for j,(x,y,l) in enumerate(((-18,17,20),(-8,24,16),(-24,8,17))): HD.append(lin([g(x+6,y-3),g(x-l*.5,y+2),g(x-l,y+3+j)],[4.2,2.6,.3],8,m=4,k=[5,1],z=[2,3]))
    dec=lambda rgb,I:face(rgb,I,c,k,F,B,bk)
    LG=[pose[q][0] if pose else q0 for q,q0 in(('H1',[(405,462),(378,505),(348,543),(312,556),(272,574)]),('F1',[(566,408),(584,448),(604,481),(636,489),(672,494)]))]
    if pose and pose.get('extra'): CT+=pose['extra']
    solid(C,CT+[B]+T1+H1+F1+horns_f+HD+horns_n,c,mats(0),pattern=pattern(k,c),decal=dec,amb=.33)
    if k=='leaf':
        rr=np.random.RandomState(12); q=[(g(x,y),u) for x,y,u in[(rr.uniform(48,112),rr.uniform(-15,7),rr.uniform(1.7,3.1)) for _ in range(80)] if y>-17+(x-48)*.17 and np.hypot(x-106,y+1.5)>6]
        for L_ in LG:
            pp=crom(L_,12); pp=pp[len(pp)*2//3:]
            for i in range(34): p_=pp[min(len(pp)-1,int(rr.uniform(0,1)**.7*len(pp)))]; q.append((p_+A(rr.uniform(-11,11),rr.uniform(-9,12)),rr.uniform(1.7,3.)))
        gold(C,q)
    if F.get('lamps'):
        q=[(BP[i]+BN[i]*BR[i]*.14,np.interp(B['t'][i],[0,.3,.6,1],[2,3.6,4.6,3.2]),1.) for i in range(idx(.03),idx(.80),int(len(BP)*.021))]
        q+=[(BP[i]+BN[i]*BR[i]*.62,np.interp(B['t'][i],[0,.3,.6,1],[1.2,2,2.6,2]),.9) for i in range(idx(.2),idx(.97),int(len(BP)*.021))]
        q+=[(fg[int(u*39)],3.9-1.9*u,1.) for fg in fg1 for u in(.2,.32,.44,.56,.68,.8,.92)]
        if pose: q+=[(pt,3.8-1.4*i/6,1.) for L_ in(pose['H1'],pose['F1']) for i,pt in enumerate(crom(L_[0],8)[7::5])]
        else: q+=[(A(*x),r_,1.) for x,r_ in(((388,494),4),((368,522),3.8),((344,545),3.4),((318,554),3),((292,565),2.6),((580,440),3.8),((595,466),3.4),((616,484),3),((640,489),2.7),((660,492),2.4))]
        q+=[(g(x,y),r_,1.) for x,y,r_ in((-14,-6,3),(-2,-13,2.6),(4,6,3),(20,10,2.8),(36,7,2.4),(52,5,2.2),(68,5,2),(82,5,1.8),(94,4,1.5))]
        lamps(C,q,c); swirl(C,nw,[A(*t) for t in pose['near']['tips']] if pose else Fw((95,40),(35,215),(80,360),(205,440)),c)
    return C
def gold(C,q):
    al=C.a.copy(); keep=[]
    for p,s in q:
        if all(np.hypot(*(p-o))>s+t+.6 for o,t in keep): keep.append((p,s))
    X,Y=C.grid()
    for p,s in keep:
        x,y=C.px(p); x0,x1,y0,y1=int(x-8*C.S),int(x+8*C.S),int(y-8*C.S),int(y+8*C.S)
        if x0<0 or y0<0 or x1>=C.W or y1>=C.H: continue
        sl=np.s_[y0:y1,x0:x1]; e=np.hypot((X[sl]-p[0])/1.25,(Y[sl]-p[1]))/s; al_=al[sl]
        for m,col in((ss(1.38,1.18,e)*.75,'#5a3a0c'),(ss(1.08,.92,e),'#f2b72c'),(ss(.62,.3,np.hypot((X[sl]-p[0]+s*.35)/1.3,Y[sl]-p[1]+s*.35)/s)*.85,'#fff0a8')):
            m=(m*al_)[...,None]; C.rgb[sl]=C.rgb[sl]*(1-m)+hx(col)*m
def lamps(C,q,c):
    X,Y=C.grid(); core=np.zeros((C.H,C.W),np.float32); 
    for p,r,o in q:
        x,y=C.px(p); cv2.ellipse(core,(int(x*16),int(y*16)),(int(r*C.S*16*1.25),int(r*C.S*16*.85)),-25,0,360,float(o),-1,cv2.LINE_AA,4)
    ac=c['acc']; gl=G(core,5*C.S)*2.6+G(core,1.8*C.S)*.9; gl=np.clip(gl,0,1)*C.a*.62; C.rgb=1-(1-C.rgb)*(1-ac*gl[...,None]*C.a[...,None]); C.over(np.clip(mix(ac,np.ones(3,np.float32),(G(core,.8*C.S)**3)[...,None]*.75),0,1),core*C.a)
def swirl(C,Wr,tips,c):
    core=np.zeros((C.H,C.W),np.float32)
    for i in range(3):
        for t in(.5,.66,.82):
            a=Wr+(tips[i]-Wr)*t; b=Wr+(tips[i+1]-Wr)*t; m=(a+b)/2+(Wr-(a+b)/2)*.16; e=q3(a+(b-a)*.24,m,b-(b-a)*.26,24)
            for j,pt in enumerate(e[1::3]): x,y=C.px(pt); rr=(1.1+1.1*math.sin(math.pi*j/7))*C.S; cv2.ellipse(core,(int(x*16),int(y*16)),(int(rr*20),int(rr*13)),-25,0,360,.85,-1,cv2.LINE_AA,4)
    core=G(core,.5*C.S); gl=np.clip(G(core,5*C.S)*1.6,0,1)*C.a*.5; ac=c['acc']; C.rgb=1-(1-C.rgb)*(1-ac*gl[...,None]); C.over(np.broadcast_to(mix(ac,np.ones(3,np.float32),.25),C.rgb.shape),core*.85*C.a)
def wpaint(k,c,f,fing=(),C=None):
    def fn(b,d):
        n=d['nz']
        if k=='leaf':
            vm=np.zeros_like(d['X']); fs=[np.asarray(q) for q in fing[:-1]]
            for i,fg in enumerate(fs):
                m=len(fg)
                for q in (.36,.55,.74):
                    p=fg[int(q*(m-1))]; t=fg[min(int(q*(m-1))+1,m-1)]-fg[max(int(q*(m-1))-1,0)]; t=t/np.linalg.norm(t)
                    for o in(i-1,i+1):
                        if 0<=o<len(fs): h=min(int((q+.13)*(m-1)),m-1); e=mix(fg[h],fs[o][h],.45)
                        else: nn=A(-t[1],t[0]); s=np.sign(((p-fs[max(0,min(len(fs)-1,2*i-o))][int(q*(m-1))])*nn).sum()) or 1; e=p+nn*s*(18+24*q)+t*52
                        C.line(vm,q3(p,(p+e)/2-t*7,e,12),1.5-.5*q,1.)
            sm=G(vm,2.2*C.S); b=mix(b,c['deep'],(np.clip(sm*1.6-vm,0,1)*.30)[...,None]); b=mix(b,hx('#dcf09a'),(vm*.75)[...,None]); b=mix(b,hx('#dcf09a'),(np.exp(-d['db']/2.6)*.35)[...,None]); b=mix(b,hx('#3f8a3a'),(ss(16,2,d['de'])*.45)[...,None])
        if k=='night':
            r=np.random.RandomState(4); st=np.zeros_like(d['X']); sel=(d['de']>8); ys,xs=np.where(sel); 
            for i in r.randint(0,len(ys),230): cv2.circle(st,(int(xs[i]),int(ys[i])),int(r.choice([1,1,2,2,3])*d['X'].shape[1]/2160+.6),float(r.uniform(.4,1)),-1,cv2.LINE_AA)
            return 1-(1-b)*(1-np.clip(st+G(st,3)*1.3,0,1)[...,None]*hx('#e6e2ff')*.95)
        if k=='rain':
            b=b*0+hx('#2a56bd')      # one colour all over
        if k=='sky': b=mix(b,hx('#ffb545'),(ss(.5,1.1,d['rad'])*.45)[...,None])
        if k=='ice': b=mix(b,np.ones(3,np.float32),(ss(.4,1.,d['rad'])*.45)[...,None])
        if k=='sand': b=mix(b,hx('#a5662c'),(ss(.3,1.4,n[28])*.08)[...,None])
        if k=='mud': b=mix(b,hx('#c4541c'),(ss(.2,1.2,n[80]+.4*n[28])*.5)[...,None])
        return b
    return fn
def pattern(k,c):
    def fn(col,d):
        n,n2,u,v,t=d['n'],d['n2'],d['u'],d['v'],d['t']; X=lambda a:a[:,None]
        col=mix(col,c['deep'],X(ss(.5,2.2,n)*.06)); 
        if k=='rain':
            Yl,Bl=hx('#ffcb3a'),hx('#1f4bb0')
            if d['m']==0:       # dots all down the spine; the head and legs stay plain
                def dots(per,off,v0,rad,cc):
                    nonlocal col
                    q=np.hypot((np.mod(u/per+off,1)-.5)*per,(v-v0)*50); col=mix(col,cc,X(ss(rad+.9,rad-.4,q)))
                def loop(per,off,v0,am,w,cc):
                    nonlocal col
                    ph=2*np.pi*(u/per+off); q=np.abs((v-v0)*50-am*np.cos(ph))/np.sqrt(1+(am*2*np.pi/per*np.sin(ph))**2); col=mix(col,cc,X(ss(w+.7,w-.5,q)))
                Wt=hx('#fff0b8'); Pk=hx('#ff8fc0')
                loop(88.,0,.20,7.5,1.25,Bl); loop(88.,.5,.20,7.5,1.25,Yl)
                dots(44.,0,.20,3.9,Bl); dots(44.,0,.20,2.5,Yl); dots(44.,.5,.20,2.2,Wt)
                lx=(np.mod(u/44.,1)-.5)*44; ly=(v-.60)*50; rr=np.hypot(lx,ly); an=np.arctan2(ly,lx)
                bd=np.hypot(rr-15.2,(np.mod(an/(2*np.pi)*12,1)-.5)*2*np.pi/12*15.2); col=mix(col,Yl,X(ss(2.3,1.3,bd)))
                for q,cc in((11.6,Bl),(9.3,Yl),(6.6,Pk),(5.0,Bl),(2.4,Wt)): col=mix(col,cc,X(ss(q+.8,q-.4,rr)))
                dots(44.,.5,.72,3.2,Bl); dots(44.,.5,.72,1.7,Yl); dots(44.,.5,.48,3.2,Bl); dots(44.,.5,.48,1.7,Yl)
                dots(14.667,0,-.06,2.1,Bl)
        if k=='sky': col=mix(col,hx('#ff9a35'),X(ss(.4,1.6,-n2)*.4))
        if k=='leaf': col=mix(col,hx('#8a5a2c'),X(ss(.2,1.5,n2+.4*n)*.16))
        if k=='sand': col=mix(col,hx('#8a5426'),X(ss(.7,1.5,n)*.15))
        if k=='mud': col=mix(col,hx('#c9561d'),X(ss(.35,1.0,n2+.45*n)*.62)); col=mix(col,hx('#c08a45'),X(ss(.6,1.7,-n2+.3*n)*.35))
        if k=='silk': col=mix(col,hx('#9a5ce0'),X(ss(-.2,1.4,n2)*.65))
        if k=='night': col=mix(col,hx('#2a3f8a'),X(ss(.2,1.5,n2)*.45))
        if k=='ice': col=mix(col,hx('#7fb4dc'),X(ss(.3,1.5,n)*.4))
        if k=='sea': col=mix(col,hx('#17a39a'),X(ss(0,1.4,n2)*.5))
        return col
    return fn
def horns(k,F,ho):
    h=F['horn']; f=[];n=[]
    def H(pts,r,l,m=2,z=12): l.append(lin([g(*q) for q in pts],r,14,m=m,k=[7,2],z=[z*.3,z]))
    if h=='wavy':
        H([(2,-14),(-30,-26),(-66,-30),(-104,-44),(-136,-52),(-170,-74)],[10,8.6,7.2,5.4,3.4,.4],f,z=-6); H([(16,-16),(-14,-36),(-54,-46),(-92,-66),(-126,-78),(-158,-104),(-186,-112)],[11.5,10.4,8.8,7,5,3,.4],n)
    if h=='swept': H([(2,-12),(-32,-28),(-66,-32),(-96,-30)],[9.5,8,5,.4],f,z=-6); H([(18,-16),(-10,-38),(-46,-54),(-88,-60)],[11,9.6,6.4,.4],n)
    if h=='hook': H([(4,-13),(-22,-36),(-58,-46),(-92,-38)],[9,7.6,5,.4],f,z=-6); H([(20,-17),(0,-46),(-40,-66),(-84,-62)],[11,9.2,6,.4],n)
    if h=='curl': H([(14,-16),(-10,-38),(-42,-50),(-66,-38),(-66,-16),(-48,-8)],[10,9,7.4,5.6,3.6,.4],n)
    if h=='straight': H([(4,-14),(-44,-34),(-100,-52)],[8.5,6,.4],f,z=-6); H([(18,-17),(-28,-48),(-88,-84)],[10,7.4,.4],n)
    if h=='short': H([(18,-17),(-4,-36),(-32,-50)],[8,6,.4],n)
    if h=='wood':
        H([(2,-13),(-28,-28),(-60,-31),(-92,-44),(-122,-46)],[9.5,8.4,6.8,4.4,.5],f,z=-6); H([(16,-16),(-10,-38),(-46,-45),(-80,-64),(-112,-70),(-140,-88)],[12,10.8,8.8,6.4,4,.5],n)
    if h=='crown':
        for (x,y),a,l in(((22,-20),-2.05,46),((34,-20),-1.95,30),((-14,-8),-2.95,70),((-20,2),3.05,58),((-22,12),2.85,46),((-16,22),2.65,36),((10,-14),-2.25,70)): H([(x,y),(x+l*.5*math.cos(a),y+l*.5*math.sin(a)-2),(x+l*math.cos(a),y+l*math.sin(a))],[6,3.8,.35],n,z=2)
        for a,l in((-3.0,62),(-2.78,86),(-2.56,98),(-2.34,84),(-2.12,60)): H([(2,-6),(2+l*.5*math.cos(a),-6+l*.5*math.sin(a)-3),(2+l*math.cos(a),-6+l*math.sin(a))],[7.5,5,.35],n,z=4)
    if h=='antler':
        H([(12,-15),(-16,-40),(-44,-56),(-66,-84)],[8.5,7,5,.5],n); H([(-22,-44),(-30,-66),(-26,-88)],[5,3.6,.4],n); H([(-48,-60),(-72,-62),(-92,-74)],[4.4,3,.4],n); H([(-2,-30),(4,-50),(16,-68)],[4.6,3.2,.4],n)
    if h=='feeler':
        for q,l,z in(((( 14,-16),(12,-46),(-8,-76),(-42,-92),(-70,-86)),f,-4),(((26,-18),(32,-52),(20,-86),(-10,-110),(-40,-112)),n,8)): H(q,[(0,4.2),(.1,2.6),(.72,1.9),(.86,3.8),(.97,2.6),(1,.6)],l,m=4,z=z)
    return f,n,None
def ears(C,k,F,c,lt):
    if F['ear']=='none': return
    if F['ear']=='frill': tips=[(-60,-86),(-88,-52),(-98,-10),(-76,30),(-36,50)]; r0=(6,0)
    else: tips=[(-66,-20),(-62,8),(-40,28)]; r0=(4,4)
    a=g(*r0); P=[g(*q) for q in tips]; ry=[quad(a,q,-3) for q in P]; e=list(ry[0])
    for u,v in zip(P,P[1:]): mid=(u+v)/2; e+=list(q3(u,mid+(a-mid)*.42,v,14))
    global FR; membrane(C,np.array(e),ry,c,a,amb=.44,veins=F['ear']=='frill',billow=7,fold=.35,seed=6,paint=lambda b,d:mix(b,lt,(.4*np.exp(-d['de']/5))[...,None]))
    solid(C,[lin(q[::8],[3.4,2.2,.5],6,m=0,k=[4,1]) for q in ry],c,[dict(c=mix(c['memb'],c['deep'],.55),tex='skin',hi=c['light'],lo=c['deep'])],shadow=0)
def face(rgb,I,c,k,F,B,bk):
    x,y=loc(I['X'],I['Y']); near=(x>-40)&(x<130)&(np.abs(y)<60); X=lambda a:a[...,None]
    s=1.
    # mouth
    my=12.6+1.8*np.sin((x-20)/24.)-(ss(38,4,x))*4.5; inm=ss(4,14,x)*(1-ss(110,115,x)); d=y-my
    rgb=mix(rgb,c['deep']*.28,X(np.exp(-(d/1.25)**2)*inm*.95*near)); rgb=mix(rgb,c['deep']*.6,X(np.exp(-((d-3)/2.6)**2)*inm*.4*near)); rgb=mix(rgb,mix(c['body'],c['light'],.6),X(np.exp(-((d+2.7)/1.3)**2)*inm*.33*near))
    for tx,h in((50,5),(61,6.2),(72,5),(82,4.4),(92,6.4),(101,4.6)):
        ty=12.6+1.8*math.sin((tx-20)/24.); q=(y-ty+.6)/h; w=1.9*(1-q); a=np.clip((w-np.abs(x-tx+1.2*q))*2.2,0,1)*((q>0)&(q<1)); rgb=mix(rgb,mix(hx('#fffbe9'),hx('#b9a98a'),np.clip(q,0,1)[...,None]*.0+X(np.clip((x-tx)/3+.3,0,.6))),X(a))
    jl=np.stack([q3(A(-33,2),A(-35,38),A(-6,43),30),q3(A(-6,43),A(40,47),A(84,40),30)]).reshape(-1,2); sel=(x>-50)&(x<95)&(y>-10)&(y<66); dj=np.full(x.shape,99.,np.float32); up=np.zeros(x.shape,np.float32)
    if sel.any(): d_,j_=cKDTree(jl).query(np.stack([x[sel],y[sel]],-1)); dj[sel]=d_; up[sel]=np.clip(1-np.abs(j_-26)/34.,0,1)**.7; 
    ins=(np.hypot(x-(-6),y-12)<31)|(x>-4)
    rgb=mix(rgb,c['deep']*.55,X(np.exp(-(dj/5.5)**2)*up*.5)); rgb=mix(rgb,c['deep']*.35,X(np.exp(-(dj/1.25)**2)*up*.95))
    mc=np.exp(-(((x+4)/13)**2+((y-13)/11)**2)**1.4); rgb=mix(rgb,mix(c['body'],c['light'],.5),X(mc*(.20 if k!='rain' else 0)))
    lm=lambda q:(q*A(.3,.59,.11).__class__([.3,.59,.11])).sum(-1,keepdims=True) if 0 else (q[...,:1]*.3+q[...,1:2]*.59+q[...,2:3]*.11)
    bl=hx('#f58a26') if k=='hive' else c['light']; wj=ss(29,37,y-2.0*np.sin(x/9.)*0-ss(60,100,x)*-3)*ss(-14,26,x)*(x<130)*(y<62)*(x>-40); sh_=np.clip(lm(rgb)/max(float(.3*c['body'][0]+.59*c['body'][1]+.11*c['body'][2]),.05),.35,1.12); rgb=mix(rgb,np.clip(bl*sh_,0,1),X(wj*.9))

    # nostril
    if k=='mud': y=y+15
    q=((x-106)*.9+(y+1.5)*.44)**2/16+((y+1.5)*.9-(x-106)*.44)**2/3.0; rgb=mix(rgb,c['deep']*.2,X(np.clip(1.5-q*1.2,0,1)*near))
    if k=='mud': y=y-15
    # eye
    ex,ey=41,-8.5; u=(x-ex)*.97+(y-ey)*.22; v=(y-ey)*.97-(x-ex)*.22; lidT=-6.2*(1-(u/11.5)**2)-.2*u*.4; lidB=4.6*(1-(u/11.5)**2); op=np.clip((v-lidT)*1.6,0,1)*np.clip((lidB-v)*1.6,0,1)*(np.abs(u)<11.5)
    sock=np.exp(-((u/15)**2+(v/9)**2)**1.5*1.); rgb=mix(rgb,c['deep']*.4,X(sock*.42*near))
    ir=np.hypot(u,v); ec=c['eye'] if k not in('sand','silk','hive','rain') else hx({'sand':'#2a1409','silk':'#ffe27a','hive':'#ff7a3a','rain':'#ffd84a'}[k])
    e=mix(mix(ec,np.ones(3,np.float32),.35),mix(ec,c['deep'],.62)*.8,X(ss(1,8.6,ir))); e=e*(1+.12*np.sin(np.arctan2(v,u)*26))[...,None]; e=mix(e,np.array([.03,.02,.03],np.float32),X(np.clip((1-(u/1.9)**2-(v/6)**2)*2.4,0,1) if k!='sand' else 0*u)); e=e*X(.5+.5*ss(-6,0,v))
    e=mix(e,np.ones(3,np.float32),X(np.clip(2.4-np.hypot(u-2.6,v+2.4)*1.25,0,1)*.95)); rgb=mix(rgb,e,X(op*near)); q=np.minimum(np.abs(v-lidT)*(.62),np.abs(lidB-v)); lid=np.clip(1.7-q*1.3,0,1)*(np.abs(u)<13)*(v>lidT-3)*(v<lidB+1.6); rgb=mix(rgb,c['deep']*.3,X(lid*.95*near)); brow=np.exp(-((v+11.5+.028*(u+3)**2*.6)/.8)**2)*ss(15,9,np.abs(u+1)); rgb=mix(rgb,c['deep']*.4,X(brow*.75*near))
    if F.get('gills'):
        for t_ in(.775,.81,.845,.88):
            i=int(t_*(len(B['P'])-1)); P,N,T,R=B['P'][i],B['N'][i],B['T'][i],B['R'][i]; a,b=P+N*R*.62,P-N*R*.62; e_=q3(a,(a+b)/2-T*13,b,60); d_,j=cKDTree(e_).query(np.stack([I['X'],I['Y']],-1)[(np.abs(I['X']-P[0])<50)&(np.abs(I['Y']-P[1])<50)]); m=(np.abs(I['X']-P[0])<50)&(np.abs(I['Y']-P[1])<50); f=np.sin(np.pi*np.clip(j/59,0,1))**.5
            full=np.zeros(x.shape,np.float32); w=((I['X']-P[0])*T[0]+(I['Y']-P[1])*T[1]); full[m]=np.clip(1.5-d_/2.1,0,1)*f; sh=np.zeros_like(full); sh[m]=np.exp(-d_/5)*f; rgb=mix(rgb,c['deep']*.5,X(sh*.55)); rgb=mix(rgb,c['deep']*.15,X(full)); L=np.roll(full,(int(1.*2),int(-3*len(x[0])/1080)),(0,1)); rgb=mix(rgb,c['light'],X(np.clip(L-full,0,1)*.6))
    return rgb
def bez(pts,n=14): return crom(list(pts)+[pts[0]],n)
def leafblade(C,a,b,w,c,seed=1,f=0,pal=None,amb=.42):
    a,b=A(*a),A(*b); d=b-a; L=np.linalg.norm(d); u=d/L; nn=A(u[1],-u[0]); q=lambda t,s:a+d*t+nn*s*w
    r=np.random.RandomState(seed); ts=np.linspace(0,1,70); pr=np.interp(ts,[0,.06,.2,.42,.64,.8,.9,.96,1],[.05,.3,.72,1,.78,.42,.17,.06,0]); bow=.10*np.sin(math.pi*ts)
    jag=1+.035*np.abs(np.sin(ts*math.pi*17)); up=[q(t,(p_*j*.95+bo)) for t,p_,j,bo in zip(ts,pr,jag,bow)]; dn=[q(t,(-p_*j+bo)) for t,p_,j,bo in zip(ts,pr,jag,bow)]
    mid=np.array([q(t,bo) for t,bo in zip(ts,bow)]); V=[mid]
    for t in np.linspace(.08,.86,9 if w>40 else 6):
        i=int(t*69)
        for s in(1,-1): t2=min(1,t+.17); V.append(quad(mid[i],q(t2,s*np.interp(t2,ts,pr)*.93+np.interp(t2,ts,bow)),-7*s*w/200,20))
    membrane(C,np.array(up+dn[::-1]),V,pal or c,a,amb=amb,seed=seed,billow=12*w/150+2,fold=.35,paint=lambda bb,dd:mix(bb,c['light'],(.35*np.exp(-dd['db']/2.5))[...,None]*.0+(.07*ss(.3,1.4,dd['nz'][28]))[...,None])); return V
def blades(C,k,c,pal,Sh,f,bs=None):
    root=Sh+(A(32,-4) if f else A(-4,26)); T=[]
    if k=='leaf':
        tip=A(985,60) if f else A(105,38); V=leafblade(C,root,tip,150 if f else 172,c,3+f,f,pal,.43)
        T.append(lin(V[0][::6],[(0,24),(.1,13),(.3,6.5),(1,.8)],8,m=1,k=[34,12,2],z=[0,5],cell=4.4)); T+=[lin(v[::4],[(0,2.8),(1,.6)],6,m=3,k=[4,1],z=[4,1]) for v in V[1:]]; return T
    specs=([(root,A(1008,92),205,.0)] if f else [(root+A(-30,14),A(60,292),175,1),(root,A(178,-10),232,0)]) if k=='silk' else ([(root,A(1010,84),112,0),(root+A(4,10),A(975,300),84,1)] if f else [(root+A(-30,14),A(40,262),92,1),(root,A(158,8),124,0)])
    if bs: specs=[(A(*a),A(*b),w,lo) for a,b,w,lo in bs]
    for a,b,w,lo in specs:
        d=b-a; L=np.linalg.norm(d); u=d/L; nn=A(u[1],-u[0]); nn=nn if nn[1]<0 else -nn; q=lambda t,s:a+d*t+nn*s*w
        if k=='silk': out=[q(0,.02),q(.2,.2),q(.5,.42),q(.82,.5),q(1.0,.34),q(1.03,.08),q(.95,-.2),q(.97,-.42),q(.82,-.62),q(.66,-.62),q(.52,-.8),q(.34,-.66),q(.14,-.3)]
        else: out=[q(0,.03),q(.25,.2),q(.6,.36),q(.9,.34),q(1.03,.08),q(.95,-.25),q(.74,-.5),q(.45,-.52),q(.18,-.28)]
        o=bez(out); ends=[q(1.0,.3),q(1.0,.02),q(.93,-.3),q(.8,-.55),q(.55,-.72),q(.32,-.56)] if k=='silk' else [q(.98,.22),q(1.0,-.02),q(.86,-.32),q(.62,-.46),q(.36,-.42)]
        V=[quad(q(.03,0),e,(14-6*i)*(-1 if not f else 1)*L/400) for i,e in enumerate(ends)]; lead=o[8:int(len(o)*(.36 if k=='silk' else .42))]
        cross=[]; 
        for i,(v1,v2) in enumerate(zip(V,V[1:])):
            for s in((.5,.74) if k=='silk' else (.34,.5,.66,.82)): 
                e1,e2=v1[int(s*39)],v2[int((s+(.05 if i%2 else -.04))*39)]; cross.append(quad(e1,e2,5,10))
        mg=np.zeros((C.H,C.W),np.float32)
        if k=='hive':
            for v in V: C.line(mg,v,1.5,1.)
            for v in cross: C.line(mg,v,1.0,.8)
        def pt(bb,dd,lo=lo):
            de,db=dd['de'],dd['db']
            if k=='hive':
                bb=mix(bb,hx('#fff3cc'),(ss(2,30,de)*.6)[...,None]); bb=mix(bb,hx('#f09a30'),(ss(20,2,de)*.45)[...,None]); return mix(bb,hx('#fffbe8'),(mg*.75)[...,None])
            e=hx('#4a2c98'); n=dd['nz']; q_=de-.55*np.clip(db,0,22); K=L/400; B_=lambda a,b_,w=1.6:(ss(a-w,a+w,q_)*ss(b_+w,b_-w,q_))[...,None]
            rr_=dd['rad']+.004*np.clip(db,0,26); bb=mix(bb,hx('#ffc6de'),(ss(.62,.05,rr_))[...,None]*.6)
            vein=np.exp(-db/2.4); cell=ss(3.2,5.2,db)
            bb=mix(bb,hx('#7b4fd0'),(ss(62*K,16*K,q_)*.75)[...,None])                       # soft purple toward the edge
            bb=mix(bb,hx('#ffd86a'),B_(20*K,34*K)*cell[...,None]*.95); bb=mix(bb,hx('#ff8a5c'),B_(29*K,34*K,2.4)*cell[...,None]*.8)  # yellow scallops
            bb=mix(bb,hx('#58b4f2'),B_(44*K,52*K)*cell[...,None]*.9)                       # blue scallops
            bb=mix(bb,hx('#d9408f'),B_(66*K,71*K,1.4)*cell[...,None]*.6)
            pet=ss(6,9,db)*ss(.22,.27,rr_)*ss(.44+.006*np.clip(db,0,14),.40+.006*np.clip(db,0,14),rr_); ring=ss(3.4,5.4,db)*ss(.195,.235,rr_)*ss(.475+.006*np.clip(db,0,14),.44+.006*np.clip(db,0,14),rr_)*(q_>74*K)
            bb=mix(bb,e,(ring*.8)[...,None]); bb=mix(bb,mix(hx('#fff0a8'),hx('#ff9c4a'),ss(.25,.45,rr_)[...,None]),(pet*(q_>74*K))[...,None])
            bb=mix(bb,e,(ss(13*K,9*K,q_)*.96)[...,None])                                 # dark edge
            sp=np.zeros_like(de); ct=C.poly(o); cn=cv2.findContours((ct>.5).astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)[0][0][:,0].astype(float); cn=np.stack([G(cn[:,i:i+1],2*C.S)[:,0] for i in(0,1)],1); st=np.r_[0,np.cumsum(np.hypot(*np.diff(cn,axis=0).T))]; ra=np.hypot(*(cn-C.px(a)).T)/(L*C.S)
            u_=0; 
            while u_<st[-1]:
                i=int(np.searchsorted(st,u_)); i=min(i,len(cn)-1)
                if ra[i]>.42:
                    t_=cn[(i+6)%len(cn)]-cn[i-6]; t_=t_/(np.linalg.norm(t_)+1e-6); m_=A(-t_[1],t_[0]); p_=cn[i]+m_*7*K*C.S; xi,yi=int(np.clip(p_[0],0,C.W-1)),int(np.clip(p_[1],0,C.H-1))
                    if ct[yi,xi]<.5: p_=cn[i]-m_*7*K*C.S
                    cv2.circle(sp,(int(p_[0]*16),int(p_[1]*16)),int(2.7*K*C.S*16),1.,-1,cv2.LINE_AA,4)
                u_+=13*K*C.S
            bb=mix(bb,hx('#fff6e0'),sp[...,None]); return mix(bb,e,(vein*.85)[...,None])
        membrane(C,o,(V+cross[1::2]+[lead]) if k=='silk' else [lead],pal,a,amb=.47,seed=4+int(lo),billow=5 if k=='silk' else 4,fold=.35 if k=='silk' else .15,veins=False,paint=pt,alpha=1. if k=='silk' else .84)
        T.append(lin([a,a+(lead[20]-a)*.5]+list(lead[20::8]),[(0,22),(.1,13),(.25,7.5),(.55,4.6),(1,1.5)],8,m=1,k=[34,12,3],z=[0,4],cell=4.4))
        if k=='silk': T+=[lin(v[::6],[(0,7),(.15,3.),(1,.6)],8,m=3,k=[14,3,1],z=[0,4]) for v in V]
    return T
def save(C,fn,w,q=88,crop=None):
    rgb=np.where(C.a[...,None]>1e-3,C.rgb/np.maximum(C.a,1e-3)[...,None],0); im=np.dstack([np.clip(rgb,0,1),C.a])
    if crop: x,y,cw,ch=crop; i=C.px((x,y)).astype(int); pad=np.zeros((int(ch*C.S),int(cw*C.S),4),np.float32); y0,x0=max(i[1],0),max(i[0],0); s=im[y0:i[1]+pad.shape[0],x0:i[0]+pad.shape[1]]; pad[y0-i[1]:y0-i[1]+s.shape[0],x0-i[0]:x0-i[0]+s.shape[1]]=s; im=pad
    im[...,:3]*=im[...,3:]; h=round(im.shape[0]*w/im.shape[1]); o=cv2.resize(im,(w,h),interpolation=cv2.INTER_AREA); o[...,:3]/=np.maximum(o[...,3:],1e-3)
    from PIL import Image; Image.fromarray((np.clip(o,0,1)*255+.5).astype(np.uint8)).save(fn,quality=q,method=4) if fn.endswith('webp') else Image.fromarray((np.clip(o,0,1)*255+.5).astype(np.uint8)).save(fn)
if __name__=='__main__':
    S=float(sys.argv[2]); 
    for k in sys.argv[1].split(','):
        t=time.time(); vb=(-115,-180,1290,884) if k=='sky' else (-30,-80,1080,740); C=make(k,S,vb); save(C,f'r/{k}.png',int(vb[2]*min(S,1.6))); print(k,round(time.time()-t,1),flush=True)
