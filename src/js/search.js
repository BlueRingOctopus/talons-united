// The knowledge base's search engine. It runs in the visitor's own browser, and nothing they type is sent anywhere.
// searchIn(items, typed) puts the best answers first. Each item has a name, and can have also (such as a tribe) and text.
// It only knows the items it is given, so leave out anything that would spoil a later book.
const searchIn = (() => {
  const SKIP = new Set('a an the of in on at to for from by and or with is are was were be do does did has have had can could who whos what whats where when which why how i me my you it its they them their his her she he him this that these those tell show find about all any some please'.split(' '));
  // "Queen Wasp" is listed as Wasp, so a title only counts when it is typed on its own. With a tribe, it means the royal ones.
  const TITLES = new Set(['queen', 'king', 'lady', 'lord']);
  const SAME = { die: 'died', dies: 'died', dead: 'died', death: 'died', kill: 'died', killed: 'died', people: 'human', person: 'human', princess: 'royal', prince: 'royal', magical: 'magic' };
  const GENERIC = new Set(['dragon', 'wing', 'book', 'place', 'thing', 'tribe']);
  const flat = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['’]s\b/g, '').replace(/['’]/g, '');
  // Some words only mean something together, so they are glued into one: "book 5", "died in book 5" and "sea wing".
  const split = (s) => flat(s).replace(/\b(?:died|dies|die|dead|killed)(?: in)? book (\d+)\b/g, 'died diedin$1').replace(/\bbook (\d+)\b/g, 'book$1').replace(/\b(sky|sea|rain|sand|mud|ice|night|silk|hive|leaf|beetle)[ -]wing/g, '$1wing').split(/[^a-z0-9]+/).filter(Boolean);
  const say = (w) => w.replace(/^diedin/, 'died in book ').replace(/^book(\d)/, 'book $1');
  const one = (w) => w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w;

  // How many slips turn one word into the other. Two letters swapped count as one slip.
  function slips(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }
  // How well one typed word fits one item. A name counts for more than the words about it.
  function fit(word, x) {
    const best = (list, same, starts, inside) => Math.max(0, ...list.map((w) => w === word ? same : /\d/.test(word) ? 0 : w.startsWith(word) ? starts : inside && word.length > 2 && w.includes(word) ? inside : 0));
    return Math.max(best(x.name, 50, 30, 12), best(x.also, 14, 10, 8), word.length > 2 || /\d/.test(word) ? best(x.text, 6, 3, 0) : 0);
  }

  return (items, typed) => {
    const list = items.map((item) => ({ item, name: split(item.name).map(one), also: split(item.also).map(one), text: split(item.text).map((w) => SAME[w] || one(w)) }));
    const all = split(typed), most = all.filter((w) => !SKIP.has(w)), names = most.filter((w) => !TITLES.has(w)), kept = !names.length ? most : names.length < most.length && names.every((w) => /wings?$/.test(w)) ? ['royal', ...names] : names, whole = all.join(' ');
    const known = [...new Set(list.flatMap((x) => [...x.name, ...x.also]))], missing = [], fixed = {};
    const words = (kept.length ? kept : all).map((raw) => {
      for (const w of [one(raw), SAME[raw]]) if (w && list.some((x) => fit(w, x))) return w;
      const room = /\d/.test(raw) || raw.length < 4 ? 0 : raw.length < 7 ? 1 : 2;
      const near = known.filter((w) => w.length > 2 && Math.abs(w.length - raw.length) <= room).map((w) => [slips(one(raw), w), w]).filter(([n, w]) => n <= (w[0] === raw[0] ? room : Math.min(room, 1))).sort((a, b) => a[0] - b[0])[0];
      if (near) { fixed[raw] = near[1]; return near[1]; }
      missing.push(raw); return null;
    }).filter(Boolean);
    const scored = list.map((x) => ({ x, fits: words.map((w) => fit(w, x)) }));
    // Words that fit fewer things say more about what the fan wants.
    const weight = words.map((_, i) => Math.log(2 + list.length / (1 + scored.filter((s) => s.fits[i]).length)));
    const full = scored.filter((s) => words.length && s.fits.every(Boolean)), loose = !full.length || missing.length > 0;
    let hits = (full.length ? full : scored.filter((s) => s.fits.some(Boolean))).map((s) => {
      const name = split(s.x.item.name).join(' ');
      return { item: s.x.item, score: s.fits.reduce((sum, f, i) => sum + f * weight[i], 0) + (name === whole || name === 'the ' + whole || s.x.name.join(' ') === words.join(' ') ? 400 : 0) };
    }).sort((a, b) => b.score - a.score);
    // One ordinary word, such as dragon, is not enough to call something close.
    if ((!full.length || missing.length) && words.every((w) => GENERIC.has(w))) hits = [];
    // With only some of the words found, keep just the strong answers.
    if (!full.length && hits.length) hits = hits.filter((x) => x.score >= hits[0].score / 2);
    return { hits: hits.map((x) => x.item), fixed: Object.keys(fixed).length ? flat(typed).split(/[^a-z0-9]+/).filter(Boolean).map((w) => fixed[w] || w).join(' ') : '', missing: missing.map(say), loose: loose && hits.length > 0 };
  };
})();
if (typeof module !== 'undefined') module.exports = searchIn;
