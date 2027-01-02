import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { tune, fresh } from './answers.mjs';

const root = new URL('../', import.meta.url);
const html = readFileSync(new URL('index.html', root), 'utf8');
for (const [, src] of html.matchAll(/<script src="([^"]+)"/g)) {
  const code = readFileSync(new URL(src, root), 'utf8');
  new Function(code); // 문법 검사
  if (!/js\/(version|app|update)\.js/.test(src)) (0, eval)(code);
}
const { units, question, paper, pics, picture, images, lesson, summary, maps, mindmap, markPrompt, thinkPrompt, markRules, firstMark } = globalThis.HS;
assert.equal(units.length, 28);
assert.deepEqual([...new Set(units.map(u => u.grade))].sort((a, b) => a - b), [7, 8, 10, 11, 12]);
assert.equal(new Set(units.map(u => u.id)).size, units.length, '단원 id 중복');
const filled = s => typeof s === 'string' && s.trim().length > 0;
for (const u of units) {
  assert.ok(u.title.every(filled) && u.intro.every(filled) && u.think.every(filled) && u.course.every(filled), u.id);
  assert.equal(u.stories.length, 3, u.id);
  for (const s of u.stories) assert.ok(s.length === 4 && s.every(filled), u.id + ' story');
  for (const r of u.timeline) assert.ok(r.length === 3 && r.every(filled), u.id + ' timeline');
  for (const k of u.key) assert.ok(k.length === 2 && k.every(filled), u.id + ' key');
  assert.equal(u.quiz.length, 10, u.id);
  assert.equal(u.text.tl.length, u.timeline.length, u.id + ' 연표 설명 수');
  for (const s of u.text.sec) assert.ok(s.length === 4 && s.every(filled), u.id + ' sec');
  for (const s of [...u.text.who, ...u.text.words]) assert.equal(s.split('|').length, 4, u.id + ' ' + s);
  for (const s of u.text.tl) assert.equal(s.split('|').length, 2, u.id + ' ' + s);
  assert.equal(maps[u.id].length, 4, u.id + ' 마인드맵');
  for (const b of maps[u.id]) assert.ok(b.length === 6 && b.every(filled) && b[4].split('|').length >= 2 && b[4].split('|').length === b[5].split('|').length, u.id + ' 마인드맵 ' + b[0]);
  for (const en of [0, 1]) for (const hide of [false, true]) assert.ok(!/undefined|NaN/.test(mindmap(u, en, hide)), u.id + ' 마인드맵 화면');
  assert.equal(u.written.length, 2, u.id);
  for (const w of u.written) assert.ok(w.length === 6 && w.every(filled) && w[2].split(';').length === 3 && w[3].split(';').length === 3, u.id + ' written ' + w[0]);
  for (const en of [0, 1]) {
    for (const w of u.written) {
      const text = markPrompt(u, w, '내 답 <b>&', en);
      for (const s of [w[en], ...w[2 + en].split(';').map(p => p.trim()), w[4 + en], '내 답 <b>&']) assert.ok(text.includes(s), u.id + ' AI 채점 글: ' + s);
      assert.ok(!/undefined|NaN/.test(text), u.id + ' AI 채점 글');
      for (const s of en ? ['Knowledge and Understanding:', 'Thinking:', 'Communication:', 'Application:', 'Level 4:', 'Level 1:', 'R:'] : ['지식·이해(', '사고(', '의사소통(', '적용(', '수준 4:', '수준 1:', 'R:']) assert.ok(text.includes(s), u.id + ' 성취 기준: ' + s);
    }
    const text = thinkPrompt(u, '내 생각', en);
    assert.ok(text.includes(u.think[en]) && text.includes('내 생각') && !/undefined|NaN/.test(text), u.id + ' AI 의견 글');
  }
  if (u.book) {
    for (const en of [0, 1]) {
      u.book.lessons.forEach((_, i) => assert.ok(!/undefined|NaN/.test(lesson(u, i, en)), u.id + ' 본문 ' + i));
      assert.ok(!/undefined|NaN/.test(summary(u, en)), u.id + ' 핵심');
    }
    assert.ok(images[u.book.cover], u.id + ' 표지');
    for (const blocks of u.book.lessons.map(l => l.blocks)) for (const b of blocks) {
      for (const key of b[0] === 'img' ? [b[1]] : b[0] === 'pair' ? b.slice(1).map(x => x[0]) : []) assert.ok(images[key], u.id + ' 그림 ' + key);
    }
    assert.equal(globalThis.SCENES[u.id].length, u.book.lessons.length, u.id + ' 장면');
    for (const s of globalThis.SCENES[u.id].flat()) assert.ok(s.length === 2 && s.every(filled), u.id + ' 장면 설명');
    for (const [l, scenes] of globalThis.SCENES[u.id].entries()) for (const n of scenes.keys()) {
      const art = new URL(`../img/art/${u.id}-${l + 1}-${n + 1}.svg`, import.meta.url);
      assert.match(readFileSync(art, 'utf8'), /^<svg [^]*<\/svg>$/, u.id + ' 장면 그림');
    }
  } else {
    assert.equal(pics[u.id].length, 3, u.id + ' pics');
    for (let i = 0; i < 3; i++) assert.ok(!/undefined|NaN/.test(picture(u.id, i, 'x')), u.id + ' pic ' + i);
  }
  for (const s of u.stories) assert.ok(s[2].includes('■ ') && s[3].includes('■ '), u.id + ' 긴 이야기 빠짐: ' + s[0]);
  for (const type of ['u', 'm', 'f']) for (const round of ['1', '2', '3', 'r7']) {
    const p = paper(type, u.id, round);
    assert.equal(new Set(p.mc.map(([x, i]) => x.id + i)).size, p.mc.length, '문제 중복 ' + type + u.id + round);
    for (const o of p.ordering) assert.ok(o.items.length >= 3, o.unit.id + ' 순서 문제');
    assert.ok(p.written.length > 0 && p.written.every(w => w[1]));
  }
  u.quiz.forEach((r, i) => {
    assert.ok(r.length === 6 && r.every(filled), u.id + ' quiz ' + i);
    for (const lang of ['ko', 'en']) {
      const c = r[lang === 'en' ? 3 : 2].split('|');
      assert.equal(c.length, 4, u.id + ' quiz ' + i + ' ' + lang);
      assert.equal(new Set(c).size, 4, u.id + ' quiz ' + i + ' 보기 중복');
      const q = question(u, i, lang);
      assert.equal(q.choices[q.answer], c[0]);
    }
  });
}
/* 앱 안 AI 채점: 저장소에 키가 없어야 하고, 연결은 Anthropic API 로만 */
for (const [, src] of html.matchAll(/<script src="([^"]+)"/g)) assert.ok(!/sk-ant-[a-z]+\d+-\w/.test(readFileSync(new URL(src, root), 'utf8')), src + ' 에 API 키');
assert.match(html, /connect-src 'self' https:\/\/raw\.githubusercontent\.com\/eggdadgwun\/history-study\/ https:\/\/api\.anthropic\.com\/v1\/"/);
for (const en of [0, 1]) assert.ok(['knowledge', 'overall', 'point1', 'improve'].every(k => markPrompt(units[0], units[0].written[0], 'x', en, true).includes(k)), 'AI 채점 칸');

/* 서술형 1차 채점 */
assert.equal(Object.keys(markRules).length, units.length * 2, '채점 규칙 수');
let sampleHit = 0;
for (const u of units) u.written.forEach((w, i) => {
  assert.equal(markRules[u.id + '.' + i]?.length, 3, u.id + ' 채점 규칙');
  for (const text of ['', '   ', w[0], w[1]]) assert.ok(firstMark(u, i, text).every(m => !m.ok), u.id + ' 빈 답이나 문제를 베낀 답에 점수: ' + text);
  for (const text of [w[4], w[5]]) sampleHit += firstMark(u, i, text).filter(m => m.ok).length;
});
assert.ok(sampleHit / (units.length * 12) >= 0.97, '모범 답안 채점 ' + sampleHit);
const agree = set => {
  let same = 0, wrongly = 0;
  for (const [k, text, want] of set) {
    const [id, i] = k.split('.');
    firstMark(units.find(u => u.id === id), Number(i), text).forEach((m, j) => { if (m.ok === (want[j] === '1')) same++; else if (m.ok) wrongly++; });
  }
  return { same: same / (set.length * 3), wrongly: wrongly / (set.length * 3) };
};
const a = agree(tune), b = agree(fresh);
assert.ok(a.same >= 0.95 && b.same >= 0.78 && a.wrongly <= 0.05 && b.wrongly <= 0.05, '1차 채점 정확도 ' + JSON.stringify([a, b]));
for (const [k, m] of Object.entries(images)) assert.ok(/^https:\/\/(upload|thumb)\.wikimedia\.org\//.test(m.src) && !m.src.includes('utm_') && m.by && m.lic && m.page, '그림 출처 ' + k);
console.log('OK: ' + units.length + ' units, ' + units.length * 3 + ' stories, ' + units.length * 10 + ' quiz questions, ' + units.length * 2 + ' written');
