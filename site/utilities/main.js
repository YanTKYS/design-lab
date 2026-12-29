import { bindCopy, WIDTHS } from '../assets/js/comparison.js';
import { html } from '../assets/js/html.js';
import { patch } from '../assets/js/morph.js';
import { addShape, createWork, designs, moveShape, readSettings, screens, shareUrl } from './model.js';
import { select, workspace } from './views.js';

const controls = document.querySelector('#lab-controls');
const panes = document.querySelector('#lab-panes');
const live = document.querySelector('#lab-live');
let settings = readSettings(location.search);
const work = createWork();
let conversion;
const comparing = () => settings.mode === 'compare';

bindCopy(document.querySelector('#lab-copy'), document.querySelector('.lab-share__status'));

function renderControls() {
  const { screen, mode, left, right, width } = settings;
  return html`
    ${select('screen', '題材', screens, screen)}
    <div class="lab-seg" role="radiogroup" aria-label="表示">
      ${[['single', '単独表示'], ['compare', '左右比較']].map(([id, name]) =>
        html`<label class="lab-seg__item"><input type="radio" name="mode" value="${id}" ${mode === id ? 'checked' : ''}><span>${name}</span></label>`)}
    </div>
    <div class="lab-group">
      ${select('left', comparing() ? '左' : 'デザイン', designs, left)}
      ${comparing() && html`<button class="lab-button" id="swap">入れ替え</button>${select('right', '右', designs, right)}`}
    </div>
    ${select('width', '表示幅', WIDTHS.map((w) => [w.value, w.label]), width)}
    <button class="lab-button" id="reset">題材をリセット</button>`;
}

function renderPanes() {
  const { screen, left, right } = settings;
  const data = screen === 'tools' ? { ...work.tools, mini: settings.mini } : work[screen];
  const markup = (comparing() ? [left, right] : [left]).map((id, index) => {
    const [, name, description] = designs.find(([key]) => key === id);
    const side = comparing() ? (index ? '右' : '左') : '';
    return html`<section class="pane" id="pane-${index}" data-design="${id}" aria-label="${side} ${name}">
      <header class="pane__head">
        ${side && html`<span class="pane__side">${side}</span>`}
        <strong>${name}</strong><span>${description}</span>
      </header>
      <div class="pane__frame">
        <div class="pane__scroll" id="scroll-${index}-${id}-${data.mini || screen}">
          ${workspace(id, screen, data)}
        </div>
      </div>
    </section>`;
  });
  patch(panes, html`${markup}`.toString());
}

function render() {
  document.body.dataset.mode = settings.mode;
  patch(controls, renderControls().toString());
  panes.dataset.width = settings.width;
  panes.style.setProperty('--frame-width', settings.width === 'auto' ? '' : `${settings.width}px`);
  renderPanes();
}

function navigate(changes) {
  Object.assign(settings, changes);
  if (changes.mode === 'compare' && settings.left === settings.right) {
    settings.right = designs.find(([id]) => id !== settings.left)[0];
  }
  if (changes.screen) settings.mini = '';
  history.pushState(null, '', shareUrl(settings));
  render();
}

window.addEventListener('popstate', () => {
  settings = readSettings(location.search);
  render();
});

controls.addEventListener('change', ({ target }) => navigate({ [target.name]: target.value }));
controls.addEventListener('click', ({ target }) => {
  if (target.id === 'swap') {
    navigate({ left: settings.right, right: settings.left });
    live.textContent = '左右を入れ替えました';
  } else if (target.id === 'reset') {
    const { screen } = settings;
    if (screen === 'pdf') clearTimeout(conversion);
    work[screen] = createWork()[screen];
    renderPanes();
    live.textContent = '題材を初期状態に戻しました';
  }
});

panes.addEventListener('input', ({ target }) => {
  const { name, value } = target;
  const state = work[settings.screen];
  if (settings.screen === 'canvas') state.shapes[state.selected][name] = value;
  else state[name] = value;
  if (settings.screen === 'pdf') state.stage = 'ready';
  renderPanes();
});

function format(area, action) {
  let start = area.selectionStart;
  const end = area.selectionEnd;
  const text = area.value;
  if (action !== 'bold') start = text.slice(0, start).lastIndexOf('\n') + 1;
  const part = text.slice(start, end);
  const replacement = action === 'bold'
    ? `**${part || '太字'}**`
    : part.split('\n').map((line) => (action === 'heading' ? '## ' : '- ') + line.replace(/^(##? |- )/, '')).join('\n');
  area.setRangeText(replacement, start, end, 'end');
  if (!part && action === 'bold') area.setSelectionRange(start + 2, start + 4);
  work.markdown.text = area.value;
  area.focus();
}

function convert(button) {
  work.pdf.stage = 'busy';
  // disabled でフォーカスを失う前に進捗に移す。
  const status = button.parentElement.querySelector('[role="status"]');
  status.focus();
  conversion = setTimeout(() => {
    work.pdf.stage = 'done';
    if (settings.screen === 'pdf') renderPanes();
  }, 1200);
}

panes.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  const pane = button.closest('.pane');
  const { value, dataset: { action } } = button;
  switch (action) {
    case 'category': work.tools.category = value; break;
    case 'open':
    case 'home': {
      const task = action === 'home' ? 'tools' : value;
      if (screens.some(([id]) => id === task)) navigate({ screen: task });
      else navigate({ mini: task });
      pane.querySelector('h2').focus();
      return;
    }
    case 'convert': convert(button); break;
    case 'format': format(pane.querySelector('textarea'), value); break;
    case 'shape': work.canvas.selected = Number(value); break;
    case 'add':
      addShape(work.canvas, value);
      renderPanes();
      pane.querySelector('.u-board [aria-pressed="true"]').focus();
      return;
    case 'move': live.textContent = moveShape(work.canvas, value); break;
    default: return;
  }
  renderPanes();
});

panes.addEventListener('keydown', (event) => {
  if (event.target.dataset.action !== 'shape' || !event.key.startsWith('Arrow')) return;
  event.preventDefault();
  work.canvas.selected = Number(event.target.value);
  live.textContent = moveShape(work.canvas, event.key.slice(5).toLowerCase());
  renderPanes();
});

// 不明なパラメーターはコピー先にも持ち込まない。
history.replaceState(null, '', shareUrl(settings));
render();
