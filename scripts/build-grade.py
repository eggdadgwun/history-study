#!/usr/bin/env python3
"""python scripts/build-grade.py g8
scripts/grades/g8.py 의 장면(SCENES)으로 img/art/*.svg 와 js/scenes-g8.js 를 만들고,
PICS 의 위키백과 문서 대표 그림(자유 이용)을 찾아 js/images-g8.js 를 만듭니다."""
import io, json, os, re, runpy, sys, time, urllib.parse, urllib.request
sys.dont_write_bytecode = True
from compose import compose

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
grade = sys.argv[1]
data = runpy.run_path(os.path.join(root, 'scripts', 'grades', grade + '.py'))

def write(rel, text):
    path = os.path.join(root, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with io.open(path, 'w', encoding='utf-8', newline='\n') as f:
        f.write(text)

# 장면
captions = {}
for unit, lessons in data['SCENES'].items():
    assert len(lessons) == 4, unit
    captions[unit] = []
    for l, scenes in enumerate(lessons):
        captions[unit].append([[s[0], s[1]] for s in scenes])
        for n, (ko, en, bg, props, who) in enumerate(scenes):
            name = f'{unit}-{l+1}-{n+1}'
            try:
                write(f'img/art/{name}.svg', compose(sum(map(ord, name)), bg, props, who))
            except Exception as e:
                raise SystemExit(f'{name}: {type(e).__name__} {e}')
write(f'js/scenes-{grade}.js', '/* scripts/grades/' + grade + '.py 에서 만들어짐 */\nObject.assign(globalThis.SCENES, ' + json.dumps(captions, ensure_ascii=False) + ');\n')

# 자료 그림
cache_path = os.path.join(root, '..', 'img-cache.json')
cache = json.load(io.open(cache_path, encoding='utf-8')) if os.path.exists(cache_path) else {}
def api(host, params):
    url = f'https://{host}/w/api.php?' + urllib.parse.urlencode({**params, 'action': 'query', 'format': 'json'})
    for attempt in range(8):
        try:
            r = json.load(urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'study-image-search/1.0'}), timeout=40))
            if 'error' not in r:
                return r['query']
        except Exception as e:
            print('retry', e)
        time.sleep(8 + attempt * 6)
    raise SystemExit('api failed')

wanted = sorted({t for lessons in data['PICS'].values() for l in lessons for t, _, _ in l} - set(cache))
files = {t: t for t in wanted if t.startswith('File:')}
titles = [t for t in wanted if not t.startswith('File:')]
for i in range(0, len(titles), 40):
    batch = titles[i:i + 40]
    q = api('en.wikipedia.org', dict(titles='|'.join(batch), prop='pageimages', piprop='name', pilicense='free', redirects=1, pilimit=50))
    norm = {x['from']: x['to'] for x in q.get('normalized', [])}
    redir = {x['from']: x['to'] for x in q.get('redirects', [])}
    names = {p['title']: p.get('pageimage') for p in q['pages'].values()}
    for t in batch:
        a = norm.get(t, t)
        name = names.get(redir.get(a, a))
        if name:
            files[t] = 'File:' + name.replace('_', ' ')
    time.sleep(2)

infos = {}
todo = sorted(set(files.values()))
clean = lambda v: re.sub(r'\s+', ' ', re.sub('<[^>]+>', ' ', str(v))).strip()
for i in range(0, len(todo), 30):
    q = api('commons.wikimedia.org', dict(titles='|'.join(todo[i:i + 30]), prop='imageinfo', iiprop='url|extmetadata|size', iiurlwidth=960))
    norm = {x['to']: x['from'] for x in q.get('normalized', [])}
    for p in q['pages'].values():
        if 'imageinfo' not in p:
            continue
        ii, m = p['imageinfo'][0], p['imageinfo'][0]['extmetadata']
        by = clean(m.get('Artist', {}).get('value', ''))
        if not by or 'nknown' in by:
            by = 'Unknown author'
        lic = clean(m.get('LicenseShortName', {}).get('value', '')) or 'Public domain'
        info = dict(src=ii['thumburl'].split('?')[0], page=ii['descriptionurl'], w=ii['thumbwidth'], h=ii['thumbheight'], by=by[:60], lic=lic)
        infos[norm.get(p['title'], p['title'])] = info
    time.sleep(2)
for t, f in files.items():
    if f in infos:
        cache[t] = infos[f]
io.open(cache_path, 'w', encoding='utf-8').write(json.dumps(cache, ensure_ascii=False))

images, pictures, missing = {}, {}, []
for unit, lessons in data['PICS'].items():
    pictures[unit] = []
    for l in lessons:
        row = []
        for t, ko, en in l:
            if t in cache:
                key = re.sub(r'[^a-z0-9]+', '_', t.lower()).strip('_')
                images[key] = cache[t]
                row.append([key, ko, en])
            else:
                missing.append(f'{unit}: {t}')
        pictures[unit].append(row)
write(f'js/images-{grade}.js', '/* Wikimedia Commons 자료 그림 (scripts/build-grade.py) */\nObject.assign(globalThis.HS.images, ' + json.dumps(images, ensure_ascii=False, indent=1) +
      ');\nglobalThis.HS.pictures = Object.assign(globalThis.HS.pictures || {}, ' + json.dumps(pictures, ensure_ascii=False) + ');\n')
sheet = ''.join(f'<div><img src="{v["src"]}" style="width:100%;height:150px;object-fit:contain;background:#ddd"><br>{k}</div>' for k, v in images.items())
write(f'../art/pics-{grade}.html', '<meta charset=utf-8><body style="margin:0;font:11px sans-serif;display:grid;grid-template-columns:repeat(6,1fr);gap:4px">' + sheet)
names = [f'{u}-{l+1}-{n+1}' for u, ls in data['SCENES'].items() for l, sc in enumerate(ls) for n in range(len(sc))]
for i in range(0, len(names), 12):
    write(f'../art/{grade}-{i//12+1}.html', '<meta charset=utf-8><body style="margin:0;background:#222;display:grid;grid-template-columns:repeat(3,1fr);gap:4px">' +
          ''.join(f'<div style="position:relative"><img src="../history-study/img/art/{n}.svg" style="width:100%;display:block"><b style="position:absolute;left:4px;top:2px;color:#fff;font:12px sans-serif;text-shadow:0 0 3px #000">{n}</b></div>' for n in names[i:i + 12]))
print(len(names), 'scenes,', len(images), 'pictures')
print('missing:', missing)
