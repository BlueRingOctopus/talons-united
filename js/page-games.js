{
  const GAMES = [['connections.html', 'Find the connections', 'Four groups of four words, all mixed up. Make a puzzle, or try a pretend one.', 'head-rain.webp', '#5a125f', '#d9f7e4'],
    ['dragonle.html', 'Dragonle', 'Guess the secret dragon from the clues.', 'head-night.webp', '#1c1342', '#b9a6ee'],
    ['sudoku.html', 'Tribe sudoku', 'A sudoku with dragons where the numbers should be.', 'head-sea.webp', '#0b4a4f', '#c8eeee'],
    ['quizzes.html', 'Quizzes', 'How well do you know the books?', 'head-sky.webp', '#6d1522', '#ff9a62'],
    ['dragon-maker/index.html', 'Dragon maker', 'Make your own dragon and save the picture.', 'head-ice.webp', '#1d4a7d', '#a9d8f5']];
  Site.start(() => [
    h('section.hero.low', { style: 'background-image: url(art/scene-jungle.webp)' }, Site.header(), h('div.wrap', null, h('h1', null, 'Things to do'), h('p.lead', { style: 'padding-top: 14px' }, 'Fun activities for Wings of Fire fans.'))),
    h('main', { id: 'main', style: 'background: var(--tint); padding-bottom: 64px' }, h('div.wrap.pull.cards', null, GAMES.map(([href, name, words, art, deep, sky]) =>
      h('a.gamecard.lift', { href, style: `--deep: ${deep}; --sky: ${sky}` }, h('img', { src: 'art/' + art, alt: '' }), h('span', null, h('span.display', null, name), h('span', null, words)))))),
    Site.footer()]);
}
