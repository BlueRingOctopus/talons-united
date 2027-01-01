import json,itertools
D={d['n']:d for d in json.load(open('dragons.json'))}
P={2:"Queen Coral's daughters:Tsunami,Anemone,Auklet,Orca|Dragonets in the prophecy:Clay,Glory,Starflight,Sunny|Talons of Peace:Kestrel,Dune,Nautilus,Hvitur|Work for Queen Coral:Whirlpool,Shark,Moray,Piranha",
3:"RainWing queens:Magnificent,Grandeur,Dazzling,Exquisite|RainWings who help Glory:Kinkajou,Jambu,Mangrove,Liana|NightWings:Morrowseer,Deathbringer,Starflight,Fatespeaker|Backup prophecy dragonets:Ochre,Viper,Flame,Squid",
4:"NightWing dragonets:Fierceteeth,Strongwings,Mightyclaws,Mindreader|Grown-up NightWings:Morrowseer,Mastermind,Greatness,Vengeance|Queens:Battlewinner,Coral,Glacier,Moorhen|RainWings:Kinkajou,Mango,Orchid,Splendor",
5:"Queen Oasis's children:Burn,Blister,Blaze,Smolder|Outclaws:Thorn,Qibli,Six-Claws,Ostrich|NightWings:Fierceteeth,Strongwings,Preyhunter,Stonemover|Dragonets in the prophecy:Clay,Tsunami,Glory,Starflight",
6:"In the Jade Winglet:Winter,Qibli,Turtle,Carnelian|IceWings:Icicle,Alba,Changbai,Ermine|MudWings:Umber,Sora,Newt,Sepia|Work at Jade Mountain:Clay,Webs,Starflight,Fatespeaker",
7:"Winter's family:Hailstorm,Icicle,Narwhal,Tundra|On the quest:Winter,Moonwatcher,Qibli,Kinkajou|Queens:Glacier,Thorn,Moorhen,Coral|SkyWings:Peril,Vermilion,Avalanche,Garnet",
8:"SkyWing royals:Ruby,Cliff,Scarlet,Vermilion|Animus dragons:Anemone,Turtle,Stonemover,Darkstalker|Winglet:Moonwatcher,Qibli,Winter,Kinkajou|SeaWings:Coral,Tsunami,Riptide,Pike",
9:"SeaWing princes:Turtle,Octopus,Cerulean,Fin|Animus dragons:Anemone,Darkstalker,Stonemover,Orca|IceWing royals:Snowfall,Hailstorm,Narwhal,Tundra|RainWings:Kinkajou,Jambu,Tamarin,Mangrove",
10:"Qibli's family:Vulture,Cobra,Rattlesnake,Sirocco|Hybrids:Sunny,Darkstalker,Peacemaker,Typhoon|Qibli's friends:Moonwatcher,Winter,Turtle,Kinkajou|Queens:Thorn,Snowfall,Glory,Ruby",
11:"Blue's family:Luna,Burnet,Silverspot,Admiral|Flamesilks:Danaid,Festoon,Fritillary,Pierid|HiveWings:Cricket,Katydid,Scarab,Bombardier|Hives:*Cicada,*Mantis,*Tsetse,*Vinegaroon",
12:"Travel together:Blue,Cricket,Sundew,Swordtail|Flamesilks:Luna,Admiral,Heliconian,Clubtail|SilkWings:Io,Cinnabar,Tau,Morpho|HiveWing ladies:Scarab,Jewel,Tsetse,Vinegaroon",
13:"PoisonWings:Belladonna,Mandrake,Nettle,Wolfsbane|Queens:Sequoia,Thorn,Glory,Ruby|HiveWings:Wasp,Scarab,Inchworm,Bloodworm|SilkWings:Blue,Luna,Swordtail,Grayling",
14:"Snowfall's family:Glacier,Mink,Crystal,Tundra|Queens:Snowfall,Thorn,Ruby,Moorhen|Animus dragons:Jerboa,Frostbite,Opal,Turtle|SilkWings:Luna,Blue,Atala,Lappet",
15:"Stars of the third arc:Blue,Cricket,Sundew,Snowfall|HiveWings:Wasp,Scarab,Jewel,Malachite|LeafWings:Willow,Sequoia,Hazel,Wolfsbane|Humans:*Wren,*Raven,*Mole,*Vole",
16:"King's Teeth:Goana,Pademelon,Quoll,Ravine|WildWings:Quokka,Platypus,Wollemi,Tuatara|Hybrids:Mulberry,Snakeroot,Aurora,Borealis|Queens from long ago:Hibiscus,Magnolia,Retribution,Euphoria"}
for k,v in P.items():
    G=[(g.split(':')[0],g.split(':')[1].split(',')) for g in v.split('|')];W=sum((w for _,w in G),[])
    if len(set(W))!=16: print(k,'DUP/COUNT',len(W),len(set(W)))
    for g,w in G:
        for n in w:
            if n[0]=='*': continue
            d=D.get(n)
            if not d: print(k,'MISSING',n);continue
            b=d['b'] if isinstance(d['b'],int) else (d.get('m') or {}).get('b',99)
            if b>k: print(k,'TOO NEW',n,b)
            L={**{'t':d['t'],'p':d['p'],'y':d['y']}}
            bad=('Wings' in g and 'help' not in g and 'Pan' not in g and not (g.split('Wings')[0].split()[-1] in d['t'])) or ('Animus' in g and d['p']!='Animus') or ('Queens'in g and (d['y']!='Yes' or d['g']!='female')) or ('Hybrid' in g and 'hybrid' not in d['t']) or ('Flamesilk' in g and d['p']!='Flamesilk')
            if bad: print(k,g,n,d['t'],d['p'],d['y'])
print('checked')
