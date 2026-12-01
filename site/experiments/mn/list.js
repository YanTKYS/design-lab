import { EMPTY_SCOPE } from '../../assets/js/dashboard.js';
import { attr, html } from '../../assets/js/html.js';
import { patch } from '../../assets/js/morph.js';
import { buildModel, formatDate, nextSort } from '../../assets/js/query.js';
import { parseState } from '../../assets/js/state.js';
import { STATUS_MARK, sortBar } from '../shared/list-poc.js';

const PAGE_SIZE = 4;
const dateText = (value) => formatDate(value, 'slash');

function initialState(theme) {
  const incoming = new URLSearchParams(location.search);
  // Use the comparison site's validation for the scope supplied by a dashboard link.
  const params = new URLSearchParams();
  for (const key of Object.keys(EMPTY_SCOPE)) {
    if (incoming.has(key)) params.set('l' + key, incoming.get(key));
  }
  params.set('status', incoming.get('status') ?? '');
  const state = parseState(params.toString(), [theme]);
  if (!incoming.has('period')) {
    state.status = 'reviewing';
    state.detail = '2026-01041';
  }
  return state;
}

function filters(model, theme, draft, collapsedLayout, open) {
  const form = html`<form role="search" id="mn-search">
      <h2 id="mn-filter-title">検索条件</h2>
      <label>キーワード<input id="mn-keyword" name="keyword" type="search" maxlength="100" placeholder="受付番号・申請者・申請種別など" value="${draft}"></label>
      <label>処理状態<select name="status">${model.statusOptions.map(option => html`<option value="${option.value}" ${attr('selected', option.selected)}>${option.label}（${option.count}）</option>`)}</select></label>
      <button class="mn-search-button">検索</button>
      <button type="button" data-action="clear">条件を解除</button>
    </form>`;
  const scopeLabel = model.statusOptions.find(option => option.selected).label;
  return html`<section class="mn-filters" aria-label="検索条件">
    ${theme === 'n' && html`<h1>申請一覧</h1>`}
    ${collapsedLayout ? html`<details class="mn-filter-fold" ${attr('open', open)}>
      <summary>検索条件　${scopeLabel}${model.keyword && html` ／ ${model.keyword}`}</summary>${form}
    </details>` : form}
    ${model.scope.active && html`<p class="mn-scope">集計からの条件　${model.scope.summary}</p>`}
  </section>`;
}

function statusText(row) {
  return html`<span class="mn-status"><span aria-hidden="true">${STATUS_MARK[row.status.value]}</span> ${row.status.label}</span>`;
}

function toggle(row, selected = false) {
  return html`<button data-action="toggle" data-id="${row.id}" aria-label="${row.applicant}（${row.id}）の詳細を${selected ? '閉じる' : '見る'}"
    aria-expanded="${String(selected)}" ${attr('aria-controls', selected && 'mn-record')}>${selected ? '✓ 表示中' : '詳細を見る ›'}</button>`;
}

function detail(row, theme, narrow = false) {
  const dates = [['受付日', dateText(row.receivedAt)], ['処理期限', dateText(row.dueAt)]];
  if (narrow) dates.reverse();
  const head = theme === 'm'
    ? html`<div class="mn-record-head">
        <dl><dt>受付番号</dt><dd>${row.id}</dd></dl>
        <div class="mn-subject">${narrow && html`<p>✓ 表示中</p>`}<h3 tabindex="-1" id="mn-record-title">${row.applicant}</h3><p>${row.type} ／ ${statusText(row)}</p></div>
        <dl><dt>処理期限</dt><dd>${dateText(row.dueAt)}</dd></dl>
      </div>`
    : html`<div class="mn-record-head"><p>✓ 表示中　 受付番号　${row.id}</p>
        <h3 tabindex="-1" id="mn-record-title">${row.applicant}</h3><p>${row.type}</p></div>
        <div class="mn-dates"><dl><dt>処理状態</dt><dd>${statusText(row)}</dd></dl>
        ${dates.map(([label, value]) => html`<dl class="${label === '処理期限' ? 'mn-deadline' : ''}"><dt>${label}</dt><dd>${value}</dd></dl>`)}</div>`;
  const facts = [['担当課', row.department], ['受付方法', row.channel], ['備考', row.note || 'なし']];
  if (theme === 'm') facts.splice(2, 0, ['受付日', dateText(row.receivedAt)]);
  return html`<section id="mn-record" class="mn-record" aria-labelledby="mn-record-title">${head}
    <div class="mn-facts-head"><strong>申請詳細</strong><button data-action="close">詳細を閉じる ⌃</button></div>
    <div class="mn-facts">${facts.map(([label, value]) => html`<dl><dt>${label}</dt><dd>${value}</dd></dl>`)}</div>
  </section>`;
}

function ledger(model, rows) {
  return html`<table class="mn-ledger" aria-label="検索結果の台帳"><thead><tr>
    ${model.columns.map(c => html`<th scope="col" ${attr('aria-sort', c.ariaSort)}>${c.label}</th>`)}<th scope="col">詳細</th>
    </tr></thead><tbody>${rows.map(r => {
      const selected = model.detail?.id === r.id;
      return html`<tr class="${selected ? 'mn-selected' : ''}"><td>${r.id}</td><th scope="row">${r.applicant}</th>
        <td>${r.type}</td><td>${dateText(r.receivedAt)}</td><td>${statusText(r)}</td><td>${toggle(r, selected)}</td></tr>`;
    })}</tbody></table>${model.detail && detail(model.detail, 'm')}`;
}

// Keep the expanded record at its sorted position, including when a non-first row is opened.
function records(model, rows, theme, narrow) {
  return html`<ol class="mn-rows" aria-label="検索結果">${rows.map(r => html`<li id="record-${r.id}">
    ${model.detail?.id === r.id ? detail(r, theme, narrow) : html`<div class="mn-compact">
      <div class="mn-who"><strong>${r.applicant}</strong><small>${r.type}</small></div>
      <div class="mn-no"><span>受付番号　${r.id}</span><small>受付日　${dateText(r.receivedAt)}</small></div>
      ${statusText(r)}${toggle(r)}
    </div>`}
    </li>`)}</ol>`;
}

export function mountList(root, theme) {
  const state = initialState(theme);
  const narrow = window.matchMedia('(max-width: 759px)');
  let page = 0;
  let draft = '';
  let filtersOpen = false;
  const find = selector => root.querySelector(selector);

  function render() {
    const model = buildModel(state);
    const start = page * PAGE_SIZE;
    const rows = model.rows.slice(start, start + PAGE_SIZE);
    const pages = Math.ceil(model.shown / PAGE_SIZE);
    const list = theme === 'm' && !narrow.matches ? ledger(model, rows) : records(model, rows, theme, narrow.matches);
    const fold = find('.mn-filter-fold');
    if (fold) filtersOpen = fold.open;
    patch(root, html`<div class="mn-list" data-theme="${theme}">${filters(model, theme, draft, theme === 'n' && narrow.matches, filtersOpen)}
      <div class="mn-results"><div class="mn-results-head"><h2 id="mn-results-title" tabindex="-1">検索結果</h2>
      <span class="mn-count" role="status">${model.shown} 件</span>${sortBar(model, 'mn')}</div>
      ${model.shown ? list : html`<p class="mn-empty">条件に一致する申請はありません。</p>`}
      ${model.shown > 0 && html`<div class="mn-pages" aria-label="ページ送り"><span>${start + 1}–${start + rows.length} / ${model.shown} 件</span>
        <button data-action="prev" ${attr('disabled', page === 0)}>← 前のページ</button>
        <span>${page + 1} / ${pages}</span>
        <button data-action="next" ${attr('disabled', page + 1 >= pages)}>次のページ →</button></div>`}
      </div></div>`.toString());
  }

  function search() {
    state.keyword = draft;
    state.status = find('[name=status]').value;
    page = 0;
    state.detail = null;
    render();
  }

  function sort(sortBy) {
    state.sort = sortBy;
    const selected = buildModel(state).rows.findIndex(row => row.id === state.detail);
    page = selected < 0 ? 0 : Math.floor(selected / PAGE_SIZE);
    render();
  }

  function close() {
    const id = state.detail;
    state.detail = null;
    render();
    find(`[data-action="toggle"][data-id="${id}"]`)?.focus();
  }

  root.addEventListener('input', event => {
    if (event.target.name === 'keyword') draft = event.target.value;
  });
  root.addEventListener('submit', event => {
    event.preventDefault();
    search();
  });
  root.addEventListener('change', event => {
    if (event.target.name === 'status') search();
    if (event.target.dataset.bind === 'sort-key') sort(nextSort(state.sort, event.target.value));
  });
  root.addEventListener('keydown', event => {
    if (event.key === 'Escape' && event.target.closest('#mn-record')) close();
    if (event.key === 'Enter' && (event.isComposing || event.keyCode === 229)) event.preventDefault();
  });
  root.addEventListener('click', event => {
    const control = event.target.closest('button[data-action]');
    if (!control) return;
    switch (control.dataset.action) {
      case 'toggle':
        if (state.detail === control.dataset.id) return close();
        state.detail = control.dataset.id;
        render();
        find('#mn-record-title').focus();
        break;
      case 'close':
        close();
        break;
      case 'sort-dir':
        sort(nextSort(state.sort, state.sort.key));
        break;
      case 'clear':
        Object.assign(state, { keyword: '', status: '', detail: null, scope: { ...EMPTY_SCOPE } });
        page = 0;
        draft = '';
        render();
        find('#mn-keyword').focus();
        break;
      case 'prev':
      case 'next':
        page += control.dataset.action === 'prev' ? -1 : 1;
        state.detail = null;
        render();
        find('#mn-results-title').focus();
        break;
    }
  });
  narrow.addEventListener('change', () => {
    const focused = document.activeElement;
    const trigger = focused?.dataset.id;
    const inRecord = focused?.closest('#mn-record');
    render();
    if (inRecord) find('#mn-record-title')?.focus();
    else if (trigger) find(`[data-action="toggle"][data-id="${trigger}"]`)?.focus();
  });
  render();
}
