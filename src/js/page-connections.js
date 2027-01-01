// Find the connections. A puzzle is four groups of four words, typed in by whoever makes it.
// Words are numbered 0 to 15, so word i belongs to group Math.floor(i / 4). Puzzles stay in this browser.
{
  const NOW = 'talons-united-connections', SHELF = 'talons-united-connections-saved', COLORS = ['#ffd65a', '#8fe0c0', '#ffb8d8', '#a9d8f5'];
  const blank = () => [0, 1, 2, 3].map(() => ({ name: '', words: ['', '', '', ''] }));
  // Only for trying the game out.
  const PRETEND = [{ name: 'Fruit', words: ['Apple', 'Pear', 'Grape', 'Plum'] }, { name: 'Colors', words: ['Red', 'Blue', 'Green', 'Pink'] }, { name: 'Weather', words: ['Rain', 'Snow', 'Wind', 'Fog'] }, { name: 'Things that fly', words: ['Kite', 'Plane', 'Bee', 'Bat'] }];
  const FAIL = "Saving didn't work in this browser, so your puzzle is still in the boxes.";
  const okGroups = (m) => Array.isArray(m) && m.length === 4 && m.every((g) => g && typeof g.name === 'string' && Array.isArray(g.words) && g.words.length === 4 && g.words.every((w) => typeof w === 'string'));
  const okPuzzle = (d) => d && okGroups(d.groups) && typeof d.title === 'string' && Number.isInteger(d.book) && d.book >= 0 && d.book <= 16;
  const readShelf = () => Keep.get(SHELF, Array.isArray, []).filter((d) => okPuzzle(d) && typeof d.id === 'string');
  const order = () => shuffled([...Array(16).keys()]), round = () => ({ picked: [], found: [], misses: 0, tried: [], note: '', order: order() });

  const start = Keep.get(NOW, okPuzzle, { id: null, title: '', book: 0, groups: blank() });
  const S = { mine: start, playing: false, pretend: false, shelf: readShelf(), shelfSay: '', dropping: null, ...round() };
  if (!S.shelf.some((x) => x.id === S.mine.id)) S.mine.id = null;

  const change = (more) => { Object.assign(S, more); Site.draw(); };
  const edit = (more) => { S.mine = { ...S.mine, ...more }; Keep.set(NOW, S.mine); change({ shelfSay: '', dropping: null }); };
  const isEmpty = (p) => !p.title.trim() && p.groups.every((g) => !g.name.trim() && g.words.every((w) => !w.trim()));
  // Puts the typed puzzle on the saved list. Returns its name, '' when there is nothing to save, or null when saving failed.
  function save() {
    const p = S.mine; if (isEmpty(p)) return '';
    const shelf = readShelf(), old = shelf.some((x) => x.id === p.id); let n = 1; while (shelf.some((x) => x.id !== p.id && x.title === 'Puzzle ' + n)) n++;
    const one = { ...p, id: old ? p.id : 'p' + Date.now() + Math.floor(Math.random() * 1e6), title: p.title.trim() || 'Puzzle ' + n };
    const next = old ? shelf.map((x) => x.id === one.id ? one : x) : [one, ...shelf];
    if (!Keep.set(SHELF, next)) return null;
    S.shelf = next; S.mine = one; Keep.set(NOW, one); return one.title;
  }
  // Saves what is typed first, so opening another puzzle never loses it.
  function open(id, playing) {
    const was = save(); if (was === null) return change({ shelfSay: FAIL });
    S.mine = readShelf().find((x) => x.id === id) || { id: null, title: '', book: 0, groups: blank() }; Keep.set(NOW, S.mine);
    change({ playing, pretend: false, dropping: null, shelfSay: !id && was ? `"${was}" is saved. The boxes are empty for a new puzzle.` : '', ...round() });
    Site.focus('game');
  }
  function drop(z) {
    if (S.dropping !== z.id) return change({ dropping: z.id, shelfSay: '' });
    const next = readShelf().filter((x) => x.id !== z.id);
    if (!Keep.set(SHELF, next)) return change({ shelfSay: "That didn't work. Try again." });
    if (S.mine.id === z.id) { S.mine = { id: null, title: '', book: 0, groups: blank() }; Keep.set(NOW, S.mine); if (!S.pretend) S.playing = false; }
    change({ shelf: next, dropping: null, shelfSay: `"${z.title}" is deleted.` });
  }
  // What a puzzle still needs before it can be played, or '' when it is ready.
  function need(groups) {
    const words = groups.flatMap((g) => g.words.map((w) => w.trim())), empty = words.filter((w) => !w).length, names = groups.filter((g) => !g.name.trim()).length;
    const twice = words.find((w, i) => w && words.findIndex((x) => x.toLowerCase() === w.toLowerCase()) < i);
    if (twice) return `You used "${twice}" twice. Change one of them.`;
    if (empty === 16 && names === 4) return 'Your puzzle is empty. Type in your words to start.';
    if (empty) return empty === 1 ? 'One more word to go.' : empty + ' more words to go.';
    return names ? 'Now say what goes together in every group.' : '';
  }
  function check() {
    if (S.picked.length < 4) return change({ note: 'Pick four words first.' });
    const id = S.picked.slice().sort((a, b) => a - b).join();
    if (S.tried.includes(id)) return change({ note: 'You already tried those four.' });
    const count = [0, 0, 0, 0]; S.picked.forEach((i) => count[Math.floor(i / 4)]++);
    const top = Math.max(...count);
    if (top === 4) return change({ found: [...S.found, count.indexOf(4)], picked: [], note: 'Yes! You found a group.' });
    change({ misses: S.misses + 1, tried: [...S.tried, id], note: top === 3 ? 'So close! Three of those go together.' : 'Not those four. Try again.' });
  }
  const play = (pretend) => { change({ playing: true, pretend, ...round() }); Site.focus('game'); };
  const make = () => { change({ playing: false, pretend: false }); Site.focus('game'); };

  const maker = () => h('div.stack', null,
    h('p.lead', null, 'Make four groups. Each group has four words that go together. Whoever plays sees all 16 words mixed up and tries to find your groups.'),
    h('div.groups', null, S.mine.groups.map((g, i) => {
      const set = (more) => edit({ groups: S.mine.groups.map((x, k) => k === i ? { ...x, ...more } : x) });
      return h('fieldset.group', { style: 'background: ' + COLORS[i] }, h('legend', null, 'Group ' + (i + 1)),
        h('label', null, 'What goes together?', h('input', { type: 'text', maxlength: 50, autocomplete: 'off', value: g.name, oninput: (e) => set({ name: e.target.value }) })),
        h('div.words4', null, g.words.map((w, j) => h('label', null, 'Word ' + (j + 1), h('input', { type: 'text', maxlength: 20, autocomplete: 'off', value: w, oninput: (e) => set({ words: S.mine.groups[i].words.map((y, k) => k === j ? e.target.value : y) }) })))));
    })),
    h('label.field', null, "What's your puzzle called?", h('input', { type: 'text', maxlength: 30, autocomplete: 'off', value: S.mine.title, oninput: (e) => edit({ title: e.target.value }) })),
    h('label.field', null, 'Which book should fans finish before they play?', h('select', { value: String(S.mine.book), onchange: (e) => edit({ book: Number(e.target.value) }) }, h('option', { value: '0' }, 'None, anyone can play'), BOOKS.map((_, i) => h('option', { value: String(i + 1) }, 'Book ' + (i + 1))))),
    h('p.say', { 'aria-live': 'polite' }, need(S.mine.groups) || 'Your puzzle is ready!'),
    h('div.row', null, h('button.btn.gold', { onclick: () => play(false) }, 'Play my puzzle'),
      h('button.btn.mint', { onclick: () => { const t = save(); change({ shelfSay: t === null ? FAIL : t ? `"${t}" is saved.` : 'Type in some words first.' }); } }, 'Save my puzzle'),
      h('button.btn.white', { onclick: () => open(null, false) }, 'Start a new one')));

  function board() {
    const puzzle = S.pretend ? PRETEND : S.mine.groups, missing = S.pretend ? '' : need(puzzle);
    if (missing) return h('div.tray.stack', null, h('p.say', null, missing), h('div.row', null, h('button.btn.gold', { onclick: make }, 'Put in my words'), h('button.btn.mint', { onclick: () => play(true) }, 'Try a pretend one')));
    const won = S.found.length === 4, lost = S.misses >= 4, left = 4 - S.misses, shown = lost ? [...S.found, ...[0, 1, 2, 3].filter((g) => !S.found.includes(g))] : S.found;
    const status = won ? (S.misses ? 'You found all four groups!' : 'You found all four groups with no mistakes!') : lost ? 'No tries left. Here are the answers.' : S.note || (S.picked.length ? S.picked.length + ' of 4 picked.' : 'Tap four words.');
    return h('div.table.stack', null,
      h('p', null, (S.pretend ? 'This is a pretend puzzle, just for trying out. ' : S.mine.book ? 'For fans who finished book ' + S.mine.book + '. ' : '') + 'Find four words that go together, then check them.'),
      h('div.stack', { style: 'gap: 12px' }, shown.map((g) => h('div.found', { style: 'background: ' + COLORS[g] }, h('div.display', null, puzzle[g].name), puzzle[g].words.join(', ')))),
      h('div.tiles', null, S.order.filter((i) => !shown.includes(Math.floor(i / 4))).map((i) => {
        const word = puzzle[Math.floor(i / 4)].words[i % 4].trim(), on = S.picked.includes(i), long = Math.max(...word.split(' ').map((x) => x.length));
        return h('button.tile.lift' + (long > 9 || word.length > 14 ? '.long' : long > 6 ? '.mid' : ''), { 'aria-pressed': String(on), onclick: () => { if (on) change({ picked: S.picked.filter((x) => x !== i), note: '' }); else if (S.picked.length < 4) change({ picked: [...S.picked, i], note: '' }); } }, word);
      })),
      h('p.say', { 'aria-live': 'polite' }, status),
      won || lost ? h('div.row', null, h('button.btn.gold', { onclick: () => play(S.pretend) }, 'Play again'), h('button.btn.mint', { onclick: make }, 'Make a puzzle'))
        : h('div.row', null, h('button.btn.gold', { onclick: check }, 'Check my four'), h('button.btn.mint', { onclick: () => change({ order: shuffled(S.order) }) }, 'Mix them up'), h('button.btn.white', { onclick: () => change({ picked: [], note: '' }) }, 'Clear'), h('strong', null, left === 1 ? '1 try left' : left + ' tries left')));
  }

  Site.start(() => [h('div.sky', null, Site.header()),
    h('main.game', { id: 'main' }, h('div.wrap.stack', null,
      h('div.row', { style: 'justify-content: space-between' }, h('h1', { id: 'game', tabindex: -1 }, 'Find the connections'),
        h('div.row', { role: 'group', 'aria-label': 'Make or play' }, h('button.btn.toggle', { 'aria-pressed': String(!S.playing), onclick: make }, 'Make it'), h('button.btn.toggle', { 'aria-pressed': String(S.playing), onclick: () => play(false) }, 'Play it'))),
      S.playing ? board() : maker(),
      h('section.tray.stack', { 'aria-label': 'Saved puzzles' }, h('h2', { style: 'font-size: 34px' }, 'Saved puzzles'),
        h('p', { 'aria-live': 'polite' }, S.shelfSay || (S.shelf.length ? 'These are saved in this browser, on this computer or phone. Nobody else can see them.' : 'No puzzles here yet. Make one, then press Save my puzzle.')),
        S.shelf.length > 0 && h('div.saved', null, S.shelf.map((z) => h('div', null, h('strong', null, z.title), h('span', null, (need(z.groups) ? 'Not finished yet' : 'Ready to play') + (z.book ? ', for book ' + z.book + ' and up' : '')),
          h('div.row', { style: 'gap: 10px' }, h('button.btn.small', { 'aria-label': 'Play ' + z.title, onclick: () => open(z.id, true) }, 'Play'), h('button.btn.small.mint', { 'aria-label': 'Change ' + z.title, onclick: () => open(z.id, false) }, 'Change'),
            h('button.btn.small.white', { 'aria-label': (S.dropping === z.id ? 'Yes, delete ' : 'Delete ') + z.title, onclick: () => drop(z) }, S.dropping === z.id ? 'Yes, delete it' : 'Delete')))))))),
    Site.footer()]);
}
