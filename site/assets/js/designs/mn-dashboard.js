import { attr, html } from '../html.js';
import { GROUPS } from '../dashboard.js';
import { kpiMark, listLink, statusMark, statusShareMark, typeMark, typeShareMark } from './dash-common.js';

function condition(ctx, key, label, options) {
  const id = `${ctx.uid}-db-${key}`;
  return html`<div class="db-cond__field">
    <label for="${id}">${label}</label><select id="${id}" data-bind="${key}">
      ${options.map(option => html`<option value="${option.value}" ${option.selected ? 'selected' : ''}>${option.label}</option>`)}
    </select>
  </div>`;
}

function kpi(d, ctx, theme, item) {
  const link = item.link && item.value > 0;
  return html`<div class="db-kpi db-kpi-${item.key}">
    <h3>${item.label}</h3>
    <p class="db-number"><b ${kpiMark(item.key)}>${item.value}</b><small>${item.unit}</small></p>
    ${theme === 'm' && item.key === 'done'
      ? html`<p class="db-note">処理完了率 <strong ${kpiMark('rate')}>${d.rate}</strong></p>`
      : html`<p class="db-note">${item.note}</p>`}
    ${link ? listLink(ctx, item.link, '該当する一覧へ →', { cls: 'db-link', hint: `${item.label} ${item.value}件` }) : ''}
  </div>`;
}

function monthlyChart(d, ctx) {
  return html`<section class="db-panel db-chart" aria-labelledby="${ctx.uid}-db-month-title">
    <div class="db-caption"><h2 id="${ctx.uid}-db-month-title">月別の受付件数</h2><small>単位　件</small></div>
    <div class="db-chart-paper">
      <ol class="db-plot" aria-label="月別の受付件数">
        ${d.months.map(m => html`<li>
          <span class="db-bar-area" aria-hidden="true">
            <span class="db-bar" style="height:${m.ratio * 100}%"><b data-month="${m.key}">${m.count}</b></span>
          </span>
          <span class="db-month">${m.label}<span class="db-sr">　${m.count}件</span></span>
        </li>`)}
      </ol>
    </div>
  </section>`;
}

function breakdownRow(ctx, item) {
  const label = item.label ?? item.type;
  const valueMark = item.type ? typeMark(item.type) : statusMark(item.value);
  const shareMark = item.type ? typeShareMark(item.type) : statusShareMark(item.value);
  return html`<tr>
    <th scope="row">${label}</th>
    <td><span ${valueMark}>${item.count}</span>件</td><td ${shareMark}>${item.shareText}</td>
    <td>${item.count > 0 ? listLink(ctx, item.link, '一覧へ →', { cls: 'db-link', hint: `${label} ${item.count}件` }) : '—'}</td>
  </tr>`;
}

const tableHead = (name) => html`<thead><tr>
  <th scope="col">${name}</th><th scope="col">件数</th><th scope="col">割合</th><th scope="col">該当申請</th>
</tr></thead>`;

function statusBreakdown(d, ctx, theme) {
  return html`<section class="db-panel db-states" aria-labelledby="${ctx.uid}-db-states-title">
    <div class="db-caption"><h2 id="${ctx.uid}-db-states-title">処理状況の内訳</h2><small>全${d.total}件</small></div>
    <table aria-labelledby="${ctx.uid}-db-states-title">
      ${tableHead('処理状態')}
      ${theme === 'm' ? html`<tbody>${d.statuses.map(s => breakdownRow(ctx, s))}</tbody>`
        : GROUPS.map(g => html`<tbody class="db-${g.value}">
            <tr class="db-group"><th scope="rowgroup" colspan="4">${g.label}</th></tr>
            ${d.statuses.filter(s => g.statuses.includes(s.value)).map(s => breakdownRow(ctx, s))}
          </tbody>`)}
    </table>
  </section>`;
}

function typeBreakdown(d, ctx) {
  return html`<section class="db-panel db-types" aria-labelledby="${ctx.uid}-db-types-title">
    <div class="db-caption"><h2 id="${ctx.uid}-db-types-title">申請種別の内訳</h2><small>件数順</small></div>
    ${d.types.length ? html`<table aria-labelledby="${ctx.uid}-db-types-title">
      ${tableHead('申請種別')}
      <tbody>${d.types.map(t => breakdownRow(ctx, t))}</tbody>
    </table>` : html`<p>この条件に該当する申請はありません。</p>`}
  </section>`;
}

export function dashboardPage(d, ctx, theme, heading) {
  const cards = theme === 'm' ? d.kpis.filter(item => item.key !== 'rate') : d.kpis;
  return html`<div class="mn-dashboard" data-theme="${theme}">
    <section class="db-controls" aria-label="集計条件">
      ${theme === 'm' ? html`<h2>集計条件</h2>` : heading}
      ${condition(ctx, 'period', '対象期間', d.periodOptions)}
      ${condition(ctx, 'dept', '担当課', d.deptOptions)}
      <button type="button" class="db-reset" data-action="reset-conditions" ${attr('disabled', d.isDefault)}>既定に戻す</button>
    </section>
    <div class="db-heading"><h2>処理状況</h2><small>${d.period.rangeText}</small></div>
    <div class="db-kpis">${cards.map(item => kpi(d, ctx, theme, item))}</div>
    <div class="db-panels">${monthlyChart(d, ctx)}${statusBreakdown(d, ctx, theme)}</div>
    ${typeBreakdown(d, ctx)}
    <p class="db-basis">基準日　${d.refDate}</p>
    <details class="db-definitions"><summary>集計の定義</summary>
      <dl>${d.definitions.map(item => html`<div><dt>${item.term}</dt><dd>${item.text}</dd></div>`)}</dl>
    </details>
  </div>`;
}
