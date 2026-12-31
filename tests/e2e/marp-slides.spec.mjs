import { expect, test } from '@playwright/test';

// 書き出したHTMLはアイコンの指定を持たず /favicon.ico を探すため、共通の fixtures（404を失敗とする）は使わない。
for (const design of ['gian', 'yamanami']) {
  test(`${design}：実用テンプレートの全ページで文字が重ならず、棒の長さが値に比例する`, async ({ page }) => {
    await page.goto(`experiments/marp-slides/templates/${design}.html`);
    await page.emulateMedia({ media: 'print' });
    const result = await page.evaluate(() => {
      const problems = [];
      const bars = [];
      for (const svg of document.querySelectorAll('svg[data-marpit-svg]')) {
        const slide = svg.getBoundingClientRect();
        const scale = 1280 / slide.width;
        const boxes = [];
        const walker = document.createTreeWalker(svg.querySelector('section'), NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
          const node = walker.currentNode;
          if (!node.textContent.trim()) continue;
          const range = document.createRange();
          range.selectNodeContents(node);
          for (const r of range.getClientRects()) {
            boxes.push({ node, l: (r.left - slide.left) * scale, r: (r.right - slide.left) * scale, t: (r.top - slide.top) * scale, b: (r.bottom - slide.top) * scale });
          }
        }
        boxes.forEach((a, i) => {
          if (a.l < 60 || a.r > 1222 || a.t < 8 || a.b > 712) problems.push(`端: ${a.node.textContent}`);
          for (const b of boxes.slice(i + 1)) {
            const x = Math.min(a.r, b.r) - Math.max(a.l, b.l);
            const y = Math.min(a.b, b.b) - Math.max(a.t, b.t);
            if (a.node !== b.node && x > 4 && y > (b.node.parentElement.closest('footer') ? 0 : 8)) problems.push(`重なり: ${a.node.textContent} / ${b.node.textContent}`);
          }
        });
        for (const li of svg.querySelectorAll('.bars li')) {
          const value = li.getAttribute('value');
          bars.push({
            ratio: Number.parseFloat(getComputedStyle(li, '::before').width) / Number(value),
            label: getComputedStyle(li, '::after').content.replaceAll('"', '').replaceAll(' ', ''),
            expected: `${value}${li.parentElement.getAttribute('type')}`,
          });
        }
      }
      return { slides: document.querySelectorAll('svg[data-marpit-svg]').length, problems, bars };
    });
    expect(result.slides).toBe(8);
    expect(result.problems).toEqual([]);
    expect(result.bars).toHaveLength(5);
    for (const { ratio, label, expected } of result.bars) {
      expect(ratio).toBeCloseTo(740 / 30, 1);
      expect(label).toBe(expected);
    }
  });
}
