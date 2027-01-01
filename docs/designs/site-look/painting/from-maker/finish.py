import json
from PIL import Image
O='/tmp/mk/w/o/';A='/tmp/mk/w/art/'
K='sky sea rain sand mud ice night silk hive leaf'.split()
def L(f): d=json.load(open(O+f+'.json')); return Image.frombytes('RGBA',(d['w'],d['h']),open(O+f+'.rgba','rb').read())
for k in K:
    L('fly-'+k).save(A+f'big-dragon-{k}.webp',quality=86,method=6); L('H-'+k).save(A+f'big-head-{k}.webp',quality=86,method=6); L('h-'+k).save(A+f'head-{k}.webp',quality=86,method=6)
L('skyfull').save(A+'big-skyfull.webp',quality=86,method=6)
for k in 'sky sea rain sand mud ice night leaf'.split():
    old=Image.open(f'/tmp/mk/src/art/tile-{k}.webp').convert('RGB'); bg=Image.new('RGBA',(528,528),old.getpixel((172,172))+(255,)); bg.alpha_composite(L('tile-'+k)); bg.convert('RGB').resize((176,176),Image.LANCZOS).save(A+f'tile-{k}.webp',quality=90,method=6)
