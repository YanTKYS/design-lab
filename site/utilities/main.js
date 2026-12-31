import { bindCopy, WIDTHS } from '../assets/js/comparison.js';
import { html } from '../assets/js/html.js';
import { patch } from '../assets/js/morph.js';
import { failure, finish, isSample, lineAt, offsetOf } from './deep.js';
import { deepBody } from './deep-views.js';
import {
  addShape, createDeepWork, createWork, designs, hasDeep, moveShape, readSettings, screens, shareUrl,
} from './model.js';
import { select, workspace } from './views.js';

const controls = document.querySelector('#lab-controls');
const panes = document.querySelector('#lab-panes');
const live = document.querySelector('#lab-live');
let settings = readSettings(location.search);
const work = createWork();
const deepWork = createDeepWork();
const deep = () => settings.study === 'deep' && hasDeep(settings.screen);
const current = () => (deep() ? deepWork : work)[settings.screen];
const comparing = () => settings.mode === 'compare';

bindCopy(document.querySelector('#lab-copy'), document.querySelector('.lab-share__status'));

function renderControls() {
  const { screen, mode, left, right, width, study } = settings;
  return html`
    ${select('screen', '題材', screens, screen)}
    ${hasDeep(screen)
      ? select('study', '条件', [['', '標準'], ['deep', '深掘り']], study)
      : select('study', '条件', [['', '標準のみ']], '', true)}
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
  const data = screen === 'tools' ? { ...current(), mini: settings.mini } : current();
  const markup = (comparing() ? [left, right] : [left]).map((id, index) => {
    const [, name, description] = designs.find(([key]) => key === id);
    const side = comparing() ? (index ? '右' : '左') : '';
    return html`<section class="pane" id="pane-${index}" data-design="${id}" aria-label="${side} ${name}">
      <header class="pane__head">
        ${side && html`<span class="pane__side">${side}</span>`}
        <strong>${name}</strong><span>${description}</span>
      </header>
      <div class="pane__frame">
        <div class="pane__scroll" id="scroll-${index}-${id}-${data.mini || screen}${deep() && '-deep'}">
          ${workspace(id, screen, data, deep() ? deepBody(id, screen, data) : null)}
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
  if (changes.screen || (!settings.study && isSample(settings.mini))) settings.mini = '';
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
    if (deep()) deepWork[screen] = createDeepWork()[screen];
    else work[screen] = createWork()[screen];
    renderPanes();
    live.textContent = '題材を初期状態に戻しました';
  }
});

panes.addEventListener('input', ({ target }) => {
  const { name, value } = target;
  const state = current();
  if (settings.screen === 'canvas') state.shapes[state.selected][name] = value;
  else state[name] = value;
  if (settings.screen === 'pdf') state.stage = 'ready';
  if (deep() && name === 'text' && settings.screen === 'markdown') state.line = lineAt(value, target.selectionStart);
  renderPanes();
  followPreview();
});

// 深掘り条件の原稿：編集中の行を、見出しとプレビューの位置に対応づける。
/** 各プレビューを編集中の行へ送る。すでに見えていれば動かさない。 */
function followPreview(force = false) {
  if (!deep()) return;
  for (const box of panes.querySelectorAll('.u-preview')) {
    const block = box.querySelector('.is-current');
    if (!block) continue;
    const view = box.getBoundingClientRect();
    const { top, bottom } = block.getBoundingClientRect();
    if (force || top < view.top || bottom > view.bottom) box.scrollTop += top - view.top - 16;
  }
}

/** 折り返しを含む行の位置まで原稿を送る。同じ幅・書体の写しで高さを測る。 */
function scrollSource(area, line) {
  const style = getComputedStyle(area);
  const copy = document.createElement('div');
  for (const name of ['font', 'letterSpacing', 'tabSize', 'overflowWrap', 'wordBreak']) copy.style[name] = style[name];
  Object.assign(copy.style, {
    position: 'absolute', visibility: 'hidden', whiteSpace: 'pre-wrap',
    width: `${area.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)}px`,
  });
  copy.textContent = area.value.split('\n').slice(0, line).join('\n');
  document.body.append(copy);
  area.scrollTop = copy.offsetHeight;
  copy.remove();
}

function editLine(pane, line) {
  Object.assign(current(), { line, view: 'source', outlineOpen: false });
  renderPanes();
  const area = pane.querySelector('textarea');
  const offset = offsetOf(area.value, line);
  area.focus({ preventScroll: true });
  area.setSelectionRange(offset, offset);
  area.closest('.u-panel').scrollIntoView({ block: 'nearest' });
  panes.querySelectorAll('textarea').forEach((other) => scrollSource(other, line));
  followPreview(true);
}

/** 示している行が見えていればその行、送って見えなくなっていれば見えている先頭の行。 */
function shownLine(box) {
  const view = box.getBoundingClientRect();
  const visible = [...box.querySelectorAll('[data-line]')].filter((el) => {
    const { top, bottom } = el.getBoundingClientRect();
    return top >= view.top - 1 && bottom <= view.bottom + 1;
  });
  const block = visible.find((el) => el.matches('.is-current')) ?? visible[0] ?? box.querySelector('.is-current');
  return Number(block?.dataset.line ?? 0);
}

for (const type of ['keyup', 'click']) {
  panes.addEventListener(type, ({ target }) => {
    if (!deep() || !target.matches('.u-source textarea')) return;
    const line = lineAt(target.value, target.selectionStart);
    if (line === current().line) return;
    current().line = line;
    renderPanes();
    followPreview();
  });
}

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
  current().text = area.value;
  if (deep()) current().line = lineAt(area.value, area.selectionStart);
  area.focus();
}

function convert(button) {
  const state = current();
  const attempts = state.log?.length;
  state.stage = 'busy';
  // disabled でフォーカスを失う前に進捗に移す。
  button.parentElement.querySelector('[role="status"]').focus();
  setTimeout(() => {
    // 中止・再試行のあとに、前の試行の結果を書き込まない。
    if (state.stage !== 'busy' || state.log?.length !== attempts) return;
    const problem = state.log && failure(state);
    if (state.log) finish(state, problem ? 'failed' : 'done');
    else state.stage = 'done';
    if (state !== current()) return;
    renderPanes();
    if (!problem) return;
    live.textContent = `${problem.reason}${problem.remedy}`;
    // 結果を待っている間だけ、直す操作まで見える位置へ送る。別の場所を操作中なら動かさない。
    const waiting = document.activeElement.closest('.u-result');
    waiting?.querySelector('[data-action="field"]').scrollIntoView({ block: 'nearest' });
  }, 1200);
}

panes.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  const pane = event.target.closest('.pane');
  if (!button) {
    const block = deep() && event.target.closest('.u-preview [data-line]');
    // 文字を選択しているときは、読む操作を優先して移動しない。
    if (block && getSelection().isCollapsed) editLine(pane, Number(block.dataset.line));
    return;
  }
  const { value, dataset: { action } } = button;
  switch (action) {
    case 'category': current().category = value; break;
    case 'relax':
      if (value !== 'category') current().query = '';
      if (value !== 'query') current().category = 'すべて';
      renderPanes();
      // 押したボタンは消えるため、件数へ移して次の Tab で結果に進めるようにする。
      pane.querySelector('.u-count').focus();
      return;
    case 'open':
    case 'home': {
      const task = action === 'home' ? 'tools' : value;
      const opened = settings.mini || settings.screen;
      if (action === 'open' && deep()) {
        const { tools } = deepWork;
        tools.recent = [value, ...tools.recent.filter((id) => id !== value)].slice(0, 3);
      }
      if (screens.some(([id]) => id === task)) navigate({ screen: task });
      else navigate({ mini: task });
      // 深掘り条件では、一覧の先頭ではなく開いた機能の位置へ戻す。
      const origin = action === 'home' && deep()
        && (pane.querySelector(`.u-tool[value="${opened}"]`) ?? pane.querySelector(`.u-recent [value="${opened}"]`));
      (origin || pane.querySelector('h2')).focus();
      return;
    }
    case 'cancel':
      finish(current(), 'canceled');
      button.parentElement.querySelector('[role="status"]').focus();
      break;
    case 'field': pane.querySelector(`[name="${value}"]`).focus(); return;
    case 'outline': current().outlineOpen = !current().outlineOpen; break;
    case 'heading':
    case 'to-source':
      editLine(pane, action === 'heading' ? Number(value) : shownLine(pane.querySelector('.u-preview')));
      return;
    case 'to-preview': {
      current().view = 'preview';
      renderPanes();
      const box = pane.querySelector('.u-preview');
      box.focus({ preventScroll: true });
      box.closest('.u-panel').scrollIntoView({ block: 'nearest' });
      followPreview(true);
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
  followPreview();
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
