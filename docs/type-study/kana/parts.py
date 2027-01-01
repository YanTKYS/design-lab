# SPDX-License-Identifier: MIT
# Copyright 2026 YanTKYS
"""かなの部品：骨格の線を太らせる処理と、角・交わりの処理。欧文の geom.py を使う。"""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

from pathops import LineCap, LineJoin, Path, simplify  # noqa: E402
from geom import K, add, curve, cut  # noqa: E402



def _stroked(path, width, join=LineJoin.MITER_JOIN, cap=LineCap.BUTT_CAP):
    path.stroke(width, cap, join, 8)
    path.convertConicsToQuads()
    return simplify(path, fix_winding=True)


def line_of(points, width, corner='round'):
    """折れ線を太らせる。点は (x, y) か (x, y, 角の大きさ)。corner は 'round'（円弧）か 'flat'（面取り）。"""
    size = [0, *[p[2] if len(p) > 2 else 0 for p in points[1:-1]], 0]
    for i in range(len(points) - 1):  # 隣どうしの角が、間の線より長くならないようにする
        (ax, ay), (bx, by) = points[i][:2], points[i + 1][:2]
        full, room = size[i] + size[i + 1], ((ax - bx) ** 2 + (ay - by) ** 2) ** .5 * .96
        if full > room:
            size[i], size[i + 1] = size[i] * room / full, size[i + 1] * room / full
    path = Path()
    pen = path.getPen()
    pen.moveTo(points[0][:2])
    for i in range(1, len(points) - 1):
        (ax, ay), (bx, by), (cx, cy) = points[i - 1][:2], points[i][:2], points[i + 1][:2]
        r = size[i]
        la, lc = ((ax - bx) ** 2 + (ay - by) ** 2) ** .5, ((cx - bx) ** 2 + (cy - by) ** 2) ** .5
        p = (bx + (ax - bx) * r / la, by + (ay - by) * r / la)
        q = (bx + (cx - bx) * r / lc, by + (cy - by) * r / lc)
        pen.lineTo(p)
        if r and corner == 'round':
            pen.curveTo((p[0] + (bx - p[0]) * K, p[1] + (by - p[1]) * K), (q[0] + (bx - q[0]) * K, q[1] + (by - q[1]) * K), q)
        elif r:
            pen.lineTo(q)
    pen.lineTo(points[-1][:2])
    pen.endPath()
    return _stroked(path, width)


def _normal(a, b):
    dx, dy = b[0] - a[0], b[1] - a[1]
    n = (dx * dx + dy * dy) ** .5
    return -dy / n, dx / n


def _shift(p, n, d):
    return p[0] + n[0] * d, p[1] + n[1] * d


def _meet(p, q, r, s):
    d = (q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0])
    size = ((q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2) ** .5 * ((s[0] - r[0]) ** 2 + (s[1] - r[1]) ** 2) ** .5
    if abs(d) < size * .12:  # ほぼ平行なら、2点の中ほどで折る
        return ((q[0] + r[0]) / 2, (q[1] + r[1]) / 2)
    t = ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / d
    return p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])


def brush(points, widths):
    """3次曲線の連なりを、節ごとに太さを変えて太らせる。points は 節・制御・制御・節…、widths は節の太さ。"""
    sides = []
    for sign in (1, -1):
        side = []
        for i in range(0, len(points) - 1, 3):
            a, b, c, d = points[i:i + 4]
            w0, w1 = widths[i // 3] / 2 * sign, widths[i // 3 + 1] / 2 * sign
            n0, n1, n2 = _normal(a, b), _normal(b, c) if b != c else _normal(a, d), _normal(c, d)
            # 太さは節の前後で一定にして、節で角が立たないようにする
            p0, p3 = _shift(a, n0, w0), _shift(d, n2, w1)
            p1 = _meet(p0, _shift(b, n0, w0), _shift(b, n1, w0), _shift(c, n1, w0))
            p2 = _meet(_shift(b, n1, w1), _shift(c, n1, w1), _shift(c, n2, w1), p3)
            side.append((p0, p1, p2, p3))
        sides.append(side)
    left, right = sides
    segs = [(p1, p2, p3) for _, p1, p2, p3 in left] + [right[-1][3]] + [(p2, p1, p0) for p0, p1, p2, _ in reversed(right)]
    return simplify(curve(left[0][0], *segs), fix_winding=True)


def weave(strokes, gap):
    """先に置いた画を残し、後の画を、交わる所で gap だけ離す。切り口は、先の画の線に沿う。"""
    out = Path()
    for i, (points, widths) in enumerate(strokes):
        shape = brush(points, widths)
        for before, thick in strokes[:i]:
            (ax, ay), (bx, by), (cx, cy), (dx, dy) = before[0], before[1], before[-2], before[-1]
            m, n = ((ax - bx) ** 2 + (ay - by) ** 2) ** .5, ((dx - cx) ** 2 + (dy - cy) ** 2) ** .5
            longer = [(ax + (ax - bx) * gap / m, ay + (ay - by) * gap / m), *before[1:-1], (dx + (dx - cx) * gap / n, dy + (dy - cy) * gap / n)]
            shape = cut(shape, brush(longer, [w + gap * 2 for w in thick]))
        out = add(out, shape)
    return out


def along(stroke, t):
    """筆の線の t（0〜節の数）の位置の、中心・向き・太さ。"""
    points, widths = stroke
    i = min(int(t), len(widths) - 2)
    u, (a, b, c, d) = t - i, points[i * 3:i * 3 + 4]
    at = [(1 - u) ** 3 * a[k] + 3 * (1 - u) ** 2 * u * b[k] + 3 * (1 - u) * u * u * c[k] + u ** 3 * d[k] for k in (0, 1)]
    way = [(1 - u) ** 2 * (b[k] - a[k]) + 2 * (1 - u) * u * (c[k] - b[k]) + u * u * (d[k] - c[k]) for k in (0, 1)]
    n = (way[0] ** 2 + way[1] ** 2) ** .5
    return at, (way[0] / n, way[1] / n), widths[i] + (widths[i + 1] - widths[i]) * u


def spindle(stroke, t, length, ratio=.27):
    """筆の線に沿う、両端の尖った抜き。"""
    (x, y), (ux, uy), width = along(stroke, t)
    w, h = width * ratio, length / 2
    at = lambda s, v: (x + ux * s * h - uy * v * w, y + uy * s * h + ux * v * w)
    return curve(at(-1, 0), (at(-.4, .78), at(.3, .6), at(1, 0)), (at(.4, -.6), at(-.3, -.78), at(-1, 0)))
