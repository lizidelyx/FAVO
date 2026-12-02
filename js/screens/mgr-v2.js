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
  const liveChip = () => `<span class="chip white s" style="color:var(--danger);border:1px solid var(--danger);gap:5px">${liveDot()}Sedang berlangsung</span>`;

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
  const evHead = (active) => `${top('Idol Fest', 'more', { rightGo: 'm4b' })}${evChips()}${evTabs(active)}`;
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
        <div data-f="Mendatang (3)">${evCard('29', 'NOV', 'Idol Fest', 'GOR Bulungan, Jakarta', liveChip() + chip('Form OTS dibuka', 'yellow', 's') + (ds() ? chip('Sesi DS berlangsung', 'mint', 's') : ''), 176, 200, 'Rp6,5 jt', 'm6', true)}</div>
        <div data-f="Mendatang (3)">${evCard('06', 'DES', 'JJM Festival', 'GOR Bulungan, Jakarta', chip('Form PO dibuka', 'mint', 's'), 92, 200, 'Rp3,5 jt', 'm6')}</div>
        <div data-f="Mendatang (3) Draf">${evCard('07', 'DES', 'Amai Monogatari × Yume Palette Fest', 'Sabuga, Bandung', chip('Draf', 'white', 's'), 0, 150, '—', 'm5')}</div>
        <div data-f="Selesai" class="hidden">${evCard('16', 'NOV', 'Autumn Showcase', 'Mall Kelapa Gading, Jakarta', chip('Selesai', 'cream', 's'), 148, 150, 'Rp5,6 jt', 'm9')}</div>
      </div>
      ${hint('Form PO dan form OTS tidak dibuka bersamaan: form PO ditutup sebelum hari H, lalu form OTS dibuka di hari H. Event hari ini ditandai “Sedang berlangsung”.')}`,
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
      ${listItem('wallet', 'mint', 'Tambah tiket OTS', 'Pembeli tanpa aplikasi langsung masuk antrean', { go: 'm7c' })}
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
      if (!ds()) return `${top('Tambah tiket OTS')}${lockPanel('Pencatatan OTS tunai')}`;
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
  const seg = (on) => `<div class="seg">${[['Produk', 'm10'], ['Pesanan', 'm12']].map(([l, g]) => `<button class="${l === on ? 'on' : ''}" ${l === on ? '' : `data-go="${g}" data-replace`}>${l}${l === 'Pesanan' ? ' · ' + ORD.length : ''}</button>`).join('')}</div>`;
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

  /* ---------- Pesanan merch: Ambil di lokasi vs Kirim ekspedisi ----------
     ship: Perlu dikirim → Dikirim (resi & lacak) → Selesai (ulasan)
     pick: Siap diambil → Selesai (QR pembeli dipindai) → ulasan */
  const ORD = [
    ['rp-ship', 'RP', 'blue', 'Raka P.', 'Photocard Vol.2 ×2', 170000, 'Perlu dikirim', 'ship', { city: 'Jakarta Selatan', addr: 'Jl. Kemang Raya No. 12, Jakarta Selatan 12730', no: '#FV-2611-0042' }],
    ['rp-pick', 'RP', 'blue', 'Raka P.', 'Photocard Set + T-shirt (L)', 320000, 'Siap diambil', 'pick', { no: '#FV-2611-0043' }],
    ['ns', 'NS', 'yellow', 'Nadia S.', 'Photocard Vol.2 ×2', 170000, 'Perlu dikirim', 'ship', { city: 'Bandung', addr: 'Jl. Dago No. 88, Bandung 40135', no: '#FV-2611-0039' }],
    ['bk', 'BK', 'pink', 'Bima K.', 'T-shirt Tour (XL)', 175000, 'Perlu dikirim', 'ship', { city: 'Surabaya', addr: 'Jl. Darmo Permai II No. 5, Surabaya 60226', no: '#FV-2611-0037' }],
    ['da', 'DA', 'yellow', 'Dimas A.', 'T-shirt Tour (M)', 175000, 'Siap diambil', 'pick', { no: '#FV-2611-0035' }],
    ['al', 'AL', 'mint', 'Ayu L.', 'Photocard Vol.2 ×1', 85000, 'Dikirim', 'ship', { city: 'Depok', addr: 'Jl. Margonda Raya No. 21, Depok 16424', no: '#FV-2611-0031', kurir: 'JNE Reguler', resi: 'JN0012345678', trk: [['Dalam perjalanan ke Depok', '28 Nov · 08.12'], ['Diproses di gudang Jakarta', '27 Nov · 21.40'], ['Paket diterima kurir JNE', '27 Nov · 16.05'], ['Resi diinput pengelola', '27 Nov · 15.30']] }],
    ['fr', 'FR', 'pink', 'Fajar R.', 'Light Stick Amai ×1', 250000, 'Dikirim', 'ship', { city: 'Bekasi', addr: 'Jl. Ahmad Yani No. 3, Bekasi 17141', no: '#FV-2611-0028', kurir: 'SiCepat REG', resi: 'SCP004417820', trk: [['Kurir menuju alamat pembeli', '28 Nov · 09.30'], ['Sampai di kota tujuan Bekasi', '28 Nov · 06.10'], ['Paket diterima kurir SiCepat', '27 Nov · 14.20'], ['Resi diinput pengelola', '27 Nov · 13.55']] }],
    ['yp', 'YP', 'blue', 'Yoga P.', 'T-shirt Tour (L)', 175000, 'Selesai', 'ship', { city: 'Tangerang', no: '#FV-2611-0019', kurir: 'JNE Reguler', resi: 'JN0012339901', done: 'Diterima pembeli · 25 Nov', rv: [5, 'Packing rapi banget, kaosnya pas dan sablonnya tebal. Makasih Amai!', '26 Nov'] }],
    ['nk', 'NK', 'mint', 'Nisa K.', 'Photocard Vol.2 ×3', 255000, 'Selesai', 'ship', { city: 'Bogor', no: '#FV-2611-0024', kurir: 'SiCepat REG', resi: 'SCP004401276', done: 'Diterima pembeli · 27 Nov' }],
    ['sm', 'SM', 'mint', 'Sinta M.', 'Photocard Vol.2 ×1', 85000, 'Selesai', 'pick', { no: '#FV-2611-0021', done: 'Diserahkan di Yume Palette Fest · 16 Nov, 14.10' }],
    ['ws', 'WS', 'yellow', 'Wulan S.', 'T-shirt Tour (S)', 175000, 'Selesai', 'pick', { no: '#FV-2611-0017', done: 'Diserahkan di Yume Palette Fest · 16 Nov, 13.42', rv: [4, 'Ambilnya cepat, tinggal tunjukkan QR. Stafnya ramah.', '17 Nov'] }],
  ];
  const ordSt = (o) => (st().mord && st().mord[o[0]]) || o[6];
  const ordX = (o) => Object.assign({}, o[8], (st().resi || {})[o[0]]);
  const ordBy = (k, d) => ORD.find((x) => x[0] === k) || ORD.find((x) => x[0] === d);
  const stCol = { 'Perlu dikirim': 'yellow', Dikirim: 'blue', 'Siap diambil': 'mint', Selesai: 'cream' };
  const TYPE = {
    ship: { l: 'Kirim ekspedisi', ic: 'truck', c: 'blue', sts: ['Perlu dikirim', 'Dikirim', 'Selesai'] },
    pick: { l: 'Ambil di lokasi', ic: 'pin', c: 'mint', sts: ['Siap diambil', 'Selesai'] },
  };
  const miniStars = (n, s = 14) => `<span class="row" style="gap:1px">${[1, 2, 3, 4, 5].map((i) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${i <= n ? 'var(--yellow)' : 'none'}" stroke="#111" stroke-width="1.8" stroke-linejoin="round"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>`).join('')}</span>`;
  const ordMeta = (o, s) => {
    const x = ordX(o);
    if (s === 'Selesai') return x.rv ? `<span class="row g6 cap" style="font-weight:400">${miniStars(x.rv[0])} Ulasan masuk</span>` : `<span class="row g6 cap muted" style="font-weight:400">${icon('star', 14)} Menunggu ulasan</span>`;
    if (o[7] === 'pick') return `<span class="row g6 cap" style="font-weight:400">${icon('pin', 14)} Booth B3 · Idol Fest 29 Nov</span>`;
    if (s === 'Dikirim') return `<span class="row g6 cap" style="font-weight:400">${icon('truck', 14)} ${x.kurir || 'JNE Reguler'} · ${x.resi || ''}</span>`;
    return `<span class="row g6 cap" style="font-weight:400">${icon('truck', 14)} Ke ${x.city} · belum ada resi</span>`;
  };
  const ordRow = (o) => {
    const s = ordSt(o); const T = TYPE[o[7]];
    return card(`${cic(T.ic, T.c, 44, 20)}<div class="col g2 grow" style="min-width:0"><div class="row between g6"><span class="bs" style="font-size:15px">${o[3]}</span><span class="bs">${F.rp(o[5])}</span></div><span class="cap muted" style="font-weight:400">${o[4]}</span><div class="row between g6">${ordMeta(o, s)}${chip(s, stCol[s] || 'white', 's', 'style="flex:none"')}</div></div>`,
      { row: true, cls: 'tap', attrs: `data-ord="${o[0]}" data-type="${o[7]}" data-st="${s}" data-txt="${(o[3] + ' ' + o[4]).toLowerCase()}"`, style: `align-items:center;padding:12px 14px;gap:12px;border-left:5px solid var(--${T.c === 'blue' ? 'blue' : 'mint'})` });
  };
  F.screen('m12', {
    title: 'M12 Shop · Pesanan', group: 'mgr', nav: 'mgr', active: 'Shop',
    body: () => {
      const t = F.state.otype || 'ship'; const cnt = (ty, s) => ORD.filter((o) => o[7] === ty && (!s || ordSt(o) === s)).length;
      return `
      ${head('Shop')}
      ${seg('Pesanan')}
      ${searchBar('Cari nama pembeli atau produk')}
      <div class="row g10">${Object.entries(TYPE).map(([k, T]) => `<div class="card tap grow" data-otype="${k}" style="flex:1;flex-direction:row;align-items:center;gap:10px;padding:12px;${k === t ? `background:var(--${T.c});border:2px solid var(--ink)` : 'border:1px solid var(--line)'}">${cic(T.ic, k === t ? 'white' : T.c, 36, 18)}<div class="col g0"><span class="bs">${T.l}</span><span class="cap muted" style="font-weight:400">${cnt(k)} pesanan</span></div></div>`).join('')}</div>
      <div class="row g6" style="overflow-x:auto;margin-right:-20px;padding-right:20px">${TYPE[t].sts.map((l, i) => chip(`${l} · ${cnt(t, l)}`, i ? 'white' : 'ink', 'm', `data-group="os" data-f="${l}" style="flex:none"`)).join('')}</div>
      <div class="col g12">${ORD.filter((o) => o[7] === t).map(ordRow).join('')}<div class="col g6 hidden" data-none style="align-items:center;padding:16px 0"><span class="cap muted">Tidak ada pesanan</span></div></div>
      ${t === 'pick' ? note('Ambil di lokasi tidak butuh alamat dan resi. Pindai QR di HP pembeli saat barang diserahkan, status langsung Selesai.', 'mint', 'pin') : note('Masukkan resi untuk pesanan Perlu dikirim. Status Selesai saat pembeli menekan “Pesanan diterima” atau otomatis 3 hari setelah paket sampai.', 'blue', 'truck')}
      <div class="row g6 cap muted" style="font-weight:400">${icon('ticket', 16)} Pesanan tiket cheki ada di menu Event.</div>`;
    },
    mount: (root) => {
      const t = F.state.otype || 'ship'; let f = TYPE[t].sts[0];
      const apply = () => { const v = root.querySelector('[data-q]').value.toLowerCase().trim(); let n = 0; root.querySelectorAll('[data-ord]').forEach((r) => { const show = (v ? true : r.dataset.st === f) && (!v || r.dataset.txt.includes(v)); r.classList.toggle('hidden', !show); if (show) n++; }); root.querySelector('[data-none]').classList.toggle('hidden', n > 0); };
      apply();
      root.querySelector('[data-q]').addEventListener('input', apply);
      root.addEventListener('click', (e) => {
        const ty = e.target.closest('[data-otype]'); if (ty) { F.state.otype = ty.dataset.otype; rerender(); return; }
        const c = e.target.closest('[data-group="os"]'); if (c) { f = c.dataset.f; apply(); return; }
        const r = e.target.closest('[data-ord]'); if (!r) return;
        const o = ORD.find((x) => x[0] === r.dataset.ord); const s = ordSt(o);
        if (s === 'Selesai') { st().doneKey = o[0]; save(); F.go('m13c'); return; }
        if (o[7] === 'pick') { st().pickKey = o[0]; save(); F.go('m12b'); return; }
        st().shipKey = o[0]; save(); F.go(s === 'Dikirim' ? 'm13b' : 'm13');
      });
    },
  });

  const ordHead = (o, s) => card(`<span class="avatar bs" style="width:44px;height:44px;background:var(--${o[2]});font-size:15px">${o[1]}</span><div class="col g0 grow"><span class="bs" style="font-size:15px">${o[3]}</span><span class="cap muted" style="font-weight:400">${ordX(o).no} · ${F.rp(o[5])}</span></div>${chip(s, stCol[s], 's')}`, { row: true, style: 'align-items:center;padding:12px 16px' });
  const typeBanner = (o, sub) => { const T = TYPE[o[7]]; return card(`${cic(T.ic, 'white', 36, 18)}<div class="col g0"><span class="bs">${T.l}</span><span class="cap" style="font-weight:400">${sub}</span></div>`, { row: true, bg: T.c, style: 'align-items:center;border:0;padding:12px 16px' }); };

  /* M12b Detail pesanan ambil di lokasi */
  F.screen('m12b', {
    title: 'M12b Pesanan Ambil di Lokasi', group: 'mgr', after: 'm12',
    body: () => {
      const o = ordBy(st().pickKey, 'rp-pick'); const s = ordSt(o); const doneP = s === 'Selesai';
      return `
      ${top('Detail pesanan')}
      ${ordHead(o, s)}
      ${typeBanner(o, 'Idol Fest · Booth B3 · Sab 29 Nov, 13.30–15.30')}
      ${card(`<span class="bs">Isi pesanan</span><span class="body">${o[4]}</span>`, { style: 'gap:6px' })}
      <div class="col g10">${[['Dibayar', true], ['Siap diambil', true], ['Diserahkan & diterima pembeli', doneP]].map(([t, on]) => `<div class="row g10">${cic(on ? 'check' : 'clock', on ? 'mint' : 'cream', 28, 14)}<span class="body ${on ? '' : 'muted'}">${t}</span></div>`).join('')}</div>
      ${note(doneP ? 'Barang sudah diserahkan. QR pembeli dipindai, jadi pembeli dan pengelola sama-sama punya bukti serah terima.' : 'Tidak perlu alamat atau resi. Saat pembeli datang ke booth, pindai QR di HP-nya: status otomatis jadi Selesai dan pembeli mendapat notifikasi.', 'blue', 'shield')}`;
    },
    bottom: () => (ordSt(ordBy(st().pickKey, 'rp-pick')) === 'Selesai' ? '' : bottom(btn('Pindai QR pengambilan', { full: true, icon: 'scan', go: 'm8b' }))),
  });

  /* M13 Input resi (Perlu dikirim) → Dikirim */
  const b13 = F.screens.m13;
  F.screen('m13', Object.assign({}, b13, {
    body: () => {
      const o = ordBy(st().shipKey, 'rp-ship'); const x = ordX(o);
      return `
      ${top('Input resi')}
      ${ordHead(o, 'Perlu dikirim')}
      ${typeBanner(o, `Kirim ke ${x.city} · ${o[4]}`)}
      ${card(`${icon('pin', 20)}<div class="col g0"><span class="bs">${o[3]}</span><span class="cap" style="font-weight:400">${x.addr}</span></div>`, { row: true, bg: 'cream', style: 'align-items:center;padding:14px 16px' })}
      ${F.input('Kurir', x.resi ? x.kurir : '', { ph: 'JNE Reguler' })}
      <div class="row g10" style="align-items:flex-end"><div class="grow">${F.input('Nomor resi', x.resi || '', { ph: 'JN0012345678' })}</div><span class="tap" data-toast="Memindai barcode resi">${cic('scan', 'yellow', 52, 22)}</span></div>
      ${note('Pembeli otomatis mendapat notifikasi beserta nomor resi setelah kamu menyimpan.', 'mint', 'bell')}`;
    },
    bottom: () => bottom(btn('Simpan & kirim', { full: true, attrs: 'data-ship' })),
    mount: (root) => {
      const c = b13.mount && b13.mount(root);
      root.querySelector('[data-ship]').addEventListener('click', () => {
        const k = st().shipKey || 'rp-ship'; const ins = root.querySelectorAll('.content input');
        const kurir = (ins[0] && ins[0].value.trim()) || 'JNE Reguler'; const resi = (ins[1] && ins[1].value.trim()) || 'JN0012345678';
        st().mord = Object.assign({}, st().mord, { [k]: 'Dikirim' });
        st().resi = Object.assign({}, st().resi, { [k]: { kurir, resi, trk: [['Menunggu kurir menjemput paket', 'Baru saja'], ['Resi diinput pengelola', 'Baru saja']] } }); save();
        F.toast('Resi tersimpan · status Dikirim · pembeli diberi tahu'); setTimeout(() => F.back(), 500);
      });
      return c;
    },
  }));

  /* M13b Lacak pengiriman (Dikirim) */
  F.screen('m13b', {
    title: 'M13b Lacak Pengiriman', group: 'mgr', after: 'm13',
    body: () => {
      const o = ordBy(st().shipKey, 'al'); const x = ordX(o); const trk = x.trk || [];
      return `
      ${top('Lacak pengiriman')}
      ${ordHead(o, 'Dikirim')}
      ${typeBanner(o, `${x.kurir} · ke ${x.city}`)}
      ${card(`<div class="row between"><div class="col g0"><span class="cap muted" style="font-weight:400">Nomor resi</span><span class="h3" style="letter-spacing:.5px">${x.resi}</span></div><span class="tap" data-toast="Nomor resi disalin">${cic('copy', 'cream', 40, 18)}</span></div>`, { style: 'padding:14px 16px' })}
      ${card(`<span class="bs">Status paket</span><div class="col g0">${trk.map(([t, d], i) => `<div class="row top g12"><div class="col" style="align-items:center;align-self:stretch"><i style="width:14px;height:14px;border-radius:50%;flex:none;margin-top:3px;background:${i ? 'var(--line)' : 'var(--blue)'};border:2px solid ${i ? 'var(--line)' : 'var(--ink)'}"></i>${i < trk.length - 1 ? '<i style="width:2px;flex:1;background:var(--line);min-height:22px"></i>' : ''}</div><div class="col g0" style="padding-bottom:14px"><span class="body ${i ? 'muted' : ''}" style="${i ? '' : 'font-weight:700'}">${t}</span><span class="cap muted" style="font-weight:400">${d}</span></div></div>`).join('')}</div>`, { style: 'gap:12px' })}
      ${card(`${icon('pin', 20)}<div class="col g0"><span class="bs">${o[3]}</span><span class="cap" style="font-weight:400">${x.addr}</span></div>`, { row: true, bg: 'cream', style: 'align-items:center;padding:14px 16px' })}
      ${note('Status otomatis Selesai saat pembeli menekan “Pesanan diterima”, atau 3 hari setelah paket sampai. Dana lalu masuk saldo pencairan.', 'blue', 'help')}`;
    },
    bottom: () => bottom(btn('Ubah resi', { full: true, type: 'secondary', go: 'm13' })),
  });

  /* M13c Pesanan selesai: ulasan pembeli / menunggu ulasan */
  F.screen('m13c', {
    title: 'M13c Pesanan Selesai & Ulasan', group: 'mgr', after: 'm13b',
    body: () => {
      const o = ordBy(st().doneKey, 'yp'); const x = ordX(o);
      const sub = o[7] === 'pick' ? (x.done || 'Diserahkan di booth · QR pembeli dipindai') : `${x.done || 'Diterima pembeli'} · ${x.kurir} ${x.resi}`;
      const rv = x.rv ? card(`<div class="row g10">${avatar(o[2], 36)}<div class="col g0 grow"><span class="bs">${o[3]}</span><span class="cap muted" style="font-weight:400">${x.rv[2]}</span></div>${miniStars(x.rv[0], 16)}</div><span class="body" style="font-size:15px">${x.rv[1]}</span><div class="row g6">${chip(o[4], 'white', 's')}</div><div class="hr"></div><span class="row g6 cap tap" data-toast="Balasan ulasan dikirim" style="font-weight:700">${icon('message', 16)} Balas ulasan</span>`, { style: 'gap:10px' })
        : card(`${cic('star', 'cream', 48, 22)}<span class="bs">Menunggu ulasan</span><span class="cap muted center" style="font-weight:400">Pembeli punya 7 hari setelah pesanan selesai untuk memberi ulasan.</span>`, { style: 'align-items:center;gap:6px;padding:20px 16px;border-style:dashed' });
      return `
      ${top('Pesanan selesai')}
      ${ordHead(o, 'Selesai')}
      ${typeBanner(o, sub)}
      <div class="lab">Ulasan pembeli</div>
      ${rv}
      ${card(`${dl('Isi pesanan', o[4])}${dl('Total dibayar', F.rp(o[5]))}${dl('Masuk saldo pencairan', F.rp(Math.round(o[5] * 0.95)))}`, { style: 'gap:10px' })}
      <span class="cap muted" style="font-weight:400;margin-top:-6px">Setelah potongan layanan FAVO 5%.</span>`;
    },
  });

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
    g: { name: 'Amai Monogatari', c: 'pink', time: '27 Nov, 10.00', text: 'Idol Fest 29 Nov! Pemesanan tiket cheki sudah dibuka di Shop. Batas 5 tiket per orang ya~', l: '3,1 rb', k: 204, v: '12 rb' },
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
      const di = h.indexOf('Disematkan'); const ci = h.lastIndexOf('<div class="card', di);
      const pid = pinnedId(); const order = pid ? [pid].concat(Object.keys(POSTS).filter((k) => k !== pid)) : Object.keys(POSTS);
      h = h.slice(0, ci) + order.map((k) => postCard(k, k === pid)).join('');
      h = h.replace(`${ib('users', { go: 'm17' })}${ib('switch', { go: 'f04' })}`, '');
      /* Story: tidak ada deretan story per member; dibuat dengan ketuk foto profil grup (+) */
      { const a = h.indexOf('<div class="hscroll">'); if (a >= 0) { const re = /<div[\s>]|<\/div>/g; re.lastIndex = a; let d = 0, m, end = a; while ((m = re.exec(h))) { d += m[0] === '</div>' ? -1 : 1; if (!d) { end = re.lastIndex; break; } } h = h.slice(0, a) + h.slice(end); } }
      h = h.replace(avatar('pink', 60), `<span class="tap" data-go="m2" style="position:relative;flex:none;display:inline-flex;border-radius:50%;padding:3px;background:conic-gradient(var(--pink),var(--yellow),var(--mint),var(--pink))"><span style="display:inline-flex;border-radius:50%;border:2px solid var(--white)">${avatar('pink', 56)}</span><span class="cic" style="position:absolute;right:-2px;bottom:-2px;width:24px;height:24px;background:var(--ink);border:2px solid var(--white)">${icon('plus', 14, '#fff', 3)}</span></span>`);
      /* Channel di kanan atas, di samping notifikasi (seperti IG) */
      h = h.replace(ib('bell', { go: 'm16' }), ib('megaphone', { go: 'm2b' }) + ib('bell', { go: 'm16' }));
      h = h.replace(listItem('megaphone', 'pink', 'Channel broadcast', 'Kirim pengumuman ke 3,4 rb anggota', { go: 'm2b' }), '');
      /* header beranda: logo FAVO seperti mode penggemar */
      const logo = `<div class="row g6"><span class="row g2"><i style="width:9px;height:12px;border-radius:50%;background:#111;display:block"></i><i style="width:9px;height:12px;border-radius:50%;background:#111;display:block"></i></span><div class="col g0"><span class="h3" style="line-height:18px">FAVO</span><span class="lab" style="font-size:7px;line-height:8px">fan commerce</span></div></div>`;
      return h.replace(/<div class="col g6"><span class="chip ink s"[^>]*>Mode pengelola<\/span><div class="h1">[^<]*<\/div><\/div>/, logo);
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

  /* ---------- M1 = tampilan profil grup seperti dilihat penggemar (09a) ----------
     Bedanya: tombol Ikuti → Edit profil, foto profil (+) untuk story,
     Channel & notifikasi di kanan atas, status bisa ditulis & disematkan */
  const bm1 = F.screens.m1;
  F.screen('m1', Object.assign({}, bm1, {
    body: undefined, nav: null,
    raw: () => {
      const s = st(), oldVG = s.viewGroup; s.viewGroup = D.group.name;
      let h = F.screens.f09a.raw();
      s.viewGroup = oldVG;
      const logo = `<div class="row g6" style="background:rgba(255,255,255,.85);border-radius:999px;padding:6px 12px"><span class="row g2"><i style="width:9px;height:12px;border-radius:50%;background:#111;display:block"></i><i style="width:9px;height:12px;border-radius:50%;background:#111;display:block"></i></span><div class="col g0"><span class="h3" style="line-height:18px">FAVO</span><span class="lab" style="font-size:7px;line-height:8px">fan commerce</span></div></div>`;
      /* baris atas sampul: logo + Channel + Notifikasi */
      h = h.replace(/<div class="row between" style="padding:0 20px;position:relative;z-index:2">[\s\S]*?<\/div>/, `<div class="row between" style="padding:0 20px;position:relative;z-index:2">${logo}<div class="row g8">${ib('megaphone', { go: 'm2b' })}${ib('bell', { go: 'm16' })}</div></div>`);
      /* foto profil → buat story */
      h = h.replace(/<span class="avatar" style="position:absolute;left:20px;bottom:-46px;([^"]*)">([\s\S]*?)<\/span>(\s*<\/div>)/, (m0, sty, inner, end) => `<span class="tap" data-go="m2" style="position:absolute;left:20px;bottom:-46px;display:inline-block;line-height:0;z-index:2"><span class="avatar" style="${sty}">${inner}</span><span class="cic" style="position:absolute;right:2px;bottom:2px;width:30px;height:30px;background:var(--ink);border:3px solid var(--cream);z-index:3">${icon('plus', 16, '#fff', 3)}</span></span>${end}`);
      /* Ikuti → Edit profil */
      const fi = h.indexOf('data-sheet="follow"') >= 0 ? h.indexOf('data-sheet="follow"') : h.indexOf('data-follow-now');
      const rs = h.lastIndexOf('<div class="row g10">', fi), re = h.indexOf('</div>', fi) + 6;
      h = h.slice(0, rs) + `<div class="row g10">${btn('Edit profil', { type: 'secondary', go: 'm3', grow: true, icon: 'edit' })}<span data-bell hidden></span></div>` + h.slice(re);
      /* Channel & Komunitas versi pengelola */
      h = h.replace('data-go="f27"', 'data-go="m2b"').replace('data-go="f09f"', 'data-go="m1b"');
      /* event terdekat → halaman event pengelola */
      h = h.replace(/data-ev="[a-z]+"/, 'data-go="m6"');
      /* tab: Foto/Jadwal/Shop ke halaman pengelola */
      h = h.replace(/<span class="tb\s*" data-go="f09b">Foto<\/span>/, '').replace('data-go="f09c"', 'data-go="m4"').replace('data-go="f09d"', 'data-go="m10"');
      /* Postingan: tulis status + status yang bisa disematkan */
      const pid = pinnedId(); const order = pid ? [pid].concat(Object.keys(POSTS).filter((k) => k !== pid)) : Object.keys(POSTS);
      const posts = card(`${cic('edit', 'yellow', 36, 18)}<span class="body muted grow">Tulis status untuk pengikut…</span>${icon('image', 22)}`, { row: true, toast: 'Tulis status baru', style: 'align-items:center;padding:10px 14px' }) + order.map((k) => postCard(k, k === pid)).join('');
      h = h.replace(/(data-pt="Postingan">)[\s\S]*?(<\/div><div class="col g16 hidden" data-pt="Karya")/, (m0, a, b) => a + posts + b);
      /* navbar pengelola */
      h = h.replace(F.navbar('fan', 'Beranda'), F.navbar('mgr', 'Beranda'));
      return h;
    },
    mount: (root) => {
      const c = F.screens.f09a.mount && F.screens.f09a.mount(root);
      root.addEventListener('click', (e) => { const x = e.target.closest('[data-pid]'); if (x) F.state._pid = x.dataset.pid; }, true);
      return c;
    },
  }));

  /* Dasbor: tombol ganti mode pindah ke Profil */
  const b14 = F.screens.m14;
  F.screen('m14', Object.assign({}, b14, { body: () => b14.body().replace(ib('switch', { go: 'f04' }), '') }));
})();
