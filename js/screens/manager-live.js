/* =========================================================
   PENGELOLA · form event tanpa "jenis event", tiket yang dijual
   ditambahkan sendiri (tiket masuk dan/atau tiket cheki),
   serta layar bagikan ke Story dan Channel.
   ========================================================= */
(function () {
  const F = window.FAVO, D = F.data;
  const { icon, mascot, avatar, art, chip, btn, ib, cic, top, card, toggle, toggleRow, note, hint, mini, bottom, bbRow } = F;
  const lab = (t) => `<div class="lab muted">${t}</div>`;
  const fld = (l, v, o = {}) => `<div class="field"><label>${l}</label><input class="in" value="${v}" placeholder="${o.ph || ''}"/></div>`;
  const T = () => (F.state.m5tickets = F.state.m5tickets || []);

  /* ---------- kartu jenis tiket ---------- */
  const varRow = (n, p, q) => `<div class="row g8">${mini(n)}${mini(p, 92)}${mini(q, 48)}</div>`;
  const entryCard = () => card(`
    <div class="row g12">${cic('ticket', 'blue', 36, 18)}<div class="col g0 grow"><span class="bs">Tiket masuk</span><span class="cap muted" data-varcount>2 variasi · dipindai di pintu masuk</span></div><span class="tap" data-rm="entry" aria-label="Hapus">${icon('x', 20, 'var(--muted)')}</span></div>
    <div class="row g8 cap muted"><span class="grow">Variasi</span><span style="width:92px">Harga</span><span style="width:48px;text-align:right">Kuota</span></div>
    <div class="col g8" data-vars>${varRow('Presale', 'Rp60.000', '100')}${varRow('Reguler', 'Rp75.000', '150')}</div>
    <div class="row g10 bs tap" data-addvar>${icon('plus', 18)} Tambah variasi</div>`, { attrs: 'data-ticket="entry"' });
  const memChip = (n) => `<span class="chip ink m tap" data-group="mem" data-multi data-name="${n}">✓ ${n}</span>`;
  const priceRow = (m) => `<div class="row g8" style="padding:6px 0">${avatar(m.color, 28)}<span class="bs grow">${m.name}</span>${mini(F.rp(m.po), 84)}${mini(F.rp(m.ots), 84)}</div>`;
  const chekiCard = () => card(`
    <div class="row g12">${cic('camera', 'pink', 36, 18)}<div class="col g0 grow"><span class="bs">Tiket cheki</span><span class="cap muted">Per member, bisa ditambah cheki grup · dipindai di booth</span></div><span class="tap" data-rm="cheki" aria-label="Hapus">${icon('x', 20, 'var(--muted)')}</span></div>
    <span class="cap">Member yang tersedia</span>
    <div class="row g6" style="overflow-x:auto;margin-right:-16px;padding-right:16px">${D.members.map((m) => memChip(m.name)).join('')}<span class="chip white m tap" data-toast="Tambah member">+</span></div>
    <span class="cap muted">Harga per member (PO = pesan sebelum hari H, OTS = beli di lokasi)</span>
    <div style="border:1px solid var(--line);border-radius:16px;padding:8px 12px" class="col g0">
      <div class="row g8 cap muted"><span class="grow">Member</span><span style="width:84px;text-align:center">PO</span><span style="width:84px;text-align:center">OTS</span></div>
      ${D.members.map(priceRow).join('')}
      <div class="hr" style="margin:6px 0"></div>
      ${toggleRow('Cheki grup (semua member)', 'Matikan jika grup tidak membuka cheki grup', true)}
      <div class="row g8" data-grouprow style="padding:8px 0 4px"><span class="body muted grow">Harga cheki grup</span>${mini(F.rp(D.groupCheki.po), 84)}${mini(F.rp(D.groupCheki.ots), 84)}</div>
    </div>
    ${toggleRow('Buka penjualan OTS di hari H', 'Tiket muncul dengan harga OTS di halaman yang sama saat hari acara', true)}
    <div class="row g10"><div class="grow">${fld('Kuota total per member', '50 (PO + OTS)')}</div><div class="grow">${fld('Batas per orang (opsional)', '', { ph: 'Tanpa batas' })}</div></div>`, { attrs: 'data-ticket="cheki"' });
  const ticketsHtml = () => {
    const t = T();
    const list = (t.includes('entry') ? entryCard() : '') + (t.includes('cheki') ? chekiCard() : '');
    const empty = `<div class="card bg-cream col" style="align-items:center;text-align:center;gap:6px;border:1px dashed var(--muted);padding:20px">${icon('ticket', 26, 'var(--muted)')}<span class="bs">Belum ada tiket yang dijual</span><span class="cap muted">Tambahkan tiket masuk, tiket cheki, atau keduanya untuk event ini.</span></div>`;
    const canAdd = t.length < 2;
    return `<div class="col g12" data-tickets>${list || empty}</div>
      ${canAdd ? `<div class="dashed tap bs" data-sheet="ttype" style="height:52px;color:var(--ink)">${icon('plus', 18)} Tambah jenis tiket</div>` : ''}`;
  };
  const typeOpt = (k, i, bg, t, s, used) => card(`${cic(i, bg, 44, 20)}<div class="col g2 grow"><span class="bs">${t}</span><span class="cap muted">${s}</span></div>${used ? chip('Sudah ditambah', 'white', 's') : icon('chevron-right', 18)}`, { row: true, attrs: used ? 'style="opacity:.5;align-items:center;padding:16px;gap:14px"' : `data-addt="${k}"`, style: 'align-items:center;padding:16px;gap:14px', cls: used ? '' : 'tap' });
  const typeSheet = () => F.sheet(`
    <div class="h3">Tambah jenis tiket</div>
    <div class="cap muted">Satu event bisa menjual tiket masuk dan tiket cheki sekaligus. Semua tiket punya QR dan dipindai dengan pemindai yang sama.</div>
    ${typeOpt('entry', 'ticket', 'blue', 'Tiket masuk', 'Untuk masuk venue. Tambah variasi: Presale, Reguler, VIP…', T().includes('entry'))}
    ${typeOpt('cheki', 'camera', 'pink', 'Tiket cheki', 'Per member dengan harga PO/OTS, bisa ditambah cheki grup', T().includes('cheki'))}`);

  const formBody = (title) => `
      ${top(title, 'help', { rightToast: 'Panduan membuat event' })}
      ${lab('1. Info event')}
      <div class="tap col g6" data-toast="Pilih foto header dari galeri" style="background:var(--blue);border-radius:20px;padding:22px 16px;align-items:center;text-align:center">${cic('image', 'white', 44, 22)}<span class="bs">Foto header acara</span><span class="cap">Tampil di Shop · Cheki &amp; Acara dan Detail Acara</span></div>
      ${fld('Nama event', '', { ph: 'Weekend Stage' })}
      <div class="row g10"><div class="grow">${fld('Tanggal', 'Sab, 29 Nov 2026')}</div><div class="grow">${fld('Jam', '13.00–17.00')}</div></div>
      ${fld('Lokasi', 'GOR Bulungan, Jakarta')}
      ${lab('2. Tiket yang dijual')}
      ${ticketsHtml()}
      ${fld('Pemesanan PO ditutup', '28 Nov 2026, 20.00')}
      ${lab('3. Info hari acara')}
      <span class="cap muted">Tampil di halaman Detail Acara penggemar.</span>
      ${card(`${art('blue', 52, 52, 30, 'cream', 12)}<div class="col g0 grow"><span class="bs">Foto rundown</span><span class="cap muted">rundown_weekend_stage.jpg</span></div><span class="chip white s tap" data-toast="Ganti foto rundown">Ganti</span>`, { row: true, style: 'align-items:center;padding:12px' })}
      ${card(`<span class="dashed" style="width:52px;height:52px">${icon('plus', 20)}</span><div class="col g0 grow"><span class="bs">Foto denah booth</span><span class="cap muted">Unggah foto (JPG/PNG)</span></div><span class="chip white s tap" data-toast="Pilih foto denah booth">Unggah</span>`, { row: true, style: 'align-items:center;padding:12px' })}
      <div class="row g10"><div class="grow">${fld('Jam direct selling', '13.30–15.30')}</div><div class="grow">${fld('Check-in dibuka', '13.15')}</div></div>
      ${fld('Lokasi booth', '', { ph: 'Booth B3, sebelah kanan pintu masuk' })}
      ${note('“Member yang hadir” di halaman acara otomatis mengikuti member yang dicentang di tiket cheki.', 'blue', 'users')}
      ${lab('4. Pengaturan')}
      ${card(`<div class="row between g10"><div class="col g0 grow"><div class="bs">Durasi per cheki</div><div class="cap muted">Jadi timer di antrean penggemar &amp; stopwatch staf</div></div><span class="stepper" data-dur><button class="minus">${icon('minus', 14)}</button><span class="val" style="min-width:48px">60 dtk</span><button class="plus">${icon('plus', 14)}</button></span></div>
        ${toggleRow('Nomor antrean otomatis', 'Dibagikan saat penggemar check-in di booth', true)}${toggleRow('Tampilkan sisa kuota', 'Penggemar melihat “Sisa 18 slot”', true)}`, { style: 'gap:16px' })}`;

  const formDef = (id, title, preset) => ({
    title, group: 'mgr',
    body: () => { if (preset && !F.state._m5preset) { F.state.m5tickets = preset.slice(); F.state._m5preset = id; } return formBody('Tambah event'); },
    bottom: () => bottom(bbRow(btn('Simpan draf', { type: 'secondary', go: 'm4', toast: 'Draf event disimpan' }) + btn('Terbitkan', { grow: true, attrs: 'data-publish' }))),
    sheets: { ttype: typeSheet },
    sheetMount: {
      ttype: (ov) => ov.querySelectorAll('[data-addt]').forEach((c) => c.addEventListener('click', () => {
        const k = c.dataset.addt; if (!T().includes(k)) T().push(k);
        F.closeSheet(); rerender(); F.toast(k === 'entry' ? 'Tiket masuk ditambahkan' : 'Tiket cheki ditambahkan');
      })),
    },
    onSelect: (g, t) => { if (g === 'mem') t.textContent = (t.classList.contains('ink') ? '✓ ' : '') + t.dataset.name; },
    onChange: (root) => { const c = root.querySelector('[data-ticket="cheki"] .toggle'); const r = root.querySelector('[data-grouprow]'); if (c && r) r.classList.toggle('hidden', !c.classList.contains('on')); },
    mount: (root) => {
      const d = root.querySelector('[data-dur]'); let v = 60;
      d.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; v = Math.max(30, Math.min(180, v + (b.classList.contains('plus') ? 15 : -15))); d.querySelector('.val').textContent = v + ' dtk'; });
      root.querySelectorAll('[data-rm]').forEach((x) => x.addEventListener('click', () => { F.state.m5tickets = T().filter((k) => k !== x.dataset.rm); rerender(); F.toast('Jenis tiket dihapus'); }));
      const av = root.querySelector('[data-addvar]');
      if (av) av.addEventListener('click', () => { const vv = root.querySelector('[data-vars]'); vv.insertAdjacentHTML('beforeend', varRow('Variasi baru', 'Rp0', '0')); root.querySelector('[data-varcount]').textContent = vv.children.length + ' variasi · dipindai di pintu masuk'; });
      root.querySelector('[data-publish]').addEventListener('click', () => {
        if (!T().length) { F.toast('Tambahkan minimal 1 jenis tiket dulu'); root.querySelector('[data-tickets]').scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
        F.state._m5preset = null; F._navCount++; F.go('m5b');
      });
    },
  });
  /* render ulang tanpa menambah riwayat, posisi gulir dipertahankan */
  const rerender = () => {
    const sc = document.querySelector('#app .content'); const y = sc ? sc.scrollTop : 0;
    const id = location.hash.replace('#/', '');
    F.go(id, true);
    const sc2 = document.querySelector('#app .content'); if (sc2) sc2.scrollTop = y;
  };

  F.screen('m5', formDef('m5', 'M5 Tambah Event (tiket kosong)'));
  F.screen('m5f', formDef('m5f', 'M5f Tambah Event · Tiket Masuk + Cheki', ['entry', 'cheki']));
  /* M4 → m5 selalu mulai dari tiket kosong */
  const b4 = F.screens.m4;
  F.screen('m4', Object.assign({}, b4, { mount: (root) => { const c = b4.mount && b4.mount(root); root.querySelectorAll('[data-go="m5"]').forEach((e) => e.addEventListener('click', () => { F.state.m5tickets = []; F.state._m5preset = null; }, true)); return c; } }));

  /* M5e: layar pilih jenis tiket (versi layar penuh, untuk prototipe) */
  F.screen('m5e', {
    title: 'M5e Pilih Jenis Tiket', group: 'mgr',
    body: () => `
      ${top('Tambah jenis tiket')}
      <div class="body muted">Satu event bisa menjual tiket masuk dan tiket cheki sekaligus. Semua tiket punya QR dan dipindai dengan cara yang sama.</div>
      ${card(`${cic('ticket', 'blue', 44, 20)}<div class="col g2 grow"><span class="bs">Tiket masuk</span><span class="cap muted">Untuk masuk venue. Tambah variasi: Presale, Reguler, VIP…</span></div>${icon('chevron-right', 18)}`, { row: true, attrs: 'data-pick="entry"', style: 'align-items:center;padding:16px;gap:14px', cls: 'tap' })}
      ${card(`${cic('camera', 'pink', 44, 20)}<div class="col g2 grow"><span class="bs">Tiket cheki</span><span class="cap muted">Per member dengan harga PO/OTS, bisa ditambah cheki grup</span></div>${icon('chevron-right', 18)}`, { row: true, attrs: 'data-pick="cheki"', style: 'align-items:center;padding:16px;gap:14px', cls: 'tap' })}`,
    mount: (root) => root.querySelectorAll('[data-pick]').forEach((c) => c.addEventListener('click', () => { if (!T().includes(c.dataset.pick)) T().push(c.dataset.pick); F.toast('Jenis tiket ditambahkan'); F._navCount++; F.go('m5'); })),
  });

  /* ---------- Bagikan: Status → m5c, Story → m5s, Channel → m5ch ---------- */
  ['m5b', 'm11b'].forEach((id) => {
    const b = F.screens[id];
    F.screen(id, Object.assign({}, b, {
      mount: (root) => {
        const c = b.mount && b.mount(root);
        root.querySelectorAll('[data-go="m5c"]').forEach((el) => { const t = el.textContent.trim(); if (t === 'Story') el.dataset.go = 'm5s'; if (t === 'Channel') el.dataset.go = 'm5ch'; });
        return c;
      },
    }));
  });
  const sh = () => F.state.share || { back: 'm4', kind: 'event', name: 'Weekend Stage · 29 Nov', color: 'blue', cap: 'Form cheki Weekend Stage sudah dibuka! 💛' };

  F.screen('m5s', {
    title: 'M5s Bagikan ke Story', group: 'mgr', after: 'm5c',
    raw: () => {
      const s = sh();
      return `<div style="position:absolute;inset:0;background:var(--ink);display:flex;flex-direction:column">
        ${F.statusbar(true)}
        <div class="row between" style="padding:4px 16px">${F.ib('x', { back: true })}<div class="row g8">${F.ib('edit', { toast: 'Tambah teks' })}${F.ib('image', { toast: 'Ganti latar' })}${F.ib('link', { toast: 'Tambah tautan' })}</div></div>
        <div style="flex:1;margin:10px 16px;border-radius:24px;background:var(--${s.color === 'yellow' ? 'pink' : s.color});position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px">
          <div data-sttext contenteditable="true" class="h1 center" style="outline:none;color:var(--ink);max-width:280px">${s.kind === 'produk' ? 'PO dibuka! 💛' : 'Sabtu ini! 💛'}</div>
          <div class="card" style="width:260px;gap:10px;box-shadow:0 10px 30px rgba(0,0,0,.18);transform:rotate(-2deg)">
            ${art(s.color, '100%', 120, 70, 'cream', 14)}
            <div class="col g0"><span class="lab muted">${s.kind === 'produk' ? 'Produk' : 'Event'} · Amai Monogatari</span><span class="h3">${s.name}</span></div>
            <span class="chip ink m" style="align-self:flex-start">${s.kind === 'produk' ? 'Beli sekarang' : 'Pesan cheki'}</span>
          </div>
          <span class="cap" style="color:var(--ink);font-weight:600">Stiker ini bisa diketuk penggemar untuk membuka ${s.kind === 'produk' ? 'produk' : 'event'}</span>
        </div>
        <div class="row g10" style="padding:12px 16px 28px">
          <div class="row g8 grow"><span class="avatar" style="width:36px;height:36px;background:var(--pink)">${mascot('cream', 28)}</span><div class="col g0"><span class="bs tw">Story grup</span><span class="cap" style="color:#bbb;font-weight:400">Tampil 24 jam</span></div></div>
          ${btn('Bagikan', { type: 'yellow', attrs: 'data-stshare' })}
        </div>
      </div>`;
    },
    mount: (root) => root.querySelector('[data-stshare]').addEventListener('click', () => { F.toast('Dibagikan ke story'); setTimeout(() => { F._navCount++; F.go(sh().back || 'm4'); }, 500); }),
  });

  F.screen('m5ch', {
    title: 'M5ch Bagikan ke Channel', group: 'mgr', after: 'm5s',
    body: () => {
      const s = sh();
      return `
      <div class="row g10">${F.ib('arrow-left', { back: true })}${avatar('pink', 40)}<div class="col g0 grow"><span class="bs">Channel Amai Monogatari</span><span class="cap muted">3,4 rb anggota</span></div></div>
      <div class="lab muted center">Pratinjau pesan</div>
      <div class="col g8" style="align-self:flex-end;max-width:300px;background:var(--ink);color:#fff;border-radius:20px 20px 6px 20px;padding:12px 14px">
        <textarea data-chcap class="body" style="border:0;outline:none;resize:none;background:none;color:#fff;min-height:64px;font-size:15px">${s.cap}</textarea>
        <div class="row g10" style="background:rgba(255,255,255,.12);border-radius:14px;padding:8px">${art(s.color, 44, 44, 30, 'cream', 10)}<div class="col g0"><span class="bs">${s.name}</span><span class="cap" style="color:var(--yellow);font-weight:400">Ketuk untuk ${s.kind === 'produk' ? 'membeli' : 'pesan cheki'}</span></div></div>
      </div>
      <div class="row g8 wrap">${chip(icon('image', 14) + ' Foto', 'white', 'm', 'data-toast="Pilih foto" style="cursor:pointer"')}${chip(icon('chart', 14) + ' Polling', 'white', 'm', 'data-toast="Tambah polling" style="cursor:pointer"')}</div>
      ${card(`${toggleRow('Kirim notifikasi ke anggota', 'Anggota channel mendapat pemberitahuan', true)}${toggleRow('Sematkan di channel', 'Tampil paling atas sampai event selesai', false)}`, { style: 'gap:14px' })}
      ${hint('Pesan channel satu arah: anggota hanya bisa memberi reaksi atau memilih polling.')}`;
    },
    bottom: () => bottom(btn('Kirim ke channel', { full: true, icon: 'send', attrs: 'data-chsend' })),
    mount: (root) => root.querySelector('[data-chsend]').addEventListener('click', () => { F.toast('Terkirim ke 3,4 rb anggota channel'); setTimeout(() => { F._navCount++; F.go(sh().back || 'm4'); }, 500); }),
  });
})();
