// Quizzes: pick one, play it, see the score, and look back at past results. The quizzes are in quizzes.js.
{
  const KEY = 'talons-united-results', okResult = (r) => r && typeof r.id === 'string' && typeof r.title === 'string' && Number.isInteger(r.book) && Number.isInteger(r.score) && Number.isFinite(r.at) && Array.isArray(r.picks) && Array.isArray(r.questions) && r.questions.length === r.picks.length
    && r.questions.every((q, i) => q && typeof q.text === 'string' && Array.isArray(q.answers) && typeof q.answers[q.right] === 'string' && typeof q.answers[r.picks[i]] === 'string');
  // Each result keeps its own copy of the questions, so it still makes sense after a quiz is changed.
  const S = { view: 'list', results: Keep.get(KEY, Array.isArray, []).filter(okResult), shown: {}, say: '' };
  const go = (view, more) => { Object.assign(S, { view, say: '' }, more); Site.draw(); scrollTo(0, 0); Site.focus('title'); };
  const change = (more) => { Object.assign(S, more); Site.draw(); };
  const covered = (book) => book > (Progress.get() ?? 0), day = (t) => new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'long' });
  const play = (quiz) => go('play', { quiz, at: 0, picks: [] });
  function finish() {
    const { quiz, picks } = S, result = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), quiz: quiz.id, title: quiz.title, book: quiz.book, at: Date.now(), questions: quiz.questions, picks, score: quiz.questions.filter((q, i) => q.right === picks[i]).length };
    const results = [result, ...S.results], kept = Keep.set(KEY, results); S.shown[result.id] = true; go('result', { results, result, kept });
  }
  const count = (n, word) => n + ' ' + word + (n === 1 ? '' : 's');
  const best = (q) => S.results.filter((r) => r.quiz === q.id).reduce((m, r) => !m || r.score / r.questions.length > m.score / m.questions.length ? r : m, null);
  const cover = (what, book, key) => h('div.plain', null, h('h3', null, "Covered, so it can't spoil anything"), h('p.quiet', null, `This ${what} is for fans who have finished book ${book}, ${BOOKS[book - 1]}.`), h('div', null, h('button.btn.small.gold', { onclick: () => change({ shown: { ...S.shown, [key]: true } }) }, 'Show me anyway')));

  const views = {
    list: () => [h('h1', { id: 'title', tabindex: -1 }, 'Quizzes'), h('p.lead', null, 'How well do you know the books? Every question has one right answer.'), Site.bookPicker(),
      h('div.cards', null, QUIZZES.map((q) => covered(q.book) && !S.shown[q.id] ? cover('quiz', q.book, q.id) : h('div.plain', null, h('h3', null, q.title),
        h('p.quiet', null, `${q.topic}, ${count(q.questions.length, 'question')}${q.book ? ', to book ' + q.book : ''}`), best(q) && h('p.quiet', null, `Your best: ${best(q).score} out of ${best(q).questions.length}`),
        h('div', null, h('button.btn', { 'aria-label': 'Take the quiz: ' + q.title, onclick: () => play(q) }, best(q) ? 'Take it again' : 'Take the quiz'))))),
      h('h2', { style: 'font-size: 40px; margin-top: 16px' }, 'My results'),
      h('p.quiet', { 'aria-live': 'polite' }, S.say || (S.results.length ? 'Tap one to look back at it. Results are saved in this browser only.' : 'Finish a quiz and your score will be kept here, in this browser only.')),
      S.results.length > 0 && h('ul.lines', null, S.results.map((r) => h('li', null, covered(r.book) && !S.shown[r.id] ? cover('result', r.book, r.id)
        : h('button.answer', { onclick: () => go('result', { result: r, kept: true }) }, h('span', null, r.title), h('b', null, `${r.score} out of ${r.questions.length}, ${day(r.at)}`))))),
      S.results.length > 0 && h('div', null, S.clearing ? h('div.row', null, h('button.btn.small', { onclick: () => { Keep.set(KEY, []); change({ results: [], clearing: false, say: 'Your results are cleared.' }); } }, 'Yes, clear them all'), h('button.btn.small.white', { onclick: () => change({ clearing: false }) }, 'Keep them')) : h('button.btn.small.white', { onclick: () => change({ clearing: true }) }, 'Clear my results'))],
    play() {
      const { quiz, at, picks } = S, q = quiz.questions[at], pick = picks[at], done = pick !== undefined, last = at === quiz.questions.length - 1;
      return h('div.quizbox.stack', null, h('p', null, h('strong', null, quiz.title)), h('p', null, `Question ${at + 1} of ${quiz.questions.length}`),
        h('div.bar', { 'aria-hidden': 'true' }, h('i', { style: `width: ${(at + (done ? 1 : 0)) / quiz.questions.length * 100}%` })),
        h('h1', { id: 'title', tabindex: -1, style: 'font-size: clamp(34px, 5vw, 48px); line-height: 1.05' }, q.text),
        h('div.stack', { style: 'gap: 12px' }, q.answers.map((a, i) => h('button.answer' + (done && i === q.right ? '.right' : done && i === pick ? '.wrong' : ''), { disabled: done, onclick: () => { change({ picks: [...picks, i] }); Site.focus('next'); } }, h('span', null, a),
          done && i === q.right && h('b', null, i === pick ? 'You got it' : 'Right answer'), done && i === pick && i !== q.right && h('b', null, 'Your pick')))),
        h('p.say', { 'aria-live': 'polite' }, done && (pick === q.right ? "That's right! " : 'Not quite. ') + (q.note || '')),
        h('div.row', null, done && h('button.btn', { id: 'next', onclick: () => last ? finish() : go('play', { at: at + 1 }) }, last ? 'See my score' : 'Next question'), h('button.btn.white', { onclick: () => go('list') }, 'Stop this quiz')));
    },
    result() {
      const r = S.result, quiz = QUIZZES.find((q) => q.id === r.quiz);
      return h('div.quizbox.stack', null, h('h1', { id: 'title', tabindex: -1 }, r.title), h('div.score', { 'aria-hidden': 'true' }, `${r.score}/${r.questions.length}`), h('p.say', null, `You got ${r.score} out of ${r.questions.length} on ${day(r.at)}.`),
        !S.kept && h('p', null, "This browser couldn't save your result, so it will be gone when you close the page."),
        h('ol.lines', null, r.questions.map((q, i) => h('li.plain', { style: 'gap: 6px' }, h('strong', null, r.picks[i] === q.right ? 'Right' : 'Not quite'), h('span', null, `${i + 1}. ${q.text}`), h('span.quiet', null, 'You picked: ' + q.answers[r.picks[i]]), r.picks[i] !== q.right && h('strong.quiet', null, 'Right answer: ' + q.answers[q.right])))),
        h('div.row', null, quiz && h('button.btn', { onclick: () => play(quiz) }, 'Take it again'), h('button.btn.white', { onclick: () => go('list') }, 'All quizzes and results')));
    },
  };
  Site.start(() => [h('div.sky', null, Site.header()), h('main.band', { id: 'main', style: 'background: var(--tint); min-height: 60vh' }, h('div.wrap.stack', null, views[S.view]())), Site.footer()]);
}
