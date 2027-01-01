# SPDX-License-Identifier: MIT
# Copyright 2026 YanTKYS
"""82字の試作のTTFに、足した字と描き直した字を入れた書体を作り、検査する。 python3 build.py"""
import importlib.util
import pathlib
import sys

from fontTools.ttLib import TTFont
from pathops import Path, simplify

HERE = pathlib.Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location('build_82', HERE.parent / 'kana82' / 'build.py')
first = importlib.util.module_from_spec(spec)
spec.loader.exec_module(first)  # SVGの読み取りと輪郭の変換を使う
kana, file_of = first.kana, first.file_of
from chars import text  # noqa: E402

VERSION = '0.004'
FONTS = {'hana': ('DL Hanablock Katakana', 'DL Hanablock Kana Plus'), 'sten': ('DL Ryukyu Stencil Hiragana', 'DL Ryukyu Stencil Kana Plus')}
KANA = text('hiragana') + text('katakana')[:-1]  # 長音符は1字を共用する
SYMBOLS = '、。・！？「」『』（）〜＆'
# 同じ字形を割り当てる別の文字コード。全角チルダは波ダッシュと同じ、半角の記号は全角と同じ形（字幅も全角）にする
ALIASES = {'～': '〜', '!': '！', '?': '？', '(': '（', ')': '）', '&': '＆'}


def build(name):
    old, family = FONTS[name]
    font = TTFont(HERE.parent / 'kana82' / 'fonts' / file_of(old), recalcTimestamp=False)
    order, glyf, hmtx = font.getGlyphOrder()[:], font['glyf'], font['hmtx']
    cmaps = [t.cmap for t in font['cmap'].tables]
    kana.HERE = HERE
    for code, (advance, path) in sorted(kana.read_kana(name).items()):
        glyph_name = f'uni{code:04X}'
        glyph = first.outline(path)
        if glyph_name not in order:
            order.append(glyph_name)
        glyf[glyph_name] = glyph
        glyph.recalcBounds(glyf)
        hmtx[glyph_name] = (advance, glyph.xMin)
        for cmap in cmaps:
            cmap[code] = glyph_name
    for alias, char in ALIASES.items():
        for cmap in cmaps:
            cmap[ord(alias)] = f'uni{ord(char):04X}'
    font.setGlyphOrder(order)
    glyf.glyphOrder = order
    for record in font['name'].names:
        value = record.toUnicode()
        record.string = {5: f'Version {VERSION}; prototype', 3: f'{VERSION};{family} Regular', 6: family.replace(' ', '') + '-Regular',
                         10: 'Unofficial experimental display face: A-Z, 0-9, hiragana, katakana and 13 punctuation marks.'}.get(record.nameID, value.replace(old, family))
    font['OS/2'].usFirstCharIndex, font['OS/2'].usLastCharIndex = min(font.getBestCmap()), max(font.getBestCmap())
    font['OS/2'].recalcAvgCharWidth(font)
    font['head'].fontRevision = float(VERSION)
    target = HERE / 'fonts' / file_of(family)
    font.save(target)
    return target


def check(name, target):
    font, base = TTFont(target), TTFont(HERE.parent / 'kana82' / 'fonts' / file_of(FONTS[name][0]))
    cmap, old = font.getBestCmap(), base.getBestCmap()
    problems, redrawn = [], []
    for code, glyph in [(None, '.notdef'), *old.items()]:
        same = font['glyf'][glyph].compile(font['glyf']) == base['glyf'][glyph].compile(base['glyf']) and font['hmtx'][glyph] == base['hmtx'][glyph]
        if not same and code and chr(code) in KANA:
            redrawn.append(chr(code))
        elif not same or (code and cmap.get(code) != glyph):
            problems.append(f'前回の字 {glyph} が変わっている')
    if ('GPOS' in base) != ('GPOS' in font) or ('GPOS' in base and base['GPOS'].compile(base) != font['GPOS'].compile(font)):
        problems.append('字詰めが変わっている')
    chars = KANA + SYMBOLS
    if len(set(chars)) != 176 or set(cmap) != set(old) | set(map(ord, chars)) | set(map(ord, ALIASES)):
        problems.append('収録範囲')
    if any(t.cmap != cmap for t in font['cmap'].tables):
        problems.append('文字コードの表が一致しない')
    gs = font.getGlyphSet()
    for char in chars:
        glyph, path = cmap[ord(char)], Path()
        gs[glyph].draw(path.getPen())
        clean = simplify(path, fix_winding=True)
        signed, total = kana.latin.area(path), kana.latin.area(clean)
        if signed <= 0 or len(list(path.contours)) != len(list(clean.contours)) or abs(signed - abs(total)) > 60:
            problems.append(f'{char}: 向き・重なり・自己交差（{signed:.0f} / {total:.0f}、{len(list(path.contours))} / {len(list(clean.contours))}）')
        for c in path.contours:
            if c.area < 1500:
                problems.append(f'{char}: 小さなかけら {c.area:.0f} {tuple(round(v) for v in c.bounds)}')
        g = font['glyf'][glyph]
        if font['hmtx'][glyph] != (1000, g.xMin) or g.xMin < 28 or g.xMax > 972 or g.yMin < -140 or g.yMax > 860:
            problems.append(f'{char}: 字面 {g.xMin},{g.yMin},{g.xMax},{g.yMax}')
    return problems, redrawn


if __name__ == '__main__':
    failed = False
    for name in FONTS:
        target = build(name)
        problems, redrawn = check(name, target)
        failed |= bool(problems)
        print(target.name, f'{target.stat().st_size:,}バイト', f'輪郭が変わった字：{"".join(redrawn) or "なし"}', '' if problems else '問題なし')
        for p in problems:
            print('  ', p)
    sys.exit(failed)
