// The maps we drew ourselves, and the names that go on them. The maps in the books show where things go. Never put in a picture of one, or trace it, because those belong to the people who made them.
// Each one belongs to a map in scrolls.js with the same name. box is the left edge, top edge, width and height of the picture, and every spot is measured inside that.
// A land is a name written on the map. A pin is a number, with its name in the list underneath.
// A spot is [across, down, name]. The name is a page on the Places shelf, so it waits until a fan may see that page.
// If a place has no page, add the book a fan must have read: [across, down, name, read].
// later: pictures that take over once a fan has read a book, as [read, art], so that the picture doesn't give anything away. note: one more line under the map.
const BOX = [-40, -40, 1280, 940];
const MAP_ART = {
  'The map of Pyrrhia': { art: 'pyrrhia', later: [[4, 'pyrrhia-island'], [9, 'pyrrhia-night']], box: BOX, alt: 'Our drawing of Pyrrhia, shaped like a dragon. Its snowy head is in the north west, with a desert neck and chest below. A mountain wing reaches up to the north east. Swamps and jungle are in the south east, and a long tail curls up around a ring of islands. Little castles and towns are dotted about, and sea monsters swim round the edge.',
    lands: [[318, 232, 'Ice Kingdom'], [270, 594, 'Kingdom of Sand'], [800, 222, 'Sky Kingdom'], [872, 538, 'Mud Kingdom'], [922, 352, 'Kingdom of the Sea'], [765, 684, 'Rainforest Kingdom'], [138, 672, 'The old Night Kingdom']],
    pins: [[632, 290, "Queen Scarlet's arena"], [545, 470, 'Under the mountain'], [778, 450, 'Diamond Spray Delta'], [912, 258, 'Summer Palace'], [985, 440, 'Deep Palace'], [264, 432, "Blaze's fortress"], [345, 528, "Burn's stronghold"], [690, 106, 'The NightWing island'], [395, 645, 'Scorpion Den'], [508, 706, 'Jade Mountain'], [330, 388, 'Great Ice Cliff'], [448, 532, 'Possibility'], [545, 586, 'Sanctuary']] },
  'The map of Pantala': { art: 'pantala', box: BOX, alt: 'Our drawing of Pantala, shaped like a dragon. A dark jungle covers its head in the north east. Its wings spread out to the west, and its tail curls round in the south. Nine tall Hives stand in a big ring, joined by bridges.',
    lands: [[890, 118, 'Poison Jungle'], [282, 300, 'Beetle Lake', 11], [826, 744, 'Lake Scorpion', 11], [930, 430, 'Dragonfly Bay', 11]],
    pins: [[436, 648, 'Cicada Hive'], [670, 338, 'Wasp Hive'], [704, 472, 'Jewel Hive'], [656, 574, 'Bloodworm Hive'], [540, 408, 'The abyss'], [540, 716, 'Mantis Hive', 11], [428, 526, 'Hornet Hive', 11], [390, 418, 'Vinegaroon Hive', 11], [492, 266, 'Tsetse Hive', 11], [632, 254, 'Yellowjacket Hive', 11]] },
  'The map in the Book of Clearsight': { art: 'route', box: [-40, 150, 1280, 580], alt: 'Our drawing of the way across the ocean. Small islands make a trail between Pantala and Pyrrhia.',
    lands: [[250, 455, 'Pantala'], [905, 455, 'Pyrrhia']], pins: [] },
  'The map of old Pyrrhia': { art: 'old', box: BOX, alt: 'Our drawing of Pyrrhia long ago. It is shaped like a dragon, just like now, but the front leg in the south west is much bigger.',
    lands: [[318, 232, 'Ice Kingdom', 'd'], [270, 594, 'Kingdom of Sand', 'd'], [800, 222, 'Sky Kingdom', 'd'], [872, 538, 'Mud Kingdom', 'd'], [922, 352, 'Kingdom of the Sea', 'd'], [765, 684, 'Rainforest Kingdom', 'd'], [275, 735, 'Night Kingdom', 'd']], pins: [[508, 706, 'Jade Mountain', 'd'], [778, 450, 'Diamond Spray Delta', 'd']] },
  'The humans’ map of Pyrrhia': { art: 'humans', box: BOX, alt: 'Our drawing of Pyrrhia, shaped like a dragon, with the names humans might use.',
    lands: [[318, 232, 'Ice dragons', 's'], [270, 594, 'Sand dragons', 's'], [800, 222, 'Mountain dragons', 's'], [872, 538, 'Swamp dragons', 's'], [922, 352, 'Sea dragons', 's'], [765, 684, 'Rainforest dragons', 's']],
    pins: [[478, 575, 'Valor'], [668, 372, 'Talisman'], [672, 596, 'The Indestructible City'], [1000, 588, 'Safe Harbor', 's']] },
};
