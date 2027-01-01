// Checks the archive's facts: names match up, and nothing is told before a fan has read far enough.
const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), path = require('node:path');
const code = ['progress', 'tribes', 'dragons', 'catalogue', 'details', 'stories', 'quotes', 'ui', 'links'].map((f) => fs.readFileSync(path.join(__dirname, '../src/js', f + '.js'), 'utf8')).join('\n');
const kept = {}, localStorage = { getItem: (k) => kept[k] ?? null, setItem: (k, v) => { kept[k] = String(v); } };
const A = new Function('localStorage', 'addEventListener', 'document', code + '\nreturn { QUOTES, Progress, ExtraBooks, Links, DRAGONS, STORIES, DETAILS, PLACES, THINGS, EVENTS, PEOPLE, MAGIC, KINDS, EXTRAS, pageFor, TRIBES };')(localStorage, () => {}, {});
const lists = { PLACES: A.PLACES, THINGS: A.THINGS, EVENTS: A.EVENTS, PEOPLE: A.PEOPLE, MAGIC: A.MAGIC }, all = Object.values(lists).flat(), letters = A.EXTRAS.map(([l]) => l);
const gate = (g) => (Number.isInteger(g) && g >= 0 && g <= 16) || letters.includes(g);
const asFan = (read, extra) => { A.Progress.set(read); kept['talons-united-extra-books'] = JSON.stringify(extra); return A.Links; };

test('every story and every longer page belongs to something', () => {
  const dragons = new Set(A.DRAGONS.map((d) => d.n)), things = new Set([...A.PLACES, ...A.THINGS].map((x) => x.name));
  assert.deepEqual(Object.keys(A.STORIES).filter((n) => !dragons.has(n)), []);
  assert.deepEqual(Object.keys(A.DETAILS).filter((n) => !things.has(n)), []);
  for (const [name, list] of Object.entries(lists)) assert.equal(new Set(list.map((x) => x.name)).size, list.length, name + ' has a name twice');
});
test('every line says what a fan must have read', () => {
  for (const s of Object.values(A.STORIES)) for (const line of [...s.family, ...s.did]) assert.ok(gate(line[0]) && line[1], JSON.stringify(line));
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
    for (const e of seen) for (const words of [...(e.kind === 'dragon' && A.QUOTES[e.name] || []).filter(([g]) => typeof g === 'number' && g <= read).map((q) => q[2] + ' ' + q[3]), A.STORIES[e.name]?.looks || '', e.x.note || '', e.x.when || '', e.kind === 'magic' && typeof (e.x.byFrom ?? 0) === 'number' ? A.Links.maker(e.x) : '', ...e.lines.filter((l) => typeof l[0] === 'number').map((l) => l[1])]) for (const [name] of hidden.length ? words.matchAll(find) : []) if (!EARLY.has(name)) leaks.add(`after ${read}${extra}, ${e.name} gives away ${name}: ${words}`);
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
test('quotes are short, few, and never open too early', () => {
  const firstBook = (d) => d.m ? d.m.b : d.x ? 0 : d.k;
  for (const [name, list] of Object.entries(A.QUOTES)) {
    const d = A.DRAGONS.find((x) => x.n === name); assert.ok(d, name); assert.ok(list.length <= 6, name + ' has too many');
    for (const [read, way, words, about] of list) {
      assert.ok(gate(read) && ['said', 'thought'].includes(way) && about, words); assert.ok(words.split(/\s+/).length <= 30, words + ' is too long');
      if (typeof read === 'number') assert.ok(read >= firstBook(d), words);
    }
  }
});
test('the old single box still counts for the first three books', () => {
  kept['talons-united-extra-books'] = 'true'; assert.equal(A.ExtraBooks.get(), 'dsw');
  A.ExtraBooks.set('w', false); assert.equal(A.ExtraBooks.get(), 'ds'); A.ExtraBooks.set('g', true); assert.equal(A.ExtraBooks.get(), 'dsg');
});
