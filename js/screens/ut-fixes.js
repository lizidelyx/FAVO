/* =========================================================
   Penyesuaian untuk usability testing (UT)
   PENGGEMAR
   - Shop: filter per idol (Semua / Amai Monogatari / Yume Palette / ...)
   - Check-in booth: tombol "Lihat antrean" baru muncul setelah QR terbaca,
     lalu otomatis pindah ke antrean
   - Profil grup (Jadwal, Shop, Foto) mengikuti grup yang dibuka;
     Mangdu Fest tampil di profil Yume Palette
   - Saldo FAVO: Rp108.000 dari refund
   PENGELOLA
   - Tambah event: pilih tanggal lewat kalender kecil
   - Rekap: "Unduh file Excel" jadi tombol paling bawah
   ========================================================= */
(function () {
  const F = window.FAVO, D = F.data;
  const { icon, avatar, art, chip, btn, ib, card, cic } = F;
  const st = () => F.store.s;
  const save = () => F.store.save();
  const wrap = (id, patch) => { const b = F.screens[id]; if (b) F.screen(id, Object.assign({}, b, patch(b))); };

  /* ---------- Shop: filter per idol ---------- */
  const applyIdol = (root) => {
    const n = st().shopIdol || 'Semua';
    root.querySelectorAll('.fa-idol').forEach((el) => el.classList.toggle('sel', el.querySelector('.cap').textContent === n));
    const match = (el) => n === 'Semua' || el.textContent.includes(n);
    let shown = 0;
    /* 07: kartu produk di grid + banner promosi */
    root.querySelectorAll('.content [data-go="f10"]').forEach((el) => { const ok = match(el); el.style.display = ok ? '' : 'none'; if (ok && el.closest('[style*="grid"]')) shown++; });
    const banner = root.querySelector('.content .card.bg-yellow');
    if (banner) { const dots = banner.nextElementSibling; banner.style.display = match(banner) ? '' : 'none'; if (dots) dots.style.display = banner.style.display; }
    /* 08: kartu event */
    root.querySelectorAll('.content > .card').forEach((el) => { if (el.classList.contains('bg-yellow') || el.querySelector('[data-q]')) return; if (el.querySelector('.fa-idol')) return; const ok = match(el); el.style.display = ok ? '' : 'none'; if (ok) shown++; });
    let empty = root.querySelector('[data-idol-empty]');
    if (!empty) { empty = document.createElement('div'); empty.dataset.idolEmpty = ''; empty.className = 'col g6'; empty.style.cssText = 'align-items:center;text-align:center;padding:24px 0'; root.querySelector('.content').appendChild(empty); }
    empty.innerHTML = `<span class="bs">Belum ada produk dari ${n}</span><span class="cap muted" style="font-weight:400">Ikuti ${n} untuk kabar PO berikutnya.</span>`;
    empty.style.display = shown || n === 'Semua' ? 'none' : '';
  };
  ['f07', 'f08'].forEach((id) => wrap(id, (b) => ({
    mount: (root) => { const c = b.mount && b.mount(root); applyIdol(root); return c; },
    onSelect: (g, t, root) => { if (g === 'idol') { st().shopIdol = t.querySelector('.cap').textContent; save(); applyIdol(root); return; } return b.onSelect && b.onSelect(g, t, root); },
  })));

  /* ---------- 22b Check-in di booth ---------- */
  wrap('f22b', (b) => ({
    mount: (root) => {
      const c = b.mount && b.mount(root);
      const bar = root.querySelector('.bottombar');
      if (bar) bar.style.display = 'none';
      const after = () => setTimeout(() => {
        const ok = root.querySelector('[data-ok]');
        if (!ok || ok.classList.contains('hidden')) return;
        if (bar) bar.style.display = '';
        if (/Check-in berhasil/.test(ok.textContent)) {
          const b2 = bar && bar.querySelector('.btn'); if (b2) b2.textContent = 'Lihat antrean';
          setTimeout(() => { if (location.hash === '#/f22b') { F._navCount++; F.go('f23'); } }, 1400);
        }
      }, 0);
      root.querySelectorAll('[data-scan],[data-scan-link]').forEach((el) => el.addEventListener('click', after));
      return c;
    },
  }));

  /* ---------- Profil grup mengikuti grup yang dibuka ---------- */
  const VG = () => { const n = st().viewGroup || D.group.name; const g = F.store.group(n); return { name: n, color: g.color }; };
  const isYume = () => VG().name === 'Yume Palette';
  const isAmai = () => VG().name === D.group.name;
  const head = () => { const G = VG(); const fol = F.store.isFollowing(G.name); return `<div class="row g10" style="margin-top:4px">${ib('arrow-left', { go: 'f09a' })}${avatar(G.color, 40)}<div class="col g0 grow"><span class="row g6 bs" style="font-size:15px">${G.name}${icon('verified', 16)}</span><span class="cap muted" style="font-weight:400">${(F.FOLLOWERS && F.FOLLOWERS[G.name]) || D.group.followers} pengikut</span></div>${btn(fol ? 'Mengikuti' : 'Ikuti', { type: 'secondary', sm: true, toast: (fol ? 'Kamu mengikuti ' : 'Mengikuti ') + G.name, style: 'border:1px solid var(--line);min-height:38px;font-size:13px' })}</div>`; };
  const swapHead = (h) => { const i = h.indexOf('<div class="tabs spread"'); return i < 0 ? h : head() + h.slice(i); };
  const tabsEnd = (h) => { const i = h.indexOf('<div class="tabs spread"'); return h.indexOf('</div>', i) + 6; };

  const evRow = (o) => card(`
    <div class="col g0" style="width:60px;height:66px;flex:none;border-radius:14px;background:var(--yellow);align-items:center;justify-content:center"><span class="lab" style="font-size:10px">${o.d}</span><span class="h2" style="line-height:24px">${o.n}</span><span class="lab" style="font-size:10px">${o.m}</span></div>
    <div class="col g2 grow"><span class="bs" style="font-size:15px">${o.t}</span><span class="row g6 cap muted" style="font-weight:400">${icon('pin', 14)}${o.v}</span><div class="row g6">${o.today ? chip('Hari ini', 'ink', 's') : ''}${chip(o.tag, 'mint', 's')}</div></div>
    ${chip('Pesan', 'ink', 's')}`, { row: true, attrs: `data-ev="${o.ev}"`, style: 'align-items:center;gap:14px;padding:12px;cursor:pointer' });
  const goEv = (root) => root.querySelectorAll('[data-ev]').forEach((el) => el.addEventListener('click', () => { st().orderEv = el.dataset.ev; save(); F._navCount++; F.go(el.dataset.ev === 'yume' || el.dataset.ev === 'amai' ? 'f11a' : 'f11c'); }));

  wrap('f09c', (b) => ({
    body: () => {
      const h = swapHead(b.body());
      if (isAmai()) return h;
      const rows = isYume()
        ? evRow({ d: 'Jum', n: '28', m: 'Nov', t: 'Mangdu Fest', v: 'Mangga Dua Square, Jakarta', tag: 'OTS dibuka', today: true, ev: 'yume' }) + evRow({ d: 'Min', n: '07', m: 'Des', t: 'Amai Monogatari × Yume Palette Fest', v: 'Sabuga, Bandung', tag: 'Tiket + cheki', ev: 'fest' })
        : `<div class="col g6" style="align-items:center;text-align:center;padding:30px 0"><span class="bs">Belum ada jadwal</span><span class="cap muted" style="font-weight:400">Ikuti ${VG().name} untuk kabar event berikutnya.</span></div>`;
      return h.slice(0, tabsEnd(h)) + '<div class="lab muted">November – Desember 2026</div>' + rows;
    },
    mount: (root) => { const c = b.mount && b.mount(root); goEv(root); return c; },
  }));

  const PROD = {
    'Yume Palette': [['mint', 'Cheki', 'mint', 'Tiket Cheki Mangdu Fest', 'Rp35.000', 'Tiket cheki', 'yume'], ['mint', 'Edisi terbatas', 'pink', 'Light Stick v2', 'Rp250.000', 'Merch'], ['pink', 'PO · 3 hari', 'yellow', 'Photocard Set Debut', 'Rp75.000', 'Merch'], ['blue', 'Baru', 'mint', 'Tote Bag Palette', 'Rp90.000', 'Merch']],
  };
  wrap('f09d', (b) => ({
    body: () => {
      const h = swapHead(b.body());
      if (isAmai()) return h;
      const list = PROD[VG().name] || [];
      const gi = h.indexOf('<div style="display:grid');
      const grid = list.length
        ? `<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">${list.map(([bg, tag, tc, t, p, k, ev]) => card(`${art(bg, '100%', 96, 50, 'cream', 14)}${chip(tag, tc, 's', 'style="align-self:flex-start"')}<span class="bs" style="font-size:15px">${t}</span><span class="bs muted">${p}</span>`, { go: ev ? null : 'f10', attrs: `data-kind="${k}"${ev ? ` data-ev="${ev}"` : ''}`, style: 'padding:10px 10px 14px;gap:8px;align-self:start;cursor:pointer' })).join('')}</div>`
        : `<div class="col g6" style="align-items:center;text-align:center;padding:30px 0"><span class="bs">Belum ada produk</span></div>`;
      return h.slice(0, gi) + grid;
    },
    mount: (root) => { const c = b.mount && b.mount(root); goEv(root); return c; },
  }));
  wrap('f09b', (b) => ({ body: () => { const h = swapHead(b.body()); return isAmai() ? h : h.replace('Idol Fest', isYume() ? 'Mangdu Fest' : 'Live'); } }));

  /* Profil utama: kartu event terdekat */
  wrap('f09a', (b) => ({
    raw: () => {
      const h = b.raw();
      const ev = isYume() ? { t: 'Mangdu Fest', s: 'Hari ini, 28 Nov · Mangga Dua Square', tag: 'OTS dibuka', bg: 'mint', ev: 'yume' } : isAmai() ? { t: 'Idol Fest', s: 'Sab, 29 Nov · GOR Bulungan', tag: 'Cheki tersedia', bg: 'blue', ev: 'amai' } : null;
      if (!ev) return h;
      const c = card(`${art(ev.bg, 52, 52, 34, 'cream', 12)}<div class="col g2 grow"><span class="lab muted">Event terdekat</span><span class="bs">${ev.t}</span><span class="cap muted" style="font-weight:400">${ev.s}</span></div>${chip(ev.tag, 'yellow', 's')}`, { row: true, attrs: `data-ev="${ev.ev}"`, style: 'align-items:center;gap:12px;padding:12px;cursor:pointer' });
      const i = h.indexOf('<div class="tabs spread"');
      return i < 0 ? h : h.slice(0, i) + c + h.slice(i);
    },
    mount: (root) => { const c = b.mount && b.mount(root); goEv(root); return c; },
  }));


  /* ---------- Profil artis: Karya & Member jadi tab ---------- */
  const TABS = [['Postingan', 'f09a'], ['Foto', 'f09b'], ['Jadwal', 'f09c'], ['Shop', 'f09d'], ['Karya'], ['Member']];
  const tabsHtml = (on, local) => `<div class="tabs" data-ptabs style="overflow-x:auto;scrollbar-width:none;gap:18px">${TABS.map(([l, go]) => {
    const isOn = l === on;
    const a = go ? (local && l === 'Postingan' ? `data-ptab="Postingan"` : `data-go="${go}"`) : `data-ptab="${l}"`;
    return `<span class="tb ${isOn ? 'on' : ''}" ${isOn && !local ? '' : a}>${l}</span>`;
  }).join('')}</div>`;
  const blockEnd = (h, a) => { const re = /<div[\s>]|<\/div>/g; re.lastIndex = a; let d = 0, m; while ((m = re.exec(h))) { d += m[0] === '</div>' ? -1 : 1; if (!d) return re.lastIndex; } return h.length; };
  const cut = (h, marker) => { const i = h.indexOf(marker); if (i < 0) return [h, '']; const a = h.lastIndexOf('<div class="card', i); const e = blockEnd(h, a); return [h.slice(0, a) + h.slice(e), h.slice(a, e)]; };
  const swapTabs = (h, on, local) => { const i = h.indexOf('<div class="tabs spread"'); if (i < 0) return h; return h.slice(0, i) + tabsHtml(on, local) + h.slice(blockEnd(h, i)); };
  /* tab Karya/Member dari sub-halaman → buka profil di tab itu */
  const ptabClick = (root) => root.querySelectorAll('[data-ptab]').forEach((el) => el.addEventListener('click', () => { F.state.ptab = el.dataset.ptab; F.go('f09a', true); }));
  ['f09b', 'f09c', 'f09d'].forEach((id) => wrap(id, (b) => ({
    body: () => { const t = ['Foto', 'Jadwal', 'Shop'][['f09b', 'f09c', 'f09d'].indexOf(id)]; return swapTabs(b.body(), t, false); },
    mount: (root) => { const c = b.mount && b.mount(root); ptabClick(root); return c; },
  })));
  wrap('f09a', (b) => ({
    raw: () => {
      let h = b.raw(), karya, member;
      [h, karya] = cut(h, '<span class="lab muted">Karya</span>');
      [h, member] = cut(h, 'h3">Member (');
      const ti = h.indexOf('<div class="tabs spread"'); if (ti < 0) return h;
      const ci = h.lastIndexOf('<div class="col g16"', ti), ce = blockEnd(h, ci);
      const te = blockEnd(h, ti);
      const posts = h.slice(te, ce - 6);
      const sec = (k, html, extra = '') => `<div class="col g16 ${k === 'Postingan' ? '' : 'hidden'}" data-pt="${k}">${html}${extra}</div>`;
      const noMember = `<div class="col g6" style="align-items:center;text-align:center;padding:30px 0"><span class="bs">Solo artis</span><span class="cap muted" style="font-weight:400">Tidak ada daftar member.</span></div>`;
      return h.slice(0, ti) + tabsHtml('Postingan', true) + sec('Postingan', posts) + sec('Karya', karya) + sec('Member', member || noMember) + h.slice(ce - 6);
    },
    mount: (root) => {
      const c = b.mount && b.mount(root);
      const show = (k) => { root.querySelectorAll('[data-pt]').forEach((s) => s.classList.toggle('hidden', s.dataset.pt !== k)); root.querySelectorAll('[data-ptabs] .tb').forEach((t) => t.classList.toggle('on', t.textContent === k)); };
      root.querySelectorAll('[data-ptab]').forEach((el) => el.addEventListener('click', () => show(el.dataset.ptab)));
      if (F.state.ptab) { show(F.state.ptab); F.state.ptab = null; }
      return c;
    },
  }));

  /* ---------- Profil penggemar: Edit profil ---------- */
  const DEF_BIO = () => `Penggemar Amai Monogatari sejak ${D.fan.since}. Selalu datang Idol Fest!`;
  const prof = () => Object.assign({ name: D.fan.name, uname: D.fan.handle.replace('@', ''), bio: DEF_BIO(), oshi: 'Lissa' }, st().fanProf || {});
  const escH = (v) => String(v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  wrap('f25', (b) => ({
    body: () => {
      const p = prof();
      let h = b.body().replace(`<span class="h2">${D.fan.name}</span>`, `<span class="h2">${escH(p.name)}</span>`).replace(`>${D.fan.handle}</span>`, `>@${escH(p.uname)}</span>`).replace(DEF_BIO(), escH(p.bio)).replace(`Oshi: ${D.fan.oshi}`, `Oshi: ${escH(p.oshi)} · Amai Monogatari`);
      return h.replace(F.btn('Atur tampilan profil', { type: 'secondary', grow: true, go: 'f25b', style: 'min-height:48px' }), F.btn('Edit profil', { type: 'secondary', grow: true, go: 'f25e', icon: 'edit', style: 'min-height:48px' }) + F.btn('Atur tampilan', { type: 'secondary', grow: true, go: 'f25b', style: 'min-height:48px' }));
    },
  }));
  F.screen('f25e', {
    title: '25e Edit Profil', group: 'fan', after: 'f25',
    body: () => { const p = prof(); return `
      ${F.top('Edit profil')}
      <div class="col g8" style="align-items:center"><span class="tap" data-toast="Pilih foto profil" style="position:relative">${avatar('yellow', 96)}<span class="cic" style="position:absolute;right:0;bottom:0;width:32px;height:32px;background:var(--ink);border:3px solid var(--cream)">${icon('camera', 16, '#fff')}</span></span><span class="cap tap" data-toast="Pilih foto profil" style="text-decoration:underline">Ganti foto</span></div>
      <div data-f="name">${F.input('Nama', escH(p.name))}</div>
      <div data-f="uname">${F.input('Username', escH(p.uname))}</div>
      <div data-f="bio">${F.input('Bio', escH(p.bio), { area: true })}</div>
      <div class="lab muted">Oshi (member favorit)</div>
      <div class="row g8 wrap" style="margin-top:-6px">${D.members.map((m) => chip(m.name, m.name === p.oshi ? 'ink' : 'white', 'm', `data-group="oshi" data-oshi="${m.name}" style="cursor:pointer"`)).join('')}</div>
      ${F.hint('Nama, foto, dan bio terlihat oleh penggemar lain. Riwayat pesanan dan alamat tetap privat.')}`; },
    bottom: () => F.bottom(btn('Simpan', { full: true, attrs: 'data-save' })),
    mount: (root) => {
      root.querySelector('[data-save]').addEventListener('click', () => {
        const v = (k) => { const el = root.querySelector(`[data-f="${k}"] .in`); return el ? el.value.trim() : ''; };
        const sel = root.querySelector('[data-oshi].ink');
        const p = prof();
        st().fanProf = { name: v('name') || p.name, uname: (v('uname') || p.uname).replace('@', ''), bio: v('bio') || p.bio, oshi: sel ? sel.dataset.oshi : p.oshi };
        save(); F.toast('Profil disimpan'); history.back();
      });
    },
  });

  /* ---------- Saldo FAVO: Rp108.000 dari refund ---------- */
  wrap('f24b', (b) => ({
    body: () => {
      const used = 108000 - (st().saldo || 0);
      const line = used > 0 ? `<div class="hr"></div><div class="row g12">${cic('bag', 'yellow', 36, 18)}<div class="col g0 grow"><span class="bs">Dipakai belanja</span><span class="cap muted" style="font-weight:400">Hari ini</span></div><span class="bs">−${F.rp(used)}</span></div>` : '';
      return b.body().replace(/<div class="hr"><\/div>\s*<div class="row g12">(?:(?!<div class="row g12">)[\s\S])*?Dipakai · Cheki[\s\S]*?−Rp35\.000<\/span><\/div>/, line);
    },
  }));

  /* ---------- Pengelola: kalender kecil di Tambah event ---------- */
  const BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  const fmt = (d) => `${HARI[d.getDay()]}, ${d.getDate()} ${BLN[d.getMonth()]} ${d.getFullYear()}`;
  const parse = (v) => { const m = /(\d{1,2}) (\w{3}) (\d{4})/.exec(v || ''); if (!m) return null; const mi = BLN.indexOf(m[2]); return mi < 0 ? null : new Date(+m[3], mi, +m[1]); };
  const TODAY = new Date(2026, 10, 30);
  const calendar = (inp) => {
    const box = document.createElement('div');
    box.className = 'card';
    box.style.cssText = 'gap:10px;padding:12px;margin-top:6px;box-shadow:0 8px 24px rgba(0,0,0,.12)';
    let sel = parse(inp.value), view = new Date((sel || TODAY).getFullYear(), (sel || TODAY).getMonth(), 1);
    const draw = () => {
      const y = view.getFullYear(), m = view.getMonth(), first = new Date(y, m, 1).getDay(), n = new Date(y, m + 1, 0).getDate();
      let cells = '';
      for (let i = 0; i < first; i++) cells += '<span></span>';
      for (let d = 1; d <= n; d++) {
        const dt = new Date(y, m, d), past = dt < TODAY, on = sel && dt.getTime() === sel.getTime(), today = dt.getTime() === TODAY.getTime();
        cells += `<span ${past ? '' : `data-d="${d}"`} style="height:34px;display:flex;align-items:center;justify-content:center;border-radius:50%;font-size:14px;${past ? 'color:var(--muted);opacity:.45' : 'cursor:pointer'};${on ? 'background:var(--ink);color:#fff;font-weight:700' : today ? 'border:1.5px solid var(--ink)' : ''}">${d}</span>`;
      }
      box.innerHTML = `<div class="row between" style="align-items:center"><span class="tap" data-nav="-1" style="padding:4px">${icon('chevron-left', 20)}</span><span class="bs">${['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'][m]} ${y}</span><span class="tap" data-nav="1" style="padding:4px">${icon('chevron-right', 20)}</span></div>
        <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center">${HARI.map((h) => `<span class="cap muted" style="font-weight:600">${h}</span>`).join('')}${cells}</div>`;
    };
    box.addEventListener('click', (e) => {
      e.stopPropagation();
      const nv = e.target.closest('[data-nav]'); if (nv) { view = new Date(view.getFullYear(), view.getMonth() + +nv.dataset.nav, 1); draw(); return; }
      const dd = e.target.closest('[data-d]'); if (dd) { sel = new Date(view.getFullYear(), view.getMonth(), +dd.dataset.d); inp.value = fmt(sel); box.remove(); }
    });
    draw();
    return box;
  };
  const withCalendar = (root) => root.querySelectorAll('.field').forEach((f) => {
    const lab = f.querySelector('label'), inp = f.querySelector('input');
    if (!lab || !inp || !/^Tanggal/.test(lab.textContent.trim())) return;
    inp.readOnly = true; inp.style.cursor = 'pointer';
    inp.style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>')}")`;
    inp.style.backgroundRepeat = 'no-repeat'; inp.style.backgroundPosition = 'right 12px center'; inp.style.paddingRight = '34px'; inp.style.backgroundPosition = 'right 10px center';
    inp.addEventListener('click', () => {
      const open = root.querySelector('[data-cal]');
      root.querySelectorAll('[data-cal]').forEach((c) => c.remove());
      if (open) return;
      const c = calendar(inp); c.dataset.cal = ''; const host = f.parentElement && f.parentElement.classList.contains('grow') ? f.closest('.row') : f; host.insertAdjacentElement('afterend', c);
    });
  });
  ['m5', 'm5f', 'm4b'].forEach((id) => wrap(id, (b) => ({ mount: (root) => { const c = b.mount && b.mount(root); withCalendar(root); return c; } })));

  /* ---------- Rekap: Unduh file Excel di paling bawah ---------- */
  wrap('m9', (b) => ({
    body: () => b.body().replace(/<span class="tap" data-toast="Rekap diunduh \(Excel\)">[\s\S]*?<\/span><\/span>/, '').replace(/<span class="tap" data-toast="Rekap diunduh \(Excel\)">.*?<\/svg><\/span><\/span>/, ''),
    bottom: () => F.bottom(btn('Unduh file Excel', { full: true, icon: 'download', toast: 'Rekap diunduh (Excel)' })),
  }));
})();
