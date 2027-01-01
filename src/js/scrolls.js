// The scrolls and the maps in the knowledge base. Each title is the real one from the books. Everything else is in our own words.
//   from: the first book it is in. extra: the letter of the extra book it is in. after: it also waits until the fan has finished this book. Scrolls in the Guide wait for book 15, because the Guide tells what happens up to then.
//   by and byFrom: who wrote or made it, and when a fan finds that out. unnamed: the books never say what it is called, so the name is ours.
//   also: more lines, each [read, words]. Only add a scroll or a map that is really in the books.
const SCROLLS = [
  { name: 'A NightWing Guide to the Dragons of Pyrrhia', as: ['NightWing Guide to the Dragons of Pyrrhia'], from: 1, words: 'A guide to all the tribes. You can read it yourself at the front of the books.', also: [[6, 'Starflight fixed the parts that were wrong, so there is a new version from this book on.'], ['d', 'This book has a much older version of it.']] },
  { name: 'Tales of the NightWings', from: 1, words: 'Stories about how great the NightWings are. Starflight reads it when he is worried.', also: [['g', 'One of its stories is in this book.']] },
  { name: 'The Sluglike Qualities of MudWings', as: ['The Sluglike Qualities of the MudWings'], from: 1, by: 'Wisemind, a NightWing', byFrom: 'g', words: 'A very rude scroll about MudWings. Clay says he wanted to burn it.', also: [['g', 'A MudWing student called Sepia wrote her own notes all over the library’s copy, to say what it got wrong.']] },
  { name: 'The Missing Princess', from: 2, by: 'Queen Coral', words: 'An adventure about a lost SeaWing princess. Queen Coral got the idea when Tsunami’s egg went missing.', also: [[2, 'It has harp-playing dolphins, and lobsters covered in jewels.']] },
  { name: 'The Tragedy of Orca', from: 2, by: 'Queen Coral', words: 'The first scroll Queen Coral ever wrote. It is about her daughter Orca, and how she died.' },
  { name: 'A Tail of Blood', from: 2, by: 'Queen Coral', words: 'A murder mystery.' },
  { name: 'Claws of Murder', as: ['The Claws of Murder'], from: 2, by: 'Queen Coral', words: 'Another murder mystery.' },
  { name: 'The Royal Lineage of SeaWings, from the Scorching to Present', from: 2, words: 'A history of the SeaWing royal family.' },
  { name: 'Dangers of the Rainforest', from: 3, words: 'A list of everything in the rainforest that could hurt you.', also: [['g', 'Glory brought it up to date.']] },
  { name: 'A Longitudinal Study of Peculiar Scavenger Behavior', as: ['A Longitudinal Study of Peculiar Scavenger Behaviour'], from: 3, words: 'A study of the strange things that scavengers do.' },
  { name: 'A Natural History of Unnatural Dragon Abilities', from: 4, words: 'A scroll about dragons with unusual powers. Starflight knows it.' },
  { name: 'RainWings: Extermination or Enslavement?', from: 4, words: 'A cruel scroll in Mastermind’s lab. It is only in the graphic novel of this book.' },
  { name: 'The Animus Histories', from: 6, words: 'A scroll about animus dragons and the objects they put spells on. Moon reads it at school.' },
  { name: 'Ancient Wars of Pyrrhia', as: ['The Ancient Wars of Pyrrhia'], from: 0, extra: 'd', words: 'Darkstalker’s history scroll. A spell makes it read itself out loud.' },
  { name: 'Geography of Pyrrhia', from: 0, extra: 'd', words: 'A scroll about the land of Pyrrhia. It belonged to Darkstalker.' },
  { name: 'Myths of the Lost Continent', from: 0, extra: 'd', words: 'Old stories about a land across the sea. It belonged to Darkstalker.' },
  { name: 'Goodnight, Moons', from: 0, extra: 'd', words: 'One of Darkstalker’s scrolls. The title is a joke about a real bedtime book.' },
  { name: 'Ten Little Scavengers (Recipes Included!)', as: ['Ten Little Scavengers'], from: 0, extra: 'd', words: 'One of Darkstalker’s scrolls. The title tells you what some dragons think scavengers are for.' },

  { name: 'The Legend of the Scorching', from: 0, extra: 'g', after: 15, words: 'The old dragon story of how the Scorching happened.' },
  { name: 'A Few of the Many Noble Qualities of MudWings', from: 0, extra: 'g', after: 15, by: 'Sepia', words: 'Sepia’s answer to the rude scroll about MudWings.' },
  { name: 'The Mysterious Egg', from: 0, extra: 'g', after: 15, by: 'Moccasin', words: 'A MudWing story.' },
  { name: 'But Who Shall Wear the Crown?', from: 0, extra: 'g', after: 15, by: 'Prince Sawgrass', words: 'A MudWing scroll by a prince.' },
  { name: 'How the SeaWings Ended the Great War and Saved the World!', from: 0, extra: 'g', after: 15, by: 'Queen Coral', words: 'Queen Coral’s own version of how the war ended.' },
  { name: 'A Brief Summary of Some of the Greatest Scrolls of All Time', from: 0, extra: 'g', after: 15, by: 'Queen Coral', words: 'A list of great scrolls, picked by Queen Coral.' },
  { name: 'The Stupendous Story of a Snuggly Sloth', from: 0, extra: 'g', after: 15, by: 'Kinkajou', words: 'Kinkajou’s story about a sloth.' },
  { name: 'The Truth About NightWing Powers', from: 0, extra: 'g', after: 15, by: 'Moonwatcher', words: 'Moon explains what NightWings can really do.' },
  { name: 'Studying the Studiers: Interview with a NightWing', from: 0, extra: 'g', after: 15, by: 'Deathbringer, who wrote it down', words: 'Questions and answers with a NightWing.' },
  { name: 'Strange Time For a New Pet', from: 0, extra: 'g', after: 15, by: 'Smolder', words: 'Smolder tells how he got a pet.' },
  { name: 'The Animus Gifts of the IceWings', from: 0, extra: 'g', after: 15, by: 'Queen Snowfall', words: 'The magic gifts that IceWing animus dragons made for their tribe.' },
  { name: 'In the Village-of-the-Plentiful-Seals', from: 0, extra: 'g', after: 15, by: 'Caribou', words: 'An IceWing scroll.' },
  { name: 'Cliff’s SkyWing Anthem', from: 0, extra: 'g', after: 15, by: 'Cliff', words: 'A song for the SkyWings, with the music.' },
  { name: 'This is Why We Don’t Marry Psychopaths', from: 0, extra: 'g', after: 15, by: 'Tailwind', words: 'A SkyWing scroll.' },
  { name: 'The Legend of the Hive', as: ['Legend of the Hive'], from: 0, extra: 'g', after: 15, words: 'A HiveWing legend.' },

  { name: 'Scroll about electric eels', unnamed: true, from: 2, words: 'We only know what it is about.' },
  { name: 'Scroll about how Queen Coral chose Gill', unnamed: true, from: 2, words: 'The story of how Queen Coral picked her husband.' },
  { name: 'Scrolls about how great Queen Coral is', unnamed: true, from: 2, words: 'There are lots of these in the Kingdom of the Sea.' },
  { name: 'Scroll about a blind dragon', unnamed: true, from: 3, words: 'A very old story, from before the Scorching.' },
  { name: 'Alphabet scroll', unnamed: true, from: 6, words: 'A scroll that helps very young dragonets learn their letters.' },
  { name: 'Scroll about a SeaWing gardener', unnamed: true, from: 9, words: 'A gardener finds out about a secret MudWing attack, and stops it before the hidden palaces are found.' },
  { name: 'The old RainWing scroll', unnamed: true, from: 10, words: 'A very old scroll in the library in Possibility.' },
  { name: 'Scroll about Clearsight', unnamed: true, from: 10, by: 'Listener', byFrom: 'd', words: 'Written a long time ago by a dragon who knew her.' },
  { name: 'Letters in the Guide', unnamed: true, from: 0, extra: 'g', after: 15, words: 'Lots of dragons wrote letters to Starflight to help him make the Guide, like Coral, Turtle, Moon, Sunny and Queen Ruby.', also: [['g', 'There are old letters too, like the ones between Albatross and Queen Lagoon.']] },
];
const MAPS = [
  { name: 'The map of Pyrrhia', from: 0, by: 'Mike Schley, from drawings by Tui T. Sutherland', words: 'The map at the front of the books. It shows each tribe’s kingdom, and the whole land is shaped like a dragon.', also: [[6, 'The map changed a little for the second set of books.'], ['g', 'This book has a map of Pyrrhia too.']] },
  { name: 'The map of Pantala', from: 11, by: 'Mike Schley, from drawings by Tui T. Sutherland', words: 'The map of the lost continent, in the third set of books.', also: [['g', 'This book has a map of Pantala too.']] },
  { name: 'The map of old Pyrrhia', from: 0, extra: 'd', by: 'Mike Schley, from drawings by Tui T. Sutherland', words: 'Pyrrhia about 2,000 years before the main story.', also: [['d', 'It shows the old Night Kingdom and Queen Vigilance’s palace.'], ['d', 'The Scorpion Den isn’t on it, and the palaces have the names of other queens.']] },
  { name: 'The humans’ map of Pyrrhia', from: 0, extra: 's', by: 'Mike Schley, from drawings by Tui T. Sutherland', words: 'Pyrrhia the way humans see it. On the one in the book, most of the kingdoms just warn you that there are dragons.', also: [['s', 'The one in the book shows Valor, Talisman and the Indestructible City.'], ['s', 'The one in the book marks the Scorpion Den as a pit of vipers.']] },
  { name: 'The map of Jade Mountain Academy', from: 6, words: 'New students are given one, so they can find their way around the school. Moon gets hers on her first day.' },
  { name: 'The map in the Book of Clearsight', from: 13, by: 'Clearsight', words: 'A secret map, hidden inside the cover. It shows the way across the ocean between Pantala and Pyrrhia.', also: [[15, 'Cricket and Sundew made a copy that leads back to Pantala, and Earwig took it.']] },
  { name: 'The map of the mountain dragons’ palace', from: 0, extra: 's', words: 'The dragonmancers kept this map of the Sky Palace secret. Leaf found it, and spent months making a copy.', also: [['s', 'Mushroom stole the copy, so Leaf and his friends went after him.']] },
  { name: 'Wren’s map', from: 0, extra: 's', by: 'Wren', words: 'A very careful map of Pyrrhia. Wren drew it while she rode on Sky’s back.' },
];
// Pages on other shelves that belong with these too.
const SHELF_ALSO = { scrolls: [['magic', 'Darkstalker’s scroll'], ['thing', 'Book of Clearsight']] };
