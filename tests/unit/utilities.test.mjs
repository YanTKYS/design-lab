import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DESIGN_IDS } from '../../site/assets/js/designs/index.js';
import {
  failure, finish, headingAt, isSample, lastFailure, lineAt, longText, offsetOf, outline, relaxations,
} from '../../site/utilities/deep.js';
import { deepBody } from '../../site/utilities/deep-views.js';
import {
  addShape, createDeepWork, createWork, designs, filterTools, manyTools, miniResult, moveShape, readSettings, shareUrl, tools,
} from '../../site/utilities/model.js';
import { preview } from '../../site/utilities/views.js';

test('ユーティリティの代表案は既存デザインに含まれる', () => {
  assert.equal(designs.length, 5);
  for (const [id] of designs) assert.ok(DESIGN_IDS.includes(id));
});

test('共有条件の往復と不正値の除外', () => {
  const url = '?screen=tools&tool=count&mode=compare&left=carbon&right=l-signage&width=375';
  assert.equal(shareUrl(readSettings(url + '&q=test&text=secret')), url);
  assert.deepEqual(readSettings('?screen=constructor&design=dads&tool=other&width=99'), readSettings(''));
  assert.equal(readSettings('?screen=pdf&tool=count').mini, '');
});

test('分類と全角英字・複数語の組み合わせ', () => {
  const query = 'ＭＡＲＫ 原稿';
  assert.deepEqual(filterTools({ query, category: '文章' }).map(([id]) => id), ['markdown']);
  assert.deepEqual(filterTools({ query, category: '図形' }), []);
});

test('小道具の変換は入力の順序・改行を保つ', () => {
  const text = 'a\n🌸\na';
  assert.equal(miniResult({ text, mini: 'count' }), '5 文字 / 3 行');
  assert.equal(miniResult({ text, mini: 'unique' }), 'a\n🌸');
  assert.equal(miniResult({ text, mini: 'upper' }), 'A\n🌸\nA');
});

test('Markdownの対応記法だけを展開し、HTMLを文字として表示する', () => {
  const result = preview('# 表題\n## 概要\n- **<a>**\n- 本文\n未完**').toString();
  assert.equal(result, '<h4>表題</h4><h5>概要</h5><ul><li><strong>&lt;a&gt;</strong></li><li>本文</li></ul><p>未完**</p>');
});

test('キャンバスの移動は行をまたがず、満杯になるまで重複しない', () => {
  const board = createWork().canvas;
  moveShape(board, 'left');
  assert.equal(board.shapes[0].cell, 4);
  moveShape(board, 'right');
  assert.deepEqual(board.shapes.map((s) => s.cell), [5, 4, 6]);
  for (let i = 0; i < 10; i++) addShape(board, '長方形');
  assert.equal(board.shapes.length, 12);
  assert.equal(new Set(board.shapes.map((s) => s.cell)).size, 12);
});

test('深掘り条件は共有URLに残り、架空の項目は標準条件では開けない', () => {
  const url = '?screen=tools&tool=date-era&study=deep&design=carbon';
  assert.equal(shareUrl(readSettings(url)), url);
  assert.equal(readSettings('?screen=tools&tool=date-era').mini, '');
  assert.equal(readSettings('?screen=tools&study=other').study, '');
  assert.equal(readSettings('?screen=tools&tool=pdf&study=deep').mini, '');
});

test('36件の一覧は実際の6件を含み、分類ごとに連続する', () => {
  assert.equal(new Set(manyTools.map(([id]) => id)).size, 36);
  for (const tool of tools) assert.ok(manyTools.includes(tool) && !isSample(tool[0]));
  const order = manyTools.map(([, , group]) => group);
  assert.equal(order.filter((group, i) => group !== order[i - 1]).length, new Set(order).size);
});

test('0件のとき、外すと見つかる条件だけを件数付きで示す', () => {
  const filter = (state) => filterTools(state, manyTools);
  assert.deepEqual(relaxations({ query: '結合', category: '図形' }, filter), [['category', 2], ['query', 6]]);
  assert.deepEqual(relaxations({ query: '存在しない', category: '図形' }, filter), [['query', 6]]);
  assert.deepEqual(relaxations({ query: ' ', category: 'すべて' }, filter), []);
});

test('変換の失敗・中止・成功を区別し、条件を残す', () => {
  const state = createDeepWork().pdf;
  const conditions = ({ file, format, range, quality }) => [file, format, range, quality];
  const before = conditions(state);
  assert.match(failure(state).reason, /2ページ目/);
  finish(state, 'failed');
  assert.equal(lastFailure(state).unchanged, true);
  // 原因と関係のない条件を変えても、直したとは扱わない。
  state.format = 'JPEG';
  assert.equal(lastFailure(state).unchanged, true);
  state.format = 'PNG';
  assert.deepEqual(conditions(state), before);
  for (const change of [{ quality: '標準' }, { range: '先頭のみ' }, { file: '0' }]) {
    assert.equal(failure({ ...state, ...change }), null);
    assert.equal(lastFailure({ ...state, ...change }).unchanged, false);
  }
  finish(state, 'canceled');
  assert.equal(lastFailure(state), null);
  state.quality = '標準';
  finish(state, 'done');
  assert.deepEqual(state.log.map(({ no, outcome }) => [no, outcome]), [[1, 'failed'], [2, 'canceled'], [3, 'done']]);
});

test('取得できる結果は完了のときだけ表示する', () => {
  for (const [design] of designs) {
    for (const stage of ['ready', 'busy', 'failed', 'canceled', 'done']) {
      const state = createDeepWork().pdf;
      if (['ready', 'busy'].includes(stage)) state.stage = stage;
      else finish(state, stage);
      assert.equal(deepBody(design, 'pdf', state).toString().includes('download='), stage === 'done', `${design} ${stage}`);
    }
  }
});

test('見出しと行の対応は、空行・改行の位置でもずれない', () => {
  const headings = outline(longText);
  assert.equal(headings.length, 17);
  for (const { line, level, title } of headings) {
    assert.ok(longText.slice(offsetOf(longText, line)).startsWith(`${'#'.repeat(level)} ${title}`));
    assert.equal(lineAt(longText, offsetOf(longText, line)), line);
  }
  assert.equal(headingAt(outline('本文\n# 一\n\n## 二'), 0), undefined);
  assert.equal(headingAt(outline('本文\n# 一\n\n## 二'), 2).title, '一');
});

test('行番号付きのプレビューも、編集中のブロックを示しHTMLを文字として表示する', () => {
  assert.equal(preview('# <i>\n\n- "a"', 1).toString(),
    '<h4 data-line="0" class="is-current">&lt;i&gt;</h4><ul><li data-line="2">&quot;a&quot;</li></ul>');
});
