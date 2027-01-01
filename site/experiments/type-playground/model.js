// 書体・背景・アイコン・配色・配置の定義と、文字の収録判定・行分け（DOM に依存しない）。

/** 一般の書体。名前を指定するだけで、ファイルは含まない。 */
export const GENERAL = "'BIZ UDPGothic', 'Hiragino Sans', 'Yu Gothic UI', 'Yu Gothic', Meiryo, 'Noto Sans JP', sans-serif";

const COVERS = 'ひらがな、カタカナ、A–Z、0–9、記号（、。・！？「」『』（）〜＆）。漢字と英小文字はありません';

export const FONTS = {
  hana: { label: '花ブロック', family: 'DL Hanablock Kana Plus', file: 'assets/fonts/DLHanablockKanaPlus-Regular.ttf', covers: COVERS },
  sten: { label: '琉球ステンシル', family: 'DL Ryukyu Stencil Kana Plus', file: 'assets/fonts/DLRyukyuStencilKanaPlus-Regular.ttf', covers: COVERS },
  general: { label: '一般の書体', covers: '端末にある日本語の書体（太字）' },
};

/** kind … tile：帯に敷き詰める文様、scene：上下の端に絵がある背景 */
export const BACKGROUNDS = {
  none: { label: '無地' },
  breeze: { label: '花ブロックの風', kind: 'tile', file: 'assets/patterns/breeze.svg', ratio: 1, colors: ['#d95b3e', '#fff7e4', '#f7b643'] },
  current: { label: '潮のうねり', kind: 'tile', file: 'assets/patterns/current.svg', ratio: 1.75, colors: ['#e2f4ed', '#176593', '#078584', '#53b7b6'] },
  blossom: { label: '紅型の花影', kind: 'tile', file: 'assets/patterns/blossom.svg', ratio: 1, large: true },
  akagawara: { label: '赤瓦の軒', kind: 'scene', file: 'assets/backgrounds/10-akagawara.svg', mit: true },
  hokage: { label: '帆の向こう', kind: 'scene', file: 'assets/backgrounds/11-hokage.svg', mit: true },
};

export const ICONS = {
  none: { label: 'なし' },
  shisa: { label: 'シーサー', file: 'assets/icons/shisa.svg' },
  'hana-block': { label: '花ブロック', file: 'assets/icons/hana-block.svg' },
  sabani: { label: 'サバニ（海）', file: 'assets/icons/sabani.svg' },
  hibiscus: { label: 'ハイビスカス', file: 'assets/icons/hibiscus.svg' },
  sanshin: { label: '三線', file: 'assets/icons/sanshin.svg' },
};

/** ground 地の色、ink タイトル、sub サブタイトル、accent アイコン。breeze・current は文様の色の置き換え先。 */
export const THEMES = {
  ai: { label: '藍', ground: '#153954', ink: '#fff7e4', sub: '#dbe7ec', accent: '#f7b643', breeze: ['#2a6d8a', '#fff7e4', '#f7b643'], current: ['#0e2a40', '#7fb3c4', '#53b7b6', '#fff7e4'] },
  umi: { label: '海', ground: '#eaf6f2', ink: '#123f5c', sub: '#2b5468', accent: '#06706f', breeze: ['#078584', '#fff7e4', '#f7b643'], current: ['#cfeae2', '#176593', '#078584', '#53b7b6'] },
  bingata: { label: '紅型', ground: '#f7b643', ink: '#153954', sub: '#153954', accent: '#9c2f17', breeze: ['#d95b3e', '#fff7e4', '#f7b643'], current: ['#fff7e4', '#d95b3e', '#153954', '#e59a2f'] },
  mono: { label: 'モノクロ', ground: '#ffffff', ink: '#1b1b1b', sub: '#444444', accent: '#1b1b1b', breeze: ['#1b1b1b', '#ffffff', '#bdbdbd'], current: ['#f1f1f1', '#1b1b1b', '#6b6b6b', '#ababab'], gray: true },
};

/**
 * 配置。文様（tile）は帯の中だけに置き、文字の範囲と重ねない。絵（scene）は上下の端に置く。
 * 矩形は [x, y, 幅, 高さ]、icon は [x, y, 一辺]。unit は文様1枚の高さ。plain はアイコンがないときの文字の範囲。
 * none は無地のときの置き方で、なければ open を使う。
 */
export const LAYOUTS = {
  poster: {
    label: 'ポスター（縦）', width: 1240, height: 1754, title: [230, 64], sub: [46, 30], gap: 52, align: 'top',
    tile: { band: [0, 0, 1240, 775], unit: 155, icon: [84, 645, 260], text: [84, 980, 1072, 690], plain: [84, 880, 1072, 790] },
    open: { icon: [84, 210, 280], text: [84, 580, 1072, 860], plain: [84, 300, 1072, 1140] },
  },
  slide: {
    label: 'スライド表紙（16:9）', width: 1920, height: 1080, title: [250, 60], sub: [46, 28], gap: 44, align: 'middle',
    tile: { band: [0, 0, 540, 1080], unit: 135, icon: [135, 405, 270], text: [640, 130, 1180, 820] },
    open: { icon: [150, 130, 190], text: [150, 350, 1620, 440], plain: [150, 150, 1620, 640] },
  },
  banner: {
    label: 'バナー（横長）', width: 1500, height: 500, title: [170, 44], sub: [32, 22], gap: 20, align: 'middle',
    tile: { band: [1100, 0, 400, 500], unit: 100, icon: [1200, 150, 200], text: [70, 40, 970, 420] },
    open: { icon: [1230, 80, 200], text: [70, 76, 1110, 216], plain: [70, 76, 1360, 216] },
    none: { icon: [1230, 150, 200], text: [70, 40, 1110, 420], plain: [70, 40, 1360, 420] },
  },
};

export const SAMPLES = [
  { id: 'event', label: '催しのポスター', title: 'ちゅらうみ\nフェスティバル！', sub: '3月6日（土）　海辺の広場\n架空の催しの見本です', font: 'hana', background: 'breeze', icon: 'shisa', theme: 'bingata', layout: 'poster' },
  { id: 'culture', label: '文化案内', title: 'しまの\nまつり', sub: '三線と踊りの夕べ\n架空の催しの見本です', font: 'sten', background: 'blossom', icon: 'sanshin', theme: 'ai', layout: 'poster' },
  { id: 'cover', label: 'スライド表紙', title: 'はなとみどり', sub: 'まちの緑化　活動報告（架空の資料の見本）', font: 'sten', background: 'akagawara', icon: 'hibiscus', theme: 'umi', layout: 'slide' },
  { id: 'banner', label: '観光のバナー', title: 'ブルーオーシャン', sub: '海のしごとを知る1週間（架空の企画の見本）', font: 'hana', background: 'current', icon: 'sabani', theme: 'umi', layout: 'banner' },
  { id: 'mixed', label: '書体にない字を試す', title: '沖縄のうみ、\n2027年の夏', sub: '漢字だけ、一般の書体で表示します', font: 'sten', background: 'hokage', icon: 'none', theme: 'umi', layout: 'slide' },
];

/** TTF の cmap から、収録している文字コードの集合を作る（Unicode の形式4・12）。 */
export function readCmap(buffer) {
  const view = new DataView(buffer);
  let table = 0;
  for (let i = 0; i < view.getUint16(4); i += 1) {
    if (view.getUint32(12 + i * 16) === 0x636d6170) table = view.getUint32(12 + i * 16 + 8);
  }
  if (!table) throw new Error('cmap がありません');
  const codes = new Set();
  for (let i = 0; i < view.getUint16(table + 2); i += 1) {
    const platform = view.getUint16(table + 4 + i * 8);
    const at = table + view.getUint32(table + 8 + i * 8);
    const format = view.getUint16(at);
    if (platform !== 0 && platform !== 3) continue;
    if (format === 12) {
      for (let g = 0; g < view.getUint32(at + 12); g += 1) {
        const [start, end] = [view.getUint32(at + 16 + g * 12), view.getUint32(at + 20 + g * 12)];
        for (let c = start; c <= end; c += 1) codes.add(c);
      }
    } else if (format === 4) {
      const size = view.getUint16(at + 6);
      for (let s = 0; s < size; s += 2) {
        const end = view.getUint16(at + 14 + s);
        const start = view.getUint16(at + 16 + size + s);
        const delta = view.getUint16(at + 16 + size * 2 + s);
        const offsetAt = at + 16 + size * 3 + s;
        const offset = view.getUint16(offsetAt);
        for (let c = start; c <= end && c !== 0xffff; c += 1) {
          const glyph = offset ? view.getUint16(offsetAt + offset + (c - start) * 2) : c;
          if (glyph && (glyph + delta) & 0xffff) codes.add(c);
        }
      }
    }
  }
  if (!codes.size) throw new Error('読み取れる cmap がありません');
  return codes;
}

/** 「か」と濁点が別々の文字になった入力も、合成済みの「が」にそろえる。 */
export const clean = (text) => text.normalize('NFC').replace(/\r\n?/g, '\n').replace(/\t/g, ' ');

/** 書体にない字（空白を除き、重複なし） */
export const missing = (text, codes) => [...new Set(clean(text).replace(/\s/g, ''))].filter((c) => !codes.has(c.codePointAt(0)));

// 行の先頭に置かない字と、行の末尾に置かない字
const NO_START = /^[、。，．・：；！？!?,.）」』】〉》〕)\]ー〜…‥ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮヵヶ々゛゜\u3099\u309a]/u;
const NO_END = /[（「『【〈《〔(\[]$/u;

/** 途中で改行しないまとまりに分ける。by は 'word'（語）か 'grapheme'（1字）。 */
function units(line, by) {
  const parts = globalThis.Intl?.Segmenter ? [...new Intl.Segmenter('ja', { granularity: by }).segment(line)].map((s) => s.segment) : [...line];
  const out = [];
  for (const part of parts) {
    if (out.length && (NO_START.test(part) || NO_END.test(out.at(-1)))) out[out.length - 1] += part;
    else out.push(part);
  }
  return out;
}

/** 行ごとに、途中で改行しないまとまりへ分けておく。 */
export const split = (text, by) => text.split('\n').map((line) => units(line, by));

/** 幅に収まるように行を分ける。measure はまとまり1つの幅。収まらないまとまりがあれば null。 */
export function wrap(rows, width, measure) {
  const lines = [];
  for (const row of rows) {
    let line = '';
    let used = 0;
    for (const unit of row) {
      if (line && used + measure(unit.trimEnd()) > width) {
        lines.push(line.trimEnd());
        line = '';
        used = 0;
      }
      const added = line ? unit : unit.trimStart();
      if (measure(added.trimEnd()) > width) return null;
      line += added;
      used += measure(added);
    }
    lines.push(line.trimEnd());
  }
  return lines;
}

export const LINE = 1.16;

/**
 * 枠に入る最大の文字の大きさと行を決める。語の途中で切るのは、大きさが半分より小さくなるときだけ。
 * 最小でも入らないときは、入る行だけを返し、hidden に残りの行数を入れる。
 * measure は、大きさ1のときの幅を返す関数。同じまとまりは1度しか測らない。
 */
export function fit(text, [width, height], [max, min], measure) {
  if (!text.trim()) return { size: 0, lines: [], hidden: 0 };
  const widths = new Map();
  const once = (unit) => {
    if (!widths.has(unit)) widths.set(unit, measure(unit));
    return widths.get(unit);
  };
  const rows = { word: split(text, 'word'), grapheme: split(text, 'grapheme') };
  for (const [ways, smallest] of [[['word'], Math.max(min, max / 2)], [['word', 'grapheme'], min]]) {
    for (let size = max; size >= smallest; size -= 2) {
      if (rows.word.length * size * LINE > height) continue;
      for (const by of ways) {
        const lines = wrap(rows[by], width / size, once);
        if (lines && lines.length * size * LINE <= height) return { size, lines, hidden: 0 };
      }
    }
  }
  const all = wrap(rows.grapheme, width / min, once) ?? [];
  const room = Math.floor(height / (min * LINE));
  return { size: min, lines: all.slice(0, room), hidden: Math.max(all.length - room, all.length ? 0 : 1) };
}

const gray = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
  return `#${Math.round(r * 0.299 + g * 0.587 + b * 0.114).toString(16).padStart(2, '0').repeat(3)}`;
};

/** SVG の色だけを配色に合わせる。図形は変えない。 */
export function recolor(svg, id, theme) {
  const { kind, colors } = BACKGROUNDS[id];
  const to = Object.fromEntries((colors ?? []).map((c, i) => [c, theme[id][i]]));
  const change = (c) => to[c.toLowerCase()] ?? (theme.gray ? gray(c) : c);
  let out = svg.replace(/#[0-9a-f]{6}\b/gi, change);
  if (kind === 'scene') out = out.replace(/(<g id="ground">[\s\S]*?fill=")[^"]+/, `$1${theme.ground}`);
  return out;
}
