import logo, logo10
from fontTools.ttLib import TTFont
F=TTFont('fonts/Almendra.ttf');logo.F=F;logo.GS=F.getGlyphSet();logo.CM=F.getBestCmap();logo.U=F['head'].unitsPerEm
W=logo.text("Talons United",500,945,100,'#000')[1]
for n,c in(('dark','#1c1342'),('light','#ffffff')):
    open(f'/home/user/tu/art/logo10-stacked-{n}.svg','w').write(logo10.mono3("-110 40 1220 950",c,logo10.comp(logo10.full),logo.text("Talons United",500,935,min(205,108000/W),c)[0]))
