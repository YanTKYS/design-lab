# SPDX-License-Identifier: MIT
# Copyright 2026 YanTKYS
"""輪郭の部品。座標はフォントと同じ上向き（ベースライン y=0、キャップハイト y=700）。"""
from pathops import Path, PathPen, op, PathOp, simplify

K = 0.5522847498  # 四分円を3次曲線で近似する係数
CAP = 700


def _draw(commands):
    path = Path()
    pen = path.getPen()
    for name, *points in commands:
        getattr(pen, name)(*points)
    return path


def poly(*points):
    return _draw([('moveTo', points[0]), *[('lineTo', p) for p in points[1:]], ('closePath',)])


def curve(start, *segments):
    """segments は点（直線）か、(制御点1, 制御点2, 終点)（曲線）。"""
    out = [('moveTo', start)]
    last = start
    for s in segments:
        end = s[-1] if isinstance(s[0], tuple) else s
        if end != last:  # 丸みが0の角でできる、長さ0の線分は書かない
            out.append(('curveTo', *s) if isinstance(s[0], tuple) else ('lineTo', s))
        last = end
    return _draw([*out, ('closePath',)])


def rect(x0, y0, x1, y1, tl=0, tr=0, br=0, bl=0):
    """角ごとに丸みを変えられる四角。丸みは数値か (横, 縦)。"""
    (tlx, tly), (trx, try_), (brx, bry), (blx, bly) = [r if isinstance(r, tuple) else (r, r) for r in (tl, tr, br, bl)]
    c = 1 - K
    return curve(
        (x0 + blx, y0), (x1 - brx, y0), ((x1 - brx * c, y0), (x1, y0 + bry * c), (x1, y0 + bry)),
        (x1, y1 - try_), ((x1, y1 - try_ * c), (x1 - trx * c, y1), (x1 - trx, y1)),
        (x0 + tlx, y1), ((x0 + tlx * c, y1), (x0, y1 - tly * c), (x0, y1 - tly)),
        (x0, y0 + bly), ((x0, y0 + bly * c), (x0 + blx * c, y0), (x0 + blx, y0)),
    )


def ellipse(cx, cy, rx, ry=None):
    ry = ry or rx
    return rect(cx - rx, cy - ry, cx + rx, cy + ry, *[(rx, ry)] * 4)


def line(p, q, w, w2=None):
    """p から q への帯。幅は p 側 w、q 側 w2。"""
    w2 = w if w2 is None else w2
    dx, dy = q[0] - p[0], q[1] - p[1]
    n = (dx * dx + dy * dy) ** .5
    ux, uy = -dy / n / 2, dx / n / 2
    return poly((p[0] + ux * w, p[1] + uy * w), (q[0] + ux * w2, q[1] + uy * w2),
                (q[0] - ux * w2, q[1] - uy * w2), (p[0] - ux * w, p[1] - uy * w))


def add(*paths):
    out = Path()
    for p in paths:
        out = op(out, p, PathOp.UNION)
    return out


def cut(base, *paths):
    for p in paths:
        base = op(base, p, PathOp.DIFFERENCE)
    return base


def both(a, b):
    return op(a, b, PathOp.INTERSECTION)


def moved(path, a=1, b=0, c=0, d=1, dx=0, dy=0):
    from fontTools.pens.transformPen import TransformPen
    out = Path()
    path.draw(TransformPen(out.getPen(), (a, b, c, d, dx, dy)))
    return simplify(out, fix_winding=True)


def turned(path, w, h=CAP):
    """字の中心で180度回す。"""
    return moved(path, a=-1, d=-1, dx=w, dy=h)


def tidy(path):
    """論理演算で残る、面積のほぼ無い輪郭を捨てる。"""
    out = Path()
    for c in path.contours:
        if c.area >= 60:
            c.draw(out.getPen())
    return out
