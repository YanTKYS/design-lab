import { expect, test } from './fixtures.mjs';

const url = 'experiments/design-preference/';
const json = async page => JSON.parse(await page.locator('#results textarea').last().inputValue());
const markdown = page => page.locator('#results textarea').first().inputValue();

async function inspect(page) {
  await page.locator('#end').click();
  const data = await json(page);
  await page.locator('#back').click();
  return data;
}

test('各周の提示順・端点・判定と全体の不一致が出力に残る', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 860 });
  const requests = [];
  page.on('request', req => requests.push(req.url()));
  await page.goto(url);
  await page.locator('#purpose').fill('研修の受付');
  await page.getByRole('button', { name: '緑', exact: true }).click();
  const first = { density: 0.5, hierarchy: 2.2, edge: 'line', corner: 20, accent: 'text' };
  const second = { density: 1, hierarchy: 1.8, edge: 'both', corner: 20, accent: 'stripe' };
  const history = [];
  for (let i = 0; i < 10; i++) {
    const data = await inspect(page);
    const { attr, pass, shown } = data.choices[i];
    const levels = data.values[attr];
    const expected = attr === 'edge' ? levels : pass === 1 ? [levels[0], levels[2], levels[4]]
      : first[attr] === levels[0] ? levels.slice(0, 3) : levels.slice(-3);
    expect([...shown].sort()).toEqual([...expected].sort());
    const samples = page.locator('.samples');
    await expect(samples).toHaveCount(shown.length);
    expect(await samples.evaluateAll(nodes => nodes.every(n => n.innerHTML === nodes[0].innerHTML))).toBe(true);
    if (attr === 'density') {
      expect(await samples.evaluateAll(nodes => nodes.map(n => parseFloat(n.style.getPropertyValue('--pad'))))).toEqual(shown);
    }
    if (attr === 'edge') {
      expect(await samples.evaluateAll(nodes => nodes.map(n => n.dataset.edge))).toEqual(shown);
      expect(new Set(await samples.evaluateAll(nodes => nodes.map(n => n.offsetTop))).size).toBe(1);
    }
    const picked = (pass === 1 ? first : second)[attr];
    history.push({ pass, attr, picked, shown });
    await page.locator('.pick').nth(shown.indexOf(picked)).click();
  }
  const overall = (await inspect(page)).choices[10];
  expect(overall.shown.flat().sort()).toEqual(['final', 'first', 'initial']);
  await page.locator('.pick').nth(overall.shown.findIndex(names => names.includes('first'))).click();
  const data = await json(page);
  expect(data).toMatchObject({
    version: 1, completed: true, purpose: '研修の受付', hue: { direct: '緑' },
    stages: { first, final: second }, overall: 'mismatch',
    preferences: {
      density: { status: 'conflict' }, hierarchy: { status: 'leaning' },
      edge: { status: 'conflict' }, corner: { status: 'stable' }, accent: { status: 'conflict' },
    },
  });
  expect(data.choices).toEqual([...history, { ...overall, picked: ['first'] }]);
  const md = await markdown(page);
  for (const line of ['研修の受付', '緑系', '不一致。最終状態以外', '選択：1周目', '角丸：面やボタン',
    '文字階層（本文の2.2倍 → 本文の1.8倍）', '輪郭（細い線 → 線と地色の組み合わせ）：不一致',
    '密度（本文の0.5倍 → 本文の1倍）：不一致']) expect(md).toContain(line);
  await page.locator('#back').click();
  await page.locator('.pick').nth(overall.shown.findIndex(names => names.includes('final'))).click();
  expect((await json(page)).overall).toBe('match');
  expect(await markdown(page)).toContain('最終状態を含む案');
  expect(requests).toEqual([page.url()]);
});

test('狭幅のキーボード操作、戻る、保留と未回答、同一状態の統合', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(url);
  const start = await inspect(page);
  await expect(page.locator('#title')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('#purpose')).toBeFocused();
  await page.locator('.pick').first().focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#title')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('.pick').first()).toBeFocused();
  await page.locator('#back').click();
  expect((await inspect(page)).choices).toEqual(start.choices);
  await page.locator('#any').click();
  await page.locator('#none').click();
  await page.locator('#end').click();
  const partial = await json(page);
  expect(partial).toMatchObject({
    completed: false, overall: 'unanswered', hue: { direct: null },
    stages: { first: null, final: null }, current: start.stages.initial,
    preferences: {
      density: { first: 'any', second: null, status: 'open' },
      hierarchy: { first: 'none', second: null, status: 'rejected' },
      edge: { first: null, second: null, status: 'unanswered' },
    },
  });
  expect(partial.choices[2].shown).toHaveLength(4);
  expect(partial.choices[3].shown).toEqual([]);
  expect(await markdown(page)).toContain('どれも合わない → 未回答');
  await page.locator('#back').click();
  expect(new Set(await page.locator('.option').evaluateAll(nodes => nodes.map(n => n.offsetTop))).size).toBe(4);
  for (let i = 2; i < 10; i++) {
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
    await page.locator('#any').click();
  }
  await expect(page.locator('.pick')).toHaveCount(1);
  await page.locator('.pick').click();
  expect((await json(page)).overall).toBe('identical');
  expect((await json(page)).choices[10].picked).toEqual(['initial', 'first', 'final']);
  expect(await markdown(page)).toContain('優劣は不明');
  await page.locator('#back').click();
  await page.locator('#none').click();
  expect((await json(page)).overall).toBe('none');
});

test('file:// でも両形式の手動コピーとダウンロードができる', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
  await page.goto(new URL('../../site/' + url + 'index.html', import.meta.url).href);
  await page.locator('#end').click();
  for (const [i, ext] of ['md', 'json'].entries()) {
    const panel = page.locator('.panel').nth(i);
    const area = panel.locator('textarea');
    const content = await area.inputValue();
    await panel.locator('.copy').click();
    await expect(area).toBeFocused();
    expect(await area.evaluate(el => el.value.slice(el.selectionStart, el.selectionEnd))).toBe(content);
    const [download] = await Promise.all([page.waitForEvent('download'), panel.locator('.download').click()]);
    expect(download.suggestedFilename()).toBe('design-preference.' + ext);
    const chunks = [];
    for await (const chunk of await download.createReadStream()) chunks.push(chunk);
    expect(Buffer.concat(chunks).toString()).toBe(content);
  }
});

test('固定パレットは白文字・白地・見本の地色と4.5:1以上', async ({ page }) => {
  await page.goto(url);
  const luminance = rgb => {
    const [r, g, b] = rgb.match(/\d+/g).map(n => n / 255)
      .map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const colors = await page.locator('#palette button').evaluateAll(nodes => nodes.map(n => getComputedStyle(n).backgroundColor));
  expect(colors).toHaveLength(8);
  await page.locator('#any').click();
  await page.locator('#any').click();
  const fill = await page.locator('[data-edge=fill] .sheet').first().evaluate(n => getComputedStyle(n).backgroundColor);
  for (const color of colors) {
    for (const background of ['rgb(255,255,255)', fill]) {
      expect((luminance(background) + 0.05) / (luminance(color) + 0.05)).toBeGreaterThanOrEqual(4.5);
    }
  }
});
