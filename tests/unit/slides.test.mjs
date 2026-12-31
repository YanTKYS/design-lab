import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const IDS = ['gian', 'yohaku', 'hyoji', 'nishoku', 'hanablock', 'orihon', 'yamanami'];
const read = (path) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');
const decks = IDS.map((id) => {
  const md = read(`site/slides/decks/${id}.md`);
  const [, front, css, body] = md.match(/^---\n([\s\S]*?)\n---\n\n<style>\n([\s\S]*?)<\/style>\n\n([\s\S]*)$/);
  return { id, md, front, css, body, html: read(`site/slides/decks/${id}.html`) };
});
const { body } = decks[0];
const number = (text) => Number(text.replace(/[^\d.]/g, ''));

test('全案の原稿と土台のCSSが同じで、案ごとに変わるのは意匠と背景画像だけ', () => {
  const base = (d) => d.css.slice(0, d.css.indexOf('/* 意匠「'));
  const settings = (d) => d.front.split('\n').filter((line) => !line.startsWith('background')).join('\n');
  for (const d of decks) {
    assert.equal(d.body, body, `${d.id} の原稿`);
    assert.equal(base(d), base(decks[0]), `${d.id} の土台`);
    assert.equal(settings(d), settings(decks[0]), `${d.id} の設定`);
  }
});

test('表の計算と、グラフ・まとめで使う数値が一致する', () => {
  const rows = [...body.matchAll(/^\| (.+) \|$/gm)].map((m) => m[1].replaceAll('*', '').split(' | ')).slice(2);
  const values = rows.map((row) => row.slice(1).map(number));
  const total = values.pop();
  const sum = (f) => values.reduce((acc, row) => acc + f(row), 0);
  const count = sum((r) => r[0]);
  const mean = (i) => Number((sum((r) => r[0] * r[i]) / count).toFixed(1));
  assert.deepEqual(total, [count, mean(1), mean(2), mean(3)]);
  for (const [, before, after, diff] of values) assert.equal(before - after, diff);

  const bars = [...body.matchAll(/<b>(\d+)分<\/b>/g)].map((m) => Number(m[1]));
  const lengths = [...body.matchAll(/--v: (\d+);/g)].map((m) => Number(m[1]));
  assert.deepEqual(lengths, bars, '棒の長さと表示する数値');
  assert.ok(body.includes(`目標 ${body.match(/--goal: (\d+)/)[1]}分`));
  assert.ok(body.includes(`待ち時間は${bars[0]}分から${bars.at(-1)}分へ`));
  assert.ok(body.includes(`**${total[2]}分**<br>1件当たりの処理時間<br>見直し前は${total[1]}分`));
  assert.ok(body.includes(`**${bars.at(-1)}分**<br>9月の平均の待ち時間<br>4月は${bars[0]}分`));
});

for (const d of decks) {
  test(`${d.id}：書き出したHTMLが編集元と対応し、外部を読み込まない`, () => {
    const text = (s) => s.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>|<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, '');
    const plain = (s) => text(s).replace(/[\s|*#-]|\d\. /g, '');
    const shown = plain(d.html);
    for (const line of text(d.body).split('\n').map(plain).filter((s) => /[^:]/.test(s))) assert.ok(shown.includes(line), line);
    assert.equal(d.html.match(/<svg data-marpit-svg/g).length, 6);

    // 意匠の宣言が書き出し側にもあること（CSSだけ直して書き出し忘れた場合に気づく）
    const compact = (s) => s.replace(/\s+/g, '').replace(/;}/g, '}');
    const exported = compact(d.html);
    const css = d.css.replace(/\/\*[\s\S]*?\*\//g, '');
    for (const [, declarations] of css.matchAll(/\{([^{}]*)\}/g)) assert.ok(exported.includes(compact(`${declarations}}`)), declarations);

    for (const source of [d.md, d.html.replace(/\/\*[\s\S]*?\*\//g, '')]) {
      assert.doesNotMatch(source, /(?:url\(\s*["']?|src=["']|href=["']|@import\s+["']?)(?:https?:)?\/\//);
    }
  });

  test(`${d.id}：1ファイルだけで配っても必要な許諾表示が伴う`, () => {
    const terms = read('LICENSE').trim().slice(read('LICENSE').indexOf('Permission is hereby'));
    const notices = (s) => [...s.matchAll(/\/\*![\s\S]*?\*\//g)].map((m) => m[0]);
    const own = notices(d.css);
    assert.ok(own[0].includes(terms), 'MITの許諾文');
    assert.match(own[0], /Copyright \(c\) 2026 YanTKYS/);
    assert.match(own[0], /marpit-svg-polyfill.*Copyright \(c\) 2018 Marp team/);
    const materials = { hanablock: ['breeze', 'hana-block'], yamanami: ['ridges'] }[d.id] ?? [];
    assert.equal(own.length, materials.length ? 2 : 1);
    for (const id of materials) assert.match(own[1], new RegExp(`CC0 1\\.0[\\s\\S]*- ${id}（.*v0\\.4\\.0`));

    for (const notice of own) assert.ok(d.html.includes(notice), '書き出したHTMLにも同じ通知がある');
    for (const name of ['@marp-team/marp-core', '@marp-team/marpit', 'github-markdown-css', 'highlight.js']) {
      assert.ok(notices(d.html).some((notice) => notice.includes(`* ${name} (`)), `${name} の通知`);
    }
  });
}
