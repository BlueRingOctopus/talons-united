// The archive: look up books, dragons, places and things. Everything here follows how far the fan has read.
// The address picks the view, such as archive.html?look=dragons or archive.html?book=3, so every view can be linked to.
{
  const SHELVES = [['books', 'Books'], ['dragons', 'Dragons'], ['places', 'Places'], ['things', 'Things and words']], STEP = 30;
  const asked = new URLSearchParams(location.search), book = Number(asked.get('book'));
  const S = { book: Number.isInteger(book) && book >= 1 && book <= BOOKS.length ? book : 0, look: SHELVES.some(([id]) => id === asked.get('look')) ? asked.get('look') : '',
    typed: (asked.get('q') || '').slice(0, 40), tribe: asked.get('tribe') || '', show: STEP, extra: Keep.get(EXTRA_BOOKS, (v) => typeof v === 'boolean', false) };
  const read = () => Progress.get() ?? 0, link = (look, more = '') => 'archive.html?look=' + look + more, tidy = (s) => s.toLowerCase().replace(/’/g, "'").trim();
  // Keeps the address in step, so the back button and a shared link bring back the same view.
  function change(more) {
    Object.assign(S, { show: STEP }, more);
    const q = new URLSearchParams(Object.entries({ look: S.look, tribe: S.look === 'dragons' ? S.tribe : '', q: S.typed.trim() }).filter(([, v]) => v));
    history.replaceState(null, '', 'archive.html' + (String(q) ? '?' + q : '')); Site.draw();
  }

  // What this fan may see.
  const open = (x) => x.from <= read() && (S.extra || !x.extra);
  const seen = (list) => list.filter(open).sort((a, b) => plain(a.name).localeCompare(plain(b.name)));
  const plain = (name) => name.replace(/^The /i, '');
  const dragons = () => dragonsSeen(read(), S.extra).sort((a, b) => a.n.localeCompare(b.n));
  // A book opens one book early, so a fan can see what is next. Book 11 waits, because its dragon is a SilkWing.
  const opensAfter = (n) => Math.max(n - 1, TRIBES[BOOK_FACTS[n - 1].tribe].from || 0), aboutOpen = (n) => opensAfter(n) <= read();
  const words = (x) => [x.words, ...(x.more || []).filter(([n]) => n <= read()).map(([, w]) => w)].join(' ');
  const found = (text) => tidy(text).includes(tidy(S.typed)), match = (x) => found(x.name + ' ' + words(x));

  const tribe = () => Object.hasOwn(TRIBES, S.tribe) && canSee(S.tribe) ? S.tribe : '';
  const firstSeen = (b) => typeof b === 'number' ? 'First seen in book ' + b : b === 'Extra book' ? 'First seen in an extra book' : b === '?' ? '' : 'First seen in ' + b;
  function dragonCard(d) {
    const at = knownThen(d, read()), kin = at('t'), powers = at('p'), follows = BOOK_FACTS.findIndex((f, i) => f.star === d.n && aboutOpen(i + 1)) + 1, id = Object.keys(TRIBES).find((k) => TRIBES[k].one === kin), died = at('s');
    const facts = [firstSeen(d.b), follows > 0 && 'Book ' + follows + ' follows this dragon', at('y') === 'Yes' && 'Royal', powers !== 'None' && powers !== '?' && 'Power: ' + powers.toLowerCase(), typeof died === 'number' && died <= read() && 'Died in book ' + died].filter(Boolean);
    return h('div.entry', null, h('h3', null, d.n), h('span.kind', null, id && canSee(id) ? h('a', { href: tribePage(id) }, kin) : kin === '?' ? 'Tribe not known yet' : kin),
      facts.length ? h('ul', null, facts.map((f) => h('li', null, f))) : h('span', null, "We haven't found out more yet."));
  }
  const entry = (x) => h('div.entry', null, h('h3', null, x.name), h('span.kind', null, x.extra ? 'From the extra books' : x.from ? h('a', { href: 'archive.html?book=' + x.from }, 'Book ' + x.from) : 'In every book'), h('span', null, words(x)));
  function bookCard(title, i) {
    const n = i + 1, f = BOOK_FACTS[i], shown = aboutOpen(n), art = shown && canSee(f.tribe);
    return h('a.bookcard.lift', { href: 'archive.html?book=' + n, 'data-tribe': art ? f.tribe : 'night' },
      h('span.face', null, art ? [h('img', { src: 'art/head-' + f.tribe + '.webp', alt: '' }), h('b.dot', { 'aria-hidden': 'true' }, String(n))] : h('span.num.display', { 'aria-hidden': 'true' }, String(n))),
      h('span.txt', null, h('h3', null, title), h('span', null, 'Book ' + n + ', ' + f.year), h('span', null, shown ? 'Follows ' + f.star : 'Covered until you finish book ' + opensAfter(n))));
  }
  const covered = (b) => b.from > read() ? 'Covered until you finish book ' + b.from + '.' : b.story && !S.extra ? 'Covered until you tick the extra books box below.' : '';
  const moreBook = (b) => h('div.entry', null, h('h3', null, b.title), h('span.kind', null, b.kind + ', ' + b.year), h('span', null, covered(b) || b.about || 'We are still writing about this one.'), b.comic && h('span', null, 'Graphic novel: ' + b.comic));

  const grid = (cards, kind = '.small') => h('div.cards' + kind, null, cards);
  const section = (name, ...kids) => h('section.stack', null, h('h2', { style: 'font-size: 40px; color: var(--deep)' }, name), kids);
  // A long list a bit at a time.
  const some = (list, card) => [grid(list.slice(0, S.show).map((x, i) => { const el = card(x); el.id = 'card' + i; el.tabIndex = -1; return el; })), list.length > S.show && h('div', null, h('button.btn', { onclick: () => { const next = S.show; S.show += STEP; Site.draw(); Site.focus('card' + next); } }, 'Show more'))];
  const NOTHING = 'Nothing here with that name. It might be from a later book, or we might not have it yet.', nothing = () => h('p.say', null, NOTHING);
  // Tells a screen reader what a search found. It has to stay on the page, so only its words change.
  function spoken() {
    if (S.book || (!S.typed.trim() && !tribe())) return '';
    const hits = S.look === 'dragons' ? dragons().filter(wanted).length : S.look === 'places' ? seen(PLACES).filter(match).length : S.look === 'things' ? seen(THINGS).filter(match).length : S.look === 'books' ? mainHits().length + moreHits().length : BOOKS.filter(found).length + MORE_BOOKS.filter((b) => found(b.title)).length + Object.entries(TRIBES).filter(([id, t]) => canSee(id) && found(t.name)).length + dragons().filter((d) => found(d.n)).length + seen([...PLACES, ...THINGS]).filter(match).length;
    return hits ? hits + ' found' : NOTHING;
  }
  const mainHits = () => BOOKS.map((b, i) => [b, i]).filter(([b, i]) => found(b) || (aboutOpen(i + 1) && found(BOOK_FACTS[i].star))), moreHits = () => MORE_BOOKS.filter((b) => found(b.title + ' ' + b.kind));
  const wanted = (d) => found(d.n) && (!tribe() || knownThen(d, read())('t').includes(TRIBES[tribe()].one.replace('Wing', '')));

  function shelf() {
    if (S.look === 'books') {
      const main = mainHits(), other = moreHits();
      return [!main.length && !other.length && nothing(), main.length > 0 && section('The main books', grid(main.map(([b, i]) => bookCard(b, i)), '.books'), !S.typed.trim() && h('p', null, h('strong', null, 'Coming next: '), NEXT_BOOK.title + ', ' + NEXT_BOOK.when + '.')), other.length > 0 && section('Extra books', grid(other.map(moreBook)))];
    }
    if (S.look === 'dragons') {
      const list = dragons().filter(wanted);
      return [list.length > 0 && h('p', null, h('strong', null, list.length === 1 ? '1 dragon' : list.length + ' dragons')), list.length ? some(list, dragonCard) : read() ? nothing() : h('p.say', null, 'Finish your first book, then come back and meet the dragons.')];
    }
    const list = seen(S.look === 'places' ? PLACES : THINGS).filter(match);
    return list.length ? grid(list.map(entry)) : nothing();
  }
  function everything() {
    const parts = [
      ['Books', BOOKS.map((b, i) => [b, i]).filter(([b]) => found(b)).map(([b, i]) => bookCard(b, i)), '.books'],
      ['Extra books', MORE_BOOKS.filter((b) => found(b.title)).map(moreBook)],
      ['Tribes', Object.entries(TRIBES).filter(([id, t]) => canSee(id) && found(t.name)).map(([id, t]) => h('div.entry', null, h('h3', null, h('a', { href: tribePage(id) }, t.name)), h('span', null, t.intro)))],
      ['Dragons', dragons().filter((d) => found(d.n)), 'dragons'],
      ['Places', seen(PLACES).filter(match).map(entry)], ['Things and words', seen(THINGS).filter(match).map(entry)],
    ].filter(([, list]) => list.length);
    return parts.length ? parts.map(([name, list, kind]) => section(name, kind === 'dragons' ? some(list, dragonCard) : grid(list, kind))) : nothing();
  }
  const front = () => grid([
    [link('books'), 'Books', 'Every book, when it came out and who it follows.', 'head-sky.webp', '#6d1522', '#ff9a62'],
    [link('dragons'), 'Dragons', 'Look up a dragon by name or by tribe.', 'head-sea.webp', '#063a63', '#7fd9dc'],
    ['tribes.html', 'Tribes', 'What each tribe looks like and can do.', 'head-rain.webp', '#5a125f', '#8fe0c0'],
    [link('places'), 'Places', 'Kingdoms, palaces, towns and hideouts.', 'head-sand.webp', '#5e3212', '#ffd98a'],
    [link('things'), 'Things and words', 'Magic objects, prophecies and dragon words.', 'head-night.webp', '#1c1342', '#b9a6ee'],
  ].map(([href, name, says, art, deep, sky]) => h('a.gamecard.lift', { href, style: `--deep: ${deep}; --sky: ${sky}` }, h('img', { src: 'art/' + art, alt: '' }), h('span', null, h('span.display', null, name), h('span', null, says)))), '');

  const howFar = () => h('div.plain', null, Site.bookPicker(),
    h('label.tick', null, h('input', { type: 'checkbox', checked: S.extra, onchange: (e) => { S.extra = e.target.checked; Keep.set(EXTRA_BOOKS, S.extra); Site.draw(); } }), 'I also read Darkstalker, Dragonslayer and the Winglets stories'),
    h('p.quiet', null, 'Things from later books stay out of the archive until you get there. Fans collected these facts, so a few may be wrong.'));
  const shelves = () => h('nav.shelf', { 'aria-label': 'Archive' }, [['', 'Everything'], ...SHELVES].map(([id, name]) => h('a', { href: id ? link(id) : 'archive.html', 'aria-current': !S.book && S.look === id ? 'page' : null }, name)), h('a', { href: 'tribes.html' }, 'Tribes'));
  const search = () => h('form.seek', { role: 'search', onsubmit: (e) => e.preventDefault() },
    h('label.field', null, S.look ? 'Search this shelf' : 'Search the archive', h('input', { type: 'search', autocomplete: 'off', spellcheck: 'false', maxlength: 40, value: S.typed, oninput: (e) => change({ typed: e.target.value }) })),
    S.look === 'dragons' && h('label.field.slim', null, 'Tribe', h('select', { value: tribe(), onchange: (e) => change({ tribe: e.target.value }) }, h('option', { value: '' }, 'All tribes'), Object.entries(TRIBES).filter(([id]) => canSee(id)).map(([id, t]) => h('option', { value: id }, t.name)))));

  // One book's own page.
  function bookPage() {
    const n = S.book, title = BOOKS[n - 1], f = BOOK_FACTS[n - 1], done = n <= read(), met = done ? dragons().filter((d) => d.b === n) : [], here = (list) => seen(list).filter((x) => x.from === n && !x.extra);
    return [
      h('h1', { style: 'color: var(--deep)' }, title),
      aboutOpen(n) ? h('p.lead', null, f.about) : h('p.lead', null, 'This book is covered, so nothing gets spoiled. It opens when you have finished book ' + opensAfter(n) + '.'),
      h('dl.facts', null, [['Place in the series', 'Book ' + n], ['Came out in', f.year], aboutOpen(n) && ['Follows', f.star], f.comic && ['Graphic novel', f.comic]].filter(Boolean).map(([k, v]) => h('div', null, h('dt', null, k), h('dd', null, String(v))))),
      !done && aboutOpen(n) && h('p.say', null, 'Finish this book to see the dragons, places and things in it.'),
      here(PLACES).length > 0 && section('New places', grid(here(PLACES).map(entry))),
      here(THINGS).length > 0 && section('New things and words', grid(here(THINGS).map(entry))),
      met.length > 0 && section('New dragons', h('ul.chips', null, met.map((d) => h('li', null, h('a', { href: link('dragons', '&q=' + encodeURIComponent(d.n)) }, d.n))))),
      h('div.row', null, n > 1 && h('a.btn', { href: 'archive.html?book=' + (n - 1) }, 'Book ' + (n - 1)), n < BOOKS.length && h('a.btn', { href: 'archive.html?book=' + (n + 1) }, 'Book ' + (n + 1)), h('a.btn.white', { href: link('books') }, 'All the books'))];
  }

  Site.start(() => {
    const name = S.book ? BOOKS[S.book - 1] : SHELVES.find(([id]) => id === S.look)?.[1];
    document.title = (name ? name + ' | ' : '') + 'The archive | Talons United';
    return [h('div.sky', { style: 'color: #fff' }, Site.header()),
      h('main.band', { id: 'main', style: 'background: var(--tint)' }, h('div.wrap.stack', { style: 'gap: 32px' },
        h('p.offscreen', { 'aria-live': 'polite' }, spoken()),
        h('div.stack', { style: 'gap: 32px' }, S.book ? [shelves(), bookPage()] : [h('h1', { style: 'color: var(--deep)' }, name || 'The archive'), !name && h('p.lead', null, 'Look up the books, and the dragons, places and magic in them.'), shelves(), search(), S.look ? shelf() : S.typed.trim() ? everything() : front()]),
        howFar())),
      Site.footer()];
  });
}
