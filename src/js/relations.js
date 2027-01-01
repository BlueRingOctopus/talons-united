// Who is who to whom: family, partners, friends, guardians and enemies. Shown on the pages for dragons and humans.
// An @ in a label below stands for the name of the dragon whose page it is.
// kin(read, type, who, whom, note). Each link is written once, and shows up on both pages.
//   read: a book number, or the letter of an extra book (see EXTRAS in dragons.js). who and whom can hold several names with commas.
//   type: one of the types in KIN below. For parent, grand, aunt, ancestor, raised, teacher, guard and likes, "who" is the older one, or the one who does it.
//   note: a few words in our own words. Use names, not "her" or "him", because it is read on both pages.
// If the same two are listed twice in one group, the last one the fan may see wins. So a surprise can replace what everyone thought before.
//   Someone listed as a partner or very close is not listed as a friend as well.
const RELATIONS = [];
const KIN = {
  parent: { group: 'Family', she: ['Mother', 'Daughter'], he: ['Father', 'Son'], they: ['Parent', 'Child'] },
  sibling: { group: 'Family', she: 'Sister', he: 'Brother', they: 'Brother or sister' },
  half: { group: 'Family', she: 'Half-sister', he: 'Half-brother', they: 'Half-sibling' },
  grand: { group: 'Family', she: ['Grandmother', 'Granddaughter'], he: ['Grandfather', 'Grandson'], they: ['Grandparent', 'Grandchild'] },
  aunt: { group: 'Family', she: ['Aunt', 'Niece'], he: ['Uncle', 'Nephew'], they: ['Aunt or uncle', 'Niece or nephew'] },
  cousin: { group: 'Family', any: 'Cousin' },
  ancestor: { group: 'Family', any: ['Ancestor', 'Descendant'] },
  partner: { group: 'Partners and crushes', any: 'Partner' },
  close: { group: 'Partners and crushes', any: 'Very close' },
  promised: { group: 'Partners and crushes', any: 'Was meant to marry' },
  likes: { group: 'Partners and crushes', any: ['Has a crush on @', 'Crush'] },
  best: { group: 'Friends', any: 'Best friend' },
  friend: { group: 'Friends', any: 'Friend' },
  raised: { group: 'Guardians and helpers', any: ['Looked after @', 'Was looked after by @'] },
  teacher: { group: 'Guardians and helpers', any: ['Teacher', 'Student'] },
  guard: { group: 'Guardians and helpers', any: ['Bodyguard', 'Protected by @'] },
  enemy: { group: 'Rivals and enemies', any: 'Enemy' },
  rival: { group: 'Rivals and enemies', any: 'Rival' },
};
// Humans, because their pages don't say.
const SHE = new Set(['Ivy', 'Wren', 'Rose', 'Rowan', 'Violet', 'Daffodil']), HE = new Set(['Leaf', 'Stone', 'Heath', 'The Invincible Lord']);
{
  const list = (s) => s.split(', ');
  const kin = (read, type, who, whom, note = '') => { for (const a of list(who)) for (const b of list(whom)) RELATIONS.push([read, type, a, b, note]); };
  // Everyone in the list is linked to everyone else in it.
  const all = (read, type, names, note) => list(names).forEach((a, i, l) => l.slice(i + 1).forEach((b) => kin(read, type, a, b, note)));

  // The dragonets of destiny.
  all(1, 'best', 'Clay, Tsunami, Glory, Starflight, Sunny', 'They grew up together under the mountain.');
  kin(1, 'raised', 'Kestrel, Dune, Webs', 'Clay, Tsunami, Glory, Starflight, Sunny', 'One of the three guardians under the mountain.');
  kin(1, 'parent', 'Cattail', 'Clay', 'Cattail gave up Clay’s egg to the Talons of Peace.');
  kin(1, 'parent', 'Cattail', 'Reed, Marsh, Umber, Sora, Pheasant, Crane');
  kin(1, 'aunt', 'Asha', 'Clay', 'Asha carried Clay’s egg to the Talons of Peace, and died soon after.');
  all(1, 'sibling', 'Clay, Reed, Marsh, Umber, Sora, Pheasant');
  kin(1, 'sibling', 'Crane', 'Reed, Marsh, Umber, Sora, Pheasant');
  kin(1, 'sibling', 'Crane', 'Clay', 'Crane died in the war before they could meet.');
  kin(1, 'likes', 'Peril', 'Clay', 'Clay can touch Peril without being burned.');
  kin(10, 'close', 'Peril', 'Clay', 'They go flying together at the end of book 10. The book leaves the rest open.');
  kin(1, 'enemy', 'Scarlet', 'Clay, Tsunami, Glory, Starflight, Sunny', 'Scarlet caught the dragonets and put them in her prison.');
  kin(1, 'enemy', 'Morrowseer', 'Glory', 'Morrowseer wanted Glory gone, because the prophecy asked for a SkyWing.');
  kin(1, 'enemy', 'Burn', 'Sunny', 'Burn wanted to add Sunny to her collection.');

  // SeaWings.
  kin(2, 'parent', 'Coral, Gill', 'Tsunami', 'Tsunami’s egg was taken, so they did not meet until she was six.');
  kin(2, 'parent', 'Coral, Gill', 'Anemone, Auklet, Orca');
  kin(6, 'parent', 'Coral, Gill', 'Turtle', 'Turtle is one of more than thirty princes.');
  kin(9, 'parent', 'Coral, Gill', 'Cerulean, Fin, Octopus');
  kin(2, 'partner', 'Coral', 'Gill', 'They were queen and king of the SeaWings.');
  all(2, 'sibling', 'Tsunami, Anemone, Auklet, Orca');
  kin(6, 'sibling', 'Turtle', 'Tsunami, Anemone, Auklet, Orca');
  all(9, 'sibling', 'Turtle, Cerulean, Fin, Octopus');
  kin(9, 'sibling', 'Cerulean, Fin, Octopus', 'Tsunami, Anemone, Auklet, Orca');
  kin(2, 'aunt', 'Coral', 'Moray');
  kin(2, 'cousin', 'Moray', 'Tsunami, Anemone, Auklet');
  kin(2, 'parent', 'Webs', 'Riptide', 'Webs left when Riptide was small, and Riptide was looked down on because of it.');
  kin(2, 'close', 'Tsunami', 'Riptide', 'They like each other very much, but are often kept apart.');
  kin(2, 'teacher', 'Whirlpool', 'Anemone, Tsunami', 'Whirlpool gave lessons in magic and Aquatic.');
  kin(2, 'enemy', 'Whirlpool', 'Tsunami, Anemone', 'Whirlpool wanted to marry a princess and become king.');
  kin(2, 'enemy', 'Blister', 'Webs', 'Blister poisoned Webs with her tail.');
  kin(2, 'enemy', 'Blister', 'Clay, Tsunami, Glory, Starflight, Sunny', 'Blister pretended to be nice, but wanted to be rid of them.');
  kin(10, 'likes', 'Anemone', 'Tamarin');
  kin(9, 'friend', 'Abalone', 'Gill');
  kin(9, 'rival', 'Turtle', 'Anemone', 'They fought with magic. Turtle stopped Anemone without hurting her.');

  // RainWings and NightWings.
  kin(3, 'half', 'Glory', 'Jambu', 'A venom test showed it.');
  kin(3, 'friend', 'Glory', 'Kinkajou', 'Glory is Kinkajou’s hero.');
  kin(3, 'friend', 'Glory', 'Mangrove, Tamarin', 'One of Glory’s team in the contest.');
  kin(3, 'ancestor', 'Grandeur', 'Glory', 'They come from the same royal family, but nobody knows exactly how.');
  kin(3, 'partner', 'Mangrove', 'Orchid', 'Mangrove never stopped looking for Orchid when she was taken.');
  kin(3, 'likes', 'Deathbringer', 'Glory');
  kin(5, 'partner', 'Deathbringer', 'Glory', 'Deathbringer is also Glory’s bodyguard.');
  kin(3, 'rival', 'Magnificent', 'Glory', 'Magnificent was queen when Glory asked for help, and would not do anything.');
  kin(4, 'parent', 'Mastermind', 'Starflight', 'Starflight was very upset when he learned what Mastermind did to the RainWings.');
  kin(4, 'half', 'Fierceteeth', 'Starflight');
  kin(6, 'parent', 'Farsight', 'Starflight, Fierceteeth');
  kin(5, 'partner', 'Strongwings', 'Fierceteeth');
  kin(4, 'friend', 'Fatespeaker', 'Starflight', 'They met on the NightWing island, and would not fight each other.');
  kin(5, 'close', 'Fatespeaker', 'Starflight', 'Fatespeaker is always at Starflight’s side. The books never say for sure that they are a couple.');
  kin(4, 'best', 'Starflight', 'Sunny', 'They grew up together. Starflight told Sunny that he loved her.');
  kin(5, 'best', 'Starflight', 'Sunny', 'They grew up together. Starflight told Sunny that he loved her. She loves him like a brother.');
  kin(4, 'parent', 'Battlewinner', 'Greatness');
  kin(4, 'friend', 'Deathbringer', 'Clay, Sunny, Kinkajou');
  kin('w', 'parent', 'Quickstrike', 'Deathbringer', 'Quickstrike taught Deathbringer to be an assassin.');
  kin('w', 'friend', 'Deathbringer', 'Six-Claws', 'Deathbringer was sent to kill Six-Claws, and let him go instead.');

  // SandWings.
  kin(1, 'parent', 'Oasis', 'Burn, Blister, Blaze', 'Oasis never chose which daughter would be queen next.');
  kin(5, 'parent', 'Oasis', 'Smolder');
  kin(1, 'sibling', 'Burn', 'Blister, Blaze', 'They fought a war over the throne.'); kin(1, 'sibling', 'Blister', 'Blaze', 'They fought a war over the throne.');
  kin(5, 'sibling', 'Smolder', 'Burn, Blister, Blaze', 'Smolder stayed out of the fight for the throne.');
  kin(5, 'parent', 'Thorn', 'Sunny', 'Thorn looked for Sunny for six years.');
  kin(5, 'parent', 'Stonemover', 'Sunny', 'Stonemover is a NightWing, so Sunny belongs to two tribes.');
  kin(5, 'partner', 'Thorn', 'Stonemover', 'They were together before Sunny hatched. Stonemover left, because he was afraid of his magic.');
  kin(5, 'parent', 'Six-Claws', 'Ostrich');
  kin(5, 'friend', 'Six-Claws', 'Thorn', 'Six-Claws is one of the Outclaws that Thorn trusts most.');
  kin('w', 'parent', 'Kindle', 'Ostrich'); kin('w', 'partner', 'Kindle', 'Six-Claws');
  kin('w', 'best', 'Dune', 'Six-Claws'); kin('w', 'friend', 'Dune', 'Kindle');
  kin(5, 'enemy', 'Addax', 'Sunny', 'Addax took Sunny to Burn’s stronghold.');
  kin(5, 'enemy', 'Blister', 'Burn', 'Blister sent the box with the viper in it.');
  kin(10, 'partner', 'Smolder', 'Palm', 'Queen Oasis would not let them be together.');
  kin(10, 'parent', 'Smolder, Palm', 'Onyx', 'Smolder did not know about Onyx for years.');
  kin(10, 'sibling', 'Palm', 'Prickle', 'They look almost the same. Prickle was locked up by mistake.');
  kin(10, 'aunt', 'Prickle', 'Onyx'); kin(10, 'aunt', 'Burn, Blister, Blaze', 'Onyx'); kin(10, 'grand', 'Oasis', 'Onyx');
  kin(10, 'friend', 'Agave', 'Palm', 'Agave was a guard, and let Palm get away.');
  kin(10, 'rival', 'Onyx', 'Thorn', 'Onyx thinks the throne should be hers.');
  kin(10, 'parent', 'Cobra', 'Qibli, Sirocco, Rattlesnake');
  kin(10, 'sibling', 'Sirocco, Rattlesnake', 'Qibli', 'Sirocco and Rattlesnake were always mean to Qibli when he was little.');
  kin(10, 'sibling', 'Sirocco', 'Rattlesnake');
  kin(10, 'parent', 'Vulture', 'Cobra'); kin(10, 'grand', 'Vulture', 'Qibli, Sirocco, Rattlesnake');
  kin(10, 'enemy', 'Vulture', 'Thorn', 'Vulture wanted Onyx on the throne so that he would be in charge.');
  kin(6, 'raised', 'Thorn', 'Qibli', 'Thorn took Qibli in, and he would do anything for her.');
  kin(10, 'raised', 'Thorn', 'Qibli', 'Thorn bought Qibli from Cobra when he was little. He would do anything for her.');

  // The Jade Winglet.
  kin(6, 'parent', 'Secretkeeper', 'Moonwatcher', 'Secretkeeper hid Moon in the rainforest until she was big enough for school.');
  kin(7, 'parent', 'Morrowseer', 'Moonwatcher', 'Moon never met him.'); kin(7, 'partner', 'Morrowseer', 'Secretkeeper');
  kin(6, 'best', 'Kinkajou', 'Moonwatcher', 'They share a sleeping cave at school.');
  all(6, 'friend', 'Moonwatcher, Winter, Qibli, Turtle'); kin(6, 'friend', 'Kinkajou', 'Winter, Qibli, Turtle');
  kin(6, 'friend', 'Umber', 'Moonwatcher, Winter, Qibli, Kinkajou'); kin(6, 'best', 'Umber', 'Turtle', 'They shared a sleeping cave. Turtle thinks of Umber as a brother.');
  kin(7, 'likes', 'Winter, Qibli', 'Moonwatcher');
  kin(10, 'partner', 'Qibli', 'Moonwatcher', 'Moon tells Qibli that she loves him at the end of book 10.');
  kin(10, 'best', 'Qibli', 'Winter', 'They argue a lot, and would do anything for each other.');
  kin(9, 'likes', 'Turtle', 'Kinkajou', 'A love spell made Kinkajou think she loved Turtle. After it was gone, they agreed to start again as friends.');
  kin(8, 'best', 'Peril', 'Turtle', 'They went to find Scarlet together.');
  kin(10, 'friend', 'Peril', 'Siamang');
  kin(6, 'friend', 'Sora', 'Moonwatcher'); kin(6, 'enemy', 'Sora', 'Icicle', 'Icicle fought in the battle where Crane died.');
  kin(6, 'teacher', 'Webs', 'Moonwatcher, Winter, Qibli, Kinkajou, Turtle, Umber', 'Webs teaches history.');

  // SkyWings.
  kin(1, 'parent', 'Kestrel', 'Peril', 'Peril was told that Kestrel was dead. They met again in the arena.');
  kin(1, 'raised', 'Scarlet', 'Peril', 'Scarlet brought Peril up to be her fighter.');
  kin(8, 'parent', 'Chameleon', 'Peril', 'Chameleon is a RainWing, and was pretending to be a SkyWing called Soar.');
  kin(8, 'partner', 'Chameleon', 'Kestrel', 'Queen Scarlet put them together. Kestrel thought he was a SkyWing.');
  kin('s', 'parent', 'Kestrel', 'Sky', 'Kestrel thought Sky was dead.'); kin('s', 'sibling', 'Sky', 'Peril', 'They are twins. Peril has too much fire, and Sky has too little. Neither of them knows.');
  kin(7, 'parent', 'Scarlet', 'Ruby'); kin(8, 'parent', 'Scarlet', 'Vermilion'); kin(8, 'sibling', 'Ruby', 'Vermilion');
  kin(8, 'parent', 'Ruby', 'Cliff', 'Ruby took back the throne to keep Cliff safe.'); kin(8, 'grand', 'Scarlet', 'Cliff');
  kin(1, 'enemy', 'Scarlet', 'Kestrel', 'Scarlet told Kestrel to kill her own dragonets, and Kestrel ran away.');
  kin(1, 'friend', 'Osprey', 'Peril', 'Osprey looked out for Peril when nobody else would.');
  kin(1, 'enemy', 'Blister', 'Kestrel'); kin(8, 'enemy', 'Scarlet', 'Ruby, Peril');
  kin(7, 'parent', 'Avalanche', 'Flame'); kin(7, 'friend', 'Vermilion', 'Smolder');

  // IceWings.
  kin(7, 'parent', 'Narwhal, Tundra', 'Winter, Icicle, Hailstorm', 'They care about the circles more than almost anything.');
  kin(7, 'partner', 'Narwhal', 'Tundra');
  kin(6, 'sibling', 'Winter', 'Icicle'); kin(7, 'sibling', 'Winter', 'Hailstorm', 'Hailstorm was caught by SkyWings so that Winter could get away.'); kin(7, 'sibling', 'Icicle', 'Hailstorm', 'Icicle would have done anything to get Hailstorm back.');
  kin(7, 'aunt', 'Glacier', 'Winter, Icicle, Hailstorm'); kin(7, 'sibling', 'Glacier', 'Tundra');
  kin(7, 'parent', 'Glacier', 'Snowfall'); kin(9, 'parent', 'Glacier', 'Snowfall', 'Glacier chose Snowfall to be queen after her.'); kin(14, 'parent', 'Glacier', 'Crystal, Mink');
  kin(14, 'sibling', 'Snowfall', 'Crystal', 'Snowfall thought Crystal was plotting against her. Crystal was only scared.'); kin(14, 'sibling', 'Snowfall', 'Mink', 'Mink was made queen for a very short time.'); kin(14, 'sibling', 'Crystal', 'Mink');
  kin(7, 'cousin', 'Snowfall', 'Winter, Icicle, Hailstorm'); kin(14, 'cousin', 'Crystal, Mink', 'Winter, Icicle, Hailstorm');
  kin(7, 'aunt', 'Tundra', 'Snowfall'); kin(14, 'aunt', 'Tundra', 'Snowfall', 'Tundra tried to take the throne away from Snowfall.'); kin(14, 'aunt', 'Tundra', 'Crystal, Mink');
  kin(14, 'partner', 'Crystal', 'Gharial', 'An IceWing and a MudWing. They live at Sanctuary.');
  kin(7, 'friend', 'Lynx', 'Winter'); kin(14, 'best', 'Lynx', 'Snowfall', 'They used to be rivals. Lynx always tells Snowfall the truth.');
  kin(6, 'enemy', 'Scarlet', 'Icicle', 'Scarlet used Icicle’s brother to make her do terrible things.'); kin(7, 'enemy', 'Scarlet', 'Hailstorm', 'Scarlet hid Hailstorm inside a spell.');
  kin(7, 'friend', 'Foeslayer', 'Winter', 'Winter set Foeslayer free.');

  // Long ago.
  kin(8, 'parent', 'Foeslayer, Arctic', 'Darkstalker', 'A NightWing mother and an IceWing father.'); kin(7, 'partner', 'Foeslayer', 'Arctic', 'They ran away together, and it started a war between their tribes.');
  kin('d', 'parent', 'Foeslayer, Arctic', 'Whiteout'); kin('d', 'sibling', 'Darkstalker', 'Whiteout', 'They hatched on the same night.');
  kin('d', 'parent', 'Diamond', 'Arctic', 'Queen Diamond never forgave the NightWings.'); kin('d', 'grand', 'Diamond', 'Darkstalker, Whiteout'); kin('d', 'promised', 'Arctic', 'Snowflake', 'Queen Diamond planned it. Arctic left with Foeslayer instead.');
  kin(9, 'partner', 'Darkstalker', 'Clearsight', 'Clearsight loved Darkstalker, and stopped him anyway.');
  kin(6, 'friend', 'Darkstalker', 'Moonwatcher', 'Moon could hear Darkstalker inside her head, and he understood her powers.');
  kin('d', 'friend', 'Darkstalker', 'Fathom', 'They were friends until Fathom saw what Darkstalker was doing with his magic.'); kin('d', 'friend', 'Clearsight', 'Fathom'); kin('d', 'best', 'Clearsight', 'Listener');
  kin('d', 'enemy', 'Darkstalker', 'Indigo, Vigilance'); kin('d', 'teacher', 'Allknowing', 'Clearsight');
  kin(9, 'enemy', 'Darkstalker', 'Turtle', 'Turtle hid from Darkstalker with magic and watched what he did.'); kin(10, 'enemy', 'Darkstalker', 'Qibli, Winter, Kinkajou');
  kin(11, 'partner', 'Clearsight', 'Sunstreak', 'They met on Pantala.');
  kin('d', 'partner', 'Fathom', 'Indigo'); kin('d', 'parent', 'Fathom, Indigo', 'Clearpool, Cowrie, Ripple'); all('d', 'sibling', 'Clearpool, Cowrie, Ripple');
  kin('d', 'parent', 'Manta, Reef', 'Fathom, Pearl'); kin('d', 'partner', 'Manta', 'Reef'); kin('d', 'sibling', 'Fathom', 'Pearl', 'They were two of the only ones who lived through the massacre.');
  kin('d', 'grand', 'Albatross', 'Fathom', 'Albatross was Fathom’s teacher too, until the massacre.'); kin('d', 'grand', 'Albatross', 'Pearl');
  all('d', 'sibling', 'Albatross, Lagoon, Sapphire'); kin('d', 'guard', 'Wharf', 'Fathom');
  kin('d', 'ancestor', 'Fathom', 'Turtle'); kin('d', 'ancestor', 'Fathom', 'Anemone', 'The animus magic in the SeaWing royal family comes down from Fathom’s family.');

  // Pantala.
  kin(11, 'parent', 'Burnet, Admiral', 'Blue'); kin(11, 'parent', 'Silverspot, Admiral', 'Luna'); kin(11, 'half', 'Blue', 'Luna', 'They grew up in the same home, with both their mothers.');
  kin(11, 'raised', 'Silverspot', 'Blue'); kin(11, 'raised', 'Burnet', 'Luna'); kin(11, 'partner', 'Burnet', 'Silverspot', 'They live together and brought up Blue and Luna.');
  kin(11, 'sibling', 'Swordtail', 'Io'); kin(11, 'best', 'Swordtail', 'Blue'); kin(11, 'partner', 'Swordtail', 'Luna'); kin(11, 'friend', 'Io', 'Blue', 'Io helped Blue run from the guards.');
  kin(11, 'partner', 'Blue', 'Cricket'); kin(11, 'friend', 'Cricket', 'Swordtail, Luna'); kin(12, 'friend', 'Sundew', 'Cricket, Blue, Swordtail');
  kin(11, 'sibling', 'Katydid', 'Cricket'); kin(12, 'parent', 'Katydid', 'Cricket', 'Cricket grew up thinking they were sisters.'); kin(12, 'parent', 'Malachite', 'Cricket'); kin(12, 'partner', 'Katydid', 'Malachite', 'Queen Wasp would not let them be together.');
  kin(12, 'parent', 'Cadelle', 'Katydid'); kin(12, 'grand', 'Cadelle', 'Cricket', 'Cricket grew up thinking Cadelle was her mother.');
  kin(12, 'raised', 'Cricket, Blue', 'Bumblebee'); kin(13, 'raised', 'Sundew', 'Bumblebee', 'Sundew says she doesn’t like babies. Bumblebee does not believe it.');
  kin(12, 'parent', 'Scarab', 'Jewel'); kin(12, 'aunt', 'Scarab', 'Wasp'); kin(12, 'cousin', 'Jewel', 'Wasp', 'Jewel pretended to be silly so that Wasp wouldn’t worry about her.'); kin(12, 'parent', 'Cochineal', 'Wasp', 'Cochineal was queen before Wasp.'); kin(12, 'friend', 'Scarab', 'Katydid', 'Scarab helped Katydid hide Cricket’s egg.');
  kin(11, 'enemy', 'Wasp', 'Blue, Luna, Cricket, Swordtail, Sundew');
  kin(11, 'parent', 'Belladonna', 'Sundew'); kin(11, 'parent', 'Hemlock', 'Sundew'); kin(11, 'partner', 'Belladonna', 'Hemlock');
  kin(13, 'partner', 'Sundew', 'Willow', 'They had to meet in secret, because their villages did not get on.'); kin(13, 'promised', 'Sundew', 'Mandrake', 'Their parents planned it. They would both rather be friends.');
  kin(13, 'parent', 'Wolfsbane', 'Mandrake, Nettle'); kin(13, 'sibling', 'Mandrake', 'Nettle'); kin(13, 'rival', 'Nettle', 'Sundew'); kin(13, 'friend', 'Sundew', 'Bryony, Cobra Lily');
  kin(13, 'ancestor', 'Sequoia', 'Hazel', 'Sequoia is Hazel’s great-grandmother, and chose her to be queen next.'); kin(13, 'friend', 'Hazel', 'Willow'); kin(14, 'friend', 'Hazel', 'Snowfall', 'They are both young, and both new at being queen.');
  kin(13, 'rival', 'Belladonna', 'Sequoia', 'Belladonna wanted war, and Sequoia wanted peace.'); kin(13, 'enemy', 'Hawthorn', 'Willow, Sundew');
  kin(12, 'friend', 'Luna', 'Moonwatcher'); kin(13, 'friend', 'Tsunami, Turtle', 'Willow', 'Willow saved them from a giant snake.');
  kin(15, 'raised', 'Luna', 'Dusky', 'Luna looks after him on the way to the abyss.'); kin(15, 'friend', 'Luna', 'Freedom', 'Luna helped Freedom see that the world had changed.');

  // Book 16.
  kin(16, 'parent', 'Beryl, Snakeroot', 'Mulberry'); kin(16, 'partner', 'Beryl', 'Snakeroot'); kin(16, 'friend', 'Umber', 'Mulberry, Quokka, Platypus, Aurora');
  kin(16, 'raised', 'Umber, Mulberry', 'Harmony', 'Harmony hatched from the yellow egg, and Umber chose the name.'); kin(16, 'sibling', 'Quokka', 'Platypus', 'Quokka was told that Platypus was dead.'); kin(16, 'sibling', 'Aurora', 'Borealis');
  kin(16, 'enemy', 'Taipan', 'Umber'); kin(16, 'enemy', 'Beryl', 'Umber', 'Beryl wanted Umber to get rid of her enemies.');

  // Humans.
  kin(14, 'best', 'Wren', 'Sky', 'Wren found Sky when he was tiny, and they have been together ever since.');
  kin('s', 'sibling', 'Wren, Leaf', 'Rowan'); kin('s', 'sibling', 'Wren', 'Leaf', 'Leaf thought that Wren had been eaten.');
  kin('s', 'parent', 'Heath', 'Ivy'); kin('s', 'aunt', 'Rose, Stone', 'Ivy'); kin('s', 'sibling', 'Heath, Stone', 'Rose', 'They left Rose behind at the SandWing palace.'); kin('s', 'sibling', 'Heath', 'Stone');
  kin('s', 'best', 'Ivy', 'Violet, Daffodil', 'They started the Truth Seekers together.'); kin('s', 'best', 'Violet', 'Daffodil'); kin('s', 'friend', 'Ivy', 'Leaf, Wren'); kin('s', 'friend', 'Leaf', 'Sky');
  kin('s', 'friend', 'Smolder', 'Rose', 'Smolder kept Rose as a pet and called her Flower, but they care about each other.'); kin('s', 'friend', 'Clay', 'Leaf', 'Clay helped Leaf get out of the SkyWing palace.'); kin('s', 'friend', 'Deathbringer', 'Wren', 'Wren’s name for him is Murderbasket.');
  kin('s', 'enemy', 'The Invincible Lord', 'Heath'); kin(6, 'raised', 'Winter', 'Bandit', 'Winter kept Bandit at school.'); kin(14, 'raised', 'Winter', 'Daffodil', 'Winter looks after her at Sanctuary.');
  kin(15, 'friend', 'Cricket', 'Axolotl'); kin(15, 'enemy', 'Cottonmouth', 'Freedom, Wasp, Luna', 'Cottonmouth used the plant to get into other minds.');
}
