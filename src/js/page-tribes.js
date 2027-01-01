Site.start(() => [
  h('section.hero.low', { style: 'background-image: url(art/land-sky.svg)' }, Site.header(), h('div.wrap', null, h('h1', null, 'Meet the tribes'))),
  h('main', { id: 'main', style: 'background: var(--tint); padding-bottom: 64px' }, h('div.wrap.pull.cards', null,
    Object.entries(TRIBES).filter(([id]) => canSee(id)).map(([id, t]) => h('a.card.lift', { href: tribePage(id), 'data-tribe': id },
      h('span.pic', null, h('img', { src: 'art/' + t.dragon, alt: '' })), h('span.txt', null, h('h2', null, t.name), h('span', null, t.home)))),
    h('div.plain', null, Site.bookPicker(), h('p.quiet', null, 'We hide anything that gives away what comes next.')))),
  Site.footer()]);
