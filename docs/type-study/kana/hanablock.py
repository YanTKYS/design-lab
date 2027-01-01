# SPDX-License-Identifier: OFL-1.1
# Copyright 2026 YanTKYS
"""花ブロックのかな。

欧文から引き継ぐ規則：縦140・横130の太さを基本にし、四角い端、丸い角、花びら形の窓を使う。
かなのために足した規則
- 画の多い字は太さを落とす（WEIGHT）。窓がつぶれないことを優先する。
- 点と短い横画は、Qの尾と同じ1枚の花びらにする。
- 大きく曲がる画の内側に、C・Dの窓と同じくびれを1つ入れる（CUSPS）。
- 画がT字に交わる所の内側を四分円で埋め、T・K・Yと同じ花びらの切れ込みを作る。
"""
from parts import add, curve, cut, line_of
from geom import rect, ellipse
from skeleton import BONES

WEIGHT = {**{c: 114 for c in 'あおなま'}, **{c: 126 for c in 'えきれわん'}, **{c: 136 for c in 'うとオキマ'}}
PETALS = {'う': [0], 'え': [0], 'お': [2], 'な': [2], 'ン': [0], 'ソ': [0]}
# 石積みと違い段の境がないので、結びの窓を縦に広げる
LOOP = {('う', 565): 530, ('え', 560): 540, ('な', 138): 195, ('な', -24): -12, ('ま', 140): 195, ('ま', -24): -12}
# 内側の角 (x, y) から、左右・上下のどちらへ埋めるか
FILLETS = {
    'エ': [(1, -1, 500, 620), (-1, -1, 500, 620), (1, 1, 500, 20), (-1, 1, 500, 20)],
    'ナ': [(1, 1, 540, 582), (-1, 1, 540, 582), (1, -1, 540, 582)],
    'オ': [(1, 1, 640, 570), (-1, 1, 640, 570), (1, -1, 640, 570)],
    'ウ': [(1, 1, 500, 615), (-1, 1, 500, 615), (1, -1, 160, 615)],
    'ワ': [(1, -1, 160, 650)],
    'キ': [(1, 1, 500, 590), (-1, 1, 500, 590), (1, -1, 500, 330), (-1, -1, 500, 330)],
}
# くびれの位置。1 は右の壁、-1 は左の壁
CUSPS = {'あ': [(1, 845, 185)], 'う': [(1, 820, 262)], 'お': [(1, 845, 185)], 'わ': [(1, 855, 272)], 'と': [(-1, 170, 156)]}


def leaf(p, q, w):
    """p から q への1枚の花びら。両端が尖る。"""
    dx, dy = q[0] - p[0], q[1] - p[1]
    n = (dx * dx + dy * dy) ** .5
    at = lambda t, s: (p[0] + dx * t - dy / n * s * w, p[1] + dy * t + dx / n * s * w)
    return curve(p, (at(.15, .62), at(.7, .8), q), (at(.85, -.62), at(.3, -.8), p))


def cusp(side, x, y, w, a=103, b=87):
    """曲がりの内側の壁に、上下2枚の花びらの境を突き出す。"""
    x -= side * w / 2
    box = rect(*sorted((x + side * 30, x - side * a))[:1], y - b, max(x + side * 30, x - side * a), y + b)
    return cut(box, *[ellipse(x - side * a, y + v, a, b + 9) for v in (b, -b)])


def fillet(sx, sy, x, y, w, r=84):
    x, y = x + sx * (w / 2 - 1), y + sy * (w / 2 - 1)
    box = rect(min(x, x + sx * r), min(y, y + sy * r), max(x, x + sx * r), max(y, y + sy * r))
    return cut(box, ellipse(x + sx * r, y + sy * r, r))


def glyphs():
    out = {}
    for char, bones in BONES.items():
        w = WEIGHT.get(char, 145)
        shapes = []
        for i, bone in enumerate(bones):
            bone = [(x, LOOP.get((char, y), y), *r) for x, y, *r in bone]
            if i in PETALS.get(char, []):
                (ax, ay), (bx, by) = bone[0][:2], bone[-1][:2]
                e = .12
                shapes.append(leaf((ax - (bx - ax) * e, ay - (by - ay) * e), (bx + (bx - ax) * e, by + (by - ay) * e), w * 1.15))
            else:
                shapes.append(line_of(bone, w))
        shapes += [fillet(*f, w) for f in FILLETS.get(char, [])]
        shapes += [cusp(*c, w) for c in CUSPS.get(char, [])]
        out[char] = add(*shapes)
    return out
