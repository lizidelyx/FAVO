/* =========================================================
   FAVO UI kit — helper yang mengembalikan string HTML.
   Semua layar memakai helper ini supaya tampilannya konsisten
   dengan komponen Figma (Button, Chip, TopBar, NavBar, dll).
   ========================================================= */
(function () {
  const F = (window.FAVO = window.FAVO || {});
  F.screens = {};
  F.order = [];

  /* Daftarkan layar.
     def = { title, group:'fan'|'mgr', nav:'fan'|'mgr'|null, active:'Beranda',
             body:()=>html, bottom:()=>html, raw:()=>html (layar penuh custom),
             dark:false, contentClass:'', mount:(root)=>cleanupFn, sheets:{nama:()=>html} } */
  F.screen = function (id, def) {
    if (!F.screens[id]) {
      const at = def.after ? F.order.indexOf(def.after) : -1;
      if (at >= 0) F.order.splice(at + 1, 0, id); else F.order.push(id);
    }
    F.screens[id] = def;
  };

  const esc = (s) => String(s);
  F.esc = esc;

  /* ---------- Ikon ---------- */
  F.icon = function (name, size = 20, color = 'currentColor', sw = 2) {
    const body = (window.ICONS || {})[name] || '';
    return `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  };

  /* ---------- Maskot bintang bermata ---------- */
  const COLORS = { cream: '#FFFFFF', yellow: '#FFE59A', pink: '#FFB5C1', mint: '#B7E1D1', blue: '#A9D3FF', white: '#FFFFFF', ink: '#111111' };
  F.color = (c) => (c && c.startsWith('#') ? c : `var(--${c})`);
  function starPath(cx, cy, R, r) {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? R : r;
      d += (i ? 'L' : 'M') + (cx + rad * Math.cos(ang)).toFixed(1) + ' ' + (cy + rad * Math.sin(ang)).toFixed(1);
    }
    return d + 'Z';
  }
  const STAR = starPath(60, 62, 46, 26);
  F.mascot = function (color = 'cream', size = 80) {
    const fill = COLORS[color] || color;
    const h = Math.round((size * 114) / 120);
    return `<svg class="mascot" width="${size}" height="${h}" viewBox="0 0 120 114" aria-hidden="true">
      <path d="${STAR}" fill="${fill}" stroke="${fill}" stroke-width="16" stroke-linejoin="round"/>
      <ellipse cx="52" cy="60" rx="4.6" ry="6.2" fill="#111"/><ellipse cx="67" cy="60" rx="4.6" ry="6.2" fill="#111"/>
      <circle cx="53.4" cy="57.6" r="1.5" fill="#fff"/><circle cx="68.4" cy="57.6" r="1.5" fill="#fff"/>
    </svg>`;
  };

  F.avatar = function (bg = 'pink', size = 48, mc = 'cream') {
    return `<span class="avatar" style="width:${size}px;height:${size}px;background:${F.color(bg)}">${F.mascot(mc, Math.round(size * 0.8))}</span>`;
  };
  /* Kotak ilustrasi (pengganti foto). w boleh angka atau '100%' */
  F.art = function (bg = 'pink', w = 120, h = 120, ms, mc = 'cream', radius = 16) {
    const W = typeof w === 'number' ? w + 'px' : w;
    const m = ms || Math.round(Math.min(typeof w === 'number' ? w : 300, h) * 0.6);
    return `<div class="art" style="width:${W};height:${h}px;background:${F.color(bg)};border-radius:${radius}px">${F.mascot(mc, m)}</div>`;
  };

  /* ---------- Teks & layout kecil ---------- */
  F.t = (txt, cls = 'body', extra = '') => `<div class="${cls}" ${extra}>${txt}</div>`;
  F.hr = () => `<div class="hr"></div>`;

  /* ---------- Chip ---------- */
  F.chip = function (text, color = 'yellow', size = 'm', attrs = '') {
    return `<span class="chip ${color} ${size}" ${attrs}>${text}</span>`;
  };

  /* ---------- Tombol ---------- */
  F.btn = function (label, o = {}) {
    const type = o.type || 'primary';
    const ic = o.icon ? F.icon(o.icon, 18) : '';
    const attrs = [o.go ? `data-go="${o.go}"` : '', o.back ? 'data-back' : '', o.toast ? `data-toast="${o.toast}"` : '', o.sheet ? `data-sheet="${o.sheet}"` : '', o.close ? 'data-close' : '', o.attrs || ''].join(' ');
    return `<button class="btn ${type} ${o.sm ? 'sm' : ''} ${o.full ? 'full' : ''}" ${attrs} style="${o.grow ? 'flex:1;' : ''}${o.style || ''}">${ic}${label}</button>`;
  };
  F.cartBtn = (go = 'f12', label = 'Keranjang') => `<button class="btn secondary" data-go="${go}" data-toast="Ditambahkan ke keranjang">${F.icon('cart-plus', 20)}${label}</button>`;

  /* ---------- Icon button & icon circle ---------- */
  F.ib = function (icon, o = {}) {
    const attrs = [o.go ? `data-go="${o.go}"` : '', o.back ? 'data-back' : '', o.sheet ? `data-sheet="${o.sheet}"` : '', o.toast ? `data-toast="${o.toast}"` : '', o.attrs || ''].join(' ');
    return `<button class="ib ${o.cls || ''}" ${attrs} aria-label="${icon}">${F.icon(icon, o.size || 20)}${o.dot ? `<span class="dot">${o.dot}</span>` : ''}</button>`;
  };
  F.cic = function (icon, bg = 'yellow', size = 40, isz = 20, color = 'currentColor') {
    return `<span class="cic" style="width:${size}px;height:${size}px;background:${F.color(bg)}">${F.icon(icon, isz, color)}</span>`;
  };

  /* ---------- Top bar (kembali · judul · aksi) ---------- */
  F.top = function (title, right, o = {}) {
    const left = o.noBack ? `<span class="ib hidden"></span>` : F.ib('arrow-left', { back: !o.backGo, go: o.backGo });
    const r = right ? F.ib(right, { go: o.rightGo, sheet: o.rightSheet, toast: o.rightToast }) : `<span class="ib hidden"></span>`;
    return `<div class="topbar">${left}<div class="tb-title">${title}</div>${r}</div>`;
  };

  /* ---------- Section header ---------- */
  F.sh = function (title, more, go) {
    return `<div class="sh"><span class="lab">${title}</span>${more ? `<span class="more ${go ? 'tap' : ''}" ${go ? `data-go="${go}"` : ''}>${more} ${go ? `<span class="cic" style="width:22px;height:22px;background:var(--yellow)">${F.icon('arrow-right', 12)}</span>` : ''}</span>` : ''}</div>`;
  };

  /* ---------- Card ---------- */
  F.card = function (inner, o = {}) {
    const cls = ['card', o.row ? 'row' : '', o.flat ? 'flat' : '', o.sel ? 'sel' : '', o.bg ? 'bg-' + o.bg : '', o.go || o.sheet || o.toast ? 'tap' : '', o.cls || ''].join(' ');
    const attrs = [o.go ? `data-go="${o.go}"` : '', o.sheet ? `data-sheet="${o.sheet}"` : '', o.toast ? `data-toast="${o.toast}"` : '', o.attrs || ''].join(' ');
    return `<div class="${cls}" ${attrs} style="${o.style || ''}">${inner}</div>`;
  };
  /* Baris daftar dengan ikon bulat, judul, subjudul, chevron */
  F.listItem = function (icon, bg, title, sub, o = {}) {
    return F.card(`${F.cic(icon, bg, 36, 18)}<div class="col g0 grow"><div class="bs">${title}</div>${sub ? `<div class="cap muted">${sub}</div>` : ''}</div>${o.right || F.icon('chevron-right', 18, 'var(--muted)')}`, { row: true, go: o.go, sheet: o.sheet, toast: o.toast, bg: o.bg, style: 'align-items:center;padding:12px 16px;gap:10px' });
  };

  /* ---------- Input ---------- */
  F.input = function (label, value = '', o = {}) {
    const tag = o.area ? 'textarea' : 'input';
    const val = o.area ? `>${value}</textarea>` : ` value="${value}" />`;
    return `<div class="field">${label ? `<label>${label}</label>` : ''}<${tag} class="in" placeholder="${o.ph || ''}" ${o.type ? `type="${o.type}"` : ''}${val}</div>`;
  };
  F.mini = (v, w) => `<span class="minifield" style="${w ? 'width:' + w + 'px;flex:none' : 'flex:1'}">${v}</span>`;

  /* ---------- Toggle / stepper / radio / checkbox ---------- */
  F.toggle = (on) => `<span class="toggle ${on ? 'on' : ''}" data-toggle role="switch"></span>`;
  F.stepper = (n = 1, o = {}) => `<span class="stepper" data-stepper data-min="${o.min ?? 0}" data-max="${o.max ?? 99}" ${o.price ? `data-price="${o.price}"` : ''} ${o.key ? `data-key="${o.key}"` : ''}><button class="minus" aria-label="kurangi">${F.icon('minus', 14)}</button><span class="val">${n}</span><button class="plus" aria-label="tambah">${F.icon('plus', 14)}</button></span>`;
  F.radio = (on, group = 'r') => `<span class="radio ${on ? 'on' : ''}" data-radio="${group}"></span>`;
  F.cbox = (on) => `<span class="cbox ${on ? 'on' : ''}" data-check>${on ? F.icon('check', 14, '#fff', 3) : ''}</span>`;
  F.toggleRow = (title, sub, on) => `<div class="row between g10"><div class="col g0 grow"><div class="bs">${title}</div>${sub ? `<div class="cap muted">${sub}</div>` : ''}</div>${F.toggle(on)}</div>`;

  /* ---------- Baris label–nilai ---------- */
  F.dl = (a, b, cls = 'bs', bcls = '') => `<div class="row between"><span class="body muted">${a}</span><span class="${cls} ${bcls}">${b}</span></div>`;

  /* ---------- Note ---------- */
  F.note = (txt, bg = 'blue', icon = 'alert') => `<div class="note bg-${bg}">${F.icon(icon, 16)}<span>${txt}</span></div>`;
  F.hint = (txt) => `<div class="row top g6">${F.icon('alert', 14, 'var(--muted)')}<span class="cap muted">${txt}</span></div>`;

  /* ---------- Progress ---------- */
  F.progress = (pct, color = 'ink') => `<div class="progress"><i style="width:${Math.round(pct * 100)}%;background:${F.color(color)}"></i></div>`;

  /* ---------- Bottom bar ---------- */
  F.bottom = (inner) => `<div class="bottombar">${inner}</div>`;
  F.bbRow = (inner) => `<div class="bb-row">${inner}</div>`;
  /* Bar beli: ringkasan + total + [keranjang] + CTA */
  F.buyBar = function (sum, amt, o = {}) {
    const top = sum ? `<div class="row between"><span class="body muted" data-sum>${sum}</span><span class="h3" data-total>${amt}</span></div>` : '';
    return F.bottom(top + F.bbRow((o.cart === false ? '' : F.cartBtn(o.cartGo || 'f12')) + F.btn(o.label || 'Pesan sekarang', { go: o.go, grow: true, toast: o.toast })));
  };

  /* ---------- Nav bar ---------- */
  const NAV = {
    fan: [['Beranda', 'home', 'f04'], ['Shop', 'bag', 'f07'], ['Tiket', 'ticket', 'f21'], ['Pesanan', 'package', 'f18'], ['Profil', 'user', 'f25']],
    mgr: [['Beranda', 'home', 'm1'], ['Event', 'calendar', 'm4'], ['Shop', 'bag', 'm10'], ['Pesanan', 'package', 'm12'], ['Dasbor', 'chart', 'm14']],
  };
  F.navbar = function (kind, active) {
    return `<nav class="navbar">${NAV[kind].map(([l, ic, go]) => `<button class="nv ${l === active ? 'on' : ''}" data-go="${go}" data-nav><span class="pill">${F.icon(ic, 20)}</span>${l}</button>`).join('')}</nav>`;
  };

  /* ---------- Status bar ---------- */
  F.statusbar = (white) => `<div class="statusbar" style="${white ? 'color:#fff' : ''}"><span>9:41</span><span class="sb-r"><span class="bars"><i style="height:4px"></i><i style="height:6px"></i><i style="height:8px"></i><i style="height:10px"></i></span><svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 11.5 1 4.5a10 10 0 0 1 14 0Z" fill="currentColor"/></svg><span class="batt"></span></span></div>`;

  /* ---------- QR (pola acak deterministik) ---------- */
  F.qr = function (seed = 7, size = 180) {
    const n = 21, c = size / n; let x = seed; const rnd = () => ((x = (x * 9301 + 49297) % 233280), x / 233280);
    let rects = '';
    const finder = (i, j) => (i < 7 && j < 7) || (i < 7 && j >= n - 7) || (i >= n - 7 && j < 7);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      let on;
      if (finder(i, j)) { const ii = i >= n - 7 ? i - (n - 7) : i, jj = j >= n - 7 ? j - (n - 7) : j; on = ii === 0 || ii === 6 || jj === 0 || jj === 6 || (ii >= 2 && ii <= 4 && jj >= 2 && jj <= 4); }
      else on = rnd() > 0.52;
      if (on) rects += `<rect x="${(j * c).toFixed(2)}" y="${(i * c).toFixed(2)}" width="${c.toFixed(2)}" height="${c.toFixed(2)}"/>`;
    }
    return `<svg class="qr" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><g fill="#111">${rects}</g></svg>`;
  };

  /* ---------- Story item ---------- */
  F.story = function (name, bg, o = {}) {
    const ring = o.live ? 'live' : o.seen ? 'seen' : o.sug ? 'sug' : '';
    const tag = o.live ? `<span class="tag live-badge">LIVE</span>` : o.sug ? `<span class="tag" style="background:var(--yellow)">Saran</span>` : '';
    return `<div class="story" ${o.go ? `data-go="${o.go}"` : ''}><span class="ring ${ring}">${F.avatar(bg, 58)}${tag}</span><span class="cap ${o.seen ? 'muted' : ''} ellipsis" style="max-width:72px">${name}</span></div>`;
  };

  /* ---------- Overlay sheet (dipakai lewat data-sheet) ---------- */
  F.sheet = (inner) => `<div class="overlay"><div class="dim" data-close></div><div class="sheet"><span class="grab"></span>${inner}</div></div>`;

  F.rp = (n) => 'Rp' + Number(n).toLocaleString('id-ID');
})();
