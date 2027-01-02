import { expect, test } from './fixtures.mjs';

const path = 'experiments/block-shadow/';
const states = page => page.locator('.state').evaluateAll(nodes => nodes.map(n => n.dataset.state));
const paths = page => page.locator('.light').evaluateAll(nodes => nodes.map(n => n.getAttribute('d')));
const time = (page, minute) => page.locator('#time').evaluate((el, value) => {
  el.value = value;
  el.dispatchEvent(new Event('input', { bubbles: true }));
}, minute);

for (const url of [path, new URL('../../site/' + path + 'index.html', import.meta.url).href]) {
  test(`${url.startsWith('file:') ? '単体' : 'HTTP'}：外部通信なしで形と方位を変え、時刻をキーボードで動かせる`, async ({ page }) => {
    const requests = [];
    page.on('request', request => requests.push(request.url()));
    await page.goto(url);
    const first = await paths(page);
    expect(first[0]).toMatch(/^M/);
    expect(first[1]).not.toEqual(first[0]);
    await page.locator('[value=circle]').focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('[value=cross]')).toBeChecked();
    expect(await paths(page)).not.toEqual(first);
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('[value=square]')).toBeChecked();
    await page.keyboard.press('Tab');
    await expect(page.locator('[value="180"]')).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Tab');
    await expect(page.locator('#time')).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('#clock')).toHaveText('13:41');
    await page.keyboard.press('Home');
    expect(await states(page)).toEqual(['night', 'night']);
    expect(await paths(page)).toEqual(['', '']);
    expect(requests).toEqual([page.url()]);
  });
}

test('夏の西壁の移り変わりと、壁の向きの切替・狭幅表示', async ({ page }) => {
  await page.goto(path);
  await page.locator('form').getByText('夏至').click();
  await page.locator('form').getByText('西向き').click();
  await time(page, 840);
  expect(await states(page)).toEqual(['lit', 'blocked']);
  expect((await paths(page))[1]).toBe('');
  await time(page, 960);
  expect(await states(page)).toEqual(['lit', 'lit']);
  await page.locator('form').getByText('南向き').click();
  expect(await states(page)).toEqual(['back', 'back']);
  await page.locator('form').getByText('西向き').click();
  await time(page, 1157);
  expect(await states(page)).toEqual(['outside', 'outside']);
  await page.locator('form').getByText('春分').click();
  await time(page, 960);
  await page.locator('summary').click();
  for (const width of [1280, 1024, 768, 375, 320]) {
    await page.setViewportSize({ width, height: 800 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    const [a, b] = await page.locator('.floor').evaluateAll(nodes => nodes.map(n => n.getBoundingClientRect()));
    expect(a.width).toBeCloseTo(b.width, 1);
    expect(a.height).toBeCloseTo(b.height, 1);
    expect(a.top === b.top).toBe(width >= 768);
  }
});
