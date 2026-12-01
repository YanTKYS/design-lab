import { html } from '../../assets/js/html.js';
import { listStateFor } from '../../assets/js/dashboard.js';
import { startDashboardPoc } from '../shared/dashboard-poc.js';
import { conditionFields, statusGroups } from '../shared/dashboard-parts.js';

function listUrl(theme, d, filter) {
  const { scope, status } = listStateFor({ period: d.period.value, dept: d.dept }, filter);
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries({ ...scope, status })) {
    if (value) params.set(key, value);
  }
  return `./${theme}-list.html?${params}`;
}

function kpi(d, theme, item) {
  const link = item.link && item.value > 0;
  return html`<div class="db-kpi db-kpi-${item.key}">
    <h3>${item.label}</h3>
    <p class="db-number">${item.value}<small>${item.unit}</small></p>
    ${theme === 'm' && item.key === 'done'
      ? html`<p class="db-note">処理完了率 <strong>${d.rate}</strong></p>`
      : html`<p class="db-note">${item.note}</p>`}
    ${link ? html`<a class="db-link" href="${listUrl(theme, d, item.link)}" aria-label="${item.label}、${item.value}件の一覧へ">該当する一覧へ →</a>` : ''}
  </div>`;
}

function monthlyChart(d) {
  return html`<section class="db-panel db-chart" aria-labelledby="db-month-title">
    <div class="db-caption"><h2 id="db-month-title">月別の受付件数</h2><small>単位　件</small></div>
    <div class="db-chart-paper">
      <ol class="db-plot" aria-label="月別の受付件数">
        ${d.months.map(m => html`<li>
          <span class="db-bar-area" aria-hidden="true">
            <span class="db-bar" style="height:${m.ratio * 100}%"><b>${m.count}</b></span>
          </span>
          <span class="db-month">${m.label}<span class="db-sr">　${m.count}件</span></span>
        </li>`)}
      </ol>
    </div>
  </section>`;
}

function breakdownRow(d, theme, item, label) {
  return html`<tr>
    <th scope="row">${label}</th>
    <td>${item.count}件</td><td>${item.shareText}</td>
    <td>${item.count > 0
      ? html`<a class="db-link" href="${listUrl(theme, d, item.link)}" aria-label="${label}、${item.count}件の一覧へ">一覧へ →</a>`
      : '—'}</td>
  </tr>`;
}

const tableHead = (name) => html`<thead><tr>
  <th scope="col">${name}</th><th scope="col">件数</th><th scope="col">割合</th><th scope="col">該当申請</th>
</tr></thead>`;

function statusBreakdown(d, theme) {
  return html`<section class="db-panel db-states" aria-labelledby="db-states-title">
    <div class="db-caption"><h2 id="db-states-title">処理状態の内訳</h2><small>全${d.total}件</small></div>
    <table aria-labelledby="db-states-title">
      ${tableHead('処理状態')}
      ${theme === 'm' ? html`<tbody>${d.statuses.map(s => breakdownRow(d, theme, s, s.label))}</tbody>`
        : statusGroups(d).map(g => html`<tbody class="db-${g.key}">
            <tr class="db-group"><th scope="rowgroup" colspan="4">${g.label}</th></tr>
            ${g.items.map(s => breakdownRow(d, theme, s, s.label))}
          </tbody>`)}
    </table>
  </section>`;
}

function typeBreakdown(d, theme) {
  return html`<section class="db-panel db-types" aria-labelledby="db-types-title">
    <div class="db-caption"><h2 id="db-types-title">申請種別の内訳</h2><small>件数順</small></div>
    ${d.types.length ? html`<table aria-labelledby="db-types-title">
      ${tableHead('申請種別')}
      <tbody>${d.types.map(t => breakdownRow(d, theme, t, t.type))}</tbody>
    </table>` : html`<p>この条件に該当する申請はありません。</p>`}
  </section>`;
}

function view(d, theme) {
  const cards = theme === 'm' ? d.kpis.filter(item => item.key !== 'rate') : d.kpis;
  return html`<div class="mn-dashboard" data-theme="${theme}">
    <section class="db-controls" aria-label="集計条件">
      ${theme === 'm' ? html`<h2>集計条件</h2>` : html`<h1>ダッシュボード</h1>`}
      ${conditionFields(d, 'db')}
    </section>
    <div class="db-heading"><h2>処理状況</h2><small>${d.period.rangeText}</small></div>
    <div class="db-kpis">${cards.map(item => kpi(d, theme, item))}</div>
    <div class="db-panels">${monthlyChart(d)}${statusBreakdown(d, theme)}</div>
    ${typeBreakdown(d, theme)}
    <p class="db-basis">基準日　${d.refDate}</p>
  </div>`;
}

export function mountDashboard(root, theme) {
  const live = document.getElementById('poc-live');
  const name = theme === 'm' ? '御庭' : '型と彩';
  startDashboardPoc({ app: root, live, title: `ダッシュボード・${name}`, view: d => view(d, theme) });
}
