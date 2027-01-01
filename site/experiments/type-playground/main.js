import { BACKGROUNDS, FONTS, ICONS, LAYOUTS, SAMPLES, THEMES, missing } from './model.js';
import { draw, loadArt, loadFont } from './render.js';

const $ = (id) => document.getElementById(id);
const canvas = $('canvas');
const save = $('save');
const choices = { font: FONTS, layout: LAYOUTS, theme: THEMES, background: BACKGROUNDS, icon: ICONS };
const pick = ({ title, sub, font, background, icon, theme, layout }) => ({ title, sub, font, background, icon, theme, layout });
const state = pick(SAMPLES[0]);

const element = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};

/** 選択肢の前に置く小さな見本 */
function swatch(group, key) {
  const item = choices[group][key];
  if (group === 'theme') {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', 39);
    svg.setAttribute('height', 20);
    svg.setAttribute('aria-hidden', 'true');
    [item.ground, item.ink, item.accent].forEach((color, i) => {
      const rect = document.createElementNS(ns, 'rect');
      for (const [name, value] of Object.entries({ x: i * 13 + 0.5, y: 0.5, width: 12, height: 19, fill: color, stroke: '#767676' })) rect.setAttribute(name, value);
      svg.append(rect);
    });
    return [svg];
  }
  if (group === 'font' || !item.file) return [];
  return [element('img', { src: new URL(item.file, import.meta.url).href, alt: '', className: item.kind === 'scene' ? 'is-wide' : '' })];
}

for (const [group, items] of Object.entries(choices)) {
  for (const [value, item] of Object.entries(items)) {
    $(group).append(element('label', {}, element('input', { type: 'radio', name: group, value }), ...swatch(group, value), item.label));
  }
}
for (const sample of SAMPLES) {
  $('samples').append(element('button', { type: 'button', value: sample.id }, sample.label));
}

/** 状態を入力欄と選択肢に映す */
function show() {
  $('title').value = state.title;
  $('sub').value = state.sub;
  for (const group of Object.keys(choices)) document.querySelector(`input[name="${group}"][value="${state[group]}"]`).checked = true;
}

function report(messages) {
  const next = messages.map(([kind, text]) => `${kind}${text}`).join('\n');
  if ($('status').dataset.text === next) return; // 同じ内容を読み上げ直さない
  $('status').dataset.text = next;
  $('status').replaceChildren(...messages.map(([kind, text]) => {
    const p = element('p', { textContent: text });
    p.dataset.kind = kind;
    return p;
  }));
}

let turn = 0;
let waiting;
let ready = false;

async function update() {
  const mine = (turn += 1);
  ready = false;
  save.disabled = true; // 描き終えるまで、前の画像を保存させない
  clearTimeout(waiting);
  waiting = setTimeout(() => report([['wait', '読み込んでいます。']]), 300); // すぐ終わるときは出さない
  const now = { ...state };
  const { width, height, label: layoutName } = LAYOUTS[now.layout];
  const font = FONTS[now.font];
  $('covers').textContent = `表示できる字：${font.covers}`;
  $('size').textContent = `${width} × ${height}px`;
  $('mit').hidden = !BACKGROUNDS[now.background].mit;

  const [codes, art] = await Promise.allSettled([now.font === 'general' ? null : loadFont(now.font), loadArt(now)]);
  if (mine !== turn) return; // 待つ間に別の変更があった
  clearTimeout(waiting);

  const messages = [];
  const fontFailed = codes.status === 'rejected';
  const artFailed = art.status === 'rejected';
  const hidden = draw(canvas, artFailed ? { ...now, background: 'none', icon: 'none' } : now, artFailed ? {} : art.value, !fontFailed);
  if (fontFailed) messages.push(['error', `「${font.label}」を読み込めませんでした。タイトル全体を一般の書体で表示しています。書体を選び直すと、もう一度読み込みます。`]);
  if (artFailed) messages.push(['error', '背景かアイコンを読み込めませんでした。無地で表示しています。選び直すと、もう一度読み込みます。']);
  if (now.font !== 'general' && !fontFailed) {
    const lacks = missing(now.title, codes.value);
    if (lacks.length) messages.push(['warn', `「${font.label}」にない字：${lacks.slice(0, 20).join(' ')}${lacks.length > 20 ? ` ほか${lacks.length - 20}字` : ''}。この字だけ、端末の一般の書体で表示しています。`]);
  }
  if (!now.title.trim()) messages.push(['warn', 'タイトルが空です。']);
  for (const [key, name] of [['title', 'タイトル'], ['sub', 'サブタイトル']]) {
    if (hidden[key]) messages.push(['warn', `${name}が長く、枠に入りきりません。最後の${hidden[key]}行を表示していません。`]);
  }
  report(messages);
  canvas.setAttribute('aria-label', `プレビュー：${layoutName}。タイトル「${now.title.trim() || 'なし'}」、書体は${fontFailed ? '一般の書体' : font.label}、背景は${BACKGROUNDS[now.background].label}、アイコンは${ICONS[now.icon].label}、配色は${THEMES[now.theme].label}`);
  // 書体や素材が欠けた状態の画像は保存させない
  ready = !fontFailed && !artFailed;
  save.disabled = !ready;
}

$('controls').addEventListener('submit', (event) => event.preventDefault());
$('controls').addEventListener('input', ({ target }) => {
  if (!(target.name in state)) return;
  state[target.name] = target.value;
  update();
});
// 読み込みに失敗した選択肢は、同じものを押し直しても読み直す
$('controls').addEventListener('click', ({ target }) => {
  if (target.type === 'radio' && target.checked && state[target.name] === target.value && !ready) update();
});
$('samples').addEventListener('click', ({ target }) => {
  const sample = SAMPLES.find((s) => s.id === target.value);
  if (!sample) return;
  Object.assign(state, pick(sample));
  show();
  update();
});

save.addEventListener('click', () => {
  if (!ready) return; // 読み込みの途中では保存しない
  const name = `okinawa-type-${state.layout}-${state.font}.png`;
  canvas.toBlob((blob) => {
    if (!blob) {
      report([['error', '画像を作れませんでした。ページを読み込み直してください。']]);
      return;
    }
    const link = element('a', { href: URL.createObjectURL(blob), download: name });
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 10000);
  }, 'image/png');
});

show();
update();
