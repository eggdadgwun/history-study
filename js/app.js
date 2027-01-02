/* OntaLab 역사 스터디 */
(function () {
  'use strict';
  const HS = window.HS, app = document.getElementById('app'), KEY = 'historystudy.v1';
  const GRADES = [7, 8, 10, 11, 12];
  const fresh = () => ({ read: {}, best: {}, wrong: {}, notes: {}, exams: [], xp: 0, days: {} });
  let db;
  try { db = JSON.parse(localStorage.getItem(KEY)); } catch (e) { db = null; }
  if (!db || !db.users) db = { lang: 'ko', cur: 0, grade: 7, users: [fresh(), fresh(), fresh()] };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* 저장 불가 */ } };
  const me = () => db.users[db.cur];
  const T = (ko, en) => (db.lang === 'en' ? en : ko);
  const P = pair => pair[db.lang === 'en' ? 1 : 0];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const unit = id => HS.units.find(u => u.id === id);
  const today = () => new Date().toDateString();
  const gain = n => { me().xp += n; me().days[today()] = true; };
  const stars = u => { const b = me().best[u.id] || 0; return [60, 80, 100].map(v => '<b class="' + (b >= v ? 'on' : '') + '">★</b>').join(''); };
  const parts = u => u.book ? u.book.lessons.length : u.stories.length;
  const done = u => me().read[(u.book ? 'b:' : '') + u.id] || [];
  const progress = u => { const r = done(u).length / parts(u); return Math.round(r * 50 + ((me().best[u.id] || 0) / 100) * 50); };
  const hush = () => HS.tts.stop();
  const hero = msg => '<section class="hero"><img class="pal" src="img/logo.svg" alt=""><div><div class="bubble">' + msg + '</div><div class="chips"><span>⭐ Lv.' + (Math.floor(me().xp / 200) + 1) + '</span><span>✨ ' + me().xp + ' XP</span><span>📅 ' + Object.keys(me().days).length + T('일 공부', ' study days') + '</span></div></div></section>';
  const gradeTabs = () => '<div class="tabs">' + GRADES.map(g => '<button data-grade="' + g + '" class="' + (g === db.grade ? 'on' : '') + '">' + T(g + '학년', 'Grade ' + g) + '</button>').join('') + '</div>';
  const onGrade = again => app.querySelectorAll('[data-grade]').forEach(b => b.onclick = () => { db.grade = Number(b.dataset.grade); save(); again(); });

  function header() {
    document.documentElement.lang = db.lang;
    document.getElementById('brand').innerHTML = '<img class="logo" src="img/logo.svg" alt="">OntaLab <span class="subj">' + T('역사', 'History') + '</span>';
    const sel = document.getElementById('user');
    sel.innerHTML = db.users.map((u, i) => '<option value="' + i + '">' + T('학생 ', 'Student ') + (i + 1) + '</option>').join('');
    sel.value = db.cur;
    sel.onchange = () => { db.cur = Number(sel.value); save(); route(); };
    const lang = document.getElementById('lang');
    lang.textContent = db.lang === 'ko' ? 'EN' : '한국어';
    lang.onclick = () => { db.lang = db.lang === 'ko' ? 'en' : 'ko'; save(); route(); };
    const tab = location.hash.split('/')[1] || '';
    document.getElementById('nav').innerHTML = [['', '🏠', T('홈', 'Home')], ['exam', '📝', T('시험', 'Test')], ['wrong', '🔁', T('오답노트', 'Review')], ['log', '🏆', T('마이페이지', 'My page')]]
      .map(([h, i, n]) => '<a href="#/' + h + '" class="' + (tab === h || (h === '' && tab === 'unit') ? 'on' : '') + '"><i>' + i + '</i>' + n + '</a>').join('');
  }

  function home() {
    const list = HS.units.filter(u => u.grade === db.grade);
    const courses = [...new Set(list.map(u => P(u.course)))];
    app.innerHTML = hero(T('안녕! 오늘은 어느 시대로 여행할까?', 'Hi! Which time shall we visit today?')) + gradeTabs() +
      '<p class="muted small">' + T('9학년은 온타리오 교육과정에 필수 역사 과목이 없어요(9학년은 지리). 그래서 7·8·10·11·12학년만 있어요.', 'Ontario has no compulsory history course in Grade 9 (it is geography), so this app covers Grades 7, 8, 10, 11 and 12.') +
      (db.grade >= 11 ? ' ' + T('11·12학년 역사는 선택 과목이고, 학교마다 여는 과목이 다를 수 있어요.', 'Grade 11 and 12 history courses are electives; offerings vary by school.') : '') + '</p>' +
      courses.map(c => '<h3 class="ribbon">' + esc(c) + '</h3><div class="units">' + list.filter(u => P(u.course) === c).map((u, i) =>
        '<a class="unit" href="#/unit/' + u.id + '"><em>' + String(i + 1).padStart(2, '0') + '</em><span class="emoji">' + u.icon + '</span><strong>' + esc(P(u.title)) + '</strong><span class="ca">' + esc(u.when) + '</span><span class="stars">' + stars(u) + '</span><span class="bar"><i style="width:' + progress(u) + '%"></i></span></a>').join('') + '</div>').join('');
    onGrade(home);
  }

  /* '■ 소제목' 줄은 제목으로 */
  const prose = text => text.split('\n\n').map(block => {
    const m = block.match(/^■ (.*)(?:\n([\s\S]*))?$/);
    return m ? '<h4>' + esc(m[1]) + '</h4>' + (m[2] ? '<p>' + esc(m[2]) + '</p>' : '') : '<p>' + esc(block) + '</p>';
  }).join('');

  function unitPage(id, tab, sub) {
    const u = unit(id);
    if (!u) return home();
    db.grade = u.grade;
    const tabs = [['story', u.book ? T('📖 본문', '📖 Lessons') : T('📖 이야기', '📖 Stories')], ['map', T('🧠 마인드맵', '🧠 Mind map')], ['key', T('🗺️ 핵심', '🗺️ Key ideas')], ['quiz', T('✏️ 퀴즈', '✏️ Quiz')], ['think', T('💭 생각', '💭 Think')]];
    app.innerHTML = '<a class="back" href="#/">← ' + T('단원 목록', 'All units') + '</a><div class="unithead"><span class="emoji big">' + u.icon + '</span><div><h2>' + esc(P(u.title)) + '</h2><span class="ca">' + esc(P(u.course)) + ' · ' + esc(u.when) + '</span></div></div><p>' + esc(P(u.intro)) + '</p><div class="tabs utabs">' +
      tabs.map(([k, n]) => '<button data-tab="' + k + '" class="' + (k === tab ? 'on' : '') + '">' + n + '</button>').join('') + '</div><div id="body"></div>';
    app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { location.hash = '#/unit/' + id + '/' + b.dataset.tab; });
    const body = document.getElementById('body');
    if (tab === 'map') {
      const draw = hide => {
        body.innerHTML = '<button id="mmhide" aria-pressed="' + hide + '">' + (hide ? T('👀 예시 모두 보기', '👀 Show all examples') : T('🙈 예시 가리고 떠올리기', '🙈 Hide examples and recall')) + '</button>' + HS.mindmap(u, db.lang === 'en' ? 1 : 0, hide);
        const b = body.querySelector('#mmhide');
        b.onclick = () => { draw(!hide); body.querySelector('#mmhide').focus(); };
        body.querySelectorAll('[data-ex]').forEach(x => x.onclick = () => { x.textContent = x.dataset.ex; x.classList.add('show'); });
      };
      draw(false);
    } else if (u.book && tab === 'key') {
      body.innerHTML = HS.summary(u, db.lang === 'en' ? 1 : 0);
    } else if (u.book && tab === 'story') {
      lessonPage(u, body, Math.min(Math.max(Number(sub) || 1, 1), u.book.lessons.length) - 1);
    } else if (tab === 'key') {
      const x = u.text, en = db.lang === 'en' ? 1 : 0, cells = s => { const c = s.split('|'); return [c[en], c[2 + en]]; };
      body.innerHTML = x.sec.map(s => '<div class="card sec"><h3>' + esc(s[en]) + '</h3><p>' + esc(s[2 + en]) + '</p></div>').join('') +
        '<div class="card"><h3>' + T('연표: 무슨 일이, 왜 중요했나', 'Timeline: what happened and why it mattered') + '</h3><ul class="timeline">' + u.timeline.map((r, i) => '<li><b>' + esc(r[0]) + '</b> <strong>' + esc(r[1 + en]) + '</strong><span>' + esc(x.tl[i].split('|')[en]) + '</span></li>').join('') + '</ul></div>' +
        '<div class="card"><h3>' + T('주요 인물', 'Key people') + '</h3><dl>' + x.who.map(s => { const c = s.split('|'); return '<dt>' + esc(c[en]) + '</dt><dd>' + esc(c[2 + en]) + '</dd>'; }).join('') + '</dl></div>' +
        '<div class="card"><h3>' + T('꼭 알아야 할 용어', 'Key terms') + '</h3><dl>' + x.words.map(s => { const [n, d] = cells(s); return '<dt>' + esc(n) + (en ? '' : ' <small>' + esc(s.split('|')[1]) + '</small>') + '</dt><dd>' + esc(d) + '</dd>'; }).join('') + '</dl></div>' +
        '<div class="card"><h3>' + T('한눈에 정리', 'In short') + '</h3><ul>' + u.key.map(k => '<li>' + esc(P(k)) + '</li>').join('') + '</ul></div>';
    } else if (tab === 'quiz') {
      play(body, u.quiz.map((_, i) => HS.question(u, i, db.lang)), score => { me().best[u.id] = Math.max(me().best[u.id] || 0, score); }, () => unitPage(id, tab));
    } else if (tab === 'think') {
      body.innerHTML = '<div class="card"><p class="q">' + esc(P(u.think)) + '</p><textarea id="note" rows="8" aria-label="' + T('내 생각', 'My answer') + '" placeholder="' + T('정답은 없어요. 네 생각과 이유를 적어 보세요.', 'No single right answer. Write what you think and why.') + '"></textarea><p class="muted small">' + T('자동으로 이 브라우저에만 저장돼요.', 'Saved automatically, in this browser only.') + '</p>' + (HS.marking.get().key ? '<div class="ai"><button class="primary" id="aithink">✨ ' + T('AI 의견 받기', 'Get AI feedback') + '</button><small>' + T('문제와 내 글이 Anthropic의 Claude(AI)로 보내져요. 이름 같은 개인정보는 쓰지 마세요. AI는 틀릴 수 있어요.', 'Your question and writing are sent to Claude, an AI made by Anthropic. Leave out your name and other personal details. AI can be wrong.') + '</small><div class="aitext" id="aiout" role="status"></div></div>' : '') + (HS.marking.get().paste ? '<div id="paste">' + HS.aiButton(db.lang === 'en' ? 1 : 0, T('Gemini에 붙여넣어 의견 받기', 'Get feedback by pasting into Gemini')) + '</div>' : '') + '</div>';
      const note = document.getElementById('note');
      note.value = me().notes[u.id] || '';
      note.oninput = () => { me().notes[u.id] = note.value; save(); };
      const go = body.querySelector('#aithink'), paste = body.querySelector('#paste');
      if (go) go.onclick = async () => {
        const out = body.querySelector('#aiout'), l = db.lang === 'en' ? 1 : 0, mine = note.value.trim();
        if (!mine) { out.textContent = T('먼저 답을 써 주세요.', 'Write your answer first.'); return; }
        go.disabled = true;
        out.textContent = T('⏳ AI가 읽고 있어요. 1분쯤 걸릴 수 있어요.', '⏳ The AI is reading. This can take about a minute.');
        try { out.textContent = await HS.aiThink(u, mine, l); } catch (e) { out.textContent = HS.aiError(e, l); }
        go.disabled = false;
      };
      if (paste) HS.aiBind(paste, db.lang === 'en' ? 1 : 0, () => note.value, mine => HS.thinkPrompt(u, mine, db.lang === 'en' ? 1 : 0), T('의견을 보고 글을 고쳐 보세요.', 'Then use the feedback to improve your writing.'));
    } else {
      const read = me().read[u.id] || [];
      body.innerHTML = u.stories.map((s, i) => '<details class="card story"><summary><span class="num">' + (i + 1) + '</span>' + esc(s[db.lang === 'en' ? 1 : 0]) + (read.includes(i) ? ' ✅' : '') + '</summary>' +
        HS.picture(u.id, i, esc(s[db.lang === 'en' ? 1 : 0])) + prose(s[db.lang === 'en' ? 3 : 2]) +
        '<button data-say="' + i + '">🔊 ' + T('읽어 주기', 'Read aloud') + '</button> <button data-done="' + i + '" class="primary">' + T('다 읽었어요 +10', 'I read it +10') + '</button></details>').join('');
      body.querySelectorAll('[data-done]').forEach(b => b.onclick = () => {
        const i = Number(b.dataset.done), r = me().read[u.id] || (me().read[u.id] = []);
        if (!r.includes(i)) { r.push(i); gain(10); save(); }
        const box = b.closest('details'), sum = box.querySelector('summary');
        if (!sum.textContent.includes('✅')) sum.append(' ✅');
        box.open = false;
      });
      body.querySelectorAll('[data-say]').forEach(b => b.onclick = () => {
        const s = u.stories[Number(b.dataset.say)];
        HS.tts.play(P([s[0] + '. ' + s[2], s[1] + '. ' + s[3]]), db.lang === 'en', b);
      });
    }
  }

  function lessonPage(u, body, i) {
    const en = db.lang === 'en' ? 1 : 0, b = u.book, key = 'b:' + u.id, go = n => '#/unit/' + u.id + '/story/' + (n + 1);
    body.innerHTML = (i === 0 ? '<div class="card book">' + (HS.scenesOf(u, 0).length ? HS.artFigure(HS.scenesOf(u, 0)[0], en) : HS.figure(b.cover, b.coverCap[en])) + '<p class="big">❓ ' + esc(b.question[en]) + '</p><h3>🎯 ' + T('학습 목표', 'Learning goals') + '</h3><ul>' + b.goals.map(g => '<li>' + esc(g[en]) + '</li>').join('') + '</ul></div>' : '') +
      '<div class="lessons">' + b.lessons.map((l, n) => '<a href="' + go(n) + '" class="' + (n === i ? 'on' : '') + '"><b>' + (n + 1) + (done(u).includes(n) ? ' ✅' : '') + '</b>' + esc(l.title[en]) + '</a>').join('') + '</div>' +
      '<article class="card book" id="lesson"><h2>' + (i + 1) + '. ' + esc(b.lessons[i].title[en]) + '</h2><button id="say">🔊 ' + T('읽어 주기', 'Read aloud') + '</button> <select id="voice" aria-label="' + T('읽어 주는 목소리', 'Reading voice') + '" hidden></select>' + HS.lesson(u, i, en) +
      '<button class="primary wide" id="read">' + T('다 읽었어요 +10', 'I read it +10') + (i + 1 < b.lessons.length ? T(' → 다음 과', ' → next lesson') : T(' → 퀴즈 풀기', ' → quiz')) + '</button></article>';
    body.querySelector('#read').onclick = () => {
      const r = me().read[key] || (me().read[key] = []);
      if (!r.includes(i)) { r.push(i); gain(10); save(); }
      location.hash = i + 1 < b.lessons.length ? go(i + 1) : '#/unit/' + u.id + '/quiz';
    };
    body.querySelector('#say').onclick = e => HS.tts.play(HS.lessonText(u, i, en), !!en, e.currentTarget);
    HS.tts.picker(body.querySelector('#voice'), !!en);
  }

  /* 문제 한 개씩 풀기. finish(점수%) 는 끝났을 때 한 번 호출 */
  function play(box, qs, finish, again) {
    let n = 0, right = 0;
    const show = () => {
      const q = qs[n];
      box.innerHTML = '<div class="card"><div class="top"><span>' + (n + 1) + ' / ' + qs.length + '</span><span>⭕ ' + right + '</span></div><p class="q">' + esc(q.q) + '</p>' +
        q.choices.map((c, i) => '<button class="wide choice" data-i="' + i + '">' + esc(c) + '</button>').join('') + '<div id="why" aria-live="polite"></div></div>';
      box.querySelectorAll('.choice').forEach(b => b.onclick = () => {
        const pick = Number(b.dataset.i), ok = pick === q.answer, key = q.unit + ':' + q.i;
        box.querySelectorAll('.choice').forEach((c, i) => { c.disabled = true; if (i === q.answer) c.classList.add('good'); else if (i === pick) c.classList.add('bad'); });
        if (ok) { right++; gain(10); delete me().wrong[key]; } else { gain(2); me().wrong[key] = true; }
        save();
        document.getElementById('why').innerHTML = '<p class="ex">' + (ok ? T('정답! ', 'Correct! ') : T('아쉬워요. ', 'Not quite. ')) + esc(q.why) + '</p><button class="primary wide" id="next">' + (n + 1 < qs.length ? T('다음', 'Next') : T('결과 보기', 'See result')) + '</button>';
        document.getElementById('next').onclick = () => { n++; if (n < qs.length) show(); else end(); };
      });
    };
    const end = () => {
      const score = Math.round(right / qs.length * 100);
      finish(score);
      save();
      box.innerHTML = '<div class="card center"><h2>' + (score >= 80 ? '🎉' : '💪') + ' ' + score + T('점', '%') + '</h2><p>' + right + ' / ' + qs.length + '</p><button class="primary" id="again">' + T('다시 하기', 'Try again') + '</button></div>';
      document.getElementById('again').onclick = again;
    };
    show();
  }

  const KIND = { u: ['단원평가', 'Unit test'], m: ['중간고사', 'Midterm'], f: ['기말고사', 'Final exam'] };
  const roundName = r => r[0] === 'r' ? T('랜덤', 'Random') : T(r + '회', 'Form ' + r);
  const rounds = (type, id) => '<div class="tabs">' + ['1', '2', '3', 'r'].map(r => '<button data-go="' + type + '/' + id + '/' + r + '">' + (r === 'r' ? '🎲 ' : '') + roundName(r) + '</button>').join('') + '</div>';
  let sheet = null, view = null;

  function examList() {
    const list = HS.units.filter(u => u.grade === db.grade), mine = me().exams.filter(e => e.grade === db.grade).slice(-8).reverse();
    const courses = [...new Set(list.map(u => u.course[0]))].map(c => list.filter(u => u.course[0] === c));
    app.innerHTML = '<h2>📝 ' + T('시험', 'Tests') + '</h2>' + gradeTabs() +
      '<p class="muted small">' + (db.grade >= 10 ? T('온타리오 고등학교 성적은 보통 학기 중 평가 70% + 마지막 평가 30% 로 정해져요. 아래는 준비용 연습 시험이에요.', 'Ontario high school marks are usually 70% term work and 30% final evaluation. These are practice papers.') : T('7·8학년은 공식 중간·기말고사가 없어요. 아래는 실력을 확인하는 연습 시험이에요.', 'Grades 7 and 8 have no official midterms or finals. These are practice papers.')) + ' ' + T('학교의 실제 시험과는 다를 수 있어요.', 'Your school’s tests may differ.') + '</p>' +
      courses.map(us => '<h3 class="ribbon">' + esc(P(us[0].course)) + '</h3><div class="card"><h3>📘 ' + T('중간고사', 'Midterm') + ' <small class="muted">' + T('앞 두 단원', 'first two units') + '</small></h3>' + rounds('m', us[0].id) + '<h3>📕 ' + T('기말고사', 'Final exam') + ' <small class="muted">' + T('전 범위', 'all units') + '</small></h3>' + rounds('f', us[0].id) + '</div>' +
        '<div class="card"><h3>📗 ' + T('단원평가', 'Unit tests') + '</h3>' + us.map(u => '<p><b>' + u.icon + ' ' + esc(P(u.title)) + '</b></p>' + rounds('u', u.id)).join('') + '</div>').join('') +
      (mine.length ? '<div class="card"><h3>' + T('최근 점수', 'Recent scores') + '</h3>' + mine.map(examLine).join('') + '</div>' : '');
    onGrade(examList);
    app.querySelectorAll('[data-go]').forEach(b => b.onclick = () => {
      let [type, id, r] = b.dataset.go.split('/');
      if (r === 'r') r = 'r' + Math.floor(Math.random() * 1e6);
      sheet = null;
      location.hash = '#/exam/' + type + '/' + id + '/' + r;
    });
  }
  /* 지금 점수와 다른 단계만: 앱 1차, AI */
  const steps = e => [[T('앱 1차 ', 'app’s first mark '), e.first], [T('AI 채점 ', 'AI mark '), e.ai]].filter(([, v]) => v !== undefined && (v !== e.score || (e.ai !== undefined && e.ai !== e.first))).map(([n, v]) => n + v + '%').join(' · ');
  const examLine = e => '<p>' + esc(e.date) + (e.name ? ' · ' + esc(P(e.name)) : '') + ' · <b>' + e.score + '%</b> (' + T('수준 ', 'Level ') + HS.level(e.score) + ')' + (steps(e) ? ' · ' + steps(e) : '') + '</p>';

  const autoNote = m => !m.ok ? T('앱: 표현을 찾지 못함', 'App: wording not found') : T('앱: “', 'App found “') + esc(m.found) + T('” 찾음', '”') + (m.soft ? T(' (표현만 본 것이니 꼭 확인)', ' (wording only, please check)') : '');

  function exam(type, id, round) {
    const paper = type && HS.paper(type, id, round || '1');
    if (!paper) return examList();
    const first = paper.units[0], en = db.lang === 'en' ? 1 : 0, key = [type, id, round].join('/');
    db.grade = first.grade;
    if (!sheet || sheet.key !== key || sheet.user !== db.cur) sheet = { key, user: db.cur, mc: {}, ord: {}, wr: {}, ck: {}, auto: [], ai: {}, done: false, rec: null, warned: false };
    const qs = paper.mc.map(([u, i, rnd]) => HS.question(u, i, db.lang, rnd));
    const title = [0, 1].map(l => first.course[l] + ' · ' + (type === 'u' ? first.title[l] + ' ' : '') + KIND[type][l] + ' (' + (round[0] === 'r' ? ['랜덤', 'Random'][l] : [round + '회', 'Form ' + round][l]) + ')');
    const full = [qs.length * 2, paper.ordering.reduce((a, o) => a + o.items.length, 0), paper.written.length * 6];
    const mark = n => '<span class="mk">[' + n + T('점', ' marks') + ']</span>';
    /* 서술형 하나의 채점 칸: 앱 1차 채점, (키가 있으면) AI 채점, (끄지 않았으면) 붙여넣기 */
    const marking = n => {
      const w = paper.written[n][1], ai = sheet.ai[n], got = ai && ai.data, set = HS.marking.get();
      return '<div class="ans"><b>' + T('앱 1차 채점 ', 'First mark by the app: ') + sheet.auto[n].filter(m => m.ok).length * 2 + ' / 6' + (got ? ' · ' + T('AI 채점 ', 'AI mark: ') + got.points.filter(p => p.met).length * 2 + ' / 6' : '') + '</b><small>' +
        (got ? T('표시는 AI 채점대로 바꿨어요. 틀린 표시는 고치세요 (각 2점).', 'The ticks now follow the AI mark. Correct any that are wrong (2 marks each).') : T('앱은 기준마다 필요한 표현이 있는지만 찾아요. 다르게 쓴 답은 놓칠 수 있으니, 틀린 표시는 고치세요 (각 2점).', 'The app only looks for the wording each point needs, so it can miss answers put differently. Correct any tick that is wrong (2 marks each).')) + '</small>' +
        w[2 + en].split(';').map((pt, k) => '<label class="pt"><input type="checkbox" data-c="' + n + '-' + k + '"' + (sheet.ck[n + '-' + k] ? ' checked' : '') + '><span>' + esc(pt) + '<small>' + autoNote(sheet.auto[n][k]) + (got ? '<br>AI: ' + (got.points[k].met ? '✔ ' : '✘ ') + esc(got.points[k].reason) : '') + '</small></span></label>').join('') +
        '<small>' + T('모범 답안', 'Sample answer') + '</small>' + esc(w[4 + en]) + '</div>' + (set.key || ai ? aiBox(n, ai) : '') +
        (set.paste ? '<div data-paste>' + (!got && (sheet.wr[n] || '').trim() && sheet.auto[n].some(m => !m.ok || m.soft) ? '<p class="small">' + T('앱이 확신하기 어려운 기준이 있어요. 점수가 맞는지 Gemini로 한 번 더 확인해 보세요.', 'The app is unsure about some points. Use Gemini to double-check this mark.') + '</p>' : '') + HS.aiButton(en, T('Gemini에 붙여넣어 채점 받기', 'Get marks by pasting into Gemini')) + '</div>' : '');
    };
    const AREA = [T('지식·이해', 'Knowledge and understanding'), T('사고', 'Thinking'), T('의사소통', 'Communication'), T('적용', 'Application')];
    const lvl = v => v === 'not_assessed' ? T('평가하지 않음', 'Not assessed') : T('수준 ', 'Level ') + v;
    const aiBox = (n, ai) => {
      const d = ai && ai.data, again = '<button data-aigo>✨ ' + (ai ? T('AI 채점 다시 받기', 'Mark again with AI') : T('AI 채점 받기', 'Mark with AI')) + '</button>';
      return '<div class="ai aimark" role="status">' + (ai && ai.wait ? '<p>⏳ ' + T('AI가 채점하고 있어요. 1분쯤 걸릴 수 있어요.', 'The AI is marking. This can take about a minute.') + '</p>' :
        (ai && ai.err ? '<p>' + esc(HS.aiError(ai.err, en)) + '</p>' : '') + (d ? '<b>✨ ' + T('AI 채점: 종합 ', 'AI mark, overall: ') + lvl(d.overall) + '</b><dl>' + d.areas.map((a, i) => '<dt>' + AREA[i] + ' · ' + lvl(a.level) + '</dt><dd>' + esc(a.reason) + '</dd>').join('') + '<dt>' + T('잘한 점', 'Done well') + '</dt><dd>' + esc(d.strengths) + '</dd><dt>' + T('고칠 점', 'To improve') + '</dt><dd>' + esc(d.improve) + '</dd><dt>' + T('이렇게 써 볼 수 있어요', 'You could write') + '</dt><dd>' + esc(d.example) + '</dd></dl>' :
        '') + (HS.marking.get().key ? again : '')) +
        '<small>' + T('Anthropic의 Claude(AI)가 OCDSB 학교가 쓰는 온타리오 성취 기준으로 채점해요. AI는 틀릴 수 있고, 학교 성적이 아니에요.', 'Marked by Claude, an AI made by Anthropic, using the Ontario achievement chart that OCDSB schools use. AI can be wrong, and this is not a school mark.') + '</small></div>';
    };
    app.innerHTML = '<a class="back" href="#/exam">← ' + T('시험 목록', 'All tests') + '</a><div class="actions"><button id="print">🖨️ ' + T('인쇄하기', 'Print') + '</button></div><div class="paper' + (sheet.done ? ' marked' : '') + '" lang="' + db.lang + '">' +
      '<div class="xh"><div><h2>' + esc(title[en]) + '</h2><p>' + T('총점 ', 'Total: ') + (full[0] + full[1] + full[2]) + T('점', ' marks') + '</p></div><p class="nm">' + T('이름', 'Name') + ' <u>&emsp;&emsp;&emsp;&emsp;</u></p></div><div id="result"></div>' +
      '<div class="part">A. ' + T('객관식', 'Multiple choice') + ' ' + mark(full[0]) + '</div><p class="dir">' + T('알맞은 답 하나를 고르세요.', 'Choose one answer.') + '</p>' +
      qs.map((q, n) => '<div class="pq"><p class="stem">' + (n + 1) + '. ' + esc(q.q) + '</p><div class="opts">' + q.choices.map((c, i) => '<button data-q="' + n + '" data-i="' + i + '" class="' + (sheet.mc[n] === i ? 'sel ' : '') + (sheet.done && i === q.answer ? 'right' : sheet.done && sheet.mc[n] === i ? 'miss' : '') + '"><em>' + 'ABCD'[i] + '</em><span>' + esc(c) + '</span></button>').join('') + '</div>' + (sheet.done ? '<div class="ans">' + (sheet.mc[n] === q.answer ? '⭕ ' : '❌ ') + esc(q.why) + '</div>' : '') + '</div>').join('') +
      '<div class="part">B. ' + T('일어난 순서', 'Chronology') + ' ' + mark(full[1]) + '</div><p class="dir">' + T('먼저 일어난 일부터 1, 2, 3, 4를 고르세요.', 'Number the events from earliest (1) to latest.') + '</p>' +
      paper.ordering.map((o, n) => '<div class="pq ord"><p class="stem">' + (qs.length + n + 1) + '. ' + esc(P(o.unit.title)) + '</p>' + o.items.map((t, k) => '<label><select data-o="' + n + '-' + k + '"><option value="">–</option>' + o.items.map((_, v) => '<option' + (sheet.ord[n + '-' + k] === String(v + 1) ? ' selected' : '') + '>' + (v + 1) + '</option>').join('') + '</select> <span>' + esc(o.unit.timeline[t][1 + en]) + '</span></label>' + (sheet.done ? '<div class="ans">' + (Number(sheet.ord[n + '-' + k]) === o.sorted.indexOf(t) + 1 ? '⭕ ' : '❌ ') + (o.sorted.indexOf(t) + 1) + ' (' + esc(o.unit.timeline[t][0]) + ')</div>' : '')).join('') + '</div>').join('') +
      '<div class="part">C. ' + T('서술형', 'Written answers') + ' ' + mark(full[2]) + '</div><p class="dir">' + T('근거를 들어 문장으로 쓰세요. 제출하면 앱이 기준에 맞춰 1차 점수를 매겨요.', 'Answer in sentences with evidence. When you submit, the app gives a first mark using the criteria.') + '</p>' +
      paper.written.map(([u, w], n) => '<div class="pq"><p class="stem">' + (qs.length + paper.ordering.length + n + 1) + '. ' + esc(w[en]) + ' ' + mark(6) + '</p><textarea data-w="' + n + '" rows="6" aria-label="' + T('답', 'Answer') + '"' + (sheet.done ? ' readonly' : '') + '>' + esc(sheet.wr[n] || '') + '</textarea>' +
        (sheet.done ? '<div data-mark="' + n + '">' + marking(n) + '</div>' : '') + '</div>').join('') +
      '<p class="end">— ' + T('끝', 'End') + ' —</p></div><div class="actions">' + (sheet.done ? '<button id="redo">' + T('다시 풀기', 'Start again') + '</button>' : '<p id="warn" class="muted" aria-live="polite"></p><button class="primary wide" id="submit">' + T('제출하고 채점하기', 'Submit and mark') + '</button>') + '</div>';

    /* ck: 기준마다 표시했는지. 학생이 고친 표시, 앱 1차, AI 채점을 같은 방법으로 셈한다 */
    const score = (s = sheet, ck = (n, k) => s.ck[n + '-' + k]) => {
      const a = qs.reduce((t, q, n) => t + (s.mc[n] === q.answer ? 2 : 0), 0);
      const b = paper.ordering.reduce((t, o, n) => t + o.items.filter((x, k) => Number(s.ord[n + '-' + k]) === o.sorted.indexOf(x) + 1).length, 0);
      const c = paper.written.reduce((t, _, n) => t + [0, 1, 2].filter(k => ck(n, k)).length * 2, 0);
      return { got: [a, b, c], pct: Math.round((a + b + c) / (full[0] + full[1] + full[2]) * 100) };
    };
    const result = () => {
      const out = document.getElementById('result');
      if (!sheet.done || !out) return;
      const s = score(), lv = HS.level(s.pct);
      sheet.rec.score = s.pct; save();
      out.innerHTML = '<table class="lvt"><tr><th>' + T('영역', 'Category') + '</th><th>' + T('점수', 'Marks') + '</th></tr>' + [T('지식·이해 (객관식)', 'Knowledge (multiple choice)'), T('시간 순서', 'Chronology'), T('사고·표현 (서술형)', 'Thinking and communication (written)')].map((nm, i) => '<tr><td>' + nm + '</td><td>' + s.got[i] + ' / ' + full[i] + '</td></tr>').join('') + '<tr><td><b>' + T('합계', 'Total') + '</b></td><td><b>' + s.pct + '% · ' + T('수준 ', 'Level ') + lv + '</b></td></tr></table>' + (steps(sheet.rec) ? '<p class="small">' + steps(sheet.rec) + '</p>' : '') + '<p class="muted small">' + T('온타리오 기준: 80~100 수준 4, 70~79 수준 3(기준 도달), 60~69 수준 2, 50~59 수준 1, 50 미만 R. 서술형은 먼저 앱이 채점하고, AI 채점을 받거나 아래에서 표시를 고치면 합계가 바뀌어요.', 'Ontario levels: 80-100 L4, 70-79 L3 (provincial standard), 60-69 L2, 50-59 L1, below 50 R. The app marks written answers first; the total updates with an AI mark or if you change the ticks.') + '</p>';
    };
    result();
    app.querySelector('#print').onclick = () => window.print();
    app.querySelectorAll('[data-q]').forEach(b => b.onclick = () => {
      if (sheet.done) return;
      sheet.mc[b.dataset.q] = Number(b.dataset.i);
      b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('sel', x === b));
    });
    app.querySelectorAll('[data-o]').forEach(el => { el.disabled = sheet.done; el.onchange = () => { sheet.ord[el.dataset.o] = el.value; }; });
    app.querySelectorAll('[data-w]').forEach(el => el.oninput = () => { sheet.wr[el.dataset.w] = el.value; });
    const bindMark = el => {
      const n = Number(el.dataset.mark), [u, w] = paper.written[n], go = el.querySelector('[data-aigo]'), paste = el.querySelector('[data-paste]');
      el.querySelectorAll('[data-c]').forEach(c => c.onchange = () => { sheet.ck[c.dataset.c] = c.checked; result(); });
      if (go) go.onclick = () => aiMark(n);
      if (paste) HS.aiBind(paste, en, () => sheet.wr[n] || '', mine => HS.markPrompt(u, w, mine, en), T('성취 수준을 읽고, "내용 확인" 결과가 위의 표시와 다르면 고치세요.', 'Read your levels. If the checklist result differs from the ticks above, correct them.'));
    };
    const redraw = n => { const el = app.querySelector('[data-mark="' + n + '"]'); if (el) { el.innerHTML = marking(n); bindMark(el); } result(); };
    app.querySelectorAll('[data-mark]').forEach(bindMark);
    /* 지금 화면을 다시 그리는 함수. AI 답은 화면을 옮기거나 언어를 바꾼 뒤에 올 수도 있다 */
    view = { sheet, redraw };
    const aiMark = async n => {
      const s = sheet, mine = (s.wr[n] || '').trim(), [u, w] = paper.written[n], show = () => { if (view && view.sheet === s && sheet === s) view.redraw(n); };
      if (!mine || (s.ai[n] && s.ai[n].wait)) return;
      const before = s.ai[n] && s.ai[n].data;
      s.ai[n] = { wait: true, data: before };
      show();
      try {
        const data = await HS.aiMark(u, w, mine, en);
        s.ai[n] = { data };
        data.points.forEach((p, k) => { s.ck[n + '-' + k] = p.met; });
        s.rec.ai = score(s, (i, k) => s.ai[i] && s.ai[i].data ? s.ai[i].data.points[k].met : s.auto[i][k].ok).pct;
        s.rec.score = score(s).pct;
        save();
      } catch (err) { s.ai[n] = { err, data: before }; }
      show();
    };
    if (sheet.done) app.querySelector('#redo').onclick = () => { sheet = null; exam(type, id, round); window.scrollTo(0, 0); };
    else app.querySelector('#submit').onclick = () => {
      const blank = qs.filter((_, n) => sheet.mc[n] === undefined).length;
      if (blank && !sheet.warned) { sheet.warned = true; app.querySelector('#warn').textContent = T('아직 안 푼 객관식이 ' + blank + '개 있어요. 그래도 내려면 한 번 더 누르세요.', blank + ' multiple choice questions are blank. Press again to submit anyway.'); return; }
      qs.forEach((q, n) => { const k = q.unit + ':' + q.i; if (sheet.mc[n] === q.answer) delete me().wrong[k]; else me().wrong[k] = true; });
      sheet.done = true;
      sheet.auto = paper.written.map(([u, w], n) => HS.firstMark(u, u.written.indexOf(w), sheet.wr[n]));
      sheet.auto.forEach((list, n) => list.forEach((m, k) => { sheet.ck[n + '-' + k] = m.ok; }));
      sheet.rec = { grade: first.grade, name: title, score: 0, first: score().pct, date: today() };
      me().exams.push(sheet.rec);
      gain(Math.round(score().pct / 2));
      exam(type, id, round);
      window.scrollTo(0, 0);
      if (HS.marking.get().key) paper.written.forEach((_, n) => aiMark(n));
    };
  }

  function wrong() {
    const items = Object.keys(me().wrong).map(k => k.split(':')).map(([id, i]) => [unit(id), Number(i)]).filter(([u, i]) => u && u.quiz[i]);
    app.innerHTML = '<h2>🔁 ' + T('오답노트', 'Review') + '</h2><div id="body"></div>';
    const body = document.getElementById('body');
    if (!items.length) { body.innerHTML = '<div class="card center">' + T('틀린 문제가 없어요. 멋져요!', 'Nothing to review. Nice!') + '</div>'; return; }
    play(body, HS.shuffle(items).slice(0, 10).map(([u, i]) => HS.question(u, i, db.lang)), () => {}, wrong);
  }

  function settingsCard() {
    const set = HS.marking.get();
    return '<div class="card" id="marking"><h3>⚙️ ' + T('서술형 채점 설정 (부모님용)', 'Written answer marking (for parents)') + '</h3>' +
      '<h4>1. ' + T('앱 채점', 'Marking by the app') + '</h4><p>' + T('항상 켜져 있어요. 시험을 제출하면 앱이 기준마다 필요한 표현을 찾아 먼저 점수를 매겨요. 답을 밖으로 보내지 않아요.', 'Always on. When a test is submitted, the app looks for the wording each point needs and gives a first mark. Nothing is sent anywhere.') + '</p>' +
      '<h4>2. ' + T('부모님 API 키로 AI 채점', 'AI marking with a parent’s API key') + '</h4><p>' + (set.key ? '✅ ' + T('켜져 있어요. 저장된 키: ', 'On. Saved key: ') + '<b>…' + esc(set.key.slice(-4)) + '</b>' : T('꺼져 있어요. Claude API 키를 넣으면, 시험을 제출할 때 AI가 서술형을 자동으로 채점해요.', 'Off. With a Claude API key, AI marks written answers automatically when a test is submitted.')) + '</p>' +
      '<ul class="small">' + [
        T('켜면 서술형 문제와 아이가 쓴 답, 아이가 의견을 부탁한 생각 쓰기 글이 미국 회사 Anthropic의 AI인 Claude로 보내져요. 학생 번호와 점수는 보내지 않아요.', 'When on, written questions, your child’s answers, and any Think writing they ask for feedback on are sent to Claude, an AI from the US company Anthropic. The student number and scores are not sent.'),
        T('Anthropic은 이 모델로 보낸 내용을 30일 동안 보관하고, 허락 없이 AI 학습에 쓰지 않는다고 안내해요.', 'Anthropic says content sent to this model is kept for 30 days and is not used for training without permission.'),
        T('키는 이 기기의 이 브라우저에만 저장되고, Anthropic에 요청할 때만 쓰여요. 이 기기를 쓰는 사람이나 같은 주소(' , 'The key is saved only in this browser on this device and is used only for requests to Anthropic. Someone using this device, or another app at the same address (') + esc(location.host || T('이 컴퓨터의 파일', 'files on this computer')) + T(')의 다른 앱은 키를 읽을 수 있으니 여럿이 쓰는 컴퓨터에는 넣지 마세요.', '), could read it, so do not enter it on a shared computer.'),
        T('요금은 키 주인에게 나와요. Claude Console에서 이 앱만 쓰는 키를 따로 만들고 사용 한도를 낮게 정해 두세요.', 'The owner of the key pays. In the Claude Console, make a separate key for this app and set a low spend limit.'),
        T('AI 채점은 틀릴 수 있어요. 아이와 함께 결과를 봐 주세요.', 'AI marking can be wrong. Please look at the results with your child.')
      ].map(x => '<li>' + x + '</li>').join('') + '</ul>' +
      (set.key ? '<button id="keydel">' + T('키 지우고 끄기', 'Remove key and turn off') + '</button>' :
        '<label class="pt"><input type="checkbox" id="keyok"><span>' + T('저는 만 18세 이상의 보호자이고, 위 내용을 읽었으며 아이의 답을 보내는 데 동의해요.', 'I am a parent or guardian aged 18 or over, I have read the above, and I agree to my child’s answers being sent.') + '</span></label>' +
        '<form id="keyform"><input type="password" id="key" autocomplete="off" spellcheck="false" aria-label="' + T('Claude API 키', 'Claude API key') + '" placeholder="sk-ant-..."> <button class="primary">' + T('확인하고 켜기', 'Check and turn on') + '</button></form><p class="small"><a href="https://platform.claude.com/settings/keys" target="_blank" rel="noopener noreferrer">' + T('Claude Console에서 키 만들기', 'Create a key in the Claude Console') + '</a></p>') +
      '<p id="keymsg" role="status"></p>' +
      '<h4>3. ' + T('복사해서 Gemini에 붙여넣기', 'Copy and paste into Gemini') + '</h4><label class="pt"><input type="checkbox" id="pasteon"' + (set.paste ? ' checked' : '') + '><span>' + T('시험과 생각 쓰기에 붙여넣기 버튼 보이기', 'Show the paste button in tests and Think') + '</span></label><p class="muted small">' + T('키와 API 요금이 필요 없어요. 아이가 직접 붙여넣어요. 개인 구글 계정은 보통 만 13세부터 쓸 수 있고, Family Link로 관리하는 계정은 웹에서 쓸 수 없어요.', 'No key or API charge. Your child pastes the text themselves. Personal Google accounts usually need age 13 or older, and accounts managed with Family Link cannot use Gemini on the web.') + '</p></div>';
  }
  function bindSettings() {
    const $ = id => document.getElementById(id), msg = $('keymsg'), lost = T(' 다만 이 브라우저가 저장을 막아서, 창을 닫으면 설정이 사라져요.', ' This browser blocks saving, so the setting is lost when you close it.');
    const redraw = text => { const box = $('marking'); if (!box) return; box.outerHTML = settingsCard(); bindSettings(); $('keymsg').textContent = text; };
    $('pasteon').onchange = e => { const kept = HS.marking.set({ paste: e.target.checked }); msg.textContent = kept ? '' : lost; };
    if ($('keydel')) $('keydel').onclick = () => { const kept = HS.marking.set({ key: '' }); redraw(T('키를 이 기기에서 지웠어요. 키를 완전히 없애려면 Claude Console에서도 지우세요.', 'The key was removed from this device. To disable it completely, delete it in the Claude Console too.') + (kept ? '' : lost)); };
    if ($('keyform')) $('keyform').onsubmit = async e => {
      e.preventDefault();
      const key = $('key').value.trim(), go = e.target.querySelector('button');
      if (!$('keyok').checked) { msg.textContent = T('먼저 위의 동의 칸에 표시해 주세요.', 'Please tick the agreement box first.'); return; }
      if (!/^sk-ant-[\w-]{10,}$/.test(key) || key.startsWith('sk-ant-admin')) { msg.textContent = T('sk-ant-로 시작하는 Claude API 키를 넣어 주세요. 관리자(admin) 키는 쓸 수 없어요.', 'Enter a Claude API key that starts with sk-ant-. Admin keys cannot be used.'); return; }
      go.disabled = true;
      msg.textContent = T('키를 확인하고 있어요…', 'Checking the key…');
      try {
        await HS.checkKey(key);
        const kept = HS.marking.set({ key });
        redraw(T('켰어요. 다음 시험부터 AI가 서술형을 채점해요.', 'Turned on. AI will mark written answers from the next test.') + (kept ? '' : lost));
      } catch (err) { go.disabled = false; msg.textContent = HS.aiError(err, db.lang === 'en' ? 1 : 0); }
    };
  }

  function log() {
    const read = HS.units.reduce((a, u) => a + done(u).length, 0), total = HS.units.reduce((a, u) => a + parts(u), 0);
    app.innerHTML = '<h2>🏆 ' + T('마이페이지', 'My page') + '</h2>' + hero(T('이야기 ', 'Stories read: ') + read + ' / ' + total) +
      GRADES.map(g => '<div class="card"><h3>' + T(g + '학년', 'Grade ' + g) + '</h3>' + HS.units.filter(u => u.grade === g).map(u => '<p><a href="#/unit/' + u.id + '">' + u.icon + ' ' + esc(P(u.title)) + '</a> <span class="stars">' + stars(u) + '</span><span class="bar"><i style="width:' + progress(u) + '%"></i></span></p>').join('') + '</div>').join('') +
      (me().exams.length ? '<div class="card"><h3>📝 ' + T('시험 기록', 'Test history') + '</h3>' + me().exams.slice(-20).reverse().map(examLine).join('') + '</div>' : '') +
      settingsCard() + '<button class="wide" id="reset">' + T('이 학생 기록 지우기', 'Erase this student’s records') + '</button>';
    bindSettings();
    document.getElementById('reset').onclick = () => { if (confirm(T('정말 지울까요? 되돌릴 수 없어요.', 'Erase? This cannot be undone.'))) { db.users[db.cur] = fresh(); save(); route(); } };
  }

  function route() {
    hush();
    header();
    const [, page, id, tab, round] = location.hash.split('/');
    if (page === 'unit') unitPage(id, tab || 'story', round);
    else if (page === 'exam') exam(id, tab, round);
    else ({ wrong, log }[page] || home)();
  }
  window.addEventListener('hashchange', () => { route(); window.scrollTo(0, 0); });
  route();
})();
