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

/* 핵심 내용(u.text.sec)을 뼈대로 책을 만듭니다. 'ko|en' 형식의 문자열을 씁니다 */
const pair = s => s.split('|');
H.auto = (id, d) => {
  const u = H.units.find(x => x.id === id), pics = (H.pictures || {})[id] || [];
  const first = pics.flat()[0];
  H.book(id, {
    cover: first[0], coverCap: [first[1], first[2]], question: pair(d.q), goals: d.goals.map(pair),
    lessons: d.lessons.map((l, i) => {
      const sec = u.text.sec[i], imgs = pics[i] || [];
      const blocks = [['p', sec[2], sec[3]], ['h'].concat(pair(l.h)), ['table', l.table[0].map(pair), l.table.slice(1).map(r => r.map(pair))],
        ['h', '더 알아보기', 'Going further'], ['p'].concat(pair(l.more))];
      if (imgs.length > 1) blocks.push(['pair'].concat(imgs.slice(0, 2)));
      else if (imgs.length) blocks.push(['img'].concat(imgs[0]));
      blocks.push(['note'].concat(pair(l.note)));
      return { title: [sec[0], sec[1]], blocks, check: l.check.map(c => [...pair(c[0]), ...pair(c[1])].filter(Boolean)).map(c => [c[0], c[1], c[2], c[3]]) };
    }),
    cause: d.cause.map(c => c.map(pair)),
    compareTitle: pair(d.compare[0]), compare: [d.compare[1].map(pair), d.compare.slice(2).map(r => r.map(pair))],
    exam: d.exam.map(pair)
  });
};

/* 장면 그림: img/art/<단원>-<과>-<번호>.svg */
H.scenesOf = (u, i) => ((globalThis.SCENES[u.id] || [])[i] || []).map((s, n) => ({ key: u.id + '-' + (i + 1) + '-' + (n + 1), ko: s[0], en: s[1] }));
H.artFigure = (s, en) => '<figure><img src="img/art/' + s.key + '.svg" class="art" width="1200" height="800" loading="lazy" alt="' + esc(en ? s.en : s.ko) + '"><figcaption>' + esc(en ? s.en : s.ko) + '<small>🎨 ' + (en ? 'Imagined illustration, not a historical source' : '상상해 그린 그림 (당시 자료가 아니에요)') + '</small></figcaption></figure>';

/* 긴 이야기 3편을 내용이 맞는 소단원에 넣습니다. 숫자는 이야기 1·2·3이 들어갈 소단원 번호 */
H.storyAt = {
  g7u1: '342', g7u2: '123', g7u3: '324', g7u4: '321',
  g8u1: '214', g8u2: '213', g8u3: '123', g8u4: '231',
  g10u1: '113', g10u2: '132', g10u3: '123', g10u4: '113',
  g11a1: '224', g11a2: '213', g11a3: '133', g11a4: '122',
  g11w1: '224', g11w2: '132', g11w3: '123', g11w4: '233',
  g12w1: '213', g12w2: '123', g12w3: '112', g12w4: '133',
  g12c1: '122', g12c2: '232', g12c3: '342', g12c4: '124'
};
H.storiesOf = (u, i) => (u.stories || []).filter((s, n) => s[2] && Number((H.storyAt[u.id] || '')[n]) === i + 1);
const story = (s, en) => '<section class="tale"><h3>📖 ' + esc(s[en]) + '</h3>' + s[2 + en].split('\n\n').map(part => {
  const lines = part.split('\n'), head = lines[0].startsWith('■ ') ? lines.shift().slice(2) : '';
  return (head ? '<h4>' + esc(head) + '</h4>' : '') + '<p>' + esc(lines.join(' ')) + '</p>';
}).join('') + '</section>';

/* 풀어 쓴 설명 본문. 한 소단원 = '## 소제목|Heading' 줄 아래 한국어 한 문단, English 한 문단 */
H.deeper = {};
H.deep = (id, list) => { H.deeper[id] = list.map(text => text.trim().split(/\n(?=## )/).map(part => {
  const [head, ko, en] = part.split('\n').filter(Boolean);
  return [head.slice(3).split('|'), ko, en];
})); };
H.deepOf = (u, i) => (H.deeper[u.id] || [])[i] || [];
const deep = (u, i, en) => H.deepOf(u, i).map(s => '<h3>' + esc(s[0][en]) + '</h3><p>' + esc(s[1 + en]) + '</p>').join('');

/* 한 과(lesson)의 본문 */
H.lesson = (u, i, en) => {
  const l = u.book.lessons[i];
  const scenes = H.scenesOf(u, i), queue = scenes.slice(1);
  const more = l.blocks.findIndex(b => b[0] === 'h' && b[1] === '더 알아보기'), cut = more < 0 ? l.blocks.length : more;
  const render = list => list.map(b => {
    const html = BLOCK[b[0]](b, en);
    return b[0] === 'h' && queue.length ? H.artFigure(queue.shift(), en) + html : html;
  }).join('');
  const body = render(l.blocks.slice(0, cut)) + deep(u, i, en) + render(l.blocks.slice(cut));
  return (scenes.length ? H.artFigure(scenes[0], en) : '') + body + queue.map(s => H.artFigure(s, en)).join('') +
    H.storiesOf(u, i).map(s => story(s, en)).join('') +
    '<h3>✅ ' + ['확인 문제', 'Check yourself'][en] + '</h3>' + l.check.map(c => '<details class="check"><summary>' + esc(c[en]) + '</summary><p>' + esc(c[2 + en]) + '</p></details>').join('');
};
H.lessonText = (u, i, en) => [u.book.lessons[i].title[en]].concat(u.book.lessons[i].blocks.filter(b => b[0] === 'p' || b[0] === 'h').map(b => b[1 + en]), H.deepOf(u, i).map(s => s[0][en] + '. ' + s[1 + en]), H.storiesOf(u, i).map(s => s[en] + '. ' + s[2 + en].replace(/■ /g, ''))).join('. ');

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
