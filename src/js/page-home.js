Site.start(() => h('main.front', { id: 'main' },
  h('h1.offscreen', null, 'Talons United'),
  h('div.flock', { role: 'img', 'aria-label': 'Dark shapes of five dragons flying at sunset over mountains and pine trees' },
    [['f3', 'glide-far'], ['f4.flip', 'up-far'], ['f5.flip', 'down-far'], ['f2', 'up'], ['f1', 'glide']].map(([c, art]) => h('img.fly.' + c, { src: 'art/neckfly-' + art + '.svg', alt: '' }))),
  Site.header(),
  h('p.made.wrap', null, 'Made by fans, for fans. Not run or approved by Tui T. Sutherland or Scholastic. Wings of Fire belongs to them. ', h('a', { href: 'grown-ups.html' }, 'For grown-ups'), FEEDBACK_ADDRESS && ' ', FEEDBACK_ADDRESS && h('a', { href: 'feedback.html' }, 'Tell us what you think'))));
