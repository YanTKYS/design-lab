import { attr, html } from '../../assets/js/html.js';
import { control, describedBy } from '../../assets/js/designs/form-control.js';
import { CHAPTERS, byName, startFormPoc } from '../shared/form-poc.js';

function steps(model, theme) {
  return html`<div class="mn-form-steps">
    ${theme === 'n' ? html`<h1>新規申請</h1>` : ''}
    <ol aria-label="申請の手順">
      ${model.steps.map((s) => html`<li ${attr('aria-current', s.current ? 'step' : null)}>
        <span class="mn-step-number">${s.number}</span>
        <span>${s.label}</span>
        ${s.current ? html`<small>現在</small>` : s.done ? html`<small>済</small>` : ''}
      </li>`)}
    </ol>
  </div>`;
}

function entry(f) {
  const id = `mn-input-${f.name}`;
  const input = control(f, {
    id,
    describedBy: describedBy(f.hint && `${id}-hint`, f.error && `${id}-error`),
    placeholder: f.example,
  });
  const mark = html`<small class="mn-form-mark">${f.required ? '必須' : '任意'}</small>`;
  return html`<div class="mn-form-field" data-name="${f.name}">
    ${f.control === 'checkbox' ? html`<div class="mn-form-label">${f.label} ${mark}</div>
        <label class="mn-agree">${input}<span>${f.checkLabel}</span></label>`
      : html`<label class="mn-form-label" for="${id}">${f.label} ${mark}</label>${input}`}
    ${f.hint ? html`<p id="${id}-hint" class="mn-form-hint">${f.hint}</p>` : ''}
    ${f.error ? html`<p id="${id}-error" class="mn-field-error"><b>要修正</b>　${f.error.text}</p>` : ''}
  </div>`;
}

function confirmed(f) {
  return html`<div class="mn-form-field" data-name="${f.name}">
    <span class="mn-form-label">${f.label}</span>
    <p class="mn-form-value">${f.display}</p>
    <button class="mn-form-link" type="button" data-action="form-back" data-field-name="${f.name}"
      aria-label="${f.label}を修正">修正</button>
  </div>`;
}

function chapters(model, item) {
  const fields = byName(model);
  return CHAPTERS.map((chapter) => html`<section id="mn-chapter-${chapter.id}" class="mn-form-chapter">
    <h2>${chapter.title}</h2>
    <div class="mn-form-fields">${chapter.fields.map((name) => item(fields[name]))}</div>
  </section>`);
}

function errors(model) {
  if (!model.errorCount) return '';
  return html`<section id="mn-form-errors" class="mn-form-errors" tabindex="-1" data-focus="error-summary"
    aria-labelledby="mn-form-errors-heading">
    <h2 id="mn-form-errors-heading">入力エラーが${model.errorCount}件あります</h2>
    <ul>${model.errorList.map((e) => html`<li><button type="button" class="mn-form-link"
      data-action="focus-field" data-field-name="${e.name}">${e.label}</button>　${e.text}</li>`)}</ul>
  </section>`;
}

function stage(model, theme) {
  if (model.step === 'edit') {
    return html`<div class="mn-form-tools" role="group" aria-label="比較用の入力例">
        <button type="button" class="mn-form-link" data-action="sample" data-kind="valid">入力例を入れる</button>
        <button type="button" class="mn-form-link" data-action="sample" data-kind="invalid">エラー例を入れる</button>
        <button type="button" class="mn-form-link" data-action="sample" data-kind="clear">クリア</button>
      </div>
      <form class="mn-form-sheet" novalidate aria-label="新規申請フォーム">
        ${errors(model)}${chapters(model, entry)}
        <div class="mn-form-actions"><button type="submit" class="mn-form-primary">入力内容の確認へ　→</button></div>
      </form>`;
  }
  if (model.step === 'confirm') {
    return html`<section class="mn-form-sheet">
      <h2 id="poc-sheet-title" tabindex="-1">入力内容の確認</h2>
      ${chapters(model, confirmed)}
      <div class="mn-form-actions">
        <button type="button" data-action="form-back">入力に戻る</button>
        <button type="button" class="mn-form-primary" data-action="form-confirm">申請する（試作）</button>
      </div>
    </section>`;
  }
  return html`<section class="mn-form-sheet mn-form-done">
    <h2 id="poc-sheet-title" tabindex="-1">受付完了（試作）</h2>
    <p>入力内容の送信・保存はありません。</p>
    <div class="mn-form-actions"><button type="button" class="mn-form-primary" data-action="form-restart">新しい申請を入力する</button>
      <a href="./${theme}-list.html">申請一覧へ</a>
    </div>
  </section>`;
}

export function mountForm(root, theme) {
  startFormPoc({
    app: root,
    live: document.getElementById('poc-live'),
    title: `新規申請（${theme === 'm' ? '御庭' : '型と彩'} 試作）— Design Lab`,
    view: (model) => html`<div class="mn-form mn-form-${theme}">
      ${steps(model, theme)}
      <div class="mn-form-body">${stage(model, theme)}</div>
    </div>`,
  });
}
