# SPDX-License-Identifier: OFL-1.1
# Copyright 2026 YanTKYS
"""琉球石積みのかな。

欧文から引き継ぐ規則：直線だけで描き、角を面取りし、段の目地を欧文と同じ高さ（228と470の折れ線）に通す。足元の勾配と隅の反りも同じ。
かなのために足した規則
- 画の多い字は太さを落とす（WEIGHT）。
- 縦の目地は、長い横画だけに入れる（SPLIT）。短い画には入れず、かけらを作らない。
"""
from parts import add, cut, line_of
import ishizumi_latin as latin
from skeleton import BONES

WEIGHT = {**{c: 118 for c in 'あおなま'}, **{c: 132 for c in 'うえきれわん'}, **{c: 148 for c in 'とオキマいア'}}
TOP, MID, LOW = (470, 800), (228, 470), (-120, 228)
SPLIT = {
    'あ': [(620, TOP, 12)], 'う': [(450, MID, 12), (560, LOW, -12)], 'え': [(480, MID, 12)], 'き': [(560, TOP, 12), (480, LOW, -12)],
    'と': [(560, LOW, 12)], 'ま': [(330, TOP, 12), (360, MID, -12)], 'ア': [(290, TOP, 12)], 'ウ': [(330, TOP, 12), (680, TOP, -12)],
    'エ': [(330, TOP, 12), (300, LOW, -12), (700, LOW, 12)], 'オ': [(320, TOP, 12)], 'キ': [(300, TOP, 12), (700, MID, -12)],
    'ナ': [(300, TOP, 12), (740, TOP, -12)], 'ワ': [(500, TOP, 12)], 'マ': [(480, TOP, 12)],
}


def glyphs():
    out = {}
    for char, bones in BONES.items():
        w = WEIGHT.get(char, 168)
        solid = add(*[line_of(bone, w, 'flat') for bone in bones])
        cuts = [latin.course(level) for level in latin.LEVELS] + [latin.upright(x, *band, lean) for x, band, lean in SPLIT.get(char, [])]
        out[char] = latin.shape(cut(solid, *cuts), 1000)
    return out
