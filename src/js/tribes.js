// Words, colors and pictures for each tribe page.
// "from" is the book a fan must finish before the tribe shows up anywhere on the site.
// A power with a book number after it waits for that book. Until then, the page shows the pair that follows it.
const TRIBES = {
 "sky": {
  "name": "SkyWings",
  "one": "SkyWing",
  "home": "High mountain peaks",
  "intro": "Big wings, hot tempers and the fastest flying around. SkyWings feel most at home where the air is thin.",
  "colors": {
   "deep": "#6d1522",
   "ink": "#5a0f1c",
   "acc": "#ffd65a",
   "tint": "#fff0e2",
   "sky": "#ff9a62",
   "mid": "#c03a26",
   "btn": "#6d1522",
   "btnInk": "#ffffff"
  },
  "place": "land-sky.svg",
  "land": "land-sky.svg",
  "dragon": "big-dragon-sky.webp",
  "pose": "big-skyfull.webp",
  "ratio": "1080 / 740",
  "alt": "A SkyWing in flight over its home",
  "parts": [
   {
    "where": "Wings",
    "text": "Huge wings, made for speed and long flights.",
    "x": "28%",
    "y": "41%"
   },
   {
    "where": "Head",
    "text": "We drew long horns with a little wave.",
    "x": "70%",
    "y": "33%"
   },
   {
    "where": "Scales",
    "text": "Red, orange and gold, like a sunset.",
    "x": "46%",
    "y": "67%"
   },
   {
    "where": "Tail",
    "text": "We drew it long and thin, with a plain tip.",
    "x": "16%",
    "y": "89%"
   }
  ],
  "powers": [
   [
    "Breathes fire",
    "Most have strong flames. A few have far too much fire, or none."
   ],
   [
    "Flies fast",
    "Few dragons can catch one in open sky."
   ],
   [
    "Loves heights",
    "At ease on cliffs that make others dizzy."
   ]
  ],
  "more": [
   [
    "Shades of sunset",
    "Some are deep red. Others are orange, gold or even pink."
   ],
   [
    "Ready to fight",
    "SkyWings are bold, and strong in a battle."
   ],
   [
    "Too hot to touch",
    "Once in a while, one hatches with scales that burn."
   ]
  ]
 },
 "sea": {
  "name": "SeaWings",
  "one": "SeaWing",
  "home": "Islands and deep water",
  "intro": "SeaWings live between the waves and the shore. They can talk to each other in the dark, without making a sound.",
  "colors": {
   "deep": "#063a63",
   "ink": "#06304f",
   "acc": "#c9ff8a",
   "tint": "#e4f6f3",
   "sky": "#7fd9dc",
   "mid": "#0b6a8c",
   "btn": "#063a63",
   "btnInk": "#ffffff"
  },
  "place": "scene-sea.webp",
  "land": "land-sea.svg",
  "dragon": "big-dragon-sea.webp",
  "pose": "pose-sea.webp",
  "ratio": "1120 / 800",
  "alt": "A SeaWing swimming over a coral reef",
  "parts": [
   {
    "where": "Wings",
    "text": "Royal SeaWings have glowing swirls under theirs.",
    "x": "35%",
    "y": "21%"
   },
   {
    "where": "Head",
    "text": "Gills on the neck, for breathing under water.",
    "x": "82%",
    "y": "49%"
   },
   {
    "where": "Scales",
    "text": "Blue and green. We drew glowing scales from nose to tail.",
    "x": "54%",
    "y": "54%"
   },
   {
    "where": "Tail",
    "text": "Strong and heavy, for pushing through the sea.",
    "x": "12%",
    "y": "66%"
   }
  ],
  "powers": [
   [
    "Breathes under water",
    "Gills let a SeaWing stay down as long as it likes."
   ],
   [
    "Glows in the dark",
    "Flashing stripes make a secret language."
   ],
   [
    "Sees in deep water",
    "Dark water looks clear to a SeaWing."
   ]
  ],
  "more": [
   [
    "No fire",
    "Life under the waves means no flames."
   ],
   [
    "Webbed feet",
    "Skin between the claws helps them swim fast."
   ],
   [
    "Big splash",
    "One hard smack of the tail can start a wave."
   ]
  ]
 },
 "rain": {
  "name": "RainWings",
  "one": "RainWing",
  "home": "Warm, wet rainforest",
  "intro": "Easy to like and hard to spot. A RainWing can match a leaf, a flower or the sky behind it.",
  "colors": {
   "deep": "#5a125f",
   "ink": "#4a0d50",
   "acc": "#ffd84a",
   "tint": "#e9f9ef",
   "sky": "#8fe0c0",
   "mid": "#b01e6a",
   "btn": "#5a125f",
   "btnInk": "#ffffff"
  },
  "place": "scene-jungle.webp",
  "land": "land-rain.svg",
  "dragon": "big-dragon-rain.webp",
  "pose": "pose-rain.webp",
  "ratio": "1100 / 1080",
  "alt": "A RainWing hanging upside down from a jungle branch by its tail",
  "parts": [
   {
    "where": "Wings",
    "text": "Bright wings that vanish when they need to.",
    "x": "88%",
    "y": "45%"
   },
   {
    "where": "Head",
    "text": "Sharp fangs. We added a ruffle at the neck.",
    "x": "63%",
    "y": "84%"
   },
   {
    "where": "Scales",
    "text": "Any color at all. It changes with their mood. We drew ringed dots and looping lines down the back.",
    "x": "54%",
    "y": "55%"
   },
   {
    "where": "Tail",
    "text": "Curls around branches like an extra hand.",
    "x": "60%",
    "y": "14%"
   }
  ],
  "powers": [
   [
    "Changes color",
    "Good for hiding, and for showing off."
   ],
   [
    "Shoots venom",
    "A rare power, kept for real danger."
   ],
   [
    "Climbs anywhere",
    "That curling tail keeps them safe in the treetops."
   ]
  ],
  "more": [
   [
    "No fire",
    "They use venom and hiding instead of flames."
   ],
   [
    "Good at voices",
    "RainWings can copy the calls of birds."
   ],
   [
    "Dark venom",
    "It comes from the fangs, and it is black."
   ]
  ]
 },
 "sand": {
  "name": "SandWings",
  "one": "SandWing",
  "home": "Hot, open desert",
  "intro": "Tough, sharp and hard to surprise. SandWings can go a long time without water, and their tails keep others polite.",
  "colors": {
   "deep": "#5e3212",
   "ink": "#4b260c",
   "acc": "#ffd98a",
   "tint": "#fff5da",
   "sky": "#ffd98a",
   "mid": "#96591c",
   "btn": "#5e3212",
   "btnInk": "#ffffff"
  },
  "place": "scene-sand.webp",
  "land": "land-sand.svg",
  "dragon": "big-dragon-sand.webp",
  "pose": "pose-sand.webp",
  "ratio": "1230 / 790",
  "alt": "A SandWing drinking from a small pool beside a cactus",
  "parts": [
   {
    "where": "Wings",
    "text": "Pale wings that match the dunes.",
    "x": "28%",
    "y": "29%"
   },
   {
    "where": "Head",
    "text": "Shiny black eyes and a forked black tongue. We added a small spike on the nose.",
    "x": "71%",
    "y": "71%"
   },
   {
    "where": "Scales",
    "text": "Pale yellow or white, the color of sand.",
    "x": "41%",
    "y": "54%"
   },
   {
    "where": "Tail",
    "text": "A curved barb at the tip. It is poisonous.",
    "x": "8%",
    "y": "50%"
   }
  ],
  "powers": [
   [
    "Poison tail",
    "One look at the barb is often enough."
   ],
   [
    "Lasts without water",
    "A dry week is nothing to a SandWing."
   ],
   [
    "Hides in sand",
    "Lies flat and all but disappears."
   ]
  ],
  "more": [
   [
    "Breathes fire",
    "The tail isn't the only thing to watch out for."
   ],
   [
    "Like a scorpion",
    "The tail curls up, ready to sting."
   ],
   [
    "Desert colors",
    "Pale scales are hard to see against the sand."
   ]
  ]
 },
 "mud": {
  "name": "MudWings",
  "one": "MudWing",
  "home": "Swamps and warm marshes",
  "intro": "Loyal and strong. MudWings grow up in close groups of brothers and sisters, and they look after each other.",
  "colors": {
   "deep": "#40211a",
   "ink": "#3a1c14",
   "acc": "#f0c890",
   "tint": "#f7ecd9",
   "sky": "#d9b98f",
   "mid": "#85492a",
   "btn": "#40211a",
   "btnInk": "#ffffff"
  },
  "place": "scene-mud.webp",
  "land": "land-mud.svg",
  "dragon": "big-dragon-mud.webp",
  "pose": "pose-mud.webp",
  "ratio": "1150 / 760",
  "alt": "A MudWing standing on a muddy bank in a swamp",
  "parts": [
   {
    "where": "Wings",
    "text": "We drew them broad and strong.",
    "x": "25%",
    "y": "33%"
   },
   {
    "where": "Head",
    "text": "Large and flat, with the nose holes on top. We drew the nose a little raised.",
    "x": "77%",
    "y": "31%"
   },
   {
    "where": "Scales",
    "text": "Brown and amber, thick as armor. We added dark orange.",
    "x": "45%",
    "y": "60%"
   },
   {
    "where": "Tail",
    "text": "We drew it thick, with a small point.",
    "x": "12%",
    "y": "89%"
   }
  ],
  "powers": [
   [
    "Very strong",
    "Built for hard work and hard fights."
   ],
   [
    "Holds its breath",
    "Can hide under mud for a long, long time."
   ],
   [
    "Fire when warm",
    "A warm MudWing can breathe fire. A cold one can't."
   ]
  ],
  "more": [
   [
    "A bit of gold",
    "Some have amber or gold scales underneath."
   ],
   [
    "One long breath",
    "Some can stay under for about an hour."
   ],
   [
    "Hard to find",
    "Brown scales and brown mud look a lot alike."
   ]
  ]
 },
 "ice": {
  "name": "IceWings",
  "one": "IceWing",
  "home": "Frozen land in the far north",
  "intro": "Proud, careful and very cold. IceWings live where most dragons would freeze before breakfast.",
  "colors": {
   "deep": "#1d4a7d",
   "ink": "#143a66",
   "acc": "#bfe6ff",
   "tint": "#eaf6fd",
   "sky": "#a9d8f5",
   "mid": "#2b6cab",
   "btn": "#1d4a7d",
   "btnInk": "#ffffff"
  },
  "place": "scene-ice.webp",
  "land": "land-ice.svg",
  "dragon": "big-dragon-ice.webp",
  "pose": "pose-ice.webp",
  "ratio": "1204 / 960",
  "alt": "An IceWing carrying a polar bear in its front claws over a snowy glacier",
  "parts": [
   {
    "where": "Wings",
    "text": "Pale wings that shine like frost.",
    "x": "28%",
    "y": "22%"
   },
   {
    "where": "Head",
    "text": "A forked blue tongue. We added lots of icy spikes.",
    "x": "76%",
    "y": "33%"
   },
   {
    "where": "Scales",
    "text": "White, silver and light blue.",
    "x": "41%",
    "y": "50%"
   },
   {
    "where": "Tail",
    "text": "As thin as a whip, with a bunch of icicles at the end.",
    "x": "9%",
    "y": "60%"
   }
  ],
  "powers": [
   [
    "Freezing breath",
    "Turns what it touches to ice."
   ],
   [
    "Doesn't feel the cold",
    "Snowstorms are just weather."
   ],
   [
    "Grips the ice",
    "Ridged claws hold on where others slip."
   ]
  ],
  "more": [
   [
    "No fire",
    "Their breath is cold, not hot."
   ],
   [
    "Bright light is fine",
    "Sun on snow doesn't hurt their eyes."
   ],
   [
    "Snowy colors",
    "Silver and pale blue blend in with the ice."
   ]
  ]
 },
 "night": {
  "name": "NightWings",
  "one": "NightWing",
  "home": "A secret place",
  "intro": "Quiet, clever and full of secrets. NightWings like other tribes to wonder what they know.",
  "colors": {
   "deep": "#1c1342",
   "ink": "#ffffff",
   "acc": "#cfc7f5",
   "tint": "#eeebfb",
   "sky": "#5a3f94",
   "mid": "#5a3f94",
   "btn": "#cfc7f5",
   "btnInk": "#1c1342"
  },
  "place": "scene-night.webp",
  "land": "land-night.svg",
  "dragon": "big-dragon-night.webp",
  "pose": "pose-night.webp",
  "ratio": "1240 / 1045",
  "alt": "A NightWing sitting on the ground at night, looking up at three moons",
  "parts": [
   {
    "where": "Wings",
    "text": "Silver scales underneath, like stars at night.",
    "x": "22%",
    "y": "48%"
   },
   {
    "where": "Head",
    "text": "A forked black tongue. We drew straight horns.",
    "x": "66%",
    "y": "31%"
   },
   {
    "where": "Scales",
    "text": "Black as midnight. We added some purple.",
    "x": "43%",
    "y": "66%"
   },
   {
    "where": "Tail",
    "text": "We drew it slim, with a pale tip.",
    "x": "17%",
    "y": "91%"
   }
  ],
  "powers": [
   [
    "Breathes fire",
    "Bright flames from a dark dragon."
   ],
   [
    "Hides in the dark",
    "A NightWing at midnight is almost invisible."
   ],
   [
    "Says it can see the future",
    "Is it true? You'll have to read to find out."
   ]
  ],
  "more": [
   [
    "Two looks",
    "Dark on top, with silver specks under the wings."
   ],
   [
    "Keeps secrets",
    "Other tribes don't know where NightWings live."
   ],
   [
    "Same tongue",
    "SandWings have a forked black tongue too."
   ]
  ]
 },
 "silk": {
  "name": "SilkWings",
  "one": "SilkWing",
  "home": "The far continent, Pantala",
  "intro": "Gentle and patient. SilkWings hatch without wings and grow them later, a little like butterflies.",
  "colors": {
   "deep": "#3a2a8a",
   "ink": "#2c1f70",
   "acc": "#ffe08a",
   "tint": "#fff0f6",
   "sky": "#ffb8d8",
   "mid": "#9a3f9e",
   "btn": "#3a2a8a",
   "btnInk": "#ffffff"
  },
  "place": "scene-silk.webp",
  "land": "land-silk.svg",
  "dragon": "big-dragon-silk.webp",
  "pose": "pose-silk.webp",
  "ratio": "1200 / 880",
  "alt": "A SilkWing sitting in a flower field, weaving at a loom",
  "parts": [
   {
    "where": "Wings",
    "text": "Four huge wings, like a butterfly's. We made up the patterns.",
    "x": "23%",
    "y": "32%"
   },
   {
    "where": "Head",
    "text": "Two long feelers that sense tiny movements.",
    "x": "57%",
    "y": "29%"
   },
   {
    "where": "Scales",
    "text": "Any color except black.",
    "x": "40%",
    "y": "62%"
   },
   {
    "where": "Tail",
    "text": "We drew it long, with a plain tip.",
    "x": "14%",
    "y": "90%"
   }
  ],
  "powers": [
   [
    "Spins silk",
    "Threads come from the wrists."
   ],
   [
    "Grows wings later",
    "Their wings come in when they are six."
   ],
   [
    "Feels the air",
    "Feelers pick up what eyes miss."
   ]
  ],
  "more": [
   [
    "Good at weaving",
    "SilkWings turn their silk into cloth and pictures."
   ],
   [
    "Never black",
    "That's one way to tell them from HiveWings."
   ],
   [
    "Small at first",
    "Young ones can't fly until their wings grow."
   ]
  ],
  "from": 11
 },
 "hive": {
  "name": "HiveWings",
  "one": "HiveWing",
  "home": "Tall hives on Pantala",
  "intro": "Bold colors and lots of surprises. No two HiveWings have quite the same powers.",
  "colors": {
   "deep": "#3a1c14",
   "ink": "#3a1c14",
   "acc": "#ffc94d",
   "tint": "#fff4d2",
   "sky": "#ffc94d",
   "mid": "#a8450f",
   "btn": "#3a1c14",
   "btnInk": "#ffffff"
  },
  "place": "scene-hive.webp",
  "land": "land-hive.svg",
  "dragon": "big-dragon-hive.webp",
  "pose": "pose-hive.webp",
  "ratio": "1110 / 770",
  "alt": "A HiveWing flying low over a dry savannah",
  "parts": [
   {
    "where": "Wings",
    "text": "Four clear wings. We drew them long and narrow.",
    "x": "23%",
    "y": "34%"
   },
   {
    "where": "Head",
    "text": "We drew dark, curved horns and a sharp look.",
    "x": "83%",
    "y": "74%"
   },
   {
    "where": "Scales",
    "text": "Red, yellow or orange, always with some black.",
    "x": "53%",
    "y": "62%"
   },
   {
    "where": "Tail",
    "text": "Some have a stinger here. Ours has a plain tip.",
    "x": "13%",
    "y": "37%"
   }
  ],
  "powers": [
   [
    "Different powers",
    "Each HiveWing gets its own mix."
   ],
   [
    "Stings",
    "Some have stingers in their wrists."
   ],
   [
    "Nasty surprises",
    "A few can spray acid, or let out an awful smell."
   ]
  ],
  "more": [
   [
    "Always some black",
    "Look for it mixed in with the bright scales."
   ],
   [
    "Venom",
    "Some carry it in their teeth or claws."
   ],
   [
    "Can't move!",
    "A few can make another dragon freeze in place."
   ]
  ],
  "from": 11
 },
 "leaf": {
  "name": "LeafWings",
  "one": "LeafWing",
  "home": "Deep jungle on Pantala",
  "intro": "Fierce friends of everything green. LeafWings remember what other tribes would like to forget.",
  "colors": {
   "deep": "#173f26",
   "ink": "#163a22",
   "acc": "#c8ec7c",
   "tint": "#f1f8df",
   "sky": "#bfe39a",
   "mid": "#3b7a2e",
   "btn": "#173f26",
   "btnInk": "#ffffff"
  },
  "place": "scene-leaf.webp",
  "land": "land-leaf.svg",
  "dragon": "big-dragon-leaf.webp",
  "pose": "pose-leaf.webp",
  "ratio": "1130 / 785",
  "alt": "A LeafWing standing in the jungle near a small house made of leaves",
  "parts": [
   {
    "where": "Wings",
    "text": "A few lines run through them, like the veins on a leaf.",
    "x": "34%",
    "y": "27%"
   },
   {
    "where": "Head",
    "text": "We drew long, wavy horns and gold scales on the nose.",
    "x": "77%",
    "y": "33%"
   },
   {
    "where": "Scales",
    "text": "Green and brown. We added gold scales on the feet.",
    "x": "45%",
    "y": "61%"
   },
   {
    "where": "Tail",
    "text": "We drew it long, with a plain tip.",
    "x": "14%",
    "y": "85%"
   }
  ],
  "powers": [
   [
    "Soaks up sunshine",
    "Sunlight gives them energy."
   ],
   [
    "Great gardeners",
    "They know how to help things grow."
   ],
   [
    "Leafspeak",
    "A few have special power over plants.",
    13,
    [
     "Leafy wings",
     "Their wings look a lot like leaves."
    ]
   ]
  ],
  "more": [
   [
    "Careful in the jungle",
    "Some plants there are dangerous. LeafWings know which ones."
   ],
   [
    "Hard to spot",
    "Green and brown scales blend in with the trees."
   ],
   [
    "Knows plants",
    "LeafWings take good care of growing things."
   ]
  ],
  "from": 11
 }
};
