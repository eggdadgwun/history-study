/* 참고서형 화면: 본문과 핵심 정리를 HTML 로 */
(function (H) {
'use strict';
H.book = (id, b) => { H.units.find(u => u.id === id).book = b; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

H.figure = (key, cap) => {
  const m = H.images[key];
  return '<figure><a href="' + esc(m.page) + '" target="_blank" rel="noopener noreferrer"><img src="' + esc(m.src) + '" width="' + m.w + '" height="' + m.h + '" loading="lazy" referrerpolicy="no-referrer" alt="' + esc(cap) + '"></a><figcaption>' + esc(cap) +
    '<small>🖼 ' + esc(m.by) + ' · ' + esc(m.lic) + ' · <a href="' + esc(m.page) + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a></small></figcaption></figure>';
};

const table = (head, rows, en) => '<div class="scroll"><table><tr>' + head.map(h => '<th>' + esc(h[en]) + '</th>').join('') + '</tr>' + rows.map(r => '<tr>' + r.map(c => '<td>' + esc(c[en]) + '</td>').join('') + '</tr>').join('') + '</table></div>';
const flow = (steps, en) => '<ol class="flow">' + steps.map(s => '<li>' + esc(s[en]) + '</li>').join('') + '</ol>';

const BLOCK = {
  h: (b, en) => '<h3>' + esc(b[1 + en]) + '</h3>',
  p: (b, en) => '<p>' + esc(b[1 + en]) + '</p>',
  note: (b, en) => '<aside>📌 ' + esc(b[1 + en]) + '</aside>',
  img: (b, en) => H.figure(b[1], b[2 + en]),
  pair: (b, en) => '<div class="pairf">' + b.slice(1).map(x => H.figure(x[0], x[1 + en])).join('') + '</div>',
  table: (b, en) => table(b[1], b[2], en),
  flow: (b, en) => flow(b[1], en),
  pyramid: (b, en) => '<div class="pyramid">' + b[1].map((s, i) => '<div style="width:' + (46 + i * 13) + '%">' + esc(s[en]) + '</div>').join('') + '</div>'
};

/* AI 그림: 파일이 만들어진 장면만 보여 줍니다 */
H.scenesOf = (u, i) => ((globalThis.SCENES[u.id] || [])[i] || []).map((s, n) => ({ key: u.id + '-' + (i + 1) + '-' + (n + 1), ko: s[0], en: s[1] })).filter(s => H.ai.includes(s.key));
H.aiFigure = (s, en) => '<figure><img src="img/ai/' + s.key + '.jpg" class="ai" loading="lazy" alt="' + esc(en ? s.en : s.ko) + '"><figcaption>' + esc(en ? s.en : s.ko) + '<small>✨ ' + (en ? 'AI-generated illustration, not a historical source' : 'AI 생성 그림 (당시 자료가 아니에요)') + '</small></figcaption></figure>';

/* 한 과(lesson)의 본문 */
H.lesson = (u, i, en) => {
  const l = u.book.lessons[i];
  const scenes = H.scenesOf(u, i), queue = scenes.slice(1);
  const body = l.blocks.map(b => {
    const html = BLOCK[b[0]](b, en);
    if (!scenes.length) return html;
    if (b[0] === 'img' || b[0] === 'pair') return '<details class="check"><summary>📜 ' + ['당시 자료·지도 보기', 'See period sources and maps'][en] + '</summary>' + html + '</details>';
    return b[0] === 'h' && queue.length ? H.aiFigure(queue.shift(), en) + html : html;
  }).join('');
  return (scenes.length ? H.aiFigure(scenes[0], en) : '') + body + queue.map(s => H.aiFigure(s, en)).join('') +
    '<h3>✅ ' + ['확인 문제', 'Check yourself'][en] + '</h3>' + l.check.map(c => '<details class="check"><summary>' + esc(c[en]) + '</summary><p>' + esc(c[2 + en]) + '</p></details>').join('');
};
H.lessonText = (u, i, en) => [u.book.lessons[i].title[en]].concat(u.book.lessons[i].blocks.filter(b => b[0] === 'p' || b[0] === 'h').map(b => b[1 + en])).join('. ');

/* 핵심 정리 */
H.summary = (u, en) => {
  const b = u.book, x = u.text, card = (t, body) => '<div class="card book"><h3>' + t + '</h3>' + body + '</div>';
  const L = (ko, e) => [ko, e][en];
  return card('🎯 ' + L('시험에 꼭 나오는 5가지', 'Five things to know'), '<ol class="must">' + b.exam.map(e => '<li>' + esc(e[en]) + '</li>').join('') + '</ol>') +
    card('🔗 ' + L('원인과 결과', 'Cause and effect'), b.cause.map(c => flow(c, en)).join('')) +
    card('⚖️ ' + esc(b.compareTitle[en]), table(b.compare[0], b.compare[1], en)) +
    card('🕰️ ' + L('연표', 'Timeline'), '<ul class="tline">' + u.timeline.map((r, i) => '<li><b>' + esc(r[0]) + '</b><div><strong>' + esc(r[1 + en]) + '</strong><span>' + esc(x.tl[i].split('|')[en]) + '</span></div></li>').join('') + '</ul>') +
    card('👤 ' + L('주요 인물', 'Key people'), '<div class="cards">' + x.who.map(s => { const c = s.split('|'); return '<div><b>' + esc(c[en]) + '</b><span>' + esc(c[2 + en]) + '</span></div>'; }).join('') + '</div>') +
    card('🔤 ' + L('용어 (눌러서 뜻 확인)', 'Terms (tap to reveal)'), x.words.map(s => { const c = s.split('|'); return '<details class="check"><summary>' + esc(c[en]) + (en ? '' : ' <small>' + esc(c[1]) + '</small>') + '</summary><p>' + esc(c[2 + en]) + '</p></details>'; }).join(''));
};
})(globalThis.HS);
