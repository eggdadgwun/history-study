import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const html = readFileSync(new URL('index.html', root), 'utf8');
for (const [, src] of html.matchAll(/<script src="([^"]+)"/g)) {
  const code = readFileSync(new URL(src, root), 'utf8');
  new Function(code); // 문법 검사
  if (/js\/(core|g\d+)\.js/.test(src)) (0, eval)(code);
}
const { units, question } = globalThis.HS;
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
  assert.equal(u.quiz.length, 5, u.id);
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
console.log('OK: ' + units.length + ' units, ' + units.length * 3 + ' stories, ' + units.length * 5 + ' quiz questions');
