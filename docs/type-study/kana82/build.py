# SPDX-License-Identifier: MIT
# Copyright 2026 YanTKYS
"""24字の試作のTTF（欧文＋かな24字）に、82字のSVG原稿を足した書体を作り、検査する。 python3 build.py"""
import importlib.util
import pathlib
import sys

from fontTools.misc.bezierTools import calcCubicParameters, solveQuadratic, splitCubicAtT
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from pathops import Path, simplify

HERE = pathlib.Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location('kana_build', HERE.parent / 'kana' / 'build.py')
kana = importlib.util.module_from_spec(spec)
spec.loader.exec_module(kana)  # SVGの読み取り・輪郭の変換・面積の計算を使う
sys.path.insert(0, str(HERE))
from chars import text  # noqa: E402

VERSION = '0.003'
FONTS = {'katakana': ('DL Hanablock Kana', 'DL Hanablock Katakana'), 'hiragana': ('DL Ryukyu Stencil Kana', 'DL Ryukyu Stencil Hiragana')}


def outline(path):
    """微小な線分を除き、曲線の上下左右の端に点を置いて、整数座標の2次曲線にする。

    図形の演算と丸めで残る1〜2単位の線分は、自己交差の原因になる。
    """
    contours, rec = [], RecordingPen()
    kana.lifted(path).draw(rec)
    for name, args in rec.value:
        if name == 'moveTo':
            contours.append([args[0], []])
        elif name in ('lineTo', 'curveTo'):
            contours[-1][1].append(args)
    pen = TTGlyphPen(None)
    out = Cu2QuPen(pen, 1.0, reverse_direction=True)
    for start, segments in contours:
        last, kept = start, []
        for args in segments:
            if abs(args[-1][0] - last[0]) + abs(args[-1][1] - last[1]) > 3:
                kept.append(args)
                last = args[-1]
        if abs(last[0] - start[0]) + abs(last[1] - start[1]) <= 3:  # 終点を始点に合わせる
            kept[-1] = (*kept[-1][:-1], start)
        out.moveTo(start)
        last = start
        for args in kept:
            if len(args) == 1:
                out.lineTo(args[0])
            else:
                p, q, end = map(list, args)
                a, b, c, _ = calcCubicParameters(last, *args)
                for i in (0, 1):  # 端のすぐ隣で向きが変わる曲線は、端で水平・垂直にそろえる
                    for t in solveQuadratic(3 * a[i], 2 * b[i], c[i]):
                        if 0 < t < .04:
                            p[i] = last[i]
                        elif .96 < t < 1:
                            q[i] = end[i]
                args = tuple(p), tuple(q), tuple(end)
                a, b, c, _ = calcCubicParameters(last, *args)
                ts = sorted(t for i in (0, 1) for t in solveQuadratic(3 * a[i], 2 * b[i], c[i]) if .004 < t < .996)
                for _, *part in splitCubicAtT(last, *args, *ts):
                    out.curveTo(*part)
            last = args[-1]
        out.closePath()
    return pen.glyph()


def file_of(family):
    return f'{family.replace(" ", "")}-Regular.ttf'


def build(kind):
    old, family = FONTS[kind]
    font = TTFont(HERE.parent / 'kana' / 'fonts' / file_of(old), recalcTimestamp=False)
    order, glyf, hmtx = font.getGlyphOrder()[:], font['glyf'], font['hmtx']
    cmaps = [t.cmap for t in font['cmap'].tables]
    kana.HERE = HERE
    for code, (advance, path) in sorted(kana.read_kana(kind).items()):
        name = f'uni{code:04X}'
        glyph = outline(path)
        if name not in order:
            order.append(name)
        glyf[name] = glyph
        glyph.recalcBounds(glyf)
        hmtx[name] = (advance, glyph.xMin)
        for cmap in cmaps:
            cmap[code] = name
    font.setGlyphOrder(order)
    glyf.glyphOrder = order
    for record in font['name'].names:
        value = record.toUnicode()
        record.string = {5: f'Version {VERSION}; prototype', 3: f'{VERSION};{family} Regular', 6: family.replace(' ', '') + '-Regular',
                         10: f'Unofficial experimental display face: A-Z, 0-9, {kind} and 12 kana of the other script.'}.get(record.nameID, value.replace(old, family))
    font['OS/2'].usLastCharIndex = max(font.getBestCmap())
    font['OS/2'].recalcAvgCharWidth(font)
    font['head'].fontRevision = float(VERSION)
    target = HERE / 'fonts' / file_of(family)
    font.save(target)
    return target


def check(kind, target):
    font, base = TTFont(target), TTFont(HERE.parent / 'kana' / 'fonts' / file_of(FONTS[kind][0]))
    chars, cmap, old = text(kind), font.getBestCmap(), base.getBestCmap()
    problems, redrawn = [], []
    for code, name in [(None, '.notdef'), *old.items()]:
        same = font['glyf'][name].compile(font['glyf']) == base['glyf'][name].compile(base['glyf']) and font['hmtx'][name] == base['hmtx'][name]
        if not same and code and chr(code) in chars:
            redrawn.append(chr(code))
        elif not same or (code and cmap.get(code) != name):
            problems.append(f'前回の字 {name} が変わっている')
    if ('GPOS' in base) != ('GPOS' in font) or ('GPOS' in base and base['GPOS'].compile(base) != font['GPOS'].compile(font)):
        problems.append('字詰めが変わっている')
    if set(cmap) != set(old) | set(map(ord, chars)) or len(chars) != 82:
        problems.append('収録範囲')
    gs = font.getGlyphSet()
    for char in chars:
        name, path = cmap[ord(char)], Path()
        gs[name].draw(path.getPen())
        clean = simplify(path, fix_winding=True)
        signed, total = kana.latin.area(path), kana.latin.area(clean)
        if signed <= 0 or len(list(path.contours)) != len(list(clean.contours)) or abs(signed - abs(total)) > 60:
            problems.append(f'{char}: 向き・重なり・自己交差（{signed:.0f} / {total:.0f}、{len(list(path.contours))} / {len(list(clean.contours))}）')
        for c in path.contours:
            if c.area < 1500:
                problems.append(f'{char}: 小さなかけら {c.area:.0f} {tuple(round(v) for v in c.bounds)}')
        g = font['glyf'][name]
        if font['hmtx'][name] != (1000, g.xMin) or g.xMin < 30 or g.xMax > 970 or g.yMin < -135 or g.yMax > 858:
            problems.append(f'{char}: 字面 {g.xMin},{g.yMin},{g.xMax},{g.yMax}')
    return problems, redrawn


if __name__ == '__main__':
    failed = False
    for kind in FONTS:
        target = build(kind)
        problems, redrawn = check(kind, target)
        failed |= bool(problems)
        print(target.name, f'{target.stat().st_size:,}バイト', f'前回から形を変えた字：{"".join(redrawn) or "なし"}', '' if problems else '問題なし')
        for p in problems:
            print('  ', p)
    sys.exit(failed)
