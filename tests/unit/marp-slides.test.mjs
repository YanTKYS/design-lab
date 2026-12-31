import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const ROOT = 'site/experiments/marp-slides';
const read = (path) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');
const split = (md) => {
  const [, front, css, body] = md.match(/^---\n([\s\S]*?)\n---\n\n<style>\n([\s\S]*?)<\/style>\n([\s\S]*)$/);
  return { front, css, body };
};
const withoutImage = (md) => md.replace(/^backgroundImage:.*\n/m, '');
const number = (text) => Number(text.replace(/[^\d.−-]/g, '').replace('−', '-'));
const DECKS = ['a-fleet-plan', 'b-library-report', 'c-bulky-waste'];

for (const design of ['gian', 'yamanami']) {
  const skill = `${ROOT}/${design}-marp`;
  const template = read(`${skill}/assets/template.md`);
  const sample = read(`${ROOT}/templates/${design}.md`);
  const html = read(`${ROOT}/templates/${design}.html`);

  test(`${design}-marp：フォルダーだけで完結し、名前を指定したときだけ使う`, () => {
    const md = read(`${skill}/SKILL.md`);
    assert.match(md, new RegExp(`^---\\nname: ${design}-marp\\n`));
    assert.match(md, /license: MIT/);
    assert.match(md, /only\s+when the user names this design/);
    assert.match(md, /or for Web UI/);
    assert.equal(read(`${skill}/LICENSE`), read('LICENSE'));
    for (const [, target] of md.matchAll(/\]\(([^)]+)\)/g)) {
      assert.ok(!/^(https?:|\.\.)/.test(target) && existsSync(new URL(`../../${skill}/${target}`, import.meta.url)), target);
    }
  });

  test(`${design}：公開用の見本はSkillの型と同じで、書き出したHTMLとも対応する`, () => {
    assert.equal(withoutImage(sample), template);
    const { css, body } = split(sample);
    const compact = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, '').replace(/;}/g, '}');
    const exported = compact(html);
    for (const [, declarations] of css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/\{([^{}]*)\}/g)) {
      assert.ok(exported.includes(compact(`${declarations}}`)), declarations);
    }
    for (const [, title] of body.matchAll(/^#{1,3} (.+)$/gm)) assert.ok(html.includes(title), title);
    assert.equal(html.match(/<svg data-marpit-svg/g).length, body.split('\n---\n').length);
  });

  test(`${design}：1ファイルで配っても許諾表示が伴い、外部を読み込まない`, () => {
    const license = read('LICENSE');
    const notices = split(template).css.match(/\/\*![\s\S]*?\*\//g);
    assert.ok(notices[0].includes(license.trim().slice(license.indexOf('Permission is hereby'))));
    assert.match(notices[0], /Copyright \(c\) 2026 YanTKYS/);
    assert.equal(notices.length, design === 'yamanami' ? 2 : 1);
    if (design === 'yamanami') assert.match(notices[1], /CC0 1\.0[\s\S]*- ridges（.*v0\.4\.0/);
    for (const notice of notices) assert.ok(html.includes(notice));
    for (const name of ['@marp-team/marp-core', '@marp-team/marpit', 'github-markdown-css', 'highlight.js']) {
      assert.ok(html.includes(`* ${name} (`), name);
    }
    for (const source of [sample, html]) {
      assert.doesNotMatch(source.replace(/\/\*[\s\S]*?\*\//g, ''), /(?:url\(\s*["']?|src=["']|href=["']|@import\s+["']?)(?:https?:)?\/\//);
    }
  });
}

test('適用例：両案で本文が同じで、意匠はSkillの型から変えていない', () => {
  assert.equal(readdirSync(new URL(`../../${ROOT}/samples`, import.meta.url)).filter((f) => f.endsWith('.md')).length, 6);
  for (const deck of DECKS) {
    const [gian, yamanami] = ['gian', 'yamanami'].map((design) => {
      const md = read(`${ROOT}/samples/${deck}.${design}.md`);
      const parts = split(withoutImage(md));
      assert.equal(parts.css, split(read(`${ROOT}/${design}-marp/assets/template.md`)).css, `${deck} ${design}`);
      return parts.body;
    });
    assert.equal(gian, yamanami, deck);
  }
});

test('適用例：表の合計・差とグラフの値が合い、棒は右端を超えない', () => {
  for (const path of [`${ROOT}/templates/gian.md`, ...DECKS.map((deck) => `${ROOT}/samples/${deck}.gian.md`)]) {
    const { body } = split(read(path));
    for (const [, start, items] of body.matchAll(/<ol class="bars" start="([\d.]+)" type="[^"]+">\n([\s\S]*?)<\/ol>/g)) {
      const values = [...items.matchAll(/<li value="([\d.]+)"/g)].map((m) => Number(m[1]));
      assert.ok(values.length > 0 && values.length <= 8 && Math.max(...values) <= Number(start), path);
    }
  }
  const { body } = split(read(`${ROOT}/samples/b-library-report.gian.md`));
  const rows = [...body.matchAll(/^\| (.+冊\**) \|$/gm)].map((m) => m[1].replaceAll('*', '').split(' | '))
    .filter((cells) => cells.length === 4).map(([, ...cells]) => cells.map(number));
  assert.equal(rows.length, 13);
  for (const [now, before, diff] of rows) assert.equal(now - before, diff);
  const total = rows.pop();
  total.forEach((value, i) => assert.equal(rows.reduce((sum, row) => sum + row[i], 0), value));
});

test('適用例：元資料にない数値は、計算で求めたものだけ', () => {
  // 重複の割合（6%・6割）、2課の件数の計と割合。図書館の資料は計算した値が多いため、上のテストで合計と差を確かめる。
  const computed = { 'a-fleet-plan': ['6', '39', '62'], 'c-bulky-waste': [] };
  const digits = (text) => text.replaceAll(',', '').match(/\d+(?:\.\d+)?/g) ?? [];
  for (const [deck, allowed] of Object.entries(computed)) {
    const known = new Set([...digits(read(`${ROOT}/samples/sources/${deck}.md`)), ...allowed]);
    const text = split(read(`${ROOT}/samples/${deck}.gian.md`)).body
      .replace(/^#+ (?:\d　)?/gm, '').replace(/<ol class="bars"[^>]*>/g, '');
    assert.deepEqual([...new Set(digits(text))].filter((n) => !known.has(n)), [], deck);
  }
});
