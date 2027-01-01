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
  const progress = u => { const r = (me().read[u.id] || []).length / u.stories.length; return Math.round(r * 50 + ((me().best[u.id] || 0) / 100) * 50); };
  const hush = () => { if (window.speechSynthesis) window.speechSynthesis.cancel(); };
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
    document.getElementById('nav').innerHTML = [['', '🏠', T('홈', 'Home')], ['exam', '📝', T('시험', 'Test')], ['wrong', '🔁', T('오답노트', 'Review')], ['log', '🏆', T('내 기록', 'My log')]]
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

  function unitPage(id, tab) {
    const u = unit(id);
    if (!u) return home();
    db.grade = u.grade;
    const tabs = [['story', T('📖 이야기', '📖 Stories')], ['key', T('🗺️ 핵심', '🗺️ Key ideas')], ['quiz', T('✏️ 퀴즈', '✏️ Quiz')], ['think', T('💭 생각', '💭 Think')]];
    app.innerHTML = '<a class="back" href="#/">← ' + T('단원 목록', 'All units') + '</a><div class="unithead"><span class="emoji big">' + u.icon + '</span><div><h2>' + esc(P(u.title)) + '</h2><span class="ca">' + esc(P(u.course)) + ' · ' + esc(u.when) + '</span></div></div><p>' + esc(P(u.intro)) + '</p><div class="tabs">' +
      tabs.map(([k, n]) => '<button data-tab="' + k + '" class="' + (k === tab ? 'on' : '') + '">' + n + '</button>').join('') + '</div><div id="body"></div>';
    app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { location.hash = '#/unit/' + id + '/' + b.dataset.tab; });
    const body = document.getElementById('body');
    if (tab === 'key') {
      body.innerHTML = '<div class="card"><h3>' + T('시간의 길', 'Timeline') + '</h3><ul class="timeline">' + u.timeline.map(r => '<li><b>' + esc(r[0]) + '</b> ' + esc(r[db.lang === 'en' ? 2 : 1]) + '</li>').join('') + '</ul></div><div class="card"><h3>' + T('이것만은 기억해요', 'Worth remembering') + '</h3><ul>' + u.key.map(k => '<li>' + esc(P(k)) + '</li>').join('') + '</ul></div>';
    } else if (tab === 'quiz') {
      play(body, u.quiz.map((_, i) => HS.question(u, i, db.lang)), score => { me().best[u.id] = Math.max(me().best[u.id] || 0, score); }, () => unitPage(id, tab));
    } else if (tab === 'think') {
      body.innerHTML = '<div class="card"><p class="q">' + esc(P(u.think)) + '</p><textarea id="note" rows="8" aria-label="' + T('내 생각', 'My answer') + '" placeholder="' + T('정답은 없어요. 네 생각과 이유를 적어 보세요.', 'No single right answer. Write what you think and why.') + '"></textarea><p class="muted small">' + T('자동으로 이 브라우저에만 저장돼요.', 'Saved automatically, in this browser only.') + '</p></div>';
      const note = document.getElementById('note');
      note.value = me().notes[u.id] || '';
      note.oninput = () => { me().notes[u.id] = note.value; save(); };
    } else {
      const read = me().read[u.id] || [];
      body.innerHTML = u.stories.map((s, i) => '<details class="card story"><summary><span class="num">' + (i + 1) + '</span>' + esc(s[db.lang === 'en' ? 1 : 0]) + (read.includes(i) ? ' ✅' : '') + '</summary>' +
        s[db.lang === 'en' ? 3 : 2].split('\n\n').map(p => '<p>' + esc(p) + '</p>').join('') +
        '<button data-say="' + i + '">🔊 ' + T('읽어 주기', 'Read aloud') + '</button> <button data-done="' + i + '" class="primary">' + T('다 읽었어요 +10', 'I read it +10') + '</button></details>').join('');
      body.querySelectorAll('[data-done]').forEach(b => b.onclick = () => {
        const i = Number(b.dataset.done), r = me().read[u.id] || (me().read[u.id] = []);
        if (!r.includes(i)) { r.push(i); gain(10); save(); }
        const box = b.closest('details'), sum = box.querySelector('summary');
        if (!sum.textContent.includes('✅')) sum.append(' ✅');
        box.open = false;
      });
      body.querySelectorAll('[data-say]').forEach(b => b.onclick = () => {
        if (!window.speechSynthesis) return alert(T('이 브라우저는 읽어 주기를 지원하지 않아요.', 'Read aloud is not supported in this browser.'));
        if (window.speechSynthesis.speaking) return hush();
        const s = u.stories[Number(b.dataset.say)], v = new SpeechSynthesisUtterance(P([s[0] + '. ' + s[2], s[1] + '. ' + s[3]]));
        v.lang = db.lang === 'en' ? 'en-CA' : 'ko-KR';
        window.speechSynthesis.speak(v);
      });
    }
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

  function exam() {
    const g = db.grade, mine = me().exams.filter(e => e.grade === g).slice(-5).reverse();
    app.innerHTML = '<h2>📝 ' + T('학년 종합 시험', 'Grade test') + '</h2>' + gradeTabs() + '<div class="card"><p>' + T('이 학년의 모든 단원에서 20문제가 섞여 나와요.', '20 mixed questions from every unit in this grade.') + '</p><button class="primary wide" id="start">' + T('시험 시작', 'Start') + '</button></div>' +
      (mine.length ? '<div class="card"><h3>' + T('최근 점수', 'Recent scores') + '</h3>' + mine.map(e => '<p>' + esc(e.date) + ' · <b>' + e.score + T('점', '%') + '</b></p>').join('') + '</div>' : '');
    onGrade(exam);
    document.getElementById('start').onclick = () => {
      const all = HS.units.filter(u => u.grade === g).flatMap(u => u.quiz.map((_, i) => [u, i]));
      app.innerHTML = '<h2>📝 ' + T(g + '학년 종합 시험', 'Grade ' + g + ' test') + '</h2><div id="body"></div>';
      play(document.getElementById('body'), HS.shuffle(all).slice(0, 20).map(([u, i]) => HS.question(u, i, db.lang)), score => me().exams.push({ grade: g, score, date: today() }), exam);
    };
  }

  function wrong() {
    const items = Object.keys(me().wrong).map(k => k.split(':')).map(([id, i]) => [unit(id), Number(i)]).filter(([u, i]) => u && u.quiz[i]);
    app.innerHTML = '<h2>🔁 ' + T('오답노트', 'Review') + '</h2><div id="body"></div>';
    const body = document.getElementById('body');
    if (!items.length) { body.innerHTML = '<div class="card center">' + T('틀린 문제가 없어요. 멋져요!', 'Nothing to review. Nice!') + '</div>'; return; }
    play(body, HS.shuffle(items).slice(0, 10).map(([u, i]) => HS.question(u, i, db.lang)), () => {}, wrong);
  }

  function log() {
    const read = Object.values(me().read).reduce((a, r) => a + r.length, 0), total = HS.units.reduce((a, u) => a + u.stories.length, 0);
    app.innerHTML = '<h2>🏆 ' + T('내 기록', 'My log') + '</h2>' + hero(T('이야기 ', 'Stories read: ') + read + ' / ' + total) +
      GRADES.map(g => '<div class="card"><h3>' + T(g + '학년', 'Grade ' + g) + '</h3>' + HS.units.filter(u => u.grade === g).map(u => '<p><a href="#/unit/' + u.id + '">' + u.icon + ' ' + esc(P(u.title)) + '</a> <span class="stars">' + stars(u) + '</span><span class="bar"><i style="width:' + progress(u) + '%"></i></span></p>').join('') + '</div>').join('') +
      '<button class="wide" id="reset">' + T('이 학생 기록 지우기', 'Erase this student’s records') + '</button>';
    document.getElementById('reset').onclick = () => { if (confirm(T('정말 지울까요? 되돌릴 수 없어요.', 'Erase? This cannot be undone.'))) { db.users[db.cur] = fresh(); save(); route(); } };
  }

  function route() {
    hush();
    header();
    const [, page, id, tab] = location.hash.split('/');
    if (page === 'unit') unitPage(id, tab || 'story');
    else ({ exam, wrong, log }[page] || home)();
  }
  window.addEventListener('hashchange', () => { route(); window.scrollTo(0, 0); });
  route();
})();
