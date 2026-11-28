/* =========================================================
   Router + interaksi umum (navigasi, sheet, stepper, toggle,
   pilihan chip, tab, toast). Navigasi memakai hash: #/f04
   ========================================================= */
(function () {
  const F = window.FAVO;
  const app = document.getElementById('app');
  const START = { fan: 'f01', mgr: 'm1' };
  let cleanup = null;
  let current = null;

  const groupOf = (id) => (F.screens[id] && F.screens[id].group) || (id && id[0] === 'f' ? 'fan' : 'mgr');

  function render(id) {
    const def = F.screens[id];
    if (!def) { console.warn('Layar tidak ditemukan:', id); return go(START.fan, true); }
    if (cleanup) { try { cleanup(); } catch (e) {} cleanup = null; }
    current = id;
    let inner;
    if (def.raw) inner = def.raw();
    else {
      inner = F.statusbar(def.dark) +
        `<div class="content ${def.contentClass || ''}">${def.body ? def.body() : ''}</div>` +
        (def.bottom ? def.bottom() : '') +
        (def.nav ? F.navbar(def.nav, def.active) : '');
    }
    app.innerHTML = `<div class="screen ${def.dark ? 'dark' : ''}" data-screen="${id}">${inner}</div>`;
    const root = app.firstElementChild;
    if (def.mount) { const c = def.mount(root); if (typeof c === 'function') cleanup = c; }
    recalc(root);
    syncSide(id);
    document.title = 'FAVO · ' + (def.title || id);
  }

  /* Riwayat layar milik aplikasi: tab & navbar tidak menambah riwayat,
     dan tombol yang menuju layar sebelumnya diperlakukan sebagai "kembali". */
  const stack = [];
  F._stack = stack;
  function go(id, replace) {
    const h = '#/' + id;
    if (replace) { history.replaceState(null, '', h); render(id); return; }
    if (location.hash === h) { render(id); return; }
    if (stack.length && stack[stack.length - 1] === id) { history.back(); return; }
    if (current) stack.push(current);
    location.hash = h;
  }
  F.go = go;
  F.back = function () {
    if (stack.length) history.back();
    else go(groupOf(current) === 'mgr' ? 'm1' : 'f04', true);
  };
  F._navCount = 0;
  F.resetHistory = () => { stack.length = 0; };

  window.addEventListener('hashchange', () => {
    const id = location.hash.replace('#/', '') || START.fan;
    if (stack.length && stack[stack.length - 1] === id) stack.pop();
    render(id);
  });

  /* ---------- Toast ---------- */
  F.toast = function (msg) {
    const scr = app.querySelector('.screen');
    if (!scr) return;
    scr.querySelectorAll('.toast').forEach((t) => t.remove());
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = F.icon('check', 18, '#fff') + '<span>' + msg + '</span>';
    scr.appendChild(t);
    setTimeout(() => t.remove(), 1900);
  };

  /* ---------- Sheet ---------- */
  F.openSheet = function (name) {
    const def = F.screens[current];
    const fn = def && def.sheets && def.sheets[name];
    if (!fn) return;
    const scr = app.querySelector('.screen');
    scr.insertAdjacentHTML('beforeend', fn());
    const ov = scr.lastElementChild;
    if (def.sheetMount && def.sheetMount[name]) def.sheetMount[name](ov);
  };
  F.closeSheet = function () { app.querySelectorAll('.overlay').forEach((o) => o.remove()); };

  /* ---------- Hitung total otomatis dari stepper ber-harga ---------- */
  function recalc(root) {
    const steps = root.querySelectorAll('[data-stepper][data-price]');
    if (!steps.length) return;
    let qty = 0, total = 0;
    steps.forEach((s) => { const q = +s.querySelector('.val').textContent; qty += q; total += q * +s.dataset.price; });
    const def = F.screens[current] || {};
    const unit = def.unit || 'tiket';
    root.querySelectorAll('[data-total]').forEach((e) => (e.textContent = F.rp(total)));
    root.querySelectorAll('[data-sum]').forEach((e) => (e.textContent = qty + ' ' + unit + (def.sumNote ? ' · ' + def.sumNote : '')));
    root.querySelectorAll('[data-need-qty]').forEach((b) => (b.disabled = qty === 0));
  }

  /* ---------- Delegasi klik ---------- */
  app.addEventListener('click', (e) => {
    const el = (sel) => e.target.closest(sel);
    let t;

    // stepper
    if ((t = el('[data-stepper] button'))) {
      const s = t.closest('[data-stepper]');
      const v = s.querySelector('.val');
      let n = +v.textContent + (t.classList.contains('plus') ? 1 : -1);
      n = Math.max(+s.dataset.min, Math.min(+s.dataset.max, n));
      v.textContent = n;
      recalc(app.firstElementChild);
      const def = F.screens[current];
      if (def && def.onChange) def.onChange(app.firstElementChild);
      return;
    }
    if ((t = el('[data-toggle]'))) { t.classList.toggle('on'); const def = F.screens[current]; if (def && def.onChange) def.onChange(app.firstElementChild); return; }
    if ((t = el('[data-radio]'))) {
      const g = t.dataset.radio; const scope = t.closest('.sheet') || app;
      scope.querySelectorAll(`[data-radio="${g}"]`).forEach((r) => { r.classList.remove('on'); const c = r.closest('.card'); if (c) c.classList.remove('sel'); });
      t.classList.add('on'); const c = t.closest('.card'); if (c) c.classList.add('sel');
    }
    if ((t = el('[data-radio-card]'))) {
      const r = t.querySelector('[data-radio]');
      if (r) { const g = r.dataset.radio; const scope = t.closest('.sheet') || app; scope.querySelectorAll(`[data-radio="${g}"]`).forEach((x) => { x.classList.remove('on'); const c = x.closest('.card'); if (c) c.classList.remove('sel'); }); r.classList.add('on'); t.classList.add('sel'); }
    }
    if ((t = el('[data-check]'))) { const on = !t.classList.contains('on'); t.classList.toggle('on', on); t.innerHTML = on ? F.icon('check', 14, '#fff', 3) : ''; }
    // grup chip: data-group="nama" → yang dipilih jadi hitam
    if ((t = el('[data-group]'))) {
      const g = t.dataset.group; const multi = t.hasAttribute('data-multi');
      const scope = t.closest('.sheet') || app;
      if (multi) { const on = !t.classList.contains('ink'); t.classList.toggle('ink', on); t.classList.toggle('white', !on); }
      else scope.querySelectorAll(`[data-group="${g}"]`).forEach((c) => { const on = c === t; if (c.classList.contains('chip')) { c.classList.toggle('ink', on); c.classList.toggle('white', !on); } else c.classList.toggle('sel', on); });
      const def = F.screens[current]; if (def && def.onSelect) def.onSelect(g, t, app.firstElementChild);
    }
    // tab garis bawah
    if ((t = el('.tabs .tb')) && !t.hasAttribute('data-go')) { t.parentElement.querySelectorAll('.tb').forEach((x) => x.classList.toggle('on', x === t)); const def = F.screens[current]; if (def && def.onTab) def.onTab(t, app.firstElementChild); }
    if ((t = el('.seg button'))) { t.parentElement.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === t)); const def = F.screens[current]; if (def && def.onTab) def.onTab(t, app.firstElementChild); }

    if ((t = el('[data-toast]'))) F.toast(t.dataset.toast);
    if ((t = el('[data-close]'))) { F.closeSheet(); if (!t.hasAttribute('data-go')) return; }
    if ((t = el('[data-sheet]'))) { F.openSheet(t.dataset.sheet); return; }
    if ((t = el('[data-back]'))) { F.closeSheet(); F.back(); return; }
    if ((t = el('[data-go]'))) {
      const id = t.dataset.go; F.closeSheet();
      const delay = t.hasAttribute('data-toast') ? 350 : 0;
      // tab, navbar, atau tombol pindah bagian → ganti layar tanpa menambah riwayat
      const swap = t.hasAttribute('data-replace') || t.hasAttribute('data-nav') || !!t.closest('.tabs');
      // panah kembali yang punya tujuan tetap → kembali bila ada riwayat
      const isBack = t.matches('.ib[aria-label="arrow-left"]') && stack.length;
      setTimeout(() => { if (isBack) F.back(); else go(id, swap); }, delay);
    }
  });

  /* ---------- Panel samping (desktop) ---------- */
  const jump = document.getElementById('jump');
  function fillJump(mode) {
    jump.innerHTML = F.order.filter((id) => groupOf(id) === mode).map((id) => `<option value="${id}">${F.screens[id].title || id}</option>`).join('');
  }
  function syncSide(id) {
    const mode = groupOf(id);
    document.querySelectorAll('[data-mode]').forEach((b) => b.classList.toggle('on', b.dataset.mode === mode));
    if (jump.dataset.mode !== mode) { fillJump(mode); jump.dataset.mode = mode; }
    jump.value = id;
  }
  jump.addEventListener('change', () => { stack.length = 0; go(jump.value, true); });
  document.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => { stack.length = 0; go(START[b.dataset.mode], true); }));
  document.getElementById('reset').addEventListener('click', () => { if (F.store) F.store.reset(); stack.length = 0; go(START[groupOf(current)], true); });

  render(location.hash.replace('#/', '') || START.fan);
})();
