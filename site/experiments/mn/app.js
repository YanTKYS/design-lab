import { SYSTEM } from '../../assets/js/data.js';
import { attr, html } from '../../assets/js/html.js';

const pages = { list: '申請一覧', form: '新規申請', dashboard: 'ダッシュボード' };
const names = { m: '御庭', n: '型と彩' };
const { theme, screen } = document.body.dataset;
const root = document.querySelector('#screen');

root.insertAdjacentHTML('beforebegin', html`
  <a class="skip" href="#screen">本文へ移動</a>
  <header class="app-header">
    <a class="brand" href="./" aria-label="さくら野市・試作の比較ハブへ">${SYSTEM.org}</a>
    <span class="system-name">${SYSTEM.name}</span>
    <nav class="app-nav" aria-label="画面">
      ${Object.entries(pages).map(([key, label]) => html`
        <a href="${theme}-${key}.html" ${attr('aria-current', screen === key ? 'page' : null)}>${label}</a>
      `)}
    </nav>
    <span class="user-name">${SYSTEM.user}</span>
  </header>
  ${theme === 'm' ? html`<div class="hero"><span class="crest" aria-hidden="true"></span><h1>${pages[screen]}</h1></div>` : ''}
`);

root.insertAdjacentHTML('afterend', html`
  <footer class="trial-links">
    <span>${names[theme]}｜独立試作。架空データを使用し、入力内容の送信・保存は行いません。</span>
    <a href="./">2案の比較ハブ</a>
    <a href="../../compare/">比較サイト本体</a>
  </footer>
`);

const mount = {
  list: async () => (await import('./list.js')).mountList(root, theme),
  form: async () => (await import('./form.js')).mountForm(root, theme),
  dashboard: async () => (await import('./dashboard.js')).mountDashboard(root, theme),
};
await mount[screen]();
