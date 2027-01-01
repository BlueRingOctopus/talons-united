from dragon import *
import re,sys
def headsvg(c,x,y,rot,s,horn='swept',ear='fin'):
    g=dragon(dict(c=c,horn=horn,ear=ear)); i=g.rindex('<g transform="translate(772'); h=g[i:]; return re.sub(r'^<g transform="[^"]*">',f'<g transform="translate({x} {y}) rotate({rot}) scale({s})">',h)
EMB=dict(body='#d93a1f',deep='#6d1522',light='#ffb257',memb='#ff7a2f',memb2='#ec5520',acc='#ffd65a',eye='#ffe27a')
TEA=dict(body='#0f7fa8',deep='#063a63',light='#7fe3d4',memb='#23b3b5',memb2='#1594a6',acc='#ffd65a',eye='#ffe27a')
def limb(h,k,a,c,s=1,claws=True):
    h,k,a=A(*h),A(*k),A(*a); o=bone(h,k,26*s,15*s,c['body'],-6)+bone(k,a,15*s,9*s,c['body'],5)+f'<circle cx="{f(k[0])}" cy="{f(k[1])}" r="{f(15*s)}" fill="{c["body"]}"/>'
    return o
def half(c,simple=False):
    """left-hand dragon, facing right"""
    sp=crom([(520,812),(440,800),(340,770),(262,700),(222,610),(212,520),(226,430),(238,350),(258,276),(306,232),(362,248)],16)
    n=len(sp);t=np.linspace(0,1,n); w=np.interp(t,[0,.12,.25,.38,.5,.6,.7,.82,.92,1],[2,10,22,40,52,50,38,27,24,24])
    d=np.gradient(sp,axis=0);d/=np.linalg.norm(d,axis=1)[:,None];N=np.stack([d[:,1],-d[:,0]],1); up=sp+N*w[:,None];dn=sp-N*w[:,None]
    back=""
    S=A(200,452); back+='' if simple else batwing(S,[A(176,88),A(44,142),A(-22,282),A(6,432)],A(134,222),A(124,346),A(176,590),c['memb'],c['memb2'],c['deep'],.2,c['acc'])
    o=""
    for i in range(8,n-8,99 if simple else 8):
        h=np.interp(t[i],[0,.3,.6,.85,1],[14,28,36,32,22]);b=up[i]-N[i]*5
        o+=path("M"+P(b-d[i]*10)+"Q"+P(b-d[i]*4+N[i]*h*.5)+" "+P(b+N[i]*h*1.1-d[i]*h*.75)+"Q"+P(b+d[i]*6+N[i]*h*.5)+" "+P(b+d[i]*12)+"Z",c['acc'])
    T=sp[0];td=-d[0];tn=N[0]; o+=path("M"+P(sp[4])+"Q"+P(T+tn*26-td*4)+" "+P(T+td*54)+"Q"+P(T-tn*26-td*4)+" "+P(sp[4])+"Z",c['acc'])
    o+=path(smooth(np.vstack([up[::3],[up[-1]],[dn[-1]],dn[::-3]])),c['body'])
    lo=sp-N*(w*.1)[:,None];bl=sp-N*(w*.5)[:,None]
    o+=path(poly(np.vstack([lo[6:n],dn[6:n][::-1]])),c['deep'],'opacity=".35"')
    ii=np.arange(int(n*.15),n); o+=path(poly(np.vstack([bl[ii],dn[ii][::-1]])),c['light'])
    for i in ii[3::5]: o+=f'<path d="M{P(bl[i])}L{P(dn[i])}" stroke="{c["deep"]}" stroke-opacity=".5" stroke-width="3"/>'
    o+=f'<path d="{smooth((up-N*3)[18:n:4],False)}" fill="none" stroke="{c["light"]}" stroke-width="4" opacity=".8" stroke-linecap="round"/>'
    # hind leg gripping the planet
    leg=limb((226,628),(318,640),(352,700),c,1.05)
    for a in((372,738),(392,716),(394,690)): leg+=bone(A(350,700),A(*a),8,1,c['acc'])
    arm=limb((236,440),(300,500),(352,462),c,.82)
    hand=""
    for y in(428,446,464): hand+=bone(A(346,456),A(388,y),8,1.5,c['acc'])
    return back,o+leg+headsvg(c,366,262,52,1.16,ear='none' if simple else 'fin'),arm,hand
def planet(sea='#2f86c9',sea2='#1f66a6',land='#7cc45a',land2='#58a344',rim='#bfe6ff'):
    cid='pc'
    o=f'<clipPath id="{cid}"><circle cx="500" cy="545" r="232"/></clipPath><circle cx="500" cy="545" r="232" fill="{sea}"/><g clip-path="url(#{cid})">'
    lands=[[(300,600),(350,575),(400,600),(455,590),(480,640),(440,680),(455,730),(400,760),(330,720)],[(560,610),(610,580),(660,600),(720,570),(760,620),(720,690),(650,700),(620,750),(570,720),(585,660)],[(400,350),(450,325),(520,338),(590,320),(640,350),(600,385),(500,390),(430,385)],[(500,690),(525,680),(540,705),(515,725)]]
    for l in lands:
        q=[A(*p) for p in l]; o+=path(smooth(q),land2)+path(smooth([p-A(6,8) for p in q]),land)
    o+=f'<path d="M500 313A232 232 0 0 1 500 777A290 290 0 0 0 640 545A290 290 0 0 0 500 313Z" fill="{sea2}" opacity=".0"/><path d="M700 380A232 232 0 0 1 330 705A250 250 0 0 0 700 380Z" fill="#0a2f55" opacity=".28"/></g>'
    return o+f'<path d="M318 430A212 212 0 0 1 470 336" fill="none" stroke="{rim}" stroke-width="9" stroke-linecap="round" opacity=".8"/>'
def scroll(paper='#fff3cf',edge='#e2b869',ink='#8a4a1c',rod='#8a4a1c'):
    o=path("M372 408Q436 440 500 418Q564 396 628 408L628 536Q564 524 500 546Q436 568 372 536Z",paper)
    o+=path("M372 408Q400 424 420 426L420 552Q396 548 372 536Z",edge,'opacity=".55"')+path("M628 408Q604 402 584 404L584 532Q606 531 628 536Z",edge,'opacity=".55"')
    for y,a in((452,150),(478,150),(504,96)): o+=f'<path d="M436 {y}Q468 {y+6} 500 {y-8}T{f(436+a-20)} {y-18 if a>100 else y-10}" fill="none" stroke="{ink}" stroke-width="7" stroke-linecap="round" opacity=".75"/>'
    for x in(364,636): o+=f'<rect x="{x-17}" y="396" width="34" height="154" rx="15" fill="{edge}"/><rect x="{x-17}" y="396" width="13" height="154" rx="6" fill="{paper}"/><rect x="{x-9}" y="380" width="18" height="18" rx="6" fill="{rod}"/><rect x="{x-9}" y="548" width="18" height="18" rx="6" fill="{rod}"/>'
    return o
def mark(simple=False):
    L=half(EMB,simple);R=half(TEA,simple);m=lambda s:f'<g transform="matrix(-1 0 0 1 1000 0)">{s}</g>'
    return L[0]+m(R[0])+planet()+L[1]+m(R[1])+L[2]+m(R[2])+scroll()+L[3]+m(R[3])

from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
F=TTFont('gg.ttf');GS=F.getGlyphSet();CM=F.getBestCmap();U=F['head'].unitsPerEm
def text(t,x,y,size,fill,center=True,track=0):
    k=size/U; adv=[GS[CM[ord(ch)]].width*k+track for ch in t]; W=sum(adv)-track; x0=x-W/2 if center else x; d=""
    for ch,a in zip(t,adv):
        p=SVGPathPen(GS,lambda v:f(v)); GS[CM[ord(ch)]].draw(TransformPen(p,(k,0,0,-k,x0,y))); d+=p.getCommands(); x0+=a
    return f'<path d="{d}" fill="{fill}"/>',W
X='xmlns="http://www.w3.org/2000/svg"'
def svg(vb,b): v=vb.split(); return f'<svg {X} viewBox="{vb}" width="{v[2]}" height="{v[3]}">{b}</svg>'
full=svg("-40 60 1080 800",mark())
small=svg("150 130 700 720",mark(True))
def stack(col): return svg("-40 60 1080 1010",mark()+text("Talons United",500,1010,190,col)[0])
def wide(col):
    t,W=text("Talons United",900,650,230,col,False); return svg(f"140 130 {int(790+W)} 720",mark(True)+t)
out={'logo-mark':full,'logo-small':small,'logo-stacked-dark':stack('#6d1522'),'logo-stacked-light':stack('#ffffff')}
if __name__=="__main__":
    for k,v in out.items(): open(f'art/{k}.svg','w').write(v); print(k,len(v))
    im=lambda n,w:f'<img src="art/{n}.svg" style="width:{w}px">'
    open('l.html','w').write(f'<body style="margin:0;background:#fff;display:flex;flex-wrap:wrap;gap:20px;align-items:center">{im("logo-stacked-dark",760)}<div style="background:#063a63;padding:20px">{im("logo-stacked-light",480)}</div>{im("logo-small",200)}{im("logo-small",64)}{im("logo-small",32)}{im("logo-mark",120)}<div style="background:#ff9a62;padding:14px">{im("logo-small",64)}</div>')
