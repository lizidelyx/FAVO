/* =========================================================
   PENGELOLA v2
   - Navbar: Beranda · Event · Shop (Produk/Pesanan) · Dasbor · Profil
   - Event: status form PO/OTS, badge LIVE hari H, sesi direct selling
   - Antrean + pindai digabung, status antrean, OTS tunai masuk antrean
   - Pesanan: ambil di event (tanpa alamat/resi, pindai QR) vs dikirim
   - Profil: saldo & pencairan, tim & staf, ganti mode
   - Status yang disematkan memperbarui profil
   ========================================================= */
(function () {
  const F = window.FAVO, D = F.data;
  const { icon, avatar, art, chip, btn, ib, cic, top, card, note, hint, bottom, bbRow, listItem, mascot, dl } = F;
  const st = () => F.store.s;
  const save = () => F.store.save();
  const pad = (n) => String(n).padStart(2, '0');
  const modeChip = () => `<span class="chip ink s" style="align-self:flex-start">Mode pengelola</span>`;
  const head = (title) => `<div class="col g6">${modeChip()}<div class="h1">${title}</div></div>`;
  const ds = () => !!st().ds;
  const rerender = () => {
    const sc = document.querySelector('#app .content'); const y = sc ? sc.scrollTop : 0;
    F.go(location.hash.replace('#/', ''), true);
    const sc2 = document.querySelector('#app .content'); if (sc2) sc2.scrollTop = y;
  };
  const sRow = (ic, t, s, attrs = '', danger = false) => `<div class="row g12 tap" ${attrs} style="padding:8px 0">${cic(ic, danger ? 'pink' : 'cream', 40, 18)}<div class="col g0 grow"><span class="bs ${danger ? 'danger' : ''}">${t}</span>${s ? `<span class="cap muted" style="font-weight:400">${s}</span>` : ''}</div></div>`;
  const liveDot = (c = 'var(--danger)') => `<i style="width:8px;height:8px;border-radius:50%;background:${c};display:inline-block;flex:none"></i>`;
  const liveChip = () => `<span class="chip white s" style="color:var(--danger);border:1px solid var(--danger);gap:5px">${liveDot()}LIVE · Hari H</span>`;

  /* ---------- Sesi direct selling ---------- */
  const dsSheets = {
    dsstart: () => F.sheet(`
      <div class="h3">Mulai sesi direct selling?</div>
      <div class="col g10">${['QR check-in booth aktif: penggemar check-in dan langsung dapat nomor antrean', 'Antrean dan pemindaian tiket dibuka', '176 pemilik tiket mendapat notifikasi “Sesi direct selling dimulai”'].map((t) => `<div class="row top g10">${icon('check', 18)}<span class="body">${t}</span></div>`).join('')}</div>
      <div class="bb-row">${btn('Batal', { type: 'secondary', close: true })}${btn('Mulai sekarang', { grow: true, attrs: 'data-dsgo' })}</div>`),
    dsend: () => F.sheet(`
      <div class="h3">Akhiri sesi direct selling?</div>
      <div class="body muted">Check-in booth ditutup dan antrean berhenti. Penggemar yang belum dilayani mendapat pemberitahuan dari grup.</div>
      <div class="bb-row">${btn('Batal', { type: 'secondary', close: true })}${btn('Akhiri sesi', { grow: true, attrs: 'data-dsend' })}</div>`),
  };
  const dsMount = {
    dsstart: (ov) => ov.querySelector('[data-dsgo]').addEventListener('click', () => { st().ds = true; st().dsSeen = false; save(); F.closeSheet(); rerender(); F.toast('Sesi dimulai · notifikasi terkirim ke 176 penggemar'); }),
    dsend: (ov) => ov.querySelector('[data-dsend]').addEventListener('click', () => { st().ds = false; save(); F.closeSheet(); rerender(); F.toast('Sesi direct selling diakhiri'); }),
  };
  const withDs = (def) => Object.assign({}, def, { sheets: Object.assign({}, def.sheets || {}, dsSheets), sheetMount: Object.assign({}, def.sheetMount || {}, dsMount) });
  const lockPanel = (what = 'Antrean, check-in booth, dan pemindaian tiket') => `<div class="col g12" style="align-items:center;text-align:center;padding:24px 8px">${cic('lock', 'yellow', 64, 28)}<span class="h3">Sesi direct selling belum dimulai</span><span class="body muted">${what} dibuka saat kamu memulai sesi. Penggemar pemilik tiket akan mendapat notifikasi.</span>${btn('Mulai sesi direct selling', { full: true, sheet: 'dsstart' })}</div>`;
  const dsCard = () => ds()
    ? card(`<div class="row g10" style="align-items:center">${cic('live', 'white', 40, 20)}<div class="col g0 grow"><span class="bs">Sesi direct selling berlangsung</span><span class="cap" style="font-weight:400">Dimulai 13.30 · antrean & pemindaian terbuka</span></div></div>${btn('Buka antrean', { full: true, go: 'm7', attrs: 'data-replace' })}`, { bg: 'mint', style: 'border:0;gap:10px' })
    : card(`<div class="row g10" style="align-items:center">${cic('clock', 'white', 40, 20)}<div class="col g0 grow"><span class="bs">Sesi direct selling belum dimulai</span><span class="cap" style="font-weight:400">Jadwal 13.30–15.30 · Booth B3</span></div></div><span class="cap" style="font-weight:400">Check-in booth, antrean, dan pemindaian tiket dibuka setelah sesi dimulai. Pemilik tiket mendapat notifikasi.</span>${btn('Mulai sesi direct selling', { full: true, sheet: 'dsstart' })}`, { bg: 'yellow', style: 'border:0;gap:10px' });

  /* ---------- Kepala halaman event ---------- */
  const evTabs = (active) => `<div class="tabs spread" style="border:0">${[['Pemesan', 'm6'], ['Antrean', 'm7'], ['Rekap', 'm9']].map(([l, g]) => `<span class="tb ${l === active ? 'on' : ''}" data-go="${g}" data-replace style="${l === active ? '' : 'border-color:transparent'}">${l}</span>`).join('')}</div>`;
  const evChips = () => `<div class="row g6 wrap">${liveChip()}${chip('Form OTS dibuka', 'yellow', 's')}${chip('GOR Bulungan', 'white', 's')}</div>`;
  const evHead = (active) => `${top('Weekend Stage', 'more', { rightGo: 'm4b' })}${evChips()}${evTabs(active)}`;
  /* ganti kepala lama (chip + 4 tab) di HTML layar bawaan */
  const fixHead = (html, active, extra = '') => {
    const ti = html.indexOf('<div class="tabs spread"');
    if (ti < 0) return html;
    const te = html.indexOf('</div>', ti) + 6;
    const ri = html.lastIndexOf('<div class="row g6">', ti);
    return html.slice(0, ri) + evChips() + evTabs(active) + extra + html.slice(te);
  };

  /* ---------- M4 Event: status form & LIVE ---------- */
  const dateBox = (d, m) => `<span class="col g0" style="width:52px;height:56px;border-radius:12px;background:var(--yellow);align-items:center;justify-content:center;flex:none"><span class="h2" style="line-height:24px">${d}</span><span class="lab">${m}</span></span>`;
  const evCard = (d, m, name, venue, chips, sold, total, rev, go, live) => card(`
    <div class="row g12">${dateBox(d, m)}<div class="col g4 grow"><span class="h3">${name}</span><span class="cap muted">${venue}</span><div class="row g6 wrap">${chips}</div></div>${icon('chevron-right', 20)}</div>
    <div class="row between"><span class="cap">${sold}/${total} tiket cheki</span><span class="cap muted">${rev}</span></div>${F.progress(Math.max(sold / total, 0.01))}`, { go, style: live ? 'border:1.5px solid var(--danger)' : '' });
  F.screen('m4', {
    title: 'M4 Event', group: 'mgr', nav: 'mgr', active: 'Event',
    body: () => `
      <div class="row between">${head('Event')}${btn('Tambah event', { type: 'yellow', icon: 'plus', go: 'm5' })}</div>
      <div class="row g6">${chip('Mendatang (3)', 'ink', 'm', 'data-group="evf"')}${chip('Selesai', 'white', 'm', 'data-group="evf"')}${chip('Draf', 'white', 'm', 'data-group="evf"')}</div>
      <div class="col g16" data-evlist>
        <div data-f="Mendatang (3)">${evCard('29', 'NOV', 'Weekend Stage', 'GOR Bulungan, Jakarta', liveChip() + chip('Form OTS dibuka', 'yellow', 's') + (ds() ? chip('Sesi DS berlangsung', 'mint', 's') : ''), 176, 200, 'Rp6,5 jt', 'm6', true)}</div>
        <div data-f="Mendatang (3)">${evCard('30', 'NOV', 'Weekend Stage Day 2', 'GOR Bulungan, Jakarta', chip('Form PO dibuka', 'mint', 's'), 92, 200, 'Rp3,5 jt', 'm6')}</div>
        <div data-f="Mendatang (3) Draf">${evCard('07', 'DES', 'Amai Monogatari × Yume Palette Fest', 'Sabuga, Bandung', chip('Draf', 'white', 's'), 0, 150, '—', 'm5')}</div>
        <div data-f="Selesai" class="hidden">${evCard('16', 'NOV', 'Autumn Idol Fest', 'Mall Kelapa Gading, Jakarta', chip('Selesai', 'cream', 's'), 148, 150, 'Rp5,6 jt', 'm9')}</div>
      </div>
      ${hint('Form PO dan form OTS tidak dibuka bersamaan: form PO ditutup sebelum hari H, lalu form OTS dibuka di hari H. Event yang sedang berlangsung ditandai LIVE.')}`,
    onSelect: (g, t, root) => { if (g !== 'evf') return; const f = t.textContent; root.querySelectorAll('[data-evlist]>[data-f]').forEach((e) => e.classList.toggle('hidden', !e.dataset.f.includes(f))); },
    /* form Tambah event selalu mulai dengan tiket kosong */
    mount: (root) => root.querySelectorAll('[data-go="m5"]').forEach((e) => e.addEventListener('click', () => { F.state.m5tickets = []; F.state._m5preset = null; }, true)),
  });

  /* ---------- M6 Pemesan ---------- */
  const b6 = F.screens.m6;
  const relabel = (h) => h.replace(/>Belum<\/span>/g, '>Menunggu check-in</span>').replace(/>Antre<\/span>/g, '>Dalam antrean</span>');
  F.screen('m6', withDs(Object.assign({}, b6, {
    body: () => relabel(fixHead(b6.body(), 'Pemesan', dsCard())),
  })));

  /* ---------- M7 Antrean (panggil + pindai jadi satu) ---------- */
  const NAMES = ['Nadia S.', 'Bima K.', 'Citra W.', 'Ayu L.', 'Pembeli tunai', 'Fajar R.', 'Lia N.', 'Sinta M.', 'Yoga P.', 'Dimas A.'];
  const CASH = [21, 23];
  const nameOf = (n) => { const c = (st().otsCash || []).find((x) => x.n === n); if (c) return c.name; return CASH.includes(n) ? 'Pembeli tunai' : NAMES[(n - 19) % NAMES.length]; };
  const isCash = (n) => CASH.includes(n) || (st().otsCash || []).some((x) => x.n === n);
  F.screen('m7', withDs({
    title: 'M7 Antrean & Pindai', group: 'mgr',
    body: () => `
      ${evHead('Antrean')}
      ${!ds() ? lockPanel() : `
      <div class="row g6">${D.members.map((m, i) => chip(m.name, i ? 'white' : 'ink', 'm', `data-group="qm" data-i="${i}"`)).join('')}</div>
      <div class="col g10" data-callcard style="background:var(--yellow);border-radius:24px;padding:18px 16px;align-items:center;text-align:center">
        <span class="lab">Sedang dipanggil</span>
        <span data-cur style="font-size:56px;line-height:60px;font-weight:800">A-019</span>
        <span class="body" data-who></span>
        <div class="col g10" data-stage style="align-self:stretch"></div>
      </div>
      <div class="row g10">${card(`<div class="h2" data-wait>18</div><div class="cap">Dalam antrean</div>`, { bg: 'mint', style: 'flex:1;border:0;gap:0' })}${card(`<div class="h2">134</div><div class="cap">Menunggu check-in</div>`, { style: 'flex:1;gap:0' })}${card(`<div class="h2" data-done>30</div><div class="cap">Selesai</div>`, { bg: 'blue', style: 'flex:1;border:0;gap:0' })}</div>
      ${card(`<span class="lab muted">Daftar antrean</span>
        <div class="row g6 wrap">${['Dalam antrean', 'Menunggu check-in', 'Selesai'].map((l, i) => chip(l, i ? 'white' : 'ink', 's', `data-group="qs" data-f="${l}"`)).join('')}</div>
        <div class="col g0" data-qlist></div>`, { style: 'gap:10px' })}
      ${hint('Tidak hadir → nomor pindah ke belakang, tiket tetap berlaku. PO, OTS aplikasi, dan OTS tunai ada di satu antrean. Pembeli OTS tunai tidak mendapat notifikasi, jadi panggil nomornya dengan suara.')}
      ${listItem('qr', 'yellow', 'QR check-in booth', 'Tampilkan di meja booth untuk check-in penggemar', { go: 'm7b' })}
      ${listItem('wallet', 'mint', 'Catat OTS tunai', 'Pembeli tanpa aplikasi langsung masuk antrean', { go: 'm7c' })}
      ${listItem('scan', 'blue', 'Pindai merch & tiket masuk', 'Serah terima merch atau tiket masuk event', { go: 'm8' })}
      <span class="cap tap center danger" data-sheet="dsend" style="text-decoration:underline;padding:6px">Akhiri sesi direct selling</span>`}`,
    mount: (root) => {
      if (!ds()) return;
      const $ = (s) => root.querySelector(s);
      const P = 'ABCDE';
      let mi = 0, cur = 19, queue = [20, 21, 22, 23, 24, 25].concat((st().otsCash || []).map((x) => x.n)), done = [17, 18], wait = 18 + (st().otsCash || []).length, sec = 0, tm = null, stage = 'called', filt = 'Dalam antrean';
      const no = (n) => `${P[mi]}-0${pad(n)}`;
      const stop = () => { clearInterval(tm); tm = null; };
      const row = (n, s, c) => `<div class="row g10" style="padding:9px 0;border-bottom:1px solid var(--line)"><span class="bs" style="width:56px">${no(n)}</span><span class="body grow">${nameOf(n)}${isCash(n) ? ' <span class="cap muted">· OTS tunai</span>' : ''}</span>${chip(s, c, 's')}</div>`;
      const drawList = () => {
        let h = '';
        if (filt === 'Dalam antrean') h = queue.map((n) => row(n, 'Dalam antrean', 'mint')).join('');
        else if (filt === 'Selesai') h = done.slice().reverse().map((n) => row(n, 'Selesai', 'cream')).join('');
        else h = ['Raka P.', 'Fajar R.', 'Lia N.', 'Bima K.'].map((n) => `<div class="row g10" style="padding:9px 0;border-bottom:1px solid var(--line)"><span class="bs" style="width:56px">—</span><span class="body grow">${n}</span>${chip('Menunggu check-in', 'yellow', 's')}</div>`).join('');
        $('[data-qlist]').innerHTML = h;
      };
      const drawStage = () => {
        const nx = queue[0];
        if (stage === 'called') $('[data-stage]').innerHTML = `<div class="row g10">${btn('Tidak hadir', { type: 'secondary', attrs: 'data-absent' })}${btn('Pindai QR tiket', { grow: true, icon: 'scan', attrs: 'data-scan' })}</div>`;
        if (stage === 'scan') $('[data-stage]').innerHTML = `<div class="tap col g10" data-sim style="background:var(--ink);border-radius:18px;height:170px;align-items:center;justify-content:center"><span style="width:110px;height:110px;border:4px dashed var(--yellow);border-radius:18px"></span><span class="cap tw" style="font-weight:600">Arahkan kamera ke QR penggemar</span></div><span class="cap tap" data-sim style="text-decoration:underline">Simulasikan pindai</span>`;
        if (stage === 'valid') $('[data-stage]').innerHTML = `<div class="row g10" style="background:var(--white);border-radius:16px;padding:10px 12px;text-align:left">${cic('check', 'mint', 32, 16)}<div class="col g0 grow"><span class="bs">Tiket valid</span><span class="cap" style="font-weight:400">${nameOf(cur)} · ${D.members[mi].name} × 1</span></div></div>
          <div class="row g8" style="justify-content:center"><span class="chip white m" style="font-size:15px">${icon('clock', 18)} <span data-sw>00:${pad(sec)} / 01:00</span></span><span class="chip ink m tap" data-start>${icon('camera', 16, '#fff')} Mulai foto</span></div>
          ${btn(`Selesai · panggil ${no(nx)}`, { full: true, attrs: 'data-next' })}`;
      };
      const draw = () => {
        $('[data-cur]').textContent = no(cur);
        $('[data-who]').textContent = `${nameOf(cur)} · ${D.members[mi].name} × 1${isCash(cur) ? ' · OTS tunai' : ''}`;
        $('[data-wait]').textContent = wait; $('[data-done]').textContent = 30 + done.length - 2;
        drawStage(); drawList();
      };
      const advance = () => { stop(); sec = 0; cur = queue.shift(); wait = Math.max(0, wait - 1); stage = 'called'; draw(); };
      root.addEventListener('click', (e) => {
        const t = e.target;
        if (t.closest('[data-absent]')) { const was = no(cur); queue.push(cur); wait++; advance(); F.toast(`${was} dipindah ke belakang · memanggil ${no(cur)}`); return; }
        if (t.closest('[data-scan]')) { stage = 'scan'; drawStage(); return; }
        if (t.closest('[data-sim]')) { stage = 'valid'; drawStage(); F.toast('Tiket valid'); return; }
        if (t.closest('[data-start]')) { if (tm) return; tm = setInterval(() => { sec = Math.min(60, sec + 1); const sw = root.querySelector('[data-sw]'); if (sw) sw.textContent = sec >= 60 ? '01:00 / 01:00' : `00:${pad(sec)} / 01:00`; if (sec >= 60) { stop(); F.toast('Waktu foto habis'); } }, 1000); F.toast('Stopwatch berjalan'); return; }
        if (t.closest('[data-next]')) { done.push(cur); advance(); F.toast(`Memanggil ${no(cur)}`); return; }
        const m = t.closest('[data-group="qm"]'); if (m) { mi = +m.dataset.i; stop(); sec = 0; stage = 'called'; draw(); return; }
        const q = t.closest('[data-group="qs"]'); if (q) { filt = q.dataset.f; drawList(); }
      });
      draw();
      return stop;
    },
  }));

  /* ---------- M7b / M7c / M8 terkunci sebelum sesi dimulai ---------- */
  const lockWrap = (id, title) => {
    const b = F.screens[id];
    F.screen(id, withDs(Object.assign({}, b, {
      body: () => (ds() ? b.body() : `${top(title)}${lockPanel()}`),
      bottom: () => (ds() && b.bottom ? b.bottom() : ''),
      mount: (root) => (ds() && b.mount ? b.mount(root) : undefined),
    })));
  };
  lockWrap('m7b', 'QR check-in booth');

  /* M7c: pembeli OTS tunai langsung masuk daftar antrean */
  const b7c = F.screens.m7c;
  F.screen('m7c', withDs(Object.assign({}, b7c, {
    body: () => {
      if (!ds()) return `${top('Catat penjualan OTS')}${lockPanel('Pencatatan OTS tunai')}`;
      const n = 31 + (st().otsCash || []).length;
      return b7c.body().replace(/A-031/g, 'A-0' + n).replace('Nomor ini masuk antrean yang sama dengan pembeli PO.', 'Nomor ini langsung masuk daftar antrean dengan status “Dalam antrean”, sama seperti pembeli PO.');
    },
    bottom: () => (ds() ? b7c.bottom() : ''),
    mount: (root) => {
      if (!ds()) return;
      const c = b7c.mount && b7c.mount(root);
      const sb = root.querySelector('.bottombar .btn');
      if (sb) {
        sb.removeAttribute('data-go'); sb.removeAttribute('data-toast');
        sb.addEventListener('click', () => {
          const n = 31 + (st().otsCash || []).length;
          const inp = root.querySelector('.content input'); const nick = inp && inp.value.trim();
          st().otsCash = (st().otsCash || []).concat([{ n, name: nick || 'Pembeli tunai' }]); save();
          F.toast(`A-0${n} masuk antrean · status Dalam antrean`);
          setTimeout(() => F.back(), 400);
        });
      }
      return c;
    },
  })));

  /* M8: pemindai umum untuk merch & tiket masuk (tiket cheki dipindai di Antrean) */
  const corner = (pos) => { const b = '5px solid var(--yellow)'; const s = { tl: `top:0;left:0;border-top:${b};border-left:${b};border-top-left-radius:14px`, tr: `top:0;right:0;border-top:${b};border-right:${b};border-top-right-radius:14px`, bl: `bottom:0;left:0;border-bottom:${b};border-left:${b};border-bottom-left-radius:14px`, br: `bottom:0;right:0;border-bottom:${b};border-right:${b};border-bottom-right-radius:14px` }[pos]; return `<span style="position:absolute;width:34px;height:34px;${s}"></span>`; };
  F.screen('m8', withDs({
    title: 'M8 Pindai Merch & Tiket Masuk', group: 'mgr',
    body: () => `
      ${top('Pindai merch & tiket masuk')}
      ${!ds() ? lockPanel('Pemindaian') : `
      <div class="row top g10" style="background:var(--yellow);border-radius:16px;padding:12px 14px">${icon('alert', 18)}<div class="col g0"><span class="bs">Sinyal lemah · mode offline</span><span class="cap" style="font-weight:400">Pindai tetap jalan. 3 pindaian disinkronkan saat online.</span></div></div>
      <div class="tap" data-toast="Memindai…" style="background:var(--ink);border-radius:24px;height:212px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px"><span style="position:relative;width:146px;height:146px">${corner('tl')}${corner('tr')}${corner('bl')}${corner('br')}</span><span class="cap tw" style="font-weight:600">Arahkan kamera ke QR</span></div>
      ${note('Tiket cheki dipindai di tab Antrean saat nomornya dipanggil, jadi panggil dan pindai ada di satu tempat.', 'blue', 'ticket')}
      ${listItem('package', 'mint', 'Contoh QR pengambilan merch', 'Raka P. · #FV-2611-0042', { go: 'm8b' })}
      ${listItem('ticket', 'blue', 'Contoh pindai tiket masuk', 'Untuk event sendiri, di pintu masuk', { go: 'm8c' })}
      ${listItem('x', 'pink', 'Contoh QR tidak valid', 'Sudah dipakai, bukan event ini, atau belum check-in', { go: 'me3' })}`}`,
  }));

  /* M8b: setelah ditandai, pesanan ambil-di-event jadi Selesai */
  const b8b = F.screens.m8b;
  F.screen('m8b', Object.assign({}, b8b, {
    bottom: () => bottom(btn('Tandai sudah diambil', { full: true, attrs: 'data-handover' })),
    mount: (root) => {
      const c = b8b.mount && b8b.mount(root);
      root.querySelector('[data-handover]').addEventListener('click', () => {
        st().mord = Object.assign({}, st().mord, { [st().pickKey || 'rp-pick']: 'Selesai' }); save();
        F.toast('Pesanan #FV-2611-0042 sudah diambil · status Selesai'); setTimeout(() => F.back(), 500);
      });
      return c;
    },
  }));

  /* M9 Rekap: tab baru */
  const b9 = F.screens.m9;
  F.screen('m9', Object.assign({}, b9, { body: () => fixHead(b9.body(), 'Rekap') }));

  /* ---------- Shop: Produk / Pesanan + pencarian ---------- */
  const seg = (on) => `<div class="seg">${[['Produk', 'm10'], ['Pesanan', 'm12']].map(([l, g]) => `<button class="${l === on ? 'on' : ''}" ${l === on ? '' : `data-go="${g}" data-replace`}>${l}${l === 'Pesanan' ? ' · 20' : ''}</button>`).join('')}</div>`;
  const searchBar = (ph) => `<div class="row g8" style="border:1px solid var(--line);background:var(--white);border-radius:999px;padding:11px 14px">${icon('search', 18)}<input data-q placeholder="${ph}" style="border:0;outline:none;background:none;flex:1;min-width:0;font-size:15px"/></div>`;
  const b10 = F.screens.m10;
  F.screen('m10', Object.assign({}, b10, {
    title: 'M10 Shop · Produk', active: 'Shop',
    body: () => { const h = b10.body(); const i = h.indexOf('<div class="row g6">'); return h.slice(0, i) + seg('Produk') + searchBar('Cari produk') + h.slice(i); },
    mount: (root) => {
      const c = b10.mount && b10.mount(root);
      const q = root.querySelector('[data-q]');
      q.addEventListener('input', () => { const v = q.value.toLowerCase().trim(); root.querySelectorAll('[data-grid] > *').forEach((el) => { if (el.classList.contains('dashed')) { el.classList.toggle('hidden', !!v); return; } el.classList.toggle('hidden', !!v && !el.textContent.toLowerCase().includes(v)); }); });
      return c;
    },
  }));

  const ORD = [
    ['rp-ship', 'RP', 'blue', 'Raka P.', 'Photocard Vol.2 ×2', 170000, 'Siap kirim', 'ship'],
    ['rp-pick', 'RP', 'blue', 'Raka P.', 'Photocard Set + T-shirt (L)', 320000, 'Siap diambil', 'pick'],
    ['ns', 'NS', 'yellow', 'Nadia S.', 'Photocard Vol.2 ×2', 170000, 'Perlu dikemas', 'ship'],
    ['bk', 'BK', 'pink', 'Bima K.', 'T-shirt Tour (XL)', 175000, 'Perlu dikemas', 'ship'],
    ['da', 'DA', 'yellow', 'Dimas A.', 'T-shirt Tour (M)', 175000, 'Siap diambil', 'pick'],
    ['al', 'AL', 'mint', 'Ayu L.', 'Photocard Vol.2 ×1', 85000, 'Dikirim', 'ship'],
    ['sm', 'SM', 'mint', 'Sinta M.', 'Photocard Vol.2 ×1', 85000, 'Selesai', 'pick'],
    ['yp', 'YP', 'blue', 'Yoga P.', 'T-shirt Tour (L)', 175000, 'Selesai', 'ship'],
  ];
  const ordSt = (o) => (st().mord && st().mord[o[0]]) || o[6];
  const stCol = { 'Perlu dikemas': 'yellow', 'Siap kirim': 'blue', 'Siap diambil': 'mint', Dikirim: 'mint', Selesai: 'cream' };
  F.screen('m12', {
    title: 'M12 Shop · Pesanan', group: 'mgr', nav: 'mgr', active: 'Shop',
    body: () => `
      <div class="row between">${head('Shop')}${ib('filter', { toast: 'Filter pesanan' })}</div>
      ${seg('Pesanan')}
      ${searchBar('Cari nama pembeli atau produk')}
      <div class="row g6" style="overflow-x:auto;margin-right:-20px;padding-right:20px">${['Semua', 'Perlu dikemas', 'Siap kirim', 'Siap diambil', 'Dikirim', 'Selesai'].map((l, i) => chip(l, i ? 'white' : 'ink', 'm', `data-group="os" data-f="${l}" style="flex:none"`)).join('')}</div>
      <div class="col g12">${ORD.map((o) => { const s = ordSt(o); return card(`<span class="avatar bs" style="width:44px;height:44px;background:var(--${o[2]});font-size:15px">${o[1]}</span><div class="col g2 grow"><span class="bs" style="font-size:15px">${o[3]}</span><span class="cap muted" style="font-weight:400">${o[4]}</span><div class="row g6">${chip(o[7] === 'pick' ? 'Ambil di event' : 'Dikirim kurir', 'white', 's')}${chip(s, stCol[s] || 'white', 's')}</div></div><div class="col g2" style="align-items:flex-end"><span class="bs">${F.rp(o[5])}</span>${icon('chevron-right', 18)}</div>`, { row: true, cls: 'tap', attrs: `data-ord="${o[0]}" data-st="${s}" data-txt="${(o[3] + ' ' + o[4]).toLowerCase()}"`, style: 'align-items:center;padding:12px 14px;gap:12px' }); }).join('')}</div>
      ${note('Semua pembayaran terverifikasi otomatis. Pesanan “Ambil di event” tidak butuh alamat dan resi: pindai QR pembeli saat barang diserahkan.', 'mint', 'check')}
      <div class="row g6 cap muted" style="font-weight:400">${icon('ticket', 16)} Pesanan tiket cheki ada di menu Event.</div>`,
    mount: (root) => {
      let f = 'Semua';
      const apply = () => { const v = root.querySelector('[data-q]').value.toLowerCase().trim(); root.querySelectorAll('[data-ord]').forEach((r) => r.classList.toggle('hidden', (f !== 'Semua' && r.dataset.st !== f) || (!!v && !r.dataset.txt.includes(v)))); };
      root.querySelector('[data-q]').addEventListener('input', apply);
      root.addEventListener('click', (e) => {
        const c = e.target.closest('[data-group="os"]'); if (c) { f = c.dataset.f; apply(); return; }
        const r = e.target.closest('[data-ord]'); if (!r) return;
        const o = ORD.find((x) => x[0] === r.dataset.ord);
        if (o[7] === 'pick') { st().pickKey = o[0]; save(); F.go('m12b'); } else { st().shipKey = o[0]; save(); F.go('m13'); }
      });
    },
  });

  /* M12b Detail pesanan ambil di event */
  F.screen('m12b', {
    title: 'M12b Pesanan Ambil di Event', group: 'mgr', after: 'm12',
    body: () => {
      const o = ORD.find((x) => x[0] === (st().pickKey || 'rp-pick')) || ORD[1]; const s = ordSt(o); const doneP = s === 'Selesai';
      return `
      ${top('Detail pesanan')}
      ${card(`<span class="avatar bs" style="width:44px;height:44px;background:var(--${o[2]});font-size:15px">${o[1]}</span><div class="col g0 grow"><span class="bs" style="font-size:15px">${o[3]}</span><span class="cap muted" style="font-weight:400">#FV-2611-0042 · ${F.rp(o[5])}</span></div>${chip(s, stCol[s], 's')}`, { row: true, style: 'align-items:center;padding:12px 16px' })}
      ${card(`${icon('package', 20)}<div class="col g0"><span class="bs">Ambil di event</span><span class="cap" style="font-weight:400">Weekend Stage · Booth B3 · Sab 29 Nov, 13.30–15.30</span></div>`, { row: true, bg: 'mint', style: 'align-items:center;border:0;padding:12px 16px' })}
      ${card(`<span class="bs">Isi pesanan</span><span class="body">${o[4]}</span>`, { style: 'gap:6px' })}
      <div class="col g10">${[['Dibayar', true], ['Siap diambil', true], ['Diserahkan & diterima pembeli', doneP]].map(([t, on]) => `<div class="row g10">${cic(on ? 'check' : 'clock', on ? 'mint' : 'cream', 28, 14)}<span class="body ${on ? '' : 'muted'}">${t}</span></div>`).join('')}</div>
      ${note(doneP ? 'Barang sudah diserahkan. QR pembeli dipindai, jadi pembeli dan pengelola sama-sama punya bukti serah terima.' : 'Tidak perlu alamat atau resi. Saat pembeli datang ke booth, pindai QR di HP-nya: status otomatis jadi Selesai dan pembeli mendapat notifikasi.', 'blue', 'shield')}`;
    },
    bottom: () => { const o = ORD.find((x) => x[0] === (st().pickKey || 'rp-pick')) || ORD[1]; return ordSt(o) === 'Selesai' ? '' : bottom(btn('Pindai QR pengambilan', { full: true, icon: 'scan', go: 'm8b' })); },
  });

  /* M13 Input resi: setelah disimpan, status jadi Dikirim */
  const b13 = F.screens.m13;
  F.screen('m13', Object.assign({}, b13, {
    bottom: () => bottom(btn('Simpan & kirim', { full: true, attrs: 'data-ship' })),
    mount: (root) => {
      const c = b13.mount && b13.mount(root);
      root.querySelector('[data-ship]').addEventListener('click', () => {
        st().mord = Object.assign({}, st().mord, { [st().shipKey || 'rp-ship']: 'Dikirim' }); save();
        F.toast('Resi tersimpan · status Dikirim · pembeli diberi tahu'); setTimeout(() => F.back(), 500);
      });
      return c;
    },
  }));

  /* ---------- M18 Profil pengelola ---------- */
  F.screen('m18', {
    title: 'M18 Profil Pengelola', group: 'mgr', nav: 'mgr', active: 'Profil',
    body: () => `
      ${head('Profil')}
      ${card(`${avatar('pink', 56)}<div class="col g0 grow"><div class="row g6"><span class="h3">${D.group.name}</span>${icon('verified', 16)}</div><span class="cap muted" style="font-weight:400">Rina Wulandari · Admin utama</span></div>${chip('Edit', 'white', 's', 'data-go="m3" style="cursor:pointer"')}`, { row: true, style: 'align-items:center;padding:14px 16px' })}
      ${card(`<span class="cap" style="color:var(--yellow);font-weight:400">Saldo siap dicairkan</span><span class="h1" style="font-size:28px">Rp8.150.000</span><span class="cap" style="font-weight:400">Ke BCA ••4521 a.n. PT Amai Kreasi</span>${btn('Cairkan dana', { type: 'yellow', full: true, go: 'm15' })}`, { bg: 'ink', style: 'gap:6px;padding:18px 16px' })}
      ${card(`
        ${sRow('users', 'Tim & staf', 'Undang atau hapus staf', 'data-go="m17"')}
        ${sRow('megaphone', 'Promosi', 'Status promosi produk dan banner', 'data-go="m10c"')}
        ${sRow('shield', 'Moderasi komentar', 'Komentar yang perlu ditinjau', 'data-go="m1b"')}
        ${sRow('bell', 'Notifikasi', 'Pesanan, event, dan akun', 'data-go="m16"')}
        ${sRow('wallet', 'Rekening pencairan', 'BCA ••4521', 'data-toast="Ubah rekening pencairan"')}`, { style: 'gap:0;padding:8px 16px' })}
      ${card(`
        ${sRow('switch', 'Ganti ke mode penggemar', 'Belanja dan ikuti artis lain dengan akun yang sama', 'data-go="f04"')}
        ${sRow('help', 'Pusat bantuan', '', 'data-toast="Membuka pusat bantuan"')}
        ${sRow('logout', 'Keluar', '', 'data-toast="Keluar dari akun"', true)}`, { style: 'gap:0;padding:8px 16px' })}`,
  });
  /* ganti mode dari profil tidak menyimpan riwayat lintas mode */
  const b18 = F.screens.m18;
  F.screen('m18', Object.assign({}, b18, { mount: (root) => root.querySelector('[data-go="f04"]').addEventListener('click', () => F.resetHistory && F.resetHistory(), true) }));

  /* ---------- M1: status yang disematkan memperbarui profil ---------- */
  const POSTS = {
    g: { name: 'Amai Monogatari', c: 'pink', time: '27 Nov, 10.00', text: 'Weekend Stage 29 Nov! Pemesanan tiket cheki sudah dibuka di Shop. Batas 5 tiket per orang ya~', l: '3,1 rb', k: 204, v: '12 rb' },
    l: { name: 'Lissa', c: 'pink', time: '23 Nov, 23.52', text: 'Pulang latihan, makan, tidur sebentar, terus bangun lagi. Sampai ketemu Sabtu ya!', l: '2,4 rb', k: 128, v: '8,9 rb' },
  };
  F.POSTS = POSTS;
  const pinnedId = () => (st().pinned === undefined ? 'g' : st().pinned);
  const postCard = (id, pinned) => { const p = POSTS[id]; return card(`${pinned ? `<span class="row g6 cap muted" style="font-weight:700;margin-bottom:-4px">${icon('pinned', 14)}Disematkan di profil</span>` : ''}<div class="row g10">${avatar(p.c, 36)}<div class="col g0 grow"><span class="bs">${p.name}</span><span class="cap muted">${p.time}</span></div><span class="tap" data-sheet="${pinned ? 'pinned' : 'status'}" data-pid="${id}">${icon('more', 20)}</span></div>
    <div class="body" style="font-size:15px">${p.text}</div>
    <div class="row g16 cap muted"><span class="row g6">${icon('heart', 18)} ${p.l}</span><span class="row g6 tap" data-go="m1b">${icon('message', 18)} ${p.k}</span><span class="row g6">${icon('eye', 18)} ${p.v} dilihat</span></div>`, { attrs: pinned ? 'style="border:1.5px solid var(--ink)"' : '' }); };
  const b1 = F.screens.m1;
  F.screen('m1', Object.assign({}, b1, {
    body: () => {
      let h = b1.body();
      const di = h.indexOf('Disematkan'); const ci = h.lastIndexOf('<div class="card"', di);
      const pid = pinnedId(); const order = pid ? [pid].concat(Object.keys(POSTS).filter((k) => k !== pid)) : Object.keys(POSTS);
      h = h.slice(0, ci) + order.map((k) => postCard(k, k === pid)).join('');
      return h.replace(`${ib('users', { go: 'm17' })}${ib('switch', { go: 'f04' })}`, '');
    },
    sheets: {
      pinned: () => F.sheet(`${sRow('pinned', 'Lepas sematan', 'Status kembali tampil sesuai urutan waktu', 'data-unpin')}${sRow('edit', 'Edit status', '', 'data-toast="Mode edit status" data-close')}${sRow('message', 'Matikan komentar', '', 'data-toast="Komentar dimatikan" data-close')}${sRow('x', 'Hapus status', '', 'data-toast="Status dihapus" data-close', true)}`),
      status: () => F.sheet(`${sRow('pinned', 'Sematkan di profil', 'Menggantikan status yang disematkan sekarang', 'data-pin')}${sRow('edit', 'Edit status', '', 'data-toast="Mode edit status" data-close')}${sRow('message', 'Matikan komentar', '', 'data-toast="Komentar dimatikan" data-close')}${sRow('x', 'Hapus status', '', 'data-toast="Status dihapus" data-close', true)}`),
    },
    sheetMount: {
      pinned: (ov) => ov.querySelector('[data-unpin]').addEventListener('click', () => { st().pinned = null; save(); F.closeSheet(); rerender(); F.toast('Sematan dilepas'); }),
      status: (ov) => ov.querySelector('[data-pin]').addEventListener('click', () => { st().pinned = F.state._pid || 'l'; save(); F.closeSheet(); rerender(); F.toast('Status disematkan · profil grup diperbarui'); }),
    },
    mount: (root) => { const c = b1.mount && b1.mount(root); root.addEventListener('click', (e) => { const s = e.target.closest('[data-pid]'); if (s) F.state._pid = s.dataset.pid; }, true); return c; },
  }));

  /* Dasbor: tombol ganti mode pindah ke Profil */
  const b14 = F.screens.m14;
  F.screen('m14', Object.assign({}, b14, { body: () => b14.body().replace(ib('switch', { go: 'f04' }), '') }));
})();
