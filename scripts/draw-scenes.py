#!/usr/bin/env python3
"""7학년 장면 그림을 img/art/<단원>-<과>-<번호>.svg 로 그립니다. 실행: python scripts/draw-scenes.py
모두 상상해 그린 그림이며 실존 인물의 얼굴을 재현하지 않습니다."""
import os, sys
sys.dont_write_bytecode = True
from artlib import *

SCENES = {}
def scene(name):
    def add(fn):
        SCENES[name] = fn
        return fn
    return add

# 자주 쓰는 인물
def trader(x, y, s=.7, **k):
    return person(x, y, s, **{**dict(skin=0, hair='#5a3423', hat='brim', coat='#6a8f4e'), **k})
def indigenous(x, y, s=.7, **k):
    return person(x, y, s, **{**dict(skin=2, hair='#241a22', style='braids', hat='band', coat='#b5653b', belt='#2f9e8f'), **k})
def redcoat(x, y, s=.6, **k):
    return person(x, y, s, **{**dict(skin=0, hair='#6b3b27', hat='shako', coat='#d7363f', cross=True, mood='firm'), **k})
def whitecoat(x, y, s=.6, **k):
    return person(x, y, s, **{**dict(skin=1, hair='#3a2417', hat='tricorne', coat='#e9e6f0', cross=True, mood='firm'), **k})
def woman(x, y, s=.7, **k):
    return person(x, y, s, **{**dict(skin=0, hair='#6b3b27', style='long', wear='dress', hat='bonnet', coat='#c94a70'), **k})
def gent(x, y, s=.7, **k):
    return person(x, y, s, **{**dict(skin=0, hair='#3a2417', coat='#37507f', belt=None), **k})
def soldiers(xs, y, s, fn, **k):
    return ''.join(fn(x, y - (i % 2) * 12, s, hold='musket', arms='carry', **k) for i, x in enumerate(xs))

# ================= 1단원: 누벨프랑스 =================
@scene('g7u1-1-1')
def _():
    b = sky('sunset') + hills(420, '#8a6bb5', 3) + forest(0, 420, 470, 110, '#4a4580') + cliff(760, 520, 520, 330) + fort(900, 235, 260, .8) + water(500, '#d99ac0', '#37407f')
    b += P('M0 560 Q200 520 470 545 Q640 565 700 520 L1200 500 L1200 590 Q800 640 520 600 Q300 570 0 640Z', '#4f7a58')
    b += town(300, 565, .55, 4) + flag(620, 520, 150, 'fr', .9) + ship(190, 690, .72)
    b += person(830, 742, .34, coat='#3f7fd8', hat='toque') + indigenous(910, 752, .34) + hull(870, 742, .26) + birds(520, 210)
    return b

@scene('g7u1-1-2')
def _():
    b = sky('day') + hills(430, '#7fae8f', 4) + forest(0, 1200, 500, 150, '#3f7a63') + water(500, '#8fd0ee', '#3d7ab0') + ground(610, '#79b866', '#5c9a55')
    b += cabin(160, 620, 1.1) + barrel(330, 660, .8) + crate(1010, 690, 130, 100)
    b += indigenous(470, 760, .78, arms='reach', hold='bundle', look=6, mood='smile') + trader(760, 760, .78, arms='reach', hold='pot', flip=True, hat='toque', coat='#3f7fd8', look=6, mood='open')
    b += indigenous(310, 775, .66, coat='#7a8f4e', hatcol='#c94a70', look=6) + woman(930, 775, .62, coat='#6a4c93', hat='kerchief', look=-6)
    for i, c in enumerate(['#9a6238', '#7a4a2a', '#b07c4f']):
        b += E(615, 752 - i * 26, 78, 22, c, f'stroke="{INK}" stroke-width="5"')
    return b + grass(col='#4d8a4a')

@scene('g7u1-1-3')
def _():
    b = sky('grey') + water(430, '#7fa8c4', '#28466e') + P('M360 520 Q560 450 800 470 Q1040 440 1200 470 L1200 800 L480 800 Q420 640 360 520Z', '#8d8a78')
    b += town(640, 420, .45, 4) + fort(520, 545, 620, .95) + flag(860, 420, 170, 'fr')
    b += P('M560 550 Q700 520 1200 540 L1200 800 L640 800Z', '#6f8a5c') + ship(240, 590, .85) + ship(470, 730, .6)
    b += whitecoat(900, 760, .55, hold='musket', arms='carry') + woman(1040, 770, .55) + birds(160, 190, '#fff') + birds(760, 130, '#fff')
    return b

@scene('g7u1-2-1')
def _():
    b = sky('day') + hills(260, '#7fae8f', 5, 60) + forest(0, 1200, 300, 70, '#3f7a63', 34)
    b += R(0, 300, 1200, 500, '#7dbb5e')
    cols = ['#e8c75a', '#9ccc5a', '#d9a94e', '#7fb352', '#f0d878', '#a7c95c', '#cfa04a']
    for i, c in enumerate(cols):
        x0, x1 = 300 + i * 86, 300 + (i + 1) * 86
        t0, t1 = -260 + i * 245, -260 + (i + 1) * 245
        b += O(f'M{x0} 300 L{x1} 300 L{t1} 640 L{t0} 640Z', c, 4)
        b += line(f'M{(x0+x1)/2} 310 L{(t0+t1)/2} 630', '#000', 5, 'opacity="0.14" stroke-dasharray="6 18"')
    b += P('M0 640 Q400 600 800 640 Q1000 660 1200 630 L1200 800 L0 800Z', '#a98b5c') + water(665, '#86cdec', '#3a6fa8')
    for x in (130, 400, 660, 920, 1100):
        b += house(x, 650, .42)
    b += trader(520, 500, .24, coat='#d7363f') + ox(610, 500, .34) + person(760, 770, .25, coat='#c94a70', hat='toque') + hull(760, 762, .22) + birds(900, 150)
    return b

@scene('g7u1-2-2')
def _():
    b = sky('day') + hills(450, '#8fc07a', 6) + tree(120, 560, 1.3) + tree(1110, 540, 1.1, '#4f9a5a') + ground(560, '#8cc56a', '#6faa57')
    b += R(520, 190, 360, 400, '#cdbfae', 0, INK, 6) + O('M490 196 L700 60 L910 196Z', '#8a5a3b', 6) + window(590, 260, 60, 70) + window(750, 260, 60, 70)
    for yy in range(220, 580, 54):
        for xx in range(540, 860, 110):
            b += R(xx + (yy // 54 % 2) * 30, yy, 62, 26, '#b5a796', 10)
    b += O('M650 590 L650 450 Q700 400 750 450 L750 590Z', '#6f4527') + P('M850 600 Q960 570 1040 640 L1200 660 L1200 720 Q940 700 850 640Z', '#6cc3e6') + wheel(900, 500, 140)
    b += person(290, 760, .74, coat='#b5653b', hat='toque', hold='sack', arms='hold', mood='open', look=6) + person(450, 775, .68, coat='#4f7cff', hat='kerchief', hold='sack', arms='hold', style='bob', wear='dress')
    b += trader(700, 760, .72, coat='#6a4c93', hat='brim', arms='wave', mood='joy', apron=True) + crate(1000, 760, 100, 80) + flowers()
    return b

@scene('g7u1-2-3')
def _():
    b = room('#e7c79c', '#9a6742') + view(80, 100, 230, 230, 'night', P('M60 330 Q200 250 330 330 L330 340 L60 340Z', '#fff'))
    b += fireplace(640, 570, 1.05) + R(900, 150, 220, 20, '#8a5a3b', 6, INK) + barrel(950, 150, .45) + item('pot', 1060, 130)
    b += woman(250, 730, .72, coat='#3f7fd8', hat='kerchief', hatcol='#fff3df', arms='hold', mood='calm', look=6) + wheel(380, 640, 70, '#b9834f') + R(320, 690, 130, 18, '#8a5a3b', 6, INK) + line('M340 708 L326 770 M430 708 L446 770', INK, 12)
    b += gent(880, 745, .74, coat='#b5483d', hold='violin', arms='hold', mood='joy', hat='toque', belt='#ffd166')
    b += person(1060, 765, .55, coat='#6a8f4e', mood='joy', arms='up') + woman(690, 785, .52, coat='#ff8a65', style='braids', hat=None, mood='open', arms='wave')
    return b

@scene('g7u1-3-1')
def _():
    b = sky('dawn') + hills(430, '#8a6bb5', 7) + forest(0, 340, 490, 140, '#33386b', 36) + forest(900, 1200, 490, 150, '#33386b', 36) + water(485, '#ffc69a', '#37407f')
    b += E(300, 520, 380, 34, '#fff', 'opacity="0.35"') + E(920, 545, 330, 30, '#fff', 'opacity="0.3"')
    b += person(330, 690, .52, coat='#3f7fd8', hat='toque', mood='open', hold='pole', arms='carry', shadow=False) + indigenous(520, 690, .5, shadow=False) + person(700, 690, .52, coat='#b5483d', hat='toque', hatcol='#2f6f9f', beard='#5a3423', shadow=False) + trader(870, 690, .5, shadow=False, hold='pole', arms='carry')
    for x, c in [(425, '#8a5536'), (610, '#6f4630'), (790, '#8a5536')]:
        b += E(x, 612, 54, 40, c, f'stroke="{INK}" stroke-width="5"')
    b += hull(600, 624, .92) + birds(480, 220) + R(160, 760, 260, 5, '#ffe3c4', 2) + R(700, 775, 320, 5, '#ffe3c4', 2)
    return b

@scene('g7u1-3-2')
def _():
    b = sky('dawn', sun=(240, 330)) + forest(0, 1200, 470, 190, '#5a6f8f', 60) + forest(-20, 1200, 520, 150, '#33555f', 84, 11) + water(500, '#a8d5d0', '#2f6670')
    for i, (x, y, w) in enumerate([(640, 660, 420), (610, 622, 330), (660, 588, 230), (560, 688, 280), (780, 694, 240)]):
        b += R(x - w / 2, y, w, 36, '#8a5a3b' if i % 2 else '#a8713f', 18, INK, 5) + E(x + w / 2 - 16, y + 18, 13, 16, '#d8a56b', f'stroke="{INK}" stroke-width="3"')
    b += line('M420 690 L380 600 M860 700 L930 610 M790 640 L850 560', '#6f4527', 14)
    b += beaver(640, 590, 1.25) + pine(90, 820, 520, '#1f3a40') + pine(1120, 820, 600, '#1f3a40') + fireflies(2, 14, 300, 520)
    return b

@scene('g7u1-3-3')
def _():
    b = sky('day') + hills(400, '#86b88a', 8) + forest(0, 1200, 450, 110, '#3f7a63') + ground(450, '#86bf66', '#6aa553')
    b += town(70, 450, .4, 3)
    for i, x in enumerate([150, 300, 900, 1050]):
        b += indigenous(x, 560, .42, coat=['#b5653b', '#6a8f4e', '#3f7fd8', '#8f2f5a'][i], hatcol=['#2f9e8f', '#c94a70', '#ffd166', '#4f7cff'][i], look=6 if x < 600 else -6, shadow=True)
    for x in (450, 560, 690):
        b += gent(x, 530, .42, hat='wig', coat=['#37507f', '#7a3b69', '#2f6f5f'][(x // 110) % 3])
    b += indigenous(330, 745, .76, arms='reach', mood='calm', look=6) + gent(870, 745, .76, arms='reach', flip=True, hat='wig', coat='#37507f', look=6)
    b += wampum(600, 612, 330) + indigenous(110, 790, .6, coat='#55708f', hatcol='#c94a70', look=6) + gent(1090, 790, .6, hat='tricorne', coat='#6a4c93', look=-6)
    return b + flowers(9, 730, 790)

@scene('g7u1-4-1')
def _():
    b = room('#dfe3ee', '#a97650', '#7b6a8f') + view(90, 110, 260, 280, 'day', tree(220, 420, .9)) + P('M350 130 L760 560 L480 560 L350 390Z', '#fff7c9', extra='opacity="0.28"')
    b += R(560, 120, 420, 220, '#3f5f52', 10, '#8a5a3b', 12) + '<text x="600" y="210" font-family="sans-serif" font-size="64" font-weight="700" fill="#e9f2ec">A B C</text>' + line('M610 260 L900 260 M610 295 L820 295', '#e9f2ec', 6)
    b += person(860, 690, .82, hat='nun', style='bald', coat='#2b2b45', wear='dress', arms='hold', hold='book', mood='calm', look=-6, belt=None)
    b += woman(240, 690, .58, coat='#c94a70', style='braids', hat=None, look=6) + woman(440, 690, .58, skin=2, hair='#241a22', coat='#2f9e8f', style='long', hat=None, mood='open', look=6) + woman(630, 690, .58, hair='#d98a3d', coat='#4f7cff', style='bob', hat=None, look=6)
    b += table(430, 600, 620, '#a8713f') + paper(260, 592, 110, 32) + item('book', 440, 590) + paper(620, 592, 110, 32) + candle(720, 604) + item('quill', 150, 590)
    return b

@scene('g7u1-4-2')
def _():
    b = sky('day') + hills(380, '#7fae8f', 9) + water(450, '#8fd0ee', '#3d7ab0') + cliff(760, 480, 500, 280, '#8a7a9a', '#77678a') + town(850, 230, .4, 2)
    b += ship(270, 560, .95) + P('M430 640 L1200 600 L1200 800 L380 800Z', '#b98a5c') + line('M440 670 L1200 640 M420 720 L1200 700 M400 772 L1200 760', '#7a4f2d', 5)
    b += woman(520, 745, .66, hold='bundle', arms='hold', mood='wow', look=6) + woman(680, 770, .7, coat='#3f7fd8', hair='#d98a3d', hat='kerchief', hatcol='#fff3df', arms='wave', mood='open') + woman(840, 745, .66, coat='#2f9e8f', hair='#3a2417', mood='smile', look=6)
    b += gent(1040, 765, .7, hat='tricorne', arms='wave', coat='#6a4c93', mood='joy') + crate(380, 780, 100, 80) + birds(520, 160, '#fff')
    return b

@scene('g7u1-4-3')
def _():
    b = sky('day') + church(900, 520, .95) + town(70, 500, .75, 4) + ground(500, '#d9bf94', '#c9ab7e')
    for x in range(40, 1200, 130):
        b += E(x, 640 + (x % 3) * 40, 44, 12, '#b99a6e', 'opacity="0.55"')
    for x, c in [(230, '#e5484d'), (820, '#3f7fd8')]:
        b += line(f'M{x-150} 690 L{x-150} 400 M{x+150} 690 L{x+150} 400', '#7a4f2d', 14)
        b += O(f'M{x-180} 420 L{x-130} 340 L{x+130} 340 L{x+180} 420 Q{x+135} 452 {x+90} 420 Q{x+45} 452 {x} 420 Q{x-45} 452 {x-90} 420 Q{x-135} 452 {x-180} 420Z', c)
    b += woman(240, 720, .62, coat='#6a8f4e', apron=True, mood='open') + trader(830, 720, .62, coat='#b5483d', mood='joy', arms='wave')
    for x, col in [(120, '#e5484d'), (170, '#ffb02e'), (220, '#e5484d'), (270, '#7cc576'), (320, '#ffb02e')]:
        b += C(x, 632, 24, col, f'stroke="{INK}" stroke-width="4"')
    b += table(220, 650, 300, '#a8713f') + table(830, 650, 300, '#a8713f') + item('pot', 750, 620) + item('pot', 850, 620) + item('sack', 930, 585)
    b += indigenous(500, 770, .66, hold='bundle', arms='hold', look=6) + gent(660, 770, .66, hat='wig', coat='#7a3b69', look=-6) + person(1090, 775, .62, hat='nun', style='bald', coat='#2b2b45', wear='dress', belt=None, look=-6)
    return b

# ================= 2단원: 정복과 영국령 =================
@scene('g7u2-1-1')
def _():
    b = sky('day') + hills(390, '#8fae9f', 10) + fort(330, 420, 560, .75) + flag(540, 320, 130, 'fr', .8) + ground(420, '#a9c46a', '#8fae55')
    b += smoke(420, 590, 1.1, '#f1eef5') + smoke(700, 600, 1.2, '#f1eef5') + smoke(560, 520, .8, '#f1eef5', .6)
    b += soldiers([70, 165, 260, 355], 720, .52, redcoat, look=7) + flag(40, 640, 280, 'uk')
    b += soldiers([845, 940, 1035, 1130], 720, .52, whitecoat, look=7, flip=True) + flag(770, 560, 210, 'fr')
    return b + grass(col='#6f8f45')

@scene('g7u2-1-2')
def _():
    b = sky('night') + water(600, '#33508a', '#0f1a44') + cliff(420, 660, 800, 500, '#3d3a66', '#302d55') + forest(760, 1200, 250, 100, '#1c2348', 46) + fort(820, 180, 300, .5)
    b += line('M470 640 Q560 590 590 520 Q700 470 680 400 Q760 340 770 270 Q830 220 900 190', '#8a7aa8', 16, 'stroke-dasharray="4 24"')
    for x, y, s in [(560, 590, .3), (640, 505, .28), (690, 425, .26), (750, 345, .24), (805, 270, .22)]:
        b += redcoat(x, y, s, mood='firm', look=6)
    b += redcoat(170, 745, .45, shadow=False, mood='firm') + redcoat(290, 745, .45, shadow=False, skin=1) + hull(240, 722, .4, '#5a3f3a', '#8a6a55', False)
    b += redcoat(900, 775, .34, shadow=False) + redcoat(980, 775, .34, shadow=False) + hull(940, 760, .3, '#4a3434', '#7a5a4a', False)
    return b

@scene('g7u2-1-3')
def _():
    b = room('#6d4f7a', '#8a5a44', '#c9a24a') + view(110, 90, 220, 300, 'day', town(150, 390, .4, 3)) + view(870, 90, 220, 300, 'day', town(910, 390, .4, 3))
    for x in (70, 340, 830, 1100):
        b += O(f'M{x} 70 Q{x+50} 240 {x+12} 420 L{x+44} 420 Q{x+80} 240 {x+50} 70Z', '#b23a48')
    b += glow(600, 150, 240, '#ffe9a8', 'chand', .7) + line('M600 0 L600 90 M520 130 Q600 190 680 130', '#ffd166', 9) + candle(520, 140, 'a') + candle(680, 140, 'b') + candle(600, 170, 'c')
    b += gent(300, 700, .76, hat='wig', coat='#d7363f', look=6, mood='calm') + gent(600, 680, .72, hat='wig', coat='#2f6f5f', arms='hold', hold='quill', mood='calm') + gent(900, 700, .76, hat='wig', coat='#37507f', look=-6)
    b += table(600, 590, 800, '#8a5536', '#3f5f8f') + paper(600, 576, 260, 58) + item('quill', 700, 580) + candle(330, 592, 'd') + candle(880, 592, 'e') + C(500, 610, 17, '#d7263d', f'stroke="{INK}" stroke-width="4"')
    return b

@scene('g7u2-2-1')
def _():
    b = sky('day') + hills(300, '#7fa0b4', 11, 110) + water(340, '#9fd8ee', '#4f8fc0') + R(0, 430, 1200, 370, '#8cc56a')
    for i, c in enumerate(['#d9c25a', '#9ccc5a', '#c9b04e', '#a7c95c']):
        b += O(f'M{i*300} 450 L{i*300+280} 450 L{i*300+320} 590 L{i*300-40} 590Z', c, 3)
    b += house(180, 450, .6) + house(470, 440, .52, '#efe6d6', '#7a4b3a') + house(1010, 452, .58, '#e7cfc0', '#5a6b8c')
    b += P('M0 600 Q300 570 600 610 Q900 650 1200 600 L1200 700 Q900 730 600 690 Q300 660 0 700Z', '#a9824f') + water(690, '#6fb8d8', '#2f6f99')
    b += line('M0 604 Q300 574 600 614 Q900 654 1200 604', '#7cc576', 13)
    b += person(320, 665, .55, coat='#3f7fd8', hat='brim', hold='hammer', arms='carry', mood='open') + woman(520, 690, .52, coat='#c94a70', hold='bundle', arms='hold') + person(830, 670, .56, coat='#b5653b', hat='toque', hold='pole', arms='carry', flip=True)
    return b + birds(760, 170)

@scene('g7u2-2-2')
def _():
    b = sky('grey') + water(400, '#8b9cb0', '#3b506e') + ship(860, 480, .8, '#d9dde4', 'uk') + ship(1080, 440, .5, '#d9dde4', 'uk') + smoke(70, 330, .9, '#6d6a78', .7)
    b += P('M0 560 Q300 520 700 590 Q950 630 1200 610 L1200 800 L0 800Z', '#b8ac94') + hull(900, 640, .36, '#6f5148', '#a98b6a', False)
    b += redcoat(1100, 700, .46, mood='calm', hold='musket', arms='carry', flip=True)
    b += woman(220, 745, .66, coat='#6a6f99', mood='sad', hold='bundle', arms='hold', look=6) + person(370, 760, .7, coat='#7a6a55', hat='brim', mood='sad', hold='sack', arms='carry', look=6)
    b += woman(510, 775, .46, coat='#a06a7a', style='braids', hat=None, mood='sad', look=6) + woman(640, 750, .64, coat='#55708f', hair='#3a2417', mood='sad', look=6) + person(755, 770, .45, coat='#6a8f4e', mood='sad', look=6)
    return b + crate(60, 780, 100, 80, '#9a7a5a') + birds(420, 200, '#55607a')

@scene('g7u2-2-3')
def _():
    b = sky('sunset', sun=(900, 380)) + water(450, '#c98a8a', '#2f3f55')
    for x, s in [(110, 1.1), (340, .75), (940, .9), (1120, 1.2)]:
        b += G(x, 520, s, O('M-30 40 L-10 -250 L18 -250 L44 40Z', '#5a4750') + ''.join(E(cx, cy, 90, 38, '#3f6a58') for cx, cy in [(-40, -260), (50, -280), (0, -320)]) + ''.join(line(f'M{cx} {cy} q-10 40 4 80', '#8fae8a', 7) for cx, cy in [(-100, -250), (-60, -230), (60, -246), (100, -270)]))
    b += line('M470 560 L470 700 M630 560 L630 710 M790 560 L790 700', '#6f4527', 22) + cabin(630, 570, 1.25)
    b += R(420, 565, 420, 30, '#a8713f', 6, INK) + ground(700, '#55704a')
    b += person(280, 765, .64, coat='#3f7fd8', hat='brim', hold='hammer', arms='carry', mood='open') + woman(900, 765, .64, coat='#c94a70', hat='kerchief', hatcol='#fff3df', hold='pot', arms='hold') + person(1040, 780, .44, coat='#b5653b', mood='joy', arms='up')
    return b + fireflies(6, 18, 420, 700)

@scene('g7u2-3-1')
def _():
    b = sky('night') + forest(0, 1200, 500, 230, '#223363', 70) + forest(-20, 1200, 560, 170, '#17234a', 110, 13) + ground(560, '#2c3a5c', '#243050')
    b += indigenous(330, 640, .6, coat='#55708f', look=6, mood='firm') + indigenous(600, 615, .62, hatcol='#c94a70', coat='#8f2f5a', arms='point', mood='open') + indigenous(870, 640, .6, coat='#6a8f4e', hatcol='#ffd166', look=-6, mood='calm', beard=None)
    b += campfire(600, 730, 1.0)
    b += indigenous(190, 775, .68, coat='#7a5a3a', hatcol='#4f7cff', look=7, mood='calm') + indigenous(1010, 775, .68, coat='#b5653b', look=-7, mood='firm', hair='#3a2a28')
    return b + fireflies(5, 16)

@scene('g7u2-3-2')
def _():
    b = sky('day') + church(980, 520, .85) + town(60, 520, .8, 4) + ground(520, '#d6c19a', '#c6ac80') + flag(170, 560, 300, 'uk')
    b += O('M480 640 L720 640 L740 700 L460 700Z', '#a8713f') + gent(600, 650, .74, hat='wig', coat='#d7363f', arms='hold', hold='paper', mood='open')
    b += redcoat(420, 700, .5, hold='musket', arms='carry', mood='calm') + redcoat(780, 700, .5, mood='calm')
    b += woman(180, 760, .62, coat='#3f7fd8', mood='wow', look=7) + person(310, 780, .64, coat='#6a8f4e', hat='toque', mood='calm', look=7) + person(900, 780, .64, coat='#7a5a3a', hat='brim', mood='firm', look=-7, beard='#5a3423') + woman(1040, 762, .62, coat='#6a4c93', hat='kerchief', mood='sad', look=-7)
    return b

@scene('g7u2-3-3')
def _():
    b = sky('sunset') + hills(420, '#8a6bb5', 12) + water(520, '#e0a0b0', '#3a4a7f') + P('M0 500 Q300 450 700 500 Q950 540 1200 500 L1200 800 L0 800Z', '#6f9a5c')
    b += church(620, 540, 1.05) + house(240, 540, .7) + tree(1090, 600, 1.1, *AUTUMN[0]) + tree(70, 590, .9, *AUTUMN[2])
    b += P('M640 545 Q680 660 500 800 L760 800 Q780 660 670 545Z', '#d6c19a')
    b += woman(300, 745, .64, coat='#c94a70', look=6) + gent(430, 760, .68, hat='tricorne', coat='#37507f', look=6) + person(550, 775, .46, coat='#ff8a65', mood='joy', arms='wave')
    b += woman(820, 750, .62, coat='#2f9e8f', hair='#3a2417', mood='joy', look=-6) + person(950, 765, .66, coat='#6a4c93', hat='brim', look=-6, beard='#8a8a92', hair='#8a8a92')
    return b + flowers(12, 740, 790)

@scene('g7u2-4-1')
def _():
    b = sky('dawn', sun=(160, 360)) + hills(420, '#8a8fc0', 13) + forest(0, 1200, 480, 130, '#3f5f6f') + water(480, '#ffd0a8', '#3a5a8a')
    b += person(220, 600, .36, coat='#3f7fd8', hat='tricorne', shadow=False) + woman(310, 600, .34, shadow=False) + crate(340, 598, 60, 50) + hull(270, 586, .27, '#8a5536', '#d9a56e', False)
    b += P('M0 650 Q400 600 800 650 Q1000 675 1200 640 L1200 800 L0 800Z', '#7a9a58') + P('M0 730 Q500 690 1200 730 L1200 775 Q600 740 0 780Z', '#c9a878')
    b += wagon(610, 745, .95) + ox(900, 750, 1.0)
    b += person(300, 775, .58, coat='#6a8f4e', hat='brim', hold='sack', arms='carry', look=6) + woman(420, 785, .54, coat='#6a4c93', hold='bundle', arms='hold', look=6) + redcoat(1090, 775, .56, hat='tricorne', cross=False, coat='#b5483d', mood='calm', hold='pole', arms='carry') + tree(80, 640, 1.0, *AUTUMN[1])
    return b + birds(700, 180)

@scene('g7u2-4-2')
def _():
    b = sky('sunset', sun=(880, 390)) + forest(0, 1200, 470, 170, '#4a4a70', 58) + water(470, '#e59a8a', '#4a5588') + ground(560, '#7f9a58', '#6a8548')
    b += tent(190, 600, 1.1) + tent(430, 570, .8) + tent(1040, 590, 1.0) + stump(660, 640) + stump(840, 610, .7) + logs(720, 700, 220, 2)
    b += campfire(430, 720, .75) + item('pot', 430, 640) + woman(300, 750, .6, coat='#c94a70', hat='kerchief', hatcol='#fff3df', arms='reach', mood='smile', look=6)
    b += person(620, 765, .66, coat='#3f7fd8', hat='tricorne', hold='axe', arms='carry', mood='open') + person(960, 765, .66, skin=3, hair='#241a22', coat='#6a8f4e', hat='brim', hold='axe', arms='carry', mood='firm', flip=True) + person(1110, 780, .44, coat='#b5653b', mood='smile')
    return b + grass(col='#4f6f3a')

@scene('g7u2-4-3')
def _():
    b = room('#caa77a', '#8a5f40', '#6f4527') + view(80, 120, 190, 240, 'winter', pine(170, 380, 180, '#3f6a63', True)) + view(930, 120, 190, 240, 'winter', pine(1030, 380, 200, '#3f6a63', True))
    b += R(480, 110, 240, 150, '#b23a48', 10, '#8a5a3b', 10) + flag(560, 250, 130, 'uk')
    b += gent(600, 560, .58, hat='wig', coat='#2f2a4d', mood='calm') + R(480, 500, 240, 100, '#7a4f2d', 8, INK, 5)
    b += gent(200, 730, .66, coat='#37507f', arms='point', mood='open', look=6) + gent(400, 745, .64, coat='#6a8f4e', hat='tricorne', mood='calm', look=6) + gent(800, 745, .64, coat='#7a3b69', beard='#5a3423', mood='firm', look=-6) + gent(1000, 730, .66, coat='#b5653b', arms='wave', mood='open', look=-6, hair='#d98a3d')
    b += table(300, 660, 420, '#8a5536') + table(900, 660, 420, '#8a5536') + paper(240, 646) + paper(960, 646)
    return b

# ================= 3단원: 1812년 전쟁 =================
@scene('g7u3-1-1')
def _():
    b = sky('grey') + water(330, '#7f9cba', '#3a567a') + ship(1020, 380, .45, '#d9dde4', 'us')
    b += O('M0 470 L1200 440 L1200 800 L0 800Z', '#b98a5c') + line('M0 540 L1200 515 M0 615 L1200 595 M0 700 L1200 685', '#7a4f2d', 5)
    b += line('M150 480 L150 0 M1040 450 L1040 0', '#7a4f2d', 30) + line('M20 100 L330 90 M880 80 L1200 90', '#7a4f2d', 16) + O('M30 104 Q170 170 320 96 Q330 220 300 280 Q170 330 50 286 Q20 200 30 104Z', '#fff7e6', 4) + line('M150 0 L0 470 M150 0 L330 470 M1040 0 L900 450 M1040 0 L1190 450', '#5a4636', 4)
    b += flag(1130, 470, 250, 'uk')
    b += gent(240, 750, .78, hat='top', coat='#233a75', arms='point', mood='firm', look=7, belt='#ffd166') + redcoat(90, 730, .6, look=7)
    b += person(520, 745, .68, coat='#e9e6f0', hat='kerchief', mood='sad', look=-7) + person(670, 750, .7, skin=3, hair='#241a22', coat='#6f9fc9', mood='firm', look=-7) + person(820, 745, .68, coat='#e9e6f0', hair='#d98a3d', mood='wow', look=-7) + person(970, 750, .68, coat='#8fae9f', hat='toque', mood='sad', look=-7)
    return b + barrel(1120, 780, .9)

@scene('g7u3-1-2')
def _():
    b = sky('day') + hills(330, '#8fa8c0', 14) + O('M0 300 Q200 280 330 340 Q380 520 300 800 L0 800Z', '#6a8f58') + O('M1200 280 Q1000 270 870 340 Q820 520 900 800 L1200 800Z', '#6a8f58')
    b += water(620, '#6fd0d8', '#1f6f8f') + P('M330 340 Q560 380 870 340 L900 640 L300 640Z', '#5fc0d0') + line('M440 420 Q600 520 520 700 M700 400 Q660 540 760 720', '#e8fbff', 10, 'opacity="0.7"')
    for x, y, s in [(60, 320, 1), (170, 330, .8), (280, 350, .7), (940, 345, .7), (1050, 325, .85), (1150, 315, 1)]:
        b += tree(x, y, s, *AUTUMN[x % 3])
    b += forest(0, 270, 640, 130, '#3f6a48', 44) + forest(930, 1200, 640, 130, '#3f6a48', 44)
    b += cabin(150, 520, .65) + flag(270, 520, 200, 'uk') + cabin(1060, 520, .65) + flag(930, 520, 200, 'us') + redcoat(240, 780, .52, hold='musket', arms='carry', mood='firm') + birds(520, 180)
    return b

@scene('g7u3-1-3')
def _():
    b = sky('sunset') + forest(0, 1200, 500, 150, '#4a4580') + ground(500, '#8f8a55', '#7a7548') + cabin(180, 545, 1.25) + cabin(960, 530, 1.05) + tree(1140, 600, 1.0, *AUTUMN[0])
    b += horse(630, 765, 1.05) + gent(610, 640, .6, hat='tricorne', coat='#3f5f8f', arms='carry', hold='letter', mood='open', belt='#ffd166', shadow=False)
    b += woman(250, 750, .66, coat='#c94a70', mood='wow', look=7) + person(390, 775, .66, coat='#6a8f4e', hat='brim', mood='wow', look=7) + woman(870, 770, .62, coat='#3f7fd8', hat='kerchief', hatcol='#fff3df', mood='sad', look=-7) + person(1030, 760, .68, coat='#b5653b', beard='#8a8a92', hair='#8a8a92', mood='firm', look=-7) + person(1140, 780, .42, coat='#6a4c93', mood='wow', look=-7)
    return b

@scene('g7u3-2-1')
def _():
    b = room('#b9a07a', '#6a5238', '#8a7455', 600) + P('M0 0 L600 -10 L0 420Z', '#d9c49a') + P('M1200 0 L600 -10 L1200 420Z', '#d9c49a') + line('M600 0 L600 130', '#6f4527', 12) + item('lantern', 600, 90)
    b += view(500, 210, 200, 210, 'night')
    b += redcoat(330, 710, .82, arms='reach', mood='firm', look=7, cross=False, belt='#ffd166', hat=None, hair='#c9853d')
    b += indigenous(860, 710, .82, arms='point', flip=True, mood='firm', look=7, coat='#7a5a3a')
    b += indigenous(1080, 740, .62, coat='#55708f', hatcol='#c94a70', look=-7, mood='calm') + redcoat(110, 740, .62, mood='calm', look=7)
    b += table(600, 610, 560, '#8a5536') + O('M380 596 L820 580 L850 660 L360 678Z', '#efe0b8', 4) + line('M420 650 Q520 590 610 636 Q700 670 800 606', '#3f8fc0', 10) + line('M470 622 L540 656 M690 610 L760 644', '#b23a48', 6) + C(560, 622, 12, '#d7263d') + C(720, 640, 12, '#2a4a9a') + candle(410, 606, 'g') + candle(810, 596, 'h')
    return b

@scene('g7u3-2-2')
def _():
    b = sky('day') + water(560, '#7fc6e8', '#2f5f99') + O('M330 640 Q430 470 640 420 Q780 250 1000 230 L1200 220 L1200 800 L330 800Z', '#7a9a50', 5)
    for x, y, s in [(700, 380, .5), (820, 300, .55), (920, 250, .6), (1030, 240, .65), (1150, 240, .7), (620, 470, .5), (1140, 420, .7), (1000, 470, .6)]:
        b += tree(x, y, s, *AUTUMN[(x // 10) % 3])
    b += cannon(880, 270, .6, True) + smoke(720, 260, .7, '#f1eef5') + smoke(540, 500, .9, '#f1eef5') + flag(1090, 270, 190, 'uk', .8)
    b += redcoat(480, 690, .42, hold='musket', arms='carry', look=7) + redcoat(590, 620, .4, hold='musket', arms='carry', look=7) + indigenous(690, 535, .36, hold='musket', arms='carry', mood='firm', look=7) + indigenous(780, 480, .34, mood='firm', arms='point') + redcoat(720, 700, .46, skin=3, hair='#241a22', hold='musket', arms='carry', look=7) + redcoat(850, 640, .44, arms='point', mood='open')
    b += person(130, 760, .36, coat='#3f5f8f', hat='shako', shadow=False) + person(220, 760, .36, coat='#3f5f8f', hat='shako', shadow=False) + hull(180, 746, .28, '#6f5148', '#a98b6a', False)
    return b

@scene('g7u3-2-3')
def _():
    b = sky('day') + hills(420, '#8fc07a', 15) + church(1010, 470, .6) + ground(460, '#a9c46a', '#8fae55') + fort(40, 480, 360, .55) + flag(300, 480, 200, 'uk')
    for x in range(20, 1200, 90):
        b += line(f'M{x} 520 L{x} 470 M{x} 490 L{x+90} 490', '#8a5a3b', 10)
    crew = [(170, dict(skin=0, coat='#6a8f4e', hat='brim')), (360, dict(skin=3, hair='#241a22', coat='#b5653b', hat='toque')), (550, dict(skin=1, coat='#3f7fd8', hat='toque', hatcol='#2f6f9f', beard='#5a3423')), (740, dict(skin=2, hair='#241a22', coat='#7a5a3a', hat='band'))]
    for x, k in crew:
        b += person(x, 735, .68, hold='musket', arms='carry', mood='firm', look=6, **k)
    b += redcoat(1000, 750, .78, arms='point', mood='open', flip=True, look=7)
    return b + grass(col='#6f8f45')

@scene('g7u3-3-1')
def _():
    b = sky('night', sun=(260, 160)) + forest(0, 1200, 560, 250, '#33497f', 60) + forest(-20, 1240, 620, 330, '#223363', 92, 3) + ground(630, '#17234a')
    b += water(690, '#3f5f8f', '#17244a') + P('M470 800 C520 730 610 690 690 660 L790 640 C760 690 770 740 800 800Z', '#3a4a78')
    b += pine(60, 820, 700, '#0b1230') + pine(200, 820, 480, '#0b1230') + pine(1060, 820, 580, '#0b1230') + pine(1180, 820, 760, '#0b1230')
    b += woman(630, 760, 1.0, coat='#c94a70', arms='reach', mood='firm', look=7) + item('lantern', 770, 586)
    return b + fireflies(11, 26) + grass(col='#0b1230')

@scene('g7u3-3-2')
def _():
    b = sky('fire') + forest(0, 260, 620, 190, '#241a38') + forest(960, 1200, 620, 210, '#241a38') + smoke(440, 300, 1.9, '#4a3a55', .85) + smoke(760, 260, 2.1, '#3f3350', .85)
    b += glow(600, 430, 460, '#ff9a3c', 'blaze', .7)
    b += R(340, 360, 520, 220, '#e9e2d8', 0, INK, 5) + O('M320 364 L600 270 L880 364Z', '#b9b0a8')
    for x in (386, 450, 514, 650, 714, 778):
        b += window(x, 400, 38, 56, '#ff9a3c') + window(x, 488, 38, 56, '#ffc04d')
    for x in (566, 622):
        b += R(x, 372, 18, 208, '#fffaf2', 4, INK, 3)
    for x, y, s in [(420, 372, .8), (560, 292, .9), (720, 320, 1.0), (800, 380, .6), (370, 400, .5)]:
        b += flames(x, y, s)
    b += ground(580, '#3a2a3a', '#2c2030') + redcoat(170, 770, .58, mood='calm', look=7) + redcoat(290, 785, .55, mood='calm', look=7, skin=1) + person(1010, 775, .58, coat='#3f5f8f', hat='top', mood='sad', look=-7) + woman(1130, 775, .55, mood='sad', look=-7)
    for i in range(30):
        b += C(300 + (i * 137) % 620, 90 + (i * 89) % 260, 3 + i % 3, '#ffd23f', 'opacity="0.85"')
    return b

@scene('g7u3-3-3')
def _():
    b = sky('day') + forest(0, 1200, 420, 130, '#7a8f5a') + water(420, '#8fd0ee', '#3d7ab0') + ground(520, '#9ab356', '#859e47')
    for x, y, s in [(70, 500, 1.1), (210, 470, .8), (1000, 480, .85), (1130, 510, 1.15)]:
        b += tree(x, y, s, *AUTUMN[(x // 10) % 3])
    b += smoke(590, 400, .8, '#f1eef5', .7)
    for x, y, k in [(280, 660, dict(coat='#3f7fd8', hat='toque')), (460, 650, dict(coat='#6a8f4e', hat='toque', hatcol='#2f6f9f', beard='#5a3423')), (650, 660, dict(coat='#b5653b', hat='brim', skin=1)), (840, 652, dict(coat='#7a5a3a', hat='band', skin=2, hair='#241a22'))]:
        b += person(x, y, .52, hold='musket', arms='carry', mood='firm', look=6, **k)
    b += logs(160, 690, 420, 3) + logs(600, 700, 450, 3) + flag(1080, 690, 250, 'uk') + flag(120, 690, 220, '#3f7fd8') + redcoat(990, 785, .55, hat='shako', arms='point', mood='open')
    return b + grass(col='#6f7f35')

@scene('g7u3-4-1')
def _():
    b = room('#3f6f6a', '#7a4f38', '#c9a24a') + view(480, 90, 240, 280, 'winter', church(520, 380, .35))
    for x in (440, 720):
        b += O(f'M{x} 70 Q{x+50} 240 {x+8} 410 L{x+42} 410 Q{x+76} 240 {x+44} 70Z', '#b23a48')
    b += fireplace(140, 590, .9) + candle(80, 300, 'i') + candle(200, 300, 'j') + R(950, 130, 170, 120, '#c9a24a', 8, INK, 6) + hull(1035, 196, .14, '#8a5536', '#ffd166', False) + candle(1040, 420, 'k')
    b += gent(450, 750, .86, hat='wig', coat='#d7363f', arms='reach', mood='smile', look=7) + gent(750, 750, .86, coat='#233a75', arms='reach', flip=True, mood='smile', look=7, hair='#8a8a92')
    b += gent(280, 740, .66, hat='wig', coat='#37507f', arms='down', mood='calm', look=7) + gent(950, 740, .66, coat='#5a3f6f', hair='#d98a3d', mood='joy', arms='hold', hold='paper')
    return b

@scene('g7u3-4-2')
def _():
    b = sky('day') + forest(0, 1200, 360, 160, '#3f7a4f', 52) + R(0, 360, 1200, 440, '#b08a5c')
    b += O('M150 420 L1050 420 L1150 800 L50 800Z', '#8a6a48', 5)
    for x0, x1 in [(150, 330), (870, 1050)]:
        for row in range(6):
            y = 430 + row * 56
            off = (row % 2) * 30
            for i in range(3):
                xx = x0 - row * 14 + i * 66 + off if x0 < 600 else x0 + row * 14 + i * 66 - off
                b += R(xx, y, 62, 50, '#b9b2a8', 6, INK, 3)
    b += line('M640 420 L640 120 M640 120 L900 200 M640 240 L760 160', '#7a4f2d', 18) + line('M900 200 L900 360', '#55465a', 5) + R(866, 360, 68, 52, '#b9b2a8', 6, INK, 4)
    b += ox(210, 420, .62) + wagon(360, 420, .45)
    b += person(520, 640, .58, coat='#3f7fd8', hat='brim', hold='hammer', arms='carry', mood='open') + person(700, 660, .58, coat='#b5653b', hat='toque', hold='pole', arms='carry', mood='firm') + person(280, 760, .6, coat='#6a8f4e', hat='kerchief', arms='hold', mood='firm') + R(210, 640, 140, 70, '#b9b2a8', 8, INK)
    b += gent(990, 760, .72, hat='top', coat='#233a75', arms='hold', hold='paper', mood='calm') + birds(420, 130)
    return b

@scene('g7u3-4-3')
def _():
    b = sky('day') + hills(300, '#86b88a', 16) + forest(0, 340, 340, 90, '#3f7a63', 34) + town(760, 300, .5, 4) + R(0, 310, 1200, 490, '#79b866')
    b += P('M0 330 L1200 330 L1200 440 L0 440Z', '#6fc0e0') + line('M80 370 L220 370 M900 400 L1050 400', '#eaf8ff', 5)
    for i in range(5):
        y = 420 + i * 72
        x0, w = 500 - i * 34, 200 + i * 68
        b += R(x0 - 90, y, 90, 76, '#b9b2a8', 4, INK, 5) + R(x0 + w, y, 90, 76, '#b9b2a8', 4, INK, 5) + R(x0, y, w, 74, '#5fb4dc', 0, INK, 3)
        b += O(f'M{x0} {y+58} L{x0+w/2} {y+74} L{x0+w} {y+58} L{x0+w} {y+74} L{x0} {y+74}Z', '#7a4f2d', 3) + line(f'M{x0+20} {y+24} L{x0+w*.45} {y+24}', '#eaf8ff', 5)
    b += G(600, 540, .34, O('M-190 -76 L190 -76 C170 6 120 34 40 34 L-100 34 C-150 30 -180 -10 -190 -76Z', '#a8713f', 12) + flag(0, -76, 220, 'uk'))
    b += tree(110, 590, 1.1) + tree(1100, 620, 1.2, '#4f9a5a') + woman(230, 750, .6, coat='#c94a70', arms='wave', mood='joy') + gent(340, 765, .62, hat='top', coat='#6a4c93') + person(930, 755, .62, coat='#b5653b', hat='toque', hold='sack', arms='carry', mood='smile') + house(1010, 480, .55)
    return b + flowers(14, 700, 790)

# ================= 4단원: 이민, 개혁, 반란 =================
@scene('g7u4-1-1')
def _():
    b = sky('dawn', sun=(980, 360)) + hills(400, '#6f9f78', 17) + water(420, '#ffc6a0', '#2f4f7a')
    b += line('M180 520 L180 0 M1000 500 L1000 0', '#7a4f2d', 28) + O('M60 70 Q200 130 340 60 Q352 200 320 270 Q190 320 70 272 Q40 180 60 70Z', '#fff7e6', 4)
    b += woman(330, 690, .62, coat='#55708f', hat='kerchief', hatcol='#c94a70', arms='wave', mood='sad', look=-7) + person(470, 690, .66, coat='#6a8f4e', hat='brim', mood='sad', look=-7, hair='#d98a3d') + woman(600, 690, .46, coat='#c94a70', style='braids', hat=None, hair='#d98a3d', mood='sad', look=-7) + person(740, 690, .64, coat='#7a5a3a', hat='toque', hatcol='#6a6f99', hold='sack', arms='carry', mood='calm', look=-7) + woman(880, 690, .6, coat='#6a4c93', hold='bundle', arms='hold', mood='sad', look=-7)
    b += R(0, 610, 1200, 26, '#a8713f', 8, INK, 5)
    for x in range(30, 1200, 80):
        b += R(x, 636, 22, 90, '#8a5a3b', 6, INK, 4)
    b += O('M0 716 L1200 716 L1200 800 L0 800Z', '#6f4527') + barrel(90, 790, .9) + crate(1060, 790, 110, 90)
    return b + birds(520, 180)

@scene('g7u4-1-2')
def _():
    b = sky('day') + forest(0, 1200, 450, 250, '#3f7a63', 58) + forest(0, 1200, 470, 150, '#5a9a66', 90, 21) + ground(470, '#a9c46a', '#95b158')
    b += cabin(420, 580, 1.6) + smoke(520, 240, .45, '#fff', .7)
    for x, y, s in [(90, 640, 1.0), (720, 570, .7), (1140, 610, .9), (830, 660, 1.0)]:
        b += stump(x, y, s)
    for row in range(3):
        for i in range(7):
            x, y = 900 + i * 42 - row * 16, 660 + row * 44
            b += C(x, y, 15, '#3f8f52') + C(x - 8, y - 9, 9, '#6cc06a') + (C(x + 6, y - 4, 6, '#ffb02e') if i % 3 == 0 else '')
    b += person(160, 760, .66, coat='#3f7fd8', hat='brim', hold='axe', arms='carry', mood='smile') + woman(660, 755, .66, coat='#c94a70', apron=True, hat='kerchief', hatcol='#fff3df', hold='pot', arms='hold') + woman(790, 775, .46, coat='#6a4c93', style='braids', hat=None, arms='wave', mood='joy')
    return b + grass(col='#6f8f45')

@scene('g7u4-1-3')
def _():
    b = sky('day') + hills(420, '#8fc07a', 18) + forest(0, 240, 500, 150, '#3f7a63') + ground(470, '#a9c46a', '#95b158')
    wood = '#d8a56b'
    frame = 'M330 560 L330 250 M870 560 L870 250 M510 560 L510 250 M690 560 L690 250 M310 260 L890 260 M310 400 L890 400 M320 270 L600 80 L880 270 M600 80 L600 260 M330 400 L510 260 M870 400 L690 260'
    b += line(frame, INK, 30) + line(frame, wood, 20)
    b += person(600, 268, .34, coat='#b5483d', hat='toque', hold='hammer', arms='carry', shadow=False) + person(420, 400, .34, coat='#3f7fd8', hat='brim', hold='hammer', arms='carry', shadow=False) + person(790, 402, .34, coat='#6a8f4e', skin=3, hair='#241a22', arms='up', mood='open', shadow=False)
    b += person(250, 720, .62, coat='#6a4c93', hat='brim', arms='up', mood='open') + person(440, 700, .6, coat='#7a5a3a', hat='kerchief', hold='pole', arms='carry')
    b += woman(790, 730, .62, coat='#c94a70', apron=True, hold='pot', arms='hold', mood='joy') + woman(930, 745, .62, coat='#3f7fd8', hair='#d98a3d', apron=True, hat='kerchief', hatcol='#fff3df', hold='bundle', arms='hold')
    b += table(1010, 690, 300, '#a8713f', '#fff3df') + item('pot', 950, 664) + item('pot', 1070, 664) + logs(40, 770, 250, 2) + person(620, 785, .44, coat='#ff8a65', arms='wave', mood='joy')
    return b

@scene('g7u4-2-1')
def _():
    b = sky('night', sun=(140, 130)) + northstar(860, 130) + forest(0, 1200, 560, 220, '#33497f', 62) + forest(-20, 1240, 630, 280, '#223363', 100, 6) + ground(640, '#1c2a54', '#17234a')
    b += pine(70, 820, 640, '#0b1230') + pine(1150, 820, 700, '#0b1230')
    fam = dict(skin=3, hair='#241a22', shadow=False, look=7)
    b += person(360, 760, .76, coat='#5a7a9f', hat='brim', hold='sack', arms='carry', mood='firm', **fam)
    b += woman(540, 765, .72, coat='#8f4f7a', hat='kerchief', hatcol='#d9b77a', arms='point', mood='calm', **fam)
    b += person(690, 775, .48, coat='#b5653b', mood='smile', arms='reach', **fam) + woman(820, 760, .66, coat='#4f8f7f', style='braids', hat=None, hold='bundle', arms='hold', mood='smile', **fam)
    return b + fireflies(8, 22) + grass(col='#0b1230')

@scene('g7u4-2-2')
def _():
    b = sky('night', sun=(1050, 130)) + forest(0, 1200, 540, 200, '#263a6e', 66) + ground(560, '#223056', '#1b2748')
    b += R(60, 140, 520, 500, '#b9785a', 0, INK, 6) + O('M30 150 L320 0 L610 150Z', '#5a3f52', 6) + window(120, 240, 90, 110) + window(430, 240, 90, 110)
    b += glow(330, 470, 340, '#ffd27a', 'door', .85) + R(250, 360, 170, 280, '#ffe9a8', 8, INK, 6)
    b += woman(335, 650, .68, coat='#55708f', hat='kerchief', hatcol='#fff3df', apron=True, hold='lantern', arms='carry', mood='smile', look=7)
    fam = dict(skin=3, hair='#241a22', look=-7)
    b += person(720, 750, .74, coat='#6a8f4e', hat='brim', mood='smile', arms='wave', **fam) + woman(870, 760, .68, coat='#8f4f7a', hat='kerchief', hatcol='#d9b77a', hold='bundle', arms='hold', mood='smile', **fam) + person(1010, 775, .48, coat='#b5653b', mood='wow', **fam)
    return b + grass(col='#0f1834')

@scene('g7u4-2-3')
def _():
    b = room('#d9c3a0', '#9a6a45', '#7a4f2d') + view(70, 120, 210, 260, 'day', tree(170, 400, .8, *AUTUMN[2])) + view(920, 120, 210, 260, 'day', tree(1030, 400, .8, *AUTUMN[0]))
    b += R(400, 110, 400, 210, '#2f4f46', 10, '#8a5a3b', 12) + line('M440 200 L470 140 L500 200 M455 175 L485 175 M540 140 L540 200 Q590 195 570 170 Q590 145 540 140 M660 150 Q610 140 620 175 Q630 210 665 195 M440 260 L720 260', '#eef5ef', 7)
    b += woman(860, 690, .82, skin=3, hair='#241a22', style='bun', hat=None, coat='#7a3b69', arms='point', mood='smile', flip=True, look=7)
    b += person(170, 700, .54, skin=3, hair='#241a22', coat='#3f7fd8', mood='joy', arms='up') + woman(320, 700, .54, coat='#c94a70', hair='#d98a3d', style='braids', hat=None, look=6) + woman(480, 700, .54, skin=3, hair='#241a22', coat='#4f8f7f', style='bun', hat=None, mood='open', look=6) + person(640, 700, .54, coat='#6a8f4e', hair='#5a3423', look=6)
    b += table(400, 610, 640, '#a8713f') + paper(170, 600, 100, 30) + item('book', 330, 600) + paper(500, 600, 100, 30) + item('book', 640, 600)
    return b

@scene('g7u4-3-1')
def _():
    b = room('#bfa98f', '#7f5a42', '#5a4636') + view(80, 110, 250, 260, 'day', town(100, 390, .45, 3))
    b += R(760, 110, 370, 300, '#7a4f2d', 8, INK, 5)
    for row in range(3):
        for i in range(9):
            b += R(778 + i * 38, 126 + row * 94, 32, 78 - (i % 3) * 8, ['#b23a48', '#3f7fd8', '#6a8f4e', '#d9a94e'][(i + row) % 4], 3, INK, 3)
    b += R(420, 130, 22, 450, '#55505f', 4, INK) + R(610, 130, 22, 450, '#55505f', 4, INK) + R(400, 120, 250, 46, '#6a6578', 8, INK, 5) + line('M526 166 L526 330', '#55505f', 26) + line('M526 230 L680 210', INK, 14) + R(446, 330, 160, 40, '#8d8a96', 6, INK, 5) + R(420, 450, 212, 40, '#55505f', 6, INK, 5)
    b += gent(230, 730, .8, coat='#37507f', hat=None, arms='hold', hold='paper', mood='open', hair='#c9853d')
    b += person(750, 720, .74, coat='#b9a07a', hat='kerchief', hatcol='#6a6f99', apron=True, arms='reach', mood='firm', flip=True, look=7) + person(990, 750, .7, coat='#7a3b69', apron=True, hat='toque', hatcol='#4a4a5e', hold='paper', arms='hold', mood='smile')
    for i in range(7):
        b += paper(520, 690 - i * 13, 190, 30, lines=i == 6)
    return b + barrel(1130, 790, .8)

@scene('g7u4-3-2')
def _():
    b = sky('sunset') + church(1030, 470, .7) + town(40, 480, .7, 4) + ground(480, '#b9a06a', '#a58c58') + tree(1140, 560, .9, *AUTUMN[0])
    for i, x in enumerate(range(60, 1200, 120)):
        b += person(x, 580, .34, coat=['#6a8f4e', '#b5653b', '#3f7fd8', '#7a5a3a', '#6a4c93'][i % 5], hat=['brim', 'toque', 'top', 'kerchief', 'brim'][i % 5], mood='open' if i % 3 == 0 else 'calm', arms='up' if i % 4 == 1 else 'down')
    b += wagon(600, 665, .9) + gent(600, 545, .74, coat='#233a75', arms='wave', mood='open', hat=None, hair='#a8502f', shadow=False)
    b += person(130, 765, .64, coat='#7a5a3a', hat='brim', arms='up', mood='open', look=7) + woman(300, 780, .6, coat='#c94a70', look=7) + person(930, 775, .64, coat='#3f7fd8', hat='toque', beard='#5a3423', mood='firm', look=-7) + person(1080, 765, .64, coat='#6a8f4e', hat='top', arms='wave', mood='open', look=-7)
    return b + flag(430, 700, 260, '#e5484d')

@scene('g7u4-3-3')
def _():
    b = sky('winter') + forest(0, 1200, 430, 160, '#4a6f7f', 58, 4, True) + house(190, 450, .7, snow=True) + house(1030, 440, .65, '#e7cfc0', '#5a6b8c', snow=True)
    b += ground(450, '#eef4fb', '#dfeaf6') + P('M480 450 L700 450 L1100 800 L100 800Z', '#c3d2e6')
    for x, y, s, k in [(500, 590, .4, dict(coat='#6a8f4e', hat='toque')), (610, 580, .4, dict(coat='#7a5a3a', hat='brim')), (720, 592, .4, dict(coat='#3f7fd8', hat='toque', hatcol='#2f6f9f'))]:
        b += person(x, y, s, hold='pole', arms='carry', mood='firm', **k)
    for x, y, k in [(250, 745, dict(coat='#b5483d', hat='toque', hold='pole', beard='#5a3423')), (450, 765, dict(coat='#6a6f99', hat='brim', hold='musket')), (720, 765, dict(coat='#7a5a3a', hat='top', hold='pole', hair='#d98a3d')), (930, 745, dict(coat='#4f8f7f', hat='toque', hatcol='#6a4c93', hold='musket'))]:
        b += person(x, y, .68, arms='carry', mood='firm', **k)
    return b + flag(590, 730, 300, '#3f8f52') + snowfall()

@scene('g7u4-4-1')
def _():
    b = room('#8f5f6a', '#6a4432', '#c9a24a') + view(420, 80, 360, 340, 'winter', town(440, 420, .55, 3, True) + pine(740, 430, 200, '#3f6a63', True))
    for x in (370, 780):
        b += O(f'M{x} 60 Q{x+54} 260 {x+6} 460 L{x+44} 460 Q{x+82} 260 {x+48} 60Z', '#3f7f6f')
    b += flag(130, 520, 340, 'uk') + R(900, 120, 210, 260, '#c9a24a', 10, INK, 6) + R(920, 140, 170, 220, '#7f9fc0', 4)
    b += gent(600, 700, .92, coat='#233a75', hat=None, arms='hold', hold='quill', mood='calm', hair='#5a3423')
    b += table(600, 620, 640, '#7a4a32') + paper(600, 606, 260, 56) + paper(380, 606, 130, 40) + candle(850, 622, 'm') + R(790, 590, 40, 40, '#2a3a6a', 10, INK) + item('book', 330, 590)
    return b

@scene('g7u4-4-2')
def _():
    b = room('#a8885f', '#6f4a35', '#5a3a2a', 520) + view(70, 90, 180, 240, 'day') + view(950, 90, 180, 240, 'day')
    b += R(470, 90, 260, 180, '#3f5f52', 12, '#8a5a3b', 12) + flag(550, 250, 140, 'uk') + gent(600, 430, .42, hat='wig', coat='#2f2a4d', mood='calm', shadow=False) + R(500, 380, 200, 100, '#7a4f2d', 8, INK, 5)
    for i, x in enumerate([130, 300, 880, 1060]):
        b += gent(x, 590, .5, coat=['#37507f', '#7a3b69', '#2f6f5f', '#6a4c93'][i], mood=['open', 'firm', 'firm', 'wow'][i], arms=['up', 'down', 'wave', 'down'][i], look=7 if x < 600 else -7)
    b += R(40, 520, 440, 70, '#8a5536', 8, INK, 5) + R(720, 520, 440, 70, '#8a5536', 8, INK, 5)
    b += gent(310, 760, .74, coat='#233a75', arms='point', mood='open', look=7, beard='#5a3423') + gent(890, 760, .74, coat='#6a3a3a', arms='point', flip=True, mood='firm', look=7, hair='#d98a3d')
    b += table(160, 690, 280, '#8a5536') + table(1040, 690, 280, '#8a5536') + paper(150, 676, 130, 40) + paper(1050, 676, 130, 40) + paper(600, 730, 100, 36) + paper(520, 765, 90, 30)
    return b

@scene('g7u4-4-3')
def _():
    b = sky('fire') + smoke(400, 260, 2.0, '#4a3a55', .9) + smoke(800, 250, 2.2, '#3f3350', .9) + glow(600, 430, 520, '#ff9a3c', 'blaze', .75)
    b += parliament(600, 590, 1.25, fire=True)
    for x, y, s in [(290, 345, .8), (470, 330, .6), (600, 200, 1.2), (740, 335, .7), (900, 340, .9)]:
        b += flames(x, y, s)
    b += ground(585, '#2c1f33', '#231829')
    for i, x in enumerate(range(70, 1200, 118)):
        b += person(x, 760 + (i % 2) * 28, .46, coat=['#2a1f3a', '#36263f', '#2f2138'][i % 3], hat=['top', 'brim', 'toque'][i % 3], hatcol='#241a30', mood=['wow', 'firm', 'sad'][i % 3], arms='up' if i % 4 == 0 else 'down')
    for i in range(36):
        b += C(200 + (i * 149) % 820, 60 + (i * 83) % 260, 3 + i % 3, '#ffd23f', 'opacity="0.85"')
    return b

if __name__ == '__main__':
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'img', 'art')
    os.makedirs(out, exist_ok=True)
    for name, fn in SCENES.items():
        with open(os.path.join(out, name + '.svg'), 'w', encoding='utf-8', newline='\n') as f:
            f.write(svg(fn()))
    print(len(SCENES), 'scenes')
