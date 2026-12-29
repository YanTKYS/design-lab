import { attr, html } from '../assets/js/html.js';
import { icon } from '../assets/js/icons.js';
import { dots } from '../assets/js/designs/l-signage.js';
import { files, filterTools, miniResult, tools } from './model.js';

const marks = {
  tools: 'M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z',
  pdf: 'M5 2h9l5 5v15H5z M14 2v6h5 M8 18l3-4 2 2 3-4',
  markdown: 'M2 5h20v14H2z M5 15V9l3 4 3-4v6 M17 9v6m-2-2 2 2 2-2',
  canvas: 'M3 3h10v10H3z M16 8a7 7 0 1 1-8 8 M3 18v3h3 M18 3h3v3',
  count: 'M10 3 6 21 M18 3l-4 18 M4 9h17 M3 15h17',
  unique: 'M3 5h17 M3 12h9 M3 19h17 M16 10l5 5 M21 10l-5 5',
  upper: 'M2 19 8 5l6 14 M5 14h6 M19 19V6m-3 3 3-3 3 3',
};

function mark(id) {
  return html`<svg class="u-mark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${marks[id]}"/></svg>`;
}

export function select(name, label, options, value, disabled = false) {
  return html`<label>${label}<select name="${name}" ${attr('disabled', disabled)}>
    ${options.map(([key, text]) => html`<option value="${key}" ${attr('selected', key === value)}>${text}</option>`)}
  </select></label>`;
}

function catalog(state, design) {
  if (state.mini) return html`<div class="u-pair">
    <section class="u-panel"><h3>入力</h3>
      <textarea aria-label="入力テキスト" name="text" rows="9">${'\n'}${state.text}</textarea></section>
    <section class="u-panel"><h3>結果</h3><output>${miniResult(state)}</output></section>
  </div>`;

  const results = filterTools(state);
  return html`<div class="u-catalog">
    <div class="u-filter">
      <label class="u-search">${icon('search')}<input type="search" name="query" aria-label="ツールを検索"
        placeholder="ツール名・キーワードで検索" autocomplete="off" value="${state.query}"></label>
      <div class="u-actions" role="group" aria-label="分類">
        ${['すべて', 'PDF', '文章', '図形'].map((group) => html`<button data-action="category" value="${group}"
          aria-pressed="${String(group === state.category)}">${group}</button>`)}
      </div>
    </div>
    <div>
      <p class="u-count" role="status">${results.length} 件のツール</p>
      <div class="u-results">
        ${results.map(([id, name, group, hint]) => {
          const no = String(tools.findIndex(([key]) => key === id) + 1).padStart(2, '0');
          return html`<button class="u-tool" data-action="open" value="${id}">
            <span class="u-index" aria-hidden="true">${design === 'l-signage' ? dots(no) : no}</span>
            ${mark(id)}<span class="u-description"><small>${group}</small><strong>${name}</strong>${hint}</span>
            ${icon('arrowRight')}
          </button>`;
        })}
      </div>
      ${!results.length && html`<p>該当するツールがありません。検索語や分類を変えてください。</p>`}
    </div>
  </div>`;
}

function pdf(state) {
  const file = files[state.file];
  const count = state.range === '全ページ' ? file.pages : 1;
  const busy = state.stage === 'busy';
  const done = state.stage === 'done';
  const report = `模擬変換（画像は生成していません）\n${file.name}\n${state.range} / ${state.format} / ${count}枚`;
  return html`<p class="u-notice">${icon('info')}模擬処理です。実ファイルは使わず、結果はテキストで取得します。</p>
    <div class="u-steps">
      <section class="u-panel">
        <h3><span>01</span> 入力ファイル</h3>
        ${select('file', 'サンプルPDF', files.map((f, i) => [String(i), f.name]), state.file, busy)}
        <div class="u-pages" aria-hidden="true">
          ${Array.from({ length: file.pages }, (_, i) => html`<span class="${i < count ? 'is-included' : ''}">${i + 1}</span>`)}
        </div>
        <p>${file.pages} ページ · ${file.size}</p>
      </section>
      <section class="u-panel">
        <h3><span>02</span> 変換条件</h3>
        ${select('format', '出力形式', [['PNG', 'PNG'], ['JPEG', 'JPEG']], state.format, busy)}
        ${select('range', '対象ページ', [['全ページ', '全ページ'], ['先頭のみ', '先頭のみ']], state.range, busy)}
      </section>
      <section class="u-panel u-result">
        <h3><span>03</span> 処理結果</h3>
        <p role="status" tabindex="-1">${busy ? '変換中…' : done ? '変換完了（模擬）' : '変換待ち'}</p>
        <progress aria-label="変換の進捗" max="1" ${attr('value', busy ? null : done ? 1 : 0)}></progress>
        <p>${state.format} · ${count} 枚</p>
        <button class="u-primary" data-action="convert" ${attr('disabled', busy)}>
          ${done ? '再変換' : '変換を開始'}${icon('arrowRight')}
        </button>
        ${done && html`<a download="conversion-demo.txt" href="data:text/plain;charset=utf-8,${encodeURIComponent(report)}">結果を取得（.txt）</a>`}
      </section>
    </div>`;
}

// HTML・URLを解釈しない。ユーザー入力は各断片を html でエスケープする。
export function preview(text) {
  const blocks = [];
  let list = [];
  function flush() {
    if (list.length) blocks.push(html`<ul>${list}</ul>`);
    list = [];
  }
  for (const line of text.split('\n')) {
    const [, prefix, body] = line.match(/^(# |## |- )?(.*)$/s);
    const content = body.split('**').map((part, i, parts) =>
      i % 2 === 0 ? part : i === parts.length - 1 ? '**' + part : html`<strong>${part}</strong>`);
    if (prefix === '- ') {
      list.push(html`<li>${content}</li>`);
      continue;
    }
    flush();
    if (prefix === '# ') blocks.push(html`<h4>${content}</h4>`);
    else if (prefix === '## ') blocks.push(html`<h5>${content}</h5>`);
    else if (line) blocks.push(html`<p>${content}</p>`);
  }
  flush();
  return html`${blocks}`;
}

function markdown({ text }) {
  return html`<div class="u-editor">
    <div class="u-actions" role="group" aria-label="書式">
      <button data-action="format" value="heading"><b>H</b> 見出し</button>
      <button data-action="format" value="bold"><b>B</b> 太字</button>
      <button data-action="format" value="list">${icon('list')} 箇条書き</button>
    </div>
    <div class="u-pair">
      <section class="u-panel"><h3>原稿 <small>${[...text].length} 文字</small></h3>
        <textarea name="text" aria-label="Markdown原稿" rows="14" spellcheck="false">${'\n'}${text}</textarea>
      </section>
      <section class="u-panel"><h3>プレビュー</h3><div class="u-preview" tabindex="0">${preview(text)}</div></section>
    </div>
  </div>`;
}

function canvas({ selected, shapes }) {
  const shape = shapes[selected];
  return html`<div class="u-canvas">
    <div class="u-actions" role="group" aria-label="部品追加">
      ${['長方形', '楕円'].map((kind) => html`<button data-action="add" value="${kind}" ${attr('disabled', shapes.length === 12)}>
        ${icon('add')}${kind}</button>`)}
      <small>${shapes.length} / 12</small>
    </div>
    <div class="u-board" role="group" aria-label="作業領域">
      ${shapes.map((s, i) => html`<button data-action="shape" value="${i}" data-kind="${s.kind}" data-tone="${s.tone}"
        aria-pressed="${String(i === selected)}" aria-label="${i + 1}番 ${s.kind} ${s.label} ${s.tone}"
        style="grid-area:${Math.floor(s.cell / 4) + 1} / ${s.cell % 4 + 1}">${s.label || s.kind}</button>`)}
    </div>
    <section class="u-panel">
      <h3>プロパティ</h3>
      <p>${selected + 1}番 · ${shape.kind} · ${Math.floor(shape.cell / 4) + 1}行 ${shape.cell % 4 + 1}列</p>
      <label>ラベル<input name="label" maxlength="8" value="${shape.label}" autocomplete="off"></label>
      ${select('tone', '色', ['青', '緑', '赤'].map((v) => [v, v]), shape.tone)}
      <div class="u-actions" role="group" aria-label="選択した図形を移動">
        ${[['left', '左'], ['up', '上'], ['down', '下'], ['right', '右']].map(([dir, label]) =>
          html`<button data-action="move" value="${dir}" aria-label="${label}に移動">${icon('arrow' + dir[0].toUpperCase() + dir.slice(1))}</button>`)}
      </div>
      <small>図形にフォーカスして矢印キーでも移動できます。重なる場合は入れ替えます。</small>
    </section>
  </div>`;
}

export function workspace(design, screen, state) {
  const task = state.mini || screen;
  const title = tools.find(([id]) => id === task)?.[1] ?? 'ツール集';
  const render = { tools: catalog, pdf, markdown, canvas }[screen];
  return html`<div class="ds-${design} utility">
    <header class="u-heading">
      <h2 tabindex="-1">${mark(task)}${title}</h2>
      ${task !== 'tools' && html`<button data-action="home">${icon('chevronLeft')}ツール集</button>`}
    </header>
    <div class="u-main">${render(state, design)}</div>
  </div>`;
}
