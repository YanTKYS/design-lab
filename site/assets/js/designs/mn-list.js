import { attr, html } from '../html.js';
import { countText, formatDate } from '../query.js';
import { scopeSentence } from './dash-common.js';

const PAGE_SIZE = 4;
const date = (iso) => formatDate(iso, 'slash');
const marks = { received: '○', reviewing: '◐', returned: '△', approved: '●', rejected: '×' };
const status = (row) => html`<span class="mn-status"><span aria-hidden="true">${marks[row.status.value]}</span> ${row.status.label}</span>`;
const fact = (label, value) => html`<dl><dt>${label}</dt><dd>${value}</dd></dl>`;

function pageFor(model, ui) {
  const signature = JSON.stringify([model.keyword, model.status, model.sort, model.scope.items]);
  const index = model.detail ? model.rows.findIndex(({ id }) => id === model.detail.id) : -1;
  const pages = Math.max(1, Math.ceil(model.rows.length / PAGE_SIZE));
  let page = signature === ui.mnSignature ? Number(ui.page) || 0 : 0;
  // Keep the selected row's page when returning from the detail or opening a shared URL.
  if (index >= 0 && (signature !== ui.mnSignature || ui.mnDetail !== model.detail.id)) page = Math.floor(index / PAGE_SIZE);
  page = Math.max(0, Math.min(page, pages - 1));
  Object.assign(ui, { page, mnSignature: signature, mnDetail: model.detail?.id });
  return { page, pages };
}

function filters(model, ctx, stencil, heading) {
  const id = `${ctx.uid}-mn-search`;
  const open = !ctx.ui.mnHideFilters;
  return html`<section class="mn-filters ${open ? '' : 'mn-filters-collapsed'}" aria-label="検索条件">
    ${stencil ? heading : ''}
    ${stencil ? html`<button class="mn-filter-toggle" type="button" data-action="toggle-ui" data-key="mnHideFilters"
      aria-expanded="${String(open)}" aria-controls="${id}">検索条件　${model.statusOptions.find(o => o.selected).label} ${open ? '⌃' : '⌄'}</button>` : ''}
    <form class="mn-search" id="${id}" role="search" aria-label="申請の検索">
      ${stencil ? '' : html`<h3>検索条件</h3>`}
      <label>キーワード<input type="search" data-bind="keyword" value="${model.keyword}" placeholder="受付番号・申請者など" autocomplete="off"></label>
      <label>処理状態<select data-bind="status">${model.statusOptions.map(option => html`<option value="${option.value}" ${option.selected ? 'selected' : ''}>${option.label}（${option.count}）</option>`)}</select></label>
      <button class="mn-primary" type="submit">検索</button>
      ${model.filtered ? html`<button type="button" data-action="clear">条件をクリア</button>` : ''}
    </form>
    ${model.scope.active ? html`<p class="mn-scope" data-scope>引き継いだ条件　${scopeSentence(model.scope)}
      <button type="button" data-action="clear-scope">引き継ぎを解除</button></p>` : ''}
  </section>`;
}

function detail(row, ctx, stencil, detached) {
  const titleId = `${ctx.uid}-mn-detail`;
  const subject = html`<div class="mn-subject">
    <h3 id="${titleId}" tabindex="-1" data-focus="detail">${row.applicant}</h3><p>${row.type}${stencil ? '' : html` ／ ${status(row)}`}</p>
  </div>`;
  return html`<section class="mn-record" aria-labelledby="${titleId}">
    ${stencil
      ? html`<div class="mn-record-head"><p>✓ 表示中　受付番号　${row.id}</p>${subject}</div>
        <div class="mn-dates">${fact('処理状態', status(row))}${fact('受付日', date(row.receivedAt))}${html`<dl class="mn-deadline"><dt>処理期限</dt><dd>${date(row.dueAt)}</dd></dl>`}</div>`
      : html`<div class="mn-record-head">${fact('受付番号', row.id)}${subject}${fact('処理期限', date(row.dueAt))}</div>`}
    <div class="mn-facts-head"><strong>申請詳細</strong><button type="button" data-action="close-detail">詳細を閉じる ⌃</button></div>
    ${detached ? html`<p class="mn-detached">現在の条件では一覧に表示されていない申請です。</p>` : ''}
    <div class="mn-facts">${fact('担当課', row.department)}${fact('受付方法', row.channel)}
      ${stencil ? '' : fact('受付日', date(row.receivedAt))}${fact('ふりがな', row.kana)}${fact('備考', row.note || 'なし')}</div>
  </section>`;
}

function record(row, ctx, stencil, selected) {
  return html`<li class="mn-row" role="listitem">
    ${!stencil || !selected ? html`<div class="mn-entry ${selected ? 'mn-selected' : ''}">
      <span class="mn-number"><small>受付番号</small>${row.id}</span>
      <strong>${row.applicant}</strong><span>${row.type}</span>
      <span class="mn-received"><small>受付日</small>${date(row.receivedAt)}</span>${status(row)}
      ${selected ? html`<span>✓ 表示中</span>` : html`<button type="button" data-action="open-detail" data-id="${row.id}" aria-expanded="false"
        aria-label="${row.applicant}（${row.id}）の詳細を開く">詳細を見る ›</button>`}
    </div>` : ''}
    ${selected ? detail(row, ctx, stencil) : ''}
  </li>`;
}

export function listPage(model, ctx, stencil, heading) {
  const { page, pages } = pageFor(model, ctx.ui);
  const detached = model.detail && !model.rows.some(r => r.id === model.detail.id);
  const go = (index, label) => html`<button type="button" data-action="set-ui" data-key="page" data-value="${index}"
    data-close-detail data-then-focus="mn-results" data-announce="${index + 1}ページ目" ${attr('disabled', index < 0 || index >= pages)}>${label}</button>`;
  return html`<div class="mn-list">
    ${filters(model, ctx, stencil, heading)}
    <div class="mn-results">
      <div class="mn-results-head"><h3 tabindex="-1" data-focus="mn-results">検索結果</h3><b class="mn-count">${countText(model)}</b>
        <button type="button" data-action="new">＋ 新規申請</button>
      </div>
      <div class="mn-sortbar" role="group" aria-label="並べ替え">
        ${model.columns.map(c => html`<button type="button" data-action="sort" data-key="${c.key}" aria-pressed="${String(Boolean(c.sorted))}"
          ${attr('data-sorted', c.sorted && c.ariaSort)}>${c.label}${c.sorted ? c.sorted === 'asc' ? ' ↑ 昇順' : ' ↓ 降順' : ''}</button>`)}
      </div>
      ${detached ? detail(model.detail, ctx, stencil, true) : ''}
      ${!stencil && model.rows.length ? html`<div class="mn-ledger-labels" aria-hidden="true">
        ${model.columns.map(c => html`<span>${c.label}</span>`)}<span>詳細</span>
      </div>` : ''}
      ${model.rows.length ? Array.from({ length: pages }, (_, index) => html`<ol class="mn-rows" role="list" ${attr('hidden', index !== page)}
        aria-label="申請（${index * PAGE_SIZE + 1}件目から）" start="${index * PAGE_SIZE + 1}">
        ${model.rows.slice(index * PAGE_SIZE, (index + 1) * PAGE_SIZE).map(row => record(row, ctx, stencil, row.id === model.detail?.id))}
      </ol>`) : html`<p class="mn-empty">条件に一致する申請はありません。</p>`}
      ${pages > 1 ? html`<nav class="mn-pages" aria-label="ページ送り">
        <span>${page * PAGE_SIZE + 1}–${Math.min((page + 1) * PAGE_SIZE, model.shown)} / ${model.shown}件</span>
        ${go(page - 1, '← 前のページ')}${go(page + 1, '次のページ →')}
      </nav>` : ''}
    </div>
  </div>`;
}
