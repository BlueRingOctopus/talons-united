import json,itertools
C={'sky':['Copper','Saffron','Rust','Tangerine'],'sea':['Teal','Seafoam','Cobalt','Aqua'],'rain':['Magenta','Turquoise','Fuchsia','Lime'],'sand':['Cream','Tan','Khaki','Wheat'],
'mud':['Sienna','Mahogany','Ginger','Chestnut'],'ice':['Pewter','Azure','Frost','White'],'night':['Ebony','Plum','Charcoal','Midnight'],'silk':['Lavender','Mauve','Lilac','Cornflower'],'hive':['Gold','Amber','Lemon','Apricot'],'leaf':['Jade','Olive','Emerald','Sage']}
N={'sky':['Falcon','Ibex','Condor','Juniper','Swift','Marmot','Kite','Edelweiss'],'sea':['Seahorse','Manatee','Otter','Seagrass','Marlin','Limpet','Starfish','Dolphin'],
'rain':['Toucan','Gecko','Macaw','Ocelot','Quetzal','Banana','Sloth','Plantain'],'sand':['Jackrabbit','Sagebrush','Roadrunner','Yucca','Gerbil','Tumbleweed','Caracal','Jackal'],
'mud':['Bulrush','Beaver','Raccoon','Sedge','Muskrat','Bittern','Catfish','Watercress'],'ice':['Puffin','Walrus','Snowdrop','Ptarmigan','Muskox','Seal','Saxifrage','Reindeer'],
'night':['Nightjar','Badger','Moonflower','Owl','Jackdaw','Bat','Hedgehog','Jasmine'],'silk':['Hairstreak','Cosmos','Milkweed','Ringlet','Heather','Silkworm','Bluebell','Skipper'],
'hive':['Giraffe','Acacia','Ladybug','Gazelle','Buttercup','Zebra','Cheetah','Baobab'],'leaf':['Fern','Tapir','Moss','Bamboo','Clover','Jaguar','Aspen','Monstera']}
B='''sky sea Pelican Gannet Cormorant Petrel
sky rain Tiger_Lily Marigold Hornbill Parakeet
sky sand Hoopoe Buzzard Sandgrouse Harrier
sky mud Heron Egret Stork Ibis
sky ice Gyrfalcon Skua Fulmar Tern
sky night Nighthawk Owlet Comet Eclipse
sky silk Swallow Skylark Swallowtail Thistledown
sky hive Oriole Goldfinch Hornet Tanager
sky leaf Woodpecker Greenfinch Redwood Rowan
sea rain Cucumber Rainbow Parrot Mandarin
sea sand Oyster Cove Sandpiper Driftwood
sea mud Puddle Mudskipper Crayfish Lungfish
sea ice Icefish Krill Iceberg Beluga
sea night Tidebringer Neptune Lanternfish Anglerfish
sea silk Butterflyfish Iris Angelfish Periwinkle
sea hive Clownfish Pufferfish Barnacle Sunfish
sea leaf Seaweed Eelgrass Samphire Algae
rain sand Pricklypear Skink Iguana Dragonfruit
rain mud Puddle Capybara Lotus Anaconda
rain ice Cockatoo Aquamarine Moonstone Prism
rain night Moonbow Bushbaby Amaranth Passionflower
rain silk Hummingbird Zinnia Petunia Begonia
rain hive Canary Sunflower Papaya Honeycreeper
rain leaf Treefrog Avocado Kapok Pitaya
sand mud Toad Terracotta Adobe Sandstone
sand ice Fox Hare Lichen Quartz
sand night Aardvark Primrose Coyote Bandicoot
sand silk Verbena Lupine Poppy Oleander
sand hive Antelope Locust Savanna Topaz
sand leaf Aloe Cactus Mesquite Tamarisk
mud ice Moose Goose Caribou Slate
mud night Nightcrawler Salamander Truffle Basalt
mud silk Damselfly Waterlily Marshmallow Loosestrife
mud hive Dragonfly Caramel Honeycomb Termite
mud leaf Duckweed Bulrush Alder Cypress
ice night Wolf Polaris Twilight Wolverine
ice silk Crowberry Crocus Snowbell Hyacinth
ice hive Daffodil Dandelion Cloudberry Citrine
ice leaf Spruce Mistletoe Holly Fir
night silk Moonbow Hawkmoth Amethyst Heliotrope
night hive Firefly Hyena Honeybadger Starling
night leaf Nightshade Blackberry Panther Possum
silk hive Honeybee Caterpillar Nectar Pollen
silk leaf Lacewing Leafhopper Mimosa Laurel
hive leaf Mantis Grasshopper Linden Honeysuckle'''
M={}
for x in B.replace('\n','|').split('|'):
    a,b,*r=x.split(); M['+'.join(sorted((a,b)))]=[c.replace('_',' ') for c in r]
assert len(M)==45 and all('+'.join(sorted(p)) in M for p in itertools.combinations(C,2))
allw=[n for d in (C,N,M) for v in d.values() for n in v]
assert all(len(n)<=20 for n in allw) and [n for n in allw if ' ' in n]==['Tiger Lily'],[n for n in allw if ' ' in n]
print(len(set(allw)))
s=open('build.py').read()
i=s.index("    const COLORS = "); j=s.index("    const TAKEN =",i)
s=s[:i]+"    const COLORS = "+json.dumps(C)+";\n    const NATURE = "+json.dumps(N)+";\n    const BOTH = "+json.dumps(M)+";\n"+s[j:]
open('build.py','w').write(s)
json.dump(dict(readme="the designer's rule: names are colors a dragon may be, or animals or plants from its home. Hybrids combine both tribes. colors and nature: single names by tribe. both: names that fit both tribes, key is the two tribe ids in A to Z order joined by +. For more hybrid ideas after those, take single names from each parent tribe in turn. Do not join a color and an animal into one name: The designer wants to avoid two-word names, and the only one kept is the designer's own Tiger Lily. The designer does not want names used in the books. Names stay at 20 characters or fewer. designer_first: the designer's own names, show these first.",designer_first={"mud":["Sienna","Mahogany","Ginger"],"sky":["Currant","Canyon"],"sea":["Jellyfish","Conch"],"mud+sky":["Heron","Egret"],"rain+sky":["Tiger Lily","Marigold"],"night+sea":["Tidebringer","Neptune"],"sand+sea":["Oyster","Cove"],"rain+sand":["Pricklypear"],"mud+rain":["Puddle"],"mud+sea":["Puddle"],"night+rain":["Moonbow"],"night+silk":["Moonbow"],"rain+sea":["Cucumber","Rainbow","Parrot","Mandarin"]},colors=C,nature=N,both=M),open('/mnt/project-files/talons-united-art/names.json','w'),indent=1)