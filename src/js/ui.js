// Small helpers that every page uses. No library, no build step.

// Makes an element: h('button.btn.gold', { onclick }, 'Play'). Text always goes in as text, never as HTML.
function h(tag, props, ...kids) {
  const [name, ...cls] = tag.split('.'), el = document.createElement(name || 'div');
  if (cls.length) el.className = cls.join(' ');
  if (name === 'button') el.type = 'button';
  el.on = {}; el.live = {};
  el.append(...kids.flat(9).filter((k) => k !== null && k !== undefined && k !== false && k !== ''));
  for (const [k, v] of Object.entries(props || {})) {
    if (k.startsWith('on')) el.on[k] = el[k] = v;
    else if (k === 'value' || k === 'checked' || k === 'disabled') el.live[k] = el[k] = v;
    else if (k.startsWith('aria-') && v !== undefined && v !== null) el.setAttribute(k, v);
    else if (v !== undefined && v !== null && v !== false) el.setAttribute(k, v === true ? '' : v);
  }
  return el;
}

// A small line drawing, used for ticks and arrows.
function icon(path, size, width = 2.6) {
  const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'), p = document.createElementNS(ns, 'path');
  Object.entries({ viewBox: '0 0 20 20', width: size, height: size, fill: 'none', stroke: 'currentColor', 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' }).forEach(([k, v]) => svg.setAttribute(k, v));
  p.setAttribute('d', path); svg.append(p); return svg;
}
const TICK = 'M3 11L8 16L17 5', CROSS = 'M4 4L16 16M16 4L4 16', LOCK = 'M5 9H15V17H5ZM7 9V6A3 3 0 0 1 13 6V9', UP = 'M10 17V3M4 9L10 3L16 9', DOWN = 'M10 3V17M4 11L10 17L16 11';

// Changes the old page into the new one piece by piece, so typing and keyboard focus are never lost.
function patch(old, now) {
  if (old.nodeType !== now.nodeType || old.nodeName !== now.nodeName) { old.replaceWith(now); return; }
  if (old.nodeType === 3) { if (old.data !== now.data) old.data = now.data; return; }
  for (const a of [...old.attributes]) if (!now.hasAttribute(a.name) && !(a.name === 'open' && old.nodeName === 'DETAILS')) old.removeAttribute(a.name); // a part someone opened stays open
  for (const a of now.attributes) if (old.getAttribute(a.name) !== a.value) old.setAttribute(a.name, a.value);
  for (const k in { ...old.on, ...now.on }) old[k] = now.on[k] || null;
  old.on = now.on;
  patchKids(old, [...now.childNodes]);
  for (const k in now.live) if (old[k] !== now.live[k]) old[k] = now.live[k];
  if (old.disabled && !now.live?.disabled) old.disabled = false;
  old.live = now.live;
}
function patchKids(old, kids) {
  const had = [...old.childNodes];
  kids.forEach((k, i) => had[i] ? patch(had[i], k) : old.append(k));
  had.slice(kids.length).forEach((k) => k.remove());
}

// Things kept in this visitor's own browser. Nothing here is ever sent anywhere.
const Keep = {
  get(key, ok, other) { try { const v = JSON.parse(localStorage.getItem(key)); return v !== null && ok(v) ? v : other; } catch { return other; } },
  set(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); return true; } catch { return false; } },
};

// Which extra books this fan has read, as letters from EXTRAS in dragons.js. There used to be one box for the first three, saved as true.
const ExtraBooks = {
  KEY: 'talons-united-extra-books', memory: null,
  get() { const v = this.memory ?? Keep.get(this.KEY, (x) => x === true || typeof x === 'string', ''); return v === true ? 'dsw' : v; },
  set(l, on) { const v = this.get().replaceAll(l, '') + (on ? l : ''); this.memory = Keep.set(this.KEY, v) ? null : v; },
};

const shuffled = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

const BOOKS = ['The Dragonet Prophecy', 'The Lost Heir', 'The Hidden Kingdom', 'The Dark Secret', 'The Brightest Night', 'Moon Rising', 'Winter Turning', 'Escaping Peril', 'Talons of Power', 'Darkness of Dragons', 'The Lost Continent', 'The Hive Queen', 'The Poison Jungle', 'The Dangerous Gift', 'The Flames of Hope', 'The Hybrid Prince'];

const NAV = [['books.html', 'Books'], ['knowledge-base.html', 'Knowledge base'], ['dragon-maker/index.html', 'Dragon maker'], ['games.html', 'Games'], ['quizzes.html', 'Quizzes']];

const Site = {
  // Draws a page and keeps it up to date. view() returns the page's sections; call Site.draw() after anything changes.
  start(view) { this.view = view; this.draw(); },
  draw() { patchKids(document.getElementById('app'), [this.view()].flat(9).filter(Boolean)); },
  focus(id) { document.getElementById(id)?.focus(); },
  header() {
    const here = document.body.dataset.nav, read = Progress.get(), light = document.body.dataset.tribe === 'night';
    return h('header.top.wrap', null,
      h('a.brand', { href: 'index.html' }, h('img', { src: 'art/logo10-small-' + (light ? 'light' : 'dark') + '.svg', alt: '' }), 'Talons United'),
      h('nav', { 'aria-label': 'Main' }, NAV.map(([href, name]) => h('a', { href, 'aria-current': here === name ? 'page' : null }, name))),
      h('span.tag', null, 'Unofficial fan site'),
      h('a.btn.small', { href: 'books.html' }, read ? 'Read to book ' + read : 'My books'));
  },
  footer() {
    return h('footer.foot', null, h('div.wrap', null,
      h('div.about', null, h('div.brand', null, h('img', { src: 'art/logo10-small-light.svg', alt: '' }), 'Talons United'),
        h('p', null, 'This site is made by fans, for fans. It is not run or approved by Tui T. Sutherland or Scholastic. Wings of Fire belongs to them. All the dragons and words here are our own.')),
      h('nav', { 'aria-label': 'More' }, h('a', { href: 'grown-ups.html' }, 'For grown-ups'), h('a', { href: 'books.html' }, 'How far have you read?'))));
  },
  // The "last book you finished" box. It means the same thing on every page.
  bookPicker(after, id = 'far') {
    const read = Progress.get();
    return h('label.field', { for: id }, "What's the last book you finished?",
      h('select', { id, value: read === null ? '' : String(read), onchange: (e) => { if (e.target.value === '') return; Progress.set(Number(e.target.value)); after?.(); Site.draw(); } },
        read === null && h('option', { value: '' }, 'Pick one'), h('option', { value: '0' }, "I'm still on my first one"), BOOKS.map((_, i) => h('option', { value: String(i + 1) }, 'Book ' + (i + 1)))));
  },
  // A box for each extra book, so a fan can tick just the ones they have read.
  extraPicker(after) {
    return h('fieldset.extras', null, h('legend', null, 'Have you read any of these too?'), h('div', null, EXTRAS.map(([l, name]) =>
      h('label.tick', null, h('input', { type: 'checkbox', checked: ExtraBooks.get().includes(l), onchange: (e) => { ExtraBooks.set(l, e.target.checked); after?.(); Site.draw(); } }), name))));
  },
};
// A page that comes back from the browser's memory may be out of date.
addEventListener('pageshow', (e) => { if (e.persisted && Site.view) Site.draw(); });

const canSee = (id) => (Progress.get() ?? 0) >= (TRIBES[id].from || 0);
const tribePage = (id) => 'tribe.html?tribe=' + id;
