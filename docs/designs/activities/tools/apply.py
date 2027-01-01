import json,re
B='';P='pages/' # run from docs/designs/activities
D=json.load(open(B+'dragons.json'));I={d['n']:d for d in D}
EX={'D':'Darkstalker','S':'Dragonslayer','W':'Winglets'};n0=sum(1 for d in D if d.get('ok'))
import os
for ln in (open('updates.txt') if os.path.exists('updates.txt') else []):
    w=ln.strip().rsplit('|',1); f=w[0].split()
    if not f: continue
    if '=' in ln: name,rest=ln.strip().split('=');f=[name]+rest.split()
    d=I[f[0]];g,b,y=f[1:4]
    d['g']={'m':'male','f':'female'}.get(g,'?');d['y']={'Y':'Yes','N':'No'}.get(y,'?')
    third=d['c']!='Pyrrhia'
    if b in EX: d.update(b=EX[b],a='Extra books',x={'Darkstalker':'d','Dragonslayer':'s','Winglets':'w'}[EX[b]],k=11 if third else 0)
    elif b!='?':
        b=int(b);d.update(b=b,a='Arc %d'%-(-b//5),k=max(b,11) if third else b);d.pop('x',None)
    if len(f)>4: d['p']=' '.join(f[4:])
    elif d['p']=='?': d['p']='None'
    if len(w)>1:
        st=w[1].strip(); d['s']={'A':'alive','X':'dead'}.get(st) or int(st)
    d['ok']=1
json.dump(D,open(B+'dragons.json','w'),indent=0,ensure_ascii=False)
full=lambda d:'?' not in [str(d[k]) for k in 'tgryspbac']
print('looked up',n0,'->',sum(1 for d in D if d.get('ok')),'complete',sum(map(full,D)))
s=open(P+'Main.dc.html').read();i=s.index('const DRAGONS = ');j=s.index('const HEADS')
s=s[:i]+'const DRAGONS = '+json.dumps([{k:v for k,v in d.items() if k!='ok'} for d in D],separators=(',',':'),ensure_ascii=False).replace('},{"n"','},\n{"n"')+';\n'+s[j:]
open(P+'Main.dc.html','w').write(s);k=s.index('// Dragon facts');pass
st=lambda d:('%s until book %d, then: '%(d['l']['status'][1].capitalize(),d['l']['status'][0]) if d.get('l',{}).get('status') else '')+fate(d)+(' ('+d['note']+')' if d.get('note') else '')
fate=lambda d:'Dies in %d'%d['s'] if isinstance(d['s'],int) else {'alive':'Alive','dead':'Dead','was never born':'Was never born','was never a real dragon':'Was never a real dragon'}.get(d['s'],'?')
bk=lambda d:d['b'] if d['b']!='?' else ('?' if d['a']=='?' else d['a'])
row=lambda d:f'<tr><th scope="row">{d["n"]}</th>'+''.join(f'<td>{v}</td>' for v in [d['t'],d['g'],bk(d),role(d),d['y'],d['p'],st(d),'Yes' if d.get('ok') else 'Not yet'])+'</tr>\n'
role=lambda d:('%s until book %d, then '%(d['l']['role'][1],d['l']['role'][0]) if d.get('l',{}).get('role') else '')+d['r']+(' (main books only: '+', '.join(f'{x[1]} from {x[0]}' for x in d['m']['r'])+')' if 'm' in d else '')
c=0
for fn in('DragonFacts.dc.html','DragonFacts2.dc.html'):
    t=open(P+fn).read()
    def sub(m):
        global c;c+=1;return row(I[m[1]])
    t=re.sub(r'<tr><th scope="row">(.*?)</th>.*?</tr>\n',sub,t,flags=re.S);open(P+fn,'w').write(t)
assert c==len(D)
