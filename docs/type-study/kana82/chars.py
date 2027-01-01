# SPDX-License-Identifier: MIT
# Copyright 2026 YanTKYS
"""収録する字の並びと、濁点・半濁点・小書きの元の字。"""
import unicodedata

BASE = {
    'hiragana': 'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん',
    'katakana': 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン',
}
VOICED = {
    'hiragana': 'がぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽゔ',
    'katakana': 'ガギグゲゴザジズゼゾダヂヅデドバビブベボパピプペポヴ',
}
SMALL = {'hiragana': 'ぁぃぅぇぉっゃゅょ', 'katakana': 'ァィゥェォッャュョ'}


def text(kind):
    return BASE[kind] + VOICED[kind] + SMALL[kind] + 'ー'


def parts_of(char):
    """濁音・半濁音を、元の字と、点の種類（1 濁点、2 半濁点）に分ける。"""
    base, mark = unicodedata.normalize('NFD', char)
    return base, {'\u3099': 1, '\u309a': 2}[mark]


def large(char):
    """小書きの元の字。文字コードは、小書きの次に大きい字が来る。"""
    return chr(ord(char) + 1)
