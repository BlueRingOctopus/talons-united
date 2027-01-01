// The maps we drew ourselves, and the names that go on them. The maps in the books show where things go. Never put in a picture of one, or trace it, because those belong to the people who made them.
// Each one belongs to a map in scrolls.js with the same name. size is the picture's width and height, and every spot is measured on that.
// A land is a name written on the map. A pin is a number, with its name in the list underneath.
// A spot is [across, down, name]. The name is a page on the Places shelf, so it waits until a fan may see that page.
// If a place has no page, add the book a fan must have read: [across, down, name, read].
// later: pictures that take over once a fan has read a book, as [read, art], so that the picture doesn't give anything away. note: one more line under the map.
const MAP_ART = {
  'The map of Pyrrhia': { art: 'pyrrhia', later: [[4, 'pyrrhia-island'], [9, 'pyrrhia-night']], size: [1200, 860], alt: 'Our drawing of Pyrrhia, shaped like a dragon. Its snowy head is in the north west, with a desert neck and chest below. A mountain wing reaches up to the north east. Swamps and jungle are in the south east, and a long tail curls up around a ring of islands.',
    lands: [[318, 232, 'Ice Kingdom'], [330, 560, 'Kingdom of Sand'], [700, 232, 'Sky Kingdom'], [785, 548, 'Mud Kingdom'], [922, 352, 'Kingdom of the Sea'], [765, 684, 'Rainforest Kingdom'], [138, 672, 'The old Night Kingdom']],
    pins: [[632, 290, "Queen Scarlet's arena"], [668, 395, 'Under the mountain'], [778, 450, 'Diamond Spray Delta'], [912, 284, 'Summer Palace'], [985, 440, 'Deep Palace'], [290, 430, "Blaze's fortress"], [345, 492, "Burn's stronghold"], [690, 66, 'The NightWing island'], [395, 612, 'Scorpion Den'], [508, 655, 'Jade Mountain'], [330, 388, 'Great Ice Cliff'], [450, 505, 'Possibility'], [545, 560, 'Sanctuary']] },
  'The map of Pantala': { art: 'pantala', size: [1200, 860], alt: 'Our drawing of Pantala, shaped like a dragon. A dark jungle covers its head in the north east. Its wings spread out to the west, and its tail curls round in the south. Nine tall Hives stand in a big ring, joined by bridges.',
    lands: [[890, 118, 'Poison Jungle'], [262, 322, 'Beetle Lake', 11], [724, 722, 'Lake Scorpion', 11], [930, 430, 'Dragonfly Bay', 11]],
    pins: [[436, 622, 'Cicada Hive'], [670, 312, 'Wasp Hive'], [704, 446, 'Jewel Hive'], [656, 548, 'Bloodworm Hive'], [540, 372, 'The abyss'], [540, 690, 'Mantis Hive', 11], [428, 500, 'Hornet Hive', 11], [390, 392, 'Vinegaroon Hive', 11], [492, 240, 'Tsetse Hive', 11], [632, 228, 'Yellowjacket Hive', 11]] },
  'The map in the Book of Clearsight': { art: 'route', size: [1200, 500], alt: 'Our drawing of the way across the ocean. Small islands make a trail between Pantala and Pyrrhia.',
    lands: [[240, 195, 'Pantala'], [856, 268, 'Pyrrhia']], pins: [] },
  'The map of old Pyrrhia': { art: 'old', size: [1200, 860], alt: 'Our drawing of Pyrrhia long ago. It is shaped like a dragon, just like now, but the front leg in the south west is much bigger.',
    lands: [[318, 232, 'Ice Kingdom', 'd'], [330, 560, 'Kingdom of Sand', 'd'], [700, 232, 'Sky Kingdom', 'd'], [785, 548, 'Mud Kingdom', 'd'], [922, 352, 'Kingdom of the Sea', 'd'], [765, 684, 'Rainforest Kingdom', 'd'], [275, 735, 'Night Kingdom', 'd']], pins: [[508, 655, 'Jade Mountain', 'd'], [778, 450, 'Diamond Spray Delta', 'd']] },
  'The humans’ map of Pyrrhia': { art: 'pyrrhia', size: [1200, 860], alt: 'Our drawing of Pyrrhia, shaped like a dragon, with the names humans might use.',
    lands: [[318, 232, 'Ice dragons', 's'], [330, 560, 'Sand dragons', 's'], [700, 232, 'Mountain dragons', 's'], [800, 548, 'Swamp dragons', 's'], [922, 352, 'Sea dragons', 's'], [765, 684, 'Rainforest dragons', 's']],
    pins: [[478, 575, 'Valor'], [668, 372, 'Talisman'], [650, 560, 'The Indestructible City'], [960, 560, 'Safe Harbor', 's']] },
};
