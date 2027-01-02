// ダッシュボードの印刷：ブラウザの既定（背景のグラフィックなし）でも、棒・区画・凡例が紙に残ることを確かめる。

import { DESIGN_IDS } from '../../site/assets/js/designs/index.js';
import { expect, test } from './fixtures.mjs';
import { readPdf } from './pdf.mjs';

const PAPER = { format: 'A4', landscape: true, printBackground: false };

/** 図表ではない飾り。背景色だけで描いているが、刷られなくても情報は欠けない。 */
const DECORATION = ['usa-banner__mark', 'm3-nav__indicator', 'ax-brand__mark', 'fui-kpi__icon', 'kl-hero__art', 'jl-hero__dots', 'jd-kpis__dots'];

/** 背景色だけで描いた（文字を持たない、または読み上げから隠した）部品を集める。 */
const painted = (page) => page.evaluate((decoration) => {
  const found = [];
  for (const el of document.querySelectorAll('.pane:not([hidden]) .pane__root *')) {
    const style = getComputedStyle(el);
    const box = el.getBoundingClientRect();
    if (!box.width || !box.height || (style.backgroundColor === 'rgba(0, 0, 0, 0)' && style.backgroundImage === 'none')) continue;
    if (!el.closest('[aria-hidden=true], [role=img]') && (el.textContent.trim() || el.matches('select, input, button'))) continue;
    if (decoration.some((name) => el.closest(`.${name}`))) continue;
    found.push({ name: el.className || `${el.parentElement.className} > ${el.localName}`, adjust: style.printColorAdjust, color: style.backgroundColor });
  }
  return found;
}, DECORATION);

const near = (colors, css) => {
  const rgb = css.match(/[\d.]+/g).slice(0, 3).map((v) => v / 255);
  return colors.some((c) => c.every((v, i) => Math.abs(v - rgb[i]) < 0.006));
};

for (const id of DESIGN_IDS) {
  test(`${id}：棒・区画・凡例の色が残り、ページの途中で切れない`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(`compare/?screen=dashboard&design=${id}`);
    await expect(page.locator('.pane').first()).toBeVisible();
    for (const el of await painted(page)) expect(el.adjust, `画面では変えない: ${el.name}`).toBe('economy');

    await page.emulateMedia({ media: 'print' });
    const parts = await painted(page);
    // plain は表だけで、背景色で描く図表がない
    if (id === 'plain') expect(parts).toEqual([]);
    else expect(parts.length).toBeGreaterThan(0);
    expect(parts.filter((el) => el.adjust !== 'exact').map((el) => el.name), 'charts.css の印刷の指定から漏れた部品').toEqual([]);

    const pdf = readPdf(await page.pdf(PAPER));
    expect(pdf.pages).toBeGreaterThan(1);
    const colors = [...new Set(parts.map((el) => el.color).filter((c) => !c.startsWith('rgba')))];
    expect(colors.filter((c) => !near(pdf.colors, c)), 'PDFに出ていない色').toEqual([]);
  });
}

test('左右比較：2つの案の図表が、どちらも用紙の幅に収まって刷られる', async ({ page }) => {
  await page.goto('compare/?screen=dashboard&mode=compare&left=dads&right=carbon');
  await page.emulateMedia({ media: 'print' });
  await page.setViewportSize({ width: 1123, height: 794 }); // A4横
  for (const pane of await page.locator('.pane').all()) {
    const box = await pane.boundingBox();
    expect(box.x + box.width).toBeLessThanOrEqual(1123);
  }
  const pdf = readPdf(await page.pdf(PAPER));
  const parts = await painted(page);
  for (const name of ['chart-columns__bar', 'dads-swatch', 'cds-swatch', 'chart-hbars__bar']) {
    const list = parts.filter((el) => el.name.split(' ').includes(name));
    expect(list.length, name).toBeGreaterThan(0);
    for (const el of list) expect(near(pdf.colors, el.color), `${name} ${el.color}`).toBe(true);
  }
});
