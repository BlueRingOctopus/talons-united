// Tell us what you think: ideas, problems and nice words. Notes go to the address in ui.js. feedback-box/README.md explains the rest.
{
  const KINDS = [['I have an idea', "What's your idea?"], ['Something is broken', 'What went wrong?'], ['I like this', 'What do you like?']];
  const PLACES = ['Front page', 'Books', 'Tribes', 'Dragon maker', 'Games', 'Quizzes'], MOST = 500;
  // An email address, a web link, or digits that look like a phone number. Keep the same as in feedback-box/Code.gs.
  const PERSONAL = /\S@\S+\.\S|https?:\/\/|www\.|\w\.(?:com|org|net|edu|gg|io|tv|uk|app)\b|youtu\.be|bit\.ly|\d{3}[\s().\/-]*\d{3}[\s().\/-]*\d{4}|\b\d{3}[\s.\/-]\d{4}\b|\+\d[\d\s().-]{7,}|\d{9,}/i;
  const S = { kind: KINDS[0][0], place: '', text: '', website: '', problem: '', sending: false, sent: false };
  const change = (more) => { Object.assign(S, more); Site.draw(); };

  async function send() {
    if (S.sending) return;
    const text = S.text.trim();
    const problem = !text ? 'Write a few words first.' : PERSONAL.test(text) ? 'That looks like it has an email address, phone number or web link in it. Please take it out, then send it again.' : '';
    if (problem) { change({ problem }); Site.focus('note'); return; }
    change({ sending: true, problem: '' });
    let got = {};
    try {
      // Sent as plain text because Google's script can't answer the extra check browsers make before sending JSON.
      const res = await fetch(FEEDBACK_ADDRESS, { method: 'POST', body: JSON.stringify({ kind: S.kind, place: S.place, text, website: S.website }), credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout?.(20000) });
      got = await res.json();
    } catch { /* No internet, or no answer. The note stays in the box. */ }
    if (got.ok === true) { change({ sending: false, sent: true }); scrollTo(0, 0); Site.focus('thanks'); }
    else change({ sending: false, problem: got.why === 'full' ? "We've had lots of notes today and the box is full. Please try again tomorrow." : "That didn't go through. Your note is still here, so you can try again in a little while." });
  }

  const chips = (name, list, now, pick) => h('div.row', { role: 'group', 'aria-label': name }, list.map((x) => h('button.chip', { 'aria-pressed': String(x === now), onclick: () => pick(x) }, x)));
  const form = () => h('div.plain.notebox', null,
    h('div.ask', null, h('strong', null, 'What is it?'), chips('What is it?', KINDS.map(([k]) => k), S.kind, (kind) => change({ kind }))),
    h('div.ask', null, h('strong', null, 'Which part of the site?'), h('span.quiet', null, "Skip this if you're not sure."), chips('Which part of the site?', PLACES, S.place, (p) => change({ place: S.place === p ? '' : p }))),
    h('div', null, h('label.field', { for: 'note' }, KINDS.find(([k]) => k === S.kind)[1],
      h('textarea', { id: 'note', rows: 6, maxlength: MOST, value: S.text, readonly: S.sending, 'aria-describedby': 'rules problem', 'aria-invalid': S.problem ? 'true' : null, oninput: (e) => change({ text: e.target.value, problem: '' }) })),
      h('p.quiet', { id: 'rules' }, `${S.text.length} of ${MOST} letters. Leave out names, ages, schools and towns.`)),
    h('div.offscreen', { 'aria-hidden': 'true' }, h('label', null, 'Leave this empty', h('input', { tabindex: -1, autocomplete: 'off', value: S.website, oninput: (e) => change({ website: e.target.value }) }))),
    h('p.problem', { id: 'problem', role: 'alert', hidden: !S.problem }, S.problem),
    h('div', null, h('button.btn', { onclick: send, 'aria-disabled': String(S.sending) }, S.sending ? 'Sending...' : 'Send it')));
  const thanks = () => h('div.plain.notebox', null, h('h2', { id: 'thanks', tabindex: -1 }, 'Got it. Thank you!'),
    h('p', null, "A grown-up who runs the site will read your note. We can't write back, because we don't know who sent it."),
    h('div.row', null, h('a.btn', { href: 'index.html' }, 'Back to the front page'), h('button.btn.white', { onclick: () => { change({ sent: false, text: '', place: '' }); Site.focus('note'); } }, 'Send another one')));
  const closed = () => h('div.plain.notebox', null, h('h2', null, 'Not open yet'), h('p', null, "We're still setting this page up. Please come back soon."), h('div', null, h('a.btn', { href: 'index.html' }, 'Back to the front page')));

  Site.start(() => [
    h('section.hero.low.notes', null, Site.header(), h('div.wrap', null, h('h1', null, 'Tell us what you think'), h('p.lead', { style: 'padding-top: 14px' }, 'Got an idea? Found something broken? We want to know.'))),
    h('main', { id: 'main', style: 'background: var(--tint); padding-bottom: 64px' }, h('div.wrap.pull.noterow', null, !FEEDBACK_ADDRESS ? closed() : S.sent ? thanks() : form(),
      h('aside.noteside', null, h('h2', null, 'Good to know'),
        h('ul', null, h('li', null, "You don't need to say who you are."), h('li', null, 'If something is broken, tell us what you tapped and what happened next.'), h('li', null, 'If your idea gives away part of a book, say which book.')),
        h('p', null, h('strong', null, 'Is something worrying you, or did someone online ask where you live?'), ' Tell a grown-up you trust right now.')))),
    Site.footer()]);
}
