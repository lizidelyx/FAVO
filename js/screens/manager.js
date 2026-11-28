/* =========================================================
   PENGELOLA (Mode pengelola)
   Registrasi · 5 Beranda grup · 6 Event · 7 Shop · 8 Dasbor
   ========================================================= */
(function () {
  const F = window.FAVO, D = F.data;
  const { icon, mascot, avatar, art, chip, btn, ib, cic, top, sh, card, listItem, input, mini, toggle, stepper, radio, cbox, toggleRow, dl, note, hint, progress, bottom, bbRow, story } = F;

  /* ---------- helper lokal ---------- */
  const modeChip = () => `<span class="chip ink s" style="align-self:flex-start">Mode pengelola</span>`;
  const head = (title, sub) => `<div class="col g6">${modeChip()}<div class="h1">${title}</div>${sub ? `<div class="body muted">${sub}</div>` : ''}</div>`;
  const lab = (t, extra = '') => `<div class="lab" ${extra}>${t}</div>`;
  const okc = (on = true) => on ? `<span class="cic" style="width:24px;height:24px;background:var(--mint)">${icon('check', 14)}</span>` : '';
  const fld = (label, value, o = {}) => input(label, value, o);
  const step = (icn, bg, title, sub, muted) => `<div class="row g12">${cic(icn, bg, 36, 18)}<div class="col g0 grow"><div class="bs ${muted ? 'muted' : ''}">${title}</div><div class="cap muted">${sub}</div></div></div>`;
  const tbl = (cols, rows, o = {}) => `<div class="table" ${o.attrs || ''}><div class="tr th" style="grid-template-columns:${cols}">${o.head.map((h) => `<span class="cap muted">${h}</span>`).join('')}</div>${rows.map((r) => `<div class="tr" ${r.attrs || `style="grid-template-columns:${cols}"`}>${r.cells.map((c) => `<span>${c}</span>`).join('')}</div>`).join('')}</div>`;
  const upload = (label, h = 120, ic = 'image') => `<div class="dashed tap" data-toast="Pilih gambar dari galeri" style="height:${h}px;flex-direction:column;gap:4px">${icon(ic, 24)}<span class="cap">${label}</span></div>`;
  const pad = (n) => String(n).padStart(2, '0');

  /* =========================================================
     REGISTRASI PENGELOLA
     ========================================================= */
  F.screen('r1', {
    title: 'R1 Daftar Pengelola Grup', group: 'mgr',
    body: () => `
      ${`<div class="row g12" style="min-height:52px">${ib('arrow-left', { back: true })}<div class="h3">Daftar sebagai pengelola</div></div>`}
      <div class="body muted">Akun pengelola hanya untuk grup yang sudah aktif berkarya. Pendaftaran ditinjau admin FAVO agar tidak ada akun palsu yang berjualan atas nama grup.</div>
      ${lab('Data grup')}
      ${fld('Nama grup', 'Amai Monogatari')}
      ${fld('Kota asal', 'Jakarta')}
      ${fld('Instagram resmi', '@amaimonogatari.official')}
      ${lab('Bukti karya')}
      ${card(`
        <div class="row g12">${icon('youtube', 20)}<div class="col g0 grow"><div class="bs">YouTube / Spotify</div><div class="cap muted">youtube.com/@amaimonogatari</div></div>${okc()}</div>
        <div class="row g12">${icon('link', 20)}<div class="col g0 grow"><div class="bs">Lagu orisinal / rilisan</div><div class="cap muted">"Hanabira" (2025)</div></div>${okc()}</div>
        <div class="row g12">${icon('calendar', 20)}<div class="col g0 grow"><div class="bs">Riwayat tampil</div><div class="cap muted">3 event terakhir</div></div><span class="chip white s tap" data-toast="Pilih file bukti tampil">Unggah</span></div>`)}
      ${lab('Penanggung jawab')}
      ${fld('Nama pengelola', 'Rina Wulandari')}
      ${fld('Peran di grup', 'Manajer')}
      <div class="row top g10">${cbox(true)}<span class="cap">Saya menyatakan berwenang mewakili grup ini dan menyetujui ketentuan pengelola FAVO.</span></div>`,
    bottom: () => bottom(btn('Kirim untuk ditinjau', { go: 'r2', full: true })),
  });

  F.screen('r2', {
    title: 'R2 Menunggu Persetujuan Admin', group: 'mgr',
    body: () => `
      ${top('Status pendaftaran')}
      <div class="col" style="align-items:center;margin-top:16px">${mascot('yellow', 84)}</div>
      <div class="col g6 center"><div class="h2">Sedang ditinjau</div><div class="body muted">Admin FAVO memeriksa bukti karya Amai Monogatari. Biasanya 1–3 hari kerja.</div></div>
      ${card(`${step('check', 'mint', 'Pendaftaran dikirim', 'Sen, 24 Nov · 10.12')}${step('clock', 'yellow', 'Ditinjau admin FAVO', 'Cek akun resmi & karya')}${step('lock', 'cream', 'Disetujui', 'Profil grup & shop bisa dibuka', true)}`, { style: 'gap:16px' })}
      ${note('Jika ditolak, alasan dikirim lewat email dan kamu bisa mengajukan ulang dengan bukti tambahan.', 'blue', 'help')}`,
    bottom: () => bottom(btn('Lihat hasil (contoh: disetujui)', { type: 'secondary', go: 'r3', full: true })),
  });

  F.screen('r3', {
    title: 'R3 Pendaftaran Disetujui', group: 'mgr',
    body: () => `
      <div class="col" style="align-items:center;margin-top:60px">${mascot('mint', 110)}</div>
      <div class="col g10" style="align-items:center;text-align:center"><div class="row g6"><span class="h1">Amai Monogatari</span>${icon('verified', 22)}</div>${chip('Pengelola terverifikasi', 'mint', 's')}<div class="body muted">Akunmu disetujui admin FAVO. Lengkapi profil grup, lalu buat event atau produk pertamamu.</div></div>
      ${card(`
        <div class="row g12 tap" data-go="m3">${cic('edit', 'yellow', 32, 16)}<span class="bs grow">Lengkapi profil & member</span>${icon('chevron-right', 18)}</div>
        <div class="row g12 tap" data-go="m5">${cic('calendar', 'yellow', 32, 16)}<span class="bs grow">Buat event & form cheki</span>${icon('chevron-right', 18)}</div>
        <div class="row g12 tap" data-go="m11">${cic('bag', 'yellow', 32, 16)}<span class="bs grow">Tambah produk ke Shop</span>${icon('chevron-right', 18)}</div>`, { style: 'gap:14px' })}`,
    bottom: () => bottom(btn('Atur profil grup', { go: 'm3', full: true })),
  });

  /* =========================================================
     5 · BERANDA GRUP, STATUS, STORY & CHANNEL
     ========================================================= */
  const sheetRow = (icn, title, sub, o = {}) => `<div class="row g12 tap" data-close data-toast="${o.toast || title}" style="padding:6px 0">${cic(icn, o.danger ? 'pink' : 'cream', 40, 18, o.danger ? 'var(--danger)' : 'currentColor')}<div class="col g0 grow"><div class="bs ${o.danger ? 'danger' : ''}">${title}</div>${sub ? `<div class="cap muted">${sub}</div>` : ''}</div></div>`;
  const m1Sheets = {
    pinned: () => F.sheet(`
      ${sheetRow('pinned', 'Lepas sematan', 'Status kembali tampil sesuai urutan waktu', { toast: 'Sematan dilepas' })}
      ${sheetRow('edit', 'Edit status', '', { toast: 'Mode edit status' })}
      ${sheetRow('message', 'Matikan komentar', '', { toast: 'Komentar dimatikan' })}
      ${sheetRow('x', 'Hapus status', '', { danger: true, toast: 'Status dihapus' })}`),
    status: () => F.sheet(`
      ${sheetRow('pinned', 'Sematkan di profil', 'Menggantikan status yang disematkan sekarang', { toast: 'Status disematkan di profil' })}
      ${sheetRow('edit', 'Edit status', '', { toast: 'Mode edit status' })}
      ${sheetRow('message', 'Matikan komentar', '', { toast: 'Komentar dimatikan' })}
      ${sheetRow('x', 'Hapus status', '', { danger: true, toast: 'Status dihapus' })}`),
  };

  F.screen('m1', {
    title: 'M1 Beranda Grup', group: 'mgr', nav: 'mgr', active: 'Beranda',
    body: () => `
      <div class="row between"><div class="col g6">${modeChip()}<div class="h1">${D.group.name}</div></div><div class="row g8">${ib('bell', { go: 'm16' })}${ib('users', { go: 'm17' })}${ib('switch', { go: 'f04' })}</div></div>
      <div class="hscroll">
        <div class="story" data-go="m2"><span class="ring" style="background:none;position:relative">${avatar('pink', 62)}<span class="cic" style="position:absolute;right:0;bottom:0;width:24px;height:24px;background:var(--ink);border:2px solid var(--cream)">${icon('plus', 14, '#fff', 3)}</span></span><span class="cap">Buat</span></div>
        ${story('Story grup', 'pink', { go: 'm2' })}${story('Lissa', 'pink', { go: 'm2' })}${story('Velyne', 'mint', { seen: true, go: 'm2' })}${story('Prew', 'blue', { seen: true, go: 'm2' })}
      </div>
      <div class="card" style="padding:0;overflow:hidden;gap:0">
        <div style="height:96px;background:var(--pink);position:relative;overflow:hidden"><span style="position:absolute;left:36px;top:18px">${mascot('cream', 52)}</span><span style="position:absolute;left:170px;top:40px">${mascot('mint', 30)}</span><span style="position:absolute;right:48px;top:30px">${mascot('yellow', 38)}</span></div>
        <div class="col g12" style="padding:12px 16px 16px">
          <div class="row g12">${avatar('pink', 60)}<div class="col g0"><div class="row g6"><span class="h3">${D.group.name}</span>${icon('verified', 16)}</div><span class="cap muted">${D.group.followers} pengikut · ${D.group.posts} postingan</span></div></div>
          <div class="row g10">${btn('Edit profil', { type: 'secondary', go: 'm3', grow: true })}${ib('eye', { go: 'f09a', toast: 'Pratinjau sebagai penggemar' })}</div>
        </div>
      </div>
      ${card(`${cic('edit', 'yellow', 36, 18)}<span class="body muted grow">Tulis status untuk pengikut…</span>${icon('image', 22)}`, { row: true, toast: 'Tulis status baru', style: 'align-items:center;padding:10px 14px' })}
      ${listItem('megaphone', 'pink', 'Channel broadcast', 'Kirim pengumuman ke 3,4 rb anggota', { go: 'm2b' })}
      ${card(`<span class="row g6 cap muted" style="font-weight:700;margin-bottom:-4px">${icon('pinned', 14)}Disematkan</span><div class="row g10">${avatar('pink', 36)}<div class="col g0 grow"><span class="bs">Amai Monogatari</span><span class="cap muted">27 Nov, 10.00</span></div><span class="tap" data-sheet="pinned">${icon('more', 20)}</span></div>
        <div class="body" style="font-size:15px">Weekend Stage 29 Nov! Pemesanan tiket cheki sudah dibuka di Shop. Batas 5 tiket per orang ya~</div>
        <div class="row g16 cap muted"><span class="row g6">${icon('heart', 18)} 3,1 rb</span><span class="row g6 tap" data-go="m1b">${icon('message', 18)} 204</span><span class="row g6">${icon('eye', 18)} 12 rb dilihat</span></div>`)}
      ${card(`<div class="row g10">${avatar('pink', 36)}<div class="col g0 grow"><span class="bs">Lissa</span><span class="cap muted">23 Nov, 23.52</span></div><span class="tap" data-sheet="status">${icon('more', 20)}</span></div>
        <div class="body" style="font-size:15px">Pulang latihan, makan, tidur sebentar, terus bangun lagi. Sampai ketemu Sabtu ya!</div>
        <div class="row g16 cap muted"><span class="row g6">${icon('heart', 18)} 2,4 rb</span><span class="row g6 tap" data-go="m1b">${icon('message', 18)} 128</span><span class="row g6">${icon('eye', 18)} 8,9 rb dilihat</span></div>`)}`,
    sheets: m1Sheets,
  });
  F.screen('m1c', { ...F.screens.m1, title: 'M1c Opsi status', mount: () => { setTimeout(() => F.openSheet('status'), 50); } });
  F.screen('m1d', { ...F.screens.m1, title: 'M1d Opsi status disematkan', mount: () => { setTimeout(() => F.openSheet('pinned'), 50); } });

  /* ---------- M1b Moderasi Komentar ---------- */
  const actChip = (t, on, act) => `<span class="chip ${on ? 'ink' : 'white'} s tap" data-act="${act}">${t}</span>`;
  F.screen('m1b', {
    title: 'M1b Moderasi Komentar', group: 'mgr',
    body: () => `
      ${top('Komentar & komunitas', 'filter', { rightToast: 'Filter komentar' })}
      ${card(`${art('pink', 52, 52, 32)}<div class="col g0"><div class="bs" style="font-size:15px">Latihan untuk Weekend Stage!</div><div class="cap muted">48 komentar · 2 disembunyikan</div></div>`, { row: true, style: 'align-items:center;padding:12px' })}
      <div class="row g6">${chip('Semua', 'white', 's', 'data-group="cm"')}${chip('Perlu ditinjau (2)', 'ink', 's', 'data-group="cm"')}${chip('Komunitas', 'white', 's', 'data-group="cm"')}</div>
      <div class="card" data-cmt style="border:1.5px solid var(--danger)">
        <div class="row g10">${avatar('blue', 32)}<span class="bs">anon_9921</span></div>
        <div class="cap danger" data-state>Disembunyikan otomatis · menanyakan data pribadi</div>
        <div class="body muted">Lissa rumahnya di daerah mana? sekolah di mana?</div>
        <div class="row g6 wrap">${actChip('Hapus', true, 'del')}${actChip('Sembunyikan', false, 'hide')}${actChip('Laporkan', false, 'report')}${actChip('Blokir', false, 'block')}</div>
      </div>
      <div class="card" data-cmt>
        <div class="row g10">${avatar('mint', 32)}<span class="bs">fajar.r</span></div>
        <div class="cap danger hidden" data-state></div>
        <div class="body">Semangat latihannya! Ditunggu di GOR Bulungan 🙌</div>
        <div class="row g6 wrap">${actChip('Balas', false, 'reply')}${actChip('Sembunyikan', false, 'hide')}${actChip('Hapus', false, 'del')}</div>
      </div>
      ${lab('Perlindungan otomatis')}
      ${card(`${toggleRow('Sembunyikan pertanyaan data pribadi', 'Alamat, sekolah, nomor HP', true)}${toggleRow('Saring kata kasar & pelecehan', 'Ditahan untuk ditinjau dulu', true)}${toggleRow('Komentar hanya dari pengikut', 'Disarankan untuk member di bawah umur', false)}`)}
      <div class="cap muted">Pengelola & staf dengan akses "Profil, status & channel" bisa menghapus komentar. Penulis komentar mendapat pemberitahuan bahwa komentarnya dihapus karena melanggar aturan.</div>`,
    mount: (root) => {
      const h = (e) => {
        const c = e.target.closest('[data-act]'); if (!c) return;
        const card = c.closest('[data-cmt]'); const act = c.dataset.act;
        if (act === 'del') { F.toast('Komentar dihapus'); card.style.transition = 'opacity .25s'; card.style.opacity = '0'; setTimeout(() => card.remove(), 260); }
        else if (act === 'hide') { const hid = card.dataset.hidden; card.style.opacity = hid ? '1' : '.45'; c.textContent = hid ? 'Sembunyikan' : 'Tampilkan'; const s = card.querySelector('[data-state]'); s.textContent = 'Disembunyikan oleh pengelola'; s.classList.toggle('hidden', !!hid); if (hid) delete card.dataset.hidden; else card.dataset.hidden = '1'; F.toast(hid ? 'Komentar ditampilkan lagi' : 'Komentar disembunyikan'); }
        else if (act === 'report') F.toast('Komentar dilaporkan ke admin FAVO');
        else if (act === 'block') F.toast('anon_9921 diblokir dari grup');
        else F.toast('Balas komentar fajar.r');
      };
      root.addEventListener('click', h);
    },
  });

  /* ---------- M2 Buat Story / Live ---------- */
  F.screen('m2', {
    title: 'M2 Buat Story / Live', group: 'mgr', dark: true,
    raw: () => `
      ${F.statusbar(true)}
      <div class="row between" style="padding:6px 20px 10px"><span class="tap" data-back>${icon('x', 24, '#fff')}</span><span class="chip white s" style="color:var(--ink)">Posting sebagai Amai Monogatari</span><span class="tap" data-toast="Pengaturan story">${icon('filter', 24, '#fff')}</span></div>
      <div style="flex:1;margin:0 12px;border-radius:24px;background:var(--mint);position:relative;display:flex;align-items:center;justify-content:center">
        <div class="col g10" style="position:absolute;left:14px;top:16px;color:var(--ink)">
          <span class="chip white m tap" data-toast="Tambah teks">${icon('edit', 16)} Teks</span>
          <span class="chip white m tap" data-toast="Pilih produk dari Shop">${icon('bag', 16)} Tautkan produk</span>
          <span class="chip white m tap" data-toast="Tambah tautan">${icon('link', 16)} Tautan</span>
        </div>
        ${mascot('cream', 160)}
      </div>
      <div class="row between" style="padding:20px 26px 10px">${art('pink', 42, 42, 28, 'cream', 10)}<button class="tap" data-go="m1" data-toast="Story diposting" style="width:76px;height:76px;border-radius:50%;border:4px solid #fff;padding:4px"><span style="display:block;width:100%;height:100%;border-radius:50%;background:#fff"></span></button><span class="cic tap" data-toast="Kamera dibalik" style="width:44px;height:44px;background:#fff">${icon('switch', 20, '#111')}</span></div>
      <div class="row" style="justify-content:center;padding:6px 0 28px"><div class="row g6" style="border:1.5px solid #fff;border-radius:999px;padding:4px"><span class="chip yellow m" style="color:var(--ink);letter-spacing:1px;font-weight:800">STORY</span><span class="chip m tap" data-go="m2d" style="color:#fff;letter-spacing:1px;font-weight:800">${icon('live', 16, '#fff')} LIVE</span></div></div>`,
  });

  /* ---------- M2b Kirim Broadcast Channel ---------- */
  const bubble = (txt, meta) => `<div style="align-self:flex-start;max-width:78%;background:var(--ink);color:#fff;border-radius:18px;padding:12px 14px" class="col g6"><span class="body" style="font-size:15px">${txt}</span><span class="cap" style="color:var(--yellow)">${meta}</span></div>`;
  F.screen('m2b', {
    title: 'M2b Kirim Broadcast Channel', group: 'mgr',
    body: () => `
      <div class="row g10" style="min-height:52px">${ib('arrow-left', { back: true })}${avatar('pink', 40)}<div class="col g0 grow"><span class="bs">Channel Amai Monogatari</span><span class="cap muted ellipsis">3,4 rb anggota · 68% membuka pesan terakhir</span></div></div>
      <div class="row g10">${card(`<div class="h3">3.412</div><div class="cap">Anggota</div>`, { bg: 'mint', style: 'flex:1;border:0;gap:0' })}${card(`<div class="h3">1.204</div><div class="cap">Suara polling</div>`, { bg: 'yellow', style: 'flex:1;border:0;gap:0' })}</div>
      <div class="col g10" data-msgs>${bubble('Halo semua! Form cheki Weekend Stage sudah dibuka ya, kuota tinggal 24 💛', 'Terkirim 10.02 · dilihat 2.310')}</div>
      ${note('Pesan channel dikirim satu arah ke semua anggota sebagai notifikasi. Anggota hanya bisa memberi reaksi atau memilih polling.', 'blue', 'megaphone')}`,
    bottom: () => bottom(`<div class="row g6">${['image|Foto', 'chart|Polling', 'ticket|Event', 'bag|Produk'].map((x) => { const [i, l] = x.split('|'); return `<span class="chip white m tap" data-toast="Lampirkan ${l.toLowerCase()}">${icon(i, 16)} ${l}</span>`; }).join('')}</div>
      <div class="row g8"><input class="minifield" data-msg style="flex:1;padding:14px 16px;border-radius:999px;background:var(--white)" placeholder="Tulis pesan untuk anggota…"/><button data-send>${cic('send', 'ink', 48, 20, '#fff')}</button></div>`),
    mount: (root) => {
      root.querySelector('[data-send]').addEventListener('click', () => {
        const inp = root.querySelector('[data-msg]'); const v = inp.value.trim() || 'Sampai ketemu di Weekend Stage Sabtu ini! 🎤';
        root.querySelector('[data-msgs]').insertAdjacentHTML('beforeend', bubble(v, 'Terkirim baru saja · 3.412 anggota'));
        inp.value = ''; F.toast('Broadcast terkirim ke 3.412 anggota');
      });
    },
  });

  /* ---------- M2d Sedang Live ---------- */
  F.screen('m2d', {
    title: 'M2d Sedang Live', group: 'mgr',
    body: () => `
      <div class="row g10" style="min-height:44px"><span class="live-badge" data-timer>LIVE 24:10</span><span class="bs" style="font-size:15px">Latihan terakhir sebelum Sabtu!</span></div>
      ${art('pink', '100%', 236, 80, 'cream', 22)}
      <div class="row g10">${card(`<div class="h3">1,2 rb</div><div class="cap">Penonton</div>`, { style: 'flex:1;gap:0;padding:12px' })}${card(`<div class="h3">86</div><div class="cap">Gift</div>`, { bg: 'yellow', style: 'flex:1;gap:0;padding:12px;border:0' })}${card(`<div class="h3">Rp1,4 jt</div><div class="cap">Nilai gift</div>`, { bg: 'mint', style: 'flex:1;gap:0;padding:12px;border:0' })}</div>
      ${card(`${toggleRow('Terima gift', 'Penonton bisa mengirim gift berbayar', true)}${toggleRow('Komentar hanya dari pengikut', 'Disarankan untuk member di bawah umur', true)}`)}
      <div class="cap muted">Pendapatan gift masuk ke saldo pencairan grup setelah potongan platform, dan tercatat di Dasbor.</div>`,
    bottom: () => bottom(btn('Akhiri live', { go: 'm1', full: true, toast: 'Live diakhiri · tersimpan di Dasbor' })),
    mount: (root) => {
      let s = 24 * 60 + 10; const el = root.querySelector('[data-timer]');
      const t = setInterval(() => { s++; el.textContent = `LIVE ${pad(Math.floor(s / 60))}:${pad(s % 60)}`; }, 1000);
      return () => clearInterval(t);
    },
  });

  /* ---------- M3 Edit Profil Grup ---------- */
  const karya = (t, u, c) => `<div class="row g10" data-karya>${icon('menu', 18)}${art(c, 40, 40, 26, 'cream', 10)}<div class="col g0 grow"><span class="bs">${t}</span><span class="cap muted ellipsis">${u}</span></div><span class="tap" data-rm>${icon('x', 18)}</span></div>`;
  const socRow = (i, t) => `<div class="row g12" style="padding:10px 0;border-bottom:1px solid var(--line)">${cic(i, 'cream', 36, 18)}<span class="body grow">${t}</span><span class="tap" data-toast="Edit tautan">${icon('edit', 18, 'var(--muted)')}</span></div>`;
  const memRow = (m, last) => `<div class="row g12" style="padding:8px 0;${last ? '' : 'border-bottom:1px solid var(--line)'}">${avatar(m.color, 36)}<div class="col g0 grow"><span class="bs">${m.name}</span><span class="cap muted">${m.role}</span></div><span class="tap" data-toast="Edit member ${m.name}">${icon('edit', 18, 'var(--muted)')}</span></div>`;
  F.screen('m3', {
    title: 'M3 Edit Profil Grup', group: 'mgr',
    body: () => `
      ${top('Edit profil grup')}
      <div style="position:relative;height:150px">
        <div style="height:118px;border-radius:20px;background:var(--pink);display:flex;align-items:center;justify-content:center">${mascot('cream', 56)}</div>
        <span class="tap" data-toast="Ganti sampul" style="position:absolute;right:12px;top:72px">${cic('camera', 'white', 36, 18)}</span>
        <span style="position:absolute;left:18px;top:84px;border:4px solid var(--cream);border-radius:50%">${avatar('pink', 70)}</span>
        <span class="tap" data-toast="Ganti foto profil" style="position:absolute;left:72px;top:130px">${cic('camera', 'yellow', 28, 14)}</span>
      </div>
      ${fld('Nama grup', 'Amai Monogatari')}
      <div class="col g6">${fld('Bio', 'Idol group asal Jakarta yang lahir dari panggung kecil di akhir pekan. Kami tampil setiap Sabtu dan Minggu, dan selalu menunggu kalian di sesi cheki!', { area: true })}<span class="cap muted">142/300 karakter</span></div>
      ${lab('Tautan media sosial')}
      ${card(`${socRow('instagram', '@amaimonogatari.official')}${socRow('xlogo', '@amaimonogatari')}${socRow('facebook', 'Amai Monogatari Official')}${socRow('youtube', 'Amai Monogatari Channel')}${socRow('tiktok', '@amaimonogatari')}<div class="row g10 bs tap" data-toast="Tambah tautan baru" style="padding-top:10px">${icon('plus', 18)} Tambah tautan</div>`, { style: 'gap:0;padding:6px 16px 14px' })}
      ${lab('Karya (tampil di profil)')}
      ${card(`<div class="col g12" data-karyalist>${karya('Hanabira', 'open.spotify.com/track/3xK…', 'pink')}${karya('Kirameki Days', 'open.spotify.com/track/9Qa…', 'mint')}${karya('Weekend Stage (Live)', 'youtube.com/watch?v=…', 'blue')}</div>
        <div class="row g8" style="border:1.5px dashed var(--line);background:var(--cream);border-radius:14px;padding:6px 6px 6px 12px">${icon('link', 18, 'var(--muted)')}<input data-karyain style="flex:1;border:0;background:none;outline:none;font-size:14px;min-width:0" placeholder="Tempel link Spotify / YouTube…"/><span class="chip ink s tap" data-addkarya>Tambah</span></div>
        <div class="cap muted">Judul dan sampul diambil otomatis dari link. Seret untuk mengatur urutan; lagu teratas diputar di profil.</div>`)}
      ${lab('Member')}
      ${card(`${D.members.map((m, i) => memRow(m, i === D.members.length - 1)).join('')}<div class="row g10 bs tap" data-toast="Tambah member baru" style="padding-top:6px">${icon('plus', 18)} Tambah member</div>`, { style: 'gap:0;padding:8px 16px 14px' })}`,
    bottom: () => bottom(btn('Simpan perubahan', { go: 'm1', full: true, toast: 'Profil grup disimpan' })),
    mount: (root) => {
      const list = root.querySelector('[data-karyalist]');
      list.addEventListener('click', (e) => { const r = e.target.closest('[data-rm]'); if (r) { r.closest('[data-karya]').remove(); F.toast('Karya dihapus dari profil'); } });
      root.querySelector('[data-addkarya]').addEventListener('click', () => {
        const inp = root.querySelector('[data-karyain]'); const v = inp.value.trim();
        if (!v) { F.toast('Tempel link Spotify / YouTube dulu'); return; }
        const yt = /youtu/.test(v);
        list.insertAdjacentHTML('beforeend', karya(yt ? 'Video baru' : 'Lagu baru', v.replace(/^https?:\/\//, ''), yt ? 'blue' : 'yellow'));
        inp.value = ''; F.toast('Karya ditambahkan');
      });
    },
  });

  /* =========================================================
     6 · EVENT
     ========================================================= */
  const dateBox = (d, m, size = 52) => `<span class="col g0" style="width:${size}px;height:${size + 4}px;border-radius:12px;background:var(--yellow);align-items:center;justify-content:center;flex:none"><span class="h2" style="line-height:24px">${d}</span><span class="lab">${m}</span></span>`;
  const evCard = (d, m, name, venue, st, stc, sold, total, rev, go) => card(`
    <div class="row g12">${dateBox(d, m, 52)}<div class="col g2 grow"><span class="h3">${name}</span><span class="cap muted">${venue}</span>${chip(st, stc, 's', 'style="align-self:flex-start"')}</div>${icon('chevron-right', 20)}</div>
    <div class="row between"><span class="cap">${sold}/${total} tiket cheki</span><span class="cap muted">${rev}</span></div>${progress(Math.max(sold / total, 0.01))}`, { go });

  F.screen('m4', {
    title: 'M4 Event', group: 'mgr', nav: 'mgr', active: 'Event',
    body: () => `
      <div class="row between">${head('Event')}${btn('Tambah event', { type: 'yellow', icon: 'plus', go: 'm5' })}</div>
      <div class="row g6">${chip('Mendatang (3)', 'ink', 'm', 'data-group="evf"')}${chip('Selesai', 'white', 'm', 'data-group="evf"')}${chip('Draf', 'white', 'm', 'data-group="evf"')}</div>
      ${note('Setiap event punya halaman sendiri: daftar pemesan per member, antrean, dan pindai tiket.', 'blue', 'table')}
      <div class="col g16" data-evlist>
        <div data-f="Mendatang (3)">${evCard('29', 'NOV', 'Weekend Stage', 'GOR Bulungan, Jakarta', 'Form dibuka', 'mint', 176, 200, 'Rp6,5 jt', 'm6')}</div>
        <div data-f="Mendatang (3)">${evCard('30', 'NOV', 'Weekend Stage Day 2', 'GOR Bulungan, Jakarta', 'Form dibuka', 'mint', 92, 200, 'Rp3,5 jt', 'm6')}</div>
        <div data-f="Mendatang (3) Draf">${evCard('07', 'DES', 'Amai Monogatari × Yume Palette Fest', 'Sabuga, Bandung', 'Draf', 'white', 0, 150, '—', 'm5')}</div>
        <div data-f="Selesai" class="hidden">${evCard('16', 'NOV', 'Autumn Idol Fest', 'Mall Kelapa Gading, Jakarta', 'Selesai', 'cream', 148, 150, 'Rp5,6 jt', 'm9')}</div>
      </div>`,
    onSelect: (g, t, root) => { if (g !== 'evf') return; const f = t.textContent; root.querySelectorAll('[data-evlist]>[data-f]').forEach((e) => e.classList.toggle('hidden', !e.dataset.f.includes(f))); },
  });

  /* ---------- M4b Batalkan / Tunda Event ---------- */
  F.screen('m4b', {
    title: 'M4b Batalkan / Tunda Event', group: 'mgr',
    body: () => `
      ${top('Ubah status event')}
      ${card(`${dateBox('29', 'NOV', 46)}<div class="col g0"><span class="h3">Weekend Stage</span><span class="cap muted">176 tiket terjual · 0 sudah dipakai</span></div>`, { row: true, style: 'align-items:center;padding:12px 16px' })}
      ${lab('Pilih tindakan')}
      ${card(`<div class="row top g12">${radio(false, 'act')}<div class="col g2"><span class="h3">Tunda event</span><span class="cap muted">Tiket tetap berlaku di tanggal baru. Penggemar yang tidak bisa hadir boleh minta refund ke Saldo FAVO.</span></div></div>`, { cls: 'tap', attrs: 'data-radio-card data-act="tunda"' })}
      ${card(`<div class="row top g12">${radio(true, 'act')}<div class="col g2"><span class="h3">Batalkan event</span><span class="cap muted">Semua tiket dinonaktifkan dan dana otomatis dikembalikan ke Saldo FAVO penggemar.</span></div></div>`, { sel: true, cls: 'tap', attrs: 'data-radio-card data-act="batal"' })}
      <div data-tunda class="hidden">${fld('Tanggal baru', 'Sab, 6 Des 2026')}</div>
      ${fld('Alasan (dikirim ke penggemar)', '', { ph: 'Venue ditutup karena cuaca buruk' })}
      <div class="card bg-pink" data-batal style="border:0;gap:6px">${dl('Tiket dikembalikan', '176 tiket')}${dl('Total ke Saldo FAVO', 'Rp6.510.000')}<div class="cap" style="margin-top:4px">Dana penjualan event ini ditarik dari saldo pencairan grup. Tindakan tidak bisa dibatalkan.</div></div>`,
    bottom: () => bottom(btn('Batalkan event', { go: 'm4', full: true, toast: 'Event dibatalkan · 176 penggemar dikembalikan dananya', attrs: 'data-cta' })),
    mount: (root) => {
      root.addEventListener('click', (e) => {
        const c = e.target.closest('[data-act]'); if (!c) return;
        const tunda = c.dataset.act === 'tunda';
        root.querySelector('[data-tunda]').classList.toggle('hidden', !tunda);
        root.querySelector('[data-batal]').classList.toggle('hidden', tunda);
        const b = root.querySelector('[data-cta]'); b.textContent = tunda ? 'Tunda event' : 'Batalkan event';
        b.dataset.toast = tunda ? 'Event ditunda · penggemar diberi tahu' : 'Event dibatalkan · 176 penggemar dikembalikan dananya';
      });
    },
  });

  /* ---------- M5 Tambah Event & Form Cheki ---------- */
  const typeCards = (sel) => `<div class="row g10" style="align-items:stretch">
      <div class="card tap ${sel === 0 ? 'sel' : ''}" data-group="etype" data-type="eo" style="flex:1;padding:12px;gap:2px"><span class="bs">Tampil di event EO</span><span class="cap muted">Banyak grup, tiket masuk dari EO</span></div>
      <div class="card tap ${sel === 1 ? 'sel' : ''}" data-group="etype" data-type="own" style="flex:1;padding:12px;gap:2px"><span class="bs">Event sendiri</span><span class="cap muted">One-man show, jual tiket masuk</span></div></div>`;
  const memChip = (n) => `<span class="chip ink m tap" data-group="mem" data-multi data-name="${n}">✓ ${n}</span>`;
  const priceRow = (m) => `<div class="row g8" style="padding:6px 0">${avatar(m.color, 28)}<span class="bs grow">${m.name}</span>${mini(F.rp(m.po), 84)}${mini(F.rp(m.ots), 84)}</div>`;
  const onTypeSelect = (to) => (g, t) => { if (g === 'etype' && t.dataset.type === to.type) setTimeout(() => { F._navCount++; F.go(to.go); }, 250); else if (g === 'mem') t.textContent = (t.classList.contains('ink') ? '✓ ' : '') + t.dataset.name; };
  F.screen('m5', {
    title: 'M5 Tambah Event & Form Cheki', group: 'mgr',
    body: () => `
      ${top('Tambah event', 'help', { rightToast: 'Panduan membuat event' })}
      ${lab('1. Info event')}
      <div class="tap col g6" data-toast="Pilih foto header dari galeri" style="background:var(--blue);border-radius:20px;padding:22px 16px;align-items:center;text-align:center">${cic('image', 'white', 44, 22)}<span class="bs">Foto header acara</span><span class="cap">Tampil di Shop · Cheki & Acara dan Detail Acara</span></div>
      <div class="col g6"><span class="cap">Jenis event</span>${typeCards(0)}</div>
      ${fld('Nama event', '', { ph: 'Weekend Stage' })}
      <div class="row g10"><div class="grow">${fld('Tanggal', 'Sab, 29 Nov 2026')}</div><div class="grow">${fld('Jam', '13.00–17.00')}</div></div>
      ${fld('Lokasi', 'GOR Bulungan, Jakarta')}
      ${lab('2. Tiket yang dijual')}
      ${card(`
        <div class="row g12">${cic('camera', 'pink', 36, 18)}<div class="col g0 grow"><span class="bs">Tiket cheki</span><span class="cap muted">Per member + cheki grup</span></div><span class="tap" data-toast="Opsi jenis tiket">${icon('more', 20)}</span></div>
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
        <div class="row g10"><div class="grow">${fld('Kuota total per member', '50 (PO + OTS)')}</div><div class="grow">${fld('Batas per orang (opsional)', '', { ph: 'Tanpa batas' })}</div></div>`)}
      <div class="dashed tap bs" data-go="m5e" style="height:52px;color:var(--ink)">${icon('plus', 18)} Tambah jenis tiket</div>
      ${note('Tiket masuk event ini dijual EO. Tambahkan link tiket EO (opsional) agar penggemar bisa membelinya.', 'white', 'link')}
      ${fld('Pemesanan ditutup', '28 Nov 2026, 20.00')}
      ${lab('3. Info hari acara')}
      <span class="cap muted">Tampil di halaman Detail Acara penggemar.</span>
      ${card(`${art('blue', 52, 52, 0, 'cream', 12).replace(/<svg[\s\S]*<\/svg>/, icon('image', 22))}<div class="col g0 grow"><span class="bs">Foto rundown</span><span class="cap muted">rundown_weekend_stage.jpg</span></div><span class="chip white s tap" data-toast="Ganti foto rundown">Ganti</span>`, { row: true, style: 'align-items:center;padding:12px' })}
      ${card(`<span class="dashed" style="width:52px;height:52px">${icon('plus', 20)}</span><div class="col g0 grow"><span class="bs">Foto denah booth</span><span class="cap muted">Unggah foto (JPG/PNG)</span></div><span class="chip white s tap" data-toast="Pilih foto denah booth">Unggah</span>`, { row: true, style: 'align-items:center;padding:12px' })}
      <div class="row g10"><div class="grow">${fld('Jam direct selling', '13.30–15.30')}</div><div class="grow">${fld('Check-in dibuka', '13.15')}</div></div>
      ${fld('Lokasi booth', '', { ph: 'Booth B3, sebelah kanan pintu masuk' })}
      ${note('“Member yang hadir” di halaman acara otomatis mengikuti member yang dicentang di form cheki.', 'blue', 'users')}
      ${lab('4. Pengaturan')}
      ${card(`<div class="row between g10"><div class="col g0 grow"><div class="bs">Durasi per cheki</div><div class="cap muted">Jadi timer di antrean penggemar & stopwatch staf</div></div><span class="stepper" data-dur><button class="minus">${icon('minus', 14)}</button><span class="val" style="min-width:48px">60 dtk</span><button class="plus">${icon('plus', 14)}</button></span></div>
        ${toggleRow('Nomor antrean otomatis', 'Dibagikan saat penggemar check-in di booth', true)}${toggleRow('Tampilkan sisa kuota', 'Penggemar melihat “Sisa 18 slot”', true)}`, { style: 'gap:16px' })}`,
    bottom: () => bottom(bbRow(btn('Simpan draf', { type: 'secondary', go: 'm4', toast: 'Draf event disimpan' }) + btn('Terbitkan', { go: 'm5b', grow: true }))),
    onSelect: onTypeSelect({ type: 'own', go: 'm5f' }),
    onChange: (root) => { const t = root.querySelector('.card .toggle'); if (t) root.querySelector('[data-grouprow]').classList.toggle('hidden', !t.classList.contains('on')); },
    mount: (root) => {
      const d = root.querySelector('[data-dur]'); let v = 60;
      d.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; v = Math.max(30, Math.min(180, v + (b.classList.contains('plus') ? 15 : -15))); d.querySelector('.val').textContent = v + ' dtk'; });
    },
  });

  /* ---------- M5e Pilih Jenis Tiket ---------- */
  const typeItem = (i, bg, t, s, o = {}) => card(`${cic(i, bg, 44, 20)}<div class="col g2 grow"><span class="bs">${t}</span><span class="cap muted">${s}</span></div>${icon('chevron-right', 18)}`, { row: true, go: o.go, toast: o.toast, style: 'align-items:center;padding:16px;gap:14px' });
  F.screen('m5e', {
    title: 'M5e Pilih Jenis Tiket', group: 'mgr',
    body: () => `
      ${top('Tambah jenis tiket')}
      <div class="body muted">Satu event bisa punya beberapa jenis tiket. Semua tiket punya QR dan dipindai dengan cara yang sama.</div>
      ${typeItem('camera', 'pink', 'Cheki per member', 'Pilih member, harga bisa beda per member', { go: 'm5', toast: 'Tiket cheki per member ditambahkan' })}
      ${typeItem('users', 'yellow', 'Cheki grup', 'Foto bersama semua member, satu harga', { go: 'm5', toast: 'Tiket cheki grup ditambahkan' })}
      ${typeItem('ticket', 'blue', 'Tiket masuk', 'Untuk event sendiri. Tambah variasi: Reguler, VIP, Presale…', { go: 'm5f' })}
      ${typeItem('plus', 'mint', 'Tiket lainnya', 'Nama & harga bebas, mis. meet & greet, tanda tangan', { go: 'm5', toast: 'Tiket lainnya ditambahkan' })}`,
  });

  /* ---------- M5f Form Event Sendiri ---------- */
  const varRow = (n, p, q) => `<div class="row g8">${mini(n)}${mini(p, 92)}${mini(q, 48)}</div>`;
  F.screen('m5f', {
    title: 'M5f Form Event Sendiri', group: 'mgr',
    body: () => `
      ${top('Tambah event')}
      ${typeCards(1)}
      ${fld('Nama event', '', { ph: 'Amai Monogatari 3rd Anniversary Live' })}
      ${lab('2. Tiket yang dijual')}
      ${card(`
        <div class="row g12">${cic('ticket', 'blue', 36, 18)}<div class="col g0 grow"><span class="bs">Tiket masuk</span><span class="cap muted" data-varcount>3 variasi</span></div><span class="tap" data-toast="Opsi jenis tiket">${icon('more', 20)}</span></div>
        <div class="row g8 cap muted"><span class="grow">Variasi</span><span style="width:92px">Harga</span><span style="width:48px;text-align:right">Kuota</span></div>
        <div class="col g8" data-vars>${varRow('Presale', 'Rp60.000', '100')}${varRow('Reguler', 'Rp75.000', '150')}${varRow('VIP (+ cheki grup)', 'Rp150.000', '30')}</div>
        <div class="row g10 bs tap" data-addvar>${icon('plus', 18)} Tambah variasi</div>`)}
      ${card(`${cic('camera', 'pink', 36, 18)}<div class="col g0 grow"><span class="bs">Tiket cheki</span><span class="cap muted">5 member · Rp35.000–40.000 · cheki grup</span></div>${icon('chevron-down', 20)}`, { row: true, go: 'm5', style: 'align-items:center;padding:12px 16px' })}
      <div class="dashed tap bs" data-go="m5e" style="height:52px;color:var(--ink)">${icon('plus', 18)} Tambah jenis tiket</div>
      ${note('Tiket masuk dipindai di pintu masuk, tiket cheki dipindai di booth. Keduanya memakai pemindai yang sama di tab Pindai.', 'blue', 'scan')}`,
    bottom: () => bottom(bbRow(btn('Simpan draf', { type: 'secondary', go: 'm4', toast: 'Draf event disimpan' }) + btn('Terbitkan', { go: 'm5b', grow: true }))),
    onSelect: onTypeSelect({ type: 'eo', go: 'm5' }),
    mount: (root) => {
      root.querySelector('[data-addvar]').addEventListener('click', () => {
        const v = root.querySelector('[data-vars]'); v.insertAdjacentHTML('beforeend', varRow('Variasi baru', 'Rp0', '0'));
        root.querySelector('[data-varcount]').textContent = v.children.length + ' variasi';
      });
    },
  });

  /* ---------- M5b Event Diterbitkan · Bagikan ---------- */
  const shareOpt = (i, bg, l) => card(`${cic(i, bg, 40, 20)}<span class="bs">${l}</span>`, { go: 'm5c', style: 'flex:1;align-items:center;gap:8px;padding:16px 8px' });
  const published = (title, sub, artBg, name, meta, back) => ({
    body: () => `
      <div class="col" style="align-items:center;margin-top:16px">${cic('check', 'mint', 64, 30)}</div>
      <div class="col g6 center"><div class="h2">${title}</div><div class="body muted">${sub}</div></div>
      <div class="card" style="padding:0;overflow:hidden;gap:0">${art(artBg, '100%', 104, 60, 'cream', 0)}<div class="col g0" style="padding:12px 14px"><span class="h3">${name}</span><span class="cap muted">${meta}</span></div></div>
      ${lab('Bagikan sebagai')}
      <div class="row g10" style="align-items:stretch">${shareOpt('edit', 'yellow', 'Status')}${shareOpt('live', 'pink', 'Story')}${shareOpt('megaphone', 'mint', 'Channel')}</div>`,
    bottom: () => bottom(btn('Nanti saja', { type: 'secondary', go: back, full: true })),
  });
  F.screen('m5b', {
    title: 'M5b Event Diterbitkan · Bagikan', group: 'mgr',
    ...published('Event diterbitkan!', 'Form cheki sudah bisa dipesan penggemar. Bagikan ke pengikut dengan caption-mu sendiri.', 'blue', 'Weekend Stage', 'Sab, 29 Nov · GOR Bulungan · cheki mulai Rp35.000', 'm4'),
    mount: () => { F.state.share = { back: 'm4', kind: 'event', name: 'Weekend Stage · 29 Nov', color: 'blue', cap: 'Form cheki Weekend Stage sudah dibuka! 💛 Sabtu ini kami tampil jam 13.00, sampai ketemu di booth B3 ya~' }; },
  });

  /* ---------- M5c Tulis Caption & Bagikan ---------- */
  const tgtChip = (l, on) => `<span class="chip ${on ? 'ink' : 'white'} s tap" data-group="tgt" data-multi data-name="${l}">${on ? '✓ ' : ''}${l}</span>`;
  F.screen('m5c', {
    title: 'M5c Tulis Caption & Bagikan', group: 'mgr',
    body: () => {
      const s = F.state.share || { kind: 'event', name: 'Weekend Stage · 29 Nov', color: 'blue', cap: 'Form cheki Weekend Stage sudah dibuka! 💛 Sabtu ini kami tampil jam 13.00, sampai ketemu di booth B3 ya~' };
      return `
      ${top(s.kind === 'produk' ? 'Bagikan produk' : 'Bagikan event')}
      <div class="row g6"><span class="cap muted">Ke:</span>${tgtChip('Status', true)}${tgtChip('Story', false)}${tgtChip('Channel', true)}</div>
      ${card(`<div class="row g10">${avatar('pink', 36)}<span class="bs">Amai Monogatari</span></div>
        <textarea class="body" style="border:0;outline:none;resize:none;background:none;min-height:70px;font-size:15px">${s.cap}</textarea>
        <div class="row g12" style="background:var(--cream);border-radius:14px;padding:10px">${art(s.color, 44, 44, 30, 'cream', 10)}<div class="col g0"><span class="bs">${s.name}</span><span class="cap muted">Kartu event/produk otomatis terlampir</span></div></div>`)}
      <div class="row g8"><span class="chip white m tap" data-toast="Pilih foto">${icon('image', 16)} Foto</span><span class="chip white m tap" data-toast="Pilih lampiran lain">${icon('ticket', 16)} Ganti lampiran</span></div>`;
    },
    bottom: () => bottom(btn('Bagikan', { go: (F.state.share && F.state.share.back) || 'm4', full: true, toast: 'Dibagikan ke pengikut' })),
    onSelect: (g, t) => { if (g === 'tgt') t.textContent = (t.classList.contains('ink') ? '✓ ' : '') + t.dataset.name; },
  });

  /* ---------- Header + tab detail event ---------- */
  const evHead = (active, title = 'Weekend Stage') => `
    ${top(title, 'more', { rightGo: 'm4b' })}
    <div class="row g6">${chip('Sab, 29 Nov', 'yellow', 's')}${chip('GOR Bulungan', 'white', 's')}${chip('Form cheki dibuka', 'mint', 's')}</div>
    <div class="tabs spread" style="border:0">${[['Pemesan', 'm6'], ['Antrean', 'm7'], ['Pindai', 'm8'], ['Rekap', 'm9']].map(([l, g]) => `<span class="tb ${l === active ? 'on' : ''}" data-go="${g}" style="${l === active ? '' : 'border-color:transparent'}">${l}</span>`).join('')}</div>`;

  /* ---------- M6 Daftar Pemesan ---------- */
  const ORDERS = [['Raka P.', 'Lissa', 2, 'Belum', 'PO'], ['Nadia S.', 'Lissa', 1, 'Belum', 'PO'], ['Bima K.', 'Velyne', 3, 'Belum', 'PO'], ['Ayu L.', 'Prew', 1, 'Antre', 'PO'], ['Dimas A. · OTS', 'Ai', 2, 'Belum', 'OTS'], ['Citra W. · OTS tunai', 'Velyne', 1, 'Antre', 'OTS'], ['Fajar R.', 'Lissa', 5, 'Belum', 'PO'], ['Sinta M.', 'Prew', 2, 'Selesai', 'PO'], ['Yoga P. · OTS', 'Lissa', 1, 'Selesai', 'OTS'], ['Lia N.', 'Ai', 2, 'Belum', 'PO']];
  const stChip = (s) => chip(s, s === 'Antre' ? 'yellow' : s === 'Selesai' ? 'cream' : 'mint', 's');
  F.screen('m6', {
    title: 'M6 Daftar Pemesan', group: 'mgr',
    body: () => `
      ${evHead('Pemesan')}
      <div class="row g6">${D.members.map((m, i) => { const n = [48, 28, 20, 50, 16][i]; return card(`${avatar(m.color, 32)}<span class="cap" style="font-weight:400">${m.name}</span><span class="bs ${n === 50 ? 'danger' : ''}">${n}/50</span>`, { style: 'flex:1;align-items:center;gap:2px;padding:10px 4px' }); }).join('')}</div>
      <div class="row g8"><div class="row g8" style="flex:1;border:1px solid var(--line);background:var(--white);border-radius:999px;padding:10px 14px">${icon('search', 18)}<input data-q placeholder="Cari nama" style="border:0;outline:none;background:none;flex:1;min-width:0;font-size:14px"/></div><span class="chip white m tap" data-toast="Filter member">Member: Semua</span></div>
      <div class="row g6">${chip('Semua 176', 'ink', 's', 'data-group="of" data-f="all"')}${chip('PO 132', 'white', 's', 'data-group="of" data-f="PO"')}${chip('OTS 44', 'white', 's', 'data-group="of" data-f="OTS"')}</div>
      ${tbl('1.7fr 1fr .5fr 1fr', ORDERS.map((o, i) => ({ attrs: `data-row data-type="${o[4]}" data-name="${o[0].toLowerCase()}" style="grid-template-columns:1.7fr 1fr .5fr 1fr;background:${i % 2 ? 'var(--cream)' : 'var(--white)'}"`, cells: [`<b>${o[0]}</b>`, o[1], `<b>${o[2]}</b>`, stChip(o[3])] })), { head: ['Nama', 'Member', 'Qty', 'Status'] }).replace(/<span class="cap muted">/g, '<span class="lab muted">')}`,
    bottom: () => bottom(bbRow(btn('Cetak / unduh', { type: 'secondary', toast: 'Daftar pemesan diunduh (PDF)' }) + btn('Catat OTS', { go: 'm7c', grow: true }))),
    mount: (root) => {
      let f = 'all';
      const apply = () => { const q = root.querySelector('[data-q]').value.toLowerCase(); root.querySelectorAll('[data-row]').forEach((r) => r.classList.toggle('hidden', (f !== 'all' && r.dataset.type !== f) || !r.dataset.name.includes(q))); };
      root.querySelector('[data-q]').addEventListener('input', apply);
      root.addEventListener('click', (e) => { const c = e.target.closest('[data-group="of"]'); if (c) { f = c.dataset.f; apply(); } });
    },
  });

  /* ---------- M7 Panggil Antrean ---------- */
  const OTS_TUNAI = [21, 23, 26, 31];
  const qBox = (n, p) => `<div class="col g0" style="flex:1;align-items:center;justify-content:center;background:var(--cream);border:1px solid var(--line);border-radius:14px;padding:8px 2px;min-height:44px"><span class="bs" style="font-size:15px">${p}-0${pad(n)}</span>${OTS_TUNAI.includes(n) ? `<span class="lab muted" style="font-size:8px;letter-spacing:.8px;text-transform:none">OTS tunai</span>` : ''}</div>`;
  F.screen('m7', {
    title: 'M7 Panggil Antrean', group: 'mgr',
    body: () => `
      ${evHead('Antrean')}
      <div class="row g6">${D.members.map((m, i) => chip(m.name, i ? 'white' : 'ink', 'm', `data-group="qm" data-p="${'ABCDE'[i]}"`)).join('')}</div>
      <div class="col g6" style="background:var(--yellow);border-radius:24px;padding:18px 16px;align-items:center;text-align:center">
        <span class="lab">Sedang dipanggil</span>
        <span data-cur style="font-size:58px;line-height:62px;font-weight:800">A-019</span>
        <span class="body" data-who>Nadia S. · Lissa × 1 · check-in 12.48</span>
        <div class="row g8"><span class="chip white m" style="font-size:15px">${icon('clock', 18)} <span data-sw>00:00 / 01:00</span></span><span class="chip ink m tap" data-start>${icon('camera', 16, '#fff')} Mulai foto</span></div>
      </div>
      ${card(`<span class="lab muted">Berikutnya</span><div class="row g6" data-next></div>`)}
      <div class="row g10">${card(`<div class="h2" data-wait>18</div><div class="cap">Menunggu</div>`, { bg: 'mint', style: 'flex:1;border:0;gap:0' })}${card(`<div class="h2" data-done>30</div><div class="cap">Sudah dilayani</div>`, { bg: 'blue', style: 'flex:1;border:0;gap:0' })}</div>
      <div class="row g10">${btn('Tidak hadir', { type: 'secondary', attrs: 'data-absent' })}${btn('Panggil A-020', { grow: true, attrs: 'data-call' })}</div>
      ${hint('Tidak hadir → nomor otomatis pindah ke belakang, tiket tetap berlaku. Nomor PO, OTS aplikasi, dan OTS tunai ada di satu antrean. Pembeli OTS tunai tidak mendapat notifikasi, jadi panggil nomornya dengan suara.')}
      ${listItem('qr', 'yellow', 'QR check-in booth', 'Antrean diurutkan dari waktu check-in', { go: 'm7b' })}
      ${listItem('wallet', 'mint', 'Catat OTS tunai', 'Beri nomor antrean ke pembeli tanpa aplikasi', { go: 'm7c' })}`,
    mount: (root) => {
      const NAMES = ['Nadia S.', 'Bima K.', 'Citra W.', 'Ayu L.', 'Pembeli tunai', 'Fajar R.', 'Lia N.', 'Sinta M.', 'Yoga P.', 'Dimas A.'];
      let p = 'A', cur = 19, queue = [20, 21, 22, 23, 24, 25], nextNew = 26, wait = 18, done = 30, sec = 0, tm = null;
      const $ = (s) => root.querySelector(s);
      const nm = (n) => OTS_TUNAI.includes(n) ? 'Pembeli OTS tunai' : NAMES[(n - 19) % NAMES.length];
      const stop = () => { clearInterval(tm); tm = null; };
      const draw = () => {
        $('[data-cur]').textContent = `${p}-0${pad(cur)}`;
        $('[data-who]').textContent = `${nm(cur)} · ${D.members['ABCD'.indexOf(p)].name} × 1 · check-in ${cur + 29 > 59 ? '13.' + pad(cur - 31) : '12.' + (cur + 29)}`;
        $('[data-next]').innerHTML = queue.slice(0, 4).map((n) => qBox(n, p)).join('');
        $('[data-wait]').textContent = wait; $('[data-done]').textContent = done;
        $('[data-call]').lastChild.textContent = `Panggil ${p}-0${pad(queue[0])}`;
        $('[data-sw]').textContent = `00:${pad(sec)} / 01:00`.replace('00:60', '01:00');
      };
      const advance = () => { stop(); sec = 0; cur = queue.shift(); queue.push(nextNew++); wait = Math.max(0, wait - 1); $('[data-start]').classList.remove('hidden'); draw(); };
      $('[data-start]').addEventListener('click', () => {
        if (tm) return; if (sec >= 60) sec = 0;
        tm = setInterval(() => { sec++; draw(); if (sec >= 60) { stop(); F.toast('Waktu foto habis'); } }, 1000); F.toast('Stopwatch berjalan');
      });
      $('[data-absent]').addEventListener('click', () => { const was = `${p}-0${pad(cur)}`; queue.splice(Math.min(queue.length, 5), 0, cur); wait++; advance(); F.toast(`${was} dipindah ke belakang`); });
      $('[data-call]').addEventListener('click', () => { done++; advance(); F.toast(`Memanggil ${p}-0${pad(cur)}`); });
      root.addEventListener('click', (e) => { const c = e.target.closest('[data-group="qm"]'); if (c) { p = c.dataset.p; stop(); sec = 0; draw(); } });
      draw();
      return stop;
    },
  });

  /* ---------- M7b QR Check-in Booth ---------- */
  F.screen('m7b', {
    title: 'M7b QR Check-in Booth', group: 'mgr',
    body: () => `
      ${top('QR check-in booth', 'download', { rightToast: 'QR diunduh' })}
      ${card(`${chip('Weekend Stage · 29 Nov', 'yellow', 's')}${F.qr(29, 220)}<span class="cap muted" style="font-weight:400">Pindai dengan aplikasi FAVO</span>`, { style: 'align-items:center;padding:20px' })}
      ${note('Cetak atau tampilkan QR ini di meja booth. Penggemar memindainya untuk check-in dan langsung mendapat nomor antrean. QR hanya berlaku untuk event ini.', 'blue', 'qr')}
      <div class="row g10">${card(`<div class="h2">42</div><div class="cap">Sudah check-in</div>`, { bg: 'mint', style: 'flex:1;border:0;gap:0' })}${card(`<div class="h2">134</div><div class="cap">Belum datang</div>`, { style: 'flex:1;gap:0' })}</div>`,
    bottom: () => bottom(btn('Unduh PDF untuk dicetak', { type: 'secondary', full: true, toast: 'PDF QR booth diunduh' })),
  });

  /* ---------- M7c Catat OTS Tunai ---------- */
  F.screen('m7c', {
    title: 'M7c Catat OTS Tunai', group: 'mgr',
    body: () => `
      ${top('Catat penjualan OTS')}
      <div class="body muted">Tercatat di event Weekend Stage: muncul di tab Pemesan (label OTS), masuk antrean, dan dihitung di Rekap PO vs OTS.</div>
      ${lab('Member')}
      <div class="row g6">${D.members.map((m, i) => (m.left === 0 ? '' : chip(m.name, i ? 'white' : 'ink', 'm', `data-group="om" data-i="${i}"`))).join('')}${chip('Grup', 'white', 'm', 'data-group="om" data-i="g"')}</div>
      ${card(`<div class="col g0 grow"><span class="bs" data-ot>Lissa · OTS</span><span class="cap muted" data-op>Rp40.000 / tiket · sisa 2</span></div>${stepper(1, { min: 1, max: 2 })}`, { row: true, style: 'align-items:center' })}
      ${lab('Pembayaran')}
      <div class="row g10">${card(`<div class="row g10">${radio(true, 'pay')}<span class="bs">Tunai</span></div>`, { sel: true, cls: 'tap', attrs: 'data-radio-card', style: 'flex:1;padding:14px' })}${card(`<div class="row g10">${radio(false, 'pay')}<span class="bs">QRIS booth</span></div>`, { cls: 'tap', attrs: 'data-radio-card', style: 'flex:1;padding:14px' })}</div>
      ${fld('Nama panggilan pembeli (opsional)', '', { ph: 'Dimas' })}
      <div class="row g16" style="background:var(--mint);border-radius:20px;padding:18px 16px"><span class="h1" style="font-size:26px">A-031</span><span class="cap" style="font-weight:400">Nomor ini masuk antrean yang sama dengan pembeli PO. Pembeli cukup mengingat nomornya; staf memanggil dengan suara.</span></div>`,
    bottom: () => bottom(btn('Simpan & beri nomor', { go: 'm7', full: true, toast: 'OTS tunai tercatat · nomor A-031' })),
    onSelect: (g, t, root) => {
      if (g !== 'om') return;
      const i = t.dataset.i, m = i === 'g' ? null : D.members[+i];
      root.querySelector('[data-ot]').textContent = (m ? m.name : 'Cheki grup') + ' · OTS';
      root.querySelector('[data-op]').textContent = `${F.rp(m ? m.ots : D.groupCheki.ots)} / tiket · sisa ${m ? [2, 9, 13][+i] : 6}`;
    },
  });

  /* ---------- M8 Pindai Tiket ---------- */
  const corner = (pos) => { const b = '5px solid var(--yellow)'; const s = { tl: `top:0;left:0;border-top:${b};border-left:${b};border-top-left-radius:14px`, tr: `top:0;right:0;border-top:${b};border-right:${b};border-top-right-radius:14px`, bl: `bottom:0;left:0;border-bottom:${b};border-left:${b};border-bottom-left-radius:14px`, br: `bottom:0;right:0;border-bottom:${b};border-right:${b};border-bottom-right-radius:14px` }[pos]; return `<i style="position:absolute;width:38px;height:38px;${s}"></i>`; };
  F.screen('m8', {
    title: 'M8 Pindai Tiket', group: 'mgr',
    body: () => `
      ${evHead('Pindai')}
      <div class="row top g10" style="background:var(--yellow);border-radius:16px;padding:12px 14px">${icon('alert', 18)}<div class="col g0"><span class="bs">Sinyal lemah · mode offline</span><span class="cap" style="font-weight:400">Pindai tetap jalan. 3 pindaian disinkronkan saat online.</span></div></div>
      <div class="tap" data-toast="Memindai…" style="background:var(--ink);border-radius:24px;height:212px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px"><span style="position:relative;width:146px;height:146px">${corner('tl')}${corner('tr')}${corner('bl')}${corner('br')}</span><span class="cap" style="color:#fff">Arahkan kamera ke QR tiket</span></div>
      <div class="col g12" data-res style="background:var(--mint);border-radius:20px;padding:16px">
        <div class="row g10">${cic('check', 'ink', 36, 18, '#fff')}<div class="col g0 grow"><span class="h3" data-rn>Tiket valid · Raka P.</span><span class="cap" style="font-weight:400" data-rs>Lissa × 2 cheki · antrean A-024</span></div><span class="chip white m" data-rq>A-024</span></div>
        ${btn('Selesai · panggil A-025', { full: true, attrs: 'data-done' })}
      </div>
      ${listItem('search', 'yellow', 'Pemindai bermasalah?', 'Cari nama pembeli di daftar pemesan', { go: 'm6' })}
      ${listItem('package', 'mint', 'Satu pemindai: cheki, tiket masuk, merch', 'Contoh hasil pindai QR pengambilan', { go: 'm8b' })}
      ${listItem('ticket', 'blue', 'Contoh pindai tiket masuk', 'Untuk event sendiri, di pintu masuk', { go: 'm8c' })}
      ${listItem('x', 'pink', 'Contoh QR tidak valid', 'Tiket sudah dipakai, bukan event ini, belum check-in', { go: 'me3' })}`,
    mount: (root) => {
      const P = [['Raka P.', 'Lissa × 2 cheki', 24], ['Nadia S.', 'Lissa × 1 cheki', 25], ['Bima K.', 'Velyne × 3 cheki', 26], ['Ayu L.', 'Prew × 1 cheki', 27], ['Lia N.', 'Ai × 2 cheki', 28]];
      let i = 0;
      root.querySelector('[data-done]').addEventListener('click', (e) => {
        const b = e.currentTarget; F.toast(`Memanggil A-0${P[i][2] + 1}`); i = (i + 1) % P.length; const [n, s, q] = P[i];
        root.querySelector('[data-rn]').textContent = 'Tiket valid · ' + n; root.querySelector('[data-rs]').textContent = `${s} · antrean A-0${q}`;
        root.querySelector('[data-rq]').textContent = 'A-0' + q; b.textContent = `Selesai · panggil A-0${q + 1}`;
      });
    },
  });

  /* ---------- M8b Serah Terima Merch ---------- */
  const handRow = (on, c, t, s) => `<div class="row g12 tap" data-hand>${cbox(on)}${art(c, 44, 44, 28, 'cream', 12)}<div class="col g0"><span class="bs" style="font-size:15px">${t}</span><span class="cap muted">${s}</span></div></div>`;
  F.screen('m8b', {
    title: 'M8b Serah Terima Merch', group: 'mgr',
    body: () => `
      ${top('Weekend Stage', 'more', { rightGo: 'm4b' })}
      <div class="row g12" style="background:var(--mint);border-radius:20px;padding:16px">${cic('package', 'white', 40, 20)}<div class="col g0"><span class="bs" style="font-size:15px">QR pengambilan merch · valid</span><span class="cap" style="font-weight:400">Raka P. · #FV-2611-0042</span></div></div>
      ${lab('Serahkan barang ini')}
      ${card(`${handRow(true, 'pink', 'Photocard Set Vol.2', '2 set')}${handRow(false, 'yellow', 'T-shirt Tour 2026', '1 pcs · ukuran L')}<span class="cap muted" style="font-weight:400">Centang tiap barang saat diserahkan. Jika pesanan berisi produk grup lain, bagian itu diserahkan di booth grup tersebut.</span>`)}
      ${note('Setelah ditandai, status pesanan penggemar berubah jadi “Sudah diambil” lengkap dengan jam. QR yang sama tidak bisa dipindai dua kali.', 'blue', 'shield')}
      ${listItem('search', 'yellow', 'QR tidak bisa dipindai?', 'Cari nomor pesanan atau nama pembeli', { go: 'm6', right: ' ' })}`,
    bottom: () => bottom(btn('Tandai sudah diambil', { go: 'm8', full: true, toast: 'Pesanan #FV-2611-0042 sudah diambil' })),
    mount: (root) => root.addEventListener('click', (e) => { const r = e.target.closest('[data-hand]'); if (r && !e.target.closest('[data-check]')) r.querySelector('[data-check]').click(); }),
  });

  /* ---------- M8c Tiket Masuk Valid ---------- */
  F.screen('m8c', {
    title: 'M8c Tiket Masuk Valid', group: 'mgr',
    body: () => `
      ${top('3rd Anniversary Live', 'more', { rightGo: 'm4b' })}
      <div class="col g10" style="background:var(--mint);border-radius:24px;padding:24px 16px;align-items:center;text-align:center">${cic('check', 'white', 64, 30)}<span class="h2">Tiket masuk valid</span><span class="body">Raka P. · Reguler · 1 orang</span>${chip('Masuk 17.12', 'white', 's')}</div>
      <div class="row g10">${card(`<div class="h2" data-in>118</div><div class="cap muted">Sudah masuk</div>`, { style: 'flex:1;gap:0' })}${card(`<div class="h2" data-out>62</div><div class="cap muted">Belum datang</div>`, { style: 'flex:1;gap:0' })}</div>
      ${card(`<span class="bs">Per variasi</span>${dl('Presale', '100/100')}${dl('Reguler', '12/108')}${dl('VIP', '6/24')}`, { style: 'gap:8px' })}
      ${note('Setelah dipindai, penggemar otomatis diminta memberi ulasan acara di akhir hari.', 'blue', 'star')}`,
    bottom: () => bottom(btn('Pindai berikutnya', { go: 'm8', full: true })),
  });

  /* ---------- ME3 QR Tidak Valid ---------- */
  F.screen('me3', {
    title: 'ME3 QR Tidak Valid', group: 'mgr',
    body: () => `
      ${top('Weekend Stage', 'more', { rightGo: 'm4b' })}
      <div class="col g16" style="background:var(--ink);border-radius:24px;height:208px;align-items:center;justify-content:center">${cic('x', '#D94F6A', 64, 30, '#fff')}<span class="h3" style="color:#fff">QR tidak dapat dipakai</span></div>
      ${card(`${cic('alert', 'pink', 36, 18)}<div class="col g0"><span class="bs">Tiket sudah dipakai</span><span class="cap muted">Lissa · Raka P. · dipindai 13.42 oleh perangkat lain</span></div>`, { row: true, style: 'align-items:center;padding:12px 16px' })}
      ${card(`${cic('calendar', 'cream', 36, 18)}<div class="col g0"><span class="bs">Bukan event ini</span><span class="cap muted">Tiket untuk Yume Palette Fest, 7 Des</span></div>`, { row: true, style: 'align-items:center;padding:12px 16px' })}
      ${card(`${cic('qr', 'cream', 36, 18)}<div class="col g0"><span class="bs">Belum check-in</span><span class="cap muted">Minta penggemar pindai QR booth dulu agar dapat nomor</span></div>`, { row: true, style: 'align-items:center;padding:12px 16px' })}
      ${note('Contoh pesan error: penyebab ditulis jelas, dan pengelola bisa mencari nama pembeli sebagai jalan keluar.', 'yellow', 'help')}`,
    bottom: () => bottom(bbRow(btn('Cari nama', { type: 'secondary', go: 'm6' }) + btn('Pindai lagi', { go: 'm8', grow: true }))),
  });

  /* ---------- M9 Rekap ---------- */
  const memBar = (m, n, rev) => `<div class="row g10">${avatar(m.color, 32)}<div class="col g2 grow"><div class="row between"><span class="bs">${m.name} · ${n} tiket</span><span class="cap muted">${rev}</span></div>${progress(n / 62, m.color)}</div></div>`;
  F.screen('m9', {
    title: 'M9 Rekap', group: 'mgr',
    body: () => `
      ${evHead('Rekap')}
      ${card(`<div class="row between"><div class="col g0"><span class="cap" style="color:var(--yellow);font-weight:400">Penjualan tiket cheki</span><span class="h1">Rp6.510.000</span><span class="cap">176 dari 200 tiket · 88%</span></div><span class="tap" data-toast="Rekap diunduh (Excel)">${cic('download', 'yellow', 44, 20, '#111')}</span></div>`, { bg: 'ink' })}
      ${card(`<span class="lab muted">Per member</span>${D.members.map((m, i) => memBar(m, [48, 28, 20, 50, 16][i], ['Rp1,79 jt', 'Rp1,04 jt', 'Rp0,80 jt', 'Rp1,83 jt', 'Rp0,56 jt'][i])).join('')}`)}
      ${card(`<div class="row between"><span class="lab muted">PO vs OTS</span>${chip('OTS tunai dicatat staf', 'white', 's')}</div>
        <div class="progress" style="height:12px;background:var(--yellow);border-radius:6px"><i style="width:75%;border-radius:6px 0 0 6px"></i></div>
        ${dl('PO (lewat aplikasi)', '132 tiket · Rp4,6 jt')}${dl('OTS lewat aplikasi', '30 tiket · Rp1,2 jt')}${dl('OTS tunai (dicatat)', '14 tiket · Rp0,6 jt')}`)}
      ${card(`<span class="lab muted">Per jenis</span>${dl('Cheki per member', '162 tiket')}${dl('Cheki grup', '14 tiket')}<div class="hr"></div>${dl('Biaya layanan (2%)', '−Rp130.200', 'bs', 'danger')}${dl('Dana bersih event', 'Rp6.379.800', 'h3')}`, { style: 'gap:8px' })}`,
  });

  /* =========================================================
     7 · SHOP & PESANAN MERCH
     ========================================================= */
  const prodCard = (bg, tag, tagc, name, price, sold, kind) => `<div class="card" data-kind="${kind}" style="padding:10px;gap:6px">
      <div style="position:relative">${art(bg, '100%', 96, 50, 'cream', 12)}<span class="tap" data-go="m11" style="position:absolute;top:6px;right:6px">${cic('edit', 'white', 30, 16)}</span></div>
      ${chip(tag, tagc, 's', 'style="align-self:flex-start"')}<span class="bs" style="font-size:15px;line-height:20px">${name}</span><span class="bs muted">${price}</span><span class="cap muted" style="font-weight:400">${sold}</span></div>`;
  F.screen('m10', {
    title: 'M10 Shop · Kelola Produk', group: 'mgr', nav: 'mgr', active: 'Shop',
    body: () => `
      <div class="row between">${head('Shop')}${btn('Tambah produk', { type: 'yellow', go: 'm11' })}</div>
      <div class="row g6">${['Semua', 'Merch', 'Tiket cheki', 'Draf'].map((l, i) => chip(l, i ? 'white' : 'ink', 'm', `data-group="pf" data-f="${l}"`)).join('')}</div>
      <div class="cap muted" style="font-weight:400">Tampilan sama seperti yang dilihat penggemar. Ketuk ikon pensil untuk mengubah produk.</div>
      ${card(`${cic('megaphone', 'white', 36, 18)}<div class="col g0 grow"><span class="bs" style="font-size:15px">Promosikan produk</span><span class="cap" style="font-weight:400">Tampil di banner Shop & Beranda</span></div>${icon('chevron-right', 20)}`, { row: true, bg: 'yellow', go: 'm10b', style: 'border:0;align-items:center;padding:12px 16px' })}
      <div data-grid style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <div class="dashed tap" data-go="m11" data-kind="all" style="flex-direction:column;gap:8px;border-radius:20px;min-height:244px;color:var(--ink)">${cic('plus', 'yellow', 44, 20)}<span class="bs">Tambah produk</span><span class="cap muted" style="font-weight:400">Merch PO atau tiket</span></div>
        ${prodCard('pink', 'PO · 2 hari', 'yellow', 'Photocard Set Vol.2', 'Rp85.000', '188/200 terjual', 'Merch')}
        ${prodCard('blue', 'Event 29 Nov', 'mint', 'Tiket Cheki Weekend Stage', 'Rp35.000', '176/200 tiket', 'Tiket cheki')}
        ${prodCard('yellow', 'PO · 5 hari', 'yellow', 'T-shirt Tour 2026', 'Rp175.000', '42/150 terjual', 'Merch')}
        <div class="hidden" data-kind="Draf">${prodCard('mint', 'Draf', 'white', 'Light Stick Amai', 'Rp120.000', 'Belum diterbitkan', 'Draf')}</div>
      </div>`,
    onSelect: (g, t, root) => { if (g !== 'pf') return; const f = t.dataset.f; root.querySelectorAll('[data-grid]>[data-kind]').forEach((c) => c.classList.toggle('hidden', c.dataset.kind !== 'all' && (f === 'Semua' ? c.dataset.kind === 'Draf' : c.dataset.kind !== f))); },
  });

  /* ---------- M10b Promosikan ---------- */
  const place = (key, title, price, sub, on, extra) => `<div class="card ${on ? 'sel' : ''}" data-place="${key}" data-price="${price}" style="gap:8px">
      <div class="row top g10"><span data-pchk>${cbox(on)}</span><div class="col g0 grow"><span class="bs" style="font-size:15px">${title}</span><span class="cap muted" style="font-weight:400">${sub}</span></div><span class="cap">${F.rp(price)}/hari</span></div>
      ${extra ? `<div data-pfields class="${on ? '' : 'hidden'}">${extra}</div>` : ''}</div>`;
  const dayChip = (d, n, s, st) => `<div class="col g0 ${st === 'full' ? '' : 'tap'}" data-day="${st}" style="flex:1;align-items:center;padding:8px 0;border-radius:14px;border:1px solid ${st === 'on' ? 'var(--ink)' : 'var(--line)'};background:${st === 'on' ? 'var(--ink)' : 'var(--white)'};color:${st === 'on' ? '#fff' : 'inherit'}"><span class="cap" style="font-weight:400;${st === 'on' ? 'color:var(--yellow)' : 'color:var(--muted)'}">${d}</span><span class="h3 ${st === 'full' ? 'muted' : ''}">${n}</span><span class="cap ${st === 'full' ? 'danger' : ''}" style="font-weight:400" data-dl>${st === 'on' ? 'Dipilih' : s}</span></div>`;
  F.screen('m10b', {
    title: 'M10b Promosikan', group: 'mgr',
    body: () => `
      ${top('Promosikan')}
      ${card(`${art('pink', 48, 48, 32, 'cream', 12)}<div class="col g0 grow"><span class="bs" style="font-size:15px">Photocard Set Vol.2</span><span class="cap muted" style="font-weight:400">Merch PO · Rp85.000</span></div><span class="chip white s tap" data-toast="Pilih produk lain">Ganti</span>`, { row: true, style: 'align-items:center;padding:12px 16px' })}
      ${lab('Tempat tayang (bisa pilih lebih dari satu)')}
      ${place('banner', 'Banner header Shop', 25000, 'Carousel teratas di halaman Shop', true, `<div class="dashed tap" data-toast="Pilih gambar banner" style="height:124px;flex-direction:column;gap:4px;background:var(--yellow);color:var(--ink)">${icon('image', 22)}<span class="cap">Unggah header banner</span><span class="cap muted" style="font-weight:400">Rasio 12:5 · min. 1200×500 px</span></div>`)}
      ${place('post', 'Postingan di Beranda', 20000, 'Muncul di antara postingan, maks 1 tiap 5 postingan', true, `<div class="row g10" style="align-items:stretch"><div class="dashed tap" data-toast="Pilih foto postingan" style="width:96px;flex:none;flex-direction:column;gap:2px;background:var(--pink);color:var(--ink)">${icon('image', 20)}<span class="cap">Foto</span><span class="cap muted" style="font-weight:400">1:1</span></div><div class="col g2 grow" style="background:var(--cream);border:1px solid var(--line);border-radius:14px;padding:10px 12px"><span class="cap muted" style="font-weight:400">Caption</span><textarea class="body" style="border:0;background:none;outline:none;resize:none;min-height:66px">Photocard Set Vol.2 tinggal 2 hari lagi! Ada 8 desain baru 💛</textarea></div></div>`)}
      ${place('story', 'Story bersponsor', 15000, 'Tampil di urutan awal baris story selama 24 jam per hari tayang', false, `<div class="dashed tap" data-toast="Pilih foto story" style="height:96px;flex-direction:column;gap:4px;background:var(--mint);color:var(--ink)">${icon('image', 22)}<span class="cap">Unggah foto story</span><span class="cap muted" style="font-weight:400">Rasio 9:16</span></div>`)}
      ${lab('Pilih tanggal')}
      <div class="row g6">${dayChip('Rab', 26, 'Sisa 2', 'off')}${dayChip('Kam', 27, 'Sisa 1', 'on')}${dayChip('Jum', 28, 'Sisa 3', 'on')}${dayChip('Sab', 29, 'Penuh', 'full')}${dayChip('Min', 30, 'Sisa 2', 'off')}</div>
      ${card(`<div class="col g8" data-lines></div>${dl('Dibayar dari', 'Saldo pencairan', 'body')}<div class="hr"></div>${dl('Total', '', 'h3').replace('class="h3 "', 'class="h3" data-ptotal')}`, { style: 'gap:8px' })}
      ${note('Harga tetap (bukan lelang), maks 3 grup per tempat per hari dan tampil bergilir, maks 3 hari berturut-turut. Label “Promosi” selalu terlihat. Materi ditinjau admin ≤ 1×24 jam.', 'yellow', 'shield')}`,
    bottom: () => bottom(btn('Ajukan promosi', { go: 'm10c', full: true, toast: 'Promosi diajukan · menunggu tinjauan admin', attrs: 'data-submit' })),
    mount: (root) => {
      const NAMES = { banner: 'Banner Shop', post: 'Postingan Beranda', story: 'Story bersponsor' };
      const calc = () => {
        const days = root.querySelectorAll('[data-day="on"]').length; let total = 0; let html = '';
        root.querySelectorAll('[data-place]').forEach((p) => { if (!p.classList.contains('sel')) return; const v = +p.dataset.price * days; total += v; html += dl(`${NAMES[p.dataset.place]} × ${days} hari`, F.rp(v), 'body'); });
        root.querySelector('[data-lines]').innerHTML = html || '<span class="cap muted">Pilih tempat tayang dan tanggal</span>';
        root.querySelector('[data-ptotal]').textContent = F.rp(total);
        root.querySelector('[data-submit]').disabled = !total;
      };
      root.addEventListener('click', (e) => {
        const c = e.target.closest('[data-pchk]');
        if (c) { setTimeout(() => { const p = c.closest('[data-place]'); const on = c.querySelector('.cbox').classList.contains('on'); p.classList.toggle('sel', on); const f = p.querySelector('[data-pfields]'); if (f) f.classList.toggle('hidden', !on); calc(); }, 0); return; }
        const d = e.target.closest('[data-day]');
        if (d && d.dataset.day !== 'full') {
          const on = d.dataset.day !== 'on'; d.dataset.day = on ? 'on' : 'off';
          d.style.background = on ? 'var(--ink)' : 'var(--white)'; d.style.color = on ? '#fff' : 'inherit'; d.style.borderColor = on ? 'var(--ink)' : 'var(--line)';
          d.firstElementChild.style.color = on ? 'var(--yellow)' : 'var(--muted)';
          const dl_ = d.querySelector('[data-dl]'); if (!d.dataset.orig) d.dataset.orig = on ? 'Sisa 2' : dl_.textContent; dl_.textContent = on ? 'Dipilih' : d.dataset.orig;
          calc();
        }
      });
      root.querySelectorAll('[data-day="on"]').forEach((d, i) => (d.dataset.orig = ['Sisa 1', 'Sisa 3'][i]));
      calc();
    },
  });

  /* ---------- M10c Status Promosi ---------- */
  const stat = (v, l) => `<div class="col g0" style="flex:1;background:var(--cream);border-radius:14px;padding:10px"><span class="h3">${v}</span><span class="cap muted" style="font-weight:400">${l}</span></div>`;
  F.screen('m10c', {
    title: 'M10c Status Promosi', group: 'mgr',
    body: () => `
      ${top('Promosi saya', 'plus', { rightGo: 'm10b' })}
      <div class="row g6">${chip('Tayang (1)', 'ink', 's', 'data-group="ps" data-f="t"')}${chip('Ditinjau (1)', 'white', 's', 'data-group="ps" data-f="d"')}${chip('Selesai', 'white', 's', 'data-group="ps" data-f="s"')}</div>
      <div data-pf="t">${card(`<div class="row g12">${art('pink', 48, 48, 32, 'cream', 12)}<div class="col g0 grow"><span class="bs" style="font-size:15px">Photocard Set Vol.2</span><span class="cap muted" style="font-weight:400">Banner Shop · 27–28 Nov</span></div>${chip('Tayang', 'mint', 's')}</div><div class="row g8">${stat('12,4 rb', 'Ditayangkan')}${stat('860', 'Diklik')}${stat('42', 'Terjual')}</div>`)}</div>
      <div data-pf="t d">${card(`${art('blue', 48, 48, 32, 'cream', 12)}<div class="col g0 grow"><span class="bs" style="font-size:15px">Weekend Stage · cheki</span><span class="cap muted" style="font-weight:400">Postingan Beranda · 29 Nov</span></div>${chip('Ditinjau', 'yellow', 's')}`, { row: true, style: 'align-items:center' })}</div>
      <div data-pf="s" class="hidden">${card(`${art('mint', 48, 48, 32, 'cream', 12)}<div class="col g0 grow"><span class="bs" style="font-size:15px">Light Stick v1</span><span class="cap muted" style="font-weight:400">Story bersponsor · 2–3 Nov</span></div>${chip('Selesai', 'cream', 's')}`, { row: true, style: 'align-items:center' })}</div>
      ${note('Hasil promosi juga tercatat di Dasbor, terpisah dari penjualan biasa.', 'blue', 'chart')}`,
    onSelect: (g, t, root) => { if (g === 'ps') root.querySelectorAll('[data-pf]').forEach((e) => e.classList.toggle('hidden', !e.dataset.pf.split(' ').includes(t.dataset.f))); },
  });

  /* ---------- M11 Tambah / Edit Produk ---------- */
  F.screen('m11', {
    title: 'M11 Tambah / Edit Produk', group: 'mgr',
    body: () => `
      ${top('Tambah produk', 'help', { rightToast: 'Panduan menambah produk' })}
      <div class="seg"><button class="on">Merch PO</button><button>Merch ready stock</button></div>
      <div class="dashed tap" data-toast="Pilih foto produk" style="justify-content:flex-start;padding:16px;gap:14px;border-radius:20px;color:var(--ink)">${cic('image', 'yellow', 44, 20)}<div class="col g0"><span class="bs">Tambah foto produk</span><span class="cap muted" style="font-weight:400">Maks. 5 foto · JPG/PNG</span></div></div>
      ${fld('Nama produk', '', { ph: 'T-shirt Tour 2026' })}
      <div class="row g10"><div class="grow">${fld('Harga', '', { ph: 'Ikut variasi' })}</div><div class="grow">${fld('Kuota', '', { ph: '70 (total variasi)' })}</div></div>
      ${toggleRow('Variasi produk', 'Opsional · harga & stok bisa beda per variasi', true)}
      <div data-var>${card(`
        <div class="row g6"><span class="cap muted" style="font-weight:400">Nama variasi:</span>${chip('Ukuran', 'ink', 's')}<span class="chip white s tap" data-toast="Tambah variasi warna">+ Warna</span></div>
        <div class="row g8 cap muted" style="font-weight:400"><span class="grow">Ukuran</span><span style="width:96px;text-align:right">Harga</span><span style="width:40px;text-align:right">Stok</span></div>
        <div class="col g8" data-vrows>${[['S – L', 'Rp150.000', 40], ['XL', 'Rp160.000', 20], ['XXL', 'Rp170.000', 10]].map(([a, b, c]) => `<div class="row g8">${mini(a)}${mini(b, 96)}${mini(c, 40)}</div>`).join('')}</div>
        <div class="row g10 bs tap" data-addv>${icon('plus', 18)} Tambah variasi</div>`)}</div>
      <div class="row g10"><div class="grow">${fld('Berat (untuk ongkir)', '', { ph: '250 gram' })}</div><div class="grow">${fld('Ukuran paket', '', { ph: '30 × 25 × 3 cm' })}</div></div>
      <div class="row g10" data-po><div class="grow">${fld('Batas / orang (opsional)', '', { ph: 'Tanpa batas' })}</div><div class="grow">${fld('Tenggat PO', '', { ph: '30 Nov, 23.59' })}</div></div>
      <div class="col g6"><span class="cap">Pengambilan</span><div class="row g6">${chip('Ambil di event', 'ink', 'm', 'data-group="pick" data-multi')}${chip('Kirim ke alamat', 'ink', 'm', 'data-group="pick" data-multi')}</div></div>
      ${card(`${toggleRow('Tandai edisi terbatas', 'Badge “Edisi terbatas” tampil di Shop & detail produk', true)}${toggleRow('Minimal pesanan PO', 'Batalkan & refund otomatis jika < 12 pcs saat PO ditutup', false)}`, { style: 'gap:16px' })}`,
    bottom: () => bottom(bbRow(btn('Simpan draf', { type: 'secondary', go: 'm10', toast: 'Draf produk disimpan' }) + btn('Terbitkan', { go: 'm11b', grow: true }))),
    onChange: (root) => { const t = root.querySelector('.content > .row .toggle'); root.querySelector('[data-var]').classList.toggle('hidden', !t.classList.contains('on')); },
    onTab: (t, root) => { root.querySelector('[data-po]').classList.toggle('hidden', t.textContent !== 'Merch PO'); },
    mount: (root) => root.querySelector('[data-addv]').addEventListener('click', () => root.querySelector('[data-vrows]').insertAdjacentHTML('beforeend', `<div class="row g8">${mini('Variasi baru')}${mini('Rp0', 96)}${mini('0', 40)}</div>`)),
  });

  /* ---------- M11b Produk Diterbitkan · Bagikan ---------- */
  F.screen('m11b', {
    title: 'M11b Produk Diterbitkan · Bagikan', group: 'mgr',
    ...published('Produk diterbitkan!', 'Produk sudah tampil di Shop. Bagikan ke pengikut dengan caption-mu sendiri.', 'yellow', 'T-shirt Tour 2026', 'Merch PO · mulai Rp150.000 · 3 variasi', 'm10'),
    mount: () => { F.state.share = { back: 'm10', kind: 'produk', name: 'T-shirt Tour 2026', color: 'yellow', cap: 'T-shirt Tour 2026 sudah bisa di-PO! 💛 Ada 3 ukuran, PO ditutup 30 Nov ya~' }; },
  });

  /* ---------- M12 Pesanan Merch ---------- */
  const ORD = [['NS', 'yellow', 'Nadia S.', 'Photocard Vol.2 ×2 · QRIS', 170000, 'Perlu dikemas'], ['RP', 'blue', 'Raka P.', 'Photocard Vol.2 ×2 · QRIS', 170000, 'Siap kirim'], ['BK', 'pink', 'Bima K.', 'T-shirt Tour · VA BCA', 175000, 'Perlu dikemas'], ['AL', 'mint', 'Ayu L.', 'Photocard Vol.2 ×1 · GoPay', 85000, 'Perlu dikemas'], ['DA', 'yellow', 'Dimas A.', 'T-shirt Tour · Ambil di event', 175000, 'Ambil 29 Nov'], ['SM', 'mint', 'Sinta M.', 'Photocard Vol.2 ×1 · QRIS', 85000, 'Dikirim'], ['YP', 'blue', 'Yoga P.', 'T-shirt Tour · GoPay', 175000, 'Selesai'], ['LN', 'pink', 'Lia N.', 'Photocard Vol.2 ×3 · VA BCA', 255000, 'Selesai']];
  const ordStCol = { 'Perlu dikemas': 'yellow', 'Siap kirim': 'blue', 'Dikirim': 'mint', 'Selesai': 'cream', 'Ambil 29 Nov': 'white' };
  const ordGroup = (s) => (s === 'Ambil 29 Nov' ? 'Perlu dikemas' : s);
  F.screen('m12', {
    title: 'M12 Pesanan Merch', group: 'mgr', nav: 'mgr', active: 'Pesanan',
    body: () => `
      <div class="row between">${head('Pesanan merch')}${ib('filter', { toast: 'Filter pesanan' })}</div>
      ${note('Semua pembayaran terverifikasi otomatis. Tidak ada bukti transfer yang perlu dicek.', 'mint', 'check')}
      <div class="row g6" style="overflow-x:auto;margin-right:-20px;padding-right:20px">${[['Perlu dikemas 12', 'Perlu dikemas'], ['Siap kirim 8', 'Siap kirim'], ['Dikirim', 'Dikirim'], ['Selesai', 'Selesai']].map(([l, f], i) => chip(l, i ? 'white' : 'ink', 'm', `data-group="os" data-f="${f}"`)).join('')}</div>
      <div class="col g12">${ORD.map(([ini, c, n, s, p, st]) => card(`<span class="avatar bs" style="width:44px;height:44px;background:var(--${c});font-size:15px">${ini}</span><div class="col g2 grow"><span class="bs" style="font-size:15px">${n}</span><span class="cap muted" style="font-weight:400">${s}</span>${chip(st, ordStCol[st], 's', 'style="align-self:flex-start"')}</div><span class="bs" style="font-size:15px">${F.rp(p)}</span>`, { row: true, go: 'm13', attrs: `data-ord="${ordGroup(st)}"`, cls: ordGroup(st) === 'Perlu dikemas' ? '' : 'hidden', style: 'align-items:center;padding:14px 16px' })).join('')}</div>
      <div class="row g6 cap muted" style="font-weight:400">${icon('ticket', 16)} Pesanan tiket cheki ada di menu Event.</div>`,
    onSelect: (g, t, root) => { if (g === 'os') root.querySelectorAll('[data-ord]').forEach((r) => r.classList.toggle('hidden', r.dataset.ord !== t.dataset.f)); },
  });

  /* ---------- M13 Input Resi ---------- */
  F.screen('m13', {
    title: 'M13 Input Resi', group: 'mgr',
    body: () => `
      ${top('Input resi')}
      ${card(`<span class="avatar bs" style="width:44px;height:44px;background:var(--blue);font-size:15px">RP</span><div class="col g0 grow"><span class="bs" style="font-size:15px">Raka P.</span><span class="cap muted" style="font-weight:400">#FV-2611-0042 · Photocard ×2</span></div>${chip('Siap kirim', 'blue', 's')}`, { row: true, style: 'align-items:center' })}
      ${card(`${icon('pin', 20)}<span class="cap">Jl. Kemang Raya No. 12, Jakarta Selatan 12730</span>`, { row: true, bg: 'cream', style: 'align-items:center;padding:14px 16px' })}
      ${fld('Kurir', '', { ph: 'JNE Reguler' })}
      <div class="row g10" style="align-items:flex-end"><div class="grow">${fld('Nomor resi', '', { ph: 'JN0012345678' })}</div><span class="tap" data-toast="Memindai barcode resi" style="margin-bottom:0">${cic('scan', 'yellow', 52, 22)}</span></div>
      ${note('Pembeli otomatis mendapat notifikasi beserta nomor resi setelah kamu menyimpan.', 'mint', 'bell')}`,
    bottom: () => bottom(btn('Simpan & kirim', { go: 'm12', full: true, toast: 'Resi tersimpan · pembeli diberi tahu' })),
  });

  /* =========================================================
     8 · DASBOR, PENCAIRAN, NOTIFIKASI & TIM
     ========================================================= */
  const evBar = (n, s, pct, go) => `<div class="col g6 tap" data-go="${go}"><div class="row between"><span class="bs" style="font-size:15px">${n}</span><span class="cap muted" style="font-weight:400">${s}</span></div>${progress(pct)}</div>`;
  F.screen('m14', {
    title: 'M14 Dasbor', group: 'mgr', nav: 'mgr', active: 'Dasbor',
    body: () => `
      <div class="row between">${head('Dasbor')}${ib('switch', { go: 'f04' })}</div>
      ${card(`<span class="cap" style="color:var(--yellow);font-weight:400">Total penjualan · November</span><span class="h1" style="font-size:26px">Rp22.400.000</span><span class="cap" style="font-weight:400">+18% dari Oktober</span>`, { bg: 'ink', style: 'gap:4px;padding:20px 16px' })}
      <div class="row g10">${card(`<div class="row between"><span class="cap" style="font-weight:400">Tiket cheki</span>${icon('ticket', 18)}</div><span class="h2">Rp10,0 jt</span><span class="cap" style="font-weight:400">268 tiket · 2 event</span>`, { bg: 'blue', style: 'flex:1;border:0;gap:2px' })}${card(`<div class="row between"><span class="cap" style="font-weight:400">Merch</span>${icon('bag', 18)}</div><span class="h2">Rp12,4 jt</span><span class="cap" style="font-weight:400">230 item · 3 produk</span>`, { bg: 'pink', style: 'flex:1;border:0;gap:2px' })}</div>
      ${card(`<div class="row between"><span class="lab muted">Per event · <span style="text-transform:none;letter-spacing:.4px;font-weight:600">ketuk untuk rekap</span></span><span class="cap tap" data-go="m4">Lihat semua</span></div>
        ${evBar('Weekend Stage · 29 Nov', '176/200 · Rp6,5 jt', 0.88, 'm9')}${evBar('Weekend Stage Day 2 · 30 Nov', '92/200 · Rp3,5 jt', 0.46, 'm9')}`, { style: 'gap:14px' })}
      ${card(`<span class="lab muted">Merch terlaris</span>${dl('Photocard Set Vol.2', '188 terjual')}${dl('T-shirt Tour 2026', '42 terjual')}`, { style: 'gap:10px' })}
      ${listItem('wallet', 'mint', 'Pencairan dana', 'Saldo siap dicairkan Rp8.150.000', { go: 'm15' })}`,
  });

  F.screen('m15', {
    title: 'M15 Pencairan Dana', group: 'mgr',
    body: () => `
      ${top('Pencairan dana', 'help', { rightToast: 'Dana bisa dicairkan setiap hari kerja' })}
      ${card(`<span class="cap" style="color:var(--yellow);font-weight:400">Saldo siap dicairkan</span><span class="display" data-bal>Rp8.150.000</span><span class="cap" style="font-weight:400">Ke BCA ••4521 a.n. PT Amai Kreasi</span>`, { bg: 'ink', style: 'gap:4px;padding:20px 16px' })}
      ${card(`<span class="lab muted">Rincian November</span>${dl('Tiket cheki (2 event)', 'Rp10.000.000')}${dl('Merch', 'Rp12.400.000')}${dl('Biaya layanan FAVO (2%)', '−Rp448.000', 'bs', 'danger')}${dl('Sudah dicairkan', '−Rp13.802.000', 'bs', 'muted')}<div class="hr"></div>${dl('Saldo tersedia', 'Rp8.150.000', 'h3')}`, { style: 'gap:10px' })}
      ${card(`<span class="lab muted">Riwayat</span><div class="col g10" data-hist>${dl('20 Nov · berhasil', 'Rp7.500.000')}${dl('13 Nov · berhasil', 'Rp6.302.000')}</div>`, { style: 'gap:10px' })}`,
    bottom: () => bottom(bbRow(btn('Unduh rekap', { type: 'secondary', toast: 'Rekap pencairan diunduh' }) + btn('Cairkan dana', { grow: true, attrs: 'data-cash' }))),
    mount: (root) => root.querySelector('[data-cash]').addEventListener('click', (e) => {
      const b = e.currentTarget; if (b.disabled) return;
      root.querySelector('[data-hist]').insertAdjacentHTML('afterbegin', dl('27 Nov · diproses', 'Rp8.150.000'));
      root.querySelector('[data-bal]').textContent = 'Rp0'; b.disabled = true; F.toast('Pencairan Rp8.150.000 diproses · masuk 1×24 jam');
    }),
  });

  /* ---------- M16 Notifikasi Pengelola ---------- */
  const NOTIF = [['bag', 'mint', 'Pesanan baru', 'Nadia S. membeli Photocard Set Vol.2 ×2', '2 mnt', 'm12', 'Pesanan'], ['alert', 'pink', 'Stok hampir habis', 'T-shirt Tour 2026 ukuran XL tinggal 3', '15 mnt', 'm10', 'Pesanan'], ['ticket', 'yellow', 'Cheki Lissa hampir penuh', '48/50 tiket terjual untuk Weekend Stage', '1 j', 'm6', 'Event'], ['calendar', 'blue', 'Besok: Weekend Stage', 'Check-in booth dibuka 13.15 · 176 tiket terjual', '3 j', 'm7', 'Event'], ['megaphone', 'yellow', 'Promosi disetujui', 'Banner Shop tayang 27–28 Nov', '5 j', 'm10c', 'Akun'], ['shield', 'pink', 'Komentar dilaporkan', '2 laporan baru di postingan “Latihan…”', '8 j', 'm1b', 'Akun'], ['verified', 'mint', 'Pendaftaran disetujui', 'Amai Monogatari kini pengelola terverifikasi', 'Kemarin', 'r3', 'Akun']];
  F.screen('m16', {
    title: 'M16 Notifikasi Pengelola', group: 'mgr',
    body: () => `
      ${top('Notifikasi', 'filter', { rightToast: 'Atur notifikasi' })}
      <div class="row g6">${['Semua', 'Pesanan', 'Event', 'Akun'].map((l, i) => chip(l, i ? 'white' : 'ink', 's', `data-group="nf" data-f="${l}"`)).join('')}</div>
      ${NOTIF.map(([i, c, t, s, tm, go, k]) => card(`${cic(i, c, 40, 20)}<div class="col g0 grow"><div class="row between g6"><span class="bs" style="font-size:15px">${t}</span><span class="cap muted" style="font-weight:400">${tm}</span></div><span class="cap muted ellipsis" style="font-weight:400">${s}</span></div>`, { row: true, go, attrs: `data-nk="${k}"`, style: 'align-items:center;padding:12px 14px' })).join('')}`,
    onSelect: (g, t, root) => { if (g === 'nf') root.querySelectorAll('[data-nk]').forEach((n) => n.classList.toggle('hidden', t.dataset.f !== 'Semua' && n.dataset.nk !== t.dataset.f)); },
  });

  /* ---------- M17 Tim & Staf ---------- */
  const STAFF = { arya: ['Arya', '@arya.tm', 'mint', 'Staf sejak Sep 2026'], dewi: ['Dewi', '@dewi.k', 'blue', 'Staf sejak Okt 2026'], bayu: ['Bayu', '@bayu', 'cream', 'Undangan terkirim 25 Nov'] };
  let remKey = 'arya';
  const staffRow = (key, n, h, c, badge, more) => `<div class="row g12" data-staff="${key}" style="padding:10px 0;border-top:1px solid var(--line)">${avatar(c, 40)}<div class="col g0 grow"><span class="bs" style="font-size:15px">${n}</span><span class="cap muted" style="font-weight:400">${h}</span></div>${badge}${more ? `<span class="tap" data-sheet="remove" data-who="${key}">${icon('more', 20)}</span>` : ''}</div>`;
  const m17Sheets = {
    remove: () => {
      const [n, h, c, since] = STAFF[remKey] || STAFF.arya;
      return F.sheet(`
      <div class="row g12">${avatar(c, 40)}<div class="col g0"><span class="bs" style="font-size:15px">${n}</span><span class="cap muted" style="font-weight:400">${h} · ${since}</span></div></div>
      <div class="hr"></div>
      <div class="row top g12 tap" data-remove style="padding:4px 0">${cic('x', 'pink', 40, 18, 'var(--danger)')}<div class="col g0"><span class="bs danger">Hapus dari tim</span><span class="cap muted" style="font-weight:400">${n} tidak bisa lagi masuk mode pengelola Amai Monogatari. Riwayat pindaiannya tetap tersimpan.</span></div></div>`);
    },
    invite: () => F.sheet(`
      <div class="h3">Undang staf</div>
      <div class="cap muted" style="font-weight:400">Staf memakai akun FAVO miliknya sendiri. Masukkan username akunnya.</div>
      <div class="field"><label>Username FAVO</label><input class="in" data-uname placeholder="@username"/></div>
      ${btn('Kirim undangan', { full: true, attrs: 'data-invite' })}`),
  };
  const m17Mount = (root) => {
    root.addEventListener('click', (e) => {
      const w = e.target.closest('[data-who]'); if (w) remKey = w.dataset.who;
      if (e.target.closest('[data-remove]')) {
        const row = root.querySelector(`[data-staff="${remKey}"]`); const n = (STAFF[remKey] || ['Staf'])[0];
        if (row) row.remove(); F.closeSheet(); F.toast(`${n} dihapus dari tim`);
      }
      if (e.target.closest('[data-invite]')) {
        let u = (root.querySelector('[data-uname]').value || '').trim(); if (!u) { F.toast('Isi username dulu'); return; }
        if (u[0] !== '@') u = '@' + u; const key = 'u' + Date.now(); STAFF[key] = [u.slice(1), u, 'yellow', 'Undangan terkirim hari ini'];
        root.querySelector('[data-stafflist]').insertAdjacentHTML('beforeend', staffRow(key, u.slice(1), u, 'yellow', chip('Undangan terkirim', 'white', 's'), true));
        F.closeSheet(); F.toast(`Undangan terkirim ke ${u}`);
      }
    });
  };
  F.screen('m17', {
    title: 'M17 Tim & Staf', group: 'mgr',
    body: () => `
      ${top('Tim & staf', 'plus', { rightSheet: 'invite' })}
      <div class="body muted">Admin utama bisa mengundang staf. Staf memakai akun FAVO miliknya sendiri, lalu beralih ke mode pengelola Amai Monogatari.</div>
      ${card(`<div data-stafflist>${staffRow('rina', 'Rina Wulandari', '@rinaw', 'pink', chip('Admin utama', 'yellow', 's'), false).replace('border-top:1px solid var(--line)', '')}${staffRow('arya', 'Arya', '@arya.tm', 'mint', chip('Staf', 'mint', 's'), true)}${staffRow('dewi', 'Dewi', '@dewi.k', 'blue', chip('Staf', 'blue', 's'), true)}${staffRow('bayu', 'Bayu', '@bayu', 'cream', chip('Undangan terkirim', 'white', 's'), true)}</div>`, { style: 'padding:4px 16px' })}
      ${lab('Hak akses staf (sama untuk semua staf)')}
      ${card(`${['Event, antrean & pindai tiket', 'Shop & pesanan merch', 'Profil, status & channel'].map((t) => `<div class="row g10">${cic('check', 'mint', 24, 14)}<span class="body">${t}</span></div>`).join('')}<div class="row g10">${cic('lock', 'cream', 24, 14)}<span class="body grow">Dasbor & pencairan dana</span><span class="cap muted" style="font-weight:400">Admin utama</span></div>`, { style: 'gap:10px' })}
      ${note('Setiap pindaian & perubahan tercatat atas nama staf. Admin utama bisa menghapus staf dari menu ⋯ di samping namanya.', 'blue', 'shield')}`,
    bottom: () => bottom(btn('Undang staf', { full: true, sheet: 'invite' })),
    sheets: m17Sheets,
    mount: m17Mount,
  });
  F.screen('m17b', { ...F.screens.m17, title: 'M17b Hapus staf', mount: (root) => { m17Mount(root); remKey = 'arya'; setTimeout(() => F.openSheet('remove'), 50); } });
})();
