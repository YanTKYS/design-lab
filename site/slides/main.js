// decks/<id>.html（markdownutil の「HTML出力」）からスライドを取り出し、場面と案で絞って並べる。
// 各案の CSS が互いに影響しないよう、1枚ずつ Shadow DOM に入れる。

const NOTES = {
  gian: '罫線で項目をそろえ、紙で読み返せる密度にする',
  yohaku: '見出しを左の列に置き、右の広い面で1つのことを見せる',
  hyoji: '暗い盤面を区画に分け、いま見る区画だけを点灯させる',
  nishoku: '大きな数字と太い枠。ピンクは強調の下敷きに使う',
  hanablock: '穴あきブロックの壁を表紙に、本文では左端に細く通す',
  orihon: '縦組みの表題を右端に立て、右から左へ読み進める',
  yamanami: '全スライド共通の背景画像に、白い紙を置いて読ませる',
};

const main = document.querySelector('#slides');
const scene = document.querySelector('#scene');
const deck = document.querySelector('#deck');
const live = document.querySelector('#slides-live');
const optionText = (select, value) => [...select.options].find((o) => o.value === value).text;

const loaded = new Map();
function load(id) {
  if (!loaded.has(id)) {
    loaded.set(id, fetch(`decks/${id}.html`).then(async (res) => {
      if (!res.ok) throw new Error(`${id}: ${res.status}`);
      const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
      const slides = [...doc.querySelectorAll('svg[data-marpit-svg]')];
      slides.forEach((svg) => svg.querySelectorAll('script').forEach((el) => el.remove()));
      return { css: doc.querySelector('style').textContent, slides };
    }));
  }
  return loaded.get(id);
}

function figure(id, number, { css, slides }) {
  const el = document.createElement('figure');
  el.className = 'slide';
  el.dataset.deck = id;
  el.dataset.scene = number;
  const name = optionText(deck, id);
  el.innerHTML = `<div class="slide__view"></div>
    <figcaption><strong>${name}</strong><span>${scene.value ? NOTES[id] : optionText(scene, String(number))}</span>
    <a href="decks/${id}.html" aria-label="${name}を単体で開く">単体で開く</a>
    <a href="decks/${id}.md" download aria-label="${name}のMarp原稿を保存">Marp原稿</a></figcaption>`;
  const root = el.firstElementChild.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = `${css}\n.marpit, svg[data-marpit-svg] { display: block; width: 100%; height: 100%; }`;
  const wrap = document.createElement('div');
  wrap.className = 'marpit';
  wrap.append(document.importNode(slides[number - 1], true));
  root.append(style, wrap);
  return el;
}

let turn = 0;
async function render() {
  const mine = ++turn;
  const ids = deck.value ? [deck.value] : Object.keys(NOTES);
  const numbers = scene.value ? [Number(scene.value)] : [1, 2, 3, 4, 5, 6];
  try {
    const decks = await Promise.all(ids.map(load));
    if (mine !== turn) return; // 読み込み中に選び直された
    main.classList.toggle('is-single', ids.length * numbers.length === 1);
    main.replaceChildren(...ids.flatMap((id, i) => numbers.map((n) => figure(id, n, decks[i]))));
    live.textContent = `${ids.length * numbers.length}枚を表示`;
  } catch (error) {
    if (mine !== turn) return;
    loaded.clear();
    main.textContent = 'スライドを読み込めませんでした。HTTPで配信しているか確認し、再読み込みしてください。';
    console.error(error);
  }
}

scene.addEventListener('change', render);
deck.addEventListener('change', render);
render();
