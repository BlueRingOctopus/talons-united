// The maps we drew ourselves, and the names that go on them. Never put in a picture of a map from the books, because those belong to the people who made them.
// Each one belongs to a map in scrolls.js with the same name. size is the picture's width and height, and every spot is measured on that.
// A land is a name written on the map. A pin is a number, with its name in the list underneath.
// A spot is [across, down, name]. The name is a page on the Places shelf, so it waits until a fan may see that page.
// If a place has no page, add the book a fan must have read: [across, down, name, read].
// later: pictures that take over once a fan has read a book, as [read, art], so that the picture doesn't give anything away. note: one more line under the map.
const MAP_ART = {
  'The map of Pyrrhia': { art: 'pyrrhia', later: [[4, 'pyrrhia-island'], [9, 'pyrrhia-night']], size: [1200, 860], alt: 'Our drawing of Pyrrhia. Snow is in the north west, with desert below it. Mountains run down the middle, with swamps to the east, jungle to the south, and a ring of islands off the east coast.',
    lands: [[330, 205, 'Ice Kingdom'], [330, 500, 'Kingdom of Sand'], [800, 255, 'Sky Kingdom'], [868, 478, 'Mud Kingdom'], [1065, 455, 'Kingdom of the Sea'], [765, 690, 'Rainforest Kingdom'], [390, 760, 'The old Night Kingdom']],
    pins: [[690, 265, "Queen Scarlet's arena"], [700, 400, 'Under the mountain'], [915, 335, 'Diamond Spray Delta'], [1020, 300, 'Summer Palace'], [1150, 590, 'Deep Palace'], [290, 400, "Blaze's fortress"], [440, 420, "Burn's stronghold"], [880, 72, 'The NightWing island'], [310, 590, 'Scorpion Den'], [600, 640, 'Jade Mountain'], [420, 325, 'Great Ice Cliff'], [560, 385, 'Possibility'], [735, 510, 'Sanctuary']] },
  'The map of Pantala': { art: 'pantala', note: 'The other two Hives are Tsetse Hive and Vinegaroon Hive, but we don’t know which is which.', size: [1200, 860], alt: 'Our drawing of Pantala. Nine tall Hives stand in a big ring, joined by bridges, with grass all around them. A dark jungle is in the north east.',
    lands: [[965, 165, 'Poison Jungle'], [285, 420, 'Beetle Lake', 11], [600, 762, 'Lake Scorpion', 11], [1080, 365, 'Dragonfly Bay', 11]],
    pins: [[495, 585, 'Cicada Hive'], [905, 355, 'Wasp Hive'], [1040, 520, 'Jewel Hive'], [795, 600, 'Bloodworm Hive'], [640, 660, 'Mantis Hive', 11], [410, 480, 'Hornet Hive', 11], [760, 310, 'Yellowjacket Hive', 11]] },
  'The map in the Book of Clearsight': { art: 'route', size: [1200, 500], alt: 'Our drawing of the way across the ocean. Small islands make a trail between Pantala and Pyrrhia.',
    lands: [[240, 195, 'Pantala'], [900, 205, 'Pyrrhia']], pins: [] },
  'The map of old Pyrrhia': { art: 'old', size: [1200, 860], alt: 'Our drawing of Pyrrhia long ago. It looks a lot like Pyrrhia now, but the land in the south west is much bigger.',
    lands: [[330, 205, 'Ice Kingdom', 'd'], [330, 500, 'Kingdom of Sand', 'd'], [775, 235, 'Sky Kingdom', 'd'], [868, 478, 'Mud Kingdom', 'd'], [1065, 455, 'Kingdom of the Sea', 'd'], [765, 690, 'Rainforest Kingdom', 'd'], [400, 765, 'Night Kingdom', 'd']], pins: [] },
  'The humans’ map of Pyrrhia': { art: 'pyrrhia', size: [1200, 860], alt: 'Our drawing of Pyrrhia, with the names humans might use.',
    lands: [[330, 205, 'Ice dragons', 's'], [330, 500, 'Sand dragons', 's'], [775, 235, 'Mountain dragons', 's'], [868, 478, 'Swamp dragons', 's'], [1065, 455, 'Sea dragons', 's'], [765, 690, 'Rainforest dragons', 's']],
    pins: [[575, 480, 'Valor'], [705, 450, 'Talisman']] },
};
