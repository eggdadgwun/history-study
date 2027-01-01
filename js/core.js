/* 공통 / shared: 단원 등록과 섞기 */
(function (G) {
  'use strict';
  const HS = G.HS = { units: [], add: u => HS.units.push(u) };
  const find = id => HS.units.find(u => u.id === id);
  HS.long = (id, list) => list.forEach((b, i) => { find(id).stories[i][2] = b[0]; find(id).stories[i][3] = b[1]; });
  HS.text = (id, t) => { find(id).text = t; };
  HS.more = (id, mc, written) => { const u = find(id); u.quiz = u.quiz.concat(mc); u.written = written; };
  /* 같은 씨앗이면 같은 순서: 시험지 1·2·3회용 */
  HS.rng = str => {
    let a = 2166136261;
    for (const ch of str) a = Math.imul(a ^ ch.codePointAt(0), 16777619);
    return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  };
  HS.shuffle = (a, rnd = Math.random) => {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
    return r;
  };
  /* quiz row: [qKo, qEn, 'a|b|c|d', 'a|b|c|d', whyKo, whyEn] : 첫 번째 보기가 정답 */
  HS.question = (u, i, lang, rnd) => {
    const r = u.quiz[i], en = lang === 'en' ? 1 : 0, choices = r[2 + en].split('|');
    const order = HS.shuffle([0, 1, 2, 3], rnd);
    return { unit: u.id, i, q: r[en], choices: order.map(k => choices[k]), answer: order.indexOf(0), why: r[4 + en] };
  };
})(globalThis);

/* 시험지 만들기. type: u 단원평가, m 중간, f 기말.  round: '1'|'2'|'3' 또는 'r숫자'(랜덤) */
(function (G) {
  'use strict';
  const HS = G.HS;
  HS.paper = (type, uid, round) => {
    const base = HS.units.find(u => u.id === uid);
    if (!base || !['u', 'm', 'f'].includes(type)) return null;
    const course = HS.units.filter(u => u.course[0] === base.course[0]);
    const units = type === 'u' ? [base] : type === 'm' ? course.slice(0, Math.ceil(course.length / 2)) : course;
    const random = round[0] === 'r', r = random ? 0 : Number(round) - 1, per = type === 'f' ? 6 : 8;
    const rnd = HS.rng(type + uid + round);
    const mc = units.flatMap(u => {
      const order = HS.shuffle(u.quiz.map((_, i) => i), random ? rnd : HS.rng(type + u.id));
      return Array.from({ length: per }, (_, k) => [u, order[(r * per + k) % order.length]]);
    });
    const ordering = units.map(u => {
      const seen = new Set(), pool = u.timeline.map((t, i) => [t, i]).filter(([t]) => !seen.has(t[0]) && seen.add(t[0]));
      const picked = HS.shuffle(pool, rnd).slice(0, 4).map(p => p[1]);
      return { unit: u, items: picked, sorted: picked.slice().sort((a, b) => a - b) };
    });
    const written = type === 'u' ? base.written.map(w => [base, w]) : units.map(u => [u, u.written[(random ? Math.floor(rnd() * 2) : r) % u.written.length]]);
    return { type, units, mc: HS.shuffle(mc, rnd).map(([u, i]) => [u, i, HS.rng(type + uid + round + u.id + i)]), ordering, written };
  };
  HS.level = p => p >= 80 ? '4' : p >= 70 ? '3' : p >= 60 ? '2' : p >= 50 ? '1' : 'R';
})(globalThis);
