from logo import *
INK='#1c1342'
def tube(pts,ts,ws):
    sp=crom(pts,16);n=len(sp);t=np.linspace(0,1,n);w=np.interp(t,ts,ws)
    d=np.gradient(sp,axis=0);d/=np.linalg.norm(d,axis=1)[:,None];N=np.stack([d[:,1],-d[:,0]],1)
    return sp,d,N,w,path(smooth(np.vstack([(sp+N*w[:,None])[::3],[(sp+N*w[:,None])[-1]],[(sp-N*w[:,None])[-1]],(sp-N*w[:,None])[::-3]])),'C')
def spikes(sp,d,N,w,a,b,step,h):
    o="";n=len(sp)
    for i in range(int(n*a),int(n*b),step):
        q=sp[i]+N[i]*(w[i]-6); o+=path("M"+P(q-d[i]*13)+"Q"+P(q+N[i]*h*.45-d[i]*8)+" "+P(q+N[i]*h-d[i]*h*.8)+"Q"+P(q+N[i]*h*.4+d[i]*4)+" "+P(q+d[i]*13)+"Z",'C')
    return o
# heads face right; origin = where the neck joins
def head(kind,x,y,rot,s):
    small_=s>1.2; mw=9 if small_ else 6.5
    if kind=='talk':
        # open, laughing mouth: the corner curls up into the cheek and the chin tips up
        o='<path d="M-34 24Q-40 -14 -8 -30Q14 -44 40 -44Q58 -44 70 -30Q92 -26 112 -30Q124 -42 138 -34Q150 -26 148 -12Q146 -5 138 -4Q120 10 96 11Q66 11 50 -7Q50 26 80 34Q100 39 122 28Q131 26 133 34Q132 48 112 56Q80 66 40 56Q10 50 -8 52Z" fill="C"/>'
        o+='<path d="M30 -40Q-10 -62 -44 -116Q-50 -60 -10 -20Z" fill="C"/><path d="M4 -34Q-46 -44 -92 -84Q-84 -30 -26 -2Z" fill="C"/>'
        o+='<path d="M116 -29Q128 -40 134 -59Q144 -44 144 -24Z" fill="C"/>'
    else:
        # closed mouth with a big smile line
        o='<path d="M-34 24Q-40 -14 -8 -30Q14 -44 40 -44Q58 -44 70 -30Q92 -26 112 -30Q124 -42 138 -34Q150 -26 148 -12Q147 0 141 6Q140 26 120 38Q86 52 40 48Q10 46 -8 52Z" fill="C"/>'
        o+='<path d="M30 -40Q-10 -62 -44 -116Q-50 -60 -10 -20Z" fill="C"/><path d="M4 -34Q-46 -44 -92 -84Q-84 -30 -26 -2Z" fill="C"/>'
        o+=f'<path d="M144 2Q122 22 92 22Q60 21 46 -4" fill="none" stroke="#000" stroke-width="{mw}" stroke-linecap="round"/>'
    # happy eye, curved like a smile turned over
    eye=f'<path d="M44 -20Q56 -35 70 -19" fill="none" stroke="#000" stroke-width="{mw*.9}" stroke-linecap="round"/>'
    if kind!='talk':
        # long tapering antennae, each ending in a slim teardrop; shorter and sturdier on the small mark
        small=s>1.2; ky=.66 if small else 1; kw=1.45 if small else 1
        for pts in([(42,-38),(35,-80),(44,-122),(70,-154),(104,-164)],[(56,-34),(60,-68),(78,-98),(106,-116),(138,-118)]):
            q=[(48+(a-48)*(.74 if small else 1),-36+(b+36)*ky) for a,b in pts]
            sp,d,N,w,b=tube(q,[0,.5,1],[5*kw,3*kw,2*kw]); e=sp[-1]; u=d[-1]; v=N[-1]; W=5.2*kw
            o+=b+path("M"+P(e-u*8)+"C"+P(e+u*6+v*W)+" "+P(e+u*20+v*W)+" "+P(e+u*28)+"C"+P(e+u*20-v*W)+" "+P(e+u*6-v*W)+" "+P(e-u*8)+"Z",'C')
    return f'<g transform="translate({x} {y}) rotate({rot}) scale({s})">{o}{eye}</g>'
def foot(x,y,s=1): return f'<path transform="translate({x} {y}) scale({s})" d="M-34 0Q-36 -30 0 -32Q26 -30 38 -16Q58 -14 66 0L46 -4L44 0L24 -5L20 0Z" fill="C"/>'
def full(kind):
    talk=kind=='talk'
    sp,d,N,w,b=tube([(0,524),(-44,518),(-76,566),(-58,648)] + [(14,722),(110,738),(206,690),(248,590),(272,490),(262,400),(254,330),(296,268)],[0,.1,.3,.45,.6,.72,.82,.92,1],[11,14,18,28,62,62,42,33,33]) if talk else tube([(-92,596),(-88,640),(-66,690),(-26,722),(30,738),(110,738),(206,690),(248,590),(272,490),(262,400),(254,330),(296,268)],[0,.1,.3,.45,.6,.72,.82,.92,1],[2,8,17,28,62,62,42,33,33])
    o=b+spikes(sp,d,N,w,.72 if talk else .9,.97,9,34)
    if talk:
        # scorpion tail: knobbly joints, a round bulb and a hooked barb
        for x,y,a,b2,rot in((-24,518,17,21,-6),(-62,540,20,17,-50),(-76,584,18,23,0)): o+=f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b2}" transform="rotate({rot} {x} {y})" fill="C"/>'
        o+='<ellipse cx="16" cy="532" rx="38" ry="32" transform="rotate(22 16 532)" fill="C"/>'
        o+=path("M34 506Q82 530 84 616Q68 576 30 560Z",'C')
    if talk: o+=batwing(A(236,492),[A(70,60),A(-46,150),A(-86,290),A(-20,420)],A(150,240),A(190,360),A(196,600),'C','C','C',.2,'C')
    else:
        # butterfly wings: big round front wing, small scalloped back wing, spots cut out
        w2='<path d="M290 486C170 462 60 428 -24 432C-88 438 -102 492 -62 524C-50 556 -14 552 2 574C26 604 60 588 74 584C140 580 204 552 290 516Z" fill="C"/>'
        w1='<path d="M290 480C250 350 150 110 -6 62C-84 42 -112 104 -96 176C-104 214 -92 246 -70 268C-68 310 -38 342 -4 352C24 396 110 440 290 500Z" fill="C" stroke="#000" stroke-width="14" stroke-linejoin="round"/>'
        for x,y,a,b2,q in((-44,118,24,17,40),(-54,186,17,13,20),(-36,248,17,13,10),(6,304,17,12,20),(62,190,44,25,52),(-34,482,18,14,0),(18,520,17,13,10),(76,528,16,11,-5)): w1+=f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b2}" transform="rotate({q} {x} {y})" fill="#000"/>'
        o=w2+w1+o
    o+='<ellipse cx="206" cy="672" rx="84" ry="76" fill="C"/>'+foot(258,750,1.1)
    o+=bone(A(288,470),A(330,632),36,20,'C',-6)+'<circle cx="330" cy="626" r="19" fill="C"/><ellipse cx="286" cy="470" rx="36" ry="52" fill="C"/>'+bone(A(330,622),A(338,740),20,14,'C',0)+foot(346,750,.9)
    if talk:
        o+=bone(A(296,476),A(392,528),30,15,'C',-4)+bone(A(388,532),A(428,458),15,10,'C',0)+'<circle cx="391" cy="529" r="15" fill="C"/>'
        for a in((402,414),(430,400),(458,416),(462,446)): o+=bone(A(428,462),A(*a),9,1,'C')
    return o+head(kind,304,262,2 if talk else 8,1.12)
def bust(kind):
    sp,d,N,w,b=tube([(420,585),(330,560),(262,495),(226,410),(232,318),(290,266)],[0,.25,.5,.8,1],[1,34,52,42,38])
    return b+spikes(sp,d,N,w,.4,.93,11,50)+head(kind,300,258,2 if kind=='talk' else 8,1.3)
def comp(f,g=1000):
    return f('talk')+f'<g transform="matrix(-1 0 0 1 {g} 0)">{f("listen")}</g>'
def mono3(vb,col,body,extra='',clip=''):
    x,y,w,h=map(float,vb.split()); body=body.replace('"C"','"#fff"')
    return f'<svg {X} viewBox="{vb}" width="{int(w)}" height="{int(h)}"><mask id="m" maskUnits="userSpaceOnUse" x="{x}" y="{y}" width="{w}" height="{h}"><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#000"/>{body}{clip}</mask><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{col}" mask="url(#m)"/>{extra}</svg>'
out={}
for n,c in(('dark',INK),('light','#ffffff')):
    out['logo10-stacked-'+n]=mono3("-110 40 1220 950",c,comp(full),text("Talons United",500,945,205,c)[0])
    out['logo10-small-'+n]=mono3("110 82 810 530",c,comp(bust,1030))
if __name__=="__main__":
    for k,v in out.items(): open(f'art/{k}.svg','w').write(v); print(k,len(v))
    im=lambda n,w:f'<img src="art/{n}.svg" style="width:{w}px">'
    open('l.html','w').write(f'<body style="margin:0;background:#fff;display:flex;flex-wrap:wrap;gap:20px;align-items:center">{im("logo10-stacked-dark",820)}<div style="background:#063a63;padding:20px">{im("logo10-stacked-light",420)}</div>{im("logo10-small-dark",400)}{im("logo10-small-dark",105)}{im("logo10-small-dark",56)}<div style="background:#ff9a62;padding:14px">{im("logo10-small-dark",105)}</div>')
