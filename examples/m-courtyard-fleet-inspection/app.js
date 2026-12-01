(() => {
  'use strict';

  const vehicles = [
    { id: 'VH-014', name: '軽バン 2号', status: '日程未確定', due: '2026-12-12', assignment: '施設管理班 · 資材運搬', previous: '2026年6月12日', note: '前輪の摩耗を確認。次回点検で空気圧と溝の深さを再確認する。' },
    { id: 'VH-021', name: '巡回車 1号', status: '予約済み', due: '2026-12-18', assignment: '道路管理班 · 市内巡回', previous: '2026年6月18日', note: '12月15日 10時に入庫予定。点検記録簿を車内に準備する。' },
    { id: 'VH-033', name: 'ワゴン 3号', status: '予約済み', due: '2027-01-09', assignment: '地域支援班 · 会場備品の輸送', previous: '2026年7月9日', note: '1月7日 13時に入庫予定。後部座席の固定具も確認する。' },
    { id: 'VH-042', name: '電動小型車 1号', status: '日程未確定', due: '2027-01-22', assignment: '庶務課 · 近距離の連絡便', previous: '2026年7月22日', note: '充電口に傷がないか確認。入庫日が決まり次第、利用予定を調整する。' },
  ];
  const form = document.querySelector('.filters');
  const fleet = document.querySelector('#fleet');
  const template = document.querySelector('#vehicle-template');
  let active = null;

  function setOpen(vehicle, open) {
    vehicle.panel.hidden = !open;
    vehicle.button.setAttribute('aria-expanded', String(open));
    vehicle.row.classList.toggle('is-open', open);
    vehicle.toggleLabel.textContent = open ? '閉じる' : '詳細を開く';
    active = open ? vehicle : null;
  }

  function toggle(vehicle) {
    if (active === vehicle) {
      setOpen(vehicle, false);
      vehicle.button.focus();
      return;
    }
    if (active) setOpen(active, false);
    setOpen(vehicle, true);
    vehicle.heading.focus();
  }

  const entries = vehicles.map(data => {
    const row = template.content.firstElementChild.cloneNode(true);
    const panel = row.querySelector('.record');
    const heading = panel.querySelector('h3');
    const button = row.querySelector('.vehicle-toggle');
    const entry = { data, row, panel, heading, button, toggleLabel: row.querySelector('.toggle-label') };
    const put = (selector, value) => { row.querySelector(selector).textContent = value; };
    panel.id = 'record-' + data.id;
    heading.id = 'heading-' + data.id;
    panel.setAttribute('aria-labelledby', heading.id);
    button.setAttribute('aria-controls', panel.id);
    put('.vehicle-name', data.name);
    put('.vehicle-id', data.id);
    put('.marker', data.status === '予約済み' ? '●' : '○');
    put('.status-label', data.status);
    heading.textContent = data.name;
    put('.assignment', data.assignment);
    put('.number dd', data.id);
    const due = row.querySelector('time');
    due.dateTime = data.due;
    due.textContent = data.due.replace(/^(\d+)-(\d+)-(\d+)$/, '$1年$2月$3日');
    put('.previous', data.previous);
    put('.note', data.note);
    button.addEventListener('click', () => toggle(entry));
    panel.querySelector('.close-record').addEventListener('click', () => toggle(entry));
    fleet.append(row);
    return entry;
  });

  function filter() {
    const query = form.elements.q.value.normalize('NFKC').trim().toLowerCase();
    const status = form.elements.status.value;
    let shown = 0;
    for (const entry of entries) {
      const { data, row } = entry;
      const matches = (!status || status === data.status) &&
        (data.name.toLowerCase().includes(query) || data.id.toLowerCase().includes(query));
      if (!matches && active === entry) setOpen(entry, false);
      row.hidden = !matches;
      if (matches) shown++;
    }
    document.querySelector('#result-count').textContent = entries.length + '台中' + shown + '台';
    document.querySelector('#empty').hidden = shown !== 0;
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    filter();
  });
  filter();
  setOpen(entries[0], true);
})();
