# SPDX-License-Identifier: MIT
# Copyright 2026 YanTKYS
"""SVG原稿（sources/*.svg）を読み、TTFを作って検査する。 python3 build.py"""
import pathlib
import re
import sys
import xml.etree.ElementTree as ET

from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.fontBuilder import FontBuilder
from fontTools.misc.bezierTools import calcCubicParameters, solveQuadratic, splitCubicAtT
from fontTools.misc.transform import Transform
from fontTools.pens.areaPen import AreaPen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.filterPen import FilterPen
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.svgLib.path import parse_path
from fontTools.ttLib import TTFont, newTable
from fontTools.ttLib.tables.ttProgram import Program
from pathops import Path, simplify

HERE = pathlib.Path(__file__).parent
COPYRIGHT = 'Copyright 2026 YanTKYS (https://github.com/YanTKYS/design-lab)'
LICENSE = 'This Font Software is licensed under the SIL Open Font License, Version 1.1. ' \
          'This license is available with a FAQ at: https://openfontlicense.org'
# 詰めないと間があいて見える組だけ。花ブロックは目地をそろえるため詰めない。
KERN = {
    'hanablock': {},
    'stencil': {'A V': -90, 'V A': -90, 'A W': -80, 'W A': -80, 'A T': -60, 'T A': -70, 'A Y': -80, 'Y A': -80, 'L T': -50,
                'L V': -60, 'L Y': -60, 'F A': -60, 'P A': -60, 'K A': -20, 'seven four': -40, 'V O': -20, 'Y O': -20},
    'ishizumi': {'A V': -40, 'V A': -60, 'A W': -30, 'W A': -40, 'A T': -40, 'T A': -50, 'A Y': -40, 'Y A': -60, 'L T': -90,
                 'L V': -70, 'L Y': -80, 'F A': -60, 'P A': -60, 'T O': -10, 'seven four': -50},
}
FAMILY = {'hanablock': 'DL Hanablock', 'stencil': 'DL Ryukyu Stencil', 'ishizumi': 'DL Ryukyu Ishizumi'}
DIGITS = 'zero one two three four five six seven eight nine'.split()
SVG = '{http://www.w3.org/2000/svg}'


def matrix(text):
    t = Transform()
    for kind, args in re.findall(r'(\w+)\(([^)]*)\)', text or ''):
        v = [float(x) for x in re.split(r'[\s,]+', args.strip())]
        t = {'translate': lambda: t.translate(*v), 'scale': lambda: t.scale(*v), 'matrix': lambda: t.transform(v)}[kind]()
    return t


def read_source(name):
    """g の id が文字の要素を読む。セルの置き場所（g の移動）は使わず、中の図形の変形だけを反映する。"""
    out = {}
    for g in ET.parse(HERE / 'sources' / f'{name}.svg').getroot().iter(f'{SVG}g'):
        if not re.fullmatch(r'[A-Z]|n\d', g.get('id', '')):
            continue
        path = Path()

        def walk(node, t):
            t = t.transform(matrix(node.get('transform')))
            if node.tag == f'{SVG}path':
                parse_path(node.get('d'), TransformPen(path.getPen(), t))
            for child in node:
                walk(child, t)

        for child in g:
            walk(child, Transform(1, 0, 0, -1, 0, 0))
        char = g.get('id')[-1]
        out[char] = (int(float(g.get('data-advance'))), simplify(path, fix_winding=True))
    return out


class ExtremaPen(FilterPen):
    """曲線の上下左右の端に点を置く。"""

    def __init__(self, out):
        super().__init__(out)
        self.last = None

    def moveTo(self, pt):
        self.last = pt
        super().moveTo(pt)

    def lineTo(self, pt):
        self.last = pt
        super().lineTo(pt)

    def curveTo(self, *points):
        a, b, c, _ = calcCubicParameters(self.last, *points)
        ts = sorted(t for i in (0, 1) for t in solveQuadratic(3 * a[i], 2 * b[i], c[i]) if .02 < t < .98)
        for _, *part in splitCubicAtT(self.last, *points, *ts):
            super().curveTo(*part)
        self.last = points[-1]


def outline(path):
    """整数座標の2次曲線にする。外側の輪郭は時計回り。"""
    pen = TTGlyphPen(None)
    path.draw(ExtremaPen(Cu2QuPen(pen, 1.0, reverse_direction=True)))
    return pen.glyph()


def notdef():
    pen = TTGlyphPen(None)
    for box in ([(60, 0), (60, 700), (440, 700), (440, 0)], [(110, 50), (390, 50), (390, 650), (110, 650)]):
        pen.moveTo(box[0])
        for p in box[1:]:
            pen.lineTo(p)
        pen.closePath()
    return pen.glyph()


def build(name):
    source = read_source(name)
    assert len(source) == 36, f'{name}: {len(source)}字'
    names = {c: c if c.isalpha() else DIGITS[int(c)] for c in source}
    glyphs = {'.notdef': notdef(), 'space': TTGlyphPen(None).glyph(), **{names[c]: outline(p) for c, (_, p) in source.items()}}
    advance = {'.notdef': 500, 'space': 260, **{names[c]: w for c, (w, _) in source.items()}}
    fb = FontBuilder(1000, isTTF=True)
    fb.setupGlyphOrder(list(glyphs))
    fb.setupCharacterMap({0x20: 'space', 0xA0: 'space', **{ord(c): n for c, n in names.items()}})
    fb.setupGlyf(glyphs)
    glyf = fb.font['glyf']
    fb.setupHorizontalMetrics({n: (advance[n], getattr(glyf[n], 'xMin', 0)) for n in glyphs})
    fb.setupHorizontalHeader(ascent=860, descent=-140, lineGap=0)
    family, version = FAMILY[name], '0.001'
    fb.setupNameTable({
        'copyright': COPYRIGHT, 'familyName': family, 'styleName': 'Regular', 'uniqueFontIdentifier': f'{version};{family} Regular',
        'fullName': f'{family} Regular', 'version': f'Version {version}; prototype', 'psName': family.replace(' ', '') + '-Regular',
        'designer': 'design-lab type study (drawn by code with an AI agent)',
        'description': 'Unofficial experimental display face: A-Z and 0-9 only.', 'vendorURL': 'https://github.com/YanTKYS/design-lab',
        'licenseDescription': LICENSE, 'licenseInfoURL': 'https://openfontlicense.org',
    }, mac=False)
    fb.setupOS2(version=4, sTypoAscender=860, sTypoDescender=-140, sTypoLineGap=0, usWinAscent=860, usWinDescent=140,
                sxHeight=0, sCapHeight=700, usWeightClass=400, usWidthClass=5, fsType=0, fsSelection=0x40 | 0x80,
                achVendID='NONE', ulCodePageRange1=1, ulUnicodeRange1=3, usFirstCharIndex=0x20, usLastCharIndex=0xA0)
    fb.setupPost(isFixedPitch=0, underlinePosition=-120, underlineThickness=60)
    # ヒントを入れない書体で勧められる、線の欠けを防ぐ設定と、なめらかな表示の指定。
    prep, gasp = newTable('prep'), newTable('gasp')
    prep.program = Program()
    prep.program.fromBytecode(b'\xb8\x01\xff\x85\xb0\x04\x8d')
    gasp.version, gasp.gaspRange = 1, {0xFFFF: 0x0F}
    fb.font['prep'], fb.font['gasp'] = prep, gasp
    if KERN[name]:
        rules = '\n'.join(f'pos {pair} {value};' for pair, value in KERN[name].items())
        addOpenTypeFeaturesFromString(fb.font, f'languagesystem DFLT dflt;\nlanguagesystem latn dflt;\nfeature kern {{\n{rules}\n}} kern;')
    # 同じ原稿から同じファイルを作るため、日時を固定する。
    fb.font['head'].created = fb.font['head'].modified = 3881433600
    fb.font['head'].fontRevision = 0.001
    fb.font.recalcTimestamp = False
    target = HERE / 'fonts' / f'{family.replace(" ", "")}-Regular.ttf'
    fb.save(target)
    return target


def area(path):
    """上向きの座標で、時計回りを正とした面積。"""
    pen = AreaPen()
    path.draw(pen)
    return -pen.value


def check(target):
    """輪郭の閉鎖・向き・重なり・自己交差・破片と、表の値を調べる。"""
    font = TTFont(target, lazy=False)
    gs, cmap, problems, pieces = font.getGlyphSet(), font.getBestCmap(), [], 0
    for code, n in cmap.items():
        if code in (0x20, 0xA0):
            continue
        rec = RecordingPen()
        gs[n].draw(rec)
        opens = sum(k == 'moveTo' for k, _ in rec.value)
        if opens != sum(k == 'closePath' for k, _ in rec.value) or not opens:
            problems.append(f'{n}: 閉じていない輪郭')
        path = Path()
        gs[n].draw(path.getPen())
        clean = simplify(path, fix_winding=True)
        signed, total = area(path), area(clean)
        if len(list(path.contours)) != len(list(clean.contours)) or abs(abs(signed) - abs(total)) > 60:
            problems.append(f'{n}: 重なり・自己交差・向き（面積 {signed:.0f} / {total:.0f}）')
        if signed <= 0:
            problems.append(f'{n}: 外側が時計回りでない')
        for c in path.contours:
            single = Path()
            c.draw(single.getPen())
            pieces += area(single) > 0
            if c.area < 1500:
                problems.append(f'{n}: 小さなかけら（{c.area:.0f}）')
        w, lsb = font['hmtx'][n]
        g = font['glyf'][n]
        if lsb != g.xMin or g.xMin < 0 and abs(g.xMin) > 40 or g.yMax > 860 or g.yMin < -140:
            problems.append(f'{n}: 字面 {g.xMin},{g.yMin},{g.xMax},{g.yMax} 字幅 {w}')
    if sorted(map(chr, cmap)) != sorted(' \u00a0ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'):
        problems.append('cmap の文字')
    return problems, pieces


if __name__ == '__main__':
    failed = False
    for name in FAMILY:
        target = build(name)
        problems, pieces = check(target)
        failed |= bool(problems)
        print(target.name, f'{target.stat().st_size:,}バイト', f'離れた形 {pieces}', '問題なし' if not problems else '')
        for p in problems:
            print('  ', p)
    sys.exit(failed)
