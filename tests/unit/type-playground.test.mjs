import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { BACKGROUNDS, FONTS, ICONS, LAYOUTS, SAMPLES, THEMES, clean, fit, missing, readCmap, recolor, split, wrap } from '../../site/experiments/type-playground/model.js';

const ROOT = new URL('../../site/experiments/type-playground/', import.meta.url);
const bytes = (path) => readFileSync(new URL(path, ROOT));
const cmapOf = (id) => {
  const { buffer, byteOffset, byteLength } = bytes(FONTS[id].file);
  return readCmap(buffer.slice(byteOffset, byteOffset + byteLength));
};
const range = (from, to) => Array.from({ length: to.charCodeAt(0) - from.charCodeAt(0) + 1 }, (_, i) => String.fromCharCode(from.charCodeAt(0) + i)).join('');

test('書体の収録範囲を TTF の cmap から読む', () => {
  const alnum = range('A', 'Z') + range('0', '9');
  // 現代のかな81字。ゐ・ゑ・ゎ と ヰ・ヱ・ヮ は含まない
  const hira = range('ぁ', 'ゔ').replace(/[ゎゐゑ]/g, '');
  const kata = range('ァ', 'ヴ').replace(/[ヮヰヱ]/g, '');
  const symbols = '、。・！？「」『』（）〜＆';
  const aliases = '～!?()&';
  assert.equal(hira.length, 81);
  assert.equal(kata.length, 81);
  const sten = cmapOf('sten');
  for (const codes of [cmapOf('hana'), sten]) {
    assert.deepEqual(missing(`${alnum}${hira}${kata}ー${symbols}${aliases}`, codes), []);
    assert.deepEqual([...' \u00a0\u3000'].filter((c) => !codes.has(c.codePointAt(0))), []);
    assert.equal(codes.size, 36 + 162 + 1 + 13 + 6 + 3, 'ほかの字を含むなら、収録範囲の案内も直す');
    for (const title of ['ちゅらうみフェスティバル！', 'しまのカフェ・おみやげ', 'シーサーとハナブロック', 'ぱいなっぷるジュース', '『おきなわ』2027']) assert.deepEqual(missing(title, codes), [], title);
    assert.deepEqual(missing('沖縄のうみ、ビーチ　2027', codes), ['沖', '縄']);
    assert.deepEqual(missing('Okinawa ゐ ｱ 海 海', codes), ['k', 'i', 'n', 'a', 'w', 'ゐ', 'ｱ', '海']);
  }
  // 濁点が別の文字になった入力は、合成済みの字にそろえてから調べる
  assert.deepEqual(missing('か\u3099', sten), []);
  assert.equal(clean('か\u3099\r\nな'), 'が\nな');
});

test('見本は、収録外を試すもの以外は書体にある字だけで組む', () => {
  for (const s of SAMPLES) {
    const lacks = missing(s.title, cmapOf(s.font));
    if (s.id === 'mixed') assert.ok(lacks.length > 0);
    else assert.deepEqual(lacks, [], s.label);
    for (const [group, key] of [[FONTS, s.font], [BACKGROUNDS, s.background], [ICONS, s.icon], [THEMES, s.theme], [LAYOUTS, s.layout]]) assert.ok(group[key], `${s.label}: ${key}`);
  }
  assert.deepEqual([...new Set(SAMPLES.map((s) => s.layout))].sort(), Object.keys(LAYOUTS).sort());
});

const luminance = (hex) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16) / 255)
  .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a, b) => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

test('どの配色でも、文字は 4.5:1 以上、アイコンは 3:1 以上の明暗差がある', () => {
  for (const t of Object.values(THEMES)) {
    assert.ok(contrast(t.ink, t.ground) >= 4.5, `${t.label} タイトル`);
    assert.ok(contrast(t.sub, t.ground) >= 4.5, `${t.label} サブタイトル`);
    assert.ok(contrast(t.accent, t.ground) >= 3, `${t.label} アイコン`);
  }
});

const count = (text) => [...text].length;

test('行は幅に合わせて分け、入らないときは残りの行数を返す', () => {
  assert.deepEqual(wrap(split('あいう\nえ', 'grapheme'), 3, count), ['あいう', 'え']);
  assert.deepEqual(wrap(split('アイスー', 'grapheme'), 3, count), ['アイ', 'スー'], '長音符を行の先頭に置かない');
  assert.equal(wrap(split('あ', 'grapheme'), 0.5, count), null);
  assert.deepEqual(fit('', [100, 100], [20, 10], count), { size: 0, lines: [], hidden: 0 });
  const long = fit('あ'.repeat(100), [100, 50], [20, 10], count);
  assert.equal(long.size, 10);
  assert.equal(long.lines.length, 4);
  assert.equal(long.hidden, 6);
});

test('色だけを置き換え、図形は変えない', () => {
  const shape = (svg) => svg.replace(/#[0-9a-f]{6}/gi, '');
  for (const [id, b] of Object.entries(BACKGROUNDS).filter(([, v]) => v.file)) {
    const svg = bytes(b.file).toString('utf8');
    for (const [name, theme] of Object.entries(THEMES)) {
      const out = recolor(svg, id, theme);
      assert.equal(shape(out), shape(svg), `${id} ${name}`);
      if (theme.gray) for (const [, r, g, c] of out.matchAll(/#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})\b/gi)) assert.ok(r === g && g === c, `${id}: #${r}${g}${c}`);
      if (b.kind === 'scene') assert.match(out, new RegExp(`<g id="ground">\\s*<rect[^>]*fill="${theme.ground}"`));
    }
  }
});

test('同梱する素材は、書体の原本・利用条件・出典の記録と一致する', () => {
  const record = readFileSync(new URL('../../docs/type-study/playground/README.md', import.meta.url), 'utf8');
  const page = bytes('index.html').toString('utf8');
  for (const name of readdirSync(new URL('assets/fonts/', ROOT))) {
    const source = name === 'OFL.txt' ? 'docs/type-study/OFL.txt' : `docs/type-study/kana-plus/fonts/${name}`;
    assert.ok(bytes(`assets/fonts/${name}`).equals(readFileSync(new URL(`../../${source}`, import.meta.url))), name);
  }
  for (const dir of ['patterns', 'backgrounds', 'icons']) {
    for (const name of readdirSync(new URL(`assets/${dir}/`, ROOT))) {
      const hash = createHash('sha256').update(bytes(`assets/${dir}/${name}`)).digest('hex');
      assert.ok(record.includes(hash.slice(0, 16)), `${dir}/${name} の記録 ${hash.slice(0, 16)}`);
    }
  }
  for (const item of [...Object.values(FONTS), ...Object.values(BACKGROUNDS), ...Object.values(ICONS)]) if (item.file) assert.ok(existsSync(new URL(item.file, ROOT)), item.file);
  for (const file of ['assets/fonts/OFL.txt', 'assets/backgrounds/LICENSE.txt']) assert.ok(page.includes(file) && existsSync(new URL(file, ROOT)));
  assert.match(bytes('assets/backgrounds/LICENSE.txt').toString('utf8'), /Copyright \(c\) 2026 YanTKYS[\s\S]*THE SOFTWARE IS PROVIDED "AS IS"/);
});
