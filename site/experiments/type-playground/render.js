// プレビューと PNG 保存に共通の描画。同じ Canvas に1回だけ描くので、両者は一致する。
import { BACKGROUNDS, FONTS, GENERAL, ICONS, LAYOUTS, LINE, THEMES, clean, fit, readCmap, recolor } from './model.js';

const cache = new Map();

/** 1度だけ読み込む。失敗したら次に選んだときに読み直す。 */
function once(key, load) {
  if (!cache.has(key)) {
    cache.set(key, load().catch((error) => {
      cache.delete(key);
      throw error;
    }));
  }
  return cache.get(key);
}

async function get(file) {
  const response = await fetch(new URL(file, import.meta.url));
  if (!response.ok) throw new Error(`${file}: ${response.status}`);
  return response;
}

/** 書体を読み込み、収録している字の集合を返す。 */
export const loadFont = (id) => once(`font:${id}`, async () => {
  const { family, file } = FONTS[id];
  const buffer = await (await get(file)).arrayBuffer();
  const codes = readCmap(buffer);
  // 太さの範囲を全部受け持たせ、ブラウザが字を太らせないようにする
  document.fonts.add(await new FontFace(family, buffer, { weight: '100 900' }).load());
  return codes;
});

const loadText = (file) => once(`text:${file}`, async () => (await get(file)).text());

const loadImage = (key, svg) => once(`image:${key}`, async () => {
  const image = new Image();
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  await image.decode();
  return image;
});

/** 選択に必要な画像をそろえる。 */
export async function loadArt({ background, icon, theme }) {
  const t = THEMES[theme];
  const [back, mark] = await Promise.all([
    background === 'none' ? null : loadText(BACKGROUNDS[background].file).then((svg) => loadImage(`${background}:${theme}`, recolor(svg, background, t))),
    icon === 'none' ? null : loadText(ICONS[icon].file).then((svg) => loadImage(`${icon}:${theme}`, svg.replace('currentColor', t.accent))),
  ]);
  return { back, mark };
}

function drawTile(ctx, image, { band: [x, y, w, h], unit }, { ratio, large }) {
  const tile = document.createElement('canvas');
  tile.height = unit * (large ? 2 : 1);
  tile.width = Math.round(tile.height * ratio);
  tile.getContext('2d').drawImage(image, 0, 0, tile.width, tile.height);
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = ctx.createPattern(tile, 'repeat');
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

/** 16:9 の背景を上下に分け、それぞれを端に寄せる。中央は無地なので、比率の違う紙面でもつながる。 */
function drawScene(ctx, image, width, height) {
  const scale = width / 1920;
  const half = Math.min(540, height / 2 / scale);
  ctx.drawImage(image, 0, 0, 1920, half, 0, 0, width, half * scale);
  ctx.drawImage(image, 0, 1080 - half, 1920, half, 0, height - half * scale, width, half * scale);
}

/** 描いて、枠に入らなかった行数を返す。fontReady が false なら、全部を一般の書体で描く。 */
export function draw(canvas, state, { back, mark }, fontReady) {
  const layout = LAYOUTS[state.layout];
  const theme = THEMES[state.theme];
  const background = BACKGROUNDS[state.background];
  const isTile = background.kind === 'tile';
  const place = isTile ? layout.tile : (!background.kind && layout.none) || layout.open;
  canvas.width = layout.width;
  canvas.height = layout.height;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = theme.ground;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  if (isTile) drawTile(ctx, back, place, background);
  else if (back) drawScene(ctx, back, canvas.width, canvas.height);

  if (mark) {
    const [x, y, size] = place.icon;
    const inset = isTile ? size * 0.14 : 0; // 文様の上では、地の色の四角に載せる
    if (isTile) {
      ctx.fillStyle = theme.ground;
      ctx.fillRect(x, y, size, size);
    }
    ctx.drawImage(mark, x + inset, y + inset, size - inset * 2, size - inset * 2);
  }

  const [x, top, width, height] = (!mark && place.plain) || place.text;
  const family = state.font !== 'general' && fontReady ? `'${FONTS[state.font].family}', ${GENERAL}` : GENERAL;
  const fonts = { title: (size) => `700 ${size}px ${family}`, sub: (size) => `500 ${size}px ${GENERAL}` };
  const measure = (kind) => (text) => {
    ctx.font = fonts[kind](200);
    return ctx.measureText(text).width / 200;
  };
  const sub = fit(clean(state.sub), [width, height * 0.4], layout.sub, measure('sub'));
  const subHeight = sub.lines.length * sub.size * 1.5;
  const gap = subHeight ? layout.gap : 0;
  const title = fit(clean(state.title), [width, height - subHeight - gap], layout.title, measure('title'));
  const titleHeight = title.lines.length * title.size * LINE;
  let y = top + (layout.align === 'middle' ? (height - titleHeight - (titleHeight ? gap : 0) - subHeight) / 2 : 0);

  const lines = (kind, { size, lines: rows }, color, step) => {
    ctx.font = fonts[kind](size);
    ctx.fillStyle = color;
    rows.forEach((row, i) => ctx.fillText(row, x, y + size * (0.86 + (step - 1) / 2) + i * size * step));
    y += rows.length * size * step;
  };
  lines('title', title, theme.ink, LINE);
  if (titleHeight) y += gap;
  lines('sub', sub, theme.sub, 1.5);
  return { title: title.hidden, sub: sub.hidden };
}
