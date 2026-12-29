// 申請管理とユーティリティで共通の比較条件。各画面の入力値は扱わない。
export const WIDTHS = [
  { value: 'auto', label: '自動' },
  { value: '1280', label: '1280px' },
  { value: '1024', label: '1024px' },
  { value: '768', label: '768px' },
  { value: '375', label: '375px' },
];

export function readComparison(p, designIds) {
  const pick = (value, allowed, fallback) => (allowed.includes(value) ? value : fallback);
  const mode = pick(p.get('mode'), ['single', 'compare'], 'single');
  const left = pick(p.get(mode === 'compare' ? 'left' : 'design'), designIds, designIds[0]);
  let right = pick(p.get('right'), designIds, designIds[1]);
  if (mode === 'single' && right === left) right = designIds.find((id) => id !== left);
  const width = pick(p.get('width'), WIDTHS.map((w) => w.value), 'auto');
  return { mode, left, right, width };
}

export function writeComparison(p, state) {
  if (state.mode === 'compare') {
    p.set('mode', 'compare');
    p.set('left', state.left);
    p.set('right', state.right);
  } else {
    p.set('design', state.left);
  }
  if (state.width !== 'auto') p.set('width', state.width);
}

export function bindCopy(button, status) {
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      status.textContent = 'コピーしました';
    } catch {
      status.textContent = 'コピーできませんでした。アドレスバーの URL を利用してください';
    }
    setTimeout(() => {
      status.textContent = '';
    }, 4000);
  });
}
