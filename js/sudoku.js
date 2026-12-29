// Makes sudoku puzzles. A board is 81 squares holding 0 to 8, or -1 when empty.
const Sudoku = {
  LEVELS: { easy: 45, medium: 36, hard: 29 },   // squares filled in at the start (a hard one may keep a few more)
  box: (i) => Math.floor(i / 27) * 3 + Math.floor((i % 9) / 3),
  // Counts answers, stopping at two, so every puzzle made has exactly one.
  answers(cells) {
    const g = cells.slice(), row = Array(9).fill(0), col = Array(9).fill(0), box = Array(9).fill(0); let n = 0;
    const flip = (i, v) => { row[Math.floor(i / 9)] ^= 1 << v; col[i % 9] ^= 1 << v; box[this.box(i)] ^= 1 << v; };
    g.forEach((v, i) => { if (v >= 0) flip(i, v); });
    const go = () => {
      let at = -1, best = 10, free = 0;
      for (let i = 0; i < 81; i++) if (g[i] < 0) {
        const f = 511 & ~(row[Math.floor(i / 9)] | col[i % 9] | box[this.box(i)]); let c = 0; for (let x = f; x; x &= x - 1) c++;
        if (c < best) { best = c; at = i; free = f; if (c < 2) break; }
      }
      if (at < 0) { n++; return; }
      for (let v = 0; v < 9 && n < 2; v++) if (free & (1 << v)) { g[at] = v; flip(at, v); go(); flip(at, v); g[at] = -1; }
    };
    go(); return n;
  },
  make(level) {
    const lines = () => shuffled([0, 1, 2]).flatMap((b) => shuffled([0, 1, 2]).map((k) => b * 3 + k)), R = lines(), C = lines(), V = shuffled([0, 1, 2, 3, 4, 5, 6, 7, 8]);
    const sol = Array.from({ length: 81 }, (_, i) => { const y = R[Math.floor(i / 9)], x = C[i % 9]; return V[(y * 3 + Math.floor(y / 3) + x) % 9]; });
    const given = sol.slice(); let left = 81;
    for (const i of shuffled([...Array(81).keys()])) { if (left <= this.LEVELS[level]) break; given[i] = -1; if (this.answers(given) === 1) left--; else given[i] = sol[i]; }
    return { level, sol, given, cells: given.slice() };
  },
  ok: (d) => !!d && Object.hasOwn(Sudoku.LEVELS, d.level) && ['sol', 'given', 'cells'].every((k) => Array.isArray(d[k]) && d[k].length === 81 && d[k].every((v) => Number.isInteger(v) && v >= -1 && v < 9)) && d.sol.every((v) => v >= 0),
  // Squares that repeat a picture in their row, column or box.
  clashes(cells) {
    const bad = new Set();
    for (let i = 0; i < 81; i++) if (cells[i] >= 0) for (let j = i + 1; j < 81; j++) if (cells[i] === cells[j] && (Math.floor(i / 9) === Math.floor(j / 9) || i % 9 === j % 9 || this.box(i) === this.box(j))) { bad.add(i); bad.add(j); }
    return bad;
  },
};
