/* 공통 / shared: 단원 등록과 섞기 */
(function (G) {
  'use strict';
  const HS = G.HS = { units: [], add: u => HS.units.push(u) };
  HS.shuffle = a => {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
    return r;
  };
  /* quiz row: [qKo, qEn, 'a|b|c|d', 'a|b|c|d', whyKo, whyEn] : 첫 번째 보기가 정답 */
  HS.question = (u, i, lang) => {
    const r = u.quiz[i], en = lang === 'en' ? 1 : 0, choices = r[2 + en].split('|');
    const order = HS.shuffle([0, 1, 2, 3]);
    return { unit: u.id, i, q: r[en], choices: order.map(k => choices[k]), answer: order.indexOf(0), why: r[4 + en] };
  };
})(globalThis);
