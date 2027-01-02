import { expect, test } from './fixtures.mjs';

const PAGES = [
  ['compare/', '業務画面の比較', '業務画面'],
  ['utilities/', 'ユーティリティ比較', 'ユーティリティ'],
  ['slides/', 'スライド比較', 'スライド'],
  ['experiments/type-playground/', '沖縄の書体と文様を試す', '書体と文様'],
  ['experiments/design-preference/', 'デザインの好みを探る', 'デザインの好み'],
  ['experiments/chart-hatching/', '白黒でも読める図表を試す', '図表の模様'],
  ['experiments/block-shadow/', '花ブロックの光と影', '花ブロックの光と影'],
];
const siteNav = (page) => page.getByRole('navigation', { name: 'Design Lab 内の移動' });
const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);

test('トップ：7つの入口をキーボードでたどれ、図版が表示され、狭い幅でもはみ出さない', async ({ page }) => {
  await page.goto('');
  await expect(page).toHaveTitle(/^Design Lab/);
  for (const [path, name] of PAGES) {
    await page.keyboard.press('Tab');
    const link = page.getByRole('link', { name, exact: true });
    await expect(link).toBeFocused();
    await expect(link).toHaveAttribute('href', path);
    expect(await link.evaluate((el) => getComputedStyle(el, '::after').outlineStyle)).toBe('solid');
  }
  expect(await page.locator('.entry img').evaluateAll((list) => list.every((img) => img.complete && img.naturalWidth > 0))).toBe(true);
  for (const width of [1440, 768, 375, 320]) {
    await page.setViewportSize({ width, height: 800 });
    expect(await overflow(page), `${width}px`).toBeLessThanOrEqual(0);
  }
  for (const name of ['LICENSE', 'THIRD_PARTY_NOTICES']) {
    const href = await page.getByRole('link', { name, exact: true }).getAttribute('href');
    expect((await page.request.get(href)).ok(), href).toBe(true);
  }
});

for (const [path, name, label] of PAGES) {
  test(`${name}：トップと往復でき、ほかの主要ページへ直接移れる`, async ({ page, baseURL }) => {
    await page.goto('');
    await page.locator('.entry').filter({ hasText: name }).locator('img').click({ force: true }); // 図版もリンクの範囲（リンクが図版を覆う）
    await expect(page).toHaveURL((url) => url.href.startsWith(`${baseURL}${path}`));
    const nav = siteNav(page);
    await expect(nav.locator('[aria-current=page]')).toHaveText(label);
    const links = await nav.getByRole('link').evaluateAll((list) => list.map((a) => a.href));
    expect(links).toEqual([baseURL, ...PAGES.filter((p) => p[0] !== path).map((p) => baseURL + p[0])]);

    for (const width of [1440, 1280, 1024, 375]) {
      await page.setViewportSize({ width, height: 800 });
      expect(await overflow(page), `${width}px`).toBeLessThanOrEqual(0);
      const box = await nav.boundingBox();
      expect(box.height, `${width}px では1行に収まる`).toBeLessThan(40);
    }
    await nav.getByRole('link').first().focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(baseURL);
    await expect(page.getByRole('heading', { level: 1, name: 'Design Lab' })).toBeVisible();
  });
}

const SHARED = [
  ['?design=govuk', '?design=govuk'],
  ['?screen=form&design=astryx', '?screen=form&design=astryx'],
  ['?screen=dashboard&mode=compare&left=astryx&right=dads&period=q2&dept=%E5%B8%82%E6%B0%91%E8%AA%B2&width=1024', null],
  ['?mode=compare&left=uswds&right=fluent&width=1024&q=%E4%BF%9D%E8%82%B2&status=reviewing&sort=id&order=desc&detail=2026-01016', null],
  ['?design=carbon&q=%E4%BF%9D%E8%82%B2+%E7%94%B3%E8%BE%BC', null],
  ['?design=dads&lperiod=q2&ldept=%E5%B8%82%E6%B0%91%E8%AA%B2&lgroup=pending', null],
  // 単独の項目、無効な値、空の値、関係のないパラメータの扱いは、移動先の解析に任せる
  ['?q=%E9%81%93%E8%B7%AF', '?design=dads&q=%E9%81%93%E8%B7%AF'],
  ['?design=unknown&width=99', '?design=dads'],
  ['?screen=', '?design=dads'],
  ['?utm_source=mail&design=carbon', '?design=carbon'],
];

test('旧共有URL：index.html の有無によらず、比較ページで直接開いたときと同じ状態を復元する', async ({ page, baseURL }) => {
  for (const [search, expected] of SHARED) {
    await page.goto(`compare/${search}`);
    await expect(page.locator('#lab-panes .pane').first()).toBeVisible();
    const direct = page.url();
    const shown = await page.locator('#lab-panes').innerText();
    if (expected) expect(new URL(direct).search).toBe(expected);
    for (const entry of ['', 'index.html']) {
      await page.goto(`${entry}${search}`);
      await expect(page, entry + search).toHaveURL(direct);
      await expect(page.locator('#lab-panes .pane').first()).toBeVisible();
      expect(await page.locator('#lab-panes').innerText()).toBe(shown);
    }
  }
  expect(baseURL).toContain('/design-lab/');
});

test('旧共有URL：検索語・詳細・左右のデザインが画面に戻り、戻る操作で転送を繰り返さない', async ({ page, baseURL }) => {
  await page.goto('');
  await page.goto('?mode=compare&left=uswds&right=fluent&q=%E4%BF%9D%E8%82%B2&status=reviewing&detail=2026-01016#lab-panes');
  await expect(page).toHaveURL((url) => url.pathname === '/design-lab/compare/' && url.hash === '#lab-panes');
  const panes = page.locator('.pane:visible');
  await expect(panes).toHaveCount(2);
  await expect(panes.first()).toHaveAttribute('data-design', 'uswds');
  await expect(panes.last()).toHaveAttribute('data-design', 'fluent');
  await expect(panes.first()).toContainText('2026-01016');
  await expect(panes.last().locator('[data-bind=keyword]')).toHaveValue('保育');

  await page.locator('#lab-screen').selectOption('dashboard');
  await expect(page).toHaveURL(/screen=dashboard/);
  await page.goBack();
  await expect(page.locator('#lab-screen')).toHaveValue('list');
  await page.goBack();
  await expect(page).toHaveURL(baseURL);
  await page.goForward();
  await expect(panes.last().locator('[data-bind=keyword]')).toHaveValue('保育');
});

test('比較と関係のないパラメータやハッシュだけなら、トップを表示する', async ({ page, baseURL }) => {
  for (const search of ['?utm_source=mail&utm_medium=email', '?fbclid=x&ref=design', '?', '#lab', '?Design=dads']) {
    await page.goto(search || './');
    await expect(page.getByRole('heading', { level: 1, name: 'Design Lab' })).toBeVisible();
    expect(new URL(page.url()).pathname).toBe(new URL(baseURL).pathname);
  }
});

for (const [name, path, ready] of [['デザインの好み', 'design-preference', '.pick'], ['図表の模様', 'chart-hatching', '#fills svg'], ['光と影', 'block-shadow', '.floor .light']]) {
  test(`${name}：単体のHTMLとして開いたときは、行き先のない移動リンクを出さない`, async ({ page }) => {
    const file = new URL(`../../site/experiments/${path}/index.html`, import.meta.url);
    await page.goto(file.href);
    await expect(page.locator(ready).first()).toBeVisible();
    await expect(siteNav(page)).toBeHidden();
    // 別の場所に1ファイルだけ置いた場合
    await page.route('**/elsewhere/page.html', (route) => route.fulfill({ path: file.pathname, contentType: 'text/html' }));
    await page.goto('elsewhere/page.html');
    await expect(page.locator(ready).first()).toBeVisible();
    await expect(siteNav(page)).toBeHidden();
  });
}
