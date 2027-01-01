# puts the props (branch, pool, loom, bear, moons ...) behind and in front of the maker's dragons
import sys,json; sys.path.insert(0,'/tmp/w')
import numpy as np, cv2
from PIL import Image
import poses,poses2
from real import Can
J=json.load(open('/tmp/mk/w/joints.json')); O='/tmp/mk/w/o/'; A='/tmp/mk/w/art/'
def rgba(f):
    d=json.load(open(O+f.replace('-back','')+'.json')); return np.frombuffer(open(O+f+'.rgba','rb').read(),np.uint8).reshape(d['h'],d['w'],4).astype(np.float32)/255
def over(C,im): a=im[...,3:]; C.rgb=im[...,:3]*a+C.rgb*(1-a); C.a=a[...,0]+C.a*(1-a[...,0])
def out(C,f,q=86):
    a=np.clip(C.a,0,1)[...,None]; rgb=np.clip(C.rgb/np.maximum(a,1e-3),0,1); Image.fromarray((np.concatenate([rgb,a],2)*255+.5).astype(np.uint8),'RGBA').save(A+f,quality=q,method=6)
def main(k):
    m=poses if k in poses.VB else poses2; p=m.POSE[k]; vb=J[k]['vb']; im=rgba('pose-'+k); C=Can(tuple(vb),1800/vb[2])
    C.H,C.W=im.shape[:2]; C=Can((vb[0],vb[1],vb[2],(im.shape[0]+.5)/(1800/vb[2])),1800/vb[2]); assert (C.H,C.W)==im.shape[:2],(C.H,C.W,im.shape)
    if k=='rain':
        s0=poses.solid; poses.solid=lambda C,t,c,mm,**q:None if mm and mm[0] is poses.TM else s0(C,t,c,mm,**q)
    if p.get('pre'): p['pre'](C)
    if k=='ice': over(C,rgba('pose-ice-back')); p['mid'](C)
    over(C,im)
    if p.get('post'): p['post'](C)
    out(C,f'pose-{k}.webp')
for k in sys.argv[1].split(','): main(k); print(k)
