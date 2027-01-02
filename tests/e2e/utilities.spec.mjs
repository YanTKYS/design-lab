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
  await page.getByRole('link', { name: '業務画面', exact: true }).click();
  await expect(page.locator('#lab-screen')).toHaveValue('list');
});

const overflow = (page) => page.locator('.pane__scroll').first().evaluate((el) =>
  [el.scrollWidth - el.clientWidth, document.body.scrollWidth - innerWidth]);
/** 枠の中に全体が見えているか。 */
const shown = (locator) => locator.evaluate((el) => {
  const frame = el.closest('.pane__scroll').getBoundingClientRect();
  const { top, bottom, height } = el.getBoundingClientRect();
  return height > 0 && top >= frame.top - 1 && bottom <= frame.bottom + 1;
});

for (const [design] of designs) {
  test(`${design}：深掘り条件の3題材が、0件・失敗・見出し一覧の表示でも枠内に収まる`, async ({ page }) => {
    await page.goto(`utilities/?study=deep&design=${design}`);
    for (const width of [1440, 768, 375, 320]) {
      await page.setViewportSize({ width, height: 820 });
      await selectScreen(page, 'tools');
      await expect(page.locator('.u-tool')).toHaveCount(36);
      expect(await overflow(page)).toEqual([0, 0]);
      await page.locator('[data-action=category][value=図形]').click();
      await page.getByRole('searchbox').fill('結合');
      await expect(page.locator('.u-empty')).toBeVisible();
      expect(await overflow(page)).toEqual([0, 0]);
      await button(page, '題材をリセット').click();
      await selectScreen(page, 'pdf');
      await button(page, '変換を開始').click();
      await expect(page.locator('.u-result')).toContainText('変換失敗');
      expect(await overflow(page)).toEqual([0, 0]);
      await button(page, '題材をリセット').click();
      await selectScreen(page, 'markdown');
      const toggle = page.locator('[data-action=outline]');
      if (await toggle.isVisible()) await toggle.click();
      await expect(page.locator('.u-outline ol')).toBeVisible();
      expect(await overflow(page)).toEqual([0, 0]);
      await button(page, '題材をリセット').click();
    }
  });

  test(`${design}：失敗の理由から条件を直して再試行し、中止とも区別する`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto(`utilities/?screen=pdf&study=deep&design=${design}`);
    const result = page.locator('.u-result');
    const status = result.getByRole('status');
    await page.getByLabel('出力形式').selectOption('JPEG');
    await button(page, '変換を開始').press('Enter');
    await expect(status).toBeFocused();
    await expect(status).toContainText('変換失敗（模擬）');
    await expect(status).toBeFocused();
    await expect(page.locator('.u-failure')).toContainText('A0判');
    await expect(page.locator('[download]')).toHaveCount(0);
    await expect(page.getByLabel('出力形式')).toHaveValue('JPEG');
    const fix = button(page, '画質を変える');
    expect(await shown(fix)).toBe(true);
    await page.keyboard.press('Tab');
    await expect(fix).toBeFocused();
    await page.keyboard.press('Enter');
    const quality = page.locator('[name=quality]');
    await expect(quality).toBeFocused();
    await expect(quality).toHaveAttribute('aria-invalid', 'true');
    // 関係のない条件の変更では、原因の表示を消さない。
    await page.getByLabel('出力形式').selectOption('PNG');
    await expect(quality).toHaveAttribute('aria-invalid', 'true');
    await quality.selectOption('標準');
    await expect(quality).not.toHaveAttribute('aria-invalid');
    await expect(page.locator('.u-failure')).toContainText('再試行できます');
    await button(page, '再試行').press('Enter');
    await page.keyboard.press('Tab');
    await expect(button(page, '中止')).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(status).toBeFocused();
    await expect(status).toHaveText('中止しました（模擬）');
    // 中止した試行の結果が、あとから書き込まれない。
    await page.waitForTimeout(1400);
    await expect(status).toHaveText('中止しました（模擬）');
    await expect(page.locator('[download]')).toHaveCount(0);
    await expect(quality).toHaveValue('標準');
    await button(page, '再試行').click();
    await expect(status).toHaveText('変換完了（模擬）');
    await expect(page.locator('[download]')).toHaveCount(1);
    await expect(page.locator('.u-failure')).toHaveCount(0);
    await expect(page.locator('.u-log li strong')).toHaveText(['3回目 完了', '2回目 中止', '1回目 失敗']);
  });

  test(`${design}：長い原稿の見出し・編集位置・プレビューを行き来する`, async ({ page }) => {
    for (const width of [1440, 375]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(`utilities/?screen=markdown&study=deep&design=${design}`);
      const area = page.getByRole('textbox', { name: 'Markdown原稿' });
      const current = page.locator('.u-preview .is-current');
      const jump = async (name) => {
        const toggle = page.locator('[data-action=outline]');
        if (await toggle.isVisible()) await toggle.press('Enter');
        await button(page, name).press('Enter');
        await expect(area).toBeFocused();
      };
      await jump('けがをした');
      await expect(page.locator('.u-outline [aria-current=location]')).toHaveText('けがをした');
      // 折り返しのある長い原稿でも、移動先の行まで編集欄が送られる。
      const caret = await area.evaluate((el) => el.value.slice(el.selectionStart, el.selectionStart + 8));
      expect(caret).toBe('## けがをした');
      expect(await area.evaluate((el) => el.scrollTop)).toBeGreaterThan(500);
      await page.keyboard.press('End');
      await page.keyboard.type('とき <b>');
      await expect(current).toHaveText('けがをしたとき <b>');
      await button(page, 'プレビューで確認').press('Enter');
      const box = page.getByRole('region', { name: 'プレビュー' });
      await expect(box).toBeFocused();
      expect(await shown(current)).toBe(true);
      // プレビューを読み進めた位置から、対応する原稿の行へ戻る。
      await box.evaluate((el) => { el.scrollTop = 0; });
      await button(page, 'この位置を編集').press('Enter');
      await expect(area).toBeFocused();
      expect(await area.evaluate((el) => [el.selectionStart, el.scrollTop])).toEqual([0, 0]);
      await button(page, 'プレビューで確認').click();
      await page.locator('.u-preview li', { hasText: '日陰と水道' }).click();
      await expect(area).toBeFocused();
      expect(await area.evaluate((el) => el.value.slice(el.selectionStart).split('\n')[0])).toBe('- 日陰と水道');
    }
  });

  test(`${design}：36件から開いた機能へ戻り、0件から条件を1つだけ外す`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto(`utilities/?study=deep&design=${design}`);
    const target = page.locator('.u-tool[value=date-era]');
    await target.press('Enter');
    await expect(page.getByRole('heading', { name: '西暦・和暦変換' })).toBeFocused();
    await expect(page.locator('.u-main')).toContainText('架空の項目');
    await button(page, 'ツール集').press('Enter');
    await expect(target).toBeFocused();
    expect(await shown(target)).toBe(true);
    expect(await shown(page.getByRole('searchbox'))).toBe(true);
    await page.locator('[data-action=category][value=図形]').press('Enter');
    await page.getByRole('searchbox').fill('結合');
    await expect(page.locator('.u-count')).toContainText('0 件');
    await page.getByRole('button', { name: '分類を「すべて」にする（2件）' }).press('Enter');
    await expect(page.locator('.u-count')).toBeFocused();
    await expect(page.getByRole('searchbox')).toHaveValue('結合');
    await expect(page.locator('.u-tool strong')).toHaveText(['PDF結合', '表の結合']);
    // 絞り込みで一覧にない機能も、最近開いた機能から開き、そこへ戻れる。
    const recent = page.locator('.u-recent').getByRole('button', { name: '西暦・和暦変換' });
    await recent.click();
    await button(page, 'ツール集').click();
    await expect(recent).toBeFocused();
    await button(page, '条件をすべて解除').click();
    await expect(page.locator('.u-tool')).toHaveCount(36);
    await expect(page.getByRole('searchbox')).toHaveValue('');
  });
}

test('深掘り条件：標準条件の作業と分けて保ち、左右で同期し、共有URLに作業を含めない', async ({ page }) => {
  await page.goto('utilities/?screen=markdown&mode=compare&left=carbon&right=l-signage');
  const left = page.locator('.pane').first();
  const right = page.locator('.pane').last();
  await left.locator('textarea').fill('標準の原稿');
  await page.locator('[name=study]').selectOption('deep');
  expect(new URL(page.url()).search).toBe('?screen=markdown&study=deep&mode=compare&left=carbon&right=l-signage');
  await expect(left.locator('textarea')).toHaveValue(/運営手引き/);
  await right.locator('textarea').fill('# private\n本文');
  await expect(left.locator('.u-preview h4')).toHaveText('private');
  await page.locator('[name=study]').selectOption('');
  await expect(right.locator('textarea')).toHaveValue('標準の原稿');
  await button(page, '題材をリセット').click();
  await page.goBack();
  await expect(left.locator('textarea')).toHaveValue('# private\n本文');
  expect(page.url()).not.toContain('private');
  await selectScreen(page, 'pdf');
  await button(left, '変換を開始').click();
  await button(page, '題材をリセット').click();
  await page.waitForTimeout(1400);
  await expect(right.locator('.u-result')).toContainText('変換待ち');
  await button(right, '変換を開始').click();
  await expect(left.locator('.u-result')).toContainText('変換失敗');
  await button(right, '対象ページを変える').click();
  await expect(right.locator('[name=range]')).toBeFocused();
  await right.locator('[name=range]').selectOption('先頭のみ');
  await expect(left.locator('[name=range]')).toHaveValue('先頭のみ');
  await selectScreen(page, 'canvas');
  await expect(page.locator('[name=study]')).toBeDisabled();
  await expect(left.locator('.u-board button')).toHaveCount(3);
  await button(left, 'ツール集').click();
  await expect(left.locator('.u-tool')).toHaveCount(36);
  expect(await page.evaluate(() => [localStorage.length, sessionStorage.length])).toEqual([0, 0]);
});
