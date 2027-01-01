# the first-time page and the grown-ups' page for the test site (run inside build.py, after fan.py)
howfar=f"""<section style="position: relative; overflow: hidden; min-height: 850px; box-sizing: border-box; color: {{{{t.ink}}}}; background: {{{{t.landBg}}}} center bottom / cover no-repeat {{{{t.sky}}}}; padding-bottom: 72px">
{BARE.replace('RIGHT',OUT)}
<div class="two" style="{WRAP}; padding-top: 48px; align-items: flex-start">
<div style="flex: 1 1 440px; display: flex; flex-direction: column; gap: 20px"><h1 style="{H1}">How far have you read?</h1><p style="margin: 0; font-size: 20px; line-height: 1.5; max-width: 22em">Tell us, and we'll keep the surprises in later books a secret.</p><img src="{{{{t.dragon}}}}" alt="A SeaWing in flight" style="display: block; width: 100%; max-width: 560px; aspect-ratio: 1080 / 740"></div>
<div style="flex: 1 1 400px; {PANEL}; display: flex; flex-direction: column; gap: 24px">
{FAR()}
<p aria-live="polite" style="margin: 0; font-size: 18px; line-height: 1.5">{{{{says}}}}</p>
<a class="press" href="Start.dc.html" style="{BIG}; color: #ffffff; display: flex; align-items: center; justify-content: center; text-decoration: none">Let's go</a>
<p style="margin: 0; font-size: 17px; line-height: 1.5; border-top: 2px solid {{{{t.tint}}}}; padding-top: 18px">Finished another book? You can change this any time.</p>
</div></div></section>
{SMALLFOOT}"""
howjs=("""  state = { far: 0 };
  renderVals() {
    const far = this.state.far;
    return { t: TRIBES[this.props.tribe ?? 'sea'], EXTRAS_, far: String(far), setFar: (e) => this.setState({ far: +e.target.value }), says: ((g) => g.length ? 'You can see things from ' + (g.length > 1 ? g.slice(0, -1).join(', ') + ' and ' + g[g.length - 1] : g[0]) + '.' : "We won't give away anything from the books.")([far > 1 ? 'books 1 to ' + far : far ? 'book 1' : '', ...['Darkstalker (Legends)', 'Dragonslayer (Legends)', 'The Winglets', 'A Guide to the Dragon World'].filter((x) => (this.state.ex || {})[x]).map((x) => x.replace('The ', 'the '))].filter(Boolean)) };
  }""").replace("EXTRAS_",EXJS)
SMALL="min-height: 46px; padding: 0 18px; border-radius: 4px 14px 4px 14px; font-weight: 700; font-size: 17px; border: 3px solid {{t.deep}}"
RED="min-height: 46px; padding: 0 18px; border-radius: 4px 14px 4px 14px; font-weight: 700; font-size: 17px; border: 3px solid #8f1d14"
grown=f"""<section style="color: {{{{t.ink}}}}; background: {{{{t.landBg}}}} center bottom -170px / cover no-repeat {{{{t.sky}}}}; padding-bottom: 150px">
{BARE.replace('RIGHT',OUT)}
<div style="{WRAP}; padding-top: 48px; display: flex; flex-direction: column; gap: 18px"><h1 style="{H1}">The <span style="white-space: nowrap">grown-ups'</span> page</h1><p style="margin: 0; font-size: 20px; line-height: 1.5; max-width: 30em">See what the testers made. You can open or delete any of it.</p></div></section>
"""+low(f"""<div {MID}>
<div style="{PANEL}; flex: 999 1 560px; min-width: 0; display: flex; flex-direction: column; gap: 22px">
<h2 style="{H2}; color: {{{{t.deep}}}}">What they made</h2>
{chips("filters","Show me")}
<sc-if value="{{{{none}}}}" hint-placeholder-val="{{{{false}}}}"><p style="margin: 0; padding: 20px 0; font-size: 18px; line-height: 1.5">Nothing here right now.</p></sc-if>
<div style="display: flex; flex-direction: column"><sc-for list="{{{{items}}}}" as="i" hint-placeholder-count="5"><article style="border-top: 2px solid {{{{t.tint}}}}; padding: 20px 0; display: flex; flex-direction: column; gap: 14px">
<sc-if value="{{{{i.flagged}}}}" hint-placeholder-val="{{{{false}}}}"><p style="margin: 0; padding: 12px 16px; background: #ffe3dc; color: #7a1410; border-radius: 4px 14px 4px 14px; font-size: 17px; line-height: 1.45"><strong>Someone reported this:</strong> {{{{i.why}}}}</p></sc-if>
<div style="display: flex; flex-wrap: wrap; gap: 14px 24px; align-items: center; justify-content: space-between"><div style="flex: 1 1 260px; min-width: 0; display: flex; flex-direction: column; gap: 4px"><h3 style="{H3}">{{{{i.title}}}}</h3><p style="margin: 0; font-size: 17px; line-height: 1.45">{{{{i.kind}}}} by {{{{i.by}}}}</p></div>
<div style="display: flex; flex-wrap: wrap; gap: 10px"><button type="button" onClick="{{{{i.open}}}}" aria-expanded="{{{{i.shown}}}}" aria-label="{{{{i.openLabel}}}}" style="{SMALL}; background: {{{{t.deep}}}}; color: #ffffff">{{{{i.openText}}}}</button><sc-if value="{{{{i.flagged}}}}" hint-placeholder-val="{{{{false}}}}"><button type="button" onClick="{{{{i.okay}}}}" style="{SMALL}; background: #ffffff; color: {{{{t.deep}}}}">It's okay</button></sc-if><button type="button" onClick="{{{{i.ask}}}}" aria-label="{{{{i.deleteLabel}}}}" style="{RED}; background: #ffffff; color: #8f1d14">Delete</button></div></div>
<sc-if value="{{{{i.shown}}}}" hint-placeholder-val="{{{{false}}}}"><p style="margin: 0; padding: 18px 20px; background: {{{{t.tint}}}}; border-radius: 6px 28px 6px 28px; font-size: 18px; line-height: 1.55">{{{{i.text}}}}</p></sc-if>
<sc-if value="{{{{i.asking}}}}" hint-placeholder-val="{{{{false}}}}"><div role="alert" style="padding: 18px 20px; border: 3px solid #8f1d14; border-radius: 6px 28px 6px 28px; display: flex; flex-direction: column; gap: 14px"><p style="margin: 0; font-size: 18px; line-height: 1.5"><strong>Delete this for good?</strong> You can't get it back.</p><div style="display: flex; flex-wrap: wrap; gap: 10px"><button type="button" onClick="{{{{i.gone}}}}" style="{RED}; background: #8f1d14; color: #ffffff">Yes, delete it</button><button type="button" onClick="{{{{i.keep}}}}" style="{SMALL}; background: #ffffff; color: {{{{t.deep}}}}">Keep it</button></div></div></sc-if>
</article></sc-for></div></div>
<aside style="flex: 1 1 340px; background: {{{{t.deep}}}}; color: #ffffff; border-radius: 8px 48px 8px 48px; padding: 32px 30px 36px; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px"><h2 style="{H3}; color: {{{{t.acc}}}}">Ideas and problems</h2><p style="margin: 0; font-size: 18px; line-height: 1.5">The testers can see what you pick here.</p>
<sc-for list="{{{{notes}}}}" as="n" hint-placeholder-count="3"><div style="border-top: 2px solid {{{{t.acc}}}}; padding-top: 16px; display: flex; flex-direction: column; gap: 10px"><p style="margin: 0; font-size: 18px; line-height: 1.45"><strong>{{{{n.title}}}}</strong><br>{{{{n.kind}}}} from {{{{n.by}}}}</p><select aria-label="{{{{n.label}}}}" value="{{{{n.now}}}}" onChange="{{{{n.set}}}}" style="font: inherit; font-size: 17px; min-height: 48px; padding: 0 12px; box-sizing: border-box; width: 100%; border: 0; border-radius: 4px 14px 4px 14px; background: #ffffff; color: #24141c">{"".join(f'<option value="{x}">{x}</option>' for x in ("Sent","Read","Planned","Done"))}</select></div></sc-for></aside>
</div><p style="margin: 0; font-size: 16px; line-height: 1.5">These are sample things and sample names. Real ones by testers will go here.</p>""")+SMALLFOOT
grownjs="""  state = { f: 'All', open: '', ask: '', gone: [], okay: [], say: {} };
  current() { return this.props.tribe ?? 'mud'; }
"""+CHIP+"""  renderVals() {
    const s = this.state, t = TRIBES[this.current()];
    const ALL = [
      { id: 'a', kind: 'Answer', group: 'Boards', by: 'Rainthistle', title: 'What does fire-roasted fruit taste like?', why: 'It has a spoiler', text: "(What Rainthistle wrote would show here.)" },
      { id: 'b', kind: 'Story', group: 'Stories', by: 'Emberdrift', title: 'The Worst Fire-Breather in School', text: "Everyone else burned the target. Cinder burned the teacher's lunch. (The rest of the story would show here.)" },
      { id: 'c', kind: 'Quiz', group: 'Quizzes', by: 'Rainthistle', title: 'Do you know your tribes?', text: '(All the questions and answers would show here.)' },
      { id: 'd', kind: 'Conversation', group: 'Boards', by: 'Emberdrift', title: 'Best snack for a very long flight', text: '(The first post and all 7 answers would show here.)' },
      { id: 'e', kind: 'Dragon', group: 'Dragons', by: 'Rainthistle', title: 'My green and gold dragon', text: '(The picture of the dragon would show here.)' },
    ];
    const NOTES = [['Add a map of the islands', 'Idea', 'Emberdrift', 'Planned'], ['The fan art button is stuck', 'Problem', 'Rainthistle', 'Sent'], ['I like the glowing scales', 'Nice words', 'Emberdrift', 'Read']];
    const items = ALL.filter((x) => !s.gone.includes(x.id) && (s.f === 'All' || x.group === s.f)).map((x) => ({ ...x,
      flagged: !!x.why && !s.okay.includes(x.id), shown: s.open === x.id, asking: s.ask === x.id, openText: s.open === x.id ? 'Close' : 'Open', openLabel: (s.open === x.id ? 'Close ' : 'Open ') + x.title, deleteLabel: 'Delete ' + x.title,
      open: () => this.setState({ open: s.open === x.id ? '' : x.id }), ask: () => this.setState({ ask: x.id }), keep: () => this.setState({ ask: '' }), okay: () => this.setState({ okay: [...s.okay, x.id] }), gone: () => this.setState({ ask: '', gone: [...s.gone, x.id] }) }));
    return { t, items, none: !items.length, filters: ['All', 'Stories', 'Boards', 'Quizzes', 'Dragons'].map((x) => this.chip(x, s.f === x, () => this.setState({ f: x }))),
      notes: NOTES.map(([title, kind, by, first]) => ({ title, kind, by, now: s.say[title] ?? first, label: 'What is happening with: ' + title, set: (e) => this.setState({ say: { ...s.say, [title]: e.target.value } }) })) };
  }"""
fH,fpH,gH,gpH=950,1540,1450,2760
w('HowFar.dc.html',page("How far have you read?",howfar,howjs,"sea",W,fH));w('HowFarPhone.dc.html',phone("How far on a phone","HowFar",fpH,"sea"))
w('Grownups.dc.html',page("The grown-ups' page",grown,grownjs,"mud",W,gH));w('GrownupsPhone.dc.html',phone("The grown-ups' page on a phone","Grownups",gpH,"mud"))
