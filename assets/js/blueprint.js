// "Whose life are you building?": the quiz that leads to the book.
// Answers stay in memory only. A refresh or a retake clears them.
{
const $ = s => document.querySelector(s), H = window.HOUSE, SITE = window.SITE, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TITLE = 'Whose life are you building?';

// Each answer starts with its scoring key: I inherited, S survival, B borrowed, C conscious, U unfinished.
const Q = [
['Identity', 'When someone asks what you do, what do you wish you could tell them?', ['B Something that sounds impressive for once', 'C What I make time for outside work', 'U That I’m trying on a few different answers', 'I How much my family counts on me', 'S What it took to get here']],
['Influences', 'A job offer arrives in a city you’ve never visited. What’s your first thought?', ['U Could I try living there for a month first?', 'I Would my people be okay with me going?', 'S How many months of rent could I save?', 'B Is this the kind of move people in my field make?', 'C What would an ordinary Tuesday there feel like?']],
['Circumstances', 'Think of a time your plans fell apart. What did you reach for first?', ['S A backup plan for the bills', 'B Someone who had already solved this', 'C A short list of things I wanted to protect', 'U A chance to reconsider the whole plan', 'I Advice from someone who raised me']],
['Values', 'You get a completely free Saturday. What feels most satisfying?', ['C An uninterrupted afternoon with my favorite hobby', 'U Wandering somewhere with no itinerary', 'I Getting everyone together for lunch', 'S Finally getting ahead on errands', 'B Trying that place everyone keeps talking about']],
['Ambition', 'A friend announces a big milestone. After the congratulations, what lingers?', ['I I can already hear my relatives asking when it’s my turn.', 'S I wonder what kind of safety net they had.', 'B Am I falling behind?', 'C I’m glad we can want different things.', 'U Funny, I used to want that too.']],
['Agency', 'You’re tempted to quit a commitment. What gives you pause?', ['B Everyone else seems to manage it.', 'C I still care about what I promised.', 'U I don’t know what I’d choose instead.', 'I People expect me to show up.', 'S I might need the income or the connection.']],
['Identity', 'Which compliment would mean the most to you right now?', ['U You’ve changed in ways I didn’t expect.', 'I You make people feel at home.', 'S You always find a way through.', 'B People look up to you.', 'C You know what matters to you.']],
['Influences', 'You’re making a big decision. Who gets the first call?', ['S The friend who asks about my budget', 'B Someone whose life I admire', 'C Someone who will remind me what I said I wanted', 'U Someone who sees options I missed', 'I Someone who knows my family history']],
['Circumstances', 'Your income is covered for a year. What would you do first?', ['C Give my best hours to something I care about', 'U Try three wildly different things', 'I Make life easier for someone I love', 'S Sleep without setting an alarm', 'B Go after a qualification I’ve always admired']],
['Values', 'Which trade-off feels hardest to make?', ['I Belonging versus independence', 'S Stability versus possibility', 'B Recognition versus privacy', 'C Time for myself versus a cause I believe in', 'U Keeping options open versus going all in']],
['Ambition', 'Imagine a year nobody could see or applaud. What would make it a good one?', ['B Getting really good at a skill I admire in others', 'C Living closer to what I say I value', 'U Discovering a direction that surprises me', 'I Being there for the people who need me', 'S Having enough left over to breathe']],
['Agency', 'Which small experiment sounds most useful this month?', ['U Try something I’m allowed to quit', 'I Say what I want before asking for opinions', 'S Give myself a little room for an unexpected expense', 'B Spend a week away from other people’s updates', 'C Check whether my calendar matches my priorities']]
];

// c: accent colour. post: a related blog post, shown only if that post exists.
const R = {
I: { n: 'The Inherited Blueprint', c: '#aa5732', post: 'own-rules', m: 'You often hear the voices of people you love when you make a decision. Their advice may have been your first way of understanding what a good life could be.', g: 'You understand how choices ripple through a family.', w: 'A tradition can feel compulsory long after the reason for it has changed.', q: 'Which family tradition would you choose all over again? Which would you quietly change?', t: 'When love comes with a timetable', b: 'A family question like “When will you settle down?” can carry two wishes. Someone wants you to be safe, and they want to know when they can stop worrying. You can answer the first wish without handing over your calendar. Try finishing the sentence “I know you want me to be okay, and here’s what okay means to me.”' },
S: { n: 'The Survival Architect', c: '#17656b', post: 'draw-the-line', m: 'You tend to notice the cost of a risk before anyone else has found a pen. That instinct can grow from having real responsibilities and limited room for error.', g: 'You can turn uncertainty into a workable next step.', w: 'You may keep preparing for a problem even after the conditions have changed.', q: 'What would you choose if you had just a little more breathing room?', t: 'When the backup plan becomes the plan', b: 'A job you took to pay rent can become a career by the simple act of staying. That can be a good choice. The question is whether the original calculation still holds. Write down what the job protected then, what it protects now, and one thing you can afford to try today.' },
B: { n: 'The Borrowed Blueprint', c: '#8f6410', post: '', m: 'Other people’s lives give you ideas about what might be possible. You pay close attention to how they got there.', g: 'You spot possibilities beyond your immediate surroundings.', w: 'A visible milestone can hide the ordinary days you would have to live to reach it.', q: 'Whose life would you still want if you had to take their Tuesdays too?', t: 'Borrow the lesson, leave the deadline', b: 'Think of someone you envy. Zoom in until you can name the exact moment you want. Maybe it’s the freedom to pick up a child at three, or the thrill of being trusted with a decision. Once you name it, see if there’s a smaller way to get it in the life you already have.' },
C: { n: 'The Conscious Architect', c: '#2b5f94', post: 'good-china', m: 'You often picture the day-to-day reality of a choice before you commit. Your priorities give you a useful way to weigh competing offers.', g: 'You can make deliberate trade-offs and explain them to yourself.', w: 'A clear sense of direction can make it harder to notice when you’ve changed.', q: 'Which value deserves more space than it had a year ago?', t: 'What your calendar leaves out', b: 'A calendar shows obligations more clearly than affection. A blank evening might be the best evidence that you value rest. Look back at one week and mark a moment you would gladly repeat. What made it possible, and what would you have to protect to do it again?' },
U: { n: 'The Unfinished Draft', c: '#7b4a78', post: '', m: 'You’re willing to question goals that once felt settled. You may be between an old definition of success and a new one you can’t quite name.', g: 'You can imagine several futures at once.', w: 'Keeping every door open can postpone the experience that would help you choose.', q: 'What could you try for two weeks without promising to keep going?', t: 'A small trial for a big question', b: 'It’s hard to decide whether you want to write a book. It’s easier to find out whether you like writing on Wednesday mornings. Shrink one open question into an experiment you can actually do. Decide in advance what you want to notice and when you’ll check back in.' }
};

// name, question number, prompt, and where its marker sits on the drawing
const A = [['Foundation', 4, 'What made that time feel well spent?', 404, 481.3], ['Walls', 6, 'What boundary would make this commitment sustainable?', 435.4, 446], ['Windows', 8, 'Whose perspective could add something different?', 404.6, 452], ['Doors', 2, 'What would you need to know before saying yes?', 455, 449], ['Staircase', 11, 'What small step would move you toward that kind of year?', 455, 485], ['Empty room', 9, 'Where could you make room for a little of this now?', 518, 461], ['Roof', 3, 'What did that response help you protect?', 435.5, 370]];
const STEPS = ['foundation', 'walls', 'roof', 'upper', 'lower', 'door', 'annex', 'steps', 'shine', 'tree', 'lines', 'rail'];

const fresh = () => ({ view: 'intro', at: 0, a: Array(12).fill(null), open: false, pt: 0, back: false });
let S = fresh(), drawn = 0, busy = false;
const root = $('#bp'), key = i => Q[i][2][S.a[i]][0], said = i => Q[i][2][S.a[i]].slice(2);

// most votes wins; for a tie, walk back from question 12 and take the first tied key
const score = keys => { const n = {}; keys.forEach(k => n[k] = (n[k] || 0) + 1); const top = Math.max(...Object.values(n)); return [...keys].reverse().find(k => n[k] === top); };
window.scoreBlueprint = score;

const house = (count, pop, pts, sel) => `<svg class="house" viewBox="326 317 240 202" role="img" aria-label="Drafting-style drawing of a house, ${count >= 12 ? 'complete' : count + ' of 12 parts drawn'}"><g fill="none" stroke="#234661" stroke-width=".57" stroke-linejoin="round"><g stroke-width=".3">${H.base}</g>${STEPS.slice(0, count).map((k, i) => `<g class="ly${pop && i === count - 1 ? ' new' : ''}">${H[k]}</g>`).join('')}</g>${pts ? A.map((p, i) => `<g class="pt${i === sel ? ' on' : ''}" data-pt="${i}"><circle cx="${p[3]}" cy="${p[4]}" r="10" fill="transparent"/><circle class="d" cx="${p[3]}" cy="${p[4]}" r="6.2"/><text x="${p[3]}" y="${p[4] + 2.4}">${i + 1}</text></g>`).join('') : ''}</svg>`;

const intro = () => `<div class="bpg"><div class="stack"><h1><i>${TITLE}</i></h1><p class="big">Somewhere between what you were taught, what you had to do, and what you wanted, you built a life. How much of it is yours?</p><div><button class="btn" type="button" data-go>Discover my blueprint</button></div><p class="tiny">12 questions · 3 minutes · No sign-up</p></div><div>${house(12)}</div></div>`;

const ask = pop => { const [th, q, o] = Q[S.at], n = S.a.filter(x => x !== null).length; return `<div class="bpg asking"><div><div class="top"><span><b>${th}</b> · Question ${S.at + 1} of 12</span></div><div class="meter" role="progressbar" aria-label="Progress" aria-valuemin="0" aria-valuemax="12" aria-valuenow="${n}"><i style="transform:scaleX(${n / 12})"></i></div><h2 tabindex="-1" id="bpq">${q}</h2><p class="hint">Choose the closest fit. You can go back to change it.</p><div class="opts" role="group" aria-labelledby="bpq">${o.map((x, i) => `<button type="button" data-o="${i}" aria-pressed="${S.a[S.at] === i}"><b aria-hidden="true">${'ABCDE'[i]}</b><span>${x.slice(2)}</span></button>`).join('')}</div><div class="row nav2">${S.back ? '<button class="link" type="button" data-list>Back to my answers</button>' : `<button class="link" type="button" data-prev>Back</button>${S.a[S.at] !== null ? '<button class="link" type="button" data-next>Next</button>' : ''}`}</div></div><div class="art2">${house(n, pop)}</div></div>`; };

const list = () => `<h2 tabindex="-1">Your answers</h2><p class="hint">Change any of them and your result updates.</p><ol class="rev">${Q.map((q, i) => `<li><div><span>${q[1]}</span><b>${said(i)}</b></div><button class="link" type="button" data-edit="${i}" aria-label="Change answer ${i + 1}">Change</button></li>`).join('')}</ol><button class="btn" type="button" data-result>See my result</button>`;

const detail = () => { const [n, q, p] = A[S.pt]; return `<h3>${n}</h3><p class="hint">${Q[q - 1][1]}</p><p class="big">“${said(q - 1)}”</p><p class="pr">${p}</p>`; };
const invite = r => `<section class="read"><div class="bpg"><div class="stack"><p class="k">A reflection for you</p><h2>${r.t}</h2><p class="lede">${r.b}</p><p class="sit">${r.q}</p>${r.post && window.POSTS.some(p => p.id === r.post) ? `<p>Related, on the blog: <a href="#read-${r.post}">${window.POSTS.find(p => p.id === r.post).t}</a></p>` : ''}</div>
<div class="inv"><img src="assets/img/book-cover.jpg" alt="Book cover: Built Without a Blueprint, by Shazmeen Shaikh"><div class="stack"><p>Where did you learn to make choices like these? Follow Shazmeen’s journey through four places and the small lessons she picked up from the people along the way.</p><p><b>Built Without a Blueprint</b> / Shazmeen Shaikh</p><a class="btn" href="${SITE.waitlist}">Add me to the waitlist</a><p class="tiny">${SITE.waitlistNote}</p></div></div></div></section>
<div class="keep"><h3>Keep your blueprint</h3><div class="row"><button class="btn o" type="button" data-png>Download my drawing</button><button class="btn o" type="button" data-share>Share my type</button><a class="btn o" href="mailto:?subject=${encodeURIComponent(TITLE)}&body=${encodeURIComponent(line())}">Email my type</a><button class="link" type="button" data-again>Take it again</button></div><p class="tiny" id="bpm" role="status">Sharing sends only your type. Your answers stay on this page and disappear when you leave.</p></div>`;

const result = pop => { const r = R[score(Q.map((_, i) => key(i)))]; return `<div class="bpg res"><div class="stack"><p class="k">Your closest match</p><h1 tabindex="-1" id="bpr">${r.n}</h1><p class="big">${r.m}</p><dl><div><dt>Your strength</dt><dd>${r.g}</dd></div><div><dt>What to watch for</dt><dd>${r.w}</dd></div></dl>${S.open ? '' : `<div class="sitb"><p class="k">Sit with this</p><p class="sit">${r.q}</p></div><div class="row"><button class="btn" type="button" data-open>Reveal my blueprint</button><button class="btn o" type="button" data-list>Review answers</button></div>`}<details><summary>How you matched</summary><p>Each answer counts once towards one of five types, and the type with the most answers is your closest match. If two tie, your most recent answer among the tied types decides. This is a reflection exercise, not a scientific test.</p></details></div><div class="art2">${S.open ? `<div class="sitb"><p class="k">Sit with this</p><p class="sit">${r.q}</p><button class="link" type="button" data-list>Review answers</button></div>` : house(12, pop)}</div></div>
${S.open ? `<section class="plan2" id="plan2"><h2 tabindex="-1" id="bph">Your blueprint</h2><p class="hint">Seven parts of the house, drawn from your own answers. Choose one.</p><div class="bpg"><div id="bpd">${house(12, false, true, S.pt)}</div><div><div class="parts" role="group" aria-label="Parts of your blueprint">${A.map((p, i) => `<button type="button" data-pt="${i}" aria-pressed="${i === S.pt}"><b>${i + 1}</b>${p[0]}</button>`).join('')}</div><div class="det" id="det" aria-live="polite">${detail()}</div></div></div></section>${invite(r)}` : ''}`; };

const line = () => { const r = R[score(Q.map((_, i) => key(i)))]; return `I got ${r.n} in “${TITLE}”${SITE.url ? ' ' + SITE.url.replace(/\/?$/, '/') + 'quiz/' : ''}`; };

const draw = (pop, focus) => {
  root.innerHTML = S.view === 'intro' ? intro() : S.view === 'ask' ? ask(pop) : S.view === 'list' ? list() : result(pop);
  root.style.setProperty('--ac', S.view === 'done' ? R[score(Q.map((_, i) => key(i)))].c : '#aa5732');
  if (focus) { const e = root.querySelector(focus === true ? 'h1[tabindex],h2[tabindex]' : focus); e?.focus({ preventScroll: true }); if (focus === true) scrollTo({ top: 0, behavior: 'instant' }); }
};
const setPt = i => { S.pt = i; root.querySelectorAll('.parts button').forEach((b, k) => b.setAttribute('aria-pressed', k === i)); root.querySelectorAll('.pt').forEach((g, k) => g.classList.toggle('on', k === i)); $('#det').innerHTML = detail(); };

// the drawing as a picture: house, type, seven answers and prompts
const png = async () => {
  const r = R[score(Q.map((_, i) => key(i)))], W = 1200, c = document.createElement('canvas'), x = c.getContext('2d'), ser = '"Bodoni Moda",Georgia,serif', sans = '"Hanken Grotesk",Arial,sans-serif';
  await Promise.all(['500 60px "Bodoni Moda"', 'italic 400 30px "Bodoni Moda"', '400 24px "Hanken Grotesk"', '600 24px "Hanken Grotesk"'].map(f => document.fonts.load(f).catch(() => 0)));
  const wrap = (t, f, w) => { x.font = f; const out = []; let l = ''; for (const k of t.split(' ')) { if (l && x.measureText(l + ' ' + k).width > w) { out.push(l); l = k; } else l = l ? l + ' ' + k : k; } return [...out, l]; };
  const rows = A.map((p, i) => { const w = 470; return { n: p[0], i, q: wrap(Q[p[1] - 1][1], `400 21px ${sans}`, w), a: wrap('“' + said(p[1] - 1) + '”', `600 24px ${sans}`, w), p: wrap(p[2], `italic 400 25px ${ser}`, w) }; });
  const hOf = o => 52 + o.q.length * 28 + o.a.length * 32 + o.p.length * 33 + 42, col = [rows.slice(0, 4), rows.slice(4)], top = 1050, h = top + Math.max(...col.map(k => k.reduce((s, o) => s + hOf(o), 0))) + 90;
  c.width = W; c.height = h; const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#d3e7f3'); g.addColorStop(.5, '#faf8f0'); g.addColorStop(1, '#fdeec4'); x.fillStyle = g; x.fillRect(0, 0, W, h);
  const put = (t, X, Y, f, s) => { x.font = f; x.fillStyle = s; x.fillText(t, X, Y); };
  put(TITLE, 80, 96, `italic 400 32px ${ser}`, '#173a56'); put(r.n, 80, 172, `500 66px ${ser}`, '#173a56');
  const svg = house(12, false, true, -1).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="960" height="808" ').replace('<g fill', `<style>.ac{stroke:${r.c}}.d{fill:${r.c};stroke:#fff;stroke-width:1}text{font:600 7px Arial,sans-serif;fill:#fff;text-anchor:middle}</style><g fill`);
  const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await im.decode(); x.drawImage(im, 120, 205, 960, 808);
  col.forEach((k, j) => { let y = top; const X = 80 + j * 550; k.forEach(o => { x.fillStyle = r.c; x.beginPath(); x.arc(X + 15, y + 14, 15, 0, 7); x.fill(); x.textAlign = 'center'; put(o.i + 1, X + 15, y + 21, `600 19px ${sans}`, '#fff'); x.textAlign = 'left'; put(o.n, X + 44, y + 23, `500 29px ${ser}`, '#173a56'); let Y = y + 62; o.q.forEach(t => { put(t, X, Y, `400 21px ${sans}`, '#40596c'); Y += 28; }); Y += 4; o.a.forEach(t => { put(t, X, Y, `600 24px ${sans}`, '#173a56'); Y += 32; }); Y += 3; o.p.forEach(t => { put(t, X, Y, `italic 400 25px ${ser}`, r.c); Y += 33; }); y += hOf(o); }); });
  put('Built Without a Blueprint / Shazmeen Shaikh', 80, h - 48, `400 21px ${sans}`, '#40596c');
  return { r, blob: await new Promise(k => c.toBlob(k, 'image/png')) };
};
let url = '';
const showPng = async () => {
  const m = $('#bpm'); m.textContent = 'Drawing it now…';
  try { const { r, blob } = await png(), d = $('#bpdlg'); if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(blob); d.innerHTML = `<div class="row"><a class="btn" href="${url}" download="${r.n.toLowerCase().replaceAll(' ', '-')}.png">Save the picture</a><button class="btn o" type="button" data-shut>Close</button></div><p class="tiny">If nothing saves, press and hold the picture, or right-click it.</p><img src="${url}" alt="${r.n}: your house with your seven answers and prompts">`; d.showModal(); m.textContent = 'Your drawing is ready.'; }
  catch { m.textContent = 'The picture couldn’t be made in this browser. A screenshot works too.'; }
};
const share = async () => {
  const t = line(), m = $('#bpm');
  try { if (navigator.share) return void await navigator.share({ title: TITLE, text: t }); } catch (e) { if (e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(t); m.textContent = 'Copied: ' + t; } catch { m.textContent = 'Copy this: ' + t; }
};

root.addEventListener('click', e => {
  const b = e.target.closest('button,.pt'); if (!b || busy) return; const d = b.dataset;
  if ('go' in d) { S.view = 'ask'; draw(false, true); }
  else if (d.o) {
    const isNew = S.a[S.at] === null; S.a[S.at] = +d.o; root.querySelectorAll('.opts button').forEach(o => o.setAttribute('aria-pressed', o === b)); busy = true;
    setTimeout(() => { busy = false; if (S.back) S.view = 'list'; else if (S.at === 11) S.view = 'done'; else S.at++; draw(isNew, true); }, still ? 0 : 240);
  }
  else if ('prev' in d) { if (S.at) S.at--; else S.view = 'intro'; draw(false, true); }
  else if ('next' in d) { if (S.at === 11) S.view = 'done'; else S.at++; draw(false, true); }
  else if ('list' in d) { S.view = 'list'; draw(false, true); }
  else if (d.edit) { S.back = true; S.at = +d.edit; S.view = 'ask'; draw(false, true); }
  else if ('result' in d) { S.back = false; S.view = 'done'; draw(false, true); }
  else if ('open' in d) { S.open = true; S.pt = 0; draw(false, '#bph'); $('#plan2').scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); }
  else if (d.pt) setPt(+d.pt);
  else if ('png' in d) showPng(); else if ('share' in d) share();
  else if ('again' in d) { S = fresh(); draw(false, false); scrollTo({ top: 0, behavior: 'instant' }); }
});
$('#bpdlg').addEventListener('click', e => { if (e.target.closest('[data-shut]') || e.target === e.currentTarget) e.currentTarget.close(); });
draw();
}
