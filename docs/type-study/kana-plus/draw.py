# SPDX-License-Identifier: MIT
# Copyright 2026 YanTKYS
"""足した字と描き直した字のSVG原稿を書く。g の id は u と文字コード。描き直していない字の原稿は ../kana82/sources/ にある。"""
import importlib.util
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location('draw_82', HERE.parent / 'kana82' / 'draw.py')
first = importlib.util.module_from_spec(spec)
spec.loader.exec_module(first)  # 部品の場所を登録する
sys.path.insert(0, str(HERE))
for name in ('katakana', 'hiragana'):
    first.load(f'{name}_82', first.HERE / f'{name}.py')

from fontTools.pens.svgPathPen import SVGPathPen  # noqa: E402

CELL, ROW, COLS = 1120, 1160, 14


def main(names):
    for name in names:
        table = first.load(name, HERE / f'{name}.py').glyphs()
        out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {CELL * COLS} {ROW * -(-len(table) // COLS)}">', f'  <title>{name}</title>',
               '  <!-- SPDX-License-Identifier: OFL-1.1 / Copyright 2026 YanTKYS。g の id が文字コード、data-advance が字幅。',
               '       ベースラインは各 g の y=0。赤い枠は全角の枠（上860・下140）と、欧文のキャップハイト（700）。 -->',
               '  <style>.guide{stroke:#d33;stroke-width:2;fill:none;opacity:.5}</style>']
        for i, (char, path) in enumerate(table.items()):
            x, y = i % COLS * CELL + 60, i // COLS * ROW + 920
            pen = SVGPathPen(None, ntos=lambda v: f'{v:.1f}'.rstrip('0').rstrip('.'))
            first.moved(first.tidy(path), d=-1).draw(pen)
            out += [f'  <path class="guide" d="M{x} {y - 860}h1000v1000h-1000zM{x} {y}h1000M{x} {y - 700}h1000"/>',
                    f'  <g id="u{ord(char):04x}" data-advance="1000" transform="translate({x} {y})"><path d="{pen.getCommands()}"/></g>']
        (HERE / 'sources' / f'{name}.svg').write_text('\n'.join([*out, '</svg>', '']), encoding='utf-8')


if __name__ == '__main__':
    main(sys.argv[1:] or ['hana', 'sten'])
