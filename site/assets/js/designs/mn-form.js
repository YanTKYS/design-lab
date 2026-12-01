import { attr, html } from '../html.js';
import { control, describedBy, fieldId } from './form-control.js';

const CHAPTERS = [
  { id: 'applicant', title: '申請者情報', fields: ['name', 'kana', 'email', 'phone'] },
  { id: 'procedure', title: '手続きの内容', fields: ['type', 'date', 'body'] },
  { id: 'consent', title: '確認事項', fields: ['agree'] },
];

function steps(model, theme, heading) {
  return html`<div class="mn-form-steps">
    ${theme === 'n' ? heading : ''}
    <ol aria-label="申請の手順">
      ${model.steps.map((s) => html`<li ${attr('aria-current', s.current ? 'step' : null)}>
        <span class="mn-step-number">${s.number}</span>
        <span>${s.label}</span>
        ${s.current ? html`<small>現在</small>` : s.done ? html`<small>済</small>` : ''}
      </li>`)}
    </ol>
  </div>`;
}

function entry(f, ctx) {
  const id = fieldId(ctx, 'mn', f.name);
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
    <button class="mn-form-link" type="button" data-action="form-back" data-goto-field="${f.name}"
      aria-label="${f.label}を修正">修正</button>
  </div>`;
}

function chapters(model, ctx, item) {
  const fields = Object.fromEntries(model.fields.map(f => [f.name, f]));
  return CHAPTERS.map((chapter) => html`<section data-chapter="${chapter.id}" class="mn-form-chapter">
    <h3>${chapter.title}</h3>
    <div class="mn-form-fields">${chapter.fields.map((name) => item(fields[name], ctx))}</div>
  </section>`);
}

function errors(model, ctx) {
  if (!model.errorCount) return '';
  return html`<section class="mn-form-errors" tabindex="-1" data-focus="error-summary"
    aria-labelledby="${ctx.uid}-mn-errors">
    <h2 id="${ctx.uid}-mn-errors">入力エラーが${model.errorCount}件あります</h2>
    <ul>${model.errorList.map((e) => html`<li><button type="button" class="mn-form-link"
      data-action="focus-field" data-goto-field="${e.name}">${e.label}</button>　${e.text}</li>`)}</ul>
  </section>`;
}

function stage(model, ctx) {
  if (model.step === 'edit') {
    return html`<form class="mn-form-sheet" data-form="entry" novalidate aria-label="新規申請フォーム">
        ${errors(model, ctx)}${chapters(model, ctx, entry)}
        <div class="mn-form-actions"><button type="submit" class="mn-form-primary">入力内容の確認へ　→</button></div>
      </form>`;
  }
  if (model.step === 'confirm') {
    return html`<section class="mn-form-sheet">
      ${chapters(model, ctx, confirmed)}
      <div class="mn-form-actions">
        <button type="button" data-action="form-back">入力に戻る</button>
        <button type="button" class="mn-form-primary" data-action="form-confirm">申請する（デモ）</button>
      </div>
    </section>`;
  }
  return html`<section class="mn-form-sheet mn-form-done">
    <p>デモのため、入力内容は送信・保存されません。</p>
    <div class="mn-form-actions"><button type="button" class="mn-form-primary" data-action="form-restart">新しい申請を入力する</button>
      <button type="button" data-action="nav" data-target="applications">申請一覧へ</button>
    </div>
  </section>`;
}

export function formPage(model, ctx, theme, heading) {
  return html`<div class="mn-form mn-form-${theme}">
    ${steps(model.form, theme, heading)}
    <div class="mn-form-body">${stage(model.form, ctx)}</div>
  </div>`;
}
