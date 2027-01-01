"""한 줄 설명으로 장면을 조립합니다: 배경, 소품(이름@x,y,크기), 인물(역할~동작~표정)."""
from artlib import *

W = 1200

# ---------------- 새 소품 ----------------
def _g(body):
    return lambda x=600, y=600, s=1.0: G(x, y, s, body)

def flag2(x=1050, y=640, s=1.0, h=260, kind='ca'):
    if kind in ('uk', 'us', 'fr') or kind.startswith('#'):
        return flag(x, y, h, kind, s)
    top = -h + 4
    b = line(f'M0 0 L0 {-h}', INK, 10) + line(f'M0 0 L0 {-h}', '#c9a06a', 5) + C(0, -h - 6, 8, '#ffd166') + R(4, top, 120, 70, '#fff', 3, INK)
    if kind == 'ca':
        b += R(6, top + 2, 28, 66, '#d7263d') + R(94, top + 2, 28, 66, '#d7263d') + P(f'M64 {top+10} L70 {top+24} L82 {top+20} L78 {top+36} L88 {top+42} L70 {top+46} L68 {top+60} L60 {top+60} L58 {top+46} L40 {top+42} L50 {top+36} L46 {top+20} L58 {top+24}Z', '#d7263d')
    elif kind == 'kr':
        b += C(64, top + 35, 17, '#2a4a9a') + P(f'M47 {top+35} A17 17 0 0 1 81 {top+35} Q72 {top+45} 64 {top+35} Q56 {top+25} 47 {top+35}Z', '#d7263d') + ''.join(line(f'M{x} {top+y} l10 -8', INK, 4) for x, y in [(16, 20), (98, 20), (16, 60), (98, 60)])
    elif kind == 'un':
        b += R(6, top + 2, 116, 66, '#5aa9e6') + C(64, top + 35, 20, 'none', 'stroke="#fff" stroke-width="5"') + line(f'M44 {top+35} L84 {top+35} M64 {top+15} L64 {top+55}', '#fff', 3)
    return G(x, y, s, b)

def steamer(x=600, y=560, s=1.0):
    b = O('M-230 -60 L230 -60 L190 30 L-200 30Z', '#3f3a5a') + line('M-214 -10 L214 -10', '#d7263d', 12) + R(-140, -120, 280, 62, '#fff7e6', 8, INK, 5)
    b += ''.join(C(x_, -90, 10, '#9fd6ff', f'stroke="{INK}" stroke-width="3"') for x_ in range(-110, 120, 44))
    for fx in (-70, 40):
        b += O(f'M{fx} -120 L{fx+6} -200 L{fx+46} -200 L{fx+52} -120Z', '#d7363f') + R(fx + 4, -212, 44, 20, '#2f2a3d', 3)
    return G(x, y, s, b + smoke(-40, -250, .55) + smoke(70, -250, .55))

def train(x=600, y=660, s=1.0):
    b = line('M-560 12 L420 12', '#6a6578', 9) + ''.join(R(i, 8, 20, 18, '#7a4f2d') for i in range(-550, 420, 60))
    for cx, col in [(-390, '#b23a48'), (-180, '#3f7fd8')]:
        b += R(cx - 95, -120, 190, 96, col, 10, INK, 5) + ''.join(R(cx - 75 + i * 55, -104, 40, 38, '#ffe9a8', 5, INK, 3) for i in range(3)) + wheel(cx - 55, -10, 22, '#55505f') + wheel(cx + 55, -10, 22, '#55505f')
    b += R(-60, -110, 190, 80, '#2f2a3d', 30, INK, 5) + R(110, -170, 100, 140, '#3f3a5a', 8, INK, 5) + R(128, -152, 64, 50, '#ffe9a8', 6, INK, 3)
    b += O('M-30 -110 L-42 -180 L14 -180 L2 -110Z', '#55505f') + O('M-60 -36 L-118 4 L-40 4Z', '#d7363f') + wheel(-10, -14, 34, '#d7363f') + wheel(70, -14, 34, '#d7363f') + wheel(168, -10, 26, '#55505f') + C(-66, -78, 15, '#ffe9a8', f'stroke="{INK}" stroke-width="3"')
    return G(x, y, s, b + smoke(-14, -230, .8))

def car(x=600, y=690, s=1.0, col='#3f7fd8'):
    b = O('M-150 -30 L-150 -80 Q-140 -96 -100 -98 L-66 -150 L62 -150 L108 -98 Q152 -92 154 -64 L154 -30Z', col) + O('M-54 -138 L-82 -96 L-6 -96 L-6 -138Z', '#bfe6ff', 4) + O('M8 -138 L8 -96 L88 -96 L56 -138Z', '#bfe6ff', 4)
    return G(x, y, s, b + wheel(-88, -28, 30, '#55505f') + wheel(90, -28, 30, '#55505f'))

def plane(x=600, y=200, s=1.0, col='#8f9a6a'):
    b = O('M-170 0 Q-150 -30 60 -26 Q150 -18 160 0 Q140 24 40 24 L-140 14Z', col) + O('M-20 -8 L-70 -110 L-20 -110 L60 -12Z', col) + O('M-20 10 L-70 96 L-26 96 L56 14Z', col) + O('M-150 -6 L-186 -62 L-150 -62 L-116 -10Z', col) + line('M170 -44 L170 44', INK, 8) + C(40, -2, 13, '#bfe6ff', f'stroke="{INK}" stroke-width="3"')
    return G(x, y, s, b)

def tank(x=600, y=690, s=1.0):
    b = R(-130, -60, 260, 60, '#55505f', 30, INK, 5) + ''.join(C(i, -30, 20, '#8d8a96', f'stroke="{INK}" stroke-width="4"') for i in range(-96, 120, 48))
    b += O('M-140 -60 L-110 -110 L110 -110 L140 -60Z', '#7a8550') + O('M-60 -110 Q-50 -172 20 -170 Q70 -162 72 -110Z', '#6a7545') + line('M60 -140 L210 -156', INK, 22) + line('M60 -140 L210 -156', '#7a8550', 12)
    return G(x, y, s, b)

def factory(x=600, y=520, s=1.0):
    b = R(-220, -150, 440, 150, '#a9604c', 0, INK, 5) + ''.join(O(f'M{i} -150 L{i} -210 L{i+110} -150Z', '#7a4b3a') for i in range(-220, 220, 110))
    b += ''.join(window(i, -110, 46, 60) for i in range(-190, 180, 80))
    for cx in (-150, 150):
        b += R(cx - 20, -330, 40, 150, '#8d5a4a', 3, INK, 5) + smoke(cx, -370, .7, '#8f8a9a', .8)
    return G(x, y, s, b)

def skyline(x=0, y=500, s=1.0, night=False):
    cols = ['#6c7fa8', '#8794b8', '#55688f', '#9aa6c4', '#7486ad']
    b = ''
    for i, (bx, h, w) in enumerate([(10, 220, 100), (120, 320, 90), (220, 180, 120), (350, 380, 80), (440, 250, 130), (590, 300, 90), (690, 200, 120), (820, 350, 100), (930, 240, 110), (1050, 300, 140)]):
        b += R(bx, -h, w, h, cols[i % 5] if not night else '#1d2448', 6, INK, 4)
        for yy in range(-h + 20, -30, 44):
            for xx in range(bx + 14, bx + w - 24, 32):
                b += R(xx, yy, 16, 24, '#ffe9a8' if night and (xx + yy) % 3 else '#cfe6ff', 3)
    return G(x, y, s, b)

def sign(x=600, y=700, s=1.0, col='#fff3df'):
    return G(x, y, s, line('M0 0 L0 -200', '#8a5a3b', 12) + R(-70, -290, 140, 100, col, 10, INK, 5) + line('M-44 -262 L44 -262 M-44 -240 L44 -240 M-44 -218 L20 -218', '#c94a70', 9))

def podium(x=600, y=700, s=1.0):
    return G(x, y, s, O('M-80 0 L-64 -150 L64 -150 L80 0Z', '#8a5536') + R(-82, -168, 164, 24, '#a8713f', 6, INK) + line('M20 -168 Q36 -220 10 -232', INK, 7) + E(4, -236, 13, 17, '#55505f', f'stroke="{INK}" stroke-width="3"') + C(0, -86, 24, '#ffd166', f'stroke="{INK}" stroke-width="4"'))

def screen(x=600, y=420, s=1.0, kind='chart'):
    b = R(-170, -120, 340, 210, '#2f2a3d', 16, INK, 5) + R(-152, -102, 304, 172, '#9fd6ff', 6) + R(-30, 90, 60, 40, '#55505f', 3, INK, 4) + R(-90, 124, 180, 20, '#55505f', 8, INK, 4)
    if kind == 'chart':
        b += ''.join(R(-120 + i * 60, 50 - h, 40, h, c, 4, INK, 3) for i, (h, c) in enumerate([(50, '#ff7aa2'), (80, '#ffc83d'), (64, '#35c28f'), (130, '#8b6cf6')]))
    else:
        b += C(0, -20, 60, '#5aa9e6', f'stroke="{INK}" stroke-width="4"') + P('M-40 -50 Q-6 -70 10 -46 Q-4 -20 -34 -24Z M6 0 Q40 -20 48 6 Q36 34 12 24Z', '#6cc06a')
    return G(x, y, s, b)

def globe(x=600, y=560, s=1.0):
    b = glow(0, -90, 190, '#bfe6ff', 'globe', .6) + C(0, -90, 100, '#5aa9e6', f'stroke="{INK}" stroke-width="5"')
    b += P('M-70 -150 Q-20 -190 14 -150 Q40 -122 6 -108 Q-6 -70 -40 -80 Q-84 -100 -70 -150Z M20 -60 Q56 -96 84 -74 Q80 -30 42 -6 Q18 -20 20 -60Z', '#6cc06a', INK, 4)
    b += line('M-100 -90 L100 -90 M0 -190 Q-60 -90 0 10 M0 -190 Q60 -90 0 10', '#fff', 3, 'opacity="0.6"') + R(-14, 14, 28, 26, '#c9a06a', 4, INK, 3) + R(-60, 38, 120, 16, '#c9a06a', 7, INK, 3)
    return G(x, y, s, b)

def bigmap(x=600, y=300, s=1.0):
    b = R(-250, -160, 500, 320, '#f2e2b8', 12, '#8a5a3b', 12) + P('M-200 -90 Q-130 -140 -70 -80 Q-100 -30 -160 -20 Q-210 -40 -200 -90Z M-40 -60 Q30 -120 90 -70 Q160 -90 190 -20 Q150 40 90 20 Q40 60 0 20 Q-50 0 -40 -60Z M-140 20 Q-90 10 -80 60 Q-100 120 -130 110 Q-160 70 -140 20Z', '#a9c97a', INK, 3)
    return G(x, y, s, b + line('M-120 -60 Q0 -140 120 -30', '#d7263d', 7, 'stroke-dasharray="4 16"') + C(-120, -60, 11, '#d7263d') + C(120, -30, 11, '#2a4a9a'))

def pyramids(x=600, y=520, s=1.0):
    b = ''
    for px, w, h in [(-260, 200, 210), (200, 230, 240), (0, 300, 320)]:
        b += O(f'M{px-w} 0 L{px} {-h} L{px+w} 0Z', '#e8c170') + P(f'M{px} {-h} L{px+w} 0 L{px+w*.25} 0Z', '#c99a4e')
    return G(x, y, s, b)

def temple(x=600, y=540, s=1.0, col='#f3ead6'):
    b = R(-280, -30, 560, 30, col, 4, INK, 5) + R(-260, -54, 520, 26, col, 4, INK, 5)
    for i in range(-220, 240, 88):
        b += R(i - 20, -260, 40, 208, col, 6, INK, 4) + line(f'M{i-6} -246 L{i-6} -66 M{i+8} -246 L{i+8} -66', '#c9bda4', 4)
    return G(x, y, s, b + R(-260, -292, 520, 34, col, 4, INK, 5) + O('M-276 -290 L0 -396 L276 -290Z', col))

def colosseum(x=600, y=540, s=1.0):
    b = O('M-330 0 L-320 -250 Q-180 -300 40 -290 L70 -230 L210 -216 L230 -160 L320 -150 L330 0Z', '#e0c9a0')
    for row, yy in enumerate((-70, -150, -230)):
        for i in range(-290, [310, 210, 40][row], 70):
            b += O(f'M{i} {yy+54} L{i} {yy+22} Q{i+22} {yy-6} {i+44} {yy+22} L{i+44} {yy+54}Z', '#7a5a48', 4)
    return G(x, y, s, b)

def greatwall(x=0, y=0, s=1.0):
    d = 'M-20 640 Q200 420 420 480 Q620 540 760 380 Q900 250 1220 300'
    b = line(d, INK, 84) + line(d, '#c2b39a', 72) + line(d, '#9a8a72', 10, 'stroke-dasharray="6 26"')
    for tx, ty in [(230, 470), (560, 490), (790, 350), (1040, 290)]:
        b += R(tx - 44, ty - 100, 88, 110, '#c2b39a', 4, INK, 5) + ''.join(R(tx - 44 + i * 34, ty - 122, 20, 24, '#c2b39a', 2, INK, 4) for i in range(3)) + window(tx - 16, ty - 74, 32, 42)
    return G(x, y, s, b)

def pagoda(x=600, y=560, s=1.0):
    b = ''
    for i in range(3):
        y0, w = -i * 110, 170 - i * 34
        b += R(-w * .6, y0 - 80, w * 1.2, 80, '#b5483d', 0, INK, 5) + window(-20, y0 - 66, 40, 50) + O(f'M{-w-30} {y0-76} Q{-w*.7} {y0-96} {-w*.5} {y0-128} L{w*.5} {y0-128} Q{w*.7} {y0-96} {w+30} {y0-76}Z', '#3f5f6f')
    return G(x, y, s, b + line('M0 -350 L0 -420', INK, 8) + C(0, -420, 10, '#ffd166'))

def hanok(x=600, y=560, s=1.0):
    b = R(-200, -120, 400, 120, '#f3e9d6', 0, INK, 5) + ''.join(R(i, -110, 60, 100, '#c9915a', 2, INK, 4) + line(f'M{i+30} -110 L{i+30} -10 M{i} -60 L{i+60} -60', INK, 3) for i in (-170, -80, 20, 110))
    b += O('M-270 -118 Q-190 -130 -160 -200 Q0 -226 160 -200 Q190 -130 270 -118 Q0 -150 -270 -118Z', '#3f4a66') + line('M-160 -202 Q0 -232 160 -202', INK, 14)
    return G(x, y, s, b + R(-220, 0, 440, 30, '#a59c98', 4, INK, 4))

def mosque(x=600, y=540, s=1.0):
    b = R(-200, -150, 400, 150, '#f0dfb8', 0, INK, 5) + O('M-110 -150 C-150 -250 -40 -280 0 -330 C40 -280 150 -250 110 -150Z', '#3f8fa0') + line('M0 -330 L0 -366', INK, 6) + C(0, -374, 9, '#ffd166')
    for tx in (-260, 220):
        b += R(tx, -340, 40, 340, '#f0dfb8', 4, INK, 5) + O(f'M{tx-8} -340 L{tx+20} -410 L{tx+48} -340Z', '#3f8fa0')
    return G(x, y, s, b + ''.join(O(f'M{i} 0 L{i} -60 Q{i+24} -104 {i+48} -60 L{i+48} 0Z', '#7a5a48', 4) for i in (-168, -24, 120)))

def castle(x=600, y=540, s=1.0):
    return fort(x - 260 * s, y, 520, s)

def pyramidstep(x=600, y=540, s=1.0):
    b = ''.join(R(-260 + i * 46, -54 - i * 54, 520 - i * 92, 56, '#cbb58a', 3, INK, 5) for i in range(5))
    return G(x, y, s, b + R(-44, -330, 88, 60, '#b99a6e', 3, INK, 5) + O('M-26 0 L-14 -270 L14 -270 L26 0Z', '#e0cfa6', 4))

def telescope(x=600, y=690, s=1.0):
    return G(x, y, s, line('M0 -130 L-60 0 M0 -130 L60 0 M0 -130 L0 0', '#7a4f2d', 12) + O('M-80 -110 L70 -200 L96 -160 L-56 -74Z', '#c9a24a') + O('M70 -206 L106 -228 L136 -178 L100 -156Z', '#a8802f', 4))

def gear(x=600, y=300, s=1.0, col='#c9a24a'):
    import math
    d = 'M' + ' L'.join(f'{(70 if i % 4 < 2 else 54) * math.cos(i * math.pi / 16):.0f} {(70 if i % 4 < 2 else 54) * math.sin(i * math.pi / 16):.0f}' for i in range(32)) + 'Z'
    return G(x, y, s, O(d, col) + C(0, 0, 22, '#fff3df', f'stroke="{INK}" stroke-width="5"'))

def bulb(x=600, y=200, s=1.0):
    return G(x, y, s, glow(0, 0, 120, '#fff3a8', f'b{int(x)}', .9) + O('M-26 34 C-70 -10 -52 -74 0 -74 C52 -74 70 -10 26 34 L22 52 L-22 52Z', '#fff3a8') + R(-22, 52, 44, 30, '#9aa3b5', 6, INK, 4) + line('M-10 30 L-14 -14 L0 2 L14 -14 L10 30', '#e8962f', 5))

def chain(x=600, y=700, s=1.0):
    b = ''.join(E(-150 + i * 52, 0, 38, 20, 'none', f'stroke="{INK}" stroke-width="18"') + E(-150 + i * 52, 0, 38, 20, 'none', 'stroke="#aab3c5" stroke-width="9"') for i in (0, 1, 2, 4, 5, 6))
    return G(x, y, s, b + line('M-10 -44 L6 -18 M30 -46 L18 -16 M54 -30 L30 -6', '#ffd166', 8))

def dove(x=600, y=200, s=1.0):
    return G(x, y, s, O('M-60 10 Q-20 -6 0 -4 Q-8 -70 44 -86 Q36 -40 52 -16 Q92 -34 104 -10 Q76 -2 66 14 Q40 44 -6 30 L-70 44Z', '#fff') + C(78, -14, 5, INK) + line('M100 -8 Q130 0 140 20', '#3f8f52', 6))

def candles(x=600, y=700, s=1.0):
    return G(x, y, s, ''.join(candle(i, -abs(i) // 8 % 20, f'cn{j}') for j, i in enumerate((-150, -90, -30, 30, 90, 150))))

def shoes(x=600, y=700, s=1.0):
    b = ''
    for i, col in enumerate(['#6a4c93', '#8a5a3b', '#3f7fd8', '#c94a70', '#55505f']):
        xx = -260 + i * 130
        b += O(f'M{xx-34} 0 Q{xx-36} -34 {xx-10} -32 L{xx+6} -20 Q{xx+30} -16 {xx+30} 0Z', col, 4) + O(f'M{xx+12} 12 Q{xx+10} -18 {xx+34} -18 L{xx+48} -8 Q{xx+70} -4 {xx+70} 12Z', col, 4)
    return G(x, y, s, b)

def orangeshirt(x=600, y=420, s=1.0):
    return G(x, y, s, O('M-60 -120 L-130 -90 L-110 -20 L-70 -34 L-70 120 L70 120 L70 -34 L110 -20 L130 -90 L60 -120 Q0 -80 -60 -120Z', '#ff8a2a', 6))

def stones(x=600, y=700, s=1.0):
    return G(x, y, s, ''.join(O(f'M{i-44} 0 L{i-44} -{h} Q{i} -{h+52} {i+44} -{h} L{i+44} 0Z', '#b9b2c0') for i, h in [(-260, 90), (-130, 120), (0, 150), (130, 110), (260, 95)]))

def cranes(x=600, y=300, s=1.0):
    b = ''
    for i, col in enumerate(['#ff7aa2', '#ffc83d', '#5aa9e6', '#35c28f', '#8b6cf6', '#ff914d', '#fff']):
        xx, yy = (i * 157) % 760 - 380, (i * 89) % 220 - 110
        b += G(xx, yy, 1, O('M0 0 L-60 -34 L-14 10Z', col, 4) + O('M0 0 L64 -44 L16 12Z', col, 4) + O('M-16 8 L0 0 L18 10 L2 30Z', col, 4) + line('M-14 10 L-44 30', INK, 5))
    return G(x, y, s, b)

def wire(x=0, y=640, s=1.0):
    b = ''
    for px in range(40, 1200, 150):
        b += line(f'M{px} 40 L{px+10} -60', '#55433a', 12)
    b += line('M0 -40 Q300 -6 600 -40 Q900 -70 1200 -30 M0 -6 Q300 -50 600 -8 Q900 20 1200 -10', '#3a3440', 5) + ''.join(line(f'M{i} -30 l14 -14 M{i} -44 l14 14', '#3a3440', 4) for i in range(30, 1200, 70))
    return G(x, y, s, b)

def sandbags(x=600, y=760, s=1.0):
    return G(x, y, s, ''.join(R(-600 + i * 104 + (r % 2) * 50, -r * 44 - 44, 102, 46, '#b8a67a', 20, INK, 4) for r in range(2) for i in range(12)))

def poppies(x=0, y=0, s=1.0):
    r = random.Random(3)
    b = ''
    for _ in range(70):
        px, py = r.randint(20, 1180), r.randint(600, 790)
        b += line(f'M{px} {py+26} L{px} {py}', '#3f7a45', 4) + C(px, py, r.randint(9, 16), '#e8323c', f'stroke="{INK}" stroke-width="2"') + C(px, py, 4, INK)
    return b

def wheat(x=0, y=0, s=1.0):
    r = random.Random(4)
    b = ''
    for px in range(0, 1200, 20):
        py = r.randint(640, 780)
        b += line(f'M{px} 800 Q{px+6} {py+40} {px+r.randint(-8,16)} {py}', '#c99a2e', 5) + E(px + 4, py - 6, 7, 20, '#ffd45c', f'stroke="#a8791f" stroke-width="3"')
    return b

def tractor(x=600, y=690, s=1.0):
    return G(x, y, s, R(-40, -110, 150, 70, '#d7363f', 8, INK, 5) + R(-110, -190, 90, 130, '#d7363f', 8, INK, 5) + R(-94, -174, 58, 56, '#bfe6ff', 5, INK, 3) + line('M60 -110 L60 -180', INK, 14) + wheel(-70, -40, 60, '#55505f') + wheel(86, -20, 34, '#55505f') + smoke(66, -220, .35))

def mine(x=600, y=560, s=1.0):
    return G(x, y, s, O('M-280 0 Q-180 -330 0 -330 Q180 -330 280 0Z', '#8a7a6a') + O('M-100 0 L-100 -150 L100 -150 L100 0Z', '#2a2030') + line('M-108 0 L-108 -160 L108 -160 L108 0', '#a8713f', 22) + line('M-60 0 L-140 80 M60 0 L140 80', '#55505f', 10))

def hoop(x=600, y=700, s=1.0):
    return G(x, y, s, line('M0 0 L0 -330', '#55505f', 16) + R(-70, -400, 140, 90, '#fff', 8, INK, 5) + E(0, -318, 44, 13, 'none', 'stroke="#ff7a2f" stroke-width="10"') + line('M-36 -312 L-20 -260 L20 -260 L36 -312 M-14 -306 L-6 -260 M14 -306 L6 -260', '#fff', 4) + C(-130, -420, 30, '#ff914d', f'stroke="{INK}" stroke-width="4"') + line('M-160 -420 L-100 -420 M-130 -450 L-130 -390', INK, 3))

def radio(x=600, y=560, s=1.0):
    return G(x, y, s, O('M-100 0 L-100 -100 Q0 -200 100 -100 L100 0Z', '#a8713f') + C(0, -92, 44, '#6a4a34', f'stroke="{INK}" stroke-width="4"') + line('M-26 -112 L26 -112 M-34 -92 L34 -92 M-26 -72 L26 -72', '#c9a06a', 6) + C(-56, -28, 13, '#ffd166', f'stroke="{INK}" stroke-width="3"') + C(56, -28, 13, '#ffd166', f'stroke="{INK}" stroke-width="3"') + line('M120 -110 q30 30 0 60 M146 -130 q50 50 0 100', '#8b6cf6', 8))

def money(x=600, y=700, s=1.0):
    return G(x, y, s, ''.join(E(px, -k * 16, 40, 13, '#ffd166', f'stroke="{INK}" stroke-width="4"') for px, n in [(-70, 4), (20, 7), (110, 3)] for k in range(n)))

def rocket(x=600, y=400, s=1.0):
    return G(x, y, s, O('M-36 60 L-36 -80 Q-36 -170 0 -200 Q36 -170 36 -80 L36 60Z', '#f3f6fb') + C(0, -90, 18, '#9fd6ff', f'stroke="{INK}" stroke-width="4"') + O('M-36 0 L-80 80 L-36 60Z', '#d7363f') + O('M36 0 L80 80 L36 60Z', '#d7363f') + flames(0, 66, .001) + P('M-26 62 Q0 180 26 62Z', '#ffb02e', INK, 4))

def moon(x=0, y=600, s=1.0):
    return ground(600, '#b9b6c6', '#a5a1b4') + ''.join(E(px, py, rx, rx * .32, '#8f8ba0') for px, py, rx in [(160, 680, 70), (940, 660, 90), (620, 750, 60), (380, 640, 34)])

def earth(x=950, y=170, s=1.0):
    return G(x, y, s, glow(0, 0, 160, '#9fd6ff', 'earth', .8) + C(0, 0, 74, '#4a90e2') + P('M-52 -34 Q-14 -64 12 -36 Q20 -6 -14 -2 Q-44 0 -52 -34Z M10 18 Q44 -2 58 22 Q38 60 16 50Z', '#6cc06a') + P('M-60 -10 Q0 -26 60 -40', stroke='#fff', w=8, extra='opacity="0.6"'))

def berlinwall(x=0, y=560, s=1.0):
    b = R(0, -170, 470, 170, '#b9b4bf', 0, INK, 6) + R(730, -170, 470, 170, '#b9b4bf', 0, INK, 6) + R(0, -194, 470, 30, '#d5d1da', 14, INK, 5) + R(730, -194, 470, 30, '#d5d1da', 14, INK, 5)
    for i, c in enumerate(['#ff7aa2', '#5aa9e6', '#ffc83d', '#35c28f', '#8b6cf6', '#ff914d']):
        px = [40, 180, 330, 780, 920, 1070][i]
        b += P(f'M{px} -60 q30 -70 60 -20 t60 -10', stroke=c, w=16)
    return G(x, y, s, b + ''.join(O(f'M{px} 0 l26 -34 l30 12 l-10 22Z', '#b9b4bf', 4) for px in (480, 560, 650)))

def liberty(x=600, y=560, s=1.0):
    green = '#7fc2a8'
    b = R(-70, -90, 140, 90, '#c9b79a', 4, INK, 5) + O('M-52 -90 L-34 -250 Q0 -270 34 -250 L52 -90Z', green) + C(0, -282, 30, green, f'stroke="{INK}" stroke-width="5"')
    b += ''.join(line(f'M{dx*22} {-306} L{dx*40} {-344+abs(dx)*8}', '#7fc2a8', 9) for dx in (-2, -1, 0, 1, 2)) + line('M26 -232 L70 -340', INK, 24) + line('M26 -232 L70 -340', green, 15) + flames(74, -356, .3) + R(-64, -228, 40, 56, green, 4, INK, 4)
    return G(x, y, s, b)

def parl(x=600, y=540, s=1.0):
    b = R(-340, -150, 680, 150, '#d9cdb8', 0, INK, 5) + O('M-356 -146 L-330 -200 L330 -200 L356 -146Z', '#4f8f7a') + R(-56, -360, 112, 360, '#d9cdb8', 0, INK, 5) + O('M-70 -354 L0 -470 L70 -354Z', '#4f8f7a')
    b += C(0, -300, 30, '#fff', f'stroke="{INK}" stroke-width="5"') + line('M0 -300 L0 -320 M0 -300 L14 -292', INK, 5) + O('M-26 0 L-26 -70 Q0 -110 26 -70 L26 0Z', '#6f4527') + ''.join(window(i, -120, 30, 60) for i in (-310, -250, -190, -130, 100, 160, 220, 280))
    return G(x, y, s, b)

PROPS = dict(house=house, cabin=cabin, church=church, castle=castle, tent=tent, tree=tree, wagon=wagon, horse=horse, ox=ox, barrel=barrel, beaver=beaver,
             campfire=campfire, smoke=smoke, cannon=cannon, cliff=lambda x=900, y=520, s=1.0: G(x, y, s, cliff(-260, 0)), ship=ship, steamer=steamer, train=train, car=car, plane=plane, tank=tank, factory=factory,
             sign=sign, podium=podium, screen=screen, globe=globe, map=bigmap, pyramids=pyramids, temple=temple, colosseum=colosseum, greatwall=greatwall, pagoda=pagoda,
             hanok=hanok, mosque=mosque, ziggurat=pyramidstep, telescope=telescope, gear=gear, bulb=bulb, chain=chain, dove=dove, candles=candles, shoes=shoes,
             orangeshirt=orangeshirt, stones=stones, cranes=cranes, wire=wire, sandbags=sandbags, poppies=poppies, wheat=wheat, tractor=tractor, mine=mine, hoop=hoop,
             radio=radio, money=money, rocket=rocket, moon=moon, earth=earth, berlinwall=berlinwall, liberty=liberty, parliament=parl, flag=flag2,
             town=town, skyline=skyline, northstar=lambda x=900, y=140, s=1.0: northstar(x, y), birds=lambda x=500, y=180, s=1.0: birds(x, y),
             wampum=lambda x=600, y=640, s=1.0: G(x, y, s, wampum(0, 0)), logs=lambda x=400, y=720, s=1.0: G(x, y, s, logs(0, 0)),
             paper=lambda x=600, y=620, s=1.0: G(x, y, s, paper(0, 0, 200, 60)), crate=lambda x=600, y=740, s=1.0: G(x, y, s, crate(0, 0)),
             canoe=lambda x=600, y=640, s=1.0: hull(x, y, .5 * s), boat=lambda x=600, y=640, s=1.0: hull(x, y, .45 * s, '#6f5148', '#a98b6a', False))

# ---------------- 배경 ----------------
ROOMS = {'warm': ('#e7c79c', '#9a6742', '#8a5a3b'), 'hall': ('#8f5f6a', '#6a4432', '#c9a24a'), 'office': ('#bcd0d6', '#8a6a52', '#4f6f7f'),
         'class': ('#dfe3ee', '#a97650', '#7b6a8f'), 'dark': ('#5a4a6a', '#5a3f38', '#3a2a4a'), 'green': ('#3f6f6a', '#7a4f38', '#c9a24a'), 'work': ('#bfa98f', '#7f5a42', '#5a4636')}

def background(spec, seed):
    kind, land = spec.split()
    if kind == 'room':
        wall, floor, trim = ROOMS[land]
        night = land in ('dark', 'warm')
        return room(wall, floor, trim) + view(80, 100, 220, 270, 'night' if night else 'day') + view(900, 100, 220, 270, 'night' if night else 'day')
    if kind == 'space':
        return sky('night', seed, (-200, -200))
    b = sky(kind, seed)
    snow = kind == 'winter'
    night = kind in ('night', 'fire')
    tone = lambda day, dark, white: white if snow else dark if night else day
    if land == 'field':
        b += hills(420, tone('#8fc07a', '#223363', '#dfe9f6'), seed) + ground(500, tone('#86bf66', '#1c2a54', '#eef4fb'), tone('#6aa553', '#17234a', '#dfeaf6'))
    elif land == 'forest':
        b += forest(0, 1200, 470, 200, tone('#3f7a63', '#223363', '#4a6f7f'), 58, seed, snow) + forest(0, 1200, 520, 140, tone('#5a9a66', '#17234a', '#5f8291'), 90, seed + 1, snow) + ground(520, tone('#a9c46a', '#1c2a54', '#eef4fb'), tone('#95b158', '#17234a', '#dfeaf6'))
    elif land == 'town':
        b += hills(420, tone('#86b88a', '#223363', '#dfe9f6'), seed) + ground(500, tone('#d6c19a', '#2c3a5c', '#eef4fb'), tone('#c6ac80', '#243050', '#dfeaf6'))
    elif land == 'city':
        b += skyline(0, 500, 1, night) + ground(500, tone('#b9bfcc', '#2a2f4a', '#eef4fb'), tone('#a4abbb', '#222640', '#dfeaf6'))
    elif land == 'sea':
        b += water(430, tone('#7fc6e8', '#33508a', '#a9c9e0'), tone('#2f5f99', '#0f1a44', '#4f77a0'), seed)
    elif land == 'river':
        b += hills(400, tone('#7fae8f', '#223363', '#dfe9f6'), seed) + water(450, tone('#8fd0ee', '#33508a', '#a9c9e0'), tone('#3d7ab0', '#0f1a44', '#4f77a0'), seed) + ground(600, tone('#86bf66', '#1c2a54', '#eef4fb'), tone('#6aa553', '#17234a', '#dfeaf6'))
    elif land == 'mountain':
        for x, w, h in [(150, 320, 330), (620, 420, 430), (1060, 330, 300)]:
            b += O(f'M{x-w} 520 L{x} {520-h} L{x+w} 520Z', tone('#7a86a8', '#33406a', '#8fa0c0')) + P(f'M{x} {520-h} L{x+w*.28:.0f} {520-h*.72:.0f} L{x+w*.08:.0f} {520-h*.76:.0f} L{x-w*.1:.0f} {520-h*.68:.0f} L{x-w*.28:.0f} {520-h*.72:.0f}Z', '#fff')
        b += forest(0, 1200, 530, 110, tone('#3f6a55', '#17234a', '#4a6f7f'), 44, seed, snow) + ground(530, tone('#8aa866', '#1c2a54', '#eef4fb'), tone('#789455', '#17234a', '#dfeaf6'))
    elif land == 'desert':
        b += hills(430, tone('#e8c58a', '#4a3f6a', '#e8d8b8'), seed, 90) + ground(500, tone('#f0d59a', '#5a4a6a', '#f0e4cc'), tone('#e0bd78', '#4a3c5c', '#e4d4b4'))
    elif land == 'mud':
        b += hills(430, '#6a5f55', seed) + ground(500, '#8a7660', '#75634f') + ''.join(line(f'M{x} 520 l{8} -90 l-30 -30 m30 30 l28 -40', '#3f342c', 10) for x in (120, 520, 1080)) + ''.join(E(x, y, 90, 24, '#5f5040') for x, y in [(260, 640), (800, 600), (620, 740)])
    return b

# ---------------- 인물 ----------------
def _p(**k):
    return k
ROLES = {
    'maliking': _p(skin=3, hair='#1c1410', coat='#e8b23a', wear='dress', hat='crown', beard='#1c1410'),
    'joking': _p(skin=1, hair='#201820', coat='#b83232', wear='dress', hat='top', hatcol='#1f1a28', belt='#ffd166'),
    'man': _p(coat='#3f7fd8'), 'woman': _p(coat='#c94a70', wear='dress', style='long', hair='#6b3b27'), 'lady': _p(coat='#6a4c93', wear='dress', style='long', hat='bonnet'),
    'gent': _p(coat='#37507f', hat='top', belt=None), 'wig': _p(coat='#7a3b69', hat='wig'), 'worker': _p(coat='#7a8f5a', hat='kerchief', hatcol='#6a6f99', apron=True),
    'farmer': _p(coat='#b5653b', hat='brim'), 'child': _p(coat='#ff8a65', size=.66), 'girl': _p(coat='#35a58f', wear='dress', style='braids', hair='#a8602f', size=.66),
    'elder': _p(coat='#6a6f99', hair='#b9b6c6', beard='#b9b6c6'), 'indig': _p(skin=2, hair='#241a22', style='braids', hat='band', coat='#b5653b', belt='#2f9e8f'),
    'indigw': _p(skin=2, hair='#241a22', style='braids', coat='#6a8f4e', wear='dress'), 'black': _p(skin=3, hair='#241a22', coat='#3f8f8f'),
    'blackw': _p(skin=3, hair='#241a22', style='bun', coat='#8f4f7a', wear='dress'), 'asian': _p(skin=1, hair='#201820', coat='#4f6f9f'), 'asianw': _p(skin=1, hair='#201820', style='bob', coat='#c9607a', wear='dress'),
    'suit': _p(coat='#33415f', belt=None, style='short'), 'suitw': _p(coat='#4f5f8f', style='bob', belt=None), 'teen': _p(coat='#8b6cf6', belt=None), 'teenw': _p(coat='#ff7aa2', style='bob', belt=None, skin=2, hair='#241a22'),
    'soldier': _p(coat='#8a8f55', hat='helmet', cross=False, belt='#5a5030', mood='firm'), 'soldier2': _p(coat='#6a7a8a', hat='helmet', belt='#3a4450', mood='firm'),
    'police': _p(coat='#d7363f', hat='brim', hatcol='#8a5a3b', cross=False), 'redcoat': _p(coat='#d7363f', hat='shako', cross=True, mood='firm'), 'sailor': _p(coat='#33508a', hat='kerchief', hatcol='#fff'),
    'nurse': _p(coat='#f3f6fb', wear='dress', style='bun', hat='kerchief', hatcol='#fff', belt='#d7363f'), 'scientist': _p(coat='#f3f6fb', belt=None, style='short', hair='#55433a'),
    'king': _p(coat='#8f2f5a', hat='crown', beard='#8a5a3b'), 'queen': _p(coat='#8f2f5a', hat='crown', wear='dress', style='long', hair='#a8502f'),
    'monk': _p(coat='#8a6a48', style='bald', belt='#e8d8b0'), 'knight': _p(coat='#9aa3b5', hat='helmet', belt='#d7363f', mood='firm'),
    'egypt': _p(skin=2, hair='#241a22', style='bob', coat='#f3ead6', hat='band', hatcol='#d9a92e'), 'greek': _p(skin=1, coat='#f3ead6', wear='dress', belt='#d9a92e'),
    'roman': _p(skin=1, coat='#b23a48', hat='helmet', hatcol='#c9a24a', belt='#ffd166'), 'sage': _p(skin=1, coat='#f3ead6', wear='dress', beard='#d8d4de', hair='#d8d4de', belt=None),
    'hanfu': _p(skin=1, hair='#201820', style='bun', coat='#b23a48', wear='dress', belt='#ffd166'), 'hanbok': _p(skin=1, hair='#201820', style='braids', coat='#ff7aa2', wear='dress', belt='#fff3df', collar='#fff'),
    'seonbi': _p(skin=1, hair='#201820', coat='#e8eef6', wear='dress', hat='top', hatcol='#1f1a28', belt='#3f7fd8', beard=None),
    'mesopo': _p(skin=2, hair='#241a22', style='long', beard='#241a22', coat='#c99a4e', wear='dress'), 'turban': _p(skin=2, hair='#241a22', coat='#3f8fa0', hat='turban', beard='#241a22'),
    'maya': _p(skin=2, hair='#201820', coat='#2f9e8f', hat='band', hatcol='#d9a92e'), 'african': _p(skin=3, hair='#201820', coat='#d9a92e', hat='band', hatcol='#c94a70'),
    'miner': _p(coat='#8a7a6a', hat='helmet', hatcol='#d9a92e'), 'astro': _p(coat='#f3f6fb', hat='astro', belt='#8d8a96'),
}
ARMS = {'up', 'wave', 'hold', 'point', 'reach', 'carry', 'down'}
MOODS = {'smile', 'joy', 'open', 'firm', 'sad', 'wow', 'calm'}
ITEMS = {'book', 'paper', 'lantern', 'sack', 'bundle', 'musket', 'pole', 'axe', 'hammer', 'quill', 'letter', 'pot', 'violin', 'flower'}
SKINS = [0, 1, 2, 3]

def people(spec, row_y=752):
    toks = spec.split()
    if not toks:
        return ''
    n = len(toks)
    size = .74 if n <= 3 else .66 if n <= 5 else .54
    gap = min(270, 1060 / n)
    x0 = 600 - gap * (n - 1) / 2
    out = ''
    for i, tok in enumerate(toks):
        pos = None
        if '@' in tok:
            tok, pos = tok.split('@')
        parts = tok.split('~')
        k = dict(ROLES[parts[0]])
        s = size * k.pop('size', 1)
        x, y = x0 + i * gap, row_y + (i % 2) * 18
        if pos:
            v = [float(a) for a in pos.split(',')]
            x = v[0]
            if len(v) > 1:
                y = v[1]
            if len(v) > 2:
                s = v[2]
        mood = k.pop('mood', None)
        for m in parts[1:]:
            if m in ARMS:
                k['arms'] = m
            elif m in MOODS:
                mood = m
            elif m in ITEMS:
                k['hold'] = m
                k.setdefault('arms', 'carry' if m in ('musket', 'pole', 'axe', 'hammer', 'lantern', 'flower', 'sack') else 'hold')
        mood = mood or ('smile', 'calm', 'smile', 'joy')[i % 4]
        k.setdefault('look', 6 if x < 600 else -6)
        out += person(x, y, round(s, 2), mood=mood, **k)
    return out

def compose(seed, spec, props='', who=''):
    b = background(spec, seed)
    front = ''
    for tok in props.split():
        name, _, pos = tok.partition('@')
        name, *opt = name.split(':')
        args = [float(a) for a in pos.split(',')] if pos else []
        extra = {}
        if name == 'flag' and opt:
            extra['kind'] = opt[0]
        if name == 'screen' and opt:
            extra['kind'] = opt[0]
        piece = PROPS[name](*args, **extra)
        if name in ('table',):
            front += piece
        elif name in ('wheat', 'poppies', 'sandbags'):
            front += piece
        else:
            b += piece
    b += people(who)
    if 'desks' in props.split():
        pass
    b += front
    if spec.startswith('winter'):
        b += snowfall(seed)
    return svg(b)

PROPS['table'] = lambda x=600, y=650, s=1.0: table(x, y, 640 * s, '#8a5536') + paper(x, y - 14, 200, 44)
PROPS['desks'] = lambda x=600, y=650, s=1.0: table(x - 300, y, 320, '#8a5536') + table(x + 300, y, 320, '#8a5536')
