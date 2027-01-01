{
  const asked = new URLSearchParams(location.search).get('tribe'), id = Object.hasOwn(TRIBES, asked ?? '') ? asked : 'sky', t = TRIBES[id];
  const an = t.one[0] === 'I' ? 'an ' : 'a ';
  // Who is in this tribe, and where it comes up in the archive, as far as this fan has read.
  let show = 10;
  function inStory() {
    const read = Progress.get() ?? 0, extra = ExtraBooks.get(), self = Links.get('tribe', t.name), kin = dragonsSeen(read, extra).filter((d) => knownThen(d, read, extra)('t') === t.one).sort((a, b) => a.n.localeCompare(b.n)), lines = Links.about(self);
    return (kin.length > 0 || lines.length > 0) && h('section.band', { style: 'background: var(--tint)' }, h('div.wrap.stack', null,
      kin.length > 0 && [h('h2', { style: 'color: var(--deep)' }, t.name + ' in the books'), h('ul.chips', null, kin.map((d) => h('li', null, h('a', { href: pageFor('dragon', d.n) }, d.n))))],
      lines.length > 0 && [h('h2', { style: 'color: var(--deep)' }, 'Where the ' + t.name + ' come up'), Links.list(lines.slice(0, show), self, 'line'), lines.length > show && h('div', null, h('button.btn', { onclick: () => { const next = show; show += 30; Site.draw(); Site.focus('line' + next); } }, 'Show more'))]));
  }
  Site.start(() => {
    const open = canSee(id);
    document.body.dataset.tribe = open ? id : 'sky';
    document.title = (open ? t.name : 'Covered page') + ' | Talons United';
    if (!open) return [h('div.sky', null, Site.header()), h('main.band', { id: 'main', style: 'background: var(--tint)' }, h('div.wrap.stack', null,
      h('h1', null, 'This page is covered'), h('p.lead', null, 'It gives away something from a later book. It opens when you have finished book ' + t.from + '.'), Site.bookPicker(), h('div', null, h('a.btn', { href: 'tribes.html' }, 'See the other tribes')))), Site.footer()];
    const place = 'background-image: url(art/' + t.place + ')';
    return [
      h('section.hero', { style: place }, Site.header(), h('img.pose', { src: 'art/' + t.pose, alt: t.alt }),
        h('div.wrap.words', null, h('div', null, h('h1', null, t.name), h('p', null, t.intro), h('p', null, h('strong', null, 'Home: ' + t.home))))),
      h('main', { id: 'main' },
        h('section.band', { style: 'background: var(--deep); color: #fff' }, h('div.wrap.stack', null, h('h2', null, 'What they can do'),
          h('div.three', null, t.powers.map(([name, words, from = 0, before]) => (Progress.get() ?? 0) < from ? before : [name, words]).map(([name, words]) => h('div.power', null, h('h3', null, name), h('p', null, words)))))),
        h('section.band', { style: 'background: var(--tint)' }, h('div.wrap.split', null,
          h('div.spot', { style: id === 'sky' ? null : place }, h('img', { src: 'art/' + t.pose, alt: '', style: 'aspect-ratio: ' + t.ratio }), t.parts.map((p, i) => h('span.dot', { 'aria-hidden': 'true', style: `left: ${p.x}; top: ${p.y}` }, String(i + 1)))),
          h('div.spots.stack', null, h('h2', { style: 'color: var(--deep)' }, 'How to spot ' + an + t.one),
            h('ol', null, t.parts.map((p, i) => h('li', null, h('span.dot', { 'aria-hidden': 'true' }, String(i + 1)), h('span', null, h('strong', null, p.where), p.text))))))),
        h('section.band', null, h('div.wrap.stack', null, h('h2', { style: 'color: var(--deep)' }, 'Good to know'),
          h('div.three', null, t.more.map(([name, words]) => h('div.know', null, h('h3', null, name), h('p', null, words)))))),
        inStory(),
        h('section', { style: 'background: var(--deep); color: #fff; padding: 56px 0 16px' }, h('div.wrap.stack', null, h('h2', { style: 'font-size: 42px' }, 'Meet another tribe'),
          h('div.heads', null, Object.entries(TRIBES).filter(([k]) => canSee(k)).map(([k, x]) => h('a.lift', { href: tribePage(k), 'aria-current': k === id ? 'page' : null }, h('img', { src: 'art/head-' + k + '.webp', alt: '', style: 'background: ' + x.colors.sky }), x.name)))))),
      Site.footer()];
  });
}
