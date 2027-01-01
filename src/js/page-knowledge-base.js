// The knowledge base: look up books, dragons, places and things. Everything here follows how far the fan has read.
// The address picks the view, such as knowledge-base.html?look=dragons, knowledge-base.html?book=3 or knowledge-base.html?dragon=Clay, so every view can be linked to.
{
  const SHELVES = [['books', 'Books'], ['dragons', 'Dragons'], ['people', 'Humans'], ['places', 'Places'], ['events', 'Events'], ['time', 'Timeline'], ['things', 'Things and words'], ['magic', 'Animus-touched objects'], ['scrolls', 'Scrolls'], ['maps', 'Maps']], STEP = 30;
  const asked = new URLSearchParams(location.search), book = Number(asked.get('book'));
  const S = { book: Number.isInteger(book) && book >= 1 && book <= BOOKS.length ? book : 0, look: SHELVES.some(([id]) => id === asked.get('look')) ? asked.get('look') : '',
    typed: (asked.get('q') || '').slice(0, 60), tribe: asked.get('tribe') || '', show: STEP };
  // The one dragon, place or other thing this page is about, or an extra book.
  const kind = [...Object.keys(KINDS), 'more'].find((k) => asked.get(k)), subject = kind && asked.get(kind);
  const read = () => Progress.get() ?? 0, link = (look, more = '') => 'knowledge-base.html?look=' + look + more, typed = () => S.typed.trim();
  // Keeps the address in step, so the back button and a shared link bring back the same view.
  function change(more) {
    Object.assign(S, { show: STEP }, more);
    const q = new URLSearchParams(Object.entries({ look: S.look, tribe: S.look === 'dragons' ? S.tribe : '', q: typed() }).filter(([, v]) => v));
    history.replaceState(null, '', 'knowledge-base.html' + (String(q) ? '?' + q : '')); Site.draw();
  }

  // What this fan may see.
  const listed = (look) => Object.values(KINDS).find((k) => k.look === look)?.list;
  const seen = (list) => list.filter(Links.open).sort((a, b) => plain(a.name).localeCompare(plain(b.name)));
  const plain = (name) => name.replace(/^The /i, '');
  const dragons = () => dragonsSeen(read(), ExtraBooks.get()).sort((a, b) => a.n.localeCompare(b.n));
  // A book opens one book early, so a fan can see what is next. Book 11 waits, because its dragon is a SilkWing.
  const opensAfter = (n) => Math.max(n - 1, TRIBES[BOOK_FACTS[n - 1].tribe].from || 0), aboutOpen = (n) => opensAfter(n) <= read();
  const words = (x) => [x.words, ...(x.more || []).filter(([n]) => n <= read()).map(([, w]) => w)].join(' ');
  const knows = (d) => knownThen(d, read(), ExtraBooks.get());

  const tribe = () => Object.hasOwn(TRIBES, S.tribe) && canSee(S.tribe) ? S.tribe : '';
  const firstSeen = (b) => typeof b === 'number' ? 'First seen in book ' + b : b === '?' ? '' : 'First seen in ' + ({ Winglets: 'the Winglets', 'The Guide': 'A Guide to the Dragon World' }[b] || b);
  function dragonFacts(d) {
    const at = knows(d), b = at('b'), powers = at('p'), follows = BOOK_FACTS.findIndex((f, i) => f.star === d.n && aboutOpen(i + 1)) + 1, died = at('s');
    return [firstSeen(b), follows > 0 && 'Book ' + follows + ' follows this dragon', at('y') === 'Yes' && 'Royal', !/^(None|\?|The books.*)$/.test(powers) && 'Power: ' + powers.toLowerCase(), typeof died === 'number' && died <= read() && 'Died in book ' + died].filter(Boolean);
  }
  const isTribe = (kin) => Object.keys(TRIBES).find((k) => TRIBES[k].one === kin && canSee(k));
  const kinOf = (kin) => isTribe(kin) ? h('a', { href: tribePage(isTribe(kin)) }, kin) : kin === '?' ? 'Tribe not known yet' : kin === 'None' ? 'From before the tribes' : kin;
  function dragonCard(d) {
    const facts = dragonFacts(d);
    return h('div.entry', null, h('h3', null, h('a', { href: pageFor('dragon', d.n) }, d.n)), h('span.kind', null, kinOf(knows(d)('t'))),
      facts.length ? h('ul', null, facts.map((f) => h('li', null, f))) : h('span', null, "We haven't found out more yet."));
  }
  const source = (x) => x.extra && Links.may(x.extra) ? EXTRAS.find(([l]) => l === x.extra)[1].replace(' (Legends)', '') : x.met || x.from ? h('a', { href: 'knowledge-base.html?book=' + (x.met || x.from) }, 'Book ' + (x.met || x.from)) : 'In every book';
  const entry = (x, kind, tell) => h('div.entry', null, h('h3', null, h('a', { href: pageFor(kind, x.name) }, x.name)), h('span.kind', null, tell && KINDS[kind].one + ', ', x.when && !/^Book [0-9]+$/.test(x.when) ? x.when + ', ' : '', source(x)), h('span', null, words(x)));
  function bookCard(title, i) {
    const n = i + 1, f = BOOK_FACTS[i], shown = aboutOpen(n), art = shown && canSee(f.tribe);
    return h('a.bookcard.lift', { href: 'knowledge-base.html?book=' + n, 'data-tribe': art ? f.tribe : 'night' },
      h('span.face', null, art ? [h('img', { src: 'art/head-' + f.tribe + '.webp', alt: '' }), h('b.dot', { 'aria-hidden': 'true' }, String(n))] : h('span.num.display', { 'aria-hidden': 'true' }, String(n))),
      h('span.txt', null, h('h3', null, title), h('span', null, 'Book ' + n + ', ' + f.year), h('span', null, shown ? 'Follows ' + f.star : 'Covered until you finish book ' + opensAfter(n))));
  }
  const covered = (b) => b.from > read() ? 'Covered until you finish book ' + b.from + '.' : '';
  const moreBook = (b) => h('div.entry', null, h('h3', null, h('a', { href: pageFor('more', b.title) }, b.title)), h('span.kind', null, b.kind + ', ' + b.year), h('span', null, covered(b) || b.about || 'We are still writing about this one.'), b.comic && h('span', null, 'Graphic novel: ' + b.comic));

  const grid = (cards, kind = '.small') => h('div.cards' + kind, null, cards);
  const section = (name, ...kids) => h('section.stack', null, h('h2', { style: 'font-size: 40px; color: var(--deep)' }, name), kids);
  // A long list a bit at a time.
  const some = (list, card) => [grid(list.slice(0, S.show).map((x, i) => { const el = card(x); el.id = 'card' + i; if (el.tagName !== 'A') el.tabIndex = -1; return el; })), list.length > S.show && h('div', null, h('button.btn', { onclick: () => { const next = S.show; S.show += STEP; Site.draw(); Site.focus('card' + next); } }, 'Show more'))];
  const NOTHING = 'Nothing found. It might be from a later book, or we might not have it yet.';

  // Everything the search may look through. Only put in what this fan can already see on the cards.
  const told = (x) => [words(x), x.name === 'Aquatic' ? signs().map((s) => s.say + ' ' + s.how).join(' ') : '', Links.maker(x), x.when, ...Links.own(x).map(([, w]) => w)].join(' ');
  const life = (d) => { const s = STORIES[d.n]; return s ? [s.looks, ...s.did.filter(([gate]) => Links.may(gate)).map(([, a, b]) => a + ' ' + (b || ''))].join(' ') : d.note || ''; };
  const shelfOf = (kind) => () => seen(KINDS[kind].list).map((x) => ({ name: x.name, also: (x.as || []).join(' '), text: KINDS[kind].one + ' ' + (x.from ? 'book ' + x.from + ' ' : '') + told(x), card: () => entry(x, kind, !S.look) }));
  const powers = (t) => t.powers.map(([name, about, from = 0, before]) => read() < from ? before : [name, about]).flat().join(' ');
  const INDEX = {
    books: () => [...BOOKS.map((b, i) => ({ name: b, text: ['Book', i + 1, BOOK_FACTS[i].year, BOOK_FACTS[i].comic ? 'graphic novel ' + BOOK_FACTS[i].comic : '', aboutOpen(i + 1) ? 'follows ' + BOOK_FACTS[i].star + ' ' + BOOK_FACTS[i].about : ''].join(' '), card: () => bookCard(b, i) })),
      ...MORE_BOOKS.map((b) => ({ name: b.title, text: ['extra book', b.kind, b.year, b.comic ? 'graphic novel' : '', covered(b) ? '' : b.about].join(' '), card: () => moreBook(b) }))],
    tribes: () => Object.entries(TRIBES).filter(([id]) => canSee(id)).map(([id, t]) => ({ name: t.name, text: ['tribe', t.home, t.intro, powers(t)].join(' '), card: () => h('div.entry', null, h('h3', null, h('a', { href: tribePage(id) }, t.name)), h('span.kind', null, 'Tribe'), h('span', null, t.intro)) })),
    dragons: () => dragons().filter(inTribe).map((d) => ({ name: d.n, also: knows(d)('t') + (d.n === 'Moonwatcher' ? ' Moon' : ''), text: 'dragon ' + (d.g === '?' ? '' : d.g) + ' ' + dragonFacts(d).join(' ') + ' ' + life(d), card: () => dragonCard(d) })),
    time: () => moments().filter(([, when]) => typeof when !== 'number').map(([, when, , words]) => ({ name: when, text: 'timeline when ' + words, card: () => h('div.entry', null, h('h3', null, h('a', { href: link('time') }, when)), h('span.kind', null, 'Timeline'), h('span', null, Links.text(words))) })),
    people: shelfOf('person'), places: shelfOf('place'), events: shelfOf('event'), things: shelfOf('thing'), magic: shelfOf('magic'), scrolls: shelfOf('scroll'), maps: shelfOf('map'),
  };
  const inTribe = (d) => !tribe() || knows(d)('t').includes(TRIBES[tribe()].one.replace('Wing', ''));
  const answers = () => searchIn((S.look ? [S.look] : Object.keys(INDEX)).flatMap((k) => INDEX[k]()), typed());
  // One line that says what was found, and owns up when it had to guess.
  function summary({ hits, fixed, missing, loose }) {
    if (!hits.length) return NOTHING;
    const count = hits.length === 1 ? '1 answer' : hits.length + ' answers';
    return (missing.length ? `We couldn't find "${missing.join(' ')}", so these are the closest. ` : loose ? 'Nothing fits every word, so these are the closest. ' : '') + count + (fixed ? ` for "${fixed}".` : '.');
  }
  const under = (name) => h('h2.offscreen', null, name);
  const results = (found) => [under('Answers'), h('p.say', null, summary(found)), found.hits.length > 0 && some(found.hits, (x) => x.card())];
  const IDEAS = [['Pyrrhia', 0], ['What are scavengers?', 0], ['Who is Peril?', 1], ['Mud Kingdom', 1], ['animus', 2], ['died in book 2', 2], ['poison cure', 3], ['dreams', 4], ['royal SandWing', 5]];
  const ideas = () => h('div.row', null, h('strong', null, 'Try:'), IDEAS.filter(([, from]) => from <= read()).slice(-4).map(([words]) => h('button.idea', { onclick: () => { change({ typed: words }); Site.focus('seek'); } }, words)));

  const howMany = (list) => list.length === 1 ? '1 dragon' : list.length + ' dragons';
  function shelf() {
    if (S.look === 'books') return [section('The main books', grid(BOOKS.map(bookCard), '.books'), h('p', null, h('strong', null, 'Coming next: '), NEXT_BOOK.title + ', ' + NEXT_BOOK.when + '.')), section('Extra books', grid(MORE_BOOKS.map(moreBook)))];
    if (S.look === 'time') return timeline();
    if (S.look === 'dragons') {
      const list = dragons().filter(inTribe);
      return [under('All the dragons'), list.length > 0 && h('p', null, h('strong', null, howMany(list) + '. '), 'Pick one to see everything we know about them.'), list.length ? some(list, dragonCard) : h('p.say', null, 'Finish your first book, then come back and meet the dragons.')];
    }
    const kind = Object.keys(KINDS).find((k) => KINDS[k].look === S.look), list = seen(listed(S.look));
    if (S.look === 'maps') {
      const drawn = Object.keys(MAP_ART).map((name) => Links.get('map', name)).filter(Boolean), rest = list.filter((x) => !MAP_ART[x.name]);
      return [h('p.lead', null, read() ? 'Look around the dragon world. Pick a name or a number to go to its page.' : 'Look around the dragon world. Names show up here when you finish your first book.'),
        drawn.map((e) => section(h('a', { href: e.url, style: 'color: inherit; text-underline-offset: 5px' }, e.name), h('p', null, Links.text(e.x.words, e)), drawnMap(e.name))),
        rest.length > 0 && section('Maps we can’t draw yet', h('p', null, 'The books tell us about these, but not enough to draw them.'), grid(rest.map((x) => entry(x, kind))))];
    }
    if (SHELF_ALSO[S.look] && list.length) {
      const also = SHELF_ALSO[S.look].filter(([k, name]) => Links.get(k, name)).map(([k, name]) => entry(Links.get(k, name).x, k, true)), named = list.filter((x) => !x.unnamed), rest = list.filter((x) => x.unnamed);
      return [h('p.lead', null, 'Dragons write on scrolls. These are the ones that fans have found in the books.'),
        h('p', null, h('strong', null, list.length + ' scroll' + (list.length === 1 ? '' : 's') + ' so far. '), 'More show up as you read more books.'),
        [['Main books', (x) => !x.extra], ['Extra books', (x) => x.extra]].map(([from, here]) => { const some = named.filter(here); return some.length > 0 && section(from, grid(some.map((x) => entry(x, kind)))); }),
        rest.length > 0 && section('Scrolls without a name', h('p', null, 'The books tell us about these, but not what they are called.'), grid(rest.map((x) => entry(x, kind)))),
        also.length > 0 && section('See these too', grid(also))];
    }
    return [S.look === 'magic' && h('p.lead', null, 'An animus dragon can put a spell on almost anything. These are the objects they touched, and what the spells do.'), under('The list'),
      list.length ? grid(list.map((x) => entry(x, kind))) : h('p.say', null, 'Nothing here yet. More shows up as you finish books, or tick an extra book below.')];
  }
  const front = () => grid([
    [link('books'), 'Books', 'Every book, when it came out and who it follows.', 'head-sky.webp', '#6d1522', '#ff9a62'],
    [link('dragons'), 'Dragons', 'Pick a dragon and see what they did in each book.', 'head-sea.webp', '#063a63', '#7fd9dc'],
    ['tribes.html', 'Tribes', 'What each tribe looks like and can do.', 'head-rain.webp', '#5a125f', '#8fe0c0'],
    [link('places'), 'Places', 'Kingdoms, palaces, towns and hideouts.', 'head-sand.webp', '#5e3212', '#ffd98a'],
    [link('events'), 'Events', 'Wars, escapes and other big moments.', 'head-ice.webp', '#123a5c', '#cfe8f7'],
    [link('time'), 'Timeline', 'The dragon world in order, from before the Scorching.', 'scene-oasis.webp', '#3b2a4a', '#f2b98a'],
    [link('magic'), 'Animus-touched objects', 'Everything an animus dragon put a spell on.', 'head-night.webp', '#1c1342', '#b9a6ee'],
    [link('things'), 'Things and words', 'Prophecies, plants and dragon words.', 'head-mud.webp', '#3f2413', '#d9b48a'],
    [link('scrolls'), 'Scrolls', 'Every scroll that fans have found in the books.', 'tile-scroll.svg', '#5a1620', '#7a1f2b'],
    [link('maps'), 'Maps', 'Maps of the dragon world, and who made them.', 'tile-map.svg', '#0a3538', '#0f4a4f'],
    [link('people'), 'Humans', 'The scavengers, and who they really are.', 'scene-oasis.webp', '#3d3a12', '#f3e0a0'],
  ].map(([href, name, says, art, deep, sky]) => h('a.gamecard.lift', { href, style: `--deep: ${deep}; --sky: ${sky}` }, h('img', { src: 'art/' + art, alt: '' }), h('span', null, h('span.display', null, name), h('span', null, says)))), '');

  const howFar = () => h('div.plain', null, Site.bookPicker(),
    Site.extraPicker(),
    h('p.quiet', null, 'Things from later books stay out of the knowledge base until you get there. Fans collected these facts, so a few may be wrong.'));
  const shelves = () => h('nav.shelf', { 'aria-label': 'Knowledge base' }, [['', 'Everything'], ...SHELVES].map(([id, name]) => h('a', { href: id ? link(id) : 'knowledge-base.html', 'aria-current': !S.book && !kind && S.look === id ? 'page' : null }, name)), h('a', { href: 'tribes.html' }, 'Tribes'));
  const search = () => h('form.seek', { role: 'search', onsubmit: (e) => { e.preventDefault(); Site.focus('card0'); } },
    h('label.field', null, S.look ? 'Search this shelf' : 'Search the knowledge base', h('input', { id: 'seek', type: 'search', placeholder: S.look ? null : 'A name, a place or a question', autocomplete: 'off', spellcheck: 'false', maxlength: 60, value: S.typed, oninput: (e) => change({ typed: e.target.value }) })),
    h('button.btn', { type: 'submit' }, 'Search'),
    S.look === 'dragons' && h('label.field.slim', null, 'Tribe', h('select', { value: tribe(), onchange: (e) => change({ tribe: e.target.value }) }, h('option', { value: '' }, 'All tribes'), Object.entries(TRIBES).filter(([id]) => canSee(id)).map(([id, t]) => h('option', { value: id }, t.name)))));

  const chips = (list) => h('ul.chips', null, list.map((e) => h('li', null, h('a', { href: e.url }, e.name))));
  const factList = (pairs) => h('dl.facts', null, pairs.filter((p) => p && p[1]).map(([k, v]) => h('div', null, h('dt', null, k), h('dd', null, v))));
  const shelvesOf = (names, pick) => names.map(([kind, name]) => { const list = pick(KINDS[kind].list); return list.length > 0 && section(name, grid(list.map((x) => entry(x, kind)))); });
  // What each dragon did in one book, from their stories.
  function whatHappened(here) {
    const lines = dragons().flatMap((d) => (STORIES[d.n]?.did || []).filter(([gate, , , title]) => Links.may(gate) && here(gate, title)).map(([, did, said]) => [Links.get('dragon', d.n), did, said]));
    return lines.length > 0 && section('What the dragons did', h('ul.lines', null, lines.map(([self, did, said]) => h('li', null, h('span.src', null, h('a', { href: self.url }, self.name)), h('span', null, Links.text(did + (said ? ' ' + said : ''), self))))));
  }
  const closeTo = (self) => { const kin = Links.kin(self); return kin.length > 0 && section('Family, friends and others', kin.map(([group, list]) => h('div.stack', { style: 'gap: 12px' }, h('h3', { style: 'font-size: 28px; color: var(--deep)' }, group), h('ul.kin', null, list.map(({ e, label, note }) => h('li', null, h('a', { href: e.url }, e.name), h('span.kind', null, label), note && h('span', null, note))))))); };
  const bookByBook = (self) => Links.byBook(self).length > 0 && section(self.name + ' book by book', Links.story(self));
  const steps = (lines) => h('ol.steps', null, lines.map(([, words]) => h('li', null, Links.text(words))));
  // What happens in one book, in order.
  const storySteps = (gate, here = () => true) => { const lines = Links.scenes((g) => g === gate).filter(([, , title]) => here(title)); return lines.length > 0 && section('The story, step by step', h('div.sheet', null, steps(lines))); };

  // The timeline. A moment stays out until the fan has read what it gives away.
  const moments = () => MOMENTS.filter(([, , gate]) => Links.may(gate));
  function timeline() {
    const list = moments(), facts = TIME_FACTS.filter(([gate]) => Links.may(gate));
    if (!list.length) return h('p.say', null, 'Finish your first book, and the timeline starts to fill in.');
    return [h('p.lead', null, 'The whole story of the dragon world, in order. Fans worked out most of the years from clues in the books, so some are a best guess.'),
      section('How dragons tell time', grid(facts.map(([, name, words]) => h('div.entry', null, h('h3', null, name), h('span', null, Links.text(words)))))),
      Object.entries(ERAS).map(([id, name]) => { const here = list.filter(([era]) => era === id); return here.length > 0 && section(name, h('ol.time', null, here.map(([, when, gate, words]) => h('li', null,
        h('h3', null, typeof when === 'number' ? [Links.from(when), ': ' + BOOKS[when - 1]] : when), h('p', null, Links.text(words)),
        typeof when === 'number' ? h('details', null, h('summary', null, 'What happens in book ' + when), steps(Links.scenes((g) => g === when))) : gate !== 0 && h('p.quiet', null, 'From ', Links.from(gate)))))); })];
  }
  const seeAlso = (self) => { const list = Links.near(self); return list.length > 0 && section('See also', chips(list)); };
  const back = (look) => h('div', null, h('a.btn.white', { href: link(look) }, 'Back to: ' + SHELVES.find(([id]) => id === look)[1]));

  // One dragon's own page.
  function dragonPage(self) {
    const d = self.x, at = knows(d), s = STORIES[d.n], died = at('s'), follows = BOOK_FACTS.findIndex((f, i) => f.star === d.n && aboutOpen(i + 1)) + 1, sure = (k) => at(k) === '?' ? '' : at(k);
    const did = (s?.did || []).filter(([gate]) => Links.may(gate)), role = sure('r');
    return [h('h1', { style: 'color: var(--deep)' }, d.n), s && h('p.lead', null, s.looks),
      factList([['Tribe', kinOf(at('t'))], ['Comes from', sure('c')], ['First seen in', firstSeen(at('b')).replace('First seen in ', '').replace(/^b/, 'B').replace(/^t/, 'T')], follows > 0 && ['Star of', h('a', { href: 'knowledge-base.html?book=' + follows }, 'Book ' + follows)], ['Gender', sure('g')], ['Royal', sure('y')], ['Powers', sure('p')], ['Part in the story', role && role[0].toUpperCase() + role.slice(1)],
        typeof died === 'number' ? ['Alive?', died <= read() ? 'Died in book ' + died : 'Yes'] : died === 'alive' && ['Alive?', 'Yes']]),
      d.note && h('p', null, d.note),
      closeTo(self), bookByBook(self), !did.length && h('p', null, 'We are still writing the whole story of ' + d.n + '.'), back('dragons')];
  }
  // The guide on the Aquatic page. Each picture stays lit, and only flashes when someone presses its button.
  const signs = () => AQUATIC.filter((s) => Links.may(s.read));
  function flash(e, s) {
    const lit = e.currentTarget.closest('li').querySelector('.lit'), { frames, duration } = flashFrames(s);
    if (!lit.getAnimations().length) lit.animate(frames, { duration });
  }
  const art = (name, kind) => h('img' + kind, { src: 'art/aquatic-' + name, alt: '', loading: 'lazy' });
  const aquaticGuide = () => section('A guide to Aquatic', h('p', null, 'Find the words, then look at the picture to see what glows or moves. There is more to Aquatic than this. These are the signs that fans have found in the books.'),
    h('ul.signs', null, signs().map((s) => h('li', null,
      h('div.water', null, s.lit && h('div.swimmer' + (s.near ? '.near' : ''), null, art('off.webp', '.off'), art(s.lit + '.webp', '.lit')), s.claws && art(s.claws + '.svg', s.lit ? '.claws.small' : '.claws')),
      h('h3', null, s.say), h('p', null, s.how), s.lit && h('button.btn', { 'aria-label': 'Flash: ' + s.say, onclick: (e) => flash(e, s) }, 'Flash it')))),
    h('p.quiet', null, 'We drew these pictures ourselves. The books say which part flashes, but not always the exact pattern.'));
  // One of our own maps. Names turn into links, and a name stays off the map until the fan has read far enough.
  // Makes a map big enough to see the tiny drawings. Then it slides in every direction.
  function zoom(e) {
    const button = e.currentTarget, slider = button.closest('.map').querySelector('.slider'), wide = slider.classList.toggle('wide'), words = wide ? 'Make it smaller' : 'Make it bigger';
    button.textContent = words; button.setAttribute('aria-label', words + ': ' + slider.getAttribute('aria-label'));
    slider.scrollLeft = (slider.scrollWidth - slider.clientWidth) / 2; slider.scrollTop = (slider.scrollHeight - slider.clientHeight) / 2;
  }
  function drawnMap(name) {
    const { art, later = [], note, box: [left, top, w, h2], alt, lands, pins } = MAP_ART[name], picture = later.filter(([from]) => Links.may(from)).pop()?.[1] || art, at = ([x, y]) => `left: ${(x - left) / w * 100}%; top: ${(y - top) / h2 * 100}%`;
    const shown = (list) => list.map((s) => [s, Links.get('place', s[2])]).filter(([s, page]) => s[3] === undefined ? page : Links.may(s[3])), here = shown(pins), big = lands.length > 2;
    return h('figure.map', null,
      big && h('p.slide', null, 'Slide the map to see the rest.'),
      h('div.slider' + (big ? '.big' : ''), { tabindex: 0, role: 'region', 'aria-label': name }, h('div.land', { style: `aspect-ratio: ${w} / ${h2}` }, h('img', { src: 'art/map-' + picture + '.webp', alt, loading: 'lazy' }),
        shown(lands).map(([s, page]) => page ? h('a.place', { href: page.url, style: at(s) }, s[2]) : h('span.place', { style: at(s) }, s[2])),
        here.map(([s, page], i) => page ? h('a.pin', { href: page.url, style: at(s), title: s[2], tabindex: -1, 'aria-hidden': 'true' }, String(i + 1)) : h('span.pin', { style: at(s), title: s[2], 'aria-hidden': 'true' }, String(i + 1))))),
      h('button.btn.zoom', { 'aria-label': 'Make it bigger: ' + name, onclick: zoom }, 'Make it bigger'),
      h('figcaption', null, here.length > 0 && h('ol.key', null, here.map(([s, page]) => h('li', null, page ? h('a', { href: page.url }, s[2]) : s[2]))),
        note && h('p', null, note), h('p.quiet', null, 'We drew this map ourselves, using the maps in the books to see where things go. Some spots are still our best guess.', here.length + shown(lands).length < pins.length + lands.length && ' More names show up as you read more.')));
  }
  const MAP_OF = { Pyrrhia: 'The map of Pyrrhia', Pantala: 'The map of Pantala' };
  // The page for one human, place, event, thing or magic object.
  function thingPage(self) {
    const { x, kind } = self;
    const map = kind === 'map' ? x.name : kind === 'place' && MAP_OF[x.name];
    return [h('h1', { style: 'color: var(--deep)' }, x.name), h('p.lead', null, Links.text(x.words, self)), MAP_ART[map] && drawnMap(map),
      factList([['What is it?', kind === 'thing' ? 'Thing or word' : KINDS[kind].one], ['When', x.when], [kind === 'scroll' ? 'Written by' : kind === 'map' && MAP_ART[x.name] ? 'Who made the real one' : 'Made by', Links.maker(x) && Links.text(Links.maker(x), self)], ['First shows up in', source(x)]]),
      x.name === 'Aquatic' && aquaticGuide(), kind === 'person' && closeTo(self), bookByBook(self), seeAlso(self), back(KINDS[kind].look)];
  }
  // The page for an extra book.
  function morePage(b) {
    const l = { Darkstalker: 'd', Dragonslayer: 's', 'A Guide to the Dragon World': 'g' }[b.title] || (b.kind.startsWith('Winglets') ? 'w' : ''), ticked = l && ExtraBooks.get().includes(l), hidden = covered(b);
    const met = ticked && l !== 'w' ? dragons().filter((d) => d.x === l) : [];
    return [h('h1', { style: 'color: var(--deep)' }, b.title), h('p.lead', null, hidden || b.about || 'We are still writing about this one.'),
      factList([['What is it?', b.kind], ['Came out in', String(b.year)], b.comic && ['Graphic novel', String(b.comic)]]),
      l && !ticked && !hidden && h('p.say', null, 'Have you read it? Tick its box below to see what is in it.'),
      ticked && storySteps(l, (title) => l !== 'w' || title === b.title),
      ticked && whatHappened((gate, title) => gate === l && (l !== 'w' || title === b.title)),
      ticked && l !== 'w' && shelvesOf([['event', 'Big events'], ['person', 'Humans'], ['place', 'Places'], ['thing', 'Things and words'], ['magic', 'Animus-touched objects'], ['scroll', 'Scrolls'], ['map', 'Maps']], (list) => seen(list).filter((x) => x.extra === l)),
      met.length > 0 && section('Dragons you meet here', chips(met.map((d) => Links.get('dragon', d.n)))), back('books')];
  }
  // The name and the contents of the page for one thing. A covered page never says what it is hiding.
  function onePage() {
    const b = kind === 'more' && MORE_BOOKS.find((x) => x.title === subject), self = kind !== 'more' && Links.get(kind, subject);
    if (b) return [b.title, morePage(b)];
    if (self) return [self.name, kind === 'dragon' ? dragonPage(self) : thingPage(self)];
    return ['Covered page', [h('h1', { style: 'color: var(--deep)' }, 'This page is covered'), h('p.lead', null, 'It might give away something from a book you have not read yet, or we might not have a page for it. Change what you have read below to see more.'), back(KINDS[kind]?.look || 'books')]];
  }

  // One book's own page.
  function bookPage() {
    const n = S.book, title = BOOKS[n - 1], f = BOOK_FACTS[n - 1], done = n <= read(), met = done ? dragons().filter((d) => knows(d)('b') === n) : [], here = (list) => seen(list).filter((x) => x.from === n && !x.extra);
    return [
      h('h1', { style: 'color: var(--deep)' }, title),
      aboutOpen(n) ? h('p.lead', null, f.about) : h('p.lead', null, 'This book is covered, so nothing gets spoiled. It opens when you have finished book ' + opensAfter(n) + '.'),
      h('dl.facts', null, [['Place in the series', 'Book ' + n], ['Came out in', f.year], aboutOpen(n) && ['Follows', f.star], f.comic && ['Graphic novel', f.comic]].filter(Boolean).map(([k, v]) => h('div', null, h('dt', null, k), h('dd', null, String(v))))),
      !done && aboutOpen(n) && h('p.say', null, 'Finish this book to see the dragons, places and things in it.'),
      done && storySteps(n),
      done && whatHappened((gate) => gate === n),
      shelvesOf([['event', 'Big events'], ['place', 'New places'], ['thing', 'New things and words'], ['magic', 'Animus-touched objects'], ['scroll', 'Scrolls'], ['map', 'Maps'], ['person', 'Humans']], here),
      met.length > 0 && section('New dragons', h('ul.chips', null, met.map((d) => h('li', null, h('a', { href: pageFor('dragon', d.n) }, d.n))))),
      h('div.row', null, n > 1 && h('a.btn', { href: 'knowledge-base.html?book=' + (n - 1) }, 'Book ' + (n - 1)), n < BOOKS.length && h('a.btn', { href: 'knowledge-base.html?book=' + (n + 1) }, 'Book ' + (n + 1)), h('a.btn.white', { href: link('books') }, 'All the books'))];
  }

  Site.start(() => {
    const one = kind && !S.book ? onePage() : null, name = one ? one[0] : S.book ? BOOKS[S.book - 1] : SHELVES.find(([id]) => id === S.look)?.[1];
    const found = !S.book && !one && typed() ? answers() : null;
    document.title = (name ? name + ' | ' : '') + 'Knowledge base | Talons United';
    return [h('div.sky', { style: 'color: #fff' }, Site.header()),
      h('main.band', { id: 'main', style: 'background: var(--tint)' }, h('div.wrap.stack', { style: 'gap: 32px' },
        h('p.offscreen', { 'aria-live': 'polite' }, found ? summary(found) : S.look === 'dragons' && tribe() ? howMany(dragons().filter(inTribe)) : ''),
        h('div.stack', { style: 'gap: 32px' }, one ? [shelves(), one[1]] : S.book ? [shelves(), bookPage()] : [h('h1', { style: 'color: var(--deep)' }, name || 'Knowledge base'), !name && h('p.lead', null, 'Look up the books, and everyone and everything in them.'), shelves(), search(), found ? results(found) : S.look ? shelf() : [ideas(), front()]]),
        howFar())),
      Site.footer()];
  });
}
