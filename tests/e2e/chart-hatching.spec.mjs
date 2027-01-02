import { expect, test } from './fixtures.mjs';
import { readPdf } from './pdf.mjs';

const URL_PATH = 'experiments/chart-hatching/';
const PAPER = { preferCSSPageSize: true, printBackground: false };

test('4通りの塗り分けで同じ値を示し、キーボードで図と条件を切り替えられる', async ({ page }) => {
  const outside = [];
  page.on('request', (req) => { if (!/^(http:\/\/localhost|data:)/.test(req.url())) outside.push(req.url()); });
  await page.goto(URL_PATH);
  const figures = page.locator('#fills svg[role=img]');
  const same = async () => {
    await expect(figures).toHaveCount(4);
    const labels = await figures.evaluateAll((list) => list.map((el) => el.getAttribute('aria-label')));
    const texts = await figures.evaluateAll((list) => list.map((el) => el.textContent));
    expect(new Set(labels).size).toBe(1);
    expect(new Set(texts).size).toBe(1);
    return labels[0];
  };
  expect(await same()).toContain('こども課：電話20件、窓口14件、電子申請38件、郵送12件、メール16件');

  const first = page.getByRole('radio', { name: '積み上げ棒' });
  await first.focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('radio', { name: '地図' })).toBeFocused();
  expect(await same()).toContain('本町：電子申請');
  await page.keyboard.press('ArrowRight');
  expect(await same()).toContain('電話80件、窓口66件、電子申請70件、郵送42件、メール42件');

  await expect(page.locator('#fills pattern')).toHaveCount(0);
  await page.getByRole('radio', { name: 'SVGのpattern' }).check();
  await expect(page.locator('#fills pattern').first()).toBeAttached();
  await page.getByLabel('間隔').selectOption('12');
  await page.getByLabel('線の太さ').selectOption('2.5');
  await expect(page.locator('#sheet1')).toContainText('間隔 12px（約3.2mm）、線の太さ 2.5px（約0.7mm）、図の描き方 SVGのpattern');
  const ids = await page.locator('pattern').evaluateAll((list) => list.map((el) => el.id));
  expect(new Set(ids).size, '模様のIDが重複しない').toBe(ids.length);

  for (const width of [1440, 768, 375, 320]) {
    await page.setViewportSize({ width, height: 800 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${width}px`).toBeLessThanOrEqual(0);
  }
  expect(outside).toEqual([]);
});

test('線と円は、へこんだ形や狭い区画でもクリップなしで内側に収まる', async ({ page }) => {
  await page.goto(URL_PATH);
  const result = await page.evaluate(() => {
    /* global area, rect, DISTRICTS, WIDTHS */
    const shapes = [[[0, 0], [90, 0], [90, 80], [45, 20], [0, 80]], ...DISTRICTS.map((d) => d[2]), ...WIDTHS.map((w) => rect(10, 10, w, 30))];
    const host = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    document.body.append(host);
    const problems = [];
    let marks = 0;
    for (const points of shapes) for (const gap of [5, 8, 12]) for (const k of [2, 3, 4]) {
      host.innerHTML = area(points, k, 'mono', { method: 'lines', gap, line: 1.5 });
      const shape = host.querySelector('path');
      const inside = (x, y) => shape.isPointInFill(new DOMPoint(x, y)) || shape.isPointInStroke(new DOMPoint(x, y));
      shape.setAttribute('stroke-width', '0.2'); // 辺の上の端点は、丸めの分だけ外に出ることがある
      const before = marks;
      for (const [, x1, y1, x2, y2] of (host.querySelectorAll('path')[1].getAttribute('d') ?? '').matchAll(k === 3 ? /$^/g : /M([\d.-]+) ([\d.-]+)L([\d.-]+) ([\d.-]+)/g)) {
        marks += 1;
        for (const t of [0, 0.25, 0.5, 0.75, 1]) if (!inside(x1 * (1 - t) + x2 * t, y1 * (1 - t) + y2 * t)) problems.push(`線 ${k} ${gap} ${x1},${y1}`);
      }
      for (const c of host.querySelectorAll('circle')) {
        marks += 1;
        const [x, y, r] = ['cx', 'cy', 'r'].map((name) => Number(c.getAttribute(name)));
        for (let a = 0; a < 6.28; a += 0.5) if (!inside(x + r * 0.98 * Math.cos(a), y + r * 0.98 * Math.sin(a))) problems.push(`円 ${gap} ${x},${y}`);
      }
      if (marks === before) problems.push(`模様が入らない ${k} ${gap} ${JSON.stringify(points[1])}`);
    }
    return { problems, marks, clips: host.querySelectorAll('clipPath').length };
  });
  expect(result.marks).toBeGreaterThan(500);
  expect(result.problems).toEqual([]);
  expect(result.clips).toBe(0);
});

test('印刷：操作欄を除いた2枚に収まり、線と円の方式は画像にならない', async ({ page }) => {
  await page.goto(URL_PATH);
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('#controls')).toBeHidden();
  await expect(page.locator('#fills')).toBeHidden();
  await expect(page.locator('#sheet1 .legend').first()).toBeVisible();
  // 図は等倍。条件に書いた寸法と、紙の上の寸法を一致させる
  expect(await page.locator('#sheet1 svg.fixed').evaluateAll((list) => list.every((el) => Math.abs(el.getBoundingClientRect().width - el.viewBox.baseVal.width) < 0.5))).toBe(true);
  for (const gap of ['5', '8', '12']) {
    await page.emulateMedia({ media: 'screen' });
    await page.getByLabel('間隔').selectOption(gap);
    await page.emulateMedia({ media: 'print' });
    expect(readPdf(await page.pdf(PAPER)).pages).toBe(2);
  }
  // 1枚目は選んだ方式だけで描く。2枚目は比較のため pattern を含む（pattern が画像になるかはブラウザの実装による）
  expect(readPdf(await page.pdf({ ...PAPER, pageRanges: '1' })).images).toBe(0);
});
