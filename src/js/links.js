// Joins the archive together. It finds the name of every dragon, human, place, event, thing and magic object inside the words about the others,
// so that names turn into links and every page can list where its subject comes up. It only ever uses what this fan may see.
const KINDS = {
  dragon: { look: 'dragons', one: 'Dragon' }, person: { look: 'people', one: 'Human', list: PEOPLE }, place: { look: 'places', one: 'Place', list: PLACES },
  event: { look: 'events', one: 'Event', list: EVENTS }, thing: { look: 'things', one: 'Thing', list: THINGS }, magic: { look: 'magic', one: 'Animus-touched object', list: MAGIC },
};
const pageFor = (kind, name) => 'archive.html?' + kind + '=' + encodeURIComponent(name);

const Links = (() => {
  // A line is [read, words, ...]. read is a book number or the letter of an extra book.
  const may = (gate) => typeof gate === 'number' ? gate <= (Progress.get() ?? 0) : ExtraBooks.get().includes(gate);
  const open = (x) => may(x.extra || x.from) || (!!x.met && may(x.met));
  const inOrder = (lines) => lines.filter(([gate]) => may(gate)).sort(([a], [b]) => (typeof a === 'number' ? a : 99) - (typeof b === 'number' ? b : 99));
  const own = (x) => inOrder([...(x.more || []), ...(x.also || []), ...(DETAILS[x.name] || [])]);

  let made = {};
  // Everything this fan can see. It is only worked out again when they change what they have read.
  function all() {
    const key = Progress.get() + ExtraBooks.get(); if (made.key === key) return made;
    const list = dragonsSeen(Progress.get() ?? 0, ExtraBooks.get()).map((d) => {
      const s = STORIES[d.n], short = (lines) => lines.map(([gate, did, said, title]) => [gate, said ? did + ' ' + said : did, title]);
      return { kind: 'dragon', name: d.n, as: d.n === 'Moonwatcher' ? ['Moon'] : [], url: pageFor('dragon', d.n), x: d, lines: s ? inOrder([...short(s.did), ...s.family]) : [] };
    });
    for (const [kind, { list: from }] of Object.entries(KINDS)) if (from) for (const x of from.filter(open)) list.push({ kind, name: x.name, as: x.as || [], url: pageFor(kind, x.name), x, lines: [[x.met && !may(x.extra) ? x.met : x.extra || x.from, x.words], ...own(x)] });
    for (const [id, t] of Object.entries(TRIBES)) if (canSee(id)) list.push({ kind: 'tribe', name: t.name, as: [t.one], url: tribePage(id), x: t, lines: [] });
    const names = new Map();
    for (const e of list) for (const n of [e.name, ...e.as]) if (!names.has(plain(n))) names.set(plain(n), e);
    const safe = [...names.keys()].sort((a, b) => b.length - a.length).map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/'/g, "['’]"));
    made = { key, list, names, find: new RegExp("(?<![\\w-])(?:" + safe.join('|') + ")(?![\\w-])", 'g') };
    return made;
  }
  const plain = (n) => n.replace(/’/g, "'");
  // Cuts words into plain text and names: [text, thing or undefined].
  function cut(words) {
    const { find, names } = all(), out = []; let at = 0;
    if (names.size) for (const m of words.matchAll(find)) {
      // "Diamond Trial" is not about Queen Diamond.
      if (names.get(plain(m[0])).kind === 'dragon' && /^ [A-Z]/.test(words.slice(m.index + m[0].length))) continue;
      out.push([words.slice(at, m.index)], [m[0], names.get(plain(m[0]))]); at = m.index + m[0].length;
    }
    return [...out, [words.slice(at)]].filter(([t]) => t);
  }
  return {
    may, own, open, all,
    maker: (x) => x.by && may(x.byFrom ?? 0) ? x.by : '',
    get: (kind, name) => all().list.find((e) => e.kind === kind && e.name === name),
    // Words with the first use of each name turned into a link, apart from the page's own subject.
    text(words, self) {
      const done = new Set([self]);
      return cut(words).map(([t, e]) => { if (!e || done.has(e)) return t; done.add(e); return h('a', { href: e.url }, t); });
    },
    // Every line about something else that names this one.
    about: (self) => inOrder(all().list.filter((e) => e !== self).flatMap((e) => e.lines.filter(([, words]) => cut(words).some(([, x]) => x === self)).map(([gate, words, title]) => [gate, words, title, e]))),
    // The other things that are named on this one's own lines.
    near: (self) => [...new Set(self.lines.flatMap(([, words]) => cut(words).map(([, x]) => x)))].filter((e) => e && e !== self),
    // Where a line comes from, as a link to that book's page.
    from(gate, title) {
      if (gate === 0) return null;
      if (typeof gate === 'number') return h('a', { href: 'archive.html?book=' + gate }, 'Book ' + gate);
      const name = title || { d: 'Darkstalker', s: 'Dragonslayer', g: 'A Guide to the Dragon World' }[gate];
      return name ? h('a', { href: pageFor('more', name) }, name) : 'The Winglets';
    },
    // A list of lines, each with its book and what it is about.
    list(lines, self, id = '') {
      return h('ul.lines', null, lines.map(([gate, words, title, e], i) => { const from = Links.from(gate, title); return h('li', id ? { id: id + i, tabindex: -1 } : null, h('span.src', null, [e && h('a', { href: e.url }, e.name), e && from && ', ', from]), h('span', null, Links.text(words, self))); }));
    },
  };
})();
