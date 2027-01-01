// Tribe sudoku. LeafWings take the last place after book 11, and BeetleWings the one before it after book 15.
// Before that, the three moons and a scroll stand in for them, so nothing is given away.
{
  const KEY = 'talons-united-sudoku', tile = (name, art) => [name, 'art/' + art];
  const SEVEN = ['Mud', 'Sand', 'Sky', 'Sea', 'Rain', 'Ice', 'Night'].map((n) => tile(n + 'Wing', 'tile-' + n.toLowerCase() + '.webp'));
  const THIRD = [tile('BeetleWing', 'tile-beetle.webp'), tile('LeafWing', 'tile-leaf.webp')], STAND_IN = [tile('Scroll', 'tile-scroll.svg'), tile('Three moons', 'tile-moons.svg')];
  const S = { su: Keep.get(KEY, Sudoku.ok, null) || Sudoku.make('easy'), sel: null, say: '', wrong: [] };
  const change = (more) => { Object.assign(S, more); Site.draw(); };
  const put = (su, more) => { Keep.set(KEY, su); change({ su, wrong: [], say: '', ...more }); };
  const set = (i, v, more) => put({ ...S.su, cells: S.su.cells.map((x, k) => k === i ? v : x) }, more);
  const move = (e) => { // arrow keys walk around the board
    const step = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[e.key], i = Number(e.target.closest('.cell')?.id.slice(1)); if (!step || Number.isNaN(i)) return;
    e.preventDefault(); const y = (Math.floor(i / 9) + step[0] + 9) % 9, x = (i % 9 + step[1] + 9) % 9; Site.focus('c' + (y * 9 + x));
  };
  Site.start(() => {
    const { su, sel } = S, read = Progress.get() ?? 0, T = [...SEVEN, (read >= 15 ? THIRD : STAND_IN)[0], (read >= 11 ? THIRD : STAND_IN)[1]];
    const bad = Sudoku.clashes(su.cells), empty = su.cells.filter((v) => v < 0).length, won = !empty && !bad.size, same = sel === null ? -1 : su.cells[sel], free = sel !== null && su.given[sel] < 0;
    const cell = (i) => {
      const v = su.cells[i], off = bad.has(i) || S.wrong.includes(i);
      return h('button.cell' + (v >= 0 ? '.full' : '') + (off ? '.off' : '') + (same >= 0 && v === same && i !== sel ? '.twin' : ''), { id: 'c' + i, 'aria-pressed': String(i === sel), onclick: () => change({ sel: i, say: '' }),
        'aria-label': `Row ${Math.floor(i / 9) + 1}, column ${i % 9 + 1}, ${v >= 0 ? T[v][0] : 'empty'}${su.given[i] >= 0 ? ', part of the puzzle' : ''}${off ? ', does not fit' : ''}` }, v >= 0 && h('img', { src: T[v][1], alt: '' }));
    };
    const pick = (v) => { if (won) return; if (!free) return change({ say: sel === null ? 'Tap an empty square first.' : 'That square came with the puzzle. Tap an empty one.' }); set(sel, v); };
    const rub = () => free && su.cells[sel] >= 0 && !won ? set(sel, -1) : change({ say: 'Tap a square you filled in first.' });
    const hint = () => { if (won) return; const off = [...su.cells.keys()].filter((i) => su.cells[i] !== su.sol[i]), i = off.includes(sel) ? sel : off[Math.floor(Math.random() * off.length)]; set(i, su.sol[i], { sel: i, say: 'That one is the ' + T[su.sol[i]][0] + '.' }); };
    const check = () => { const w = [...su.cells.keys()].filter((i) => su.cells[i] >= 0 && su.cells[i] !== su.sol[i]); change({ wrong: w, say: !w.length ? 'Everything so far is right!' : w.length === 1 ? 'One square is wrong. It has a red edge.' : w.length + ' squares are wrong. They have red edges.' }); };
    const note = won ? 'You did it! Every tribe is in its place.' : S.say || (bad.size ? 'Two of the same are in one line or box. Look for the red squares.' : sel === null ? 'Tap an empty square, then tap a picture to put there.' : empty === 1 ? 'One square to go!' : empty + ' squares to go.');
    return [h('div.sky', null, Site.header()),
      h('main.game', { id: 'main' }, h('div.wrap.stack', null, h('h1', null, 'Tribe sudoku'),
        h('p.lead', null, (read >= 15 ? "Fill the board with the nine tribes from Clearsight and Darkstalker's time." : read >= 11 ? 'Fill the board with eight dragon tribes and a scroll.' : 'Fill the board with the dragon tribes, a scroll and the three moons.') + ' Every row, every column and every box of nine needs each one exactly once.'),
        h('div.row', { style: 'align-items: flex-end; gap: 18px 28px' }, Site.bookPicker(), h('div.row', { role: 'group', 'aria-label': 'Start a new puzzle' }, Object.keys(Sudoku.LEVELS).map((l) => h('button.btn.toggle', { 'aria-pressed': String(su.level === l), onclick: () => put(Sudoku.make(l), { sel: null, say: 'Here is a new puzzle!' }) }, `New ${l} one`)))),
        h('div.sud', null, h('div.board', { onkeydown: move }, Array.from({ length: 9 }, (_, b) => h('div.box9', null, Array.from({ length: 9 }, (_, k) => cell(Math.floor(b / 3) * 27 + (b % 3) * 3 + Math.floor(k / 3) * 9 + k % 3))))),
          h('div.stack', { style: 'gap: 18px; min-width: 0' }, h('p.say', { 'aria-live': 'polite', style: 'min-height: 62px' }, note),
            h('div.picks', { role: 'group', 'aria-label': 'Pick a picture' }, T.map((t, v) => h('button.pick.lift' + (su.cells.filter((x) => x === v).length >= 9 ? '.used' : ''), { onclick: () => pick(v) }, h('img', { src: t[1], alt: '' }), h('span', null, t[0])))),
            h('div.row', null, h('button.btn.white', { onclick: rub }, 'Rub out'), h('button.btn.mint', { onclick: hint }, 'Give me a hint'), h('button.btn.gold', { onclick: check }, 'Check it')))))),
      Site.footer()];
  });
}
