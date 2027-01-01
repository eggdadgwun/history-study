// js/scenes.js 의 장면을 Cloudflare Workers AI(flux-1-schnell)로 그려 img/ai/ 에 저장하고 js/ai.js 목록을 만듭니다.
// 이미 있는 그림은 건너뜁니다. 다시 그리려면 그 파일을 지우고 실행하세요.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';

const { CF_ACCOUNT_ID, CF_API_TOKEN } = process.env;
if (!CF_ACCOUNT_ID || !CF_API_TOKEN) {
  console.error('CF_ACCOUNT_ID, CF_API_TOKEN 이 없습니다. 저장소 Settings > Secrets and variables > Actions 에 등록하세요.');
  process.exit(1);
}
const root = new URL('../', import.meta.url);
(0, eval)(readFileSync(new URL('js/scenes.js', root), 'utf8'));
const dir = new URL('img/ai/', root);
mkdirSync(dir, { recursive: true });
const STYLE = 'modern semi-realistic digital painting for a history textbook, cinematic natural light, rich detail, historically accurate, wide composition with the subject centred, no text, no letters, no watermark, no border';
const url = `https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/ai/run/@cf/black-forest-labs/flux-1-schnell`;

let failed = 0;
for (const [unit, lessons] of Object.entries(globalThis.SCENES)) {
  for (const [l, scenes] of lessons.entries()) {
    for (const [n, scene] of scenes.entries()) {
      const name = `${unit}-${l + 1}-${n + 1}`, file = new URL(name + '.jpg', dir);
      if (existsSync(file)) continue;
      let ok = false;
      for (let attempt = 1; attempt <= 3 && !ok; attempt++) {
        try {
          const res = await fetch(url, { method: 'POST', headers: { Authorization: `Bearer ${CF_API_TOKEN}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: `${scene[2]}. ${STYLE}`, steps: 8 }), signal: AbortSignal.timeout(120000) });
          if (!res.ok) throw new Error(`HTTP ${res.status} ${(await res.text()).slice(0, 200)}`);
          const image = (await res.json())?.result?.image;
          if (!image) throw new Error('empty image');
          writeFileSync(file, Buffer.from(image, 'base64'));
          console.log('OK', name);
          ok = true;
        } catch (e) {
          console.warn(name, attempt, e.message);
          await new Promise(r => setTimeout(r, 5000 * attempt));
        }
      }
      if (!ok) failed++;
    }
  }
}
const have = readdirSync(dir).filter(f => f.endsWith('.jpg')).map(f => f.slice(0, -4)).sort();
writeFileSync(new URL('js/ai.js', root), `/* 만들어진 AI 그림 목록 (scripts/generate-images.mjs 가 씁니다) */\nglobalThis.HS.ai = ${JSON.stringify(have)};\n`);
console.log(`그림 ${have.length}장, 실패 ${failed}장`);
if (failed) process.exitCode = 1;
