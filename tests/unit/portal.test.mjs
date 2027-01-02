import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { DESIGNS } from '../../site/assets/js/designs/index.js';
import { SCREENS } from '../../site/assets/js/state.js';
import { designs, screens } from '../../site/utilities/model.js';

const site = new URL('../../site/', import.meta.url);
const read = (path) => readFileSync(new URL(path, site), 'utf8');
const portal = read('index.html');

test('旧共有URLを見分けるパラメータが、状態の解析で読む名前と一致する', () => {
  const source = read('assets/js/state.js') + read('assets/js/comparison.js');
  const reads = [...source.matchAll(/p\.get\((.*?)\)/g)].flatMap((m) => [...m[1].matchAll(/'([a-z]+)'/g)].map((k) => k[1]));
  const names = new Set(reads.filter((name) => name !== 'compare')); // mode === 'compare' の比較に使う値
  const listed = portal.match(/const keys = \[(.*?)\]/)[1].match(/[a-z]+/g);
  assert.deepEqual([...listed].sort(), [...names].sort());
});

test('トップの件数が、登録されているデザイン・画面・題材・案の数と一致する', () => {
  const decks = read('slides/index.html').match(/<option value="[a-z]+">/g).length;
  const scenes = read('slides/index.html').match(/<option value="\d"/g).length;
  for (const text of [`${DESIGNS.length}デザイン・${SCREENS.length}画面`, `${designs.length}デザイン・${screens.length}題材`, `${decks}案・${scenes}場面`]) {
    assert.ok(portal.includes(text), text);
  }
});

test('トップと主要ページの相対リンク・読み込み先がそろっている', () => {
  const published = ['LICENSE', 'THIRD_PARTY_NOTICES.md']; // 公開の手順で site/ に足すファイル
  for (const page of ['', 'compare/', 'utilities/', 'slides/', 'experiments/type-playground/', 'experiments/design-preference/', 'experiments/chart-hatching/', 'experiments/block-shadow/']) {
    const markup = read(`${page}index.html`).replace(/<script>[\s\S]*?<\/script>/g, '');
    for (const [, target] of markup.matchAll(/(?:href|src)="([^"#]+)"/g)) {
      if (/^(https?:|data:)/.test(target) || published.includes(target)) continue;
      const url = new URL(target, new URL(page, site));
      assert.ok(existsSync(target.endsWith('/') ? new URL('index.html', url) : url), `${page}index.html: ${target}`);
    }
  }
});
