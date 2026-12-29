// Dragonle: guess the secret dragon. The facts are in dragons.js.
{
  const HEADS = ['Tribe', 'Continent', 'Gender', 'Status', 'Book', 'Debut', 'Role', 'Royal', 'Powers'], LONG = { t: 'tribe', y: 'royal', p: 'powers', s: 'status' }, EXTRA = 'talons-united-extra-books';
  // Only what a fan knows after finishing this book.
  function known(d, read) {
    const at = (k) => { const later = d.l && d.l[LONG[k]]; return later && read < later[0] ? later[1] : d[k]; }, s = at('s');
    return [at('t'), d.c, d.g, typeof s === 'number' ? (s <= read ? 'dead' : 'alive') : s, d.b, d.a, d.r, at('y'), at('p')];
  }
  // Dragons from the newer tribes have k of 15 or more, so they stay out until the third arc is finished.
  const pool = () => S.read < 1 ? [] : DRAGONS.filter((d) => d.k <= S.read && (S.extra || !d.x));
  // The secret dragon always has every fact filled in.
  function secret(not) {
    const all = pool().filter((d) => !known(d, S.read).includes('?')), others = all.filter((d) => d.n !== not), from = others.length ? others : all;
    return from.length ? from[Math.floor(Math.random() * from.length)] : null;
  }
  const S = { extra: Keep.get(EXTRA, (v) => typeof v === 'boolean', false) };
  const fresh = (not) => { Object.assign(S, { read: Progress.get() ?? 0, guesses: [], typed: '', told: false, oops: '' }); S.secret = secret(not); };
  fresh();
  const change = (more) => { Object.assign(S, more); Site.draw(); };
  const hits = () => {
    const typed = S.typed.trim().toLowerCase(), left = pool().filter((d) => !S.guesses.includes(d)); if (!typed) return [];
    return [...left.filter((d) => d.n.toLowerCase().startsWith(typed)), ...left.filter((d) => d.n.toLowerCase().indexOf(typed) > 0)].slice(0, 6);
  };
  const guess = (d) => { change({ guesses: [...S.guesses, d], typed: '', oops: '' }); Site.focus(d === S.secret ? 'again' : 'guess'); };
  function send(e) {
    e.preventDefault();
    const typed = S.typed.trim().toLowerCase(), same = pool().find((d) => d.n.toLowerCase() === typed), close = hits();
    if (!typed) change({ oops: 'Type a name first.' });
    else if (S.guesses.includes(same)) change({ oops: 'You already guessed ' + same.n + '.' });
    else if (same || close.length === 1) guess(same || close[0]);
    else change({ oops: close.length ? 'Pick one of the names below the box.' : "That name isn't in the game. Try another one." });
  }
  function fact(value, i, goal) {
    const yes = value === goal[i], unknown = value === '?', later = i === 4 && !yes && typeof value === 'number' && typeof goal[4] === 'number' ? goal[4] > value : null;
    const says = unknown ? HEADS[i] + ': not known yet' : `${HEADS[i]}: ${value}, ` + (yes ? 'match' : later === null ? 'no match' : 'no match, the answer is ' + (later ? 'a later' : 'an earlier') + ' book');
    return h('div.fact' + (yes ? '.yes' : unknown ? '.unknown' : ''), { role: 'img', 'aria-label': says }, h('span.mark', null, !unknown && icon(yes ? TICK : CROSS, 14)), h('span.which', null, HEADS[i]), String(value), later !== null && icon(later ? UP : DOWN, 20));
  }
  function table() {
    const goal = known(S.secret, S.read);
    return h('div.stack', { style: 'gap: 14px' }, h('div.nine.names', { 'aria-hidden': 'true' }, HEADS.map((x) => h('span', null, x))),
      S.guesses.map((d, i) => h('div.stack', { style: 'gap: 8px' }, h('h3.tryname', null, `${i + 1}. ${d.n}`), h('div.nine', null, known(d, S.read).map((v, k) => fact(v, k, goal))))));
  }
  Site.start(() => {
    const read = Progress.get(), won = S.guesses.includes(S.secret), over = won || S.told, n = S.guesses.length;
    return [h('div.sky', null, Site.header()),
      h('main.game', { id: 'main' }, h('div.wrap.stack', null, h('h1', null, 'Dragonle'),
        h('p.lead', null, "Guess the secret dragon. Type a name and see what matches. Green means yes. An arrow points to an earlier or later book. A question mark means we haven't found out yet."),
        Site.bookPicker(() => fresh()),
        h('label.tick', null, h('input', { type: 'checkbox', checked: S.extra, onchange: (e) => { S.extra = e.target.checked; Keep.set(EXTRA, S.extra); fresh(); Site.draw(); } }), 'I also read Darkstalker, Dragonslayer and the Winglets stories'),
        !S.secret ? h('p.say', null, read === null ? 'Pick your book first, so nothing gets spoiled.' : 'Finish your first book, then come back and play!') : h('div.stack', null,
          !over && h('form.guess', { onsubmit: send }, h('label.field', null, "Type a dragon's name", h('input', { id: 'guess', type: 'text', autocomplete: 'off', autocapitalize: 'words', spellcheck: 'false', maxlength: 24, value: S.typed, oninput: (e) => change({ typed: e.target.value, oops: '' }) })),
            h('button.btn.gold', { type: 'submit' }, 'Guess'), h('button.btn.white', { onclick: () => { change({ told: true, oops: '' }); Site.focus('again'); } }, 'Tell me the answer')),
          !over && h('div.row', { style: 'gap: 10px' }, hits().map((d) => h('button.name', { onclick: () => guess(d) }, d.n))),
          h('p.say', { 'aria-live': 'polite' }, won ? `You got it! It was ${S.secret.n}. ` + (n === 1 ? 'Just one guess!' : n + ' guesses.') : S.told ? `The secret dragon was ${S.secret.n}.` : S.oops || (n ? '' : 'What is your first guess?')),
          over && h('div', null, h('button.btn.gold', { id: 'again', onclick: () => { fresh(S.secret.n); Site.draw(); Site.focus('guess'); } }, 'New dragon')),
          n > 0 && table()))),
      Site.footer()];
  });
}
