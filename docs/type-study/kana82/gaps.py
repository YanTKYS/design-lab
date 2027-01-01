# SPDX-License-Identifier: MIT
# Copyright 2026 YanTKYS
"""すき間の処理。画の組（途中で折れる線）にも対応した weave と、濁点のまわりを空ける apart。"""
from geom import add, cut
from parts import _stroked, brush
from pathops import LineJoin, Path


def _lines(stroke):
    return stroke if isinstance(stroke, list) else [stroke]


def weave(strokes, gap):
    """先に置いた画を残し、後の画を、交わる所で gap だけ離す。"""
    out = Path()
    for i, stroke in enumerate(strokes):
        shape = add(*[brush(*s) for s in _lines(stroke)])
        for before in strokes[:i]:
            for points, widths in _lines(before):
                (ax, ay), (bx, by), (cx, cy), (dx, dy) = points[0], points[1], points[-2], points[-1]
                m, n = ((ax - bx) ** 2 + (ay - by) ** 2) ** .5, ((dx - cx) ** 2 + (dy - cy) ** 2) ** .5
                longer = [(ax + (ax - bx) * gap / m, ay + (ay - by) * gap / m), *points[1:-1], (dx + (dx - cx) * gap / n, dy + (dy - cy) * gap / n)]
                shape = cut(shape, brush(longer, [w + gap * 2 for w in widths]))
        out = add(out, shape)
    return out


def apart(shape, mark, gap):
    """濁点のまわり gap の中にかかる本体を削り、濁点を足す。"""
    edge = Path()
    mark.draw(edge.getPen())
    return add(cut(shape, mark, _stroked(edge, gap * 2, LineJoin.ROUND_JOIN)), mark)
