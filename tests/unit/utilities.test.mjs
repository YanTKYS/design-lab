import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DESIGN_IDS } from '../../site/assets/js/designs/index.js';
import {
  addShape, createWork, designs, filterTools, miniResult, moveShape, readSettings, shareUrl,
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
