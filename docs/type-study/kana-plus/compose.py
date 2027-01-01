# SPDX-License-Identifier: MIT
# Copyright 2026 YanTKYS
"""濁音・半濁音の組み立て。本体が濁点に欠かれない、いちばん大きい縮め方を探す。"""
from gaps import apart
from geom import add, cut

GAP = 32


def bitten(shape, mark):
    """濁点のまわりの空きが、本体を削る面積。"""
    return abs(add(shape, mark).area) - abs(apart(shape, mark, GAP).area)


def voiced(draw, mark, left=30):
    """draw(横, 縦, 左右の移動) が返す本体を、大きい順に試す。左の余白は left より小さくしない。"""
    tries = sorted(((sx / 100, sy / 100) for sx in range(80, 95, 2) for sy in range(74, 95, 2) if abs(sx - sy) <= 14), key=lambda s: -s[0] * s[1])
    for sx, sy in tries:
        x = draw(sx, sy, 0).bounds[0]
        shape = draw(sx, sy, max(-45, left - x))
        if bitten(shape, mark) < 20:
            return apart(shape, mark, GAP)
    raise ValueError('濁点が入らない')
