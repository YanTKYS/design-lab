import { attr, cx, html } from '../assets/js/html.js';
import { icon } from '../assets/js/icons.js';
import { dots } from '../assets/js/designs/l-signage.js';
import { deepFiles, groups, headingAt, isSample, lastFailure, outline, relaxations } from './deep.js';
import { filterTools, manyTools } from './model.js';
import { mark, miniTool, preview, select } from './views.js';

const toolOf = (id) => manyTools.find(([key]) => key === id);
const markOf = ([id, , group]) => mark(isSample(id) ? group : id);

function catalog(state, design) {
  if (state.mini) {
    if (!isSample(state.mini)) return miniTool(state);
    return html`<section class="u-panel"><h3>${toolOf(state.mini)[3]}</h3>
      <p>探し直しを比べるための架空の項目です。処理は用意していません。</p></section>`;
  }
  const filter = (next) => filterTools(next, manyTools);
  const results = filter(state);
  const active = state.category !== 'すべて' || state.query.trim();
  const recent = state.recent.length > 0 && html`<section class="u-recent" aria-label="最近開いた機能">
    <h3>最近開いた</h3>
    <div class="u-actions">${state.recent.map((id) => html`<button data-action="open" value="${id}">${toolOf(id)[1]}</button>`)}</div>
  </section>`;
  // 汀線は条件の列、ほかは一覧の直前に置く。
  const inRail = design === 'k-shoreline';
  return html`<div class="u-catalog">
    <div class="u-filter">
      <label class="u-search">${icon('search')}<input type="search" name="query" aria-label="ツールを検索"
        placeholder="ツール名・用途で検索" autocomplete="off" value="${state.query}"></label>
      <div class="u-actions" role="group" aria-label="分類">
        ${['すべて', ...groups].map((group) => html`<button data-action="category" value="${group}"
          aria-pressed="${String(group === state.category)}">${group} <small>${filter({ ...state, category: group }).length}</small></button>`)}
      </div>
      ${inRail && recent}
    </div>
    <div class="u-list">
      <div class="u-status">
        <p class="u-count" role="status" tabindex="-1">${results.length} 件 / 全 ${manyTools.length} 件${
          state.category !== 'すべて' && ` · 分類「${state.category}」`}${state.query.trim() && ` · 検索「${state.query.trim()}」`}</p>
        ${active && html`<button data-action="relax" value="all">条件をすべて解除</button>`}
      </div>
      ${!inRail && recent}
      ${!results.length && html`<div class="u-empty u-panel">
        <p><strong>この組み合わせに合う機能はありません。</strong></p>
        ${relaxations(state, filter).map(([key, count]) => html`<button data-action="relax" value="${key}">
          ${key === 'category' ? '分類を「すべて」にする' : '検索語を消す'}（${count}件）</button>`)}
      </div>`}
      ${groups.map((group) => [group, results.filter((tool) => tool[2] === group)])
        .filter(([, items]) => items.length)
        .map(([group, items]) => html`<section class="u-group" aria-label="${group}">
          <h3>${group} <small>${items.length} 件</small></h3>
          <div class="u-results">${items.map((tool) => {
            const [id, name, , hint] = tool;
            const no = String(manyTools.indexOf(tool) + 1).padStart(2, '0');
            return html`<button class="${cx('u-tool', id === state.recent[0] && 'is-last')}" data-action="open" value="${id}">
              <span class="u-index" aria-hidden="true">${design === 'l-signage' ? dots(no) : no}</span>
              ${markOf(tool)}<span class="u-description"><strong>${name}</strong> ${hint}${
                id === state.recent[0] && html` <em>前回開いた機能</em>`}</span>
            </button>`;
          })}</div>
        </section>`)}
    </div>
  </div>`;
}

const outcomes = { done: '完了', failed: '失敗', canceled: '中止' };
const statuses = {
  ready: '変換待ち', busy: '変換中…', done: '変換完了（模擬）', failed: '変換失敗（模擬）', canceled: '中止しました（模擬）',
};
// 失敗の理由を出す場所。操作は全案で「処理結果」に置き、理由の位置だけを変える。
const noticeAt = {
  carbon: 'top', 'j-risograph': 'fields', 'k-shoreline': 'fields', material3: 'result', 'l-signage': 'result',
};

function pdf(state, design) {
  const file = deepFiles[state.file];
  const count = state.range === '全ページ' ? file.pages : 1;
  const { stage } = state;
  const busy = stage === 'busy';
  const failed = !busy && lastFailure(state);
  const wrong = failed && failed.unchanged;
  const notice = (place) => failed && noticeAt[design] === place && html`<div class="${cx('u-failure', !wrong && 'is-revised')}">
    ${icon(wrong ? 'xCircle' : 'info')}
    <div><strong>${wrong ? '前回の失敗の理由' : '条件を変更しました。再試行できます'}</strong>
      <p>${!wrong && '前回：'}${failed.reason}</p>${wrong && html`<p>${failed.remedy}</p>`}</div>
  </div>`;
  const report = `模擬変換（画像は生成していません）\n${file.name}\n${state.range} / ${state.format} / ${state.quality} / ${count}枚`;
  const field = (name) => html`<button data-action="field" value="${name}">${name === 'quality' ? '画質' : '対象ページ'}を変える</button>`;
  return html`<p class="u-notice">${icon('info')}模擬処理です。実ファイルは使わず、結果はテキストで取得します。</p>
    <div class="u-top">${notice('top')}</div>
    <div class="u-steps">
      <section class="u-panel">
        <h3><span>01</span> 入力ファイル</h3>
        ${select('file', 'サンプルPDF', deepFiles.map((f, i) => [String(i), f.name]), state.file, busy)}
        <div class="u-pages" aria-hidden="true">
          ${Array.from({ length: file.pages }, (_, i) => html`<span class="${cx(i < count && 'is-included', i + 1 === file.large && 'is-large')}">${i + 1}</span>`)}
        </div>
        <p>${file.pages} ページ · ${file.size}${file.large && ` · ${file.large}ページ目はA0判`}</p>
      </section>
      <section class="u-panel u-fields">
        <h3><span>02</span> 変換条件</h3>
        ${notice('fields')}
        ${select('format', '出力形式', [['PNG', 'PNG'], ['JPEG', 'JPEG']], state.format, busy)}
        ${select('quality', '画質', [['標準', '標準'], ['高精細', '高精細']], state.quality, busy, wrong)}
        ${select('range', '対象ページ', [['全ページ', '全ページ'], ['先頭のみ', '先頭のみ']], state.range, busy, wrong)}
      </section>
      <section class="u-panel u-result" data-stage="${stage}">
        <h3><span>03</span> 処理結果</h3>
        <p role="status" tabindex="-1">${statuses[stage]}${stage === 'failed' && html` <small>${failed.short}</small>`}</p>
        <progress aria-label="変換の進捗" max="1" ${attr('value', busy ? null : stage === 'done' ? 1 : 0)}></progress>
        <p>${stage === 'done' ? `取得できる結果：${state.format} · ${count} 枚分`
          : stage === 'failed' || stage === 'canceled' ? '取得できる結果：なし（条件は残しています）'
            : `予定：${state.format} · ${count} 枚`}</p>
        ${notice('result')}
        ${wrong && html`<div class="u-actions" role="group" aria-label="失敗した条件を直す">${field('quality')}${field('range')}</div>`}
        <button class="u-primary" data-action="convert" ${attr('disabled', busy)}>
          ${stage === 'done' ? '再変換' : failed || stage === 'canceled' ? '再試行' : '変換を開始'}${icon('arrowRight')}
        </button>
        ${busy && html`<button data-action="cancel">中止</button>`}
        ${stage === 'done' && html`<a download="conversion-demo.txt" href="data:text/plain;charset=utf-8,${encodeURIComponent(report)}">結果を取得（.txt）</a>`}
        ${state.log.length > 0 && html`<div class="u-log"><h4>試行の記録</h4><ul>
          ${state.log.slice(-3).reverse().map(({ no, outcome, summary }) =>
            html`<li><strong>${no}回目 ${outcomes[outcome]}</strong> ${summary}</li>`)}</ul></div>`}
      </section>
    </div>`;
}

function markdown({ text, line, view, outlineOpen }, design) {
  const headings = outline(text);
  const here = headingAt(headings, line);
  const nav = html`<nav class="${cx('u-outline', outlineOpen && 'is-open')}" aria-label="原稿の見出し">
    <button class="u-outline__toggle" data-action="outline" aria-expanded="${String(outlineOpen)}">
      ${icon('list')}<span>見出し：${here ? here.title : '（先頭）'}</span>${icon(outlineOpen ? 'chevronUp' : 'chevronDown')}</button>
    <ol>${headings.map((heading) => html`<li data-level="${heading.level}"><button data-action="heading" value="${heading.line}"
      ${attr('aria-current', heading === here && 'location')}>${heading.title || '（無題）'}</button></li>`)}</ol>
  </nav>`;
  const source = html`<section class="u-panel u-source">
    <h3>原稿 <small>${line + 1} 行目 / ${[...text].length} 文字</small>
      <button data-action="to-preview">プレビューで確認</button></h3>
    <textarea name="text" aria-label="Markdown原稿" rows="14" spellcheck="false">${'\n'}${text}</textarea>
  </section>`;
  const result = html`<section class="u-panel u-shown">
    <h3>プレビュー <button data-action="to-source">この位置を編集</button></h3>
    <div class="u-preview" tabindex="0" role="region" aria-label="プレビュー">${preview(text, line)}</div>
  </section>`;
  // 汀線は原稿とプレビューの境目に見出しを置く。読み上げ順も見た目に合わせる。
  const between = design === 'k-shoreline';
  return html`<div class="u-editor">
    <div class="u-actions" role="group" aria-label="書式">
      <button data-action="format" value="heading"><b>H</b> 見出し</button>
      <button data-action="format" value="bold"><b>B</b> 太字</button>
      <button data-action="format" value="list">${icon('list')} 箇条書き</button>
    </div>
    ${!between && nav}
    <div class="u-pair" data-view="${view}">${source}${between && nav}${result}</div>
  </div>`;
}

export const deepBody = (design, screen, state) => ({ tools: catalog, pdf, markdown })[screen](state, design);
