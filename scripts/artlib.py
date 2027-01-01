"""장면 그림 도구: 캐릭터, 배경, 소품 (모두 SVG 문자열을 돌려줍니다)."""
import math, random

INK = '#3a2436'

def P(d, fill='none', stroke=None, w=0, extra=''):
    s = f' stroke="{stroke}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"' if stroke else ''
    return f'<path d="{d}" fill="{fill}"{s} {extra}/>'
def C(x, y, r, fill, extra=''):
    return f'<circle cx="{x:g}" cy="{y:g}" r="{r:g}" fill="{fill}" {extra}/>'
def E(x, y, rx, ry, fill, extra=''):
    return f'<ellipse cx="{x:g}" cy="{y:g}" rx="{rx:g}" ry="{ry:g}" fill="{fill}" {extra}/>'
def R(x, y, w, h, fill, r=0, stroke=None, sw=4, extra=''):
    s = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ''
    return f'<rect x="{x:g}" y="{y:g}" width="{w:g}" height="{h:g}" rx="{r}" fill="{fill}"{s} {extra}/>'
def G(x, y, s, body, extra='', flip=False):
    return f'<g transform="translate({x:g} {y:g}) scale({-s if flip else s:g} {s:g})" {extra}>{body}</g>'
def O(d, fill, w=5):
    return P(d, fill, INK, w)
def line(d, col, w, extra=''):
    return P(d, stroke=col, w=w, extra=extra)

def grad(i, stops, x2=0, y2=1):
    return f'<defs><linearGradient id="{i}" x1="0" y1="0" x2="{x2}" y2="{y2}">' + ''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in stops) + '</linearGradient></defs>'
def glow(x, y, r, col, key, a=0.9):
    return (f'<defs><radialGradient id="{key}"><stop offset="0" stop-color="{col}" stop-opacity="{a}"/><stop offset="0.35" stop-color="{col}" stop-opacity="{a*0.45:.2f}"/>'
            f'<stop offset="1" stop-color="{col}" stop-opacity="0"/></radialGradient></defs>' + C(x, y, r, f'url(#{key})'))

# ---------------- 하늘과 땅 ----------------
SKY = {
    'dawn': [(0, '#5b5fc7'), (0.4, '#a87bd1'), (0.72, '#ff9f8e'), (1, '#ffd9a0')],
    'day': [(0, '#4aa8f0'), (0.6, '#9fd6ff'), (1, '#e4f6ff')],
    'sunset': [(0, '#46418f'), (0.45, '#d2688f'), (0.8, '#ff9a62'), (1, '#ffd27f')],
    'night': [(0, '#0f1740'), (0.6, '#2a3b7c'), (1, '#4c6a9e')],
    'grey': [(0, '#6d7f9c'), (0.6, '#a9b7c9'), (1, '#d8dee6')],
    'winter': [(0, '#7d9cc9'), (0.6, '#c3d6ee'), (1, '#eef4fb')],
    'fire': [(0, '#1b1233'), (0.5, '#5a2343'), (0.85, '#c4522e'), (1, '#ff9a3c')],
}

def cloud(x, y, s=1.0, col='#ffffff', op=0.8):
    return G(x, y, s, E(0, 0, 110, 26, col) + E(-40, -18, 56, 32, col) + E(34, -10, 48, 24, col), f'opacity="{op}"')

def sky(kind='day', seed=1, sun=None):
    r = random.Random(seed)
    s = grad('sky', SKY[kind]) + R(0, 0, 1200, 800, 'url(#sky)')
    if kind in ('night', 'fire'):
        for _ in range(80):
            s += C(r.randint(0, 1200), r.randint(0, 340), r.choice([1.4, 2, 2.8]), '#fff', f'opacity="{r.uniform(.25,.9):.2f}"')
    if kind == 'night':
        x, y = sun or (940, 150)
        s += glow(x, y, 200, '#cfe8ff', 'moon') + C(x, y, 62, '#f4fbff') + C(x - 18, y - 16, 12, '#d5e6f5') + C(x + 20, y + 20, 8, '#d5e6f5')
    if kind in ('day', 'dawn', 'sunset'):
        x, y = sun or {'day': (1040, 120), 'dawn': (860, 380), 'sunset': (330, 370)}[kind]
        s += glow(x, y, 220, '#ffe9a8', 'sun') + C(x, y, 60, '#fff3c4')
        col = {'day': '#ffffff', 'dawn': '#ffd1c7', 'sunset': '#ffb59a'}[kind]
        s += cloud(200 + r.randint(-40, 60), 140, 1.1, col) + cloud(640 + r.randint(-60, 60), 90, .75, col) + cloud(1090, 240, .8, col, .6)
    if kind in ('grey', 'winter'):
        for x, y, sc in [(180, 110, 1.4), (620, 80, 1.7), (1020, 140, 1.3)]:
            s += cloud(x, y, sc, '#eef2f7', .65)
    return s

def hills(y, col, seed=2, amp=70):
    r = random.Random(seed)
    d = f'M0 {y}'
    for x in range(0, 1200, 300):
        d += f' Q{x+150} {y - r.randint(20, amp)} {x+300} {y + r.randint(-14, 14)}'
    return P(d + ' L1200 800 L0 800Z', col)

def ground(y, col, shade=None):
    s = P(f'M0 {y} Q300 {y-26} 600 {y} Q900 {y+24} 1200 {y-6} L1200 800 L0 800Z', col)
    if shade:
        s += P(f'M0 {y+110} Q300 {y+60} 640 {y+104} Q940 {y+140} 1200 {y+90} L1200 800 L0 800Z', shade)
    return s

def pine(x, y, h, col, snow=False):
    w = h * 0.42
    d = f'M{x} {y-h}'
    for k in range(1, 5):
        t = k / 4
        d += f' L{x+w*t*0.95:.0f} {y-h+h*t:.0f} L{x+w*t*0.45:.0f} {y-h+h*t*0.93:.0f}'
    d += f' L{x-w*0.45:.0f} {y-h*0.07:.0f}'
    for k in range(4, 0, -1):
        t = k / 4
        d += f' L{x-w*t*0.95:.0f} {y-h+h*t:.0f}'
        if k > 1:
            d += f' L{x-w*(t-.25)*0.6:.0f} {y-h+h*(t-.25)*1.02:.0f}'
    s = P(d + 'Z', col)
    if snow:
        s += P(f'M{x} {y-h} L{x+w*.24:.0f} {y-h*.75:.0f} L{x} {y-h*.79:.0f} L{x-w*.24:.0f} {y-h*.75:.0f}Z', '#fff')
    return s

def forest(x0, x1, base, h, col, step=46, seed=5, snow=False):
    r = random.Random(seed)
    return ''.join(pine(x + r.randint(-10, 10), base + r.randint(-8, 10), h + r.randint(-h // 4, h // 4), col, snow) for x in range(x0, x1 + 1, step))

def tree(x, y, s=1.0, crown='#5cab62', light='#7cc576', trunk='#8a5a3b'):
    b = O('M-14 0 L-10 -110 L10 -110 L14 0Z', trunk, 4)
    for cx, cy, r in [(-48, -126, 48), (48, -130, 50), (0, -172, 62), (0, -118, 56)]:
        b += C(cx, cy, r + 5, INK)
    for cx, cy, r in [(-48, -126, 48), (48, -130, 50), (0, -172, 62), (0, -118, 56)]:
        b += C(cx, cy, r, crown)
    b += C(-18, -188, 24, light) + C(-56, -138, 16, light) + C(36, -146, 14, light)
    return G(x, y, s, b)

AUTUMN = [('#e8703a', '#ffa45c'), ('#d84a3f', '#ff7b63'), ('#f0a830', '#ffd166')]

def water(y, top='#7fc6e8', bottom='#2f5f99', seed=7, shine='#eaf8ff'):
    r = random.Random(seed)
    s = grad(f'water{y}', [(0, top), (1, bottom)]) + R(0, y, 1200, 800 - y, f'url(#water{y})')
    for i in range(34):
        yy = y + 14 + r.randint(0, max(20, 790 - y))
        x = r.randint(0, 1150)
        s += R(x, yy, r.randint(30, 110), 4, shine, 2, extra=f'opacity="{r.uniform(.18,.55):.2f}"')
    return s

def snowfall(seed=9, n=110):
    r = random.Random(seed)
    return ''.join(C(r.randint(0, 1200), r.randint(0, 800), r.choice([2.5, 3.5, 5]), '#fff', f'opacity="{r.uniform(.5,.95):.2f}"') for _ in range(n))

def fireflies(seed=3, n=24, y0=430, y1=760):
    r = random.Random(seed)
    s = ''
    for _ in range(n):
        x, y = r.randint(60, 1140), r.randint(y0, y1)
        s += C(x, y, 11, '#ffef8a', 'opacity="0.18"') + C(x, y, 3.5, '#fff7b0')
    return s

def grass(y=800, col='#2f6b47', seed=8):
    r = random.Random(seed)
    s = ''
    for x in range(0, 1200, 26):
        h = r.randint(20, 54)
        s += P(f'M{x} {y} Q{x+6} {y-h} {x+r.randint(-10,24)} {y-h-14} Q{x+16} {y-h+10} {x+22} {y}Z', col)
    return s

def flowers(seed=4, y0=660, y1=780, n=18):
    r = random.Random(seed)
    s = ''
    for _ in range(n):
        x, y = r.randint(30, 1170), r.randint(y0, y1)
        col = r.choice(['#ffd6e7', '#fff3a8', '#ffffff'])
        s += ''.join(C(x + 7 * math.cos(a), y + 7 * math.sin(a), 6, col) for a in [k * 1.2566 for k in range(5)]) + C(x, y, 4, '#ffb02e')
    return s

def birds(x, y, col='#4b3a6b'):
    return ''.join(line(f'M{x+a-18} {y+b-8} Q{x+a-7} {y+b-14} {x+a} {y+b} Q{x+a+7} {y+b-14} {x+a+18} {y+b-8}', col, 4) for a, b in [(0, 0), (40, -18), (82, 12)])

# ---------------- 캐릭터 ----------------
SKIN = [('#f9d2ae', '#eab18a'), ('#f4c39c', '#e3a582'), ('#c98b62', '#b0744f'), ('#95613f', '#7c4d31')]

def _eye(x, y, iris, look, closed):
    if closed:
        return line(f'M{x-17} {y+4} Q{x} {y+18} {x+17} {y+4}', INK, 7)
    return (E(x, y, 17, 23, '#fff') + E(x + look, y + 3, 14, 19, iris) + E(x + look, y + 7, 8, 11, '#1d1020')
            + C(x + look - 5, y - 6, 6.5, '#fff') + C(x + look + 5, y + 12, 3, '#fff') + line(f'M{x-21} {y-14} Q{x} {y-32} {x+21} {y-14}', INK, 7))

def _face(mood, iris, look):
    mouth = {
        'smile': line('M-14 44 Q0 58 14 44', INK, 5),
        'joy': line('M-14 42 Q0 60 14 42', INK, 5),
        'open': O('M-15 42 Q0 70 15 42 Z', '#a33b4f', 4) + P('M-8 55 Q0 50 8 55 Q0 62 -8 55Z', '#ff8a9a'),
        'firm': line('M-10 49 Q0 45 10 49', INK, 5),
        'sad': line('M-13 54 Q0 42 13 54', INK, 5),
        'wow': E(0, 51, 10, 13, '#a33b4f', f'stroke="{INK}" stroke-width="4"'),
        'calm': line('M-11 47 Q0 52 11 47', INK, 5),
    }[mood]
    brows = {'firm': 'M-54 -38 L-18 -28 M18 -28 L54 -38', 'sad': 'M-52 -28 L-20 -40 M20 -40 L52 -28'}.get(mood, 'M-55 -30 Q-36 -40 -18 -32 M18 -32 Q36 -40 55 -30')
    closed = mood == 'joy'
    s = _eye(-36, 4, iris, look, closed) + _eye(36, 4, iris, look, closed) + line(brows, INK, 5 if mood not in ('firm', 'sad') else 6)
    s += E(-62, 34, 17, 10, '#ff7f8a', 'opacity="0.45"') + E(62, 34, 17, 10, '#ff7f8a', 'opacity="0.45"') + line('M-3 27 Q2 31 5 26', '#c97f6a', 4) + mouth
    if mood == 'sad':
        s += P('M-52 30 Q-44 46 -52 50 Q-60 46 -52 30Z', '#aee0ff')
    return s

def head(skin=0, hair='#5a3423', style='short', hat=None, mood='smile', iris='#5b3a2a', look=0, beard=None, hatcol=None):
    sk, shade = SKIN[skin]
    back = front = ''
    if style in ('bob', 'long', 'braids'):
        low = {'bob': 96, 'long': 170, 'braids': 70}[style]
        back = O(f'M-96 -20 C-116 40 -104 {low} -66 {low} L66 {low} C104 {low} 116 40 96 -20Z', hair)
    if style == 'bun':
        back = C(0, -112, 40, hair, f'stroke="{INK}" stroke-width="5"')
    b = back + C(-90, 14, 17, sk, f'stroke="{INK}" stroke-width="4"') + C(90, 14, 17, sk, f'stroke="{INK}" stroke-width="4"')
    b += O('M-92 -10 C-92 -80 -52 -105 0 -105 C52 -105 92 -80 92 -10 C92 45 58 88 0 90 C-58 88 -92 45 -92 -10Z', sk)
    b += P('M58 -74 C84 -50 90 -10 80 30 C70 66 40 86 6 89 C46 70 66 40 68 0 C70 -30 66 -55 58 -74Z', shade)
    b += _face(mood, iris, look)
    if beard:
        b += O('M-86 20 C-80 96 -40 128 0 128 C40 128 80 96 86 20 C66 60 40 56 18 38 Q0 50 -18 38 C-40 56 -66 60 -86 20Z', beard, 4) + line('M-14 56 Q0 64 14 56', INK, 4)
    if style != 'bald':
        front = O('M-96 -8 C-100 -82 -55 -116 0 -116 C58 -116 102 -80 95 -6 C76 -34 66 -58 60 -68 C40 -42 6 -38 -20 -48 C-26 -38 -44 -30 -66 -32 C-66 -46 -62 -56 -58 -62 C-76 -46 -88 -30 -96 -8Z', hair)
        front += line('M-52 -88 Q-14 -106 34 -96', '#fff', 7, 'opacity="0.28"')
    b += front
    if style == 'braids':
        for sx in (-1, 1):
            for k in range(4):
                b += E(sx * (92 + k * 2), 40 + k * 24, 17 - k * 2, 15, hair, f'stroke="{INK}" stroke-width="4"')
            b += E(sx * 98, 136, 11, 7, '#e5484d')
    if hat == 'toque':
        c = hatcol or '#e5484d'
        b += O('M-94 -60 C-82 -150 58 -164 92 -96 C126 -98 134 -62 110 -50 C102 -72 94 -76 86 -74 C40 -96 -40 -96 -94 -60Z', c) + C(114, -46, 16, '#fff3df', f'stroke="{INK}" stroke-width="4"')
    elif hat == 'tricorne':
        c = hatcol or '#3f3a5a'
        b += O('M-66 -88 C-60 -148 60 -148 66 -88Z', c) + O('M-136 -96 Q-70 -108 0 -82 Q70 -108 136 -96 Q90 -52 0 -60 Q-90 -52 -136 -96Z', c) + line('M-120 -94 Q-70 -98 0 -72 Q70 -98 120 -94', '#ffd166', 7)
    elif hat == 'brim':
        c = hatcol or '#a06c44'
        b += E(0, -82, 130, 24, c, f'stroke="{INK}" stroke-width="5"') + O('M-66 -86 C-62 -160 62 -160 66 -86 Q0 -66 -66 -86Z', c) + line('M-64 -100 Q0 -80 64 -100', '#ffd166', 12)
    elif hat == 'bonnet':
        c = hatcol or '#fff3df'
        b = O('M-112 30 C-146 -118 -62 -160 0 -160 C62 -160 146 -118 112 30 C100 66 80 74 70 76 L-70 76 C-80 74 -100 66 -112 30Z', c) + b
        b += line('M-96 -46 C-66 -136 66 -136 96 -46', '#d9577a', 18) + line('M-94 42 Q-40 98 -4 96 M94 42 Q40 98 4 96', '#d9577a', 9)
    elif hat == 'nun':
        b = O('M-118 140 C-150 -110 -70 -160 0 -160 C70 -160 150 -110 118 140Z', '#2b2b45') + b
        b += O('M-100 -30 C-92 -140 92 -140 100 -30 C60 -84 -60 -84 -100 -30Z', '#fff') + line('M-96 40 C-70 100 70 100 96 40', '#fff', 22)
    elif hat == 'shako':
        c = hatcol or '#2d2d44'
        b += O('M-68 -70 L-60 -170 L60 -170 L68 -70 Q0 -96 -68 -70Z', c) + C(0, -120, 16, '#ffd166') + C(0, -182, 15, '#e5484d', f'stroke="{INK}" stroke-width="4"') + O('M-72 -72 Q0 -108 72 -72 Q0 -62 -72 -72Z', '#1f1f30', 4)
    elif hat == 'wig':
        w = '#eeeaf2'
        b += ''.join(C(x, y, r, w, f'stroke="{INK}" stroke-width="4"') for x, y, r in [(-96, -6, 28), (96, -6, 28), (-100, 38, 24), (100, 38, 24), (-66, -76, 32), (66, -76, 32), (-24, -100, 34), (24, -100, 34)])
    elif hat == 'top':
        c = hatcol or '#2f2a3d'
        b += E(0, -86, 108, 18, c, f'stroke="{INK}" stroke-width="5"') + O('M-62 -88 L-68 -190 Q0 -206 68 -190 L62 -88 Q0 -74 -62 -88Z', c) + line('M-62 -108 Q0 -92 62 -108', '#c94a70', 16)
    elif hat == 'band':
        c = hatcol or '#2f9e8f'
        b += O('M-92 -50 Q0 -92 92 -50 L90 -30 Q0 -70 -90 -30Z', c, 4) + ''.join(C(x, y, 5, '#ffd166') for x, y in [(-56, -52), (-28, -60), (0, -63), (28, -60), (56, -52)])
    elif hat == 'kerchief':
        c = hatcol or '#4f7cff'
        b += O('M-94 -30 C-92 -140 92 -140 94 -30 C50 -74 -50 -74 -94 -30Z', c) + O('M74 -56 L124 -44 L98 -18Z', c, 4)
    elif hat == 'helmet':
        c = hatcol or '#6f7a4a'
        b += O('M-100 -44 C-100 -150 100 -150 100 -44 Q0 -76 -100 -44Z', c) + line('M-104 -46 Q0 -80 104 -46', INK, 12)
    elif hat == 'turban':
        c = hatcol or '#fff3df'
        b += O('M-98 -46 C-122 -150 122 -150 98 -46 Q0 -92 -98 -46Z', c) + line('M-92 -74 Q0 -140 78 -96 M-80 -104 Q0 -74 96 -66', '#c9bda4', 7) + C(0, -104, 13, '#d7363f', f'stroke="{INK}" stroke-width="4"')
    elif hat == 'astro':
        b += C(0, -6, 134, '#bfe6ff', f'fill-opacity="0.22" stroke="{INK}" stroke-width="7"') + line('M-96 -60 Q-70 -110 -20 -122', '#fff', 12)
    elif hat == 'crown':
        b += O('M-70 -86 L-78 -160 L-38 -122 L0 -172 L38 -122 L78 -160 L70 -86 Q0 -108 -70 -86Z', '#ffd166')
    return b

def _hand(x, y, skin):
    return C(x, y, 19, SKIN[skin][0], f'stroke="{INK}" stroke-width="4"')

def _arm(d, col):
    return line(d, INK, 42) + line(d, col, 32)

def item(kind, x, y):
    if kind == 'book':
        return G(x, y, 1, O('M-40 -30 L0 -18 L40 -30 L40 22 L0 34 L-40 22Z', '#c94a70') + O('M-32 -30 L0 -20 L32 -30 L32 14 L0 24 L-32 14Z', '#fffdf2', 3) + line('M0 -20 L0 24', INK, 3))
    if kind == 'paper':
        return G(x, y, 1, O('M-36 -50 L34 -54 L40 34 L-32 40Z', '#fffdf2', 4) + line('M-22 -30 L22 -33 M-21 -12 L24 -15 M-19 6 L16 4', '#8a7a9a', 4))
    if kind == 'lantern':
        return glow(x, y + 30, 120, '#ffb84d', f'l{int(x)}{int(y)}', .7) + G(x, y + 34, .9, line('M-18 -38 Q0 -62 18 -38', '#2a1c22', 7) + O('M-30 -36 L30 -36 L22 -20 L-22 -20Z', '#4a3540', 4) + O('M-26 -20 L26 -20 L32 44 L-32 44Z', '#ffe9a8') + P('M0 -6 C18 14 12 34 0 36 C-12 34 -18 14 0 -6Z', '#ff9f2e') + O('M-30 44 L30 44 L24 58 L-24 58Z', '#4a3540', 4))
    if kind in ('sack', 'bundle'):
        col = '#d9b77a' if kind == 'sack' else '#c9607a'
        return G(x, y + 26, 1, O('M-16 -38 C-50 -10 -58 44 0 46 C58 44 50 -10 16 -38Z', col) + O('M-20 -38 Q0 -62 24 -50 L16 -34Z', col, 4) + line('M-20 -34 L20 -34', '#7a4a2a', 7))
    if kind == 'musket':
        return G(x, y, 1, line('M-14 60 L22 -150', INK, 18) + line('M-14 60 L22 -150', '#8a5a3b', 10) + line('M8 -68 L30 -196', INK, 10) + line('M8 -68 L30 -196', '#c3cbd8', 5))
    if kind == 'pole':
        return line(f'M{x} {y+90} L{x+6} {y-200}', INK, 16) + line(f'M{x} {y+90} L{x+6} {y-200}', '#a97448', 9) + O(f'M{x-6} {y-200} L{x+8} {y-250} L{x+20} {y-200}Z', '#c3cbd8', 4)
    if kind == 'axe':
        return G(x, y, 1, line('M0 40 L0 -110', INK, 18) + line('M0 40 L0 -110', '#a97448', 10) + O('M4 -118 Q58 -132 60 -84 Q40 -74 4 -82Z', '#c3cbd8', 4))
    if kind == 'hammer':
        return G(x, y, 1, line('M0 30 L0 -70', INK, 18) + line('M0 30 L0 -70', '#a97448', 10) + R(-30, -98, 60, 34, '#9aa3b5', 6, INK))
    if kind == 'quill':
        return G(x, y, 1, O('M-4 10 C4 -60 30 -90 58 -100 C56 -60 34 -20 4 10Z', '#fff', 4) + line('M-10 24 L40 -74', INK, 3))
    if kind == 'letter':
        return G(x, y, 1, O('M-34 -24 L34 -24 L34 24 L-34 24Z', '#fffdf2', 4) + line('M-34 -24 L0 6 L34 -24', INK, 3) + C(0, 8, 9, '#e5484d'))
    if kind == 'pot':
        return G(x, y + 12, 1, E(0, 0, 36, 26, '#d8853f', f'stroke="{INK}" stroke-width="5"') + E(0, -20, 28, 8, '#a85f2a', f'stroke="{INK}" stroke-width="4"'))
    if kind == 'violin':
        return G(x, y, 1, E(-8, 12, 26, 34, '#b5652f', f'stroke="{INK}" stroke-width="5"') + line('M0 -10 L40 -74', INK, 12) + line('M-50 -20 L50 40', '#fff3df', 5))
    if kind == 'flower':
        return G(x, y, 1, line('M0 20 L0 -30', '#3f8f52', 6) + C(0, -40, 18, '#ff8fb1') + C(0, -40, 7, '#ffd166'))
    return ''

def person(x, y, s=0.7, skin=0, hair='#5a3423', style='short', hat=None, mood='smile', coat='#3f7fd8', coat2=None,
           wear='pants', arms='down', hold=None, beard=None, apron=False, belt='#ffd166', iris='#5b3a2a', look=0,
           flip=False, hatcol=None, cross=False, collar='#fff3df', shadow=True):
    """발끝이 (x, y)에 오는 캐릭터. 키는 약 480*s."""
    b = E(0, 4, 118, 17, '#000', 'opacity="0.18"') if shadow else ''
    coat2 = coat2 or 'rgba(0,0,0,0.18)'
    if wear == 'dress':
        b += E(-40, -8, 30, 15, '#3b2a2f') + E(40, -8, 30, 15, '#3b2a2f')
        b += O('M-46 -248 C-66 -180 -106 -70 -118 -16 C-52 6 52 6 118 -16 C106 -70 66 -180 46 -248Z', coat, 6)
        b += P('M20 -236 C50 -160 78 -80 116 -18 C94 -8 70 -4 52 -2 C62 -80 44 -170 20 -236Z', coat2)
    else:
        b += O('M-46 -110 L-56 -12 L-14 -12 L-4 -96 L4 -96 L14 -12 L56 -12 L46 -110Z', '#4a3f5c', 5)
        b += O('M-66 -14 Q-40 -36 -10 -14 L-10 4 L-66 4Z', '#3b2a2f', 4) + O('M10 -14 Q40 -36 66 -14 L66 4 L10 4Z', '#3b2a2f', 4)
        b += O('M-48 -248 C-66 -190 -76 -130 -74 -84 C-30 -70 30 -70 74 -84 C76 -130 66 -190 48 -248Z', coat, 6)
        b += P('M20 -236 C48 -200 60 -140 62 -86 L40 -80 C46 -140 40 -200 20 -236Z', coat2)
    if apron:
        b += O('M-36 -176 L36 -176 L58 -30 Q0 -14 -58 -30Z', '#fffdf2', 4)
    if cross:
        b += line('M-42 -232 L40 -126 M42 -232 L-40 -126', '#fff', 11) + C(0, -179, 11, '#ffd166')
    elif belt:
        b += line('M-52 -150 Q0 -132 52 -150', belt, 12)
    b += O('M-36 -246 Q0 -212 36 -246 L24 -254 Q0 -240 -24 -254Z', collar, 4)
    # 팔
    poses = {
        'down': [(-42, -226, -96, -188, -82, -118), (42, -226, 96, -188, 82, -118)],
        'up': [(-42, -226, -110, -220, -122, -322), (42, -226, 110, -220, 122, -322)],
        'wave': [(-42, -226, -96, -188, -82, -118), (42, -226, 128, -214, 130, -312)],
        'hold': [(-42, -226, -104, -140, -26, -146), (42, -226, 104, -140, 26, -146)],
        'point': [(-42, -226, -96, -188, -82, -118), (42, -226, 100, -214, 154, -244)],
        'reach': [(-42, -226, -90, -160, -34, -140), (42, -226, 100, -184, 134, -176)],
        'carry': [(-42, -226, -96, -188, -82, -118), (42, -226, 118, -168, 100, -218)],
    }[arms]
    for x1, y1, cx, cy, x2, y2 in poses:
        b += _arm(f'M{x1} {y1} Q{cx} {cy} {x2} {y2}', coat)
    if hold:
        hx, hy = (0, -158) if arms == 'hold' else (poses[1][4], poses[1][5])
        b += item(hold, hx, hy)
    for p in poses:
        b += _hand(p[4], p[5], skin)
    b += G(0, -332, 1, head(skin, hair, style, hat, mood, iris, look, beard, hatcol))
    return G(x, y, s, b, flip=flip)

# ---------------- 건물 ----------------
def window(x, y, w=40, h=48, light='#ffe9a8'):
    return R(x, y, w, h, light, 5, INK) + line(f'M{x+w/2} {y} L{x+w/2} {y+h} M{x} {y+h/2} L{x+w} {y+h/2}', INK, 3)

def house(x, y, s=1.0, wall='#f3e3c3', roof='#c0504d', lit='#ffe9a8', snow=False):
    b = R(-100, -130, 200, 130, wall, 0, INK, 5) + R(52, -226, 30, 70, '#9a6a55', 3, INK)
    b += O('M-128 -122 L0 -232 L128 -122Z', roof)
    if snow:
        b += O('M-128 -122 L0 -232 L128 -122 L96 -134 L64 -122 L24 -148 L-20 -130 L-60 -146 L-92 -122Z', '#fff', 4)
    b += window(-72, -96, light=lit) + window(34, -96, light=lit) + O('M-20 0 L-20 -72 Q0 -92 20 -72 L20 0Z', '#8a5a3b', 4) + C(10, -36, 4, '#ffd166')
    return G(x, y, s, b)

def cabin(x, y, s=1.0, snow=False, lit='#ffd978'):
    b = R(-110, -120, 220, 120, '#a8713f', 0, INK, 5)
    for i in range(1, 5):
        b += line(f'M-110 {-i*24} L110 {-i*24}', '#6f4527', 4)
    for i in range(5):
        b += C(-112, -12 - i * 24, 12, '#c9915a', f'stroke="{INK}" stroke-width="3"') + C(112, -12 - i * 24, 12, '#c9915a', f'stroke="{INK}" stroke-width="3"')
    b += R(50, -214, 36, 74, '#8d8a96', 3, INK) + O('M-136 -112 L0 -204 L136 -112Z', '#fff' if snow else '#7a4b3a')
    b += window(-74, -90, 42, 42, lit) + O('M4 0 L4 -76 L56 -76 L56 0Z', '#6f4527', 4)
    return G(x, y, s, b)

def church(x, y, s=1.0, wall='#d9d2c3', roof='#b23a48'):
    b = R(-40, -250, 80, 250, wall, 0, INK, 5) + O('M-52 -244 L0 -370 L52 -244Z', roof) + line('M0 -370 L0 -418 M-16 -402 L16 -402', INK, 7)
    b += R(30, -140, 180, 140, wall, 0, INK, 5) + O('M20 -134 L120 -214 L226 -134Z', roof)
    b += C(0, -200, 20, '#9fd6ff', f'stroke="{INK}" stroke-width="4"') + O('M-22 0 L-22 -60 Q0 -96 22 -60 L22 0Z', '#8a5a3b', 4)
    b += window(68, -100, 30, 56) + window(140, -100, 30, 56)
    return G(x, y, s, b)

def fort(x, y, w=700, s=1.0, col='#b9b2a8'):
    b = R(0, -130, w, 130, col, 0, INK, 5)
    for i in range(0, int(w), 54):
        b += R(i + 6, -158, 30, 30, col, 2, INK)
    for i in range(1, 5):
        b += line(f'M0 {-i*26} L{w} {-i*26}', '#8f877f', 3)
    for tx in (0, w - 110):
        b += R(tx, -210, 110, 210, col, 0, INK, 5) + O(f'M{tx-14} -206 L{tx+55} -284 L{tx+124} -206Z', '#5a6b8c') + window(tx + 36, -180, 36, 46)
    b += O(f'M{w/2-46} 0 L{w/2-46} -62 Q{w/2} -112 {w/2+46} -62 L{w/2+46} 0Z', '#6f4527')
    return G(x, y, s, b)

def town(x, y, s=1.0, n=4, snow=False, lit='#ffe9a8'):
    cols = [('#f3e3c3', '#c0504d'), ('#e7cfc0', '#5a6b8c'), ('#efe6d6', '#7a4b3a'), ('#dfe5d6', '#b23a48')]
    return ''.join(house(x + i * 190 * s, y - (i % 2) * 22 * s, s * (0.9 + (i % 2) * 0.15), *cols[i % 4], lit=lit, snow=snow) for i in range(int(n)))

def parliament(x, y, s=1.0, wall='#d9cdb8', fire=False):
    lit = '#ffb347' if fire else '#ffe9a8'
    b = R(-300, -170, 600, 170, wall, 0, INK, 5) + O('M-316 -166 L-290 -214 L290 -214 L316 -166Z', '#7a4b3a')
    b += R(-96, -250, 192, 250, wall, 0, INK, 5) + O('M-118 -246 L0 -322 L118 -246Z', '#b23a48') + C(0, -270, 17, lit, f'stroke="{INK}" stroke-width="4"')
    for cx in (-74, -26, 26, 74):
        b += R(cx - 9, -200, 18, 200, '#f3ecdd', 4, INK, 3)
    for cx in (-262, -208, -154, 128, 182, 236):
        b += window(cx, -134, 30, 60, lit)
    return G(x, y, s, b)

def tent(x, y, s=1.0, col='#f3ead6'):
    return G(x, y, s, O('M-110 0 L0 -160 L110 0Z', col) + O('M-30 0 L0 -108 L30 0Z', '#6f5a4a', 4) + line('M0 -160 L0 -186', INK, 7) + P('M0 -160 L110 0 L70 0Z', '#000', extra='opacity="0.12"'))

# ---------------- 탈것 ----------------
def flag(x, y, h=150, kind='uk', s=1.0):
    b = line(f'M0 0 L0 {-h}', INK, 10) + line(f'M0 0 L0 {-h}', '#c9a06a', 5) + C(0, -h - 6, 8, '#ffd166')
    top = -h + 4
    if kind == 'uk':
        b += R(4, top, 110, 70, '#2a4a9a', 3, INK) + line(f'M4 {top} L114 {top+70} M114 {top} L4 {top+70}', '#fff', 13) + line(f'M59 {top} L59 {top+70} M4 {top+35} L114 {top+35}', '#fff', 20) + line(f'M59 {top} L59 {top+70} M4 {top+35} L114 {top+35}', '#d7263d', 11)
    elif kind == 'fr':
        b += R(4, top, 110, 70, '#fff', 3, INK) + ''.join(C(x, top + y_, 6, '#e8b923') for x, y_ in [(40, 24), (80, 24), (60, 46)])
    elif kind == 'us':
        b += R(4, top, 110, 70, '#fff', 3, INK) + ''.join(R(6, top + 4 + i * 20, 106, 10, '#d7263d') for i in range(4)) + R(6, top + 2, 48, 36, '#2a4a9a')
    else:
        b += O(f'M4 {top} Q60 {top+16} 114 {top+4} L114 {top+66} Q60 {top+80} 4 {top+64}Z', kind, 4)
    return G(x, y, s, b)

def ship(x, y, s=1.0, sail='#fff7e6', kind='fr'):
    b = line('M-60 -40 L-60 -300 M50 -40 L50 -340', INK, 11) + line('M150 -50 L250 -110', INK, 8)
    for mx, top, w in [(-60, -280, 110), (50, -320, 130)]:
        b += O(f'M{mx-w/2} {top} Q{mx} {top+24} {mx+w/2} {top} Q{mx+w/2+22} {top+55} {mx+w/2} {top+100} Q{mx} {top+124} {mx-w/2} {top+100} Q{mx-w/2+22} {top+55} {mx-w/2} {top}Z', sail, 4)
        b += O(f'M{mx-w*.45} {top+122} Q{mx} {top+140} {mx+w*.45} {top+122} Q{mx+w*.45+18} {top+164} {mx+w*.45} {top+204} Q{mx} {top+222} {mx-w*.45} {top+204} Q{mx-w*.45+18} {top+164} {mx-w*.45} {top+122}Z', sail, 4)
    b += flag(50, -340, 60, kind, .7)
    b += O('M-190 -76 L-140 -76 L-130 -50 L190 -56 C170 6 120 34 40 34 L-100 34 C-150 30 -180 -10 -190 -76Z', '#8a5536') + line('M-172 -20 Q0 4 170 -24', '#ffd166', 9)
    b += ''.join(C(px, -14, 9, '#3b2a2f') for px in (-100, -40, 20, 80))
    return G(x, y, s, b)

def hull(x, y, s=1.0, col='#a85f34', rim='#f0b56d', birch=True):
    """카누/작은 배의 선체. 탄 사람을 먼저 그리고 이것을 덮습니다. (x, y)는 뱃전 가운데."""
    b = O('M-480 -46 C-430 46 -330 92 0 96 C330 92 430 42 490 -62 C390 -2 260 10 0 10 C-250 10 -380 2 -480 -46Z', col, 6)
    b += line('M-480 -46 C-380 2 -250 10 0 10 C260 10 390 -2 490 -62', rim, 11)
    if birch:
        b += line('M-410 34 C-270 70 -130 74 0 74 C180 74 330 52 420 2', '#f7d29a', 4, 'stroke-dasharray="2 20"')
    return G(x, y, s, b)

def wheel(x, y, r, col='#8a5a3b'):
    s = C(x, y, r, 'none', f'stroke="{INK}" stroke-width="17"') + C(x, y, r, 'none', f'stroke="{col}" stroke-width="9"')
    for k in range(8):
        a = k * math.pi / 4
        s += line(f'M{x} {y} L{x+r*math.cos(a):.0f} {y+r*math.sin(a):.0f}', col, 8)
    return s + C(x, y, r * .18, INK)

def wagon(x, y, s=1.0):
    b = line('M150 -70 L270 -40', INK, 12)
    b += E(-20, -132, 62, 46, '#c9607a', f'stroke="{INK}" stroke-width="5"') + E(60, -128, 56, 40, '#d9b77a', f'stroke="{INK}" stroke-width="5"') + R(-130, -172, 74, 86, '#7a8fb0', 10, INK)
    b += O('M-150 -110 L150 -110 L128 -40 L-128 -40Z', '#a8713f') + wheel(-80, -30, 46) + wheel(86, -30, 46)
    return G(x, y, s, b)

def ox(x, y, s=1.0, col='#a9744f', flip=False):
    b = ''.join(R(lx, -58, 24, 58, col, 8, INK) for lx in (-76, -36, 24, 60))
    b += E(0, -88, 100, 56, col, f'stroke="{INK}" stroke-width="5"') + O('M70 -126 C96 -170 146 -158 152 -120 C158 -84 124 -62 96 -72 Z', col)
    b += O('M92 -150 Q70 -186 88 -198 Q92 -172 110 -158Z', '#f3e3c3', 4) + O('M128 -156 Q150 -188 134 -202 Q126 -176 114 -162Z', '#f3e3c3', 4)
    b += C(122, -124, 7, INK) + E(134, -88, 24, 17, '#e8c3a0', f'stroke="{INK}" stroke-width="4"') + line('M-98 -98 Q-128 -80 -118 -46', INK, 8)
    return G(x, y, s, b, flip=flip)

def horse(x, y, s=1.0, col='#8a5536', mane='#3a2417'):
    b = line('M-98 -130 Q-158 -116 -140 -40', mane, 30)
    b += ''.join(O(f'M{lx} -110 L{lx+6} 0 L{lx+30} 0 L{lx+28} -110Z', col, 4) + R(lx + 4, -14, 30, 16, mane, 4) for lx in (-82, -46, 30, 66))
    b += E(0, -122, 110, 58, col, f'stroke="{INK}" stroke-width="5"')
    b += O('M50 -150 L104 -258 L150 -244 L104 -112Z', col) + line('M62 -164 Q76 -224 108 -266', mane, 26)
    b += O('M100 -262 C120 -296 160 -282 182 -236 C196 -208 176 -196 156 -206 C136 -216 112 -224 100 -262Z', col) + O('M112 -274 L112 -312 L134 -280Z', col, 4)
    b += C(138, -252, 7, INK) + C(176, -218, 4, INK)
    return G(x, y, s, b)

# ---------------- 실내와 소품 ----------------
def room(wall='#f0d9b5', floor='#b47b4f', trim='#8a5a3b', y=560):
    s = grad('wall', [(0, trim), (0.16, wall), (1, wall)]) + R(0, 0, 1200, y, 'url(#wall)')
    s += R(0, y, 1200, 800 - y, floor) + R(0, y - 12, 1200, 22, trim)
    for x in range(-100, 1300, 150):
        s += line(f'M{600+(x-600)*.6:.0f} {y+12} L{x} 800', '#000', 4, 'opacity="0.18"')
    return s

def view(x, y, w, h, kind='day', body=''):
    """실내의 창문. 창밖 풍경을 안에 그립니다."""
    top, bottom = {'day': ('#6fc0ff', '#dff3ff'), 'night': ('#101a48', '#3d5690'), 'winter': ('#9db8dc', '#eef4fb'), 'sunset': ('#7a5aa8', '#ffc08a')}[kind]
    k = f'v{int(x)}{int(y)}'
    s = grad(k, [(0, top), (1, bottom)]) + R(x, y, w, h, f'url(#{k})', 10, INK, 8)
    s += f'<clipPath id="c{k}"><rect x="{x+4}" y="{y+4}" width="{w-8}" height="{h-8}"/></clipPath><g clip-path="url(#c{k})">'
    if kind == 'night':
        s += C(x + w * .72, y + h * .25, 26, '#f4fbff') + ''.join(C(x + (i * 67) % w, y + (i * 43) % h, 2.5, '#fff') for i in range(1, 14))
    if kind == 'winter':
        s += ''.join(C(x + (i * 53) % w, y + (i * 37) % h, 4, '#fff') for i in range(1, 22))
    s += body + '</g>'
    return s + line(f'M{x+w/2} {y} L{x+w/2} {y+h} M{x} {y+h*.5} L{x+w} {y+h*.5}', '#8a5a3b', 9)

def table(x, y, w=500, col='#9a5f38', cloth=None):
    """(x, y)는 상판 가운데 위."""
    s = R(x - w / 2 + 30, y + 20, 34, 800 - y, col, 4, INK) + R(x + w / 2 - 64, y + 20, 34, 800 - y, col, 4, INK)
    s += R(x - w / 2, y, w, 40, col, 10, INK, 5)
    if cloth:
        s += O(f'M{x-w/2+6} {y+4} L{x+w/2-6} {y+4} L{x+w/2+16} {y+140} Q{x} {y+166} {x-w/2-16} {y+140}Z', cloth)
    return s

def candle(x, y, key='cd'):
    return glow(x, y - 70, 110, '#ffd27a', key + str(int(x)), .75) + R(x - 9, y - 52, 18, 52, '#fff3df', 4, INK, 3) + P(f'M{x} {y-90} C{x+17} {y-68} {x+10} {y-54} {x} {y-53} C{x-10} {y-54} {x-17} {y-68} {x} {y-90}Z', '#ffb02e') + R(x - 24, y - 4, 48, 12, '#c9a06a', 4, INK, 3)

def paper(x, y, w=150, h=50, lines=True):
    s = O(f'M{x-w/2} {y} L{x+w/2} {y-6} L{x+w/2+14} {y+h-8} L{x-w/2+10} {y+h}Z', '#fffdf2', 4)
    if lines:
        s += line(f'M{x-w/2+20} {y+13} L{x+w/2-18} {y+9} M{x-w/2+22} {y+27} L{x+w/2-34} {y+23}', '#9a8aaa', 4)
    return s

def fireplace(x, y, s=1.0):
    b = R(-150, -280, 300, 280, '#a59c98', 8, INK, 5) + R(-176, -308, 352, 40, '#8a5a3b', 6, INK, 5)
    for i, (px, py) in enumerate([(-130, -240), (-40, -246), (60, -236), (-122, -170), (104, -176), (-132, -100), (100, -96)]):
        b += R(px, py, 52, 34, '#bcb4ae' if i % 2 else '#8f8782', 8)
    b += O('M-92 0 L-92 -130 Q0 -230 92 -130 L92 0Z', '#3b2430') + glow(0, -50, 190, '#ffb347', 'hearth', .8)
    b += flames(0, -6, .55) + line('M-60 -6 L52 -20 M-46 -22 L62 -4', '#6f4527', 16)
    return G(x, y, s, b)

def flames(x, y, s=1.0):
    b = O('M0 -190 C50 -130 96 -108 78 -48 C66 -6 30 6 0 6 C-36 6 -76 -12 -78 -56 C-80 -96 -46 -96 -44 -142 C-18 -120 -6 -142 0 -190Z', '#ff7a2f', 4)
    b += P('M4 -120 C30 -84 50 -66 40 -34 C32 -8 16 0 2 0 C-24 0 -44 -14 -42 -40 C-40 -64 -20 -62 -18 -92 C-4 -78 0 -96 4 -120Z', '#ffd23f')
    return G(x, y, s, b)

def campfire(x, y, s=1.0):
    return glow(x, y - 40, int(230 * s), '#ffb347', f'f{int(x)}', .65) + G(x, y, s, flames(0, -10, .75) + line('M-70 6 L64 -24 M-64 -24 L70 6', INK, 26) + line('M-70 6 L64 -24 M-64 -24 L70 6', '#8a5a3b', 18))

def smoke(x, y, s=1.0, col='#cfc8d6', op=0.8):
    return G(x, y, s, ''.join(C(cx, cy, r, col) for cx, cy, r in [(0, 0, 44), (44, -24, 52), (10, -64, 48), (66, -86, 60), (20, -130, 46)]), f'opacity="{op}"')

def cannon(x, y, s=1.0, flip=False):
    return G(x, y, s, O('M-70 -74 L84 -104 L92 -76 L-56 -36Z', '#4a4a5e') + wheel(-34, -30, 40), flip=flip)

def logs(x, y, w=360, n=3):
    s = ''
    for i in range(n):
        yy = y - i * 44
        s += R(x, yy - 44, w, 46, '#9a6438', 22, INK, 5) + E(x + w - 22, yy - 21, 16, 20, '#d8a56b', f'stroke="{INK}" stroke-width="4"')
    return s

def stump(x, y, s=1.0):
    return G(x, y, s, O('M-40 0 L-32 -46 L32 -46 L40 0Z', '#8a5a3b') + E(0, -46, 32, 12, '#d8a56b', f'stroke="{INK}" stroke-width="4"') + E(0, -46, 16, 6, 'none', 'stroke="#8a5a3b" stroke-width="3"'))

def crate(x, y, w=110, h=90, col='#b9834f'):
    return R(x, y - h, w, h, col, 6, INK, 5) + line(f'M{x+10} {y-h+10} L{x+w-10} {y-10} M{x+w-10} {y-h+10} L{x+10} {y-10}', '#7a4f2d', 7)

def barrel(x, y, s=1.0):
    return G(x, y, s, O('M-46 0 C-66 -40 -66 -90 -46 -130 L46 -130 C66 -90 66 -40 46 0Z', '#a8713f') + line('M-58 -38 Q0 -26 58 -38 M-58 -96 Q0 -84 58 -96', '#55505f', 9))

def beaver(x, y, s=1.0):
    fur, belly = '#9a6238', '#d9a56e'
    b = O('M60 -30 C150 -60 190 -10 150 18 C120 34 80 16 60 -30Z', '#6a4a44') + line('M90 -22 L140 8 M112 -36 L162 -4', '#8d6d63', 4)
    b += E(0, -70, 92, 80, fur, f'stroke="{INK}" stroke-width="5"') + E(0, -48, 54, 52, belly)
    b += C(-62, -214, 24, fur, f'stroke="{INK}" stroke-width="5"') + C(62, -214, 24, fur, f'stroke="{INK}" stroke-width="5"')
    b += E(0, -164, 88, 70, fur, f'stroke="{INK}" stroke-width="5"') + E(0, -140, 46, 32, belly)
    b += _eye(-34, -180, '#3a2417', 0, False) + _eye(34, -180, '#3a2417', 0, False) + E(0, -152, 17, 11, INK)
    b += line('M-20 -134 Q0 -122 20 -134', INK, 5) + R(-14, -130, 13, 22, '#fff', 3, INK, 3) + R(1, -130, 13, 22, '#fff', 3, INK, 3)
    b += E(-46, -2, 30, 15, '#6a4a44', f'stroke="{INK}" stroke-width="4"') + E(46, -2, 30, 15, '#6a4a44', f'stroke="{INK}" stroke-width="4"')
    b += E(-36, -76, 18, 24, fur, f'stroke="{INK}" stroke-width="4"') + E(36, -76, 18, 24, fur, f'stroke="{INK}" stroke-width="4"')
    return G(x, y, s, b)

def wampum(x, y, w=360):
    s = R(x - w / 2, y - 24, w, 48, '#f3ecdd', 8, INK, 5)
    for i in range(int(w // 18) - 1):
        xx = x - w / 2 + 14 + i * 18
        for j in range(3):
            dark = (i % 6 in (2, 3)) and (j == 1 or i % 6 == 2)
            s += C(xx, y - 13 + j * 13, 5.5, '#6a4c93' if dark else '#d9cfe8')
    return s

def northstar(x, y):
    return glow(x, y, 110, '#fff6c9', 'ns', .9) + P(f'M{x} {y-46} L{x+10} {y-10} L{x+46} {y} L{x+10} {y+10} L{x} {y+46} L{x-10} {y+10} L{x-46} {y} L{x-10} {y-10}Z', '#fff8d6')

def cliff(x, y, w=520, h=430, col='#6a5a86', shade='#55486f'):
    s = O(f'M{x} {y} L{x+30} {y-h*.55} L{x+w*.2} {y-h*.68} L{x+w*.28} {y-h} L{x+w} {y-h*.94} L{x+w} {y}Z', col, 5)
    return s + P(f'M{x+w*.34} {y-h*.9} L{x+w*.46} {y-h*.5} L{x+w*.4} {y} L{x+w*.62} {y} L{x+w*.56} {y-h*.6}Z', shade)

def svg(body):
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800">' + body + '</svg>'
