import { readFile } from 'node:fs/promises';
import { expect, test } from './fixtures.mjs';
import { designs, screens } from '../../site/utilities/model.js';

const selectScreen = (page, id) => page.locator('[name=screen]').selectOption(id);
const button = (scope, name) => scope.getByRole('button', { name, exact: true });

for (const [design] of designs) {
  test(`${design}：4題材のデスクトップと狭幅で枠内に収まる`, async ({ page }) => {
    await page.goto(`utilities/?design=${design}`);
    for (const width of [1440, 375]) {
      await page.setViewportSize({ width, height: 820 });
      for (const [id, label] of screens) {
        await selectScreen(page, id);
        await expect(page.getByRole('heading', { name: label, exact: true })).toBeVisible();
        if (id === 'canvas') {
          // 操作名があっても空の SVG では方向が見えないため、矢印の線まで確認する。
          for (const direction of ['左', '上', '下', '右']) {
            await expect(button(page, `${direction}に移動`).locator('svg path')).toBeVisible();
          }
        }
        expect(await page.locator('.pane__scroll').evaluate((el) =>
          [el.scrollWidth - el.clientWidth, document.body.scrollWidth - innerWidth])).toEqual([0, 0]);
      }
    }
  });

  test(`${design}：分類・検索から各作業へ移りキーボードで編集`, async ({ page }) => {
    await page.goto(`utilities/?design=${design}&width=375`);
    await button(page, '文章').press('Enter');
    await expect(page.locator('.u-tool')).toHaveCount(4);
    await page.getByRole('searchbox').fill('markdown');
    await page.keyboard.press('Tab');
    await expect(button(page, 'すべて')).toBeFocused();
    await page.locator('.u-tool').press('Enter');
    await expect(page.locator('h2')).toBeFocused();
    const area = page.getByRole('textbox', { name: 'Markdown原稿' });
    await area.fill('朝の記録');
    await area.selectText();
    await button(page, 'B 太字').press('Enter');
    await expect(area).toBeFocused();
    await expect(page.locator('.u-preview strong')).toHaveText('朝の記録');
    await button(page, 'ツール集').click();
    await expect(page.getByRole('searchbox')).toHaveValue('markdown');
    await button(page, '題材をリセット').click();
    await page.locator('.u-tool[value=canvas]').click();
    await button(page, '楕円').press('Space');
    const shape = page.locator('.u-board button').last();
    await expect(shape).toBeFocused();
    await page.keyboard.press('ArrowUp');
    await expect(page.locator('.u-panel')).toContainText('1行 4列');
    await page.getByLabel('ラベル').fill('受取');
    await page.getByRole('combobox', { name: '色', exact: true }).selectOption('緑');
    await expect(shape).toHaveText('受取');
    await expect(shape).toHaveAttribute('data-tone', '緑');
    await button(page, '左に移動').click();
    await expect(page.locator('.u-panel')).toContainText('1行 3列');
    await button(page, 'ツール集').click();
    await page.locator('.u-tool[value=pdf]').click();
    await page.getByLabel('サンプルPDF').selectOption('1');
    await page.getByLabel('出力形式').selectOption('JPEG');
    await page.getByLabel('対象ページ').selectOption('先頭のみ');
    await button(page, '変換を開始').press('Enter');
    await expect(page.getByLabel('出力形式')).toBeDisabled();
    await expect(page.locator('.u-result')).toContainText('変換完了');
    const download = page.waitForEvent('download');
    await page.getByRole('link', { name: /結果を取得/ }).click();
    const report = await readFile(await (await download).path(), 'utf8');
    expect(report).toContain('散策マップ.pdf\n先頭のみ / JPEG / 1枚');
    await page.getByLabel('対象ページ').selectOption('全ページ');
    await expect(page.locator('[download]')).toHaveCount(0);
  });
}

test('標示盤：番号は淡色、琥珀は選択と状態、フォーカスは面の明暗で見分けられる', async ({ page }) => {
  const [dot, amber, cream, ink] = ['rgb(213, 217, 207)', 'rgb(244, 183, 65)', 'rgb(255, 250, 240)', 'rgb(36, 37, 31)'];
  for (const [query, width] of [['design=l-signage', 1440], ['design=l-signage', 375], ['mode=compare&left=j-risograph&right=l-signage', 1440]]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`utilities/?${query}`);
    const pane = page.locator('.pane[data-design=l-signage]');
    const fills = await pane.locator('.u-index .on').evaluateAll((els) => [...new Set(els.map((el) => getComputedStyle(el).fill))]);
    expect(fills).toEqual([dot]);
    const selected = pane.locator('[data-action=category][aria-pressed=true]');
    await expect(selected).toHaveCSS('background-color', amber);
    await pane.getByRole('searchbox').focus();
    await expect(pane.getByRole('searchbox')).toHaveCSS('outline-color', cream);
    await page.keyboard.press('Tab');
    await expect(selected).toBeFocused();
    await expect(selected).toHaveCSS('outline-color', cream);
    await pane.locator('.u-tool[value=pdf]').press('Enter');
    await expect(pane.locator('h3 span').first()).toHaveCSS('color', dot);
    await expect(pane.locator('.u-result [role=status]')).toHaveCSS('color', amber);
    await page.keyboard.press('Tab');
    const home = button(pane, 'ツール集');
    await expect(home).toBeFocused();
    await expect(home).toHaveCSS('outline-color', ink);
    await expect(home).toHaveCSS('outline-style', 'solid');
  }
});

test('入口・左右の同期・入れ替え・履歴・URLに含めない作業データ', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('./');
  await page.getByRole('link', { name: /ユーティリティ比較/ }).click();
  await page.getByRole('radio', { name: '左右比較' }).check();
  await page.locator('[name=right]').selectOption('l-signage');
  await page.locator('[name=width]').selectOption('375');
  const left = page.locator('.pane').first();
  const right = page.locator('.pane').last();
  await right.getByRole('searchbox').fill('重複');
  await left.locator('.u-tool').click();
  await right.locator('textarea').fill('private\nprivate');
  await expect(left.locator('output')).toHaveText('private');
  await page.goBack();
  await expect(left.getByRole('searchbox')).toHaveValue('重複');
  await page.goForward();
  await expect(right.locator('textarea')).toHaveValue('private\nprivate');
  await selectScreen(page, 'markdown');
  await left.locator('textarea').fill('\n# private <img>');
  await expect(right.locator('.u-preview h4')).toHaveText('private <img>');
  await expect(right.locator('textarea')).toHaveValue('\n# private <img>');
  await button(page, '入れ替え').click();
  await expect(left).toHaveAttribute('data-design', 'l-signage');
  await expect(left.locator('textarea')).toHaveValue('\n# private <img>');
  await button(page, 'URLをコピー').click();
  await expect(page.locator('.lab-share__status')).toHaveText('コピーしました');
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(new URL(copied).search).toBe('?screen=markdown&mode=compare&left=l-signage&right=j-risograph&width=375');
  await selectScreen(page, 'canvas');
  await button(right, '長方形').click();
  await expect(left.locator('.u-board button')).toHaveCount(4);
  await selectScreen(page, 'pdf');
  await button(left, '変換を開始').click();
  await expect(right.locator('.u-result')).toContainText('変換中');
  await button(page, '題材をリセット').click();
  await expect(left.locator('.u-result')).toContainText('変換待ち');
  await page.goto(copied);
  await expect(left.locator('textarea')).not.toHaveValue(/\bprivate\b/);
  await page.getByRole('link', { name: /申請管理の比較/ }).click();
  await expect(page.locator('#lab-screen')).toHaveValue('list');
});
