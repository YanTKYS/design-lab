# SPDX-License-Identifier: MIT
# Copyright 2026 YanTKYS
"""前回の欧文TTFに、かなのSVG原稿の字を足した書体を作り、検査する。 python3 build.py"""
import importlib.util
import pathlib
import re
import sys
import xml.etree.ElementTree as ET

from fontTools.misc.transform import Transform
from fontTools.pens.basePen import decomposeQuadraticSegment
from fontTools.pens.filterPen import FilterPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.svgLib.path import parse_path
from fontTools.ttLib import TTFont
from pathops import Path, simplify

HERE = pathlib.Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location('latin_build', HERE.parent / 'build.py')
latin = importlib.util.module_from_spec(spec)
spec.loader.exec_module(latin)  # 輪郭の変換と面積の計算を使う
VERSION = '0.002'


class Lift(FilterPen):
    """2次曲線を3次に直し、欧文と同じ処理（上下左右の端に点を置く）にかける。"""

    def moveTo(self, pt):
        self.last = pt
        super().moveTo(pt)

    def lineTo(self, pt):
        self.last = pt
        super().lineTo(pt)

    def curveTo(self, *points):
        self.last = points[-1]
        super().curveTo(*points)

    def qCurveTo(self, *points):
        for c, p in decomposeQuadraticSegment(points):
            a = self.last
            self.curveTo(*[(q[0] + (c[0] - q[0]) * 2 / 3, q[1] + (c[1] - q[1]) * 2 / 3) for q in (a, p)], p)


def lifted(path):
    out = Path()
    path.draw(Lift(out.getPen()))
    return out


def read_kana(name):
    out = {}
    for g in ET.parse(HERE / 'sources' / f'{name}.svg').getroot().iter(f'{latin.SVG}g'):
        if not re.fullmatch(r'u[0-9a-f]{4}', g.get('id', '')):
            continue
        path = Path()

        def walk(node, t):
            t = t.transform(latin.matrix(node.get('transform')))
            if node.tag == f'{latin.SVG}path':
                parse_path(node.get('d'), TransformPen(path.getPen(), t))
            for child in node:
                walk(child, t)

        for child in g:
            walk(child, Transform(1, 0, 0, -1, 0, 0))
        out[int(g.get('id')[1:], 16)] = (int(float(g.get('data-advance'))), simplify(path, fix_winding=True))
    return out


def build(name):
    old = latin.FAMILY[name]
    family = f'{old} Kana'
    font = TTFont(HERE.parent / 'fonts' / f'{old.replace(" ", "")}-Regular.ttf', recalcTimestamp=False)
    order, glyf, hmtx = font.getGlyphOrder()[:], font['glyf'], font['hmtx']
    cmaps = [t.cmap for t in font['cmap'].tables]
    kana = {0x3000: (1000, None), **read_kana(name)}
    for code, (advance, path) in sorted(kana.items()):
        glyph = latin.outline(lifted(path)) if path else TTGlyphPen(None).glyph()
        n = f'uni{code:04X}'
        glyf[n] = glyph
        glyph.recalcBounds(glyf)
        hmtx[n] = (advance, getattr(glyph, 'xMin', 0))
        order.append(n)
        for cmap in cmaps:
            cmap[code] = n
    font.setGlyphOrder(order)
    glyf.glyphOrder = order
    for record in font['name'].names:
        text = record.toUnicode()
        text = {5: f'Version {VERSION}; prototype', 3: f'{VERSION};{family} Regular', 6: family.replace(' ', '') + '-Regular',
                10: 'Unofficial experimental display face: A-Z, 0-9 and 24 kana only.'}.get(record.nameID, text.replace(old, family))
        record.string = text
    os2 = font['OS/2']
    os2.ulUnicodeRange2 |= 1 << (48 - 32) | 1 << (49 - 32) | 1 << (50 - 32)  # 和文の記号（全角空白）・ひらがな・カタカナ
    os2.usLastCharIndex = max(kana)
    os2.recalcAvgCharWidth(font)
    font['head'].fontRevision = float(VERSION)
    target = HERE / 'fonts' / f'{family.replace(" ", "")}-Regular.ttf'
    font.save(target)
    return target


def check(name, target):
    font, base = TTFont(target), TTFont(HERE.parent / 'fonts' / f'{latin.FAMILY[name].replace(" ", "")}-Regular.ttf')
    problems, pieces, cmap = [], 0, font.getBestCmap()
    for n in base.getGlyphOrder():  # 欧文は1点も変えない
        if font['glyf'][n].compile(font['glyf']) != base['glyf'][n].compile(base['glyf']) or font['hmtx'][n] != base['hmtx'][n]:
            problems.append(f'欧文 {n} が変わっている')
    if {c: cmap.get(c) for c in base.getBestCmap()} != base.getBestCmap() or ('GPOS' in base) != ('GPOS' in font):
        problems.append('欧文の割り当て・字詰め')
    from parts_text import TEXT
    if sorted(set(cmap) - set(base.getBestCmap())) != sorted([0x3000, *map(ord, TEXT)]):
        problems.append('かなの収録範囲')
    gs = font.getGlyphSet()
    for char in TEXT:
        n, path = cmap[ord(char)], Path()
        gs[n].draw(path.getPen())
        clean = simplify(path, fix_winding=True)
        signed, total = latin.area(path), latin.area(clean)
        if signed <= 0 or len(list(path.contours)) != len(list(clean.contours)) or abs(signed - abs(total)) > 60:
            problems.append(f'{char}: 向き・重なり・自己交差（{signed:.0f} / {total:.0f}、{len(list(path.contours))} / {len(list(clean.contours))}）')
        for c in path.contours:
            single = Path()
            c.draw(single.getPen())
            pieces += latin.area(single) > 0
            if c.area < 1500:
                problems.append(f'{char}: 小さなかけら {c.area:.0f} {tuple(round(v) for v in c.bounds)}')
        g = font['glyf'][n]
        if font['hmtx'][n] != (1000, g.xMin) or g.xMin < 35 or g.xMax > 965 or g.yMin < -130 or g.yMax > 850:
            problems.append(f'{char}: 字面 {g.xMin},{g.yMin},{g.xMax},{g.yMax}')
    return problems, pieces


if __name__ == '__main__':
    failed = False
    for name in latin.FAMILY:
        target = build(name)
        problems, pieces = check(name, target)
        failed |= bool(problems)
        print(target.name, f'{target.stat().st_size:,}バイト', f'かなの離れた形 {pieces}', '' if problems else '問題なし')
        for p in problems:
            print('  ', p)
    sys.exit(failed)
