import { test as plain } from '@playwright/test';
import { expect, test } from './fixtures.mjs';

const URL_PATH = 'experiments/type-playground/';
const open = async (page) => {
  await page.goto(URL_PATH);
  await expect(page.locator('#save')).toBeEnabled();
};
const pick = (page, group, name) => page.locator(`#${group}`).getByText(name, { exact: true }).click();
/** 描き終えるまで待って、プレビューの画素の要約を返す。 */
const pixels = async (page) => {
  await expect(page.locator('#save')).toBeEnabled();
  return page.evaluate(async () => {
    const copy = new OffscreenCanvas(canvas.width, canvas.height).getContext('2d', { willReadFrequently: true });
    copy.drawImage(canvas, 0, 0);
    const { data } = copy.getImageData(0, 0, canvas.width, canvas.height);
    const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', data));
    return `${canvas.width}x${canvas.height} ${[...hash].map((v) => v.toString(16)).join('')}`;
  });
};

test('入口から開けて、外部へ通信せず、どの見本も書体を読み込んで表示する', async ({ page }) => {
  const hosts = new Set();
  page.on('request', (req) => hosts.add(new URL(req.url()).origin));
  await page.goto('');
  await page.getByRole('link', { name: '沖縄の書体と文様を試す →' }).click();
  await expect(page.locator('#save')).toBeEnabled();
  const samples = page.locator('#samples button');
  await expect(samples).toHaveCount(5);
  for (const sample of await samples.all()) {
    await sample.click();
    const own = await pixels(page);
    const before = await page.evaluate(() => [...new FormData(controls)].filter(([k]) => k !== 'font').join('|'));
    await pick(page, 'font', '一般の書体');
    await expect(page.locator('#status')).toBeEmpty();
    expect(await pixels(page)).not.toBe(own);
    expect(await page.evaluate(() => [...new FormData(controls)].filter(([k]) => k !== 'font').join('|')), '書体のほかは変わらない').toBe(before);
  }
  expect(await page.evaluate(() => [...document.fonts].map((f) => `${f.family.replaceAll('"', '')} ${f.status}`).sort()))
    .toEqual(['DL Hanablock Kana Plus loaded', 'DL Ryukyu Stencil Kana Plus loaded']);
  expect([...hosts]).toEqual([new URL(page.url()).origin]);
});

test('保存した PNG がプレビューと1画素も違わない', async ({ page }) => {
  await open(page);
  const names = { event: 'okinawa-type-poster-hana.png', cover: 'okinawa-type-slide-sten.png', banner: 'okinawa-type-banner-hana.png' };
  for (const [id, name] of Object.entries(names)) {
    await page.locator(`#samples button[value="${id}"]`).click();
    await pixels(page);
    const [download] = await Promise.all([page.waitForEvent('download'), page.locator('#save').click()]);
    expect(download.suggestedFilename()).toBe(name);
    const chunks = [];
    for await (const chunk of await download.createReadStream()) chunks.push(chunk);
    const different = await page.evaluate(async (base64) => {
      const image = new Image();
      image.src = `data:image/png;base64,${base64}`;
      await image.decode();
      const [a, b] = [image, canvas].map((source) => {
        const [w, h] = [source.naturalWidth ?? source.width, source.naturalHeight ?? source.height];
        const copy = new OffscreenCanvas(w, h).getContext('2d', { willReadFrequently: true });
        copy.drawImage(source, 0, 0);
        return copy.getImageData(0, 0, w, h).data;
      });
      return a.length === b.length ? a.reduce((n, v, i) => n + (v !== b[i]), 0) : -1;
    }, Buffer.concat(chunks).toString('base64'));
    expect(different).toBe(0);
  }
});

test('読み込みの途中は保存できず、最後に選んだものを描き終えてから保存できる', async ({ page }) => {
  await open(page);
  const [save, status] = [page.locator('#save'), page.locator('#status')];
  const hold = async (glob) => {
    let release;
    const gate = new Promise((resolve) => { release = resolve; });
    await page.route(glob, async (route) => {
      await gate;
      await route.continue();
    });
    return release;
  };
  const releaseFont = await hold('**/DLRyukyuStencilKanaPlus-Regular.ttf');
  const releaseBack = await hold('**/11-hokage.svg');

  // 書体を待つ間は保存できない
  const before = await pixels(page);
  await pick(page, 'font', '琉球ステンシル');
  await expect(save).toBeDisabled();
  await expect(status).toHaveText('読み込んでいます。');

  // 待つ間に別の書体へ替えると、そちらを描いた時点で保存できる。遅れて届いた書体では描き直さない
  await pick(page, 'font', '一般の書体');
  const general = await pixels(page);
  expect(general).not.toBe(before);
  await expect(status).toBeEmpty();
  const arrived = page.waitForResponse('**/DLRyukyuStencilKanaPlus-Regular.ttf');
  releaseFont();
  await (await arrived).finished();
  await expect.poll(() => page.evaluate(() => document.fonts.size)).toBe(2);
  expect(await pixels(page)).toBe(general);

  // 背景も同じ
  await pick(page, 'background', '帆の向こう');
  await expect(save).toBeDisabled();
  releaseBack();
  await expect(save).toBeEnabled();
  expect(await pixels(page)).not.toBe(general);
  await expect(page.locator('#canvas')).toHaveAttribute('aria-label', /書体は一般の書体、背景は帆の向こう/);
});

test('書体にない字、空、長すぎる文、HTML の記号を知らせて扱う', async ({ page }) => {
  await open(page);
  const status = page.locator('#status');
  await page.getByLabel('タイトル', { exact: true }).fill('オキナワの海');
  await expect(status).toContainText('「花ブロック」にない字：海。この字だけ、端末の一般の書体で表示しています。');
  for (const font of ['花ブロック', '琉球ステンシル']) {
    await pick(page, 'font', font);
    for (const title of ['ちゅらうみフェスティバル！', 'しまのカフェ・おみやげ', 'シーサーとハナブロック', 'ぱいなっぷるジュース', '『おきなわ』2027']) {
      await page.getByLabel('タイトル', { exact: true }).fill(title);
      await expect(page.locator('#canvas')).toHaveAttribute('aria-label', new RegExp(title));
      await expect(status).toBeEmpty();
    }
  }
  await page.getByLabel('タイトル', { exact: true }).fill('');
  await expect(status).toHaveText('タイトルが空です。');
  await page.getByLabel('タイトル', { exact: true }).fill('ア\n'.repeat(40));
  await expect(status).toContainText('枠に入りきりません');
  await page.getByLabel('タイトル', { exact: true }).fill('<img src=x onerror=alert(1)>');
  await expect(page.locator('#canvas')).toHaveAttribute('aria-label', /タイトル「<img src=x onerror=alert\(1\)>」/);
  await expect(page.locator('main img[src="x"]')).toHaveCount(0);
});

test('文字の範囲には、どの背景と配置でも絵や文様が重ならない', async ({ page }) => {
  await open(page);
  const dirty = await page.evaluate(async () => {
    const { BACKGROUNDS, LAYOUTS } = await import('./model.js');
    const { draw, loadArt } = await import('./render.js');
    const found = [];
    for (const [layout, l] of Object.entries(LAYOUTS)) {
      for (const [background, b] of Object.entries(BACKGROUNDS)) {
        const place = b.kind === 'tile' ? l.tile : (!b.kind && l.none) || l.open;
        for (const [icon, box] of [['shisa', place.text], ['none', place.plain ?? place.text]]) {
          const state = { title: '', sub: '', font: 'general', theme: 'umi', layout, background, icon };
          const target = document.createElement('canvas');
          draw(target, state, await loadArt(state), true);
          const { data } = target.getContext('2d').getImageData(...box);
          if (data.some((v, i) => v !== data[i % 4])) found.push(`${layout} ${background} ${icon}`);
        }
      }
    }
    return found;
  });
  expect(dirty).toEqual([]);
});

for (const width of [1440, 375]) {
  test(`幅${width}px：はみ出さず、キーボードだけで変更でき、移った欄が隠れない`, async ({ page }) => {
    await page.setViewportSize({ width, height: 812 });
    await open(page);
    for (const id of ['event', 'mixed']) {
      await page.locator(`#samples button[value="${id}"]`).click();
      await pixels(page);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    }
    const before = await pixels(page);
    await page.locator('#title').focus();
    await page.keyboard.press('Tab');
    await expect(page.locator('input[name="font"]:checked')).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('input[name="font"][value="general"]')).toBeChecked();
    await expect.poll(() => pixels(page)).not.toBe(before);
    for (let i = 0; i < 6; i += 1) {
      const covered = await page.evaluate(() => {
        const el = document.activeElement.closest('label') ?? document.activeElement;
        const r = el.getBoundingClientRect();
        const top = document.elementFromPoint(r.left + r.width / 2, r.top + 4);
        return !(top && el.contains(top));
      });
      expect(covered, await page.evaluate(() => document.activeElement.name || document.activeElement.textContent)).toBe(false);
      await page.keyboard.press('Tab');
    }
  });
}

test('MIT の背景を選んだときだけ、画像を配るときの条件を示す', async ({ page }) => {
  await open(page);
  await expect(page.locator('#mit')).toBeHidden();
  await pick(page, 'background', '帆の向こう');
  await expect(page.locator('#mit')).toBeVisible();
  const files = await page.evaluate(() => Promise.all([...document.querySelectorAll('a[href^="assets/"]')].map(async (a) => (await fetch(a.href)).ok)));
  expect(files).toEqual([true, true, true]);
});

plain('書体の読み込みに失敗したら、収録外とは別に知らせ、保存させない', async ({ page }) => {
  await page.route('**/*.ttf', (route) => route.abort());
  await page.goto(URL_PATH);
  await expect(page.locator('#status')).toContainText('「花ブロック」を読み込めませんでした');
  await expect(page.locator('#status')).not.toContainText('にない字');
  await expect(page.locator('#save')).toBeDisabled();
  await page.unroute('**/*.ttf');
  await pick(page, 'font', '花ブロック');
  await expect(page.locator('#save')).toBeEnabled();
  await expect(page.locator('#status')).toBeEmpty();
});
