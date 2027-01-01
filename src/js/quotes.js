// A few short quotes for each dragon, shown on their quotes page in the archive.
// These are the only lines on the site that come word for word from the books, which belong to Tui T. Sutherland. So keep it small:
// at most 6 for each dragon and 30 words in each, always with the book. Never make one up, and check it against the book itself.
//   [read, 'said' or 'thought', the words, who it was to or what it was about, page]. read is a book number or the letter of an extra book
//   (see EXTRAS in dragons.js). The page can be left out, or be a short story's title for the Winglets.
const QUOTES = {
  Clay: [
    [1, 'said', 'Squeak squeak squeak! And other annoying scavenger noises! I’m here to steal treasure away from a magnificent dragon!', 'while pretending to be a scavenger', 14],
    [5, 'said', 'I’d die to save you and Starflight over and over if I had to.', 'to Sunny, after the viper bit him', 280],
    [8, 'said', 'Peril. I’m not going to be a new Scarlet for you. You get to make your own choices now.', 'to Peril', 41]],
  Tsunami: [
    [2, 'said', 'I. Will. Protect.', 'to Queen Coral, in Aquatic', 151],
    [2, 'thought', 'I’ll keep trying to lead you because it’s the only way I know to keep you safe.', 'about her friends', 291],
    [9, 'said', 'I can make a stab at comforting!', 'to Sunny', 27]],
  Glory: [
    [3, 'thought', 'There must be more to us than this. There must be more to me.', 'about the RainWings', 35],
    [7, 'said', 'Listen. I used to think I could do everything by myself, too.', 'to Winter', 129]],
  Sunny: [
    [3, 'said', 'Glory, you have a cute furry thing! Can I hold it, please please?', 'to Glory, about her sloth', 49],
    [5, 'thought', 'There’s more to his story.', 'about Addax', 90],
    [5, 'said', 'This is your fate — to accept your new queen.', 'to Blister', 296]],
  Moonwatcher: [
    [6, 'said', 'All right. But please stop trying to scare me. You are not as terrifying as you think you are.', 'to Winter', 92],
    [6, 'thought', 'If I couldn’t read minds, everyone I met would be like Turtle — completely unreadable.', 'about her powers', 198],
    [6, 'said', 'You can’t give up.', 'to Sunny', 281]],
  Winter: [
    [7, 'thought', 'Because happiness isn’t where I am … it’s who I’m with.', 'after the Diamond Trial', 284],
    [10, 'thought', 'As weird as it is, they’re my new family now … my new tribe.', 'about his friends', 369]],
  Peril: [
    [8, 'said', 'Stop dying and listen to me!', 'to Winter'],
    [8, 'thought', 'MUSHROOMS AND MONGOOSES.', 'to Moon, who can hear it']],
  Turtle: [
    [6, 'said', 'But, uh, horrible, obviously.', 'about dragonflame cactuses', 207],
    [8, 'said', 'I do not APPRECIATE your skeptical tone.', 'to Peril', 45],
    [9, 'thought', 'Why did I ever let anyone notice me?', 'to himself', 1],
    [10, 'thought', 'Become the kind of dragon I’d want to read about — working on it.', 'to himself', 379]],
  Qibli: [
    [5, 'said', 'I’m not leaving you alone with no stranger. All prophecy-like or not.', 'to Thorn, about Sunny', 71],
    [6, 'said', 'See, I’m your destiny.', 'to Winter', 85],
    [9, 'said', 'Make bananas. Absolutely terrifying. Run for your life.', 'to Winter, about Mightyclaws’ power', 90],
    [10, 'said', 'Geegaws. How can you call me weird and then use ancient old worm words like that?', 'to Winter', 61],
    [10, 'thought', 'She doesn’t trust me with them.', 'to himself', 64]],
  Blue: [
    [11, 'said', 'You’ll be fine. I’ve never heard of anything going wrong during a Metamorphosis.', 'to Luna', 36],
    [11, 'said', 'Aha, devastatingly handsome.', 'to Cricket', 104],
    [11, 'thought', 'I’m sorry, Clearsight. I never meant to cause trouble like this.', 'to himself', 212],
    [11, 'thought', 'This is not going to be our life, Luna.', 'about his sister in her cocoon', 244]],
  Cricket: [
    [15, 'said', 'Isn’t it weird being invisible for this long?', 'to Luna', 65],
    [15, 'said', 'Yes, they should, but that’s what I’m here for. I’ll do that for you, Luna.', 'to Luna', 327]],
  Sundew: [
    [11, 'said', 'Yeah! You’ll have ME. That’s like the opposite of being alone. I can do anything twenty dragons can do.', 'to Cricket', 188],
    [13, 'said', 'Don’t be a drama queen. They can help us.', 'to Nettle, about her new friends', 17],
    [13, 'thought', 'Or just pause for a moment to be happy.', 'about Willow', 115],
    [13, 'thought', 'Because Wasp is the real enemy: Wasp and her mind control.', 'to herself', 247]],
  Snowfall: [
    [10, 'said', 'They started this. They’re going to pay for it.', 'to the dragonets of destiny', 294],
    [13, 'said', 'I NEED THAT MAGIC!', 'to Jerboa III', 301],
    [14, 'thought', 'Me. She chose me. I’m the next queen of the IceWings.', 'about her mother', 35],
    [14, 'thought', 'I hope they survive. They BETTER survive or I’m going to be SO FURIOUS at them.', 'about the team going to Pantala', 313]],
  Luna: [
    [11, 'said', 'Oooo, maybe we’ll have a forbidden love!', 'joking about Hawker', 16],
    [11, 'thought', 'The reign of the HiveWings is over.', 'about Queen Wasp', 301],
    [12, 'said', 'My name means ‘moon’ in the old language, did you know that? Now it’s a kind of moth.', 'to Moon'],
    [12, 'thought', 'She’s seeing the future RIGHT NOW!', 'about Moon']],
  Umber: [
    [4, 'said', 'Can’t you smell it? We flew over part of it, too — it’s pretty well hidden in the forest.', 'about a scavenger den'],
    [6, 'said', 'Sora, it’s okay. I love you anyway.', 'to Sora']],
  Scarlet: [
    [8, 'said', 'I’m sure she cares about you so very much.', 'to Peril, about Glory', 148],
    [8, 'said', 'My mousy daughter who can barely speak in a room with more than two other dragons in it.', 'to Ruby', 224]],
  Darkstalker: [
    ['d', 'thought', 'This is my mother. Those are my full moons. This is my world now.', 'just after he hatched', 17],
    ['d', 'said', 'I’m nothing like my father. I don’t need saving.', 'to Clearsight', 354],
    [9, 'said', 'Things can change. We’re dragons, not ants. We can do things differently if we choose to.', 'to Deathbringer', 126]],
  Deathbringer: [
    [3, 'said', 'You can express your undying gratitude to me later. I’ll wait.', 'to Glory', 198],
    [7, 'said', 'So I’m going to keep sitting on him until I get further instructions.', 'to Kinkajou', 48],
    ['w', 'thought', 'Breathe through it. Don’t get caught. Don’t do anything foolish.', 'on his first mission', 'Assassin'],
    ['w', 'thought', 'For now... let’s see how creative I can get with these orders.', 'to himself', 'Assassin']],
};
