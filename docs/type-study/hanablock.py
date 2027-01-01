# SPDX-License-Identifier: OFL-1.1
# Copyright 2026 YanTKYS
"""花ブロック：四角いブロックに、花びら形の窓を開けて文字にする。

共通規則
- 高さ700、幅は540を基準に、縦の画140、横の画130。
- 外の角は四角のまま。もともと丸い字（C G O S など）だけ、四分円で落とす。
- 窓は花びら形。開いた窓は奥の片方の角を丸め、もう片方を尖らせる。
- 背の高い窓は花びら2枚を重ね、壁の中央にくびれを作る（C D G O Q）。
- 0と8の窓は、向かい合う角を尖らせた1枚の花びら。Oの花の窓と見分ける。
- 字の左右の余白は一定（42）。並べると、目地のそろった壁になる。
"""
from geom import add, both, curve, cut, ellipse, poly, rect, turned

V, T, OUT, SIDE = 140, 130, 150, 42
N = 760  # 字の外まで抜く窓の端


def petal_v(x, w, y0, y1, bulge=.5):
    """y1 側が幅 w で開き、y0 で尖る花びら（縦）。"""
    h = y1 - y0
    return curve((x, y0), ((x + w * bulge, y0 + h * .25), (x + w / 2, y1 - h * .3), (x + w / 2, y1)),
                 (x - w / 2, y1), ((x - w / 2, y1 - h * .3), (x - w * bulge, y0 + h * .25), (x, y0)))


def petal_h(y, w, x0, x1, bulge=.5):
    """x1 側が幅 w で開き、x0 で尖る花びら（横）。"""
    h = x1 - x0
    return curve((x0, y), ((x0 + h * .25, y + w * bulge), (x1 - h * .3, y + w / 2), (x1, y + w / 2)),
                 (x1, y - w / 2), ((x1 - h * .3, y - w / 2), (x0 + h * .25, y - w * bulge), (x0, y)))


def flower(cx, cy, r, d):
    """4枚の花びらがつながった窓（O と Q）。"""
    return add(*[ellipse(cx + sx * d, cy + sy * d, r) for sx in (-1, 1) for sy in (-1, 1)], ellipse(cx, cy, d))


def lobes(x0, x1, left, right):
    """上下2枚の花びらを重ねた窓。丸める側にだけ、くびれができる。"""
    a, b = (117 if left else 0), (117 if right else 0)
    return add(rect(x0, 335, x1, 570, tl=a, bl=a, tr=b, br=b), rect(x0, 130, x1, 365, tl=a, bl=a, tr=b, br=b))


def glyphs():
    g = {}
    W, r = 540, 130
    R = W - V

    g['A'] = W, cut(rect(0, 0, W, 700, tl=200, tr=200), rect(V, 330, R, 570, tl=120, tr=120), rect(V, -60, R, 200))
    b = add(rect(0, 300, 515, 700, tr=OUT, br=OUT), rect(0, 0, W, 400, tr=OUT, br=OUT))
    g['B'] = W, cut(b, rect(V, 415, 380, 570, tr=77, br=77), rect(V, 130, R, 285, tr=77, br=77))
    c = rect(0, 0, W, 700, *[170] * 4)
    g['C'] = W, cut(c, lobes(V, R, True, False), rect(300, 250, 600, 450))
    g['D'] = W, cut(rect(0, 0, W, 700, tr=230, br=230), lobes(V, R, False, True))
    g['E'] = 500, cut(rect(0, 0, 500, 700), rect(V, 415, N, 570, tl=r), rect(V, T, N, 285, bl=r))
    g['F'] = 490, cut(rect(0, 0, 490, 700), rect(V, 400, N, 570, tl=r), rect(V, -60, N, 270))
    g['G'] = W, cut(c, lobes(V, R, True, False), rect(300, 360, 600, 455))
    g['G'] = W, add(g['G'][1], rect(275, 240, W, 360))
    g['H'] = W, cut(rect(0, 0, W, 700), rect(V, 415, R, N, bl=r), rect(V, -60, R, 285, tr=r))
    g['I'] = 150, rect(0, 0, 150, 700)
    g['J'] = 480, cut(rect(0, 0, 480, 700, bl=170, br=170), rect(-60, 250, 340, N), rect(V, T, 340, 300, bl=100, br=100))
    g['K'] = 560, cut(rect(0, 0, 560, 700), rect(V, 425, 400, N, br=(230, 260)), rect(V, -60, 400, 275, tr=(230, 260)),
                      petal_h(350, 330, 330, 640))
    g['L'] = 480, cut(rect(0, 0, 480, 700), rect(V, T, N, N, bl=r))
    m = 740
    g['M'] = m, cut(rect(0, 0, m, 700), rect(V, -60, 300, 500, tl=0, tr=130), rect(440, -60, 600, 500, tl=130),
                    petal_v(370, 190, 420, N), rect(290, -60, 450, 170))
    n = 580
    top = curve((300, N), (440, N), (440, 330), ((400, 420), (320, 560), (300, N)))
    g['N'] = n, cut(rect(0, 0, n, 700), top, turned(top, n))
    o = 640
    g['O'] = o, cut(rect(0, 0, o, 700, *[190] * 4), flower(o / 2, 350, 105, 90))
    p = rect(0, 250, W, 700, tr=190, br=190)
    bowl = rect(V, 380, R, 570, tr=95, br=95)
    g['P'] = W, cut(add(p, rect(0, 0, V, 400)), bowl)
    leaf = lambda grow: curve((330 - grow, 230 + grow), ((430, 250 + grow), (600 + grow, 130), (650 + grow, -90 - grow)),
                              ((450, -40 - grow), (330 - grow, 90), (330 - grow, 230 + grow)))
    g['Q'] = o, add(cut(g['O'][1], leaf(26)), leaf(0))
    g['R'] = W, cut(add(p, rect(0, 0, W, 400, tr=120)), bowl, rect(V, -60, R, 250, tr=r))
    s = rect(0, 0, W, 700, tl=OUT, tr=OUT, br=OUT, bl=OUT)
    g['S'] = W, cut(s, rect(V, 415, R, 570, tl=100), rect(R - 20, 415, N, 510), rect(V, 130, R, 285, br=100), rect(-60, 190, V + 20, 285))
    g['T'] = 520, cut(rect(0, 0, 520, 700), rect(-60, -60, 190, 560, tr=r), rect(330, -60, 600, 560, tl=r))
    g['U'] = W, cut(rect(0, 0, W, 700, bl=200, br=200), rect(V, T, R, N, bl=130, br=130))
    v = 580
    g['V'] = v, cut(poly((0, 700), (v, 700), (385, 0), (195, 0)), petal_v(v / 2, 290, 170, N, .3))
    g['W'] = m, turned(g['M'][1], m)
    x = 580
    g['X'] = x, cut(rect(0, 0, x, 700), petal_v(290, 270, 430, 790), turned(petal_v(290, 270, 430, 790), x),
                    petal_h(350, 430, 380, 660), turned(petal_h(350, 430, 380, 660), x))
    y = 560
    g['Y'] = y, cut(rect(0, 0, y, 700, bl=0), petal_v(280, 270, 390, 780), rect(-60, -60, 210, 300, tr=150), rect(350, -60, 620, 300, tl=150))
    z = 520
    zt = curve((-60, 570), (330, 570), ((250, 460), (120, 330), (-60, 190)))
    g['Z'] = z, cut(rect(0, 0, z, 700), zt, turned(zt, z))

    d = 500
    q = d - V
    g['0'] = d, cut(rect(0, 0, d, 700, *[200] * 4), rect(V, T, q, 570, tl=(q - V, 260), br=(q - V, 260)))
    g['1'] = 420, add(rect(140, 0, 285, 700), rect(0, 0, 420, T), curve((0, 440), ((90, 440), (150, 400), (170, 380)), (200, 700), (140, 700), ((130, 620), (80, 570), (0, 570))))
    g['2'] = d, cut(rect(0, 0, d, 700, tl=OUT, tr=OUT), rect(V, 415, q, 570, tr=100), rect(-60, 415, V + 20, 500), rect(V, T, N, 285, bl=r), )
    three = add(rect(0, 300, 490, 700, tl=OUT, tr=OUT, br=OUT), rect(0, 0, d, 400, tr=OUT, br=OUT, bl=OUT))
    g['3'] = d, cut(three, rect(V, 415, q, 570, tr=100, br=50), rect(-60, 270, 190, 505), rect(-60, 195, V + 10, 430), rect(V, T, q, 285, br=100, tr=50))
    g['4'] = 540, cut(rect(0, 0, 540, 700), rect(V, 290, 300, N, bl=110), rect(-60, -60, 300, 160), rect(440, 160, 600, N, ), rect(440, -60, 600, 160), )
    g['4'] = 540, add(g['4'][1], rect(300, 160, 540, 290))
    g['5'] = d, cut(rect(0, 0, d, 700, br=OUT, tr=0, bl=OUT), rect(V, 430, N, 570), rect(V, T, q, 300, tr=70, br=95), rect(-60, 190, V + 20, 300))
    g['5'] = d, cut(g['5'][1], cut(rect(400, 330, 560, 430), rect(300, 230, d, 430, tr=100)))
    six = rect(0, 0, d, 700, tl=190, tr=OUT, br=OUT, bl=OUT)
    g['6'] = d, cut(six, rect(V, 430, q, 570, tl=110), rect(q - 20, 430, N, 510), rect(V, T, q, 300, tl=0, tr=80, br=80, bl=80))
    g['7'] = d, cut(rect(0, 0, d, 700), curve((-60, 570), (345, 570), ((230, 400), (150, 220), (140, -60)), (-60, -60)),
                    curve((300, -60), ((310, 220), (400, 400), (d, 560)), (d + 60, 560), (d + 60, -60)))
    eight = add(rect(10, 310, 490, 700, *[OUT] * 4), rect(0, 0, d, 400, *[OUT] * 4))
    g['8'] = d, cut(eight, rect(V, 420, q, 580, tl=130, br=130), rect(V, 120, q, 290, tr=130, bl=130))
    g['9'] = d, turned(g['6'][1], d)
    return {k: (w, p, SIDE, SIDE) for k, (w, p) in g.items()}
