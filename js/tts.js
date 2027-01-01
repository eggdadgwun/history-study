/* 읽어 주기: 좋은 음성을 골라 짧게 나눠 읽는다.
   긴 글을 한 번에 넘기면 일부 브라우저(특히 Chrome의 온라인 음성)는 소리 없이 멈춘다. */
(function (HS) {
'use strict';

const synth = () => globalThis.speechSynthesis;
const KEY = 'history-study-voice';
let run = 0, button = null, label = '', keep = null;

const saved = lang => { try { return localStorage.getItem(KEY + '-' + lang) || ''; } catch (e) { return ''; } };
const langOf = v => v.lang.toLowerCase().replace('_', '-');

const score = v => {
  const n = v.name.toLowerCase();
  let s = 0;
  if (/natural|neural/.test(n)) s += 50;
  else if (/online|premium|enhanced|siri/.test(n)) s += 35;
  else if (/google/.test(n)) s += 25;
  else if (/samantha|ava|allison|yuna|sora|karen|daniel/.test(n)) s += 12;
  if (langOf(v) === 'en-ca') s += 3; else if (langOf(v) === 'en-us') s += 2;
  if (/compact|eloquence|espeak|albert|zarvox|bells|bubbles|bad news|good news|boing|cellos|jester|organ|trinoids|whisper|wobble|superstar|grandma|grandpa|rocko|shelley|flo |eddy|reed|sandy/.test(n)) s -= 60;
  return s;
};

/* 그 언어의 음성을 좋은 것부터. 직접 고른 음성이 있으면 맨 앞 */
const voices = lang => {
  const pick = saved(lang);
  return (synth() ? synth().getVoices() : []).filter(v => langOf(v).split('-')[0] === lang)
    .sort((a, b) => (b.name === pick) - (a.name === pick) || score(b) - score(a));
};

const chunks = text => {
  const out = [];
  let cur = '';
  text.replace(/■ ?/g, '').replace(/\.\s*\./g, '.').split(/(?<=[.!?。])\s+|\n+/).forEach(s => {
    while (s.length > 160) {
      let cut = s.lastIndexOf(' ', 160);
      if (cut < 60) cut = 160;
      if (cur) { out.push(cur); cur = ''; }
      out.push(s.slice(0, cut));
      s = s.slice(cut).trim();
    }
    if (cur && cur.length + s.length > 160) { out.push(cur); cur = ''; }
    cur = (cur ? cur + ' ' : '') + s;
  });
  if (cur) out.push(cur);
  return out;
};

const reset = () => {
  if (button) button.textContent = label;
  button = keep = null;
};

const stop = () => {
  run++;
  reset();
  if (synth()) synth().cancel();
};

const help = en => alert(en
  ? 'No sound? This device may not have an English voice. Try Microsoft Edge, or add a voice in your device settings.'
  : '한국어 음성으로 읽을 수 없어요.\n\n· Microsoft Edge로 열면 자연스러운 한국어 음성을 쓸 수 있어요.\n· 또는 Windows 설정 > 시간 및 언어 > 음성 > 음성 추가에서 "한국어"를 설치한 뒤 브라우저를 다시 켜 주세요.');

function play(text, en, btn) {
  if (!synth() || !window.SpeechSynthesisUtterance) return alert(en ? 'Read aloud is not supported in this browser.' : '이 브라우저는 읽어 주기를 지원하지 않아요.');
  if (button === btn) return stop();
  stop();
  const lang = en ? 'en' : 'ko', parts = chunks(text), all = synth().getVoices(), list = voices(lang);
  if (all.length && !list.length) return help(en);
  button = btn;
  label = btn.textContent;
  btn.textContent = en ? '⏹ Stop' : '⏹ 멈추기';

  /* v 번째 음성으로 읽기. 소리가 시작되지 않으면 다음 음성으로 (최대 3개) */
  const attempt = v => {
    const id = ++run;
    let started = false;
    const fail = () => {
      if (id !== run || started) return;
      if (v + 1 >= Math.min(list.length, 3)) { stop(); return help(en); }
      const token = ++run;
      synth().cancel();
      setTimeout(() => { if (token === run) attempt(v + 1); }, 80);
    };
    const say = i => {
      if (id !== run) return;
      if (i >= parts.length) return reset();
      const u = new SpeechSynthesisUtterance(parts[i]);
      if (list[v]) { u.voice = list[v]; u.lang = list[v].lang; } else u.lang = en ? 'en-CA' : 'ko-KR';
      u.rate = 0.95;
      u.onstart = () => { started = true; };
      u.onend = () => say(i + 1);
      u.onerror = e => {
        if (id !== run || e.error === 'interrupted' || e.error === 'canceled') return;
        if (started) say(i + 1); else fail();
      };
      keep = u; // 참조를 잡아 두지 않으면 onend 가 안 올 수 있다
      synth().speak(u);
    };
    say(0);
    setTimeout(fail, 5000);
  };
  attempt(0);
}

/* 음성 고르기 목록 */
function picker(box, en) {
  const lang = en ? 'en' : 'ko';
  const fill = () => {
    const list = voices(lang);
    box.hidden = list.length < 2;
    box.textContent = '';
    list.forEach(v => box.add(new Option(v.name.replace(/^Microsoft /, '').replace(/ - .*$/, ''), v.name)));
  };
  box.onchange = () => { try { localStorage.setItem(KEY + '-' + lang, box.value); } catch (e) { /* 저장 못 해도 이번엔 적용 안 됨 */ } stop(); };
  fill();
  if (synth() && synth().addEventListener) synth().addEventListener('voiceschanged', () => { if (box.isConnected) fill(); });
}

HS.tts = { play, stop, picker, chunks };
if (synth()) synth().getVoices(); // 목록을 미리 불러온다
})(globalThis.HS);
