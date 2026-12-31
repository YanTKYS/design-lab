import { expect, test } from './fixtures.mjs';

const DECKS = ['gian', 'yohaku', 'hyoji', 'nishoku', 'hanablock', 'orihon', 'yamanami'];

/** 1枚の中で、文字のはみ出し・足元の注記との重なり・文字どうしの重なりを集める（単位は 1280×720 に換算）。 */
const layoutProblems = (figure) => figure.evaluate((el) => {
  const svg = el.querySelector('.slide__view').shadowRoot.querySelector('svg');
  const slide = svg.getBoundingClientRect();
  const scale = 1280 / slide.width;
  const footer = svg.querySelector('footer');
  const boxes = [];
  const walker = document.createTreeWalker(svg.querySelector('section'), NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.textContent.trim()) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    for (const r of range.getClientRects()) {
      boxes.push({
        node, l: (r.left - slide.left) * scale, r: (r.right - slide.left) * scale,
        t: (r.top - slide.top) * scale, b: (r.bottom - slide.top) * scale,
      });
    }
  }
  const problems = [];
  boxes.forEach((a, i) => {
    const name = a.node.textContent.trim().slice(0, 16);
    if (a.l < 16 || a.r > 1264 || a.t < 8 || a.b > 712) problems.push(`端: ${name}`);
    for (const b of boxes.slice(i + 1)) {
      if (a.node === b.node) continue;
      const x = Math.min(a.r, b.r) - Math.max(a.l, b.l);
      const y = Math.min(a.b, b.b) - Math.max(a.t, b.t);
      if (x > 4 && y > (footer.contains(b.node) ? 0 : 8)) problems.push(`重なり: ${name} / ${b.node.textContent.trim().slice(0, 16)}`);
    }
  });
  return problems;
});

for (const deck of DECKS) {
  test(`${deck}：6場面が16:9で収まり、棒の長さが数値に比例する`, async ({ page }) => {
    await page.goto('slides/');
    await page.locator('#deck').selectOption(deck);
    await page.locator('#scene').selectOption('');
    const figures = page.locator('.slide');
    await expect(figures).toHaveCount(6);
    for (const width of [1440, 375]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
      const box = await figures.first().locator('svg[data-marpit-svg]').boundingBox();
      expect(box.width / box.height).toBeCloseTo(16 / 9, 1);
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    for (const figure of await figures.all()) expect(await layoutProblems(figure)).toEqual([]);

    const unit = await figures.nth(3).evaluate((el) => {
      const rows = [...el.querySelector('.slide__view').shadowRoot.querySelectorAll('.bars > div')];
      return rows.map((row) => {
        const { offsetWidth, offsetHeight } = row.querySelector('i');
        return [offsetWidth, offsetHeight].map((size) => size / Number.parseInt(row.querySelector('b').textContent, 10));
      });
    });
    const spread = (i) => Math.max(...unit.map((u) => u[i])) - Math.min(...unit.map((u) => u[i]));
    expect(Math.min(spread(0), spread(1))).toBeLessThan(0.1);
  });
}

test('場面と案を選んで見比べ、編集元と単体表示を開ける', async ({ page, context, request, baseURL }) => {
  const outside = [];
  context.on('request', (req) => { if (!req.url().startsWith('http://localhost') && !req.url().startsWith('data:')) outside.push(req.url()); });
  await page.goto('slides/');
  await expect(page.locator('.slide')).toHaveCount(7);
  await expect(page.getByRole('cell', { name: '7,600件' })).toHaveCount(7);
  await page.locator('#scene').selectOption('5');
  await expect(page.getByRole('heading', { name: 'B案　段階的に広げる（推奨）' })).toHaveCount(7);
  await page.locator('#deck').selectOption('gian');
  await expect(page.locator('.slide')).toHaveCount(1);
  for (const deck of DECKS) {
    await expect(page.locator(`#deck option[value=${deck}]`)).toHaveCount(1);
    expect((await request.get(`slides/decks/${deck}.md`)).ok()).toBe(true);
  }
  const link = page.getByRole('link', { name: '議案を単体で開く' });
  // 書き出したHTMLはアイコンの指定を持たず /favicon.ico を探しにいくため、エラー監視のない別のページで開く
  const alone = await context.newPage();
  await alone.goto(new URL(await link.getAttribute('href'), `${baseURL}slides/`).href);
  await expect(alone.locator('#ss-position')).toHaveText('1 / 6');
  await alone.keyboard.press('ArrowRight');
  await expect(alone.locator('#ss-position')).toHaveText('2 / 6');
  expect(outside).toEqual([]);
});
