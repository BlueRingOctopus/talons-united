// The picture guide to Aquatic, shown on the Aquatic page in the archive.
// Only put in signs that the books tell us about, and never make one up. If the books don't say exactly how a sign goes, say so.
//   read: a book number, or the letter of an extra book (see EXTRAS in dragons.js). say: what it means, in our own words. how: how to sign it.
//   lit: the part that glows (snout, side, tail, wings or all). Its picture is art/aquatic-….webp, which goes on top of aquatic-off.webp.
//   claws: a claw sign (spread, point or circle), from art/aquatic-….svg.
//   times and fast: how many flashes, and if they are quick. near: zooms in on the head.
const AQUATIC = [
  { read: 2, say: 'Hello', how: 'Flash the tiny stripes on your snout.', lit: 'snout', near: true, times: 1 },
  { read: 2, say: 'I don’t know', how: 'Spread out your webbed claws.', claws: 'spread' },
  { read: 2, say: 'All right?', how: 'Point at someone, and flash the stripes on your side.', lit: 'side', claws: 'point', times: 1 },
  { read: 2, say: 'A question', how: 'Flash the stripes on your snout. Who, what, where, when, why and how are all asked this way, but we don’t know which flash is which.', lit: 'snout', near: true, times: 1 },
  { read: 2, say: 'I’m sorry', how: 'Light up the scales under your wings.', lit: 'wings', times: 1 },
  { read: 2, say: 'Not now, we’ll finish this later', how: 'Draw a circle in the water with one claw.', claws: 'circle' },
  { read: 2, say: 'Be quiet!', how: 'Flash the stripes on your side twice, fast. It is quite rude.', lit: 'side', times: 2, fast: true },
  { read: 2, say: 'Squid-brain', how: 'Flash the stripes on your tail three times. It means someone is being silly.', lit: 'tail', times: 3 },
  { read: 2, say: 'I will protect', how: 'Flash the stripes along your side, and move your talons too. We don’t know how the talons move.', lit: 'side', times: 1 },
  { read: 2, say: 'Why are you being such a jellyfish?', how: 'Flash the scales on part of your wings. It is for someone who can’t make up their mind.', lit: 'wings', times: 2 },
  { read: 2, say: 'Oops!', how: 'This is not a real sign. Tsunami flashed everything from snout to tail when she met Riptide, and told him something very silly by mistake.', lit: 'all', times: 2 },
  { read: 9, say: 'I’m very worried', how: 'Your stripes flash while you talk out loud. It can happen without meaning to.', lit: 'all', times: 2 },
];
