import { expect, test } from './fixtures.mjs';

test('御庭・型と彩の左右比較で2ページ目を復元し、閉じた位置を保つ', async ({ page }) => {
  await page.goto('compare/?mode=compare&left=m-courtyard&right=n-stencil&detail=2026-01018');
  const left = page.locator('[data-design="m-courtyard"]');
  const right = page.locator('[data-design="n-stencil"]');
  for (const pane of [left, right]) {
    await expect(pane.locator('.mn-rows:visible')).toHaveAttribute('start', '9');
    await expect(pane.locator('[data-focus="detail"]')).toHaveText('工藤 直樹');
  }
  await right.locator('[data-action="close-detail"]').click();
  await expect(right.locator('[data-action="open-detail"][data-id="2026-01018"]')).toBeFocused();
  for (const pane of [left, right]) {
    await expect(pane.locator('.mn-rows:visible')).toHaveAttribute('start', '9');
    await expect(pane.locator('[data-focus="detail"]')).toHaveCount(0);
  }
});

test('型と彩の狭いペインで検索条件を開閉できる', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('compare/?design=n-stencil');
  const toggle = page.locator('[data-key="mnHideFilters"]');
  const search = page.locator('[data-bind="keyword"]');
  await search.fill('道路');
  await expect.poll(() => new URL(page.url()).searchParams.get('q')).toBe('道路');
  await toggle.click();
  await expect(search).toBeHidden();
  await toggle.click();
  await expect(search).toHaveValue('道路');
});

for (const design of ['m-courtyard', 'n-stencil']) {
  test(`${design}：ページを進むと詳細が閉じ、共有URLからも外れる`, async ({ page }) => {
    await page.goto(`compare/?design=${design}&status=reviewing`);
    await page.locator('[data-action="open-detail"][data-id="2026-01041"]').click();
    await expect(page.locator('[data-focus="detail"]')).toBeVisible();
    const buttons = page.locator('.mn-pages button');
    await expect(buttons.first()).toHaveText('← 前のページ');
    await page.getByRole('button', { name: '次のページ →' }).click();
    await expect(page.locator('.mn-rows:visible')).toHaveAttribute('start', '5');
    await expect(page.locator('[data-focus="detail"]')).toHaveCount(0);
    await expect(page).not.toHaveURL(/detail=/);
    await expect(page.locator('[data-focus="mn-results"]')).toBeFocused();
    await page.goBack();
    await expect(page.locator('.mn-rows:visible')).toHaveAttribute('start', '1');
    await expect(page.locator('[data-focus="detail"]')).toBeVisible();
  });
}
