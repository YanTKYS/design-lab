# SPDX-License-Identifier: OFL-1.1
# Copyright 2026 YanTKYS
"""琉球石積み：加工した石を積んで、文字の形の壁を作る。

共通規則
- 縦の画190、横の画165。直線だけで描き、曲線は使わない。外の角は面取りする。
- 壁は3段。段の境の目地（幅24）は、どの字も同じ高さで、同じ折れ線に沿って通る。
- 開いた字（C G J など）の口は、段の境にそろえる。石の小さなかけらを作らない。
- 0は窓の中に石を1つ置き、Oと見分ける。
- 縦の目地は、上下の段でずらす。傾きは左右交互。
- 足元へ向かって左右に広げ（勾配）、上の左右の隅をわずかに反り上げる。
"""
from geom import add, both, cut, line, poly, rect, turned

V, H, JOINT = 190, 165, 24
LEVELS = (228, 470)


def wave(x, level):
    """段の境。100ごとに上下する折れ線で、字をまたいで続く。"""
    return level + (12 if round(x / 100) % 2 else -12)


def course(level):
    top = [(x, wave(x, level) + JOINT / 2) for x in range(-200, 1201, 100)]
    return poly(*top, *[(x, y - JOINT) for x, y in reversed(top)])


def upright(x, y0, y1, lean):
    """縦の目地。"""
    return line((x - lean, y0), (x + lean, y1), JOINT)


def block(w, h=700, tl=0, tr=0, br=0, bl=0, x=0, y=0):
    """面取りした四角。"""
    pts = [(x + bl, y), (x + w - br, y), (x + w, y + br), (x + w, y + h - tr), (x + w - tr, y + h), (x + tl, y + h), (x, y + h - tl), (x, y + bl)]
    out = [p for i, p in enumerate(pts) if p != pts[i - 1]]
    return poly(*out)


def glyphs():
    g = {}
    b = lambda x0, y0, x1, y1, **k: block(x1 - x0, y1 - y0, x=x0, y=y0, **k)
    top, mid, low = (470, 720), (228, 470), (-20, 228)
    j = lambda x, band, lean=14: upright(x, *band, lean)
    W, c = 600, 90
    R = W - V

    g['A'] = 640, cut(block(640, tl=150, tr=150), b(V, 330, 450, 540, tl=50, tr=50), b(V, -60, 450, 170, tl=0)), [j(330, top), j(290, mid, -14)]
    g['B'] = W, cut(add(block(570, 380, tr=c, br=60, y=320), block(W, 380, br=c, tr=60)), b(V, 420, 400, 540, tr=30, br=30), b(V, H, R, 285, tr=30, br=30)), [j(330, top), j(300, mid, -14), j(340, low)]
    g['C'] = W, cut(block(W, tl=150, tr=c, br=c, bl=150), b(V, H, R, 535, tl=60, bl=60), b(300, 228, 700, 470)), [j(330, top), j(300, low, -14)]
    g['D'] = W, cut(block(W, tr=170, br=170), b(V, H, R, 535, tr=70, br=70)), [j(310, top), j(280, low, -14)]
    g['E'] = 550, cut(block(550), b(V, 425, 700, 540), b(V, H, 700, 280)), [j(360, top), j(330, mid, -14), j(370, low)]
    g['F'] = 530, cut(block(530), b(V, 410, 700, 535), b(V, -60, 700, 255)), [j(350, top), j(320, mid, -14)]
    g['G'] = W, add(cut(block(W, tl=150, tr=c, br=60, bl=150), b(V, H, R, 535, tl=60, bl=60), b(300, 228, 700, 470)), rect(330, 228, W, 375)), [j(330, top), j(300, low, -14)]
    g['H'] = 620, cut(block(620), b(V, 430, 430, 760), b(V, -60, 430, 265)), [j(330, mid)]
    g['I'] = V, block(V), []
    g['J'] = 520, cut(block(520, bl=130, br=130), b(-60, 228, 330, 760), b(V - 20, H, 330, 300, bl=50, br=50)), [j(270, low)]
    g['K'] = 640, cut(block(640), poly((V, 760), (V, 440), (400, 760)), poly((720, 660), (455, 350), (720, 40)), poly((V, -60), (V, 262), (395, -60))), []
    g['L'] = 530, cut(block(530), b(V, H, 700, 760)), [j(330, low)]
    g['M'] = 820, cut(block(820), poly((290, 760), (530, 760), (530, 700), (410, 470), (290, 700)), poly((V, -60), (V, 420), (355, 228), (465, 228), (630, 420), (630, -60)),), [j(410, (150, 480), 0)]
    g['N'] = 660, cut(block(660), poly((265, 760), (V + 285, 760), (475, 385), (265, 720)), poly((395, -60), (V, -60), (V, 315), (395, -20))), []
    g['O'] = 640, cut(block(640, *[700], tl=160, tr=160, br=160, bl=160), b(V, H, 450, 535, tl=70, tr=70, br=70, bl=70)), [j(340, top), j(300, low, -14)]
    g['P'] = 590, cut(add(block(590, 472, tr=c, br=c, y=228), block(V, 400)), b(V, 380, 400, 540, tr=40, br=40)), [j(330, top), j(300, mid, -14)]
    g['Q'] = 660, add(cut(g['O'][1], poly((335, 200), (505, -40), (700, -40), (560, 200))), poly((370, 200), (520, 200), (700, -90), (560, -90))), [j(340, top), j(250, low, -14)]
    g['R'] = 620, add(cut(add(block(590, 472, tr=c, br=c, y=228), block(V, 400)), b(V, 380, 400, 540, tr=40, br=40)), poly((250, 300), (470, 300), (640, 0), (415, 0), (290, 228))), [j(330, top)]
    s = cut(block(W, tl=130, tr=c, br=130, bl=c), b(V, 420, R, 540, tl=30), b(R - 10, 420, 700, 500), b(V, H, R, 285, br=30), b(-60, 200, V + 10, 285))
    g['S'] = W, s, [j(330, top), j(300, mid, -14), j(270, low)]
    g['T'] = 580, cut(block(580), b(-60, -60, 195, 530), b(385, -60, 700, 530)), [j(180, top), j(400, top, -14)]
    g['U'] = 620, cut(block(620, bl=150, br=150), b(V, H, 430, 760, bl=60, br=60)), [j(310, low)]
    g['V'] = 660, poly((0, 700), (205, 700), (330, 260), (455, 700), (660, 700), (440, 0), (220, 0)), []
    g['W'] = 900, cut(poly((0, 700), (195, 700), (265, 270), (355, 560), (545, 560), (635, 270), (705, 700), (900, 700), (768, 0), (552, 0), (450, 300), (348, 0), (132, 0))), []
    g['X'] = 650, both(add(line((85, 760), (565, -60), 200), line((565, 760), (85, -60), 200)), rect(-40, 0, 690, 700)), []
    g['Y'] = 640, both(add(line((70, 760), (320, 280), 200), line((570, 760), (320, 280), 200), rect(225, 0, 415, 330)), rect(-40, 0, 690, 700)), []
    g['Z'] = 580, add(rect(0, 535, 580, 700), rect(0, 0, 580, H), poly((335, 540), (580, 540), (245, 160), (0, 160))), [j(290, top), j(330, low, -14)]

    d = 570
    q = d - V + 10
    g['0'] = d, add(cut(block(d, tl=110, tr=110, br=110, bl=110), b(V - 25, 150, q + 15, 550, tl=20, tr=20, br=20, bl=20)), poly((285, 255), (330, 300), (330, 400), (285, 445), (240, 400), (240, 300))), [j(290, top), j(280, low, -14)]
    g['1'] = 430, add(rect(130, 0, 320, 700), rect(0, 0, 430, 160), poly((130, 700), (0, 610), (0, 470), (130, 470))), [j(300, low, 14)]
    g['2'] = d, cut(block(d, tl=c, tr=130), b(V, 425, q, 540, tr=40), b(-60, 425, V + 10, 505), poly((-60, 426), (V + 20, 426), (-60, 215)), poly((V + 100, H), (700, H), (700, 305), (V + 310, 305))), [j(320, top), j(230, low, -14)]
    g['3'] = d, cut(add(block(550, 390, tl=c, tr=c, br=50, y=310), block(d, 390, bl=c, br=c, tr=50)), b(V, 425, q - 20, 545, tr=30, br=30), b(-60, 265, 200, 500), b(-60, 200, V + 10, 440), b(V, 155, q, 280, tr=30, br=30)), [j(320, top), j(290, low, -14)]
    g['4'] = 610, cut(add(poly((330, 700), (510, 700), (510, 0), (320, 0), (320, 130), (0, 130), (0, 270)), rect(300, 130, 610, 285)), poly((320, 285), (320, 480), (190, 285))), [j(210, (100, 290))]
    g['5'] = d, cut(block(d, br=130, bl=c), b(V, 440, 700, 545), b(V, 160, q, 300, tr=30, br=40), b(-60, 200, V + 10, 300), poly((d - 80, 460), (700, 460), (700, 340), (d, 380))), [j(330, top), j(310, mid, -14), j(270, low)]
    g['6'] = d, cut(block(d, tl=170, tr=c, br=c, bl=c), b(V, 435, q, 540, tl=40), b(q - 10, 435, 700, 500), b(V, 155, q, 300, tl=20, tr=30, br=30, bl=20)), [j(330, top), j(310, mid, -14), j(270, low)]
    g['7'] = 560, poly((0, 700), (560, 700), (560, 560), (330, 0), (110, 0), (330, 535), (0, 535)), [j(260, top)]
    g['8'] = d, cut(add(block(530, 390, *[], tl=c, tr=c, br=60, bl=60, x=20, y=310), block(d, 390, tl=60, tr=60, br=c, bl=c)), b(V, 425, q, 545, tl=25, tr=25, br=25, bl=25), b(V, 150, q, 285, tl=25, tr=25, br=25, bl=25)), [j(290, top), j(280, low, -14)]
    g['9'] = d, turned(g['6'][1], d), [j(250, top), j(270, mid), j(300, low, -14)]
    return {k: (w, build(p, w, joints), 40, 40) for k, (w, p, joints) in g.items()}


def build(solid, w, joints):
    """目地を抜き、勾配と隅の反りをかける。"""
    path = cut(solid, *[course(level) for level in LEVELS], *joints)
    return shape(path, w)


def shape(path, w):
    from pathops import Path
    out = Path()
    pen = out.getPen()

    def move(p):
        x, y = p
        t = (x - w / 2) / (w / 2)
        spread = 1 + .07 * (1 - y / 700) / (w / 600)
        return w / 2 + (x - w / 2) * spread, y + 20 * abs(t) ** 3 * max(0, (y - 480) / 220)

    from fontTools.pens.recordingPen import RecordingPen
    rec = RecordingPen()
    path.draw(rec)
    contour = []
    for name, args in rec.value:
        if name in ('moveTo', 'lineTo'):
            contour.append(args[0])
        elif name in ('closePath', 'endPath'):
            fine = []
            for a, b in zip(contour, contour[1:] + contour[:1]):
                n = max(1, round(abs(b[0] - a[0]) / 110)) if a[1] == b[1] == 700 else 1
                fine += [(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n) for i in range(n)]
            pts = [move(p) for p in fine]
            pen.moveTo(pts[0])
            for p in pts[1:]:
                pen.lineTo(p)
            pen.closePath()
            contour = []
        else:
            raise ValueError(f'直線以外の線：{name}')
    return out
