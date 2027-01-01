{
  const ARCS = [['The Dragonet Prophecy', 1, 5], ['The Jade Mountain Prophecy', 6, 10], ['The Lost Continent Prophecy', 11, 15], ['The Forgotten Isles Prophecy', 16, 16]], TALL = [196, 178, 204, 186, 212];
  const set = (n) => { Progress.set(n); Site.draw(); };
  Site.start(() => {
    const read = Progress.get();
    return [h('div.sky', null, Site.header()),
      h('main.band', { id: 'main', style: 'background: var(--tint)' }, h('div.wrap.stack', null,
        h('h1', { style: 'color: var(--deep)' }, 'How far have you read?'),
        h('p.lead', null, "Tap the last book you finished. We'll hide anything that gives away what comes next."),
        h('div.shelves', null, ARCS.map(([name, from, to]) => h('div.arc', null, h('div', null, Array.from({ length: to - from + 1 }, (_, i) => {
          const n = from + i, done = n <= (read ?? 0);
          return h('button.book.lift' + (n === read ? '.last' : done ? '.read' : ''), { style: `height: ${TALL[n % 5]}px`, 'aria-pressed': String(done), 'aria-label': 'Book ' + n + ', ' + BOOKS[n - 1], onclick: () => set(n) }, String(n), icon(done ? TICK : LOCK, 20, 3));
        })), h('strong', null, name)))),
        h('p.say', { 'aria-live': 'polite' }, read === null ? "You haven't picked a book yet, so later things are hidden." : read === 0 ? "You're on your first book. We won't give anything away." : 'You finished book ' + read + ', ' + BOOKS[read - 1] + '. ' + (read < 16 ? 'Spoilers from book ' + (read + 1) + ' on are hidden.' : 'You are all caught up, so nothing is hidden.')),
        h('div.row', null, h('button.btn.white', { onclick: () => set(0) }, "I'm still on my first one"), h('a.btn', { href: 'tribes.html' }, 'Meet the tribes'), h('a.btn', { href: 'games.html' }, 'Play a game')),
        h('p.quiet', null, 'Finished another book? You can change this any time. It is remembered in this browser only.'),
        h('h2', { style: 'color: var(--deep); font-size: 40px; margin-top: 16px' }, 'All the books'),
        h('ol.titles', null, BOOKS.map((b, i) => h('li', null, h('b', null, String(i + 1)), h('a', { href: 'knowledge-base.html?book=' + (i + 1) }, b)))))),
      Site.footer()];
  });
}
