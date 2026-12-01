(() => {
  'use strict';

  const form = document.querySelector('#registration');
  const panels = [form, document.querySelector('#review'), document.querySelector('#done')];
  const headings = panels.map(panel => panel.querySelector('h2'));
  const steps = [...document.querySelectorAll('.steps li')];
  const fields = [
    { input: form.elements.person, message: '氏名を入力してください。' },
    { input: form.elements.email, message: '受け取れるメールアドレスを入力してください。' },
    { input: form.elements.workshop, message: '参加する講座を選択してください。' },
    { input: form.elements.agree, message: '参加条件を読み、確認欄にチェックしてください。' },
  ];

  function showStep(index, focus = true) {
    panels.forEach((panel, i) => { panel.hidden = i !== index; });
    steps.forEach((step, i) => {
      if (i === index) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
      step.querySelector('.current').hidden = i !== index;
    });
    if (focus) headings[index].focus();
  }

  function validate(field) {
    const { input, message } = field;
    const valid = input.validity.valid && (input !== form.elements.person || Boolean(input.value.trim()));
    const error = document.getElementById(input.id + '-error');
    if (valid) input.removeAttribute('aria-invalid');
    else input.setAttribute('aria-invalid', 'true');
    error.textContent = valid ? '' : '入力エラー：' + message;
    error.hidden = valid;
    return valid;
  }

  // ネイティブの制約を使い、文言の表示・関連付けとフォーカス移動をこの見本が担う。
  form.noValidate = true;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const invalid = fields.filter(field => !validate(field));
    if (invalid.length) {
      invalid[0].input.focus();
      return;
    }
    for (const name of ['person', 'email', 'workshop']) {
      document.getElementById('review-' + name).textContent = form.elements[name].value.trim();
    }
    showStep(1);
  });

  form.addEventListener('input', event => {
    if (event.isComposing || !event.target.hasAttribute('aria-invalid')) return;
    const field = fields.find(({ input }) => input === event.target);
    if (field) validate(field);
  });

  document.querySelector('#back').addEventListener('click', () => showStep(0));
  document.querySelector('#finish').addEventListener('click', () => {
    form.reset();
    for (const name of ['person', 'email', 'workshop']) {
      document.getElementById('review-' + name).textContent = '';
    }
    showStep(2);
  });
  document.querySelector('#restart').addEventListener('click', () => showStep(0));
  showStep(0, false);
})();
