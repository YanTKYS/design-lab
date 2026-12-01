import { attr, html } from '../html.js';

const TITLES = { list: '申請一覧', dashboard: '申請処理ダッシュボード' };
const FORM_TITLES = { edit: '新規申請', confirm: '入力内容の確認', done: '申請の入力が完了しました' };

export function shell(model, ctx, id, theme, view) {
  const title = model.screen === 'form' ? FORM_TITLES[model.form.step] : TITLES[model.screen] ?? TITLES.list;
  const heading = html`<h2 class="mn-title" tabindex="-1" data-focus="heading">${title}</h2>`;
  const nav = `${ctx.uid}-mn-nav`;
  return html`<div class="ds-${id}">
    <header class="mn-header ${ctx.ui.mnNav ? 'mn-nav-open' : ''}">
      <b class="brand">${model.system.org}</b><span class="system-name">${model.system.name}</span>
      <button class="mn-menu" type="button" aria-controls="${nav}" aria-expanded="${String(Boolean(ctx.ui.mnNav))}"
        data-action="toggle-ui" data-key="mnNav">メニュー</button>
      <nav class="app-nav" id="${nav}" aria-label="画面">
        ${model.nav.map(item => html`<a href="${ctx.navHref(item)}" data-action="nav" data-target="${item.id}"
          ${attr('aria-current', item.current && 'page')}>${item.label}</a>`)}
      </nav>
      <span class="user-name">${model.system.user}</span>
    </header>
    ${theme === 'm' ? html`<div class="mn-hero">${heading}</div>` : ''}
    <div class="mn-main">
      ${model.notice ? html`<div class="mn-notice" role="status"><p><strong>${model.notice.title}</strong>　${model.notice.text}</p>
        <button type="button" data-action="dismiss-notice">閉じる</button></div>` : ''}
      ${view(theme === 'n' ? heading : '')}
    </div>
  </div>`;
}
