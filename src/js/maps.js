// The maps we drew ourselves, and the names that go on them. Never put in a picture of a map from the books, because those belong to the people who made them.
// Each one belongs to a map in scrolls.js with the same name. size is the picture's width and height, and every spot is measured on that.
// A land is a name written on the map. A pin is a number, with its name in the list underneath.
// A spot is [across, down, name]. The name is a page on the Places shelf, so it waits until a fan may see that page.
// If a place has no page, add the book a fan must have read: [across, down, name, read].
// later: pictures that take over once a fan has read a book, as [read, art], so that the picture doesn't give anything away. note: one more line under the map.
const MAP_ART = {
  'The map of Pyrrhia': { art: 'pyrrhia', later: [[4, 'pyrrhia-island'], [9, 'pyrrhia-night']], size: [1200, 860], alt: 'Our drawing of Pyrrhia, shaped like a dragon. Its snowy head is in the north west, with a desert chest below. Mountains run down its back and along its wing in the north. Swamps are in the east and jungle is on the back leg. Its tail is a curl of islands off the east coast.',
    lands: [[312, 245, 'Ice Kingdom'], [350, 485, 'Kingdom of Sand'], [775, 245, 'Sky Kingdom'], [865, 490, 'Mud Kingdom'], [1078, 560, 'Kingdom of the Sea'], [845, 665, 'Rainforest Kingdom'], [408, 732, 'The old Night Kingdom']],
    pins: [[700, 155, "Queen Scarlet's arena"], [705, 440, 'Under the mountain'], [985, 418, 'Diamond Spray Delta'], [1148, 492, 'Summer Palace'], [1120, 715, 'Deep Palace'], [312, 385, "Blaze's fortress"], [440, 405, "Burn's stronghold"], [1120, 92, 'The NightWing island'], [330, 590, 'Scorpion Den'], [600, 628, 'Jade Mountain'], [385, 332, 'Great Ice Cliff'], [560, 412, 'Possibility'], [722, 545, 'Sanctuary']] },
  'The map of Pantala': { art: 'pantala', note: 'The other two Hives are Tsetse Hive and Vinegaroon Hive, but we don’t know which is which.', size: [1200, 860], alt: 'Our drawing of Pantala, shaped like a dragon with its head in the north east, a wing in the west and its tail in the south. Nine tall Hives stand in a big ring, joined by bridges, with grass all around them. A dark jungle covers the head.',
    lands: [[872, 165, 'Poison Jungle'], [262, 480, 'Beetle Lake', 11], [498, 760, 'Lake Scorpion', 11], [1040, 478, 'Dragonfly Bay', 11]],
    pins: [[540, 576, 'Cicada Hive'], [985, 412, 'Wasp Hive'], [1036, 560, 'Jewel Hive'], [850, 604, 'Bloodworm Hive'], [690, 630, 'Mantis Hive', 11], [420, 486, 'Hornet Hive', 11], [760, 330, 'Yellowjacket Hive', 11]] },
  'The map in the Book of Clearsight': { art: 'route', size: [1200, 500], alt: 'Our drawing of the way across the ocean. Small islands make a trail between Pantala and Pyrrhia.',
    lands: [[240, 195, 'Pantala'], [858, 240, 'Pyrrhia']], pins: [] },
  'The map of old Pyrrhia': { art: 'old', size: [1200, 860], alt: 'Our drawing of Pyrrhia long ago. It is shaped like a dragon, just like now, but the front leg in the south west is much bigger.',
    lands: [[312, 245, 'Ice Kingdom', 'd'], [350, 485, 'Kingdom of Sand', 'd'], [775, 245, 'Sky Kingdom', 'd'], [865, 490, 'Mud Kingdom', 'd'], [1078, 560, 'Kingdom of the Sea', 'd'], [845, 665, 'Rainforest Kingdom', 'd'], [400, 745, 'Night Kingdom', 'd']], pins: [] },
  'The humans’ map of Pyrrhia': { art: 'pyrrhia', size: [1200, 860], alt: 'Our drawing of Pyrrhia, shaped like a dragon, with the names humans might use.',
    lands: [[312, 245, 'Ice dragons', 's'], [350, 485, 'Sand dragons', 's'], [775, 245, 'Mountain dragons', 's'], [865, 490, 'Swamp dragons', 's'], [1078, 560, 'Sea dragons', 's'], [845, 665, 'Rainforest dragons', 's']],
    pins: [[575, 540, 'Valor'], [705, 335, 'Talisman']] },
};
