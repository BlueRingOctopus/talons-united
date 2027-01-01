import json,datetime
K="sky sea rain sand mud ice night silk hive leaf".split()
ids="""7ac8e2abf18464e1815fb7fb6b0668c8 255fdd28877242005c63128798d8d1aa f9b6f85b7a6dd2f18f6eea3ba9f420ec ce047f2cda2f4117fd61a09e478b4ca5 29afee3b7f5ef8f9ef36c3413d3e37ea 1f51cb81fd6eb6c4d9b02e27aa51fdcf 69b79eb3a65f22a7cc37bf2a6d71c8be 3e8ba0584d46e7628dca17d3a303ca69 cad0df798502a90fc9b51ffdf07b1c48 4dd187f1c0d1a6be6c154f7895b60c4f
3169b101cc14e05b3c78282f5d495d58 092a4b9d94c443c3cdd732f792fa604d d4b3ccf167f207f4cb3c4eca7ac697ba 7b9c7415ce44bdc3038af2547d2b3542 ffcc4e2467f6f7b286670b819787d83f c692c95db678cf7cb1de128eae673235 010266e77917a9582357674ea23c8b02 58eb2404998d08ecf702cc66a38f108a c8a951f17485ae19770f445806ca9700 eec47c5a60130e61345876aa08e2e5fc
450d8c472622dc971c7825b85b5c97dd 88405a3743365e06f9ce83a0a7cc45a2 78bf3bb0e51acc65961fb011953fdd02 4b320484f20ef8da5794182407757b04 7466726ffb6f06a363b0cf6e3c648311 60abc8f85acd04f06fd6871caaa7f586 7dec1849c62cd08235034c58e3408f68 af7ce430cfb77d025e23a805c0a94068 d310e20c2b654cb194c20622ecac25d3 a00629218e5f80740188c4e9fc22a813""".split()
assert len(ids)==30
D=dict(zip(K,ids[:10]));L=dict(zip(K,ids[10:20]));H=dict(zip(K,ids[20:]))
PIC=json.load(open('pics.json'))
SKYFULL=PIC['big-skyfull.webp']
_K="sky sea rain sand mud ice night silk hive leaf".split()
D.update({k:PIC[f'big-dragon-{k}.webp'] for k in _K});H.update({k:PIC[f'big-head-{k}.webp'] for k in _K})
# own scene for the tribe page: dragon picture, background, shape, words, where the numbers go
SCENE=dict(sea=(PIC['pose-sea.webp'],'2e9532136c84bf2169fb31c8c980643a','1120 / 800','A SeaWing swimming over a coral reef',[(35,21),(82,49),(54,54),(12,66)]),
 rain=(PIC['pose-rain.webp'],'f695cf2ea89e2b6944488c7d92388442','1100 / 1080','A RainWing hanging upside down from a jungle branch by its tail',[(88,45),(63,84),(54,55),(60,14)]),
 sand=(PIC['pose-sand.webp'],'b593f26821f3f839c555b7d4152fbd64','1230 / 790','A SandWing drinking from a small pool beside a cactus',[(28,29),(71,71),(41,54),(8,50)]),
 mud=(PIC['pose-mud.webp'],PIC['scene-mud.webp'],'1150 / 760','A MudWing standing on a muddy bank in a swamp',[(25,33),(77,31),(45,60),(12,89)]),
 ice=(PIC['pose-ice.webp'],PIC['scene-ice.webp'],'1204 / 960','An IceWing carrying a polar bear in its front claws over a snowy glacier',[(28,22),(76,33),(41,50),(8,61)]),
 night=(PIC['pose-night.webp'],PIC['scene-night.webp'],'1240 / 1045','A NightWing sitting on the ground at night, looking up at three moons',[(22,48),(66,31),(43,66),(17,91)]),
 silk=(PIC['pose-silk.webp'],PIC['scene-silk.webp'],'1200 / 880','A SilkWing sitting in a flower field, weaving at a loom',[(23,32),(57,29),(40,62),(14,90)]),
 hive=(PIC['pose-hive.webp'],PIC['scene-hive.webp'],'1110 / 770','A HiveWing flying low over a dry savannah',[(23,34),(83,74),(53,62),(13,37)]),
 leaf=(PIC['pose-leaf.webp'],PIC['scene-leaf.webp'],'1130 / 785','A LeafWing standing in the jungle near a small house made of leaves',[(34,27),(77,33),(45,61),(14,85)]))
# name, deep, ink on sky, bright, tint, sky, mid
C=dict(sky=("SkyWings","#6d1522","#5a0f1c","#ffd65a","#fff0e2","#ff9a62","#c03a26"),sea=("SeaWings","#063a63","#06304f","#c9ff8a","#e4f6f3","#7fd9dc","#0b6a8c"),rain=("RainWings","#5a125f","#4a0d50","#ffd84a","#e9f9ef","#8fe0c0","#b01e6a"),sand=("SandWings","#5e3212","#4b260c","#ffd98a","#fff5da","#ffd98a","#96591c"),mud=("MudWings","#40211a","#3a1c14","#f0c890","#f7ecd9","#d9b98f","#85492a"),ice=("IceWings","#1d4a7d","#143a66","#bfe6ff","#eaf6fd","#a9d8f5","#2b6cab"),night=("NightWings","#1c1342","#ffffff","#cfc7f5","#eeebfb","#5a3f94","#5a3f94"),silk=("SilkWings","#3a2a8a","#2c1f70","#ffe08a","#fff0f6","#ffb8d8","#9a3f9e"),hive=("HiveWings","#3a1c14","#3a1c14","#ffc94d","#fff4d2","#ffc94d","#a8450f"),leaf=("LeafWings","#173f26","#163a22","#c8ec7c","#f1f8df","#bfe39a","#3b7a2e"))
T={
'sky':("High mountain peaks","Big wings, hot tempers and the fastest flying around. SkyWings feel most at home where the air is thin.","Huge wings, made for speed and long flights.","We drew long horns with a little wave.","Red, orange and gold, like a sunset.","We drew it long and thin, with a plain tip.",[("Breathes fire","Most have strong flames. A few have far too much fire, or none."),("Flies fast","Few dragons can catch one in open sky."),("Loves heights","At ease on cliffs that make others dizzy.")]),
'sea':("Islands and deep water","SeaWings live between the waves and the shore. They can talk to each other in the dark, without making a sound.","Royal SeaWings have glowing swirls under theirs.","Gills on the neck, for breathing under water.","Blue and green. We drew glowing scales from nose to tail.","Strong and heavy, for pushing through the sea.",[("Breathes under water","Gills let a SeaWing stay down as long as it likes."),("Glows in the dark","Flashing stripes make a secret language."),("Sees in deep water","Dark water looks clear to a SeaWing.")]),
'rain':("Warm, wet rainforest","Easy to like and hard to spot. A RainWing can match a leaf, a flower or the sky behind it.","Bright wings that vanish when they need to.","Sharp fangs. We added a ruffle at the neck.","Any color at all. It changes with their mood. We drew ringed dots and looping lines down the back.","Curls around branches like an extra hand.",[("Changes color","Good for hiding, and for showing off."),("Shoots venom","A rare power, kept for real danger."),("Climbs anywhere","That curling tail keeps them safe in the treetops.")]),
'sand':("Hot, open desert","Tough, sharp and hard to surprise. SandWings can go a long time without water, and their tails keep others polite.","Pale wings that match the dunes.","Shiny black eyes and a forked black tongue. We added a small spike on the nose.","Pale yellow or white, the color of sand.","A curved barb at the tip. It is poisonous.",[("Poison tail","One look at the barb is often enough."),("Lasts without water","A dry week is nothing to a SandWing."),("Hides in sand","Lies flat and all but disappears.")]),
'mud':("Swamps and warm marshes","Loyal and strong. MudWings grow up in close groups of brothers and sisters, and they look after each other.","We drew them broad and strong.","Large and flat, with the nose holes on top. We drew the nose a little raised.","Brown and amber, thick as armor. We added dark orange.","We drew it thick, with a small point.",[("Very strong","Built for hard work and hard fights."),("Holds its breath","Can hide under mud for a long, long time."),("Fire when warm","A warm MudWing can breathe fire. A cold one can't.")]),
'ice':("Frozen land in the far north","Proud, careful and very cold. IceWings live where most dragons would freeze before breakfast.","Pale wings that shine like frost.","A forked blue tongue. We added lots of icy spikes.","White, silver and light blue.","As thin as a whip, with a bunch of icicles at the end.",[("Freezing breath","Turns what it touches to ice."),("Doesn't feel the cold","Snowstorms are just weather."),("Grips the ice","Ridged claws hold on where others slip.")]),
'night':("A secret place","Quiet, clever and full of secrets. NightWings like other tribes to wonder what they know.","Silver scales underneath, like stars at night.","A forked black tongue. We drew straight horns.","Black as midnight. We added some purple.","We drew it slim, with a pale tip.",[("Breathes fire","Bright flames from a dark dragon."),("Hides in the dark","A NightWing at midnight is almost invisible."),("Says it can see the future","Is it true? You'll have to read to find out.")]),
'silk':("The far continent, Pantala","Gentle and patient. SilkWings hatch without wings and grow them later, a little like butterflies.","Four huge wings, like a butterfly's. We made up the patterns.","Two long feelers that sense tiny movements.","Any color except black.","We drew it long, with a plain tip.",[("Spins silk","Threads come from the wrists."),("Grows wings later","Their wings come in when they are six."),("Feels the air","Feelers pick up what eyes miss.")]),
'hive':("Tall hives on Pantala","Bold colors and lots of surprises. No two HiveWings have quite the same powers.","Four clear wings. We drew them long and narrow.","We drew dark, curved horns and a sharp look.","Red, yellow or orange, always with some black.","Some have a stinger here. Ours has a plain tip.",[("Different powers","Each HiveWing gets its own mix."),("Stings","Some have stingers in their wrists."),("Nasty surprises","A few can spray acid, or let out an awful smell.")]),
'leaf':("Deep jungle on Pantala","Fierce friends of everything green. LeafWings remember what other tribes would like to forget.","A few lines run through them, like the veins on a leaf.","We drew long, wavy horns and gold scales on the nose.","Green and brown. We added gold scales on the feet.","We drew it long, with a plain tip.",[("Soaks up sunshine","Sunlight gives them energy."),("Great gardeners","They know how to help things grow."),("Leafspeak","A few have special power over plants.")]),
}
MORE={
'sky':[("Shades of sunset","Some are deep red. Others are orange, gold or even pink."),("Ready to fight","SkyWings are bold, and strong in a battle."),("Too hot to touch","Once in a while, one hatches with scales that burn.")],
'sea':[("No fire","Life under the waves means no flames."),("Webbed feet","Skin between the claws helps them swim fast."),("Big splash","One hard smack of the tail can start a wave.")],
'rain':[("No fire","They use venom and hiding instead of flames."),("Good at voices","RainWings can copy the calls of birds."),("Dark venom","It comes from the fangs, and it is black.")],
'sand':[("Breathes fire","The tail isn't the only thing to watch out for."),("Like a scorpion","The tail curls up, ready to sting."),("Desert colors","Pale scales are hard to see against the sand.")],
'mud':[("A bit of gold","Some have amber or gold scales underneath."),("One long breath","Some can stay under for about an hour."),("Hard to find","Brown scales and brown mud look a lot alike.")],
'ice':[("No fire","Their breath is cold, not hot."),("Bright light is fine","Sun on snow doesn't hurt their eyes."),("Snowy colors","Silver and pale blue blend in with the ice.")],
'night':[("Two looks","Dark on top, with silver specks under the wings."),("Keeps secrets","Other tribes don't know where NightWings live."),("Same tongue","SandWings have a forked black tongue too.")],
'silk':[("Good at weaving","SilkWings turn their silk into cloth and pictures."),("Never black","That's one way to tell them from HiveWings."),("Small at first","Young ones can't fly until their wings grow.")],
'hive':[("Always some black","Look for it mixed in with the bright scales."),("Venom","Some carry it in their teeth or claws."),("Can't move!","A few can make another dragon freeze in place.")],
'leaf':[("Careful in the jungle","Some plants there are dangerous. LeafWings know which ones."),("Hard to spot","Green and brown scales blend in with the trees."),("Knows plants","LeafWings take good care of growing things.")],
}
JS={}
for k in K:
    n,deep,ink,acc,tint,sky,mid=C[k]; t=T[k]
    JS[k]=dict(logo='/_blob/'+(PIC['logo10-small-light.svg'] if k=='night' else PIC['logo10-small-dark.svg']),id=k,name=n,one=n[:-1],deep=deep,ink=ink,acc=acc,tint=tint,sky=sky,mid=mid,btn=acc if k=='night' else deep,btnInk=deep if k=='night' else '#ffffff',dragon="/_blob/"+(SKYFULL if k=='sky' else D[k]),land="/_blob/"+L[k],landBg="url(/_blob/"+L[k]+")",home=t[0],intro=t[1],parts=[dict(n=i+1,where=w,text=x) for i,(w,x) in enumerate(zip(("Wings","Head","Scales","Tail"),t[2:6]))],powers=[dict(t=a,d=b) for a,b in t[6]],more=[dict(t=a,d=b) for a,b in MORE[k]])
for k in K:
    q=SCENE.get(k); JS[k].update(pose='/_blob/'+q[0] if q else JS[k]['dragon'],heroBg='url(/_blob/'+q[1]+')' if q else JS[k]['landBg'],spotBg='url(/_blob/'+q[1]+')' if q else 'none',ratio=q[2] if q else '1080 / 740')
DATA=json.dumps(JS,ensure_ascii=False,separators=(',',':'))
FONT='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&amp;family=Almendra:wght@700&amp;display=swap">'
CSS="""<style>
body{margin:0}
.tu a{color:inherit;text-underline-offset:4px}.tu a:hover{text-decoration-thickness:3px}@media (max-width:600px){.tu .rp{right:-66px !important}}.tu .two{display:flex;flex-wrap:wrap;gap:36px 64px;align-items:center}
.tu a:focus-visible,.tu button:focus-visible,.tu input:focus-visible,.tu textarea:focus-visible{outline:4px solid #fff;box-shadow:0 0 0 7px #1a0d14}
.tu button{font:inherit;cursor:pointer}
.tu .press{transition:transform .15s}.tu .press:hover{transform:translateY(-3px)}
.tu .heads{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:12px}
.tu .h7{grid-template-columns:repeat(7,minmax(0,1fr));gap:20px}.tu .nm{font-size:16px}.tu .hero{min-height:720px}.tu .heroart{position:absolute;right:-2%;top:92px;width:min(63%,980px)}.tu .brand{font-size:34px}.tu .tag{font-size:15px;padding:6px 12px}.tu nav{gap:0 16px;font-size:17px}
@media(max-width:820px){
.tu .heads{grid-template-columns:repeat(5,minmax(0,1fr));gap:10px 6px}
.tu .h7{grid-template-columns:repeat(4,minmax(0,1fr));gap:12px 8px}.tu .nm{font-size:13px;letter-spacing:-.35px}.tu .hero{min-height:max(800px,calc(440px + 80vw))}.tu .heroart{top:auto;bottom:30px;right:-7%;width:108%}
.tu nav{order:4;width:100%;gap:0 22px;font-size:16px}.tu header .brand{font-size:28px;order:1}.tu .signin{order:2}.tu .tag{order:3;margin-right:auto}.tu .tag{font-size:13px;padding:5px 9px}
}
@media(prefers-reduced-motion:reduce){.tu .press{transition:none}}
</style>"""
DISP="font-family: 'Almendra', Georgia, serif; font-weight: 700"
LOGO='<img src="{{t.logo}}" alt="" style="display: block; width: 100px; height: 66px; flex: none">'
LOGOW='<img src="/_blob/c80abd4751e55839e9a38b62368fc797" alt="" style="display: block; width: 100px; height: 66px; flex: none">'
WRAP="max-width: 1240px; margin: 0 auto; padding: 0 clamp(20px, 4vw, 48px); box-sizing: border-box"
def btn(label,href=None,kind="main",click=None):
    bg,fg=("{{t.btn}}","{{t.btnInk}}") if kind=="main" else ("{{t.acc}}","{{t.id2}}")
    st=f"display: inline-flex; align-items: center; min-height: 54px; padding: 0 26px; box-sizing: border-box; border: 0; border-radius: 4px 20px 4px 20px; background: {bg}; color: {fg if kind=='main' else '{{t.deep}}'}; font-weight: 700; font-size: 18px; text-decoration: none"
    return f'<a class="press" href="{href}" style="{st}">{label}</a>'
def head(here=''): return (f"""<header style="position: relative; z-index: 2; {WRAP}; padding-top: 20px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 20px; width: 100%">
<a class="brand" href="Main.dc.html" style="display: flex; align-items: center; gap: 10px; text-decoration: none; {DISP}; line-height: 1">{LOGO}Talons United</a>
<nav aria-label="Main" style="display: flex; flex-wrap: wrap; font-weight: 700">
<a href="More.dc.html#books" style="line-height: 44px">Books</a><a href="Tribes.dc.html" style="line-height: 44px">Tribes</a><a href="More.dc.html#maker" style="line-height: 44px">Dragon maker</a><a href="More.dc.html#art" style="line-height: 44px">Fan art</a><a href="Stories.dc.html" style="line-height: 44px">Stories</a><a href="Boards.dc.html" style="line-height: 44px">Boards</a>
</nav>
<span class="tag" style="font-weight: 700; border: 2px solid currentColor; border-radius: 4px 14px 4px 14px">Unofficial fan site</span>
<a class="signin press" href="SignIn.dc.html" style="display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 18px; border-radius: 4px 16px 4px 16px; background: {{{{t.btn}}}}; color: {{{{t.btnInk}}}}; font-weight: 700; font-size: 17px; text-decoration: none"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="currentColor"><circle cx="9" cy="5" r="4"></circle><path d="M1 17Q2 10 9 10Q16 10 17 17Z"></path></svg>Sign in</a>
</header>""").replace('More.dc.html#','#' if here=='More' else 'More.dc.html#')
FOOT=f"""<footer style="background: {{{{t.deep}}}}; color: #ffffff; padding: 56px 0 48px"><div style="{WRAP}; display: flex; flex-wrap: wrap; gap: 32px 64px; align-items: flex-start">
<div style="flex: 2 1 340px; display: flex; flex-direction: column; gap: 14px"><div style="display: flex; align-items: center; gap: 10px; {DISP}; font-size: 34px; line-height: 1; color: #ffffff">{LOGOW}Talons United</div>
<p style="margin: 0; font-size: 17px; line-height: 1.55; max-width: 60ch">This site is made by fans, for fans. It is not run or approved by Tui T. Sutherland or Scholastic. Wings of Fire belongs to them. All the dragons and words here are our own.</p></div>
<div style="flex: 1 1 200px; display: flex; flex-direction: column; font-size: 17px; font-weight: 700"><a href="Main.dc.html" style="line-height: 44px">For grown-ups</a><a href="Main.dc.html" style="line-height: 44px">Our rules</a><a href="Main.dc.html" style="line-height: 44px">How we keep you safe</a><a href="Feedback.dc.html" style="line-height: 44px">Tell us what you think</a></div>
</div></footer>"""
EXTRA=lambda q="Have you read any of these too?",hint='':f'''<fieldset style="margin: 0; padding: 0; border: 0; min-width: 0; display: flex; flex-direction: column; gap: 2px"><legend style="padding: 0; margin-bottom: 6px; font-weight: 700; font-size: 18px; line-height: 1.4">{q}</legend>{'<p style="margin: 0 0 4px; font-size: 16px; line-height: 1.45">'+hint+'</p>' if hint else ''}<sc-for list="{{{{extras}}}}" as="q" hint-placeholder-count="4"><label style="display: flex; gap: 12px; align-items: center; min-height: 44px; font-size: 18px; line-height: 1.3"><input type="checkbox" checked="{{{{q.on}}}}" onChange="{{{{q.set}}}}" style="flex: none; width: 26px; height: 26px; margin: 0; accent-color: {{{{t.deep}}}}">{{{{q.text}}}}</label></sc-for></fieldset>'''
EXJS="""extras: ['Darkstalker (Legends)', 'Dragonslayer (Legends)', 'The Winglets', 'A Guide to the Dragon World'].map((text) => ({ text, on: !!(this.state.ex || {})[text], set: () => this.setState({ ex: { ...this.state.ex, [text]: !(this.state.ex || {})[text] } }) }))"""
FAR=lambda ex='':f'''<label style="display: flex; flex-direction: column; gap: 8px; font-weight: 700; font-size: 18px{ex}">What's the last book you finished?<select value="{{{{far}}}}" onChange="{{{{setFar}}}}" style="font: inherit; font-weight: 400; font-size: 18px; min-height: 52px; padding: 0 14px; box-sizing: border-box; width: 100%; border: 3px solid {{{{t.deep}}}}; border-radius: 4px 16px 4px 16px; background: #ffffff; color: #24141c"><option value="0">I'm still on my first one</option>{"".join(f'<option value="{i}">Book {i}</option>' for i in range(1,17))}</select></label>{EXTRA()}'''
FIRST=[k for k in K if k not in ('silk','hive','leaf')]
def heads(handler=True): return """<div class="heads"><sc-for list="{{tribes}}" as="x" hint-placeholder-count="10"><button class="press" type="button" onClick="{{x.pick}}" aria-pressed="{{x.on}}" style="padding: 0; border: 0; background: none; color: #ffffff; display: flex; flex-direction: column; gap: 8px; align-items: stretch; text-align: center"><span style="position: relative; display: block; aspect-ratio: 1; overflow: hidden; border-radius: 6px 28px 6px 28px; background: {{x.sky}}; box-shadow: {{x.ring}}"><img src="{{x.dragon}}" alt="" style="position: absolute; display: block; width: 360%; max-width: none; left: -213%; top: -52%"></span><span class="nm" style="font-weight: 700; text-decoration: {{x.line}}; text-decoration-thickness: 3px; text-underline-offset: 5px">{{x.name}}</span></button></sc-for></div>"""
def page(title,body,logic,default,w,h,extra=""):
    props={"tribe":{"editor":"enum","options":K,"default":default,"tsType":"string"},"$preview":{"width":w,"height":h}}
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
{FONT}
{CSS}
</helmet>
<div class="tu" style="font-family: 'Atkinson Hyperlegible', Verdana, sans-serif; color: #24141c; background: #ffffff; overflow: hidden">
{body}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{json.dumps(props)}'>
const TRIBES = {DATA};
class Component extends DCLogic {{
{logic}
}}
</script>
</body>
</html>
"""
COMMON="""
  pickList() {
    const now = this.current();
    return Object.values(TRIBES).filter((x) => !['silk', 'hive', 'leaf'].includes(x.id)).map((x) => ({ ...x, on: x.id === now, ring: x.id === now ? '0 0 0 4px ' + TRIBES[now].deep + ', 0 0 0 8px ' + TRIBES[now].acc : 'none', line: x.id === now ? 'underline' : 'none', pick: () => this.setState({ tribe: x.id }) }));
  }"""
home=f"""<section class="hero" style="position: relative; overflow: hidden; color: {{{{t.ink}}}}; background: {{{{t.landBg}}}} center bottom / cover no-repeat {{{{t.sky}}}}">
{head("Main")}
<img class="heroart" src="{{{{t.dragon}}}}" alt="{{{{t.alt}}}}">
<div style="position: relative; {WRAP}; padding-top: clamp(20px, 5vw, 64px)"><div style="max-width: 440px; display: flex; flex-direction: column; gap: 20px; align-items: flex-start">
<h1 style="margin: 0; {DISP}; font-size: clamp(64px, 8.2vw, 112px); line-height: .88; white-space: nowrap">Meet the<br>dragons</h1>
<p style="margin: 0; font-size: 20px; line-height: 1.5; max-width: 24em">A fan guide to the dragons of Wings of Fire. Tap any tribe to see its colors fill the page.</p>
{btn("Explore the tribes","#tribes")}
</div></div>
</section>
<section id="tribes" style="background: {{{{t.deep}}}}; color: #ffffff; padding: 40px 0 48px"><div style="{WRAP}; display: flex; flex-direction: column; gap: 24px">
<h2 style="margin: 0; {DISP}; font-size: 42px; line-height: 1">Explore the tribes</h2>
{heads()}
<div style="display: flex; flex-wrap: wrap; gap: 16px 32px; align-items: center; justify-content: space-between"><p style="margin: 0; flex: 1 1 320px; font-size: 19px; line-height: 1.5; max-width: 62ch">{{{{t.intro}}}}</p>{btn("See the SeaWing page","Tribe.dc.html","alt")}</div>
</div></section>
<section id="books" style="background: {{{{t.tint}}}}; padding: 72px 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 32px">
<div style="display: flex; flex-wrap: wrap; gap: 12px 48px; align-items: flex-end; justify-content: space-between"><h2 style="margin: 0; {DISP}; font-size: clamp(42px, 5vw, 60px); line-height: .95; color: {{{{t.deep}}}}; flex: 0 1 auto">How far have you read?</h2><p style="margin: 0; flex: 0 1 460px; font-size: 18px; line-height: 1.5">Tap the last book you finished. We'll hide anything that gives away what comes next.</p></div>
<div style="display: flex; flex-wrap: wrap; gap: 32px 28px; align-items: flex-end">
<sc-for list="{{{{arcs}}}}" as="arc" hint-placeholder-count="4"><div style="display: flex; flex-direction: column; gap: 12px"><div style="display: flex; gap: 6px; align-items: flex-end; border-bottom: 10px solid {{{{t.deep}}}}"><sc-for list="{{{{arc.books}}}}" as="b" hint-placeholder-count="5"><button class="press" type="button" onClick="{{{{b.pick}}}}" aria-label="{{{{b.label}}}}" aria-pressed="{{{{b.read}}}}" style="width: 46px; height: {{{{b.h}}}}; padding: 14px 0; border: 3px solid {{{{b.edge}}}}; border-bottom: 0; border-radius: 4px 14px 0 0; background: {{{{b.bg}}}}; color: {{{{b.fg}}}}; display: flex; flex-direction: column; justify-content: space-between; align-items: center"><span style="font-weight: 700; font-size: 28px; line-height: 34px">{{{{b.n}}}}</span><svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="{{{{b.icon}}}}"></path></svg></button></sc-for></div><span style="font-size: 16px; font-weight: 700; max-width: 290px">{{{{arc.name}}}}</span></div></sc-for>
</div>
{EXTRA()}
<p aria-live="polite" style="margin: 0; font-size: 20px; line-height: 1.5"><strong>{{{{status}}}}</strong> {{{{shield}}}}</p>
</div></section>
<section id="maker" style="background: #ffffff; padding: 72px 0"><div style="{WRAP}; display: flex; flex-wrap: wrap; gap: 36px 56px; align-items: center">
<div style="flex: 1 1 520px; border-radius: 8px 64px 8px 64px; overflow: hidden; background: {{{{t.landBg}}}} center bottom / cover no-repeat {{{{t.sky}}}}; padding: 24px 24px 40px; box-sizing: border-box"><img src="{{{{t.dragon}}}}" alt="" style="display: block; width: 100%; aspect-ratio: 1080 / 740"></div>
<div style="flex: 1 1 320px; display: flex; flex-direction: column; gap: 18px; align-items: flex-start"><h2 style="margin: 0; {DISP}; font-size: clamp(42px, 5vw, 60px); line-height: .95; color: {{{{t.deep}}}}">Make your own dragon</h2><p style="margin: 0; font-size: 19px; line-height: 1.5">Pick a tribe, an age and a pose. Then choose the colors, patterns, wings, horns and tail. Give your dragon a name and save the picture to keep.</p><a class="press" href="https://claude.ai/artifact/GjAsvswtYrTeujPgLDCpDe" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; min-height: 54px; padding: 0 26px; border-radius: 4px 20px 4px 20px; background: {{{{t.deep}}}}; color: #ffffff; font-weight: 700; font-size: 18px; text-decoration: none">Start a dragon</a></div>
</div></section>
<section id="art" style="background: {{{{t.tint}}}}; padding: 72px 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 28px">
<div style="display: flex; flex-wrap: wrap; gap: 12px 48px; align-items: flex-end; justify-content: space-between"><h2 style="margin: 0; {DISP}; font-size: clamp(42px, 5vw, 60px); line-height: .95; color: {{{{t.deep}}}}">Fan art wall</h2><p style="margin: 0; flex: 0 1 460px; font-size: 18px; line-height: 1.5">Want your picture here? Ask a grown-up to send it in. We look at every picture before it goes up.</p></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 20px"><sc-for list="{{{{art}}}}" as="p" hint-placeholder-count="4"><figure style="margin: 0; display: flex; flex-direction: column; gap: 10px"><div style="height: 260px; position: relative; overflow: hidden; border-radius: 6px 36px 6px 36px; background: {{{{p.landBg}}}} {{{{p.pos}}}} / cover no-repeat"><img src="{{{{p.dragon}}}}" alt="{{{{p.alt}}}}" style="position: absolute; width: {{{{p.w}}}}; left: {{{{p.x}}}}; top: {{{{p.y}}}}; transform: {{{{p.turn}}}}"></div><figcaption style="font-size: 17px; font-weight: 700">{{{{p.title}}}}</figcaption></figure></sc-for></div>
<p style="margin: 0; font-size: 16px">These four are sample pictures. Real fan art will go here.</p>
</div></section>
{FOOT}"""
home=home.replace("{{t.id2}}","").replace('>See the SeaWing page<','>See the SeaWings page<')
homejs="""  state = { tribe: null, read: 5 };
  current() { return this.state.tribe ?? this.props.tribe ?? 'sky'; }"""+COMMON+"""
  renderVals() {
    const t = TRIBES[this.current()], read = this.state.read;
    const names = ['The Dragonet Prophecy','The Lost Heir','The Hidden Kingdom','The Dark Secret','The Brightest Night','Moon Rising','Winter Turning','Escaping Peril','Talons of Power','Darkness of Dragons','The Lost Continent','The Hive Queen','The Poison Jungle','The Dangerous Gift','The Flames of Hope','The Hybrid Prince'];
    const tall = [196, 178, 204, 186, 212];
    const book = (n) => { const r = n <= read; return { n, read: r, h: tall[n % 5] + 'px', bg: n === read ? t.acc : r ? t.deep : '#ffffff', fg: n === read ? t.deep : r ? '#ffffff' : t.deep, edge: t.deep, icon: r ? 'M3 11L8 16L17 5' : 'M5 9H15V17H5ZM7 9V6A3 3 0 0 1 13 6V9', label: 'Book ' + n + ', ' + names[n - 1], pick: () => this.setState({ read: n }) }; };
    const arc = (name, a, b) => ({ name, books: Array.from({ length: b - a + 1 }, (_, i) => book(a + i)) });
    const art = (id, title, w, x, y, pos, turn) => ({ ...TRIBES[id], title, w, x, y, pos, turn, alt: 'A ' + TRIBES[id].one + ' in flight' });
    return {
      t: { ...t, alt: 'A ' + t.one + ' in flight over its home' },
      tribes: this.pickList(),
      arcs: [arc('The Dragonet Prophecy', 1, 5), arc('The Jade Mountain Prophecy', 6, 10), arc('The Lost Continent Prophecy', 11, 15), arc('The Forgotten Isles Prophecy', 16, 16)],
      EXTRAS_,
      status: 'You finished book ' + read + ', ' + names[read - 1] + '.',
      shield: [read < 16 ? 'Spoilers from book ' + (read + 1) + ' on are hidden.' : '', EXHID].filter(Boolean).join(' ') || 'You are all caught up, so nothing is hidden.',
      art: [art('ice', 'First snow', '150%', '-52%', '4%', 'center bottom', 'none'), art(read < 11 ? 'sea' : 'hive', read < 11 ? 'Skimming the waves' : 'Buzzing home', '112%', '-8%', '6%', 'left bottom', 'scaleX(-1)'), art('night', 'Past the moon', '92%', '4%', '14%', '70% center', 'rotate(-8deg)'), art(read < 11 ? 'rain' : 'silk', read < 11 ? 'Rainbow flight' : 'New wings', '116%', '-10%', '6%', 'center bottom', 'none')],
    };
  }"""
homejs=homejs.replace("EXTRAS_",EXJS).replace("EXHID","""((h) => h.length ? 'Spoilers from ' + (h.length > 1 ? h.slice(0, -1).join(', ') + ' and ' + h[h.length - 1] : h[0]) + ' are hidden too.' : '')(['Darkstalker (Legends)', 'Dragonslayer (Legends)', 'The Winglets', 'A Guide to the Dragon World'].filter((x) => !(this.state.ex || {})[x]).map((x) => x.replace('The ', 'the ')))""")
def links(now): return ('<div class="heads">' if now not in FIRST else '<div class="heads h7">')+"".join(f'''<a class="press" href="{C[k][0]}.dc.html" {'aria-current="page"' if k==now else ''} style="color: #ffffff; display: flex; flex-direction: column; gap: 8px; text-align: center; text-decoration: none"><span style="position: relative; display: block; aspect-ratio: 1; overflow: hidden; border-radius: 6px 28px 6px 28px; background: {C[k][5]}; box-shadow: {'0 0 0 4px '+C[k][1]+', 0 0 0 8px '+C[k][3] if k==now else 'none'}"><img src="/_blob/{D[k]}" alt="" style="position: absolute; display: block; width: 360%; max-width: none; left: -213%; top: -52%"></span><span class="nm" style="font-weight: 700; text-decoration: {'underline' if k==now else 'none'}; text-decoration-thickness: 3px; text-underline-offset: 5px">{C[k][0]}</span></a>''' for k in (FIRST if now in FIRST else K))+'</div>'
SKYFIX="<style>.tu .hero .heroart{width:min(66%,1040px)}.tu .hero h1+p{max-width:19em !important}@media(max-width:820px){.tu .hero{min-height:850px}.tu .hero .heroart{width:118%;right:-9%}}</style>"
NIGHTFIX="<style>@media(max-width:820px){.tu .hero{background-position:8% bottom !important}}</style>"
POSEFIX=dict(sea="<style>.tu .hero .heroart{width:min(64%,1000px);top:104px}@media(max-width:820px){.tu .hero .heroart{top:auto;bottom:52px;width:106%;right:-2%}}</style>",
rain="<style>.tu .hero{min-height:840px}.tu .hero .heroart{width:min(56%,800px);right:1%;top:104px}@media(max-width:820px){.tu .hero{min-height:max(900px,calc(470px + 108vw))}.tu .hero .heroart{top:auto;bottom:24px;width:108%;right:-5%}}</style>",
sand="<style>.tu .hero .heroart{width:min(62%,1000px);right:0;top:auto;bottom:44px}@media(max-width:820px){.tu .hero .heroart{bottom:60px;width:103%;right:-1%}}</style>",
mud="<style>.tu .hero .heroart{width:min(66%,1040px);right:-1%;top:auto;bottom:44px}@media(max-width:820px){.tu .hero .heroart{bottom:56px;width:106%;right:-2%}}</style>",
ice="<style>.tu .hero{min-height:760px}.tu .hero .heroart{width:min(62%,960px);right:0;top:96px}@media(max-width:820px){.tu .hero{min-height:max(830px,calc(460px + 88vw))}.tu .hero .heroart{top:auto;bottom:34px;width:104%;right:-2%}}</style>",
night="<style>.tu .hero{min-height:800px}.tu .hero .heroart{width:min(60%,900px);right:1%;top:auto;bottom:34px}@media(max-width:820px){.tu .hero{min-height:max(850px,calc(470px + 90vw))}.tu .hero .heroart{bottom:44px;width:103%;right:-2%}}</style>",
silk="<style>.tu .hero{min-height:740px}.tu .hero .heroart{width:min(62%,960px);right:0;top:auto;bottom:40px}@media(max-width:820px){.tu .hero{min-height:max(810px,calc(450px + 84vw))}.tu .hero .heroart{bottom:48px;width:103%;right:-1%}}</style>",
hive="<style>.tu .hero .heroart{width:min(62%,980px);right:0;top:100px}@media(max-width:820px){.tu .hero .heroart{top:auto;bottom:90px;width:104%;right:-2%}}</style>",
leaf="<style>.tu .hero .heroart{width:min(66%,1040px);right:0;top:auto;bottom:40px}@media(max-width:820px){.tu .hero .heroart{bottom:52px;width:105%;right:-2%}}</style>")
tribe=f"""<section class="hero" style="position: relative; overflow: hidden; color: {{{{t.ink}}}}; background: {{{{t.heroBg}}}} center bottom / cover no-repeat {{{{t.sky}}}}">
{head()}
<img class="heroart" src="{{{{t.pose}}}}" alt="{{{{t.alt}}}}">
<div style="position: relative; {WRAP}; padding-top: clamp(20px, 5vw, 64px)"><div style="max-width: 470px; display: flex; flex-direction: column; gap: 18px">
<h1 style="margin: 0; {DISP}; font-size: clamp(56px, 7vw, 94px); line-height: .88; white-space: nowrap">{{{{t.name}}}}</h1>
<p style="margin: 0; font-size: 20px; line-height: 1.5; max-width: 22em">{{{{t.intro}}}}</p>
<p style="margin: 0; font-size: 18px; font-weight: 700">Home: {{{{t.home}}}}</p>
</div></div>
</section>
<section style="background: {{{{t.deep}}}}; color: #ffffff; padding: 72px 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 36px">
<h2 style="margin: 0; {DISP}; font-size: clamp(42px, 5vw, 60px); line-height: .95">What they can do</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 32px 48px"><sc-for list="{{{{t.powers}}}}" as="p" hint-placeholder-count="3"><div style="display: flex; flex-direction: column; gap: 10px; border-top: 6px solid {{{{t.acc}}}}; padding-top: 18px"><h3 style="margin: 0; {DISP}; font-size: 36px; line-height: 1; color: {{{{t.acc}}}}">{{{{p.t}}}}</h3><p style="margin: 0; font-size: 19px; line-height: 1.5">{{{{p.d}}}}</p></div></sc-for></div>
</div></section>
<section style="background: {{{{t.tint}}}}; padding: 72px 0"><div style="{WRAP}; display: flex; flex-wrap: wrap; gap: 36px 56px; align-items: center">
<div style="flex: 1 1 560px; min-width: 0; position: relative; background: {{{{t.spotBg}}}} center bottom / cover no-repeat; border-radius: 8px 64px 8px 64px"><img src="{{{{t.pose}}}}" alt="" style="display: block; width: 100%; aspect-ratio: {{{{t.ratio}}}}; border-radius: 8px 64px 8px 64px"><sc-for list="{{{{dots}}}}" as="d" hint-placeholder-count="4"><span aria-hidden="true" style="position: absolute; left: {{{{d.x}}}}; top: {{{{d.y}}}}; width: 40px; height: 40px; margin: -20px 0 0 -20px; border-radius: 50%; background: #ffffff; border: 4px solid {{{{t.deep}}}}; box-sizing: border-box; color: {{{{t.deep}}}}; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 18px">{{{{d.n}}}}</span></sc-for></div>
<div style="flex: 1 1 360px; display: flex; flex-direction: column; gap: 24px"><h2 style="margin: 0; {DISP}; font-size: clamp(42px, 5vw, 60px); line-height: .95; color: {{{{t.deep}}}}">{{{{spot}}}}</h2>
<ol style="margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 18px"><sc-for list="{{{{t.parts}}}}" as="p" hint-placeholder-count="4"><li style="display: flex; gap: 16px; align-items: flex-start"><span style="flex: none; width: 40px; height: 40px; border-radius: 50%; background: {{{{t.deep}}}}; color: #ffffff; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 18px">{{{{p.n}}}}</span><span style="font-size: 18px; line-height: 1.45"><strong style="display: block; font-size: 20px">{{{{p.where}}}}</strong>{{{{p.text}}}}</span></li></sc-for></ol></div>
</div></section>
<section style="background: #ffffff; padding: 72px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 32px; color: #24141c">
<h2 style="margin: 0; {DISP}; font-size: clamp(42px, 5vw, 60px); line-height: .95; color: {{{{t.deep}}}}">Good to know</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 24px"><sc-for list="{{{{t.more}}}}" as="p" hint-placeholder-count="3"><div style="background: {{{{t.tint}}}}; border-radius: 8px 40px 8px 40px; padding: 26px 28px; display: flex; flex-direction: column; gap: 10px"><h3 style="margin: 0; {DISP}; font-size: 32px; line-height: 1; color: {{{{t.deep}}}}">{{{{p.t}}}}</h3><p style="margin: 0; font-size: 19px; line-height: 1.5">{{{{p.d}}}}</p></div></sc-for></div>
</div></section>
<section style="background: #ffffff; padding: 72px 0"><div style="{WRAP}"><div style="background: {{{{t.mid}}}}; color: #ffffff; border-radius: 8px 64px 8px 64px; padding: clamp(28px, 5vw, 56px); display: flex; flex-wrap: wrap; gap: 24px 56px; align-items: center">
<svg aria-hidden="true" width="96" height="110" viewBox="0 0 96 110" style="flex: none"><path d="M48 2L92 18Q96 78 48 108Q0 78 4 18Z" fill="{{{{t.acc}}}}"></path><path d="M48 2L92 18Q96 78 48 108Z" fill="{{{{t.deep}}}}" opacity=".18"></path><path d="M30 48H66V76H30ZM37 48V38A11 11 0 0 1 59 38V48" fill="none" stroke="{{{{t.deep}}}}" stroke-width="7" stroke-linejoin="round"></path></svg>
<div style="flex: 1 1 380px; display: flex; flex-direction: column; gap: 10px"><h2 style="margin: 0; {DISP}; font-size: clamp(38px, 4.4vw, 52px); line-height: .95">{{{{lockTitle}}}}</h2><p aria-live="polite" style="margin: 0; font-size: 19px; line-height: 1.5; max-width: 56ch">{{{{lockText}}}}</p></div>
<button class="press" type="button" onClick="{{{{toggle}}}}" style="min-height: 54px; padding: 0 26px; border: 0; border-radius: 4px 20px 4px 20px; background: {{{{t.acc}}}}; color: {{{{t.deep}}}}; font-weight: 700; font-size: 18px">{{{{lockBtn}}}}</button>
</div></div></section>
<section style="background: {{{{t.deep}}}}; color: #ffffff; padding: 56px 0 16px"><div style="{WRAP}; display: flex; flex-direction: column; gap: 24px"><h2 style="margin: 0; {DISP}; font-size: 42px; line-height: 1">Meet another tribe</h2>
HEADLINKS
</div></section>
{FOOT}"""
SCJS=json.dumps({k:dict(alt=q[3],dots=[dict(n=i+1,x=f'{x}%',y=f'{y}%') for i,(x,y) in enumerate(q[4])]) for k,q in SCENE.items()})
tribejs="""  state = { tribe: null, open: false };
  current() { return this.state.tribe ?? this.props.tribe ?? 'sea'; }"""+COMMON+"""
  renderVals() {
    const SCENES = """+SCJS+""";
    const t = TRIBES[this.current()], open = this.state.open;
    return {
      t: { ...t, alt: SCENES[t.id] ? SCENES[t.id].alt : 'A' + (t.id === 'ice' ? 'n ' : ' ') + t.one + ' in flight over its home' },
      tribes: this.pickList(),
      spot: 'How to spot ' + (t.id === 'ice' ? 'an ' : 'a ') + t.one,
      dots: SCENES[t.id] ? SCENES[t.id].dots : t.id === 'sky' ? [{ n: 1, x: '28%', y: '41%' }, { n: 2, x: '70%', y: '33%' }, { n: 3, x: '46%', y: '67%' }, { n: 4, x: '16%', y: '89%' }] : [{ n: 1, x: '26%', y: '36%' }, { n: 2, x: '74%', y: '30%' }, { n: 3, x: '47%', y: '67%' }, { n: 4, x: '12%', y: '92%' }],
      lockTitle: open ? 'Story secrets' : 'Story secrets are locked',
      lockText: open ? 'The big story moments for this tribe will go here.' : 'This part gives away things that happen later in the books. Only open it if you are ready.',
      lockBtn: open ? 'Lock it again' : 'I\\'m ready, open it',
      toggle: () => this.setState({ open: !open }),
    };
  }"""

FIELD="width: 100%; box-sizing: border-box; min-height: 52px; padding: 0 16px; border: 3px solid {{t.deep}}; border-radius: 4px 14px 4px 14px; background: #ffffff; color: #24141c; font: inherit; font-size: 18px"
BIG="min-height: 54px; padding: 0 26px; border: 0; border-radius: 4px 20px 4px 20px; background: {{t.deep}}; color: #ffffff; font-weight: 700; font-size: 18px"
signin=f"""<section style="position: relative; overflow: hidden; color: {{{{t.ink}}}}; background: {{{{t.landBg}}}} center bottom / cover no-repeat {{{{t.sky}}}}; padding-bottom: 72px">
{head()}
<div class="two" style="{WRAP}; padding-top: 56px; align-items: flex-start">
<div style="flex: 1 1 400px; display: flex; flex-direction: column; gap: 20px"><h1 style="margin: 0; {DISP}; font-size: clamp(52px, 5.9vw, 78px); line-height: .95">{{{{title}}}}</h1><p style="margin: 0; font-size: 20px; line-height: 1.5; max-width: 26em">You can look around without an account. When you sign in, you can:</p><ul style="margin: 0; padding-left: 24px; font-size: 20px; line-height: 1.6"><li>Post your own fanfic</li><li>Join conversations on the message boards</li><li>See your quiz scores</li><li>Keep your place in the books</li><li>Save the dragons you make</li></ul><img src="{{{{t.dragon}}}}" alt="{{{{t.alt}}}}" style="display: block; width: 100%; aspect-ratio: 1080 / 740"></div>
<div style="flex: 1 1 400px; background: #ffffff; color: #24141c; border-radius: 8px 48px 8px 48px; padding: clamp(24px, 4vw, 44px); box-sizing: border-box; display: flex; flex-direction: column; gap: 24px">
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px"><sc-for list="{{{{tabs}}}}" as="b" hint-placeholder-count="2"><button type="button" onClick="{{{{b.pick}}}}" aria-pressed="{{{{b.on}}}}" style="min-height: 52px; padding: 6px 10px; border: 3px solid {{{{t.deep}}}}; border-radius: 4px 16px 4px 16px; background: {{{{b.bg}}}}; color: {{{{b.fg}}}}; font-weight: 700; font-size: 17px">{{{{b.text}}}}</button></sc-for></div>
<sc-if value="{{{{old}}}}" hint-placeholder-val="{{{{true}}}}"><div style="display: flex; flex-direction: column; gap: 20px"><label style="display: flex; flex-direction: column; gap: 8px; font-weight: 700; font-size: 18px">Your dragon name<input type="text" autocomplete="off" placeholder="Like Emberdrift" style="{FIELD}"></label><label style="display: flex; flex-direction: column; gap: 8px; font-weight: 700; font-size: 18px">Password<input type="password" autocomplete="off" style="{FIELD}"></label><button class="press" type="button" style="{BIG}">Sign in</button><p style="margin: 0; font-size: 17px; line-height: 1.5">Forgot your password? Ask the grown-up who set up your account.</p></div></sc-if>
<sc-if value="{{{{fresh}}}}" hint-placeholder-val="{{{{false}}}}"><div style="display: flex; flex-direction: column; gap: 20px"><h2 style="margin: 0; {DISP}; font-size: 40px; line-height: 1; color: {{{{t.deep}}}}">Go and get a grown-up</h2><p style="margin: 0; font-size: 18px; line-height: 1.5">A grown-up makes the account with you.</p>
{FAR()}
<fieldset style="margin: 0; padding: 0; border: 0; min-width: 0; display: flex; flex-direction: column; gap: 10px"><legend style="padding: 0; margin-bottom: 6px; font-weight: 700; font-size: 18px">Which tribe is your dragon?</legend><p style="margin: 0; font-size: 17px; line-height: 1.45">Pick one tribe, or two for a hybrid.</p>
<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(76px, 1fr)); gap: 14px 12px; padding: 8px 6px"><sc-for list="{{{{choices}}}}" as="x" hint-placeholder-count="7"><button class="press" type="button" onClick="{{{{x.pick}}}}" aria-pressed="{{{{x.on}}}}" style="padding: 0; border: 0; background: none; color: #24141c; display: flex; flex-direction: column; gap: 8px; align-items: stretch; text-align: center"><span style="position: relative; display: block; aspect-ratio: 1; overflow: hidden; border-radius: 6px 24px 6px 24px; background: {{{{x.sky}}}}; box-shadow: {{{{x.ring}}}}"><img src="{{{{x.dragon}}}}" alt="" style="position: absolute; display: block; width: 360%; max-width: none; left: -213%; top: -52%"></span><span style="font-size: 14px; font-weight: 700; letter-spacing: -.2px">{{{{x.name}}}}</span></button></sc-for></div>
<p aria-live="polite" style="margin: 0; padding: 12px 16px; border-radius: 4px 16px 4px 16px; background: {{{{t.tint}}}}; font-size: 17px; line-height: 1.45; font-weight: 700">{{{{picked}}}}</p></fieldset>
<div style="display: flex; flex-direction: column; gap: 10px"><label style="display: flex; flex-direction: column; gap: 8px; font-weight: 700; font-size: 18px">Your dragon name<input type="text" autocomplete="off" maxlength="20" value="{{{{name}}}}" onChange="{{{{setName}}}}" style="{FIELD}"></label><p style="margin: 0; font-size: 17px; line-height: 1.45">Make up a dragon name. <strong>Don't use your real name.</strong></p>
<sc-if value="{{{{taken}}}}" hint-placeholder-val="{{{{false}}}}"><p role="status" style="margin: 0; padding: 12px 16px; border-radius: 4px 16px 4px 16px; background: #ffe3dc; color: #7a1410; font-size: 17px; line-height: 1.45; font-weight: 700">Good name, but another fan has it. Change it a little, or try an idea.</p></sc-if>
<button class="press" type="button" onClick="{{{{shuffle}}}}" style="align-self: flex-start; min-height: 48px; padding: 0 20px; border: 3px solid {{{{t.deep}}}}; border-radius: 4px 16px 4px 16px; background: #ffffff; color: {{{{t.deep}}}}; font-weight: 700; font-size: 17px">{{{{ideaBtn}}}}</button>
<sc-if value="{{{{ideasOn}}}}" hint-placeholder-val="{{{{false}}}}"><div style="display: flex; flex-direction: column; gap: 10px"><p aria-live="polite" style="margin: 0; font-size: 17px; line-height: 1.45">{{{{ideaLine}}}}</p><div style="display: flex; flex-wrap: wrap; gap: 8px"><sc-for list="{{{{ideas}}}}" as="i" hint-placeholder-count="4"><button type="button" onClick="{{{{i.pick}}}}" aria-pressed="{{{{i.on}}}}" style="min-height: 46px; padding: 0 16px; border: 3px solid {{{{t.deep}}}}; border-radius: 4px 14px 4px 14px; background: {{{{i.bg}}}}; color: {{{{i.fg}}}}; font-weight: 700; font-size: 17px">{{{{i.text}}}}</button></sc-for></div></div></sc-if></div>
<button class="press" type="button" style="{BIG}">My grown-up is here</button></div></sc-if>
</div></div></section>
{FOOT}<div style="background: {{{{t.deep}}}}; height: 340px"></div>"""
signjs=("""  state = { fresh: true, picks: [], far: 0, name: '', n: 0 };
  current() { return this.state.picks[0] ?? this.props.tribe ?? 'sand'; }
  choose(id) {
    const now = this.state.picks;
    this.setState({ n: 0, picks: now.includes(id) ? now.filter((x) => x !== id) : now.length < 2 ? [...now, id] : [now[0], id] });
  }
  renderVals() {
    const { fresh, picks, far, name, n } = this.state, t = TRIBES[this.current()];
    const COLORS = {"sky": ["Copper", "Saffron", "Rust", "Tangerine"], "sea": ["Teal", "Seafoam", "Cobalt", "Aqua"], "rain": ["Magenta", "Turquoise", "Fuchsia", "Lime"], "sand": ["Cream", "Tan", "Khaki", "Wheat"], "mud": ["Sienna", "Mahogany", "Ginger", "Chestnut"], "ice": ["Pewter", "Azure", "Frost", "White"], "night": ["Ebony", "Plum", "Charcoal", "Midnight"], "silk": ["Lavender", "Mauve", "Lilac", "Cornflower"], "hive": ["Gold", "Amber", "Lemon", "Apricot"], "leaf": ["Jade", "Olive", "Emerald", "Sage"]};
    const NATURE = {"sky": ["Falcon", "Ibex", "Condor", "Juniper", "Swift", "Marmot", "Kite", "Edelweiss"], "sea": ["Seahorse", "Manatee", "Otter", "Seagrass", "Marlin", "Limpet", "Starfish", "Dolphin"], "rain": ["Toucan", "Gecko", "Macaw", "Ocelot", "Quetzal", "Banana", "Sloth", "Plantain"], "sand": ["Jackrabbit", "Sagebrush", "Roadrunner", "Yucca", "Gerbil", "Tumbleweed", "Caracal", "Jackal"], "mud": ["Bulrush", "Beaver", "Raccoon", "Sedge", "Muskrat", "Bittern", "Catfish", "Watercress"], "ice": ["Puffin", "Walrus", "Snowdrop", "Ptarmigan", "Muskox", "Seal", "Saxifrage", "Reindeer"], "night": ["Nightjar", "Badger", "Moonflower", "Owl", "Jackdaw", "Bat", "Hedgehog", "Jasmine"], "silk": ["Hairstreak", "Cosmos", "Milkweed", "Ringlet", "Heather", "Silkworm", "Bluebell", "Skipper"], "hive": ["Giraffe", "Acacia", "Ladybug", "Gazelle", "Buttercup", "Zebra", "Cheetah", "Baobab"], "leaf": ["Fern", "Tapir", "Moss", "Bamboo", "Clover", "Jaguar", "Aspen", "Monstera"]};
    const BOTH = {"sea+sky": ["Pelican", "Gannet", "Cormorant", "Petrel"], "rain+sky": ["Tiger Lily", "Marigold", "Hornbill", "Parakeet"], "sand+sky": ["Hoopoe", "Buzzard", "Sandgrouse", "Harrier"], "mud+sky": ["Heron", "Egret", "Stork", "Ibis"], "ice+sky": ["Gyrfalcon", "Skua", "Fulmar", "Tern"], "night+sky": ["Nighthawk", "Owlet", "Comet", "Eclipse"], "silk+sky": ["Swallow", "Skylark", "Swallowtail", "Thistledown"], "hive+sky": ["Oriole", "Goldfinch", "Hornet", "Tanager"], "leaf+sky": ["Woodpecker", "Greenfinch", "Redwood", "Rowan"], "rain+sea": ["Cucumber", "Rainbow", "Parrot", "Mandarin"], "sand+sea": ["Oyster", "Cove", "Sandpiper", "Driftwood"], "mud+sea": ["Puddle", "Mudskipper", "Crayfish", "Lungfish"], "ice+sea": ["Icefish", "Krill", "Iceberg", "Beluga"], "night+sea": ["Tidebringer", "Neptune", "Lanternfish", "Anglerfish"], "sea+silk": ["Butterflyfish", "Iris", "Angelfish", "Periwinkle"], "hive+sea": ["Clownfish", "Pufferfish", "Barnacle", "Sunfish"], "leaf+sea": ["Seaweed", "Eelgrass", "Samphire", "Algae"], "rain+sand": ["Pricklypear", "Skink", "Iguana", "Dragonfruit"], "mud+rain": ["Puddle", "Capybara", "Lotus", "Anaconda"], "ice+rain": ["Cockatoo", "Aquamarine", "Moonstone", "Prism"], "night+rain": ["Moonbow", "Bushbaby", "Amaranth", "Passionflower"], "rain+silk": ["Hummingbird", "Zinnia", "Petunia", "Begonia"], "hive+rain": ["Canary", "Sunflower", "Papaya", "Honeycreeper"], "leaf+rain": ["Treefrog", "Avocado", "Kapok", "Pitaya"], "mud+sand": ["Toad", "Terracotta", "Adobe", "Sandstone"], "ice+sand": ["Fox", "Hare", "Lichen", "Quartz"], "night+sand": ["Aardvark", "Primrose", "Coyote", "Bandicoot"], "sand+silk": ["Verbena", "Lupine", "Poppy", "Oleander"], "hive+sand": ["Antelope", "Locust", "Savanna", "Topaz"], "leaf+sand": ["Aloe", "Cactus", "Mesquite", "Tamarisk"], "ice+mud": ["Moose", "Goose", "Caribou", "Slate"], "mud+night": ["Nightcrawler", "Salamander", "Truffle", "Basalt"], "mud+silk": ["Damselfly", "Waterlily", "Marshmallow", "Loosestrife"], "hive+mud": ["Dragonfly", "Caramel", "Honeycomb", "Termite"], "leaf+mud": ["Duckweed", "Bulrush", "Alder", "Cypress"], "ice+night": ["Wolf", "Polaris", "Twilight", "Wolverine"], "ice+silk": ["Crowberry", "Crocus", "Snowbell", "Hyacinth"], "hive+ice": ["Daffodil", "Dandelion", "Cloudberry", "Citrine"], "ice+leaf": ["Spruce", "Mistletoe", "Holly", "Fir"], "night+silk": ["Moonbow", "Hawkmoth", "Amethyst", "Heliotrope"], "hive+night": ["Firefly", "Hyena", "Honeybadger", "Starling"], "leaf+night": ["Nightshade", "Blackberry", "Panther", "Possum"], "hive+silk": ["Honeybee", "Caterpillar", "Nectar", "Pollen"], "leaf+silk": ["Lacewing", "Leafhopper", "Mimosa", "Laurel"], "hive+leaf": ["Mantis", "Grasshopper", "Linden", "Honeysuckle"]};
    const TAKEN = ['emberdrift', 'mossglider', 'pebblewhisk', 'frostpetal', 'copperdusk', 'rainthistle'];
    const chip = (text, on, pick) => ({ text, on, pick, bg: on ? t.deep : '#ffffff', fg: on ? '#ffffff' : t.deep });
    const from = picks.length ? picks : ['sky', 'sea', 'rain', 'sand'], each = 4 / from.length, turn = Math.max(0, n - 1);
    const at = (list, i) => list[i % list.length], solo = (id) => ({ mud: ['Sienna', 'Mahogany', 'Ginger', 'Bulrush'], sky: ['Currant', 'Canyon'], sea: ['Jellyfish', 'Conch'] }[id] || []).concat(COLORS[id].flatMap((c, i) => [c, NATURE[id][i]]), NATURE[id].slice(4)).filter((x, i, a) => a.indexOf(x) === i);
    const pair = (a, b, i) => [at(solo(a), i), at(solo(b), i)];
    const names = picks.length < 2 ? from.flatMap((id) => Array.from({ length: each }, (_, i) => at(solo(id), turn * each + i)))
      : turn ? pair(picks[0], picks[1], turn * 2 - 2).concat(pair(picks[0], picks[1], turn * 2 - 1)) : BOTH[[...picks].sort().join('+')];
    const ideas = names.map((x) => chip(x, name === x, () => this.setState({ name: x })));
    const one = (id) => TRIBES[id].one, an = (w) => (w[0] === 'I' ? 'an ' : 'a ') + w;
    const later = ['silk', 'hive', 'leaf'];
    return {
      t: { ...t, alt: (t.id === 'ice' ? 'An ' : 'A ') + t.one + ' in flight' },
      tabs: [chip('I have an account', !fresh, () => this.setState({ fresh: false })), chip("I'm new", fresh, () => this.setState({ fresh: true }))],
      old: !fresh, fresh, title: fresh ? 'Join the fans' : 'Welcome back',
      choices: Object.values(TRIBES).filter((x) => far >= 11 || !later.includes(x.id)).map((x) => ({ ...x, on: picks.includes(x.id), ring: picks.includes(x.id) ? '0 0 0 4px ' + x.deep + ', 0 0 0 8px ' + x.acc : 'none', pick: () => this.choose(x.id) })),
      EXTRAS_, far: String(far), setFar: (e) => { const v = +e.target.value; this.setState({ far: v, n: 0, picks: v >= 11 ? picks : picks.filter((x) => !later.includes(x)) }); },
      picked: !picks.length ? 'No tribe picked yet. You can change it later.' : picks.length === 1 ? 'Your dragon is ' + an(one(picks[0])) + '.' : 'Your dragon is a hybrid: half ' + one(picks[0]) + ', half ' + one(picks[1]) + '.',
      name, setName: (e) => this.setState({ name: e.target.value }), taken: TAKEN.includes(name.trim().toLowerCase()),
      ideaBtn: n ? 'More ideas' : 'Need an idea?', shuffle: () => this.setState({ n: n + 1 }), ideasOn: n > 0, ideas,
      ideaLine: !picks.length ? 'Tap one to use it. Pick a tribe to get names that match.' : 'Tap one to use it. These are colors, animals and plants that fit ' + (picks.length === 1 ? an(one(picks[0])) : an(one(picks[0])) + ' and ' + an(one(picks[1])) + ' mix') + '.',
    };
  }""").replace("EXTRAS_",EXJS)
TH=dict(rain=3265,night=3100,ice=3040,silk=2935,mud=2980);TP=dict(rain=4630,night=4485)
W=1280;hH,tH,pH,ptH=800,2925,844,4390;mH,mpH=2425,4950;sH,spH=1905,3316
def phone(title,name,h,default):
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
{FONT}
{CSS}
</helmet>
<div style="width: 390px; height: {h}px; overflow: hidden; background: #ffffff"><dc-import name="{name}" tribe="{default}" hint-size="390px,{h}px"></dc-import></div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":390,"height":{h}}}}}'>
class Component extends DCLogic {{ renderVals() {{ return {{}}; }} }}
</script>
</body>
</html>
"""
# look sheet
def sw(c,name,fg="#fff"): return f'<div style="flex: 1 1 0; height: 84px; background: {c}; color: {fg}; display: flex; align-items: flex-end; padding: 8px 10px; box-sizing: border-box; font-size: 14px; font-weight: 700">{c}</div>'
rows="".join(f'<div style="display: flex; align-items: stretch; border-radius: 6px 28px 6px 28px; overflow: hidden"><div style="flex: none; position: relative; width: 116px; background: {C[k][5]}; overflow: hidden; height: 84px"><img src="/_blob/{D[k]}" alt="" style="position: absolute; width: 380px; max-width: none; left: -222px; top: -62px"></div><div style="flex: none; width: 128px; background: #ffffff; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 17px">{C[k][0]}</div>{sw(C[k][1],"")}{sw(C[k][6],"")}{sw(C[k][3],"",C[k][1])}{sw(C[k][4],"",C[k][1])}</div>' for k in K)
h2=lambda s:f'<h2 style="margin: 0; {DISP}; font-size: 44px; line-height: 1; color: #6d1522">{s}</h2>'
def b(bg,fg,l,ex=""): return f'<div style="display: flex; flex-direction: column; gap: 10px; align-items: flex-start"><button type="button" style="min-height: 54px; padding: 0 26px; border: 0; border-radius: 4px 20px 4px 20px; background: {bg}; color: {fg}; font: inherit; font-weight: 700; font-size: 18px; {ex}">See the tribes</button><span style="font-size: 15px">{l}</span></div>'
look=f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Colors, letters and parts</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
{FONT}
<style>body{{margin:0}}a{{color:#6d1522}}a:hover{{color:#c03a26}}</style>
</helmet>
<div style="width: 1280px; height: 1800px; box-sizing: border-box; padding: 64px; background: #fff0e2; color: #24141c; font-family: 'Atkinson Hyperlegible', Verdana, sans-serif; font-size: 18px; line-height: 1.5; display: flex; flex-direction: column; gap: 56px">
<h1 style="margin: 0; {DISP}; font-size: 92px; line-height: .9; color: #6d1522">Colors, letters and parts</h1>
<section style="display: flex; flex-direction: column; gap: 20px">{h2("Every tribe has its own colors")}<p style="margin: 0; max-width: 70ch">Four colors each: dark for big bands, strong for features, bright for buttons on dark, and pale for quiet backgrounds.</p><div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 24px">{rows}</div></section>
<section style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 48px"><div style="display: flex; flex-direction: column; gap: 16px">{h2("Big letters: Almendra")}<div style="{DISP}; font-size: 84px; line-height: .9">Fire, claws and scales</div><p style="margin: 0">Pen and ink, like a scroll. Only for titles.</p></div><div style="display: flex; flex-direction: column; gap: 16px">{h2("Reading: Atkinson Hyperlegible")}<p style="margin: 0; font-size: 24px; line-height: 1.5">Made so that letters are easy to tell apart, which helps newer readers.</p><p style="margin: 0">Main text is 18 to 20 pixels. Small labels are never under 13.</p></div></section>
<section style="display: flex; flex-direction: column; gap: 24px">{h2("Buttons")}<div style="display: flex; gap: 40px">{b("#6d1522","#ffffff","Normal")}{b("#6d1522","#ffffff","Mouse on it: lifts up","transform: translateY(-3px); box-shadow: 0 5px 0 #c03a26")}{b("#6d1522","#ffffff","Picked with the keyboard","outline: 4px solid #ffffff; box-shadow: 0 0 0 7px #1a0d14")}{b("#ffd65a","#6d1522","On dark bands")}{b("#d9ccc6","#5f4a48","Can't be used yet")}</div></section>
<section style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px"><div style="display: flex; flex-direction: column; gap: 14px">{h2("One shape")}<div style="height: 220px; border-radius: 8px 64px 8px 64px; background: #c03a26"></div><p style="margin: 0">Buttons, pictures and panels all use a scale shape: two sharp corners and two round ones.</p></div><div style="display: flex; flex-direction: column; gap: 14px">{h2("Our own dragons")}<div style="height: 220px; background: #ffe0a3; border-radius: 8px 64px 8px 64px; overflow: hidden; display: flex; align-items: center; justify-content: center"><img src="/_blob/{D['sky']}" alt="A SkyWing in flight" style="width: 330px"></div><p style="margin: 0">Ink lines, pencil shading and lots of small scales. Never copied from the books.</p></div><div style="display: flex; flex-direction: column; gap: 14px">{h2("A home for each")}<div style="height: 220px; border-radius: 8px 64px 8px 64px; overflow: hidden"><img src="/_blob/{L['hive']}" alt="Tall hives in a golden land" style="display: block; width: 100%; height: 220px; object-fit: cover; object-position: bottom"></div><p style="margin: 0">Every tribe gets a landscape in layers, pale far away and dark up close.</p></div></section>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1280,"height":1800}}}}'>
class Component extends DCLogic {{ renderVals() {{ return {{}}; }} }}
</script>
</body>
</html>
"""
w=lambda n,s:open('pages/'+n,'w').write(s)
MORE=f"""<div style="color: {{{{t.ink}}}}; background: {{{{t.sky}}}}; padding-bottom: 20px">{head("More")}</div>
"""+home[home.index('<section id="books"'):]
fly=lambda c,i,flip='':f'<img class="fly {c}" src="/_blob/{i}" alt=""{" style=" + chr(34) + "transform: scaleX(-1)" + chr(34) if flip else ""}>'
FRONT=f"""<style>.tu .fly{{position:absolute;height:auto}}.tu .f1{{left:50%;top:15%;width:38%}}.tu .f2{{left:9%;top:25%;width:26%}}.tu .f3{{left:37%;top:18%;width:11%}}.tu .f4{{left:29%;top:55%;width:8%}}.tu .f5{{left:86%;top:52%;width:7%}}
@media(max-width:820px){{.tu .f1{{left:24%;top:32%;width:74%}}.tu .f2{{left:4%;top:59%;width:44%}}.tu .f3{{left:6%;top:33%;width:22%}}.tu .f4{{left:60%;top:63%;width:15%}}.tu .f5{{left:84%;top:58%;width:12%}}}}</style>
<main style="position: relative; overflow: hidden; min-height: max(720px, 100vh); box-sizing: border-box; display: flex; flex-direction: column; justify-content: space-between; color: {{{{t.ink}}}}; background: url(/_blob/375e2b6b6175deffdb57ab220f5b1b5b) center bottom / cover no-repeat #f58a5b">
<h1 style="position: absolute; width: 1px; height: 1px; margin: 0; overflow: hidden; clip-path: inset(50%)">Talons United</h1>
<div role="img" aria-label="Dark shapes of five dragons flying at sunset over mountains and pine trees" style="position: absolute; inset: 0">{fly("f3",PIC['neckfly-glide-far.svg'])}{fly("f4",PIC['neckfly-up-far.svg'],1)}{fly("f5",PIC['neckfly-down-far.svg'],1)}{fly("f2",PIC['neckfly-up.svg'])}{fly("f1",PIC['neckfly-glide.svg'])}</div>
{head("Main")}
<p style="position: relative; {WRAP}; width: 100%; padding-bottom: 14px; font-size: 15px; line-height: 1.4; color: #ffffff">Made by fans, for fans. Not run or approved by Tui T. Sutherland or Scholastic. Wings of Fire belongs to them.</p>
</main>"""
frontjs="""  renderVals() { return { t: TRIBES.sky }; }"""
w('Main.dc.html',page("Talons United home",FRONT,frontjs,"sky",W,hH))
w('More.dc.html',page("Books, dragon maker and fan art",MORE,homejs,"sky",W,mH));w('MorePhone.dc.html',phone("Books, dragon maker and fan art on a phone","More",mpH,"sky"))
for k in K:
    n=C[k][0]
    w(n+'.dc.html',page(n,(SKYFIX if k=='sky' else POSEFIX.get(k,''))+tribe.replace('HEADLINKS',links(k)),tribejs.replace("this.state.tribe ?? this.props.tribe ?? 'sea'",f"'{k}'").replace("tribe: null, ","").replace(COMMON,"").replace("      tribes: this.pickList(),\n",""),k,W,TH.get(k,tH)).replace(json.dumps({"editor":"enum","options":K,"default":k,"tsType":"string"}),"null").replace('"tribe": null, ',''))
    w(n+'Phone.dc.html',phone(n+" on a phone",n,TP.get(k,ptH),k).replace("background: #ffffff","background: "+C[k][1]))
w('HomePhone.dc.html',phone("Home on a phone","Main",pH,"sky"))
w('Look.dc.html',look)
lab=lambda t,c:f'<span style="font-size: 17px; color: {c}">{t}</span>'
im=lambda i,w_,h_,alt='':f'<img src="/_blob/{i}" alt="{alt}" style="display: block; width: {w_}px; height: {h_}px">'
SM=PIC['logo10-small-dark.svg']
logo=look[:look.index('<div style="width: 1280px')].replace('Colors, letters and parts','Talons United logo')+f'''<div style="width: 1280px; height: 1000px; box-sizing: border-box; background: #ffffff; color: #24141c; font-family: 'Atkinson Hyperlegible', Verdana, sans-serif; display: flex">
<div style="flex: 0 0 800px; display: flex; align-items: center; justify-content: center">{im(PIC['logo10-stacked-dark.svg'],720,561,"Talons United logo: the dark shapes of two smiling dragons sitting face to face, one talking, with a scorpion stinger on its tail, and one listening, with butterfly wings and antennae")}</div>
<div style="flex: 0 0 480px; display: flex; flex-direction: column"><div style="flex: 0 0 500px; background: #063a63; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px">{im(PIC['logo10-stacked-light.svg'],420,327,"The logo on a dark color")}{lab("White, for dark colors","#ffffff")}</div>
<div style="flex: 0 0 500px; background: #ffe0a3; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 24px"><div style="display: flex; align-items: flex-end; gap: 36px">{im(SM,212,140,"The small logo")}{im(SM,106,70)}{im(SM,56,37)}</div>{lab("Small sizes: just the heads, so it stays clear","#24141c")}</div></div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1280,"height":1000}}}}'>
class Component extends DCLogic {{ renderVals() {{ return {{}}; }} }}
</script>
</body>
</html>
'''
w('Logo.dc.html',logo)
FO=[("A","Uncial Antiqua","Like an old storybook","95969e278ec789f423c742baaeeeac1a"),("B","Cinzel Decorative","Grand, like a palace","946aac07adf73933353f674b06128011"),("C","Metamorphous","Carved in stone","6d6e5ef47f80ad5e29582ee4deebaa1e"),("D","Almendra","Pen and ink, like a scroll","fec2545279ece271dd1d47db0f80ab4f"),("E","New Rocker","Spiky and loud","4d163596864695d4425362ce00825375"),("F","Macondo Swash Caps","Curly and playful","b3734086cf5c5e9df0b241d49dda37e0")]
cells="".join(f'''<div style="display: flex; flex-direction: column; gap: 14px">{im(i,370,288,"The logo with the name in "+n)}<div style="font-size: 20px; line-height: 1.4"><b>{l}. {n}</b><br>{d}</div></div>
''' for l,n,d,i in FO)
a=logo.index('<div style="width: 1280px');b=logo.index('</x-dc>')
w('Fonts.dc.html',logo[:a].replace('Talons United logo','Font choices')+f'''<div style="width: 1280px; height: 1000px; box-sizing: border-box; padding: 56px; background: #ffffff; color: #24141c; font-family: 'Atkinson Hyperlegible', Verdana, sans-serif; display: flex; flex-direction: column; gap: 32px">
<div style="font-size: 32px; font-weight: 700">Which letters fit best?</div>
<div style="display: grid; grid-template-columns: repeat(3, 370px); gap: 40px 29px">{cells}</div>
</div>
'''+logo[b:])
w('SignIn.dc.html',page('Sign in',signin,signjs,'sand',W,sH))
w('SignInPhone.dc.html',phone('Sign in on a phone','SignIn',spH,'sand'))

# private test version: door + testers' start page
BARE=f"""<header style="position: relative; z-index: 2; {WRAP}; padding-top: 20px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 28px; width: 100%"><div class="brand" style="display: flex; align-items: center; gap: 10px; {DISP}; line-height: 1">{LOGO}Talons United</div>RIGHT</header>"""
TAG='<span class="tag" style="font-weight: 700; border: 2px solid currentColor; border-radius: 4px 14px 4px 14px">Unofficial fan site</span>'
SMALLFOOT=f"""<footer style="background: {{{{t.deep}}}}; color: #ffffff; padding: 28px 0"><p style="{WRAP}; font-size: 16px; line-height: 1.55">This site is made by fans, for fans. It is not run or approved by Tui T. Sutherland or Scholastic. Wings of Fire belongs to them.</p></footer>"""
LAB="display: flex; flex-direction: column; gap: 8px; font-weight: 700; font-size: 18px"
door=f"""<section style="position: relative; overflow: hidden; min-height: 760px; box-sizing: border-box; color: {{{{t.ink}}}}; background: {{{{t.landBg}}}} center bottom / cover no-repeat {{{{t.sky}}}}; padding-bottom: 72px">
{BARE.replace('RIGHT',TAG)}
<div class="two" style="{WRAP}; padding-top: 56px; align-items: flex-start">
<div style="flex: 1 1 400px; display: flex; flex-direction: column; gap: 20px"><h1 style="margin: 0; {DISP}; font-size: clamp(44px, 6.4vw, 84px); line-height: .92">This site is still being made</h1><p style="margin: 0; font-size: 20px; line-height: 1.5; max-width: 12.5em">Only invited testers can come in for now.</p></div>
<div style="flex: 1 1 400px; background: #ffffff; color: #24141c; border-radius: 8px 48px 8px 48px; padding: clamp(24px, 4vw, 44px); box-sizing: border-box; display: flex; flex-direction: column; gap: 20px">
<label style="{LAB}">Sign-in name<input type="text" autocomplete="off" value="{{{{name}}}}" onChange="{{{{setName}}}}" style="{FIELD}"></label>
<label style="{LAB}">Password<input type="password" autocomplete="off" value="{{{{pass}}}}" onChange="{{{{setPass}}}}" style="{FIELD}"></label>
<sc-if value="{{{{wrong}}}}" hint-placeholder-val="{{{{false}}}}"><p role="alert" style="margin: 0; padding: 14px 16px; background: #ffe3dc; color: #7a1410; border-radius: 4px 14px 4px 14px; font-size: 17px; line-height: 1.45; font-weight: 700">That didn't match. Check your name and password, then try again.</p></sc-if>
<sc-if value="{{{{fan}}}}" hint-placeholder-val="{{{{false}}}}"><a class="press" href="HowFar.dc.html" style="{BIG}; color: #ffffff; display: flex; align-items: center; justify-content: center; text-decoration: none">Come in</a></sc-if><sc-if value="{{{{adult}}}}" hint-placeholder-val="{{{{false}}}}"><a class="press" href="Grownups.dc.html" style="{BIG}; color: #ffffff; display: flex; align-items: center; justify-content: center; text-decoration: none">Come in</a></sc-if>
<sc-if value="{{{{empty}}}}" hint-placeholder-val="{{{{true}}}}"><button class="press" type="button" onClick="{{{{tryIt}}}}" style="{BIG}">Come in</button></sc-if>
<p style="margin: 0; font-size: 17px; line-height: 1.5">Forgot it? Ask the grown-up who set it up.</p>
<p style="margin: 0; font-size: 17px; line-height: 1.5; border-top: 2px solid {{{{t.tint}}}}; padding-top: 18px">Not a tester? Come back later. There's nothing to sign up for yet.</p>
</div></div></section>
{SMALLFOOT}"""
doorjs="""  state = { name: '', pass: '', wrong: false };
  renderVals() {
    const t = TRIBES[this.props.tribe ?? 'night'], s = this.state, ready = !!(s.name.trim() && s.pass), adult = ready && /^grown-?up$/i.test(s.name.trim());
    return { t, name: s.name, pass: s.pass, wrong: s.wrong && !ready, fan: ready && !adult, adult, empty: !ready, setName: (e) => this.setState({ name: e.target.value }), setPass: (e) => this.setState({ pass: e.target.value }), tryIt: () => this.setState({ wrong: true }) };
  }"""
def card(k,title,line,href=None):
    tag,at=("a",f'href="{href}"') if href else ("button",'type="button"')
    return f"""<{tag} class="press" {at} style="padding: 0; border: 0; text-align: left; text-decoration: none; background: #ffffff; color: #24141c; border-radius: 8px 40px 8px 40px; overflow: hidden; display: flex; flex-direction: column"><span style="position: relative; display: block; width: 100%; height: 150px; overflow: hidden; background: {C[k][5]}"><img src="/_blob/{D[k]}" alt="" style="position: absolute; display: block; width: 560px; max-width: none; right: -20px; top: -56px"></span><span style="display: flex; flex-direction: column; gap: 8px; padding: 20px 24px 26px"><span style="{DISP}; font-size: 34px; line-height: 1; color: {C[k][1]}">{title}</span><span style="font-size: 17px; line-height: 1.45">{line}</span></span></{tag}>"""
OUT='<a class="press" href="Door.dc.html" style="order: 2; display: inline-flex; align-items: center; min-height: 44px; padding: 0 18px; border-radius: 4px 16px 4px 16px; background: {{t.btn}}; color: {{t.btnInk}}; font-weight: 700; font-size: 17px; text-decoration: none">Sign out</a>'
LINE="display: inline-flex; align-items: center; min-height: 54px; padding: 0 26px; box-sizing: border-box; border-radius: 4px 20px 4px 20px; font-weight: 700; font-size: 18px; text-decoration: none"
start=f"""<section style="color: {{{{t.ink}}}}; background: {{{{t.landBg}}}} center bottom / cover no-repeat {{{{t.sky}}}}; padding-bottom: 190px">
{BARE.replace('RIGHT',OUT)}
<h1 style="{WRAP}; padding-top: 52px; {DISP}; font-size: clamp(52px, 6.4vw, 84px); line-height: .92">What do you want to try?</h1></section>
<section style="background: {{{{t.tint}}}}; padding-bottom: 64px"><div style="{WRAP}; position: relative; top: -110px; margin-bottom: -110px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 330px), 1fr)); gap: 24px">
{card("sand","Make a quiz","Write questions about the books.")}{card("ice","Take a quiz","See how much you remember.")}{card("rain","Talk on the boards","Start a topic or answer one.","Boards.dc.html")}{card("night","Write a story","Make up a dragon adventure.","WriteStory.dc.html")}{card("sky","Make a dragon","Choose wings, horns, tail and colors.","More.dc.html#maker")}
<div style="background: {{{{t.deep}}}}; color: #ffffff; border-radius: 8px 40px 8px 40px; padding: 28px 24px; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; gap: 16px"><h2 style="margin: 0; {DISP}; font-size: 34px; line-height: 1">You're a tester</h2><a class="press" href="Feedback.dc.html" style="{LINE}; background: {{{{t.acc}}}}; color: {{{{t.deep}}}}">Write down an idea or problem</a><a href="Main.dc.html" style="line-height: 44px; font-weight: 700; font-size: 18px">See the site like a fan does</a><a href="HowFar.dc.html" style="line-height: 44px; font-weight: 700; font-size: 18px">Change how far you've read</a></div>
</div></section>
{SMALLFOOT}"""
startjs="""  renderVals() { return { t: TRIBES[this.props.tribe ?? 'rain'] }; }"""
dH,dpH,aH,apH=850,1180,1010,2285
w('Door.dc.html',page("Way in for testers",door,doorjs,"night",W,dH));w('DoorPhone.dc.html',phone("Way in on a phone","Door",dpH,"night").replace("overflow: hidden; background: #ffffff\"><dc","overflow: hidden; background: #1c1342\"><dc"))
w('Start.dc.html',page("Testers' start page",start,startjs,"rain",W,aH));w('StartPhone.dc.html',phone("Testers' start page on a phone","Start",apH,"rain"))
tribes=f'''<section style="color: {{{{t.ink}}}}; background: {{{{t.landBg}}}} center bottom / cover no-repeat {{{{t.sky}}}}; padding-bottom: 190px">
{head()}
<h1 style="{WRAP}; padding-top: 52px; {DISP}; font-size: clamp(52px, 6.4vw, 84px); line-height: .92">Meet the tribes</h1></section>
<section style="background: {{{{t.tint}}}}; padding-bottom: 64px"><div style="{WRAP}; position: relative; top: -110px; margin-bottom: -110px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 440px), 1fr)); gap: 24px">
{"".join(card(k,C[k][0],T[k][0],C[k][0]+".dc.html") for k in FIRST)}
<sc-if value="{{{{later}}}}" hint-placeholder-val="{{{{false}}}}">{card("silk",C["silk"][0],T["silk"][0],"SilkWings.dc.html")}</sc-if><sc-if value="{{{{later}}}}" hint-placeholder-val="{{{{false}}}}">{card("hive",C["hive"][0],T["hive"][0],"HiveWings.dc.html")}</sc-if><sc-if value="{{{{later}}}}" hint-placeholder-val="{{{{false}}}}">{card("leaf",C["leaf"][0],T["leaf"][0],"LeafWings.dc.html")}</sc-if>
<div style="background: #ffffff; color: #24141c; border-radius: 8px 40px 8px 40px; padding: 28px 26px; box-sizing: border-box; display: flex; flex-direction: column; justify-content: center; gap: 14px">{FAR()}<p style="margin: 0; font-size: 17px; line-height: 1.45">We hide anything that gives away what comes next.</p></div>
</div></section>
{FOOT}'''
lH,lpH=1916,4286
w('Tribes.dc.html',page("All the tribes",tribes,"  state = { far: 5 };\n  renderVals() { const far = this.state.far; return { t: TRIBES.sky, "+EXJS+", far: String(far), later: far >= 11, setFar: (e) => this.setState({ far: +e.target.value }) }; }","sky",W,lH));w('TribesPhone.dc.html',phone("All the tribes on a phone","Tribes",lpH,"sky").replace("background: #ffffff","background: "+C["sky"][1]))
HT=dict(Stories=(2250,4080),Story=(2380,3690),WriteStory=(2211,3171),Boards=(1815,3325),Board=(1295,1940),Talk=(2411,3516),NewBoard=(2211,3211),Feedback=(1400,2300))
exec(open('fan.py').read())
exec(open('two.py').read())
x2=W+80;x3=x2+390+160;x4=x3+W+80;x6=x4+390+160;x7=x6+W+80;x5=x7+390+160
note=lambda x,t,y=-480:{"x":x,"y":y,"w":380,"text":t}
nt={"n1":note(0,"MOSTLY RIGHT: The site is mostly for readers about 8 to 13. Words are short and letters are big."),
"n2":note(420,"DECIDED: The feel is bold and full of adventure, not scary and not babyish."),
"n4":note(x6,"GUESS: Fans can have accounts. A grown-up makes the account, and each fan gets a made-up dragon name. The site's owner still has to decide these rules."),
"n7":note(x6+420,"GUESS: You can read and look around without signing in. There is no chat."),
"n8":note(x6,"DECIDED: The first version is private. Only invited testers can come in, and there is no way to sign up. The sign-in page above is for later, when the site opens to everyone.",2980),
"n9":note(x6+420,"GUESS: The first time in, testers say how far they have read, then see the start page. Grown-ups use the same way in and get their own page. To see their page, type grownup as the sign-in name and any password.",2980),
"n5":note(x3+420,"CHECKED: Most tribe facts match fan wiki pages about the official guides. Lines that say \"we drew\" or \"we added\" are our own ideas."),
"n6":note(x3+840,"DECIDED: SilkWings, HiveWings and LeafWings show up once a fan has finished book 11. Nobody else sees them, or any sign that something is hidden.")}
cv={"v":3,"createdOnFiles":{"v":1,"at":"2026-12-28T19:17:26Z"},"title":"Talons United fan site look","launch":{"view":"canvas"},"pages":[],
"boards":{"Main.dc.html":dict(x=0,y=0,w=W,h=hH,title="Front page",expand="fill",is_interactive=True),"HomePhone.dc.html":dict(x=x2,y=0,w=390,h=pH,title="Front page on a phone",is_interactive=True),"More.dc.html":dict(x=0,y=1200,w=W,h=mH,title="Books, dragon maker and fan art",expand="fill",is_interactive=True),"MorePhone.dc.html":dict(x=x2,y=1200,w=390,h=mpH,title="Books and art on a phone",is_interactive=True),"Tribes.dc.html":dict(x=x3,y=0,w=W,h=lH,title="All the tribes",expand="fill",is_interactive=True),"TribesPhone.dc.html":dict(x=x4,y=0,w=390,h=lpH,title="All the tribes on a phone",is_interactive=True),**{C[k][0]+p+".dc.html":dict(x=i*1910+(W+80 if p else 0),y=6900,w=390 if p else W,h=(TP.get(k,ptH)) if p else (TH.get(k,tH)),title=C[k][0]+(" on a phone" if p else ""),is_interactive=True,**({} if p else {"expand":"fill"})) for i,k in enumerate(K) for p in ("","Phone")},"SignIn.dc.html":dict(x=x6,y=0,w=W,h=sH,title="Sign in",expand="fill",is_interactive=True),"SignInPhone.dc.html":dict(x=x7,y=0,w=390,h=spH,title="Sign in on a phone",is_interactive=True),"Door.dc.html":dict(x=x6,y=3400,w=W,h=dH,title="Test site: way in",expand="fill",is_interactive=True),"DoorPhone.dc.html":dict(x=x7,y=3400,w=390,h=dpH,title="Way in on a phone",is_interactive=True),"Start.dc.html":dict(x=x5+1910,y=2300,w=W,h=aH,title="Test site: start page",expand="fill",is_interactive=True),"StartPhone.dc.html":dict(x=x5+3270,y=2300,w=390,h=apH,title="Start page on a phone",is_interactive=True),"HowFar.dc.html":dict(x=x5,y=2300,w=W,h=fH,title="Test site: how far have you read",expand="fill",is_interactive=True),"HowFarPhone.dc.html":dict(x=x5+1360,y=2300,w=390,h=fpH,title="How far on a phone",is_interactive=True),"Grownups.dc.html":dict(x=x5,y=3900,w=W,h=gH,title="Test site: grown-ups' page",expand="fill",is_interactive=True),"GrownupsPhone.dc.html":dict(x=x5+1360,y=3900,w=390,h=gpH,title="Grown-ups' page on a phone",is_interactive=True),"Logo.dc.html":dict(x=x5+1360,y=0,w=1280,h=1000,title="Logo"),"Fonts.dc.html":dict(x=x5+1360,y=1200,w=1280,h=1000,title="Font choices"),"Look.dc.html":dict(x=x5,y=0,w=1280,h=1800,title="Colors, letters and parts")},
"order":["Main.dc.html","HomePhone.dc.html","More.dc.html","MorePhone.dc.html","Tribes.dc.html","TribesPhone.dc.html",*[C[k][0]+p+".dc.html" for k in K for p in ("","Phone")],"SignIn.dc.html","SignInPhone.dc.html","Door.dc.html","DoorPhone.dc.html","Start.dc.html","StartPhone.dc.html","HowFar.dc.html","HowFarPhone.dc.html","Grownups.dc.html","GrownupsPhone.dc.html","Look.dc.html","Logo.dc.html","Fonts.dc.html"],"notes":nt,"designSystems":[]}
NY=11900
for i,(n,ti,_b,_l,_k,h,ph) in enumerate(NEW):
    cv["boards"][n+".dc.html"]=dict(x=i*1910,y=NY,w=W,h=h,title=ti,expand="fill",is_interactive=True)
    cv["boards"][n+"Phone.dc.html"]=dict(x=i*1910+W+80,y=NY,w=390,h=ph,title=ti+" on a phone",is_interactive=True)
    cv["order"]+=[n+".dc.html",n+"Phone.dc.html"]
for q,x,t in [("n10",0,"GUESS: Stories and boards stay off until a grown-up turns them on. The site's owner still has to decide this."),
("n11",420,"SAMPLE: The stories, boards and fan names are made up to show how it looks. Only the big story opens."),
("n12",3820,"GUESS: A grown-up reads every story before other fans can see it. The limits, like 2,000 words, are guesses too."),
("n13",5730,"SAMPLE: Only the Dragon snacks board and its first conversation open. The others are just to show how it looks."),
("n14",11460,"GUESS: On the test site, new boards open right away. Later, a grown-up checks each one first."),
("n15",13370,"GUESS: Fans who are signed in can write a note. Visitors who are not signed in can only tap a choice.")]:
    nt[q]=note(x,t,NY-480)
w('canvas.json',json.dumps(cv,indent=1))
