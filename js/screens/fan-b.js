/* =========================================================
   PENGGEMAR · Bagian B
   3 · Pesanan, Tiket & Antrean  |  4 · Profil Idol, Komunitas & Profil Penggemar
   ========================================================= */
(function () {
  const F = window.FAVO, D = F.data;
  const { icon, mascot, avatar, art, chip, btn, ib, cic, top, sh, card, input, toggle, toggleRow, note, dl, bottom, bbRow, stepper, qr } = F;

  /* ---------- helper lokal ---------- */
  const stars = (n = 0, size = 34, attr = 'data-stars') => `<div class="row g10" ${attr} style="justify-content:center">${[1, 2, 3, 4, 5].map((i) => `<span class="tap" data-star="${i}">${starSvg(i <= n, size)}</span>`).join('')}</div>`;
  const starSvg = (on, size) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${on ? 'var(--yellow)' : 'none'}" stroke="#111" stroke-width="1.6" stroke-linejoin="round"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>`;
  const LABELS = ['', 'Kurang', 'Biasa saja', 'Cukup baik', 'Bagus banget!', 'Sempurna!'];
  const mountStars = (root) => {
    root.querySelectorAll('[data-stars]').forEach((wrap) => {
      wrap.querySelectorAll('[data-star]').forEach((s) => s.addEventListener('click', () => {
        const n = +s.dataset.star;
        wrap.querySelectorAll('[data-star]').forEach((x) => (x.innerHTML = starSvg(+x.dataset.star <= n, +x.querySelector('svg').getAttribute('width'))));
        const lab = wrap.parentElement.querySelector('[data-star-label]'); if (lab) lab.textContent = LABELS[n];
      }));
    });
  };
  const pad = (n) => String(n).padStart(2, '0');
  const fmt = (s) => pad(Math.floor(s / 60)) + ':' + pad(s % 60);
  /* hitung mundur live, mengembalikan fungsi cleanup */
  const countdown = (root, sel, start) => {
    let s = start; const els = root.querySelectorAll(sel);
    const id = setInterval(() => { s = s > 0 ? s - 1 : start; els.forEach((e) => (e.textContent = fmt(s))); }, 1000);
    return () => clearInterval(id);
  };
  const h1row = (title, right) => `<div class="row between" style="margin-top:8px"><div class="h1">${title}</div>${right || ''}</div>`;
  const thumb = (bg, size = 44, r = 12) => art(bg, size, size, Math.round(size * 0.62), 'cream', r);
  const stepRow = (title, sub, rightTxt, done, active, last) => `
    <div class="row top g12" style="position:relative">
      <div style="position:relative;width:16px;flex:none;align-self:stretch;display:flex;justify-content:center">
        <span style="width:${active ? 16 : 14}px;height:${active ? 16 : 14}px;border-radius:50%;margin-top:4px;position:relative;z-index:1;background:${done ? (active ? 'var(--yellow)' : 'var(--ink)') : 'var(--white)'};border:${done ? '2px solid var(--ink)' : '1.5px solid var(--line)'}"></span>
        ${last ? '' : `<span style="position:absolute;top:12px;bottom:-14px;width:2px;background:${done || active ? 'var(--ink)' : 'var(--line)'}"></span>`}
      </div>
      <div class="col g0 grow" style="padding-bottom:14px"><div class="row between"><span class="bs ${done ? '' : 'muted'}">${title}</span><span class="cap muted">${rightTxt}</span></div><span class="cap muted">${sub}</span></div>
    </div>`;

  /* =========================================================
     3 · PESANAN, TIKET & ANTREAN
     ========================================================= */

  /* ---------- 18 Pesanan Saya ---------- */
  const order = (o) => card(`
    <div class="row between"><div class="row g10">${avatar(o.gc, 22)}<span class="bs">${o.group}</span></div>${chip(o.status, o.sc, 's')}</div>
    <div class="row g12">${thumb(o.bg, 52)}<div class="col g0 grow"><span class="h3">${o.title}</span><span class="cap muted">${o.sub}</span></div></div>
    <div class="row between"><span class="h3">${o.price}</span>${btn(o.cta, { sm: true, type: o.ctaType || 'primary', go: o.go, toast: o.toast })}</div>`, { attrs: `data-status="${o.key}"`, bg: o.cardBg, style: o.cardBg ? 'border:0' : '' });
  F.screen('f18', {
    title: '18 Pesanan Saya', group: 'fan', nav: 'fan', active: 'Pesanan',
    body: () => `
      ${h1row('Pesanan saya', ib('search', { toast: 'Cari pesanan' }))}
      <div class="hscroll" style="gap:8px">${['Semua', 'Belum bayar', 'Diproses', 'Siap diambil', 'Dikirim', 'Selesai'].map((l, i) => chip(l, i ? 'white' : 'ink', 'm', `data-group="st" data-key="${l}"`)).join('')}</div>
      ${order({ key: 'Siap diambil', group: 'Amai Monogatari', gc: 'pink', status: 'Siap diambil', sc: 'white', bg: 'yellow', title: 'Photocard Set + T-shirt', sub: '3 barang · ambil di Booth B3, Sab 29 Nov', price: 'Rp320.000', cta: 'Detail', go: 'f19b', cardBg: 'mint' })}
      ${order({ key: 'Dikirim', group: 'Amai Monogatari', gc: 'pink', status: 'Dikirim', sc: 'blue', bg: 'pink', title: 'Photocard Set Vol.2', sub: '2 barang · resi JN0012345678', price: 'Rp170.000', cta: 'Lacak', go: 'f19' })}
      ${order({ key: 'Diproses', group: 'Yume Palette', gc: 'mint', status: 'Diproses', sc: 'yellow', bg: 'mint', title: 'Light Stick v2', sub: 'PO ditutup 30 Nov · kirim Jan 2027', price: 'Rp268.000', cta: 'Detail', go: 'f20' })}
      ${order({ key: 'Belum bayar', group: 'Amai Monogatari', gc: 'pink', status: 'Belum bayar', sc: 'pink', bg: 'yellow', title: 'T-shirt Tour 2026', sub: 'Bayar sebelum 20.12 WIB', price: 'Rp175.000', cta: 'Bayar', ctaType: 'yellow', go: 'f13' })}
      ${order({ key: 'Selesai', group: 'Reality Club', gc: 'blue', status: 'Dana dikembalikan', sc: 'mint', bg: 'blue', title: 'Vinyl “Senja Kala”', sub: 'PO dibatalkan grup · refund otomatis', price: 'Rp320.000', cta: 'Lihat', go: 'f24a' })}
      <div class="col g6 hidden" data-empty style="align-items:center;padding:24px 0">${mascot('cream', 64)}<span class="cap muted">Belum ada pesanan di status ini</span></div>`,
    onSelect: (g, t, root) => {
      const k = t.dataset.key; let n = 0;
      root.querySelectorAll('[data-status]').forEach((c) => { const show = k === 'Semua' || c.dataset.status === k; c.classList.toggle('hidden', !show); if (show) n++; });
      root.querySelector('[data-pickup]').classList.toggle('hidden', !(k === 'Semua' || k === 'Diproses'));
      root.querySelector('[data-empty]').classList.toggle('hidden', n > 0);
    },
  });

  /* ---------- 19 Lacak Pesanan ---------- */
  F.screen('f19', {
    title: '19 Lacak Pesanan', group: 'fan',
    body: () => `
      ${top('Lacak pesanan', 'help', { rightToast: 'Pusat bantuan FAVO' })}
      ${card(`${cic('truck', 'white', 48, 24)}<div class="col g0"><span class="h3" style="font-size:17px">Dalam pengiriman</span><span class="cap">Estimasi tiba 26–27 Nov 2026</span></div>`, { row: true, bg: 'blue', style: 'align-items:center;border:0;padding:16px' })}
      ${card(`<div class="col g0 grow"><span class="cap muted">JNE Reguler</span><span class="h3">JN0012345678</span></div>${chip('Salin', 'white', 's', 'data-toast="Nomor resi disalin" style="cursor:pointer"')}`, { row: true, style: 'align-items:center' })}
      ${card(`<div class="col g0">
        ${stepRow('Pesanan diterima', 'Tiba di alamat tujuan', '—', false, false)}
        ${stepRow('Dikirim JNE', 'Paket dibawa kurir dari Jakarta', '25 Nov · 14.10', true, true)}
        ${stepRow('Dikemas oleh Amai Monogatari', 'Resi diunggah otomatis', '25 Nov · 10.02', true)}
        ${stepRow('Pembayaran terverifikasi', 'QRIS · otomatis tanpa bukti transfer', '24 Nov · 19.42', true)}
        ${stepRow('Pesanan dibuat', '#FV-2611-0042', '24 Nov · 19.40', true, false, true)}
      </div>`)}`,
    bottom: () => bottom(bbRow(btn('Tanya grup', { type: 'secondary', toast: 'Membuka chat dengan Amai Monogatari' }) + btn('Pesanan diterima', { grow: true, go: 'f20', toast: 'Pesanan dikonfirmasi diterima' }))),
  });

  /* ---------- 19b QR Ambil Merch di Acara ---------- */
  F.screen('f19b', {
    title: '19b QR Ambil Merch', group: 'fan',
    body: () => `
      ${top('Ambil di acara')}
      ${card(`${icon('package', 20)}<div class="col g0"><span class="bs">Siap diambil</span><span class="cap">${D.event.name} · ${D.event.booth} · ${D.event.ds}</span></div>`, { row: true, bg: 'mint', style: 'align-items:center;border:0;padding:12px 16px' })}
      ${card(`${qr(42, 180)}<span class="h3">#FV-2611-0042</span><span class="cap muted">Tunjukkan ke staf booth untuk dipindai</span>`, { style: 'align-items:center;padding:18px 16px' })}
      ${card(`<span class="bs">Isi pesanan</span>
        <div class="row g12">${thumb('mint', 40)}<div class="col g0"><span class="bs">T-shirt Tour 2026</span><span class="cap muted">1 pcs · ukuran L · Amai Monogatari</span></div></div>
        <div class="row g12">${thumb('pink', 40)}<div class="col g0"><span class="bs">Photocard Set Vol.2</span><span class="cap muted">2 set · Amai Monogatari</span></div></div>`)}
      ${note('QR hanya bisa dipakai sekali. Bisa diwakilkan teman dengan menunjukkan QR ini.', 'blue', 'shield')}`,
  });

  /* ---------- 20 Pesanan Selesai & Ulasan ---------- */
  F.screen('f20', {
    title: '20 Pesanan Selesai & Ulasan', group: 'fan',
    body: () => `
      ${top('Pesanan selesai')}
      ${card(`${cic('check', 'ink', 40, 20, '#fff')}<div class="col g0"><span class="bs">Terima kasih sudah konfirmasi!</span><span class="cap">Dana diteruskan ke pengelola Amai Monogatari.</span></div>`, { row: true, bg: 'mint', style: 'align-items:center;border:0' })}
      <div class="row g12">${thumb('pink', 64, 14)}<div class="col g0"><span class="h3" style="font-size:17px">Photocard Set Vol.2</span><span class="cap muted">Amai Monogatari · 2 barang</span></div></div>
      <div class="col g10" style="align-items:center"><div class="h2">Bagaimana barangnya?</div>${stars(4, 36)}<span class="bs" data-star-label>Bagus banget!</span></div>
      <div class="row wrap g8">${chip('Sesuai deskripsi', 'ink', 'm', 'data-group="tag" data-multi style="cursor:pointer;padding:9px 16px"')}${chip('Packing aman', 'ink', 'm', 'data-group="tag" data-multi style="cursor:pointer;padding:9px 16px"')}${chip('Cepat sampai', 'white', 'm', 'data-group="tag" data-multi style="cursor:pointer;padding:9px 16px"')}${chip('Kartu acak lucu', 'white', 'm', 'data-group="tag" data-multi style="cursor:pointer;padding:9px 16px"')}</div>
      <div class="field"><textarea class="in" style="border:1px solid var(--line);border-radius:20px" placeholder="Ceritakan pengalamanmu (opsional)..."></textarea></div>
      <div class="dashed tap" style="height:56px;color:var(--ink)" data-toast="Membuka kamera">${icon('camera', 20)}<span class="bs">Tambah foto</span></div>`,
    bottom: () => bottom(btn('Kirim ulasan', { full: true, go: 'f18', toast: 'Ulasan terkirim, terima kasih!' })),
    mount: mountStars,
  });

  /* ---------- 20b Ulasan Sesi Cheki ---------- */
  F.screen('f20b', {
    title: '20b Ulasan Sesi Cheki', group: 'fan',
    body: () => `
      ${top('Ulasan sesi cheki')}
      ${card(`${avatar('pink', 44)}<div class="col g0"><span class="bs">Cheki dengan Lissa</span><span class="cap muted">${D.event.name} · 29 Nov · tiket terpakai</span></div>`, { row: true, style: 'align-items:center' })}
      <div class="col g10" style="align-items:center"><div class="h3" style="font-size:17px">Bagaimana sesinya?</div>${stars(0, 30)}</div>
      <div class="lab">Foto cheki (opsional)</div>
      <div class="row top g12">
        <div data-photo class="tap" style="width:140px;height:180px;flex:none">
          <div class="dashed" style="width:100%;height:100%;flex-direction:column;border-radius:6px">${icon('camera', 24)}<span class="cap">Tambah foto</span></div>
        </div>
        <div class="col g10 grow"><span class="cap muted" style="line-height:20px">Opsional. Foto/scan cheki-mu hanya tersimpan kalau kamu menambahkannya di sini.</span><span class="chip white m tap" data-photo-btn style="align-self:flex-start">${icon('camera', 16)}Kamera / galeri</span></div>
      </div>
      <input class="in" style="min-height:48px;border:1px solid var(--line);border-radius:999px;padding:12px 18px;background:var(--white);outline:none" placeholder="Ceritakan momen cheki-mu (opsional)..."/>
      ${card(`${toggleRow('Simpan ke koleksi profil', 'Aktif jika ada foto', true)}${toggleRow('Tampilkan ke publik', 'Bisa diubah kapan saja', false)}`)}`,
    bottom: () => bottom(btn('Kirim ulasan', { full: true, go: 'f25', toast: 'Ulasan cheki tersimpan' })),
    mount: (root) => {
      mountStars(root);
      const fill = () => {
        root.querySelector('[data-photo]').innerHTML = `<div class="polaroid" style="width:100%;height:100%;border-radius:4px;transform:rotate(-2deg)"><div style="flex:1;background:var(--pink);border-radius:2px;display:flex;align-items:center;justify-content:center">${mascot('cream', 70)}</div><span class="cap center" style="font-family:cursive">Lissa ♡ Raka</span></div>`;
        F.toast('Foto cheki ditambahkan');
      };
      root.querySelector('[data-photo]').addEventListener('click', fill);
      root.querySelector('[data-photo-btn]').addEventListener('click', fill);
    },
  });

  /* ---------- 20c Ulasan Acara ---------- */
  F.screen('f20c', {
    title: '20c Ulasan Acara', group: 'fan',
    body: () => `
      ${top('Ulasan acara')}
      ${card(`${thumb('yellow', 44)}<div class="col g0"><span class="bs">Amai Monogatari 3rd Anniversary Live</span><span class="cap muted">Tiket Reguler · terpakai 14 Des</span></div>`, { row: true, style: 'align-items:center' })}
      <div class="col g10" style="align-items:center"><div class="h3" style="font-size:17px">Bagaimana acaranya?</div>${stars(0, 30)}</div>
      <div class="lab">Foto acara (opsional)</div>
      <div class="row g10" data-photos>${art('pink', 100, 100, 60, 'cream', 14)}${art('mint', 100, 100, 60, 'cream', 14)}<div class="dashed tap" data-add style="width:100px;height:100px;flex-direction:column;gap:4px">${icon('camera', 18)}<span class="cap">Tambah</span></div></div>
      <input class="in" style="min-height:48px;border:1px solid var(--line);border-radius:999px;padding:12px 18px;background:var(--white);outline:none" placeholder="Ceritakan pengalamanmu di acara (opsional)..."/>
      ${card(`${toggleRow('Simpan ke koleksi profil', 'Muncul di bagian Event yang dihadiri', true)}${toggleRow('Bagikan ke komunitas grup', 'Foto & ulasan tampil di Komunitas Amai Monogatari', false)}`)}`,
    bottom: () => bottom(btn('Kirim ulasan', { full: true, go: 'f21', toast: 'Ulasan acara terkirim' })),
    mount: (root) => {
      mountStars(root);
      const add = root.querySelector('[data-add]');
      add.addEventListener('click', () => { add.outerHTML = art('blue', 100, 100, 60, 'cream', 14); F.toast('Foto ditambahkan'); });
    },
  });

  /* ---------- 21 Tiket Saya ---------- */
  const tkRow = (bg, ic, title, sub, right) => `<div class="row g12">${ic ? cic(ic, bg, 40, 20) : avatar(bg, 40)}<div class="col g0 grow"><span class="bs" style="font-size:15px">${title}</span><span class="cap muted">${sub}</span></div>${right}</div>`;
  const lihat = (go, label = 'Lihat QR') => chip(label, 'white', 's', `data-go="${go}" style="cursor:pointer;padding:5px 10px"`);
  F.screen('f21', {
    title: '21 Tiket Saya', group: 'fan', nav: 'fan', active: 'Tiket',
    body: () => `
      <div class="h1" style="margin-top:8px">Tiket saya</div>
      <div class="row g8" style="margin-top:-6px">${chip('Aktif (2)', 'ink', 's')}${chip('Riwayat', 'white', 's', 'data-go="f20b" style="cursor:pointer"')}</div>
      ${card(`
        <div class="row between top"><div class="col g0"><span class="h3">${D.event.name} · Amai Monogatari</span><span class="cap muted">${D.event.date} · GOR Bulungan</span></div>${chip('Belum check-in', 'yellow', 's')}</div>
        <div class="hr"></div>
        ${tkRow('pink', '', 'Lissa · 2 tiket', '1 QR untuk semua tiket Lissa', lihat('f22'))}
        ${tkRow('mint', '', 'Velyne · 1 tiket', '1 QR untuk semua tiket Velyne', lihat('f22'))}
        ${btn('Check-in di booth', { full: true, go: 'f22b' })}`)}
      ${card(`
        <div class="row between top"><div class="col g0"><span class="h3">Yume Palette Fest · Amai Monogatari</span><span class="cap muted">Hari ini · Sabuga, Bandung</span></div>${chip('Antre A-024', 'mint', 's')}</div>
        <div class="hr"></div>
        ${tkRow('pink', '', 'Lissa · 1 tiket', '1 QR untuk semua tiket Lissa', chip('Lihat antrean', 'mint', 's', 'data-go="f23" style="cursor:pointer;padding:5px 10px"'))}`)}
      ${card(`
        <div class="row between top"><div class="col g0"><span class="h3">3rd Anniversary Live · Amai Monogatari</span><span class="cap muted">Min, 14 Des · Live house Kemang</span></div>${chip('Tiket masuk', 'blue', 's')}</div>
        <div class="hr"></div>
        ${tkRow('blue', 'ticket', 'Reguler · 1 orang', 'Dipindai di pintu masuk', lihat('f22d'))}`)}
      ${F.listItem('pin', 'mint', 'Denah booth & alur check-in', 'Check-in → antre → QR dipindai → foto', { go: 'f08b' })}`,
  });

  /* ---------- 22 Tiket QR ---------- */
  const QRM = { Lissa: { n: 2, c: 'pink', seed: 11 }, Velyne: { n: 1, c: 'mint', seed: 29 } };
  F.screen('f22', {
    title: '22 Tiket QR', group: 'fan',
    body: () => `
      ${top('Tiket cheki', 'share', { rightToast: 'Tautan tiket disalin' })}
      <div class="row g8">${chip('Lissa · 2 tiket', 'ink', 's', 'data-group="mem" data-m="Lissa" style="cursor:pointer"')}${chip('Velyne · 1 tiket', 'white', 's', 'data-group="mem" data-m="Velyne" style="cursor:pointer"')}</div>
      <div class="card" style="padding:0;gap:0;overflow:hidden">
        <div class="row g12" data-head style="background:var(--pink);padding:16px">${avatar('white', 44, 'pink')}<div class="col g0"><span class="lab" data-lab>Cheki · Lissa</span><span class="h3" style="font-size:17px">${D.event.name}</span><span class="cap" style="font-weight:400">Amai Monogatari</span></div></div>
        <div class="col g10" style="align-items:center;padding:12px 16px 16px">
          <div data-qr>${qr(11, 190)}</div>
          <span class="cap muted" data-code>FV-TK-8842-LISSA</span>
          <div class="row between" style="width:100%;margin-top:6px">
            <div class="col g0"><span class="cap muted" style="font-weight:400">Tanggal</span><span class="bs">29 Nov</span></div>
            <div class="col g0" style="align-items:center"><span class="cap muted" style="font-weight:400">Jumlah</span><span class="bs" data-qty>2 cheki</span></div>
            <div class="col g0" style="align-items:flex-end"><span class="cap muted" style="font-weight:400">Antrean</span><span class="bs">Belum</span></div>
          </div>
        </div>
      </div>
      ${note('QR ini dipindai staf saat giliranmu tiba. Check-in dulu di booth untuk mendapat nomor antrean.', 'yellow', 'qr')}`,
    bottom: () => bottom(btn('Check-in di booth', { full: true, go: 'f22b' })),
    onSelect: (g, t, root) => {
      const m = t.dataset.m, d = QRM[m];
      root.querySelector('[data-head]').style.background = `var(--${d.c})`;
      root.querySelector('[data-head] .avatar').innerHTML = mascot(d.c, 35);
      root.querySelector('[data-lab]').textContent = 'Cheki · ' + m;
      root.querySelector('[data-qr]').innerHTML = qr(d.seed, 190);
      root.querySelector('[data-code]').textContent = 'FV-TK-8842-' + m.toUpperCase();
      root.querySelector('[data-qty]').textContent = d.n + ' cheki';
    },
  });

  /* ---------- 22b Check-in di Booth ---------- */
  F.screen('f22b', {
    title: '22b Check-in di Booth', group: 'fan',
    body: () => `
      ${top('Check-in di booth')}
      <div class="body muted" style="margin-top:-4px">Pindai QR yang ditempel di meja booth Amai Monogatari. Nomor antrean langsung kamu dapat setelah check-in.</div>
      <div class="tap" data-scan style="background:var(--ink);border-radius:24px;height:300px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;position:relative;overflow:hidden">
        <div data-frame style="width:178px;height:178px;border-radius:24px;border:4px dashed var(--yellow);display:flex;align-items:center;justify-content:center;transition:all .3s"></div>
        <span class="cap tw" data-scan-txt style="font-weight:600">Arahkan ke QR booth</span>
      </div>
      <span class="cap tap center" data-scan-link style="text-decoration:underline;margin-top:-6px">Simulasikan pindai</span>
      <div data-ok class="hidden">${card(`${cic('check', 'white', 40, 20)}<div class="col g0"><span class="bs">Check-in berhasil · 13.05</span><span class="cap">Nomor antreanmu A-024 (Lissa)</span></div>`, { row: true, bg: 'mint', style: 'align-items:center;border:0' })}</div>
      ${F.hint('Urutan antrean mengikuti waktu check-in, jadi yang benar-benar datang lebih dulu dilayani lebih dulu.')}`,
    bottom: () => bottom(btn('Lihat antrean', { full: true, go: 'f23' })),
    mount: (root) => {
      const scan = () => {
        const fr = root.querySelector('[data-frame]');
        fr.style.borderStyle = 'solid'; fr.style.borderColor = 'var(--mint)'; fr.innerHTML = icon('check', 64, 'var(--mint)', 3);
        root.querySelector('[data-scan-txt]').textContent = 'QR booth terbaca';
        root.querySelector('[data-ok]').classList.remove('hidden');
        root.querySelector('[data-scan-link]').classList.add('hidden');
      };
      root.querySelector('[data-scan]').addEventListener('click', scan);
      root.querySelector('[data-scan-link]').addEventListener('click', scan);
    },
  });

  /* ---------- 22c Beli OTS di Booth ---------- */
  const SISA = { Lissa: 2, Velyne: 9, Prew: 13, Ai: 0, Debo: 6 };
  const otsSum = (root) => {
    const picks = []; let q = 0;
    root.querySelectorAll('[data-stepper][data-price]').forEach((s) => { const n = +s.querySelector('.val').textContent; if (n) { q += n; picks.push(s.dataset.key); } });
    root.querySelector('[data-otssum]').textContent = q ? `${q} tiket · ${picks.join(', ')} (OTS)` : 'Belum ada tiket dipilih';
    root.querySelector('[data-pay]').disabled = !q;
  };
  F.screen('f22c', {
    title: '22c Beli OTS di Booth', group: 'fan',
    body: () => `
      ${top('Beli tiket di lokasi')}
      ${card(`${cic('qr', 'white', 40, 20)}<div class="col g0"><span class="bs">${D.event.booth} · Amai Monogatari</span><span class="cap" style="font-weight:400">Kamu belum punya tiket cheki di event ini. Beli OTS dan langsung masuk antrean.</span></div>`, { row: true, bg: 'yellow', style: 'align-items:center;border:0' })}
      <div class="lab">Harga OTS · Sisa kuota</div>
      ${card(D.members.map((m, i) => {
        const habis = !SISA[m.name];
        return `${i ? '<div class="hr"></div>' : ''}<div class="row g12" style="${habis ? 'opacity:.55' : ''}">${avatar(m.color, 40)}<div class="col g0 grow"><span class="bs" style="font-size:15px">${m.name}</span><span class="cap" style="font-weight:400">${F.rp(m.ots)} <span class="${habis ? 'danger' : 'muted'}">· ${habis ? 'Habis' : 'Sisa ' + SISA[m.name]}</span></span></div>${habis ? chip('Habis', 'white', 's') : stepper(i === 0 ? 1 : 0, { price: m.ots, key: m.name, max: SISA[m.name] })}</div>`;
      }).join(''), { style: 'gap:10px' })}
      ${F.hint('Harga OTS diatur grup dan bisa lebih tinggi dari PO. Kuota OTS = sisa kuota PO.')}`,
    bottom: () => bottom(`<div class="row between"><span class="body muted" data-otssum>1 tiket · Lissa (OTS)</span><span class="h3" data-total>Rp40.000</span></div>` + btn('Bayar & check-in', { full: true, go: 'f23', toast: 'Pembayaran berhasil · nomor antrean A-025', attrs: 'data-pay' })),
    mount: otsSum, onChange: otsSum,
  });

  /* ---------- 22d Tiket Masuk QR ---------- */
  F.screen('f22d', {
    title: '22d Tiket Masuk QR', group: 'fan',
    body: () => `
      ${top('Tiket masuk', 'share', { rightToast: 'Tautan tiket disalin' })}
      <div class="card" style="padding:0;gap:0;overflow:hidden">
        <div class="row g12" style="background:var(--blue);padding:16px">${cic('ticket', 'white', 44, 22)}<div class="col g0"><span class="lab">Tiket masuk · Reguler</span><span class="h3" style="font-size:17px">3rd Anniversary Live</span><span class="cap" style="font-weight:400">Amai Monogatari · event sendiri</span></div></div>
        <div class="col g10" style="align-items:center;padding:12px 16px 16px">
          ${qr(57, 190)}
          <span class="cap muted">FV-EV-1402-REG-0117</span>
          <div class="row between" style="width:100%;margin-top:6px">
            <div class="col g0"><span class="cap muted" style="font-weight:400">Tanggal</span><span class="bs">14 Des</span></div>
            <div class="col g0" style="align-items:center"><span class="cap muted" style="font-weight:400">Open gate</span><span class="bs">17.00</span></div>
            <div class="col g0" style="align-items:flex-end"><span class="cap muted" style="font-weight:400">Jumlah</span><span class="bs">1 orang</span></div>
          </div>
        </div>
      </div>
      ${note('Tunjukkan QR ini di pintu masuk. Tiket cheki (jika ada) punya QR terpisah per member.', 'blue', 'ticket')}`,
  });

  /* ---------- 23 Antrean Digital ---------- */
  F.screen('f23', {
    title: '23 Antrean Digital', group: 'fan',
    body: () => `
      ${top('Antrean digital', 'bell', { rightToast: 'Notifikasi antrean aktif' })}
      ${card(`<span class="lab" style="color:var(--yellow)">Nomor kamu</span><span style="font-size:60px;line-height:68px;font-weight:800">A-024</span><span class="body">Booth Lissa · check-in 13.05</span>`, { bg: 'ink', go: 'f23b', style: 'align-items:center;gap:4px;padding:24px 16px;border-radius:28px' })}
      <div class="row g12">
        ${card(`<span class="cap" style="font-weight:400">Sedang dipanggil</span><span class="h2">A-019</span>`, { bg: 'yellow', flat: true, cls: 'grow', style: 'gap:2px' })}
        ${card(`<span class="cap" style="font-weight:400">Estimasi giliran</span><span class="h2">±12 mnt</span>`, { bg: 'mint', flat: true, cls: 'grow', style: 'gap:2px' })}
      </div>
      ${card(`<div class="row between"><div class="col g0"><span class="bs">Sesi A-019 berlangsung</span><span class="cap muted" style="font-weight:400">Durasi per cheki 60 detik (diatur grup)</span></div><span class="h1" data-timer>00:42</span></div>
        <div class="progress" style="background:var(--cream)"><i data-bar style="width:70%;background:var(--pink);transition:width 1s linear"></i></div>
        <span class="cap muted" style="font-weight:400">Estimasi giliranmu: 5 orang × ±1 menit + jeda foto</span>`, { style: 'gap:10px' })}
      ${card(`<span class="bs">5 orang lagi sebelum kamu</span><div class="row between">${[19, 20, 21, 22, 23, 24, 25].map((n) => `<span class="cic" style="width:36px;height:36px;font-size:13px;font-weight:700;${n === 19 ? 'background:var(--ink);color:#fff' : n === 24 ? 'background:var(--yellow);border:2px solid var(--ink)' : n === 25 ? 'background:var(--white);border:1px solid var(--line)' : 'background:var(--cream);border:1px solid var(--line)'}">${n}</span>`).join('')}</div>`)}
      ${card(`${cic('bell', 'pink', 36, 18)}<div class="col g0 grow"><span class="bs">Ingatkan saya</span><span class="cap muted" style="font-weight:400">3 nomor sebelum giliranku</span></div>${toggle(true)}`, { row: true, style: 'align-items:center' })}
      ${note('Nomor didapat saat check-in. Tidak perlu berdiri di depan booth; saat giliranmu, tunjukkan QR Lissa ke staf untuk dipindai.', 'blue', 'alert')}`,
    bottom: () => bottom(btn('Tunjukkan tiket QR', { full: true, type: 'secondary', go: 'f22' })),
    mount: (root) => {
      let s = 42; const t = root.querySelector('[data-timer]'), bar = root.querySelector('[data-bar]');
      const id = setInterval(() => { s = s > 0 ? s - 1 : 60; t.textContent = fmt(s); bar.style.width = Math.round((s / 60) * 100) + '%'; }, 1000);
      return () => clearInterval(id);
    },
  });

  /* ---------- 23b Giliranmu Sekarang ---------- */
  F.screen('f23b', {
    title: '23b Giliranmu Sekarang', group: 'fan',
    body: () => `
      ${card(`<span class="lab">Giliranmu sekarang!</span><span style="font-size:34px;line-height:42px;font-weight:800">A-024</span><span class="bs">Datang ke booth Lissa · B3</span>
        <span class="row g6" style="background:var(--white);border-radius:999px;padding:8px 16px;margin-top:6px">${icon('clock', 20)}<span class="h3" style="font-size:17px">Sisa waktu <span data-cd>01:48</span></span></span>`, { bg: 'yellow', flat: true, style: 'align-items:center;gap:6px;padding:28px 16px;margin-top:8px;border-radius:24px' })}
      ${note('Tunjukkan QR Lissa ke staf. Jika belum datang dalam 2 menit, kamu dipindah ke belakang antrean dengan nomor baru, tiket tetap berlaku.', 'pink', 'alert')}`,
    bottom: () => bottom(btn('Aku masih jauh, mundurkan', { full: true, type: 'secondary', go: 'f23', toast: 'Kamu dipindah ke belakang · nomor baru A-041' }) + btn('Tunjukkan QR', { full: true, go: 'f22' })),
    mount: (root) => countdown(root, '[data-cd]', 108),
  });

  /* ---------- 24a Event Dibatalkan · Refund ---------- */
  const tl = (t, s) => `<div class="row g12">${cic('check', 'mint', 28, 14)}<div class="col g0"><span class="bs">${t}</span><span class="cap muted" style="font-weight:400">${s}</span></div></div>`;
  F.screen('f24a', {
    title: '24a Event Dibatalkan · Refund', group: 'fan',
    body: () => `
      ${top('Detail tiket')}
      ${card(`${chip('Event dibatalkan', 'white', 's', 'style="align-self:flex-start"')}<span class="h3" style="font-size:17px">${D.event.name} · Amai Monogatari</span><span class="cap" style="font-weight:400">${D.event.date} · GOR Bulungan. Alasan dari pengelola: venue ditutup karena cuaca buruk.</span>`, { bg: 'pink', flat: true, style: 'gap:6px' })}
      ${card(`<span class="bs">Pengembalian dana</span>${dl('Lissa × 2', 'Rp70.000', 'body')}${dl('Velyne × 1', 'Rp35.000', 'body')}${dl('Biaya layanan', 'Rp3.000', 'body')}<div class="hr"></div>${dl('Masuk ke Saldo FAVO', 'Rp108.000', 'h3', 'success')}`, { style: 'gap:10px' })}
      ${card(`${tl('Event dibatalkan pengelola', 'Kam, 27 Nov · 09.10')}${tl('Tiket otomatis dinonaktifkan', 'QR tidak bisa dipindai lagi')}${tl('Dana masuk Saldo FAVO', 'Kam, 27 Nov · 09.11')}`)}
      ${note('Refund otomatis dan langsung, tanpa perlu mengajukan atau mengirim bukti apa pun.', 'mint', 'check')}`,
    bottom: () => bottom(btn('Lihat Saldo FAVO', { full: true, go: 'f24b' })),
  });

  /* ---------- 24b Saldo FAVO ---------- */
  F.screen('f24b', {
    title: '24b Saldo FAVO', group: 'fan',
    body: () => `
      ${top('Saldo FAVO', 'help', { rightToast: 'Tentang Saldo FAVO' })}
      ${card(`<span class="row g6 cap" style="color:var(--yellow)">${icon('wallet', 16, 'var(--yellow)')}Saldo tersedia</span><span style="font-size:32px;line-height:40px;font-weight:800">Rp73.000</span><span class="cap" style="font-weight:400">Bisa dipakai untuk tiket cheki dan merch dari grup mana pun.</span>`, { bg: 'ink', style: 'gap:4px' })}
      <div class="lab">Riwayat</div>
      ${card(`<div class="row g12">${cic('wallet', 'mint', 36, 18)}<div class="col g0 grow"><span class="bs">Refund · Weekend Stage dibatalkan</span><span class="cap muted" style="font-weight:400">27 Nov</span></div><span class="bs success">+Rp108.000</span></div>
        <div class="hr"></div>
        <div class="row g12">${cic('ticket', 'yellow', 36, 18)}<div class="col g0 grow"><span class="bs">Dipakai · Cheki Yume Palette Fest (Lissa)</span><span class="cap muted" style="font-weight:400">28 Nov</span></div><span class="bs">−Rp35.000</span></div>`, { style: 'gap:14px' })}
      ${note('Saldo hanya berasal dari refund dan tidak bisa diisi ulang. Saldo tidak kedaluwarsa.', 'blue', 'help')}`,
    bottom: () => bottom(btn('Pakai untuk belanja', { full: true, go: 'f07' })),
  });

  /* ---------- 26 Privasi & Data ---------- */
  const tRow = (t, s, on, lock) => `<div class="row between g10"><div class="col g0 grow"><span class="bs" style="${s ? '' : 'font-weight:400'}">${t}</span>${s ? `<span class="cap muted" style="font-weight:400">${s}</span>` : ''}</div>${lock ? `<span class="toggle on" style="opacity:.45;cursor:default"></span>` : toggle(on)}</div>`;
  F.screen('f26', {
    title: '26 Privasi & Data', group: 'fan',
    body: () => `
      ${top('Privasi & data')}
      ${card(`${cic('lock', 'white', 40, 20)}<span class="bs" style="font-size:15px">Kamu yang menentukan data apa yang dilihat pengelola grup.</span>`, { row: true, bg: 'mint', flat: true, style: 'align-items:center' })}
      <div class="lab muted">Dibagikan ke grup saat membeli</div>
      ${card(`${tRow('Nama lengkap', 'Wajib untuk mencocokkan pesanan', true, true)}<div class="hr"></div>${tRow('Nomor HP', 'Hanya jika memilih kirim ke alamat', false)}<div class="hr"></div>${tRow('Alamat', 'Hanya untuk pesanan yang dikirim', true)}<div class="hr"></div>${tRow('Username di komentar', 'Tampil saat berkomentar di postingan idol', true)}`)}
      <div class="lab muted">Pemberitahuan</div>
      ${card(`${tRow('Story & postingan idol yang diikuti', '', true)}<div class="hr"></div>${tRow('Pengingat tenggat PO', '', true)}`)}
      ${btn('Unduh data saya', { type: 'secondary', full: true, toast: 'Data akan dikirim ke email kamu' })}
      <div class="bs danger center tap" data-sheet="del">Hapus akun</div>`,
    sheets: {
      del: () => F.sheet(`<div class="h3">Hapus akun?</div><div class="body muted">Semua data, tiket aktif, dan Saldo FAVO akan dihapus permanen. Tindakan ini tidak bisa dibatalkan.</div><div class="bb-row">${btn('Batal', { type: 'secondary', close: true, grow: true })}${btn('Hapus akun', { type: 'danger', grow: true, close: true, toast: 'Permintaan hapus akun dikirim' })}</div>`),
    },
  });

  /* ---------- E2 Tiket Kosong ---------- */
  F.screen('fe2', {
    title: 'E2 Tiket Kosong', group: 'fan', nav: 'fan', active: 'Tiket',
    body: () => `
      <div class="h1" style="margin-top:8px">Tiket saya</div>
      <div class="row g8" style="margin-top:-6px">${chip('Aktif (0)', 'ink', 's')}${chip('Riwayat', 'white', 's', 'data-go="f20b" style="cursor:pointer"')}</div>
      <div class="col g10" style="align-items:center;text-align:center;margin-top:80px">${mascot('pink', 110)}<div class="h2" style="margin-top:8px">Belum ada tiket cheki</div><div class="body muted">Tiket yang kamu beli di Shop akan muncul di sini, lengkap dengan QR per member.</div></div>
      ${btn('Lihat cheki & acara', { full: true, go: 'f08' })}`,
  });

  /* =========================================================
     4 · PROFIL IDOL, KOMUNITAS & PROFIL PENGGEMAR
     ========================================================= */

  /* ---------- 09a Profil Idol ---------- */
  const SOC = ['instagram', 'xlogo', 'facebook', 'youtube', 'tiktok', 'link'];
  const idolTabs = (on) => `<div class="tabs spread">${[['Postingan', 'f09a'], ['Foto', 'f09b'], ['Jadwal', 'f09c'], ['Shop', 'f09d']].map(([l, go]) => `<span class="tb ${l === on ? 'on' : ''}" ${l === on ? '' : `data-go="${go}"`} style="padding-left:6px;padding-right:6px">${l}</span>`).join('')}</div>`;
  const idolPost = (o) => card(`
    ${o.pinned ? `<span class="row g6 cap muted" style="font-weight:700;margin-bottom:-4px">${icon('pinned', 14)}Disematkan</span>` : ''}
    <div class="row g10">${avatar(o.c, 36)}<div class="col g0 grow"><span class="row g6 bs">${o.name}${icon('verified', 16)}</span><span class="cap muted" style="font-weight:400">${o.time}</span></div><span class="tap" data-sheet="report">${icon('more', 22, 'var(--muted)')}</span></div>
    <div class="body">${o.text}</div>
    <div style="display:grid;grid-template-columns:2fr 1fr;grid-template-rows:100px 100px;gap:6px">
      <div style="grid-row:span 2">${art(o.a, '100%', 206, 90, 'cream', 14)}</div>${art(o.b, '100%', 100, 50, 'cream', 14)}${art(o.d, '100%', 100, 50, 'cream', 14)}
    </div>
    <div class="row g16"><span class="row g6 cap tap" data-like>${icon('heart', 20)}<span>2,4 rb</span></span><span class="row g6 cap tap" data-toast="Komentar dibuka">${icon('message', 20)}128</span></div>`);
  const fmtT = (s) => Math.floor(s / 60) + ':' + pad(s % 60);
  const VG = () => { const n = (F.store && F.store.s.viewGroup) || D.group.name; const g = F.store ? F.store.group(n) : D.groups[0]; return { name: n, color: g.color, type: g.type }; };
  F.screen('f09a', {
    title: '09a Profil Idol', group: 'fan',
    raw: () => { const G = VG(); const fol = F.store ? F.store.isFollowing(G.name) : true; return `
      <div class="content nopad" style="gap:0">
        <div style="background:var(--${G.color});height:190px;position:relative;flex:none">
          ${F.statusbar()}
          <div class="row between" style="padding:0 20px;position:relative;z-index:2">${ib('arrow-left', { back: true })}${ib('share', { toast: 'Tautan profil disalin' })}</div>
          <div style="position:absolute;left:52px;top:58px">${mascot('cream', 70)}</div>
          <div style="position:absolute;left:182px;top:118px">${mascot('mint', 34)}</div>
          <div style="position:absolute;right:52px;top:92px">${mascot('yellow', 54)}</div>
          <span class="avatar" style="position:absolute;left:20px;bottom:-46px;width:96px;height:96px;background:var(--${G.color});border:5px solid var(--cream)">${mascot('cream', 60)}</span>
        </div>
        <div class="col g16" style="padding:58px 20px 24px">
          <div class="col g2">
            <div class="row g6"><span class="h1">${G.name}</span>${icon('verified', 22)}</div>
            <span class="cap muted" style="font-weight:400">${G.type} · Jakarta${G.type === 'Idol Group' ? ' · ' + (((D.groups.find((x) => x.name === G.name) || {}).members || []).length || 5) + ' member' : ''}</span>
            <span class="body"><b>${(F.FOLLOWERS && F.FOLLOWERS[G.name]) || D.group.followers}</b> <span class="muted">pengikut</span> · <b>${G.name === D.group.name ? D.group.posts : 148}</b> <span class="muted">postingan</span></span>
          </div>
          <div class="row g10">${fol ? `<button class="btn secondary sm" data-sheet="follow" style="flex:1;min-height:46px">${icon('check', 18)}Mengikuti${icon('chevron-down', 18)}</button>` : `<button class="btn primary sm" data-follow-now style="flex:1;min-height:46px">${icon('plus', 18)}Ikuti</button>`}${F.ib('bell', { attrs: 'data-bell' })}</div>
          <div class="row g10">
            ${card(`${cic('megaphone', 'pink', 36, 18)}<div class="col g0"><span class="bs">Channel</span><span class="cap muted" style="font-weight:400">3,4 rb anggota</span></div>`, { row: true, go: 'f27', cls: 'grow', style: 'align-items:center;padding:12px;gap:10px' })}
            ${card(`${cic('users', 'mint', 36, 18)}<div class="col g0"><span class="bs">Komunitas</span><span class="cap muted" style="font-weight:400">1,2 rb anggota</span></div>`, { row: true, go: 'f09f', cls: 'grow', style: 'align-items:center;padding:12px;gap:10px' })}
          </div>
          ${card(`<span class="lab muted">Tentang</span><span class="body">${G.type === 'Penyanyi' ? 'Penyanyi asal Jakarta. Ikuti untuk kabar rilis lagu, jadwal manggung, dan merchandise resmi.' : G.type === 'Band' ? 'Band asal Jakarta. Ikuti untuk kabar rilis, jadwal tur, dan merchandise resmi.' : G.name === D.group.name ? 'Idol group asal Jakarta yang lahir dari panggung kecil di akhir pekan. Kami tampil setiap Sabtu dan Minggu, dan selalu menunggu kalian di sesi cheki!' : 'Idol group asal Jakarta. Ikuti untuk kabar tampil, sesi cheki, dan merchandise resmi.'}</span><div class="row g10">${SOC.map((s) => F.ib(s, { size: 18, toast: 'Membuka tautan', attrs: 'style="width:40px;height:40px"' })).join('')}</div>`)}
          ${card(`
            <div class="row between"><span class="lab muted">Karya</span><span class="chip ink s"><i style="width:8px;height:8px;border-radius:50%;background:#1DB954;display:block"></i>Spotify</span></div>
            <div class="row g12">${thumb('pink', 64, 14)}<div class="col g2 grow"><span class="bs">Hanabira</span><span class="cap muted" style="font-weight:400">${G.name} · Single 2025</span><div class="progress" style="height:4px;background:var(--line)"><i data-prog style="width:20%"></i></div><div class="row between cap muted" style="font-weight:400"><span data-cur>0:42</span><span>3:28</span></div></div><button class="cic" data-play style="width:44px;height:44px;background:var(--yellow)">${icon('pause', 20)}</button></div>
            <div class="hr"></div>
            <div class="row g12">${thumb('mint', 36, 10)}<div class="col g0 grow"><span class="bs">Kirameki Days</span><span class="cap muted" style="font-weight:400">Single · 2024</span></div><span class="cic tap" data-toast="Memutar pratinjau" style="width:32px;height:32px;background:var(--cream)">${icon('play', 14)}</span></div>
            <div class="row g12">${thumb('blue', 36, 10)}<div class="col g0 grow"><span class="bs">Weekend Stage (Live)</span><span class="cap muted" style="font-weight:400">EP · 2024</span></div><span class="cic tap" data-toast="Memutar pratinjau" style="width:32px;height:32px;background:var(--cream)">${icon('play', 14)}</span></div>
            <span class="row g6 bs tap" data-toast="Membuka Spotify" style="justify-content:center">Buka di Spotify ${icon('link', 16)}</span>
            <span class="cap muted" style="font-weight:400">Pratinjau 30 detik bisa diputar langsung. Lagu penuh dibuka di Spotify/YouTube.</span>`)}
          ${G.type !== 'Idol Group' ? '' : G.name !== D.group.name ? card(`<div class="row between"><span class="h3">Member (${((D.groups.find((x) => x.name === G.name) || {}).members || []).length})</span></div>${(((D.groups.find((x) => x.name === G.name) || {}).members) || []).map((n, i) => `<div class="row g12">${avatar(['pink', 'mint', 'blue', 'yellow'][i % 4], 40)}<div class="col g0 grow"><span class="bs">${n}</span><span class="cap muted" style="font-weight:400">Member</span></div></div>`).join('')}`) : card(`<div class="row between"><span class="h3">Member (${D.members.length})</span><span class="cap muted tap" data-toast="Menampilkan semua member">Lihat semua</span></div>
            ${D.members.map((m) => `<div class="col g6" data-mem><div class="row g12 tap">${avatar(m.color, 40)}<div class="col g0 grow"><span class="bs">${m.name}</span><span class="cap muted" style="font-weight:400">${m.role}</span></div><span data-chev style="transition:transform .2s">${icon('chevron-down', 20)}</span></div><div class="cap muted hidden" data-more style="padding-left:52px;font-weight:400">Cheki PO ${F.rp(m.po)} · OTS ${F.rp(m.ots)}</div></div>`).join('')}`)}
          ${idolTabs('Postingan')}
          ${G.name !== D.group.name ? idolPost({ pinned: true, name: G.name, c: G.color, time: '26 Nov', text: 'Terima kasih sudah mengikuti! Jadwal dan merchandise terbaru selalu kami umumkan di sini dan di Channel.', a: G.color, b: 'yellow', d: 'blue' }) : `${(() => { const pn = F.store && F.store.s.pinned !== undefined ? F.store.s.pinned : 'g'; const P = { g: { name: 'Amai Monogatari', c: 'pink', time: '27 Nov', text: 'Weekend Stage 29 Nov! Pemesanan tiket cheki sudah dibuka di Shop. Batas 5 tiket per orang ya~', a: 'blue', b: 'yellow', d: 'pink' }, l: { name: 'Lissa', c: 'pink', time: '23 Nov, 23.52', text: 'Pulang latihan, makan, tidur sebentar, terus bangun lagi. Sampai ketemu Sabtu ya!', a: 'pink', b: 'yellow', d: 'mint' } }; const order = pn ? [pn].concat(['g', 'l'].filter((k) => k !== pn)) : ['g', 'l']; return order.map((k) => idolPost(Object.assign({ pinned: k === pn }, P[k]))).join(''); })()}
          ${idolPost({ name: 'Velyne', c: 'mint', time: '23 Nov, 20.10', text: 'Kostum baru untuk Weekend Stage sudah jadi~', a: 'blue', b: 'pink', d: 'yellow' })}`}
        </div>
      </div>`; },
    mount: (root) => {
      const fn = root.querySelector('[data-follow-now]'); if (fn) fn.addEventListener('click', () => { const n = VG().name; F.store.toggleFollow(n); F.toast('Kamu mengikuti ' + n); F.go('f09a', true); });
      let cur = 42, playing = true; const DUR = 208;
      const prog = root.querySelector('[data-prog]'), curEl = root.querySelector('[data-cur]'), play = root.querySelector('[data-play]');
      const draw = () => { prog.style.width = (cur / DUR) * 100 + '%'; curEl.textContent = fmtT(cur); };
      draw();
      const id = setInterval(() => { if (!playing) return; cur = cur >= DUR ? 0 : cur + 1; draw(); }, 1000);
      play.addEventListener('click', () => { playing = !playing; play.innerHTML = icon(playing ? 'pause' : 'play', 20); });
      root.querySelector('[data-bell]').addEventListener('click', (e) => { const b = e.currentTarget; const on = !b.dataset.on; b.dataset.on = on ? '1' : ''; if (!on) delete b.dataset.on; b.style.background = on ? 'var(--yellow)' : ''; F.toast(on ? 'Notifikasi semua postingan aktif' : 'Notifikasi dimatikan'); });
      root.querySelectorAll('[data-mem]').forEach((m) => m.firstElementChild.addEventListener('click', () => { const more = m.querySelector('[data-more]'); const open = more.classList.toggle('hidden'); m.querySelector('[data-chev]').style.transform = open ? '' : 'rotate(180deg)'; }));
      root.querySelectorAll('[data-like]').forEach((l) => l.addEventListener('click', () => { const on = !l.dataset.on; if (on) l.dataset.on = '1'; else delete l.dataset.on; l.innerHTML = icon('heart', 20, on ? 'var(--danger)' : 'currentColor') + `<span>${on ? '2,4 rb' : '2,4 rb'}</span>`; l.querySelector('svg').setAttribute('fill', on ? 'var(--danger)' : 'none'); }));
      return () => clearInterval(id);
    },
    sheets: {
      follow: () => F.sheet(`
        <div class="row g12">${avatar('pink', 48)}<div class="col g0"><span class="h3">Kamu mengikuti ${D.group.name}</span><span class="cap muted" style="font-weight:400">Sejak Mar 2024</span></div></div>
        ${card(`<div class="row g12">${icon('bell', 20)}<span class="body grow">Notifikasi postingan</span>${toggle(true)}</div><div class="hr"></div><div class="row g12">${icon('live', 20)}<span class="body grow">Notifikasi story & live</span>${toggle(true)}</div>`)}
        <button class="btn secondary full" data-close data-toast="Berhenti mengikuti ${D.group.name}" style="border-color:var(--danger);color:var(--danger);justify-content:flex-start">${icon('logout', 20)}Berhenti mengikuti</button>`),
      report: () => reportSheet('Laporkan postingan'),
    },
  });
  const reportSheet = (title) => F.sheet(`
    <div class="h3">${title}</div>
    <div class="cap muted">Laporan bersifat anonim dan ditinjau pengelola grup serta admin FAVO.</div>
    ${['Menanyakan data pribadi member', 'Pelecehan atau konten seksual', 'Ujaran kebencian', 'Spam / penipuan'].map((l, i) => `<div class="row g12 tap" data-radio-card style="padding:6px 0">${F.radio(i === 0, 'rep')}<span class="body">${l}</span></div>`).join('')}
    <div class="bb-row">${btn('Sembunyikan saja', { type: 'secondary', close: true, toast: 'Postingan disembunyikan' })}${btn('Kirim laporan', { grow: true, close: true, toast: 'Laporan terkirim' })}</div>`);

  /* header ringkas untuk sub-halaman profil idol */
  const idolHead = () => `<div class="row g10" style="margin-top:4px">${ib('arrow-left', { go: 'f09a' })}${avatar('pink', 40)}<div class="col g0 grow"><span class="row g6 bs" style="font-size:15px">${D.group.name}${icon('verified', 16)}</span><span class="cap muted" style="font-weight:400">${D.group.followers} pengikut</span></div>${btn('Mengikuti', { type: 'secondary', sm: true, toast: 'Kamu mengikuti Amai Monogatari', style: 'border:1px solid var(--line);min-height:38px;font-size:13px' })}</div>`;
  const fChips = (arr, g) => `<div class="hscroll" style="gap:8px">${arr.map((l, i) => chip(l, i ? 'white' : 'ink', 'm', `data-group="${g}" style="cursor:pointer;padding:9px 16px"`)).join('')}</div>`;

  /* ---------- 09b Foto ---------- */
  const FOTO = [['pink', 'cream'], ['mint', 'yellow'], ['blue', 'cream'], ['yellow', 'pink'], ['white', 'blue'], ['pink', 'mint'], ['blue', 'yellow'], ['mint', 'cream'], ['yellow', 'blue'], ['pink', 'cream'], ['white', 'pink'], ['mint', 'blue']];
  F.screen('f09b', {
    title: '09b Profil Idol · Foto', group: 'fan',
    body: () => `${idolHead()}${idolTabs('Foto')}${fChips(['Semua', 'Weekend Stage', 'Behind', 'Member', 'Cheki'], 'foto')}
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px" data-grid>${FOTO.map(([b, m]) => `<div class="tap" data-toast="Membuka foto" style="aspect-ratio:1;background:var(--${b});border-radius:8px;display:flex;align-items:center;justify-content:center">${mascot(m, 50)}</div>`).join('')}</div>`,
    onSelect: (g, t, root) => { const grid = root.querySelector('[data-grid]'); const kids = [...grid.children]; kids.forEach((k, i) => k.classList.toggle('hidden', t.textContent !== 'Semua' && (i + t.textContent.length) % 3 === 0)); },
  });

  /* ---------- 09c Jadwal ---------- */
  const evRow = (o) => card(`
    <div class="col g0" style="width:60px;height:66px;flex:none;border-radius:14px;background:${o.done ? 'var(--cream)' : 'var(--yellow)'};align-items:center;justify-content:center"><span class="lab" style="font-size:10px">${o.d}</span><span class="h2" style="line-height:24px">${o.n}</span><span class="lab" style="font-size:10px">${o.m}</span></div>
    <div class="col g2 grow"><span class="bs" style="font-size:15px">${o.t}</span><span class="row g6 cap muted" style="font-weight:400">${icon('pin', 14)}${o.v}</span>${chip(o.tag, o.done ? 'white' : 'mint', 's', 'style="align-self:flex-start"')}</div>
    ${o.done ? '' : chip('Pesan', 'ink', 's')}`, { row: true, go: o.done ? null : 'f08b', style: `align-items:center;gap:14px;padding:12px;${o.done ? 'opacity:.5' : ''}` });
  F.screen('f09c', {
    title: '09c Profil Idol · Jadwal', group: 'fan',
    body: () => `${idolHead()}${idolTabs('Jadwal')}
      <div class="lab muted">November – Desember 2026</div>
      ${evRow({ d: 'Sab', n: '29', m: 'Nov', t: 'Weekend Stage', v: 'GOR Bulungan, Jakarta', tag: 'Cheki tersedia' })}
      ${evRow({ d: 'Min', n: '30', m: 'Nov', t: 'Weekend Stage Day 2', v: 'GOR Bulungan, Jakarta', tag: 'Cheki tersedia' })}
      ${evRow({ d: 'Min', n: '07', m: 'Des', t: 'Amai Monogatari × Yume Palette Fest', v: 'Sabuga, Bandung', tag: 'Tiket + cheki' })}`,
  });

  /* ---------- 09d Shop ---------- */
  const prod = (o) => card(`${art(o.bg, '100%', 96, 50, 'cream', 14)}${chip(o.tag, o.tc, 's', 'style="align-self:flex-start"')}<span class="bs" style="font-size:15px">${o.t}</span><span class="bs muted">${o.p}</span>`, { go: o.go, attrs: `data-kind="${o.k}"`, style: 'padding:10px 10px 14px;gap:8px;align-self:start' });
  F.screen('f09d', {
    title: '09d Profil Idol · Shop', group: 'fan',
    body: () => `${idolHead()}${idolTabs('Shop')}${fChips(['Semua', 'Merch', 'Tiket cheki'], 'shop')}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        ${prod({ bg: 'blue', tag: 'Cheki', tc: 'mint', t: 'Tiket Cheki Weekend Stage', p: 'Rp35.000', go: 'f11a', k: 'Tiket cheki' })}
        ${prod({ bg: 'pink', tag: 'PO · 2 hari', tc: 'yellow', t: 'Photocard Set Vol.2', p: 'Rp85.000', go: 'f10', k: 'Merch' })}
        ${prod({ bg: 'yellow', tag: 'PO · 5 hari', tc: 'yellow', t: 'T-shirt Tour 2026', p: 'Rp175.000', go: 'f10', k: 'Merch' })}
        ${prod({ bg: 'mint', tag: 'Habis', tc: 'white', t: 'Acrylic Stand Lissa', p: 'Rp65.000', go: 'f10', k: 'Merch' })}
      </div>`,
    onSelect: (g, t, root) => root.querySelectorAll('[data-kind]').forEach((c) => c.classList.toggle('hidden', t.textContent !== 'Semua' && c.dataset.kind !== t.textContent)),
  });

  /* ---------- 09f Komunitas Grup ---------- */
  const cPost = (o) => card(`
    <div class="row g10">${avatar(o.c, 36)}<div class="col g0 grow"><span class="bs">${o.name}</span><span class="cap muted" style="font-weight:400">${o.time || '2 jam lalu'}</span></div>${chip(o.tag, o.tc, 's')}<span class="tap" data-sheet="report">${icon('more', 20, 'var(--muted)')}</span></div>
    <div class="body">${o.text}</div>
    ${o.img ? art(o.img, '100%', 140, 70, 'cream', 14) : ''}
    <div class="row g16"><span class="row g6 cap tap" data-like data-n="${o.l}">${icon('heart', 18)}<span>${o.l}</span></span><span class="row g6 cap">${icon('message', 18)}${o.k}</span></div>`, { attrs: `data-tag="${o.tag}"`, style: 'gap:10px' });
  F.screen('f09f', {
    title: '09f Komunitas Grup', group: 'fan',
    body: () => `
      ${top('Komunitas Amai Monogatari', 'search', { rightToast: 'Cari di komunitas' })}
      <span class="cap muted" style="font-weight:400;margin-top:-6px">1,2 rb anggota · dimoderasi pengelola</span>
      ${card(`${icon('pinned', 18)}<div class="col g2"><span class="bs">Aturan komunitas</span><span class="cap" style="font-weight:400">Saling dukung, jangan tanyakan data pribadi member, dan tidak ada jual-beli tiket di luar aplikasi.</span></div>`, { row: true, bg: 'yellow', flat: true, style: 'align-items:flex-start;gap:10px' })}
      <span class="cap muted" style="font-weight:400">Topik populer · dibuat dari tagar penggemar</span>
      <div class="row wrap g6" style="margin-top:-6px">${['Semua', '#WeekendStage', '#UltahLissa', '#ChekiVelyne', '#BarengKRL'].map((l, i) => chip(l, i ? 'white' : 'ink', 's', `data-group="tag" style="cursor:pointer;padding:5px 12px"`)).join('')}</div>
      ${((F.store && F.store.s.cposts) || []).map((p) => cPost(p)).join('')}
      ${cPost({ name: 'nadia.s', c: 'blue', tag: '#UltahLissa', tc: 'pink', text: 'Ayo patungan buket bunga untuk ulang tahun Lissa 8 Des! Target Rp600rb, sudah terkumpul Rp410rb 💐', l: 86, k: 24 })}
      ${cPost({ name: 'fajar.r', c: 'mint', tag: '#ChekiVelyne', tc: 'mint', text: 'Cheki sama Velyne tadi seru banget, dia ingat aku datang minggu lalu 🥹', img: 'pink', l: 132, k: 18 })}
      ${cPost({ name: 'bima.k', c: 'yellow', tag: '#BarengKRL', tc: 'yellow', text: 'Ada yang mau bareng naik KRL dari Depok ke GOR Bulungan Sabtu pagi?', l: 12, k: 9 })}
      <div class="col g6 hidden" data-empty style="align-items:center;padding:20px 0">${mascot('cream', 56)}<span class="cap muted">Belum ada postingan dengan tagar ini</span></div>
      <div style="height:40px"></div>`,
    bottom: () => `<button class="btn primary" data-go="f09g" style="position:absolute;right:20px;bottom:28px;z-index:5;box-shadow:0 6px 16px rgba(0,0,0,.25)">${icon('edit', 18, '#fff')}Tulis</button>`,
    onSelect: (g, t, root) => { let n = 0; root.querySelectorAll('[data-tag]').forEach((c) => { const show = t.textContent === 'Semua' || c.dataset.tag === t.textContent; c.classList.toggle('hidden', !show); if (show) n++; }); root.querySelector('[data-empty]').classList.toggle('hidden', n > 0); },
    mount: (root) => root.querySelectorAll('[data-like]').forEach((l) => l.addEventListener('click', () => { const on = !l.dataset.on; if (on) l.dataset.on = '1'; else delete l.dataset.on; l.querySelector('svg').setAttribute('fill', on ? 'var(--danger)' : 'none'); l.querySelector('svg').setAttribute('stroke', on ? 'var(--danger)' : 'currentColor'); l.querySelector('span').textContent = +l.dataset.n + (on ? 1 : 0); })),
    sheets: { report: () => reportSheet('Laporkan postingan') },
  });

  /* ---------- 09g Tulis Postingan ---------- */
  F.screen('f09g', {
    title: '09g Tulis Postingan', group: 'fan',
    body: () => `
      ${top('Postingan baru')}
      <div class="row g10">${mascot('yellow', 34)}<div class="col g0"><span class="bs">${D.fan.name}</span><span class="cap muted" style="font-weight:400">ke Komunitas Amai Monogatari</span></div></div>
      <div class="field"><textarea class="in" data-text style="min-height:160px;border:1px solid var(--line);border-radius:20px" placeholder="Ceritakan sesuatu untuk sesama penggemar... pakai #tagar"></textarea></div>
      <div class="row g8 wrap">${[['image', 'Foto', 'Membuka galeri'], ['ticket', 'Tautkan event', 'Pilih event untuk ditautkan'], ['', '# Tambah tagar', '']].map(([ic, l, tt]) => `<span class="chip white m tap" ${tt ? `data-toast="${tt}"` : 'data-hash'} style="padding:9px 14px">${ic ? icon(ic, 16) : ''}${l}</span>`).join('')}</div>
      ${note('Postingan tampil di komunitas, bukan di beranda grup. Komentar yang menanyakan data pribadi otomatis disembunyikan.', 'blue', 'shield')}`,
    bottom: () => bottom(btn('Kirim', { full: true, go: 'f09f', toast: 'Postingan terkirim ke komunitas' })),
    mount: (root) => { const ta = root.querySelector('[data-text]'); const kb = root.querySelector('.bottombar .btn'); kb.addEventListener('click', (e) => { const v = ta.value.trim(); if (!v) { e.stopPropagation(); e.preventDefault(); F.toast('Tulis postinganmu dulu'); return; } if (F.store) { const tg = (v.match(/#\w+/) || ['#Umum'])[0]; F.store.s.cposts = [{ name: 'kamu', time: 'Baru saja', c: 'yellow', tag: tg, tc: 'yellow', text: v.replace(/</g, '&lt;'), l: 0, k: 0 }].concat(F.store.s.cposts || []); F.store.save(); } }, true); root.querySelector('[data-hash]').addEventListener('click', () => { ta.value += (ta.value && !ta.value.endsWith(' ') ? ' ' : '') + '#WeekendStage '; ta.focus(); }); },
  });

  /* ---------- 27 Channel Broadcast ---------- */
  const react = (e, n) => `<span class="chip cream s tap" data-react data-n="${n}" style="padding:4px 10px;font-size:13px;border:1px solid transparent">${e} <span>${n}</span></span>`;
  const POLL = [['Koi wa Chaos no Shimobe nari', 696], ['Senbonzakura', 373], ['Kawaikute Gomen', 135]];
  F.screen('f27', {
    title: '27 Channel Broadcast', group: 'fan',
    body: () => `
      <div class="row g10" style="margin-top:4px">${ib('arrow-left', { back: true })}${avatar('pink', 40)}<div class="col g0 grow"><span class="bs" style="font-size:15px">${D.group.name}</span><span class="cap muted" style="font-weight:400">Channel · 3,4 rb anggota</span></div>${ib('bell', { toast: 'Notifikasi channel aktif' })}</div>
      <div class="lab muted">Hari ini</div>
      ${card(`<div class="body" style="font-size:15px">Halo semua! Form cheki Weekend Stage sudah dibuka ya, kuota tinggal 24 💛</div>
        ${card(`${thumb('blue', 40)}<div class="col g0"><span class="bs">Weekend Stage · 29 Nov</span><span class="cap muted" style="font-weight:400">Ketuk untuk pesan cheki</span></div>`, { row: true, go: 'f11a', bg: 'cream', flat: true, style: 'align-items:center;padding:10px;gap:10px;border-radius:14px' })}
        <div class="row g6">${react('💛', 412)}${react('🔥', 96)}</div><span class="cap muted" style="font-weight:400">10.02</span>`, { style: 'max-width:300px;gap:10px;padding:14px' })}
      ${card(`<span class="bs" style="font-size:15px">Lagu cover apa yang mau kalian dengar Sabtu?</span>
        <div class="col g6" data-poll>${POLL.map(([l], i) => `<div class="tap" data-opt="${i}" style="position:relative;border-radius:12px;background:var(--cream);overflow:hidden;padding:10px 12px;display:flex;justify-content:space-between;border:1.5px solid transparent"><i data-fill style="position:absolute;inset:0;right:auto;background:var(--yellow);display:block;width:0;transition:width .3s"></i><span class="cap" style="position:relative;font-weight:600">${l}</span><span class="cap" data-pct style="position:relative">%</span></div>`).join('')}</div>
        <span class="cap muted" style="font-weight:400" data-votes>Polling · 1.204 suara · 11.30</span>`, { style: 'max-width:300px;gap:10px;padding:14px' })}
      ${card(`${art('mint', '100%', 120, 70, 'cream', 14)}<span class="body" style="font-size:15px">Latihan terakhir sebelum Sabtu! 📸</span><div class="row g6">${react('😍', 230)}</div>`, { style: 'max-width:300px;gap:10px;padding:14px' })}`,
    bottom: () => `<div class="bottombar" style="align-items:center;padding:14px 20px 24px">${chip('💛 Reaksi', 'white', 's', 'data-toast="Reaksi 💛 dikirim" style="cursor:pointer;padding:6px 12px"')}</div>`,
    mount: (root) => {
      const votes = POLL.map((p) => p[1]); let mine = null;
      const draw = () => {
        const tot = votes.reduce((a, b) => a + b, 0); const max = Math.max(...votes);
        root.querySelectorAll('[data-opt]').forEach((o, i) => {
          const pct = Math.round((votes[i] / tot) * 100);
          o.querySelector('[data-pct]').textContent = pct + '%';
          o.querySelector('[data-fill]').style.width = (votes[i] === max ? 100 : 0) + '%';
          o.style.borderColor = mine === i ? 'var(--ink)' : 'transparent';
        });
        root.querySelector('[data-votes]').textContent = `Polling · ${tot.toLocaleString('id-ID')} suara · 11.30${mine !== null ? ' · kamu memilih' : ''}`;
      };
      draw();
      root.querySelectorAll('[data-opt]').forEach((o, i) => o.addEventListener('click', () => { if (mine !== null) votes[mine]--; mine = mine === i ? null : i; if (mine !== null) votes[mine]++; draw(); }));
      root.querySelectorAll('[data-react]').forEach((r) => r.addEventListener('click', () => { const on = !r.dataset.on; if (on) r.dataset.on = '1'; else delete r.dataset.on; r.querySelector('span').textContent = +r.dataset.n + (on ? 1 : 0); r.style.borderColor = on ? 'var(--ink)' : 'transparent'; r.style.background = on ? 'var(--yellow)' : ''; }));
    },
  });

  /* ---------- 25 Profil Penggemar ---------- */
  const cheki = (bg, n, d) => `<div class="polaroid tap" data-toast="Membuka foto cheki" style="padding:5px 5px 6px;gap:4px">${art(bg, '100%', 92, 50, 'cream', 2)}<div class="row between" style="font-size:10px;line-height:14px;font-weight:600"><span>${n}</span><span class="muted">${d}</span></div></div>`;
  F.screen('f25', {
    title: '25 Profil Penggemar', group: 'fan', nav: 'fan', active: 'Profil',
    body: () => `
      ${h1row('Profil', ib('settings', { go: 'f25c' }))}
      ${card(`${avatar('yellow', 88)}<div class="col g0" style="align-items:center"><span class="h2">${D.fan.name}</span><span class="cap muted" style="font-weight:400">${D.fan.handle}</span></div>
        <span class="body muted center">Penggemar Amai Monogatari sejak ${D.fan.since}. Selalu datang Weekend Stage!</span>
        ${chip(`${icon('heart', 14)}Oshi: ${D.fan.oshi}`, 'pink', 's', 'style="padding:5px 12px"')}
        <div class="row g10" style="width:100%">${btn('Atur tampilan profil', { type: 'secondary', grow: true, go: 'f25b', style: 'min-height:48px' })}${ib('share', { toast: 'Tautan profil disalin' })}</div>`, { style: 'align-items:center;padding:20px 16px;gap:10px' })}
      <div class="row g10">${[['3', 'Grup diikuti'], ['6', 'Foto cheki'], ['7', 'Event hadir']].map(([n, l]) => card(`<span class="h2">${n}</span><span class="cap muted" style="font-weight:400">${l}</span>`, { cls: 'grow', style: 'align-items:center;gap:0;padding:12px 8px' })).join('')}</div>
      <div class="lab">Grup yang diikuti</div>
      <div class="row g16" style="margin-top:-6px">${D.groups.slice(0, 3).map((g) => `<div class="col g6 tap" data-go="f09a" style="align-items:center">${avatar(g.color, 56)}<span class="cap" style="font-weight:600">${g.name}</span></div>`).join('')}</div>
      <div class="row between"><span class="lab">Koleksi foto cheki</span>${chip(`${icon('lock', 14)}Privat`, 'white', 's', 'data-toast="Koleksi hanya terlihat olehmu" style="cursor:pointer"')}</div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:-6px">
        ${cheki('pink', 'Lissa', '16 Nov')}${cheki('mint', 'Velyne', '16 Nov')}${cheki('pink', 'Lissa', '2 Nov')}${cheki('blue', 'Prew', '19 Okt')}${cheki('yellow', 'Grup', '12 Okt')}
        <div class="dashed tap" data-go="f20b" style="flex-direction:column;gap:4px;border-radius:6px;min-height:120px">${icon('camera', 18)}<span class="cap">Unggah</span></div>
      </div>
      <div class="lab">Event yang dihadiri</div>
      <div class="hscroll" style="gap:8px;margin-top:-6px">${[['Weekend Stage · 16 Nov', 'yellow'], ['Mini Live Kemang', 'blue'], ['Yume Palette Fest · 2 Nov', 'mint'], ['Anniversary Live', 'pink']].map(([l, c]) => chip(l, c, 'm', 'data-go="f20c" style="cursor:pointer;padding:8px 14px"')).join('')}</div>
      <div class="lab">Lencana</div>
      <div class="hscroll" style="gap:10px;margin-top:-6px">${[['award', 'Fans sejak 2024', 'yellow'], ['camera', 'Penonton Weekend Stage', 'pink'], ['calendar', 'Pendukung Amai Monogatari', 'mint']].map(([ic, l, c]) => `<div class="col g6" style="width:120px;flex:none;align-items:center;background:var(--${c});border-radius:18px;padding:14px 8px">${cic(ic, 'white', 36, 18)}<span class="cap center ellipsis" style="max-width:104px">${l}</span></div>`).join('')}</div>`,
  });

  /* ---------- 25b Atur Tampilan Profil ---------- */
  F.screen('f25b', {
    title: '25b Atur Tampilan Profil', group: 'fan',
    body: () => `
      ${top('Atur tampilan profil')}
      <div class="body muted" style="margin-top:-4px">Pilih apa saja yang terlihat saat penggemar lain membuka profilmu.</div>
      <div class="lab muted">Siapa yang bisa melihat</div>
      <div class="seg" style="margin-top:-6px"><button class="on">Publik</button><button>Hanya saya</button></div>
      <div class="lab muted">Tampilkan di profil</div>
      ${card([['users', 'Grup yang diikuti', true], ['heart', 'Oshi (member favorit)', true], ['camera', 'Koleksi foto cheki', false], ['calendar', 'Event yang dihadiri', true], ['award', 'Lencana', true], ['bag', 'Koleksi merch', false]].map(([ic, l, on], i) => `${i ? '<div class="hr"></div>' : ''}<div class="row g12">${icon(ic, 20)}<span class="body grow">${l}</span>${toggle(on)}</div>`).join(''), { style: 'gap:10px;margin-top:-6px' })}
      ${card(`${icon('lock', 18, 'var(--muted)')}<span class="cap muted" style="font-weight:400">Riwayat pesanan & alamat selalu privat. Koleksi foto cheki mati secara bawaan dan tidak pernah menampilkan jumlah atau peringkat.</span>`, { row: true, flat: true, bg: 'cream', style: 'border:1px solid var(--line);align-items:center' })}`,
    bottom: () => bottom(btn('Simpan', { full: true, go: 'f25', toast: 'Tampilan profil disimpan' })),
    onTab: (t, root) => root.querySelectorAll('[data-toggle]').forEach((x) => (x.style.opacity = t.textContent === 'Hanya saya' ? '.4' : '')),
  });

  /* ---------- 25c Pengaturan ---------- */
  const setRow = (ic, l, o = {}) => `<div class="row g12 ${o.go || o.toast ? 'tap' : ''}" ${o.go ? `data-go="${o.go}"` : ''} ${o.toast ? `data-toast="${o.toast}"` : ''} style="padding:4px 0;${o.danger ? 'color:var(--danger)' : ''}">${icon(ic, 20)}<span class="body grow">${l}</span>${o.right || icon('chevron-right', 18, 'var(--muted)')}</div>`;
  F.screen('f25c', {
    title: '25c Pengaturan', group: 'fan',
    body: () => `
      ${top('Pengaturan')}
      ${card(`${cic('switch', 'yellow', 40, 20)}<div class="col g0 grow"><span class="bs">Beralih ke mode pengelola</span><span class="cap" style="color:var(--yellow)">Untuk akun pengelola grup terverifikasi</span></div>${cic('arrow-right', 'yellow', 32, 16)}`, { row: true, bg: 'ink', go: 'm1', style: 'align-items:center' })}
      ${card(`${setRow('user', 'Atur tampilan profil', { go: 'f25b' })}<div class="hr"></div>${setRow('shield', 'Privasi & data', { go: 'f26' })}<div class="hr"></div>${setRow('wallet', 'Saldo FAVO', { go: 'f24b' })}<div class="hr"></div>${setRow('bell', 'Notifikasi', { right: toggle(true) })}<div class="hr"></div>${setRow('help', 'Pusat bantuan', { toast: 'Membuka pusat bantuan' })}<div class="hr"></div>${setRow('logout', 'Keluar', { go: 'f01', danger: true })}`, { style: 'gap:10px' })}
      <span class="cap muted" style="font-weight:400">FAVO versi 1.0 · prototipe skripsi</span>`,
  });
})();
