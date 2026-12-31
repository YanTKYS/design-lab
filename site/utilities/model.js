import { readComparison, writeComparison } from '../assets/js/comparison.js';
import { longText, withSamples } from './deep.js';

export const designs = [
  ['j-risograph', '二色刷り', '番号と罫線で区切る紙面。ピンクの版で選択を示します。'],
  ['carbon', 'IBM Carbon', '短い行と少ない余白で、一覧性と反復操作を優先します。'],
  ['material3', 'Material 3', '丸い操作部と面のまとまりで、押せる範囲を広く取ります。'],
  ['k-shoreline', '汀線', '淡い緑の境界をたどって、条件から作業へ進みます。'],
  ['l-signage', '標示盤', '暗い盤面に、現在の選択と主操作を琥珀で示します。'],
];
const ids = designs.map(([id]) => id);

export const tools = [
  ['pdf', 'PDF変換', 'PDF', 'ページを画像に変換（模擬）'],
  ['markdown', 'Markdownエディタ', '文章', '原稿を編集して仕上がりを確認'],
  ['canvas', '図形キャンバス', '図形', '図形を並べて構成を検討'],
  ['count', '文字数カウント', '文章', '文字数と行数を確認'],
  ['unique', '重複行の削除', '文章', '最初に現れた行だけを残す'],
  ['upper', '大文字変換', '文章', '英字を大文字に変換'],
];
export const screens = [['tools', 'ツール集'], ...tools.slice(0, 3)];
export const manyTools = withSamples(tools);
/** 条件を変えて比べられる題材。図形キャンバスは標準のみ。 */
export const hasDeep = (screen) => screen !== 'canvas';
export const files = [
  { name: '海辺の観察ノート.pdf', pages: 3, size: '2.4 MB' },
  { name: '散策マップ.pdf', pages: 2, size: '1.8 MB' },
];

export function readSettings(search) {
  const p = new URLSearchParams(search);
  const screen = screens.find(([id]) => id === p.get('screen'))?.[0] ?? 'tools';
  const study = p.get('study') === 'deep' ? 'deep' : '';
  const minis = (study ? manyTools : tools).filter(([id]) => !screens.some(([key]) => key === id));
  const mini = screen === 'tools' && minis.some(([id]) => id === p.get('tool')) ? p.get('tool') : '';
  return { screen, mini, study, ...readComparison(p, ids) };
}

export function shareUrl(settings) {
  const p = new URLSearchParams({ screen: settings.screen });
  if (settings.mini) p.set('tool', settings.mini);
  if (settings.study) p.set('study', settings.study);
  writeComparison(p, settings);
  return `?${p}`;
}

export function createWork() {
  return {
    tools: { query: '', category: 'すべて', text: 'Shore\nWave\nShore' },
    pdf: { file: '0', format: 'PNG', range: '全ページ', stage: 'ready' },
    markdown: {
      text: '# 海辺の観察ノート\n\n朝の砂浜で、**潮の満ち引き**を記録する。\n\n## 持ちもの\n- 方眼ノート\n- 鉛筆とメジャー\n- 水筒\n\n## 観察のポイント\n波が引いたあと、砂に残る模様を描きとめよう。',
    },
    canvas: {
      shapes: [
        { kind: '長方形', label: '受付', tone: '青', cell: 4 },
        { kind: '楕円', label: '確認', tone: '赤', cell: 5 },
        { kind: '長方形', label: '完了', tone: '緑', cell: 6 },
      ],
      selected: 0,
    },
  };
}

/** 深掘り条件の作業データ。標準条件とは別に持ち、切り替えても互いの作業を失わない。 */
export function createDeepWork() {
  return {
    tools: { ...createWork().tools, recent: [] },
    pdf: { file: '1', format: 'PNG', range: '全ページ', quality: '高精細', stage: 'ready', log: [] },
    markdown: { text: longText, line: 0, view: 'source', outlineOpen: false },
  };
}

export function filterTools({ query, category }, list = tools) {
  const normalize = (s) => s.normalize('NFKC').toLowerCase();
  const words = normalize(query).trim().split(/\s+/);
  return list.filter(([id, name, group, hint]) =>
    (category === 'すべて' || category === group)
    && words.every((word) => normalize([id, name, group, hint].join(' ')).includes(word)));
}

export function miniResult({ mini, text }) {
  if (mini === 'unique') return [...new Set(text.split('\n'))].join('\n');
  if (mini === 'upper') return text.toUpperCase();
  return `${[...text].length} 文字 / ${text ? text.split('\n').length : 0} 行`;
}

// 4列×3行。移動先が埋まっていれば入れ替え、枠外には出さない。
export function moveShape({ shapes, selected }, direction) {
  const current = shapes[selected];
  const cell = current.cell;
  const next = cell + { left: -1, right: 1, up: -4, down: 4 }[direction];
  if (next < 0 || next >= 12 || (direction === 'left' && cell % 4 === 0)
    || (direction === 'right' && cell % 4 === 3)) return 'これ以上移動できません';
  const other = shapes.find((shape) => shape.cell === next);
  if (other) other.cell = cell;
  current.cell = next;
  return `${Math.floor(next / 4) + 1}行 ${next % 4 + 1}列に移動しました`;
}

export function addShape(board, kind) {
  const cell = [7, 0, 1, 2, 3, 8, 9, 10, 11, 4, 5, 6].find((i) => !board.shapes.some((s) => s.cell === i));
  if (cell == null) return;
  board.selected = board.shapes.length;
  board.shapes.push({ kind, cell, tone: '青', label: `図形${board.selected + 1}` });
}
