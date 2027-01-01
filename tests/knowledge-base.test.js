// Checks the knowledge base's facts: names match up, and nothing is told before a fan has read far enough.
const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), path = require('node:path');
const code = ['progress', 'tribes', 'dragons', 'catalogue', 'details', 'stories', 'relations', 'scenes', 'timeline', 'aquatic', 'scrolls', 'maps', 'ui', 'links'].map((f) => fs.readFileSync(path.join(__dirname, '../src/js', f + '.js'), 'utf8')).join('\n');
const kept = {}, localStorage = { getItem: (k) => kept[k] ?? null, setItem: (k, v) => { kept[k] = String(v); } };
const A = new Function('localStorage', 'addEventListener', 'document', code + '\nreturn { Progress, ExtraBooks, Links, DRAGONS, STORIES, DETAILS, PLACES, THINGS, EVENTS, PEOPLE, MAGIC, KINDS, EXTRAS, pageFor, TRIBES, RELATIONS, SCENES, TRIBE_STORY, MOMENTS, TIME_FACTS, ERAS, KIN, BOOKS, AQUATIC, flashFrames, SCROLLS, MAPS, SHELF_ALSO, MAP_ART };')(localStorage, () => {}, {});
const lists = { PLACES: A.PLACES, THINGS: A.THINGS, EVENTS: A.EVENTS, PEOPLE: A.PEOPLE, MAGIC: A.MAGIC, SCROLLS: A.SCROLLS, MAPS: A.MAPS }, all = Object.values(lists).flat(), letters = A.EXTRAS.map(([l]) => l);
const gate = (g) => (Number.isInteger(g) && g >= 0 && g <= 16) || letters.includes(g);
const asFan = (read, extra) => { A.Progress.set(read); kept['talons-united-extra-books'] = JSON.stringify(extra); return A.Links; };

test('every story and every longer page belongs to something', () => {
  const dragons = new Set(A.DRAGONS.map((d) => d.n)), things = new Set([...A.PLACES, ...A.THINGS].map((x) => x.name));
  assert.deepEqual(Object.keys(A.STORIES).filter((n) => !dragons.has(n)), []);
  assert.deepEqual(Object.keys(A.DETAILS).filter((n) => !things.has(n)), []);
  for (const [name, list] of Object.entries(lists)) assert.equal(new Set(list.map((x) => x.name)).size, list.length, name + ' has a name twice');
});
test('every line says what a fan must have read', () => {
  for (const s of Object.values(A.STORIES)) for (const line of s.did) assert.ok(gate(line[0]) && line[1], JSON.stringify(line));
  for (const line of [...Object.values(A.DETAILS).flat(), ...all.flatMap((x) => [...(x.also || []), ...(x.more || [])])]) assert.ok(gate(line[0]) && line[1], JSON.stringify(line));
  for (const x of all) assert.ok(gate(x.from) && (!x.extra || letters.includes(x.extra)) && x.words, x.name);
});
// Lines from an extra book are left out here, because a fan who ticked it has met everyone in it.
// Names a reader may meet a little before their own page opens, because an earlier book already talks about them.
const EARLY = new Set(['Blaze', 'Oasis', 'Ruby', 'Hailstorm', 'Arctic', 'Clearsight']);
test('nothing names a dragon, place or thing from a later book', () => {
  asFan(16, 'dswg'); const every = A.Links.all().list.filter((e) => e.kind !== 'tribe'), leaks = new Set();
  for (const extra of ['', 'd', 's', 'w', 'g']) for (let read = 0; read <= 16; read++) {
    const seen = asFan(read, extra).all().list, known = new Set(seen.flatMap((e) => [e.name, ...e.as]));
    const hidden = every.filter((e) => !known.has(e.name)), find = new RegExp("(?<![\\w-]|Eye of )(?:" + hidden.map((e) => e.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ")(?![\\w-])(?! [A-Z])", 'g');
    const loose = [...A.Links.scenes().map((l) => [l[0], l[1]]), ...A.MOMENTS.map((m) => [m[2], m[1] + ' ' + m[3]]), ...A.TIME_FACTS.map((f) => [f[0], f[1] + ' ' + f[2]])].filter(([g]) => typeof g === 'number' && g <= read);
    const plain = new RegExp([...known].filter((n) => n.includes(' ')).sort((x, y) => y.length - x.length).map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') || '$^', 'g');
    for (const [, words] of loose) for (const [name] of hidden.length ? words.replace(plain, '').matchAll(find) : []) if (!EARLY.has(name)) leaks.add(`after ${read}${extra}, a step or moment gives away ${name}: ${words}`);
    for (const e of seen) for (const [, list] of A.Links.kin(e)) for (const k of list) for (const [name] of hidden.length && typeof k.gate === 'number' ? k.note.matchAll(find) : []) if (!EARLY.has(name)) leaks.add(`after ${read}${extra}, ${e.name} and ${k.e.name} give away ${name}: ${k.note}`);
    for (const e of seen) for (const words of [A.STORIES[e.name]?.looks || '', e.x.note || '', e.x.when || '', e.x.by && typeof (e.x.byFrom ?? (e.x.extra || 0)) === 'number' ? A.Links.maker(e.x) : '', ...e.lines.filter((l) => typeof l[0] === 'number').map((l) => l[1])]) for (const [name] of hidden.length ? words.matchAll(find) : []) if (!EARLY.has(name)) leaks.add(`after ${read}${extra}, ${e.name} gives away ${name}: ${words}`);
  }
  assert.deepEqual([...leaks], []);
});
test('the three later tribes stay out until book 11', () => {
  for (let read = 0; read <= 10; read++) for (const e of asFan(read, 'dswg').all().list) assert.doesNotMatch([e.name, ...e.lines.map((l) => l[1])].join(' '), /SilkWing|HiveWing|LeafWing|Pantala|[Oo]thermind/, e.name + ' after ' + read);
});
test('an extra book only uncovers its own things', () => {
  const names = (extra) => asFan(16, extra).all().list.map((e) => e.name);
  assert.ok(names('s').includes('Ivy') && !names('dwg').includes('Ivy'));
  assert.ok(names('d').includes('Fathom') && !names('swg').includes('Fathom'));
  assert.ok(names('w').includes('Quickstrike') && !names('dsg').includes('Quickstrike'));
  assert.ok(names('g').includes('Caribou') && !names('dsw').includes('Caribou'));
});
test('the old single box still counts for the first three books', () => {
  kept['talons-united-extra-books'] = 'true'; assert.equal(A.ExtraBooks.get(), 'dsw');
  A.ExtraBooks.set('w', false); assert.equal(A.ExtraBooks.get(), 'ds'); A.ExtraBooks.set('g', true); assert.equal(A.ExtraBooks.get(), 'dsg');
});
test('family, steps and the timeline are filled in properly', () => {
  const who = new Set([...A.DRAGONS.map((d) => d.n), ...A.PEOPLE.map((p) => p.name)]), seen = new Set();
  for (const [g, type, a, b] of A.RELATIONS) { assert.ok(gate(g) && A.KIN[type] && who.has(a) && who.has(b) && a !== b, [g, type, a, b].join()); const key = [g, type, a, b].join(); assert.ok(!seen.has(key), key + ' is there twice'); seen.add(key); }
  for (const [g, lines] of Object.entries(A.SCENES)) assert.ok(gate(Number(g) || g) && lines.length > 3, g);
  assert.ok(A.BOOKS.every((_, i) => A.SCENES[i + 1]), 'a book has no steps');
  for (const [name, lines] of Object.entries(A.TRIBE_STORY)) { assert.ok(Object.values(A.TRIBES).some((t) => t.name === name), name); for (const [g] of lines) assert.ok(gate(g)); }
  for (const [era, when, g, words] of A.MOMENTS) assert.ok(A.ERAS[era] && when && gate(g) && words, words);
});
test('the three later tribes stay out of steps, families and the timeline too', () => {
  for (let read = 0; read <= 10; read++) { const L = asFan(read, 'dswg'); assert.doesNotMatch([...L.scenes().map((l) => l[1]), ...A.MOMENTS.filter((m) => L.may(m[2])).map((m) => m[1] + m[3]), ...A.TIME_FACTS.filter((f) => L.may(f[0])).map((f) => f[2])].join(' '), /SilkWing|HiveWing|LeafWing|Pantala|[Oo]thermind/); }
});
test('a surprise about a family replaces what everyone thought', () => {
  const label = (read, who, other) => asFan(read, 'dswg').kin(A.Links.get('dragon', who)).flatMap(([, l]) => l).find((k) => k.e.name === other)?.label;
  assert.equal(label(11, 'Cricket', 'Katydid'), 'Sister'); assert.equal(label(12, 'Cricket', 'Katydid'), 'Mother'); assert.equal(label(12, 'Katydid', 'Cricket'), 'Daughter');
  assert.equal(label(7, 'Peril', 'Chameleon'), undefined); assert.equal(label(8, 'Peril', 'Chameleon'), 'Father');
});
test('feelings and reasons wait for their own book', () => {
  const note = (read) => asFan(read, '').kin(A.Links.get('dragon', 'Sunny')).flatMap(([, l]) => l).find((k) => k.e.name === 'Starflight').note;
  assert.doesNotMatch(note(4), /brother/); assert.match(note(5), /brother/);
  const told = (read) => { const L = asFan(read, ''); return A.MOMENTS.filter((m) => L.may(m[2])).map((m) => m[3]).join(' '); };
  assert.doesNotMatch(told(5), /moonlight/); assert.match(told(6), /moonlight/);
});
test('every Aquatic sign has its pictures, and flashes slowly enough to be safe', () => {
  const art = (f) => assert.ok(fs.existsSync(path.join(__dirname, '../src/art/aquatic-' + f)), f); art('off.webp');
  for (const s of A.AQUATIC) { assert.ok(gate(s.read) && s.say && s.how && (s.lit || s.claws), s.say); if (s.lit) { art(s.lit + '.webp'); 
    const { frames, duration } = A.flashFrames(s), lit = frames.filter((f, i) => i && f.opacity === 1 && frames[i - 1].opacity === 0).map((f) => f.offset * duration);
    assert.equal(lit.length, s.times + 1, s.say); for (let i = 1; i < lit.length; i++) assert.ok(lit[i] - lit[i - 1] >= 400, s.say + ' flashes too fast'); assert.ok(frames.every((f, i) => f.offset >= 0 && f.offset <= 1 && (!i || f.offset > frames[i - 1].offset)), s.say); } if (s.claws) art(s.claws + '.svg'); }
});
test('scrolls and maps lead to real pages, and the later tribes wait', () => {
  asFan(16, 'dswg'); for (const [kind, name] of Object.values(A.SHELF_ALSO).flat()) assert.ok(A.Links.get(kind, name), name);
  const has = (read, extra, kind, name) => !!asFan(read, extra).get(kind, name);
  assert.ok(!has(10, 'dswg', 'map', 'The map of Pantala') && has(11, '', 'map', 'The map of Pantala'));
  assert.ok(!has(14, 'g', 'scroll', 'The Legend of the Hive') && has(15, 'g', 'scroll', 'The Legend of the Hive') && !has(16, '', 'scroll', 'The Legend of the Hive'));
});
test('scrolls from the Guide wait until the fan has read as far as the Guide goes', () => {
  for (const x of [...A.SCROLLS, ...A.MAPS]) if (x.extra === 'g') assert.equal(x.after, 15, x.name);
  const told = asFan(0, 'dswg').all().list.filter((e) => e.kind === 'scroll' || e.kind === 'map').map((e) => e.name + ' ' + A.Links.maker(e.x) + ' ' + e.lines.map((l) => l[1]).join(' ')).join(' ');
  assert.doesNotMatch(told, /Snowfall|Ruby|Great War|Moon\b|Kinkajou|Deathbringer|Coral/);
});
test('every drawn map has its picture, and its names are real places', () => {
  const places = new Set(A.PLACES.map((p) => p.name));
  for (const [name, m] of Object.entries(A.MAP_ART)) {
    assert.ok(A.MAPS.some((x) => x.name === name), name); for (const art of [m.art, ...(m.later || []).map(([, a]) => a)]) assert.ok(fs.existsSync(path.join(__dirname, '../src/art/map-' + art + '.webp')), art);
    for (const [x, y, spot, read] of [...m.lands, ...m.pins]) { const [left, top, w, h] = m.box; assert.ok(x > left && x < left + w && y > top && y < top + h, spot); assert.ok(read === undefined ? places.has(spot) : gate(read), spot); }
  }
});
