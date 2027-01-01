# SPDX-License-Identifier: MIT
# Copyright 2026 YanTKYS
"""共通規則と文字ごとの指定から、編集できるSVG原稿（36字を1枚に並べる）を書く。"""
import importlib
import pathlib
import sys
from fontTools.pens.svgPathPen import SVGPathPen
from geom import moved, tidy

HERE = pathlib.Path(__file__).parent
ORDER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
CELL, ROW, COLS = 1200, 1100, 9  # いちばん広い字（1010）でも隣にかからない枠


def main(names):
    for name in names:
        module = importlib.import_module(name)
        out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {CELL * COLS} {ROW * 4}">',
               f'  <title>{name}</title>',
               '  <!-- SPDX-License-Identifier: OFL-1.1 / Copyright 2026 YanTKYS。g の id が文字、data-advance が字幅。',
               '       ベースラインは各 g の y=0、キャップハイトは y=-700、左端の余白は x=0 から。 -->',
               '  <style>.guide{stroke:#d33;stroke-width:2;fill:none;opacity:.5}</style>']
        for i, char in enumerate(ORDER):
            w, path, left, right = module.glyphs()[char] if i == 0 else table[char]
            if i == 0:
                table = module.glyphs()
            x, y = i % COLS * CELL + 100, i // COLS * ROW + 850
            pen = SVGPathPen(None, ntos=lambda v: f'{v:.1f}'.rstrip('0').rstrip('.'))
            moved(tidy(path), d=-1, dx=left).draw(pen)
            adv = w + left + right
            out += [f'  <path class="guide" d="M{x} {y}h{adv}M{x} {y - 700}h{adv}M{x} {y + 30}v-760M{x + adv} {y + 30}v-760"/>',
                    f'  <g id="{char if char.isalpha() else "n" + char}" data-advance="{adv}" transform="translate({x} {y})"><path d="{pen.getCommands()}"/></g>']
        (HERE / 'sources' / f'{name}.svg').write_text('\n'.join([*out, '</svg>', '']), encoding='utf-8')


if __name__ == '__main__':
    main(sys.argv[1:] or ['hanablock', 'stencil', 'ishizumi'])
