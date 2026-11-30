import { expect, test } from './fixtures.mjs';

for (const [theme, width] of [['m', 1280], ['n', 375]]) {
  test(`${theme}：集計の期間・担当課を引き継ぎ、展開した案件の元の位置へ戻る`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`experiments/mn/${theme}-dashboard.html`);
    await page.getByLabel('対象期間').selectOption('q2');
    await page.getByLabel('担当課', { exact: true }).selectOption('道路管理課');
    await page.getByRole('link', { name: '受付件数、5件の一覧へ' }).click();

    await expect(page.locator('.mn-count')).toHaveText('5 件');
    await expect(page.locator('.mn-scope')).toContainText('道路管理課');
    await expect(page.locator('.mn-scope')).toContainText('第2四半期');
    const buttons = page.locator('button[data-action="toggle"]');
    const order = () => buttons.evaluateAll(rows => rows.map(row => row.dataset.id));
    const original = await order();
    const second = buttons.nth(1);
    await second.click();
    await expect(page.locator('#mn-record-title')).toBeFocused();
    await expect(page.locator('#mn-record')).toContainText(original[1]);
    await page.keyboard.press('Escape');
    await expect(second).toBeFocused();
    expect(await order()).toEqual(original);
  });
}
