/* =========================================================
   PENGGEMAR · alur yang memakai data nyata (F.store)
   Menimpa layar statis: masuk/daftar, pilih grup, cari artis,
   detail produk, pesan cheki/acara, keranjang, checkout, bayar,
   tiket saya, QR, check-in, OTS, antrean.
   ========================================================= */
(function () {
  const F = window.FAVO, D = F.data, S = F.store;
  const { icon, mascot, avatar, art, chip, btn, ib, cic, top, sh, card, input, toggle, stepper, note, hint, dl, bottom, bbRow, radio } = F;
  const st = () => S.s;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* Top bar dengan ikon keranjang + badge jumlah */
  const topCart = (title) => `<div class="topbar">${ib('arrow-left', { back: true })}<div class="tb-title">${title}</div>${ib('cart', { go: 'f12', dot: S.cartCount() || '', attrs: 'data-cartbtn' })}</div>`;
  const refreshBadge = (root) => {
    const b = root.querySelector('[data-cartbtn]'); if (!b) return;
    const n = S.cartCount(); let d = b.querySelector('.dot');
    if (!n) { if (d) d.remove(); return; }
    if (!d) { d = document.createElement('span'); d.className = 'dot'; b.appendChild(d); }
    d.textContent = n;
  };

  /* =========================================================
     01 Sambutan — tautan ke Daftar / Masuk
     ========================================================= */
  const base01 = F.screens.f01;
  F.screen('f01', Object.assign({}, base01, {
    bottom: () => bottom(btn('Mulai Sekarang', { go: 'f02b', full: true }) + `<div class="cap muted center">Sudah punya akun? <b class="tap" data-go="f02" style="color:var(--ink)">Masuk</b></div>`),
  }));

  /* =========================================================
     02 Masuk · 02b Daftar · 02c Verifikasi
     ========================================================= */
  const privacyNote = note('FAVO hanya meminta data yang dibutuhkan untuk transaksi. Atur kapan saja di Privasi &amp; Data.', 'mint', 'shield');
  const brandRow = (title, sub) => `<div class="row g12">${mascot('yellow', 44)}<div class="col g0"><div class="h2">${title}</div><div class="cap muted">${sub}</div></div></div>`;
  F.screen('f02', {
    title: '02 Masuk', group: 'fan',
    body: () => `
      ${top('')}
      ${brandRow('Masuk ke FAVO', 'Selamat datang kembali!')}
      ${input('Email atau nomor HP', '', { ph: 'raka@email.com' })}
      ${input('Kata sandi', '', { ph: '••••••••', type: 'password' })}
      <span class="cap tap" data-toast="Tautan atur ulang dikirim ke email" style="align-self:flex-end;font-weight:700;margin-top:-8px">Lupa kata sandi?</span>
      ${btn('Masuk', { go: 'f04', full: true })}
      <div class="row g10"><span class="hr" style="flex:1"></span><span class="cap muted">atau</span><span class="hr" style="flex:1"></span></div>
      ${btn('Lanjut dengan Google', { type: 'secondary', go: 'f04', full: true })}
      ${privacyNote}
      <div class="cap muted center" style="margin-top:auto">Belum punya akun? <b class="tap" data-go="f02b" style="color:var(--ink)">Daftar</b></div>`,
  });

  F.screen('f02b', {
    title: '02b Daftar', group: 'fan', after: 'f02',
    body: () => `
      ${top('')}
      ${brandRow('Buat akun FAVO', 'Gratis, cukup beberapa data.')}
      ${input('Nama tampilan', '', { ph: 'Raka' })}
      <div class="field"><label>Username</label><div class="row" style="border:1.5px solid var(--ink);border-radius:16px;background:var(--white);padding:0 16px;min-height:52px"><span class="body muted">@</span><input class="grow" data-uname placeholder="rakapratama" style="border:0;outline:none;background:transparent;font-size:15px;min-width:0"/></div><span class="cap muted" data-uname-hint style="font-weight:400">Dipakai saat berkomentar. Bukan nama asli juga boleh.</span></div>
      ${input('Email atau nomor HP', '', { ph: 'raka@email.com' })}
      ${input('Kata sandi', '', { ph: 'Minimal 8 karakter', type: 'password' })}
      <div class="row top g10 tap" data-agree>${F.cbox(false)}<span class="cap" style="font-weight:400">Saya berusia 13 tahun ke atas dan menyetujui <b>Ketentuan Layanan</b> serta <b>Kebijakan Privasi</b> FAVO.</span></div>
      ${btn('Daftar', { go: 'f02c', full: true, attrs: 'data-reg disabled' })}
      <div class="row g10"><span class="hr" style="flex:1"></span><span class="cap muted">atau</span><span class="hr" style="flex:1"></span></div>
      ${btn('Daftar dengan Google', { type: 'secondary', go: 'f03', full: true })}
      ${privacyNote}
      <div class="cap muted center">Sudah punya akun? <b class="tap" data-go="f02" style="color:var(--ink)">Masuk</b></div>`,
    mount: (root) => {
      const reg = root.querySelector('[data-reg]');
      root.querySelector('[data-agree]').addEventListener('click', (e) => {
        const box = root.querySelector('[data-agree] .cbox');
        if (!e.target.closest('[data-check]')) { const on = !box.classList.contains('on'); box.classList.toggle('on', on); box.innerHTML = on ? icon('check', 14, '#fff', 3) : ''; }
        setTimeout(() => { reg.disabled = !root.querySelector('[data-agree] .cbox').classList.contains('on'); });
      });
      const u = root.querySelector('[data-uname]'), h = root.querySelector('[data-uname-hint]');
      u.addEventListener('input', () => { st().uname = u.value.trim() || null; S.save(); });
      u.addEventListener('input', () => { const v = u.value.trim(); h.textContent = v ? (v.length < 3 ? 'Minimal 3 karakter' : `@${v} tersedia ✓`) : 'Dipakai saat berkomentar. Bukan nama asli juga boleh.'; h.style.color = v && v.length >= 3 ? 'var(--success)' : ''; });
    },
  });

  F.screen('f02c', {
    title: '02c Verifikasi Email', group: 'fan', after: 'f02b',
    body: () => `
      ${top('')}
      <div class="col g10" style="align-items:center;text-align:center;margin-top:12px">${F.cic('message', 'yellow', 72, 32)}<div class="h2">Cek email kamu</div><div class="body muted">Kami mengirim 6 digit kode ke <b style="color:var(--ink)">raka@email.com</b>. Masukkan kodenya di bawah.</div></div>
      <div class="row" style="justify-content:center;gap:8px">${[0, 1, 2, 3, 4, 5].map((i) => `<input class="otp" data-otp="${i}" inputmode="numeric" maxlength="1" style="width:46px;height:56px;border:1.5px solid var(--ink);border-radius:14px;text-align:center;font-size:22px;font-weight:800;background:var(--white);outline:none"/>`).join('')}</div>
      <div class="cap muted center" style="font-weight:400">Tidak menerima kode? <b class="tap" data-resend style="color:var(--ink)">Kirim ulang (00:45)</b></div>
      <div class="cap center tap" data-fill style="text-decoration:underline;font-weight:400">Isi kode contoh</div>`,
    bottom: () => bottom(btn('Verifikasi', { full: true, go: 'f03', attrs: 'data-verify disabled' })),
    mount: (root) => {
      const otps = [...root.querySelectorAll('[data-otp]')], v = root.querySelector('[data-verify]');
      const chk = () => (v.disabled = otps.some((o) => !o.value));
      otps.forEach((o, i) => {
        o.addEventListener('input', () => { o.value = o.value.replace(/\D/g, '').slice(-1); if (o.value && otps[i + 1]) otps[i + 1].focus(); chk(); });
        o.addEventListener('keydown', (e) => { if (e.key === 'Backspace' && !o.value && otps[i - 1]) otps[i - 1].focus(); });
      });
      root.querySelector('[data-fill]').addEventListener('click', () => { '482915'.split('').forEach((d, i) => (otps[i].value = d)); chk(); });
      let t = 45; const rs = root.querySelector('[data-resend]');
      const iv = setInterval(() => { t--; rs.textContent = t > 0 ? `Kirim ulang (00:${String(t).padStart(2, '0')})` : 'Kirim ulang'; if (t <= 0) clearInterval(iv); }, 1000);
      rs.addEventListener('click', () => { if (t <= 0) { F.toast('Kode baru dikirim'); t = 45; } });
      setTimeout(() => otps[0].focus(), 50);
      return () => clearInterval(iv);
    },
  });

  /* =========================================================
     03 Pilih Grup — belum ada yang dipilih + filter kategori
     ========================================================= */
  const CAT = { 'Idol Group': 'Idol Group', Penyanyi: 'Penyanyi', Band: 'Band' };
  F.screen('f03', {
    title: '03 Pilih Idol Favorit', group: 'fan',
    body: () => `
      <div class="row" style="justify-content:flex-end"><span class="cap muted tap" data-skip>Lewati</span></div>
      <div class="h1" style="font-size:28px;line-height:36px">Ikuti grup<br/>favoritmu</div>
      <div class="body muted">Pantau aktivitas grup favoritmu dengan mengikuti mereka.</div>
      <div class="row g6" style="overflow-x:auto;scrollbar-width:none">${ib('search', { go: 'f04s', size: 18 })}${['Semua', 'Idol Group', 'Penyanyi', 'Band'].map((c, i) => chip(c, i ? 'white' : 'ink', 'm', `data-group="cat" data-cat="${c}" style="cursor:pointer"`)).join('')}</div>
      <div data-grid style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px 10px">
        ${D.groups.map((g) => `
          <div class="col g2 tap" data-follow="${g.name}" data-type="${g.type}" style="align-items:center;text-align:center">
            <span style="position:relative;display:inline-block">
              <span class="avatar" style="width:96px;height:96px;background:var(--${g.color});border:3px solid transparent">${mascot('cream', 70)}</span>
              <span class="cic fcheck hidden" style="position:absolute;right:2px;bottom:2px;width:28px;height:28px;background:var(--yellow);border:2px solid var(--ink)">${icon('check', 14)}</span>
            </span>
            <span class="bs">${g.name}</span><span class="cap muted">${g.type}</span>
          </div>`).join('')}
      </div>
      <div class="cap muted center hidden" data-none style="padding:20px 0">Belum ada artis di kategori ini.</div>`,
    bottom: () => bottom(`<div class="cap muted center" data-count>Pilih minimal 1 grup</div>` + btn('Pilih minimal 1 grup', { full: true, attrs: 'data-follow-btn disabled' })),
    onSelect: (g, t, root) => {
      if (g !== 'cat') return;
      const c = t.dataset.cat; let n = 0;
      root.querySelectorAll('[data-follow]').forEach((el) => { const show = c === 'Semua' || el.dataset.type === CAT[c]; el.classList.toggle('hidden', !show); n += show; });
      root.querySelector('[data-none]').classList.toggle('hidden', n > 0);
    },
    mount: (root) => {
      const picked = new Set();
      const upd = () => {
        const n = picked.size;
        root.querySelector('[data-count]').textContent = n ? `${n} grup dipilih` : 'Pilih minimal 1 grup';
        const b = root.querySelector('[data-follow-btn]'); b.textContent = n ? `Ikuti ${n} grup` : 'Pilih minimal 1 grup'; b.disabled = !n;
      };
      root.querySelectorAll('[data-follow]').forEach((el) => el.addEventListener('click', () => {
        const name = el.dataset.follow; const on = !picked.has(name);
        if (on) picked.add(name); else picked.delete(name);
        el.querySelector('.avatar').style.borderColor = on ? 'var(--ink)' : 'transparent';
        el.querySelector('.fcheck').classList.toggle('hidden', !on); upd();
      }));
      root.querySelector('[data-follow-btn]').addEventListener('click', () => { st().following = [...picked]; S.save(); F._navCount++; F.go('f04'); });
      root.querySelector('[data-skip]').addEventListener('click', () => { F._navCount++; F.go('fe1'); });
    },
  });

  /* =========================================================
     04s Cari Artis
     ========================================================= */
  const FOLLOWERS = F.FOLLOWERS = { 'Amai Monogatari': '12,4 rb', 'Yume Palette': '9,8 rb', 'Reality Club': '21 rb', Naykilla: '6,1 rb', 'Kohi Sekai': '3,2 rb', 'Crescendo': '2,7 rb', Idgitaf: '4,4 rb', NPD: '1,9 rb', 'Lomba Sihir': '5,5 rb', 'Efek Rumah Kaca': '48 rb' };
  const resultRow = (g) => {
    const on = S.isFollowing(g.name);
    return `<div class="row g12 tap" data-artist="${g.name}" data-type="${g.type}" style="padding:10px 0">${avatar(g.color, 48)}<div class="col g0 grow" style="min-width:0"><span class="row g6 bs">${g.name}${icon('verified', 16)}</span><span class="cap muted" style="font-weight:400">${g.type} · ${FOLLOWERS[g.name] || '1 rb'} pengikut</span></div>${chip(on ? 'Mengikuti' : 'Ikuti', on ? 'white' : 'ink', 's', `data-fol="${g.name}" style="cursor:pointer;padding:6px 12px"`)}</div>`;
  };
  F.screen('f04s', {
    title: '04s Cari Artis', group: 'fan', after: 'f04',
    body: () => `
      <div class="row g10">${ib('arrow-left', { back: true })}<div class="row grow" style="background:var(--white);border:1.5px solid var(--ink);border-radius:999px;padding:0 14px;min-height:46px;gap:8px">${icon('search', 18, 'var(--muted)')}<input data-q class="grow" placeholder="Cari idol, grup, penyanyi, band…" style="border:0;outline:none;background:transparent;font-size:15px;min-width:0"/><span class="tap hidden" data-clear>${icon('x', 18, 'var(--muted)')}</span></div></div>
      <div class="row g6" style="overflow-x:auto;scrollbar-width:none">${['Semua', 'Idol Group', 'Penyanyi', 'Band'].map((c, i) => chip(c, i ? 'white' : 'ink', 's', `data-group="scat" data-cat="${c}" style="cursor:pointer"`)).join('')}</div>
      <div data-recent class="col g10">
        ${sh('Pencarian terakhir')}
        <div class="row g6 wrap">${['Yume Palette', 'Naykilla', 'Reality Club'].map((n) => chip(icon('clock', 12) + ' ' + n, 'white', 's', `data-recent-q="${n}" style="cursor:pointer"`)).join('')}</div>
      </div>
      <div class="col g0">
        <div class="lab" data-res-title style="margin-bottom:4px">Populer di FAVO</div>
        <div data-results>${D.groups.map(resultRow).join('<div class="hr"></div>')}</div>
        <div class="col g6 hidden" data-empty style="align-items:center;text-align:center;padding:30px 0">${mascot('blue', 80)}<span class="bs">Artis tidak ditemukan</span><span class="cap muted" style="font-weight:400">Coba kata kunci lain, atau usulkan artis ini bergabung ke FAVO.</span>${chip('Usulkan artis', 'yellow', 's', 'data-toast="Usulan terkirim ke admin FAVO" style="cursor:pointer"')}</div>
      </div>`,
    mount: (root) => {
      const q = root.querySelector('[data-q]'); let cat = 'Semua';
      const run = () => {
        const v = q.value.trim().toLowerCase();
        root.querySelector('[data-clear]').classList.toggle('hidden', !v);
        root.querySelector('[data-recent]').classList.toggle('hidden', !!v);
        root.querySelector('[data-res-title]').textContent = v ? 'Hasil pencarian' : 'Populer di FAVO';
        const list = D.groups.filter((g) => (cat === 'Semua' || g.type === cat) && (!v || g.name.toLowerCase().includes(v) || g.type.toLowerCase().includes(v)));
        root.querySelector('[data-results]').innerHTML = list.map(resultRow).join('<div class="hr"></div>');
        root.querySelector('[data-empty]').classList.toggle('hidden', list.length > 0);
      };
      q.addEventListener('input', run);
      root.querySelector('[data-clear]').addEventListener('click', () => { q.value = ''; run(); q.focus(); });
      root.querySelectorAll('[data-recent-q]').forEach((c) => c.addEventListener('click', () => { q.value = c.dataset.recentQ; run(); }));
      root.addEventListener('click', (e) => {
        const f = e.target.closest('[data-fol]');
        if (f) { e.stopPropagation(); const on = S.toggleFollow(f.dataset.fol); f.textContent = on ? 'Mengikuti' : 'Ikuti'; f.classList.toggle('ink', !on); f.classList.toggle('white', on); F.toast(on ? `Kamu mengikuti ${f.dataset.fol}` : `Berhenti mengikuti ${f.dataset.fol}`); return; }
        const r = e.target.closest('[data-artist]');
        if (r) { st().viewGroup = r.dataset.artist; S.save(); F._navCount++; F.go('f09a'); }
      });
      F.screens.f04s._run = (c) => { cat = c; run(); };
      setTimeout(() => q.focus(), 60);
    },
    onSelect: (g, t) => { if (g === 'scat') F.screens.f04s._run(t.dataset.cat); },
  });

  /* =========================================================
     10 Detail Produk (berdasarkan produk yang dipilih)
     ========================================================= */
  F.screen('f10', {
    title: '10 Detail Produk', group: 'fan',
    body: () => {
      const p = F.products[st().product] || F.products.pc;
      const v = p.variants;
      return `
      ${topCart('Detail produk')}
      ${art(p.bg, '100%', 210, 110, 'cream', 20)}
      <div class="row g6">${chip(p.chip[0], p.chip[1], 's')}${p.chip2 ? chip(p.chip2[0], p.chip2[1], 's') : ''}</div>
      <div class="col g6" style="margin-top:-6px"><div class="h1">${p.name}</div><div class="row g6 tap" data-vg="${p.group}">${avatar(p.gc, 20)}<span class="cap muted" style="font-weight:400">${p.group} · ${p.sub}</span></div></div>
      <div class="h2" data-price>${F.rp(v ? v[0][1] : p.price)}</div>
      ${v ? `<div class="col g6"><span class="bs">Ukuran</span><div class="row g6 wrap">${v.map(([n, pr], i) => chip(n + (pr !== v[0][1] ? ` · +${(pr - v[0][1]) / 1000}rb` : ''), i ? 'white' : 'ink', 'm', `data-group="var" data-var="${n}" data-vp="${pr}" style="cursor:pointer"`)).join('')}</div></div>` : ''}
      <div class="row between"><div class="col g0"><span class="bs">Jumlah</span><span class="cap muted" style="font-weight:400">Maks. ${p.max} per akun</span></div>${stepper(1, { min: 1, max: p.max })}</div>
      <div class="card bg-yellow" style="border:0;gap:10px">
        <div class="row g8">${icon('clock', 20)}<span class="body">PO ditutup dalam</span><b class="bs" style="margin-left:6px">2h : 14j : 30m</b></div>
        <div class="progress" style="background:#fff;height:8px"><i style="width:70%"></i></div>
        <div class="row between cap" style="font-weight:400"><span>${p.sold}</span><span>Maks. ${p.max} per akun</span></div>
      </div>
      <div class="card" style="gap:14px">${[['truck', p.ship], ['package', 'Bisa ambil di acara atau dikirim'], ['shield', `Dijual resmi oleh pengelola ${p.group}`]].map(([i, t]) => `<div class="row g12">${icon(i, 20)}<span class="body">${t}</span></div>`).join('')}</div>`;
    },
    bottom: () => bottom(bbRow(`<button class="btn secondary" data-addcart>${icon('cart-plus', 20)}Keranjang</button>` + btn('Pesan sekarang', { grow: true, attrs: 'data-buynow' }))),
    onSelect: (g, t, root) => { if (g === 'var') root.querySelector('[data-price]').textContent = F.rp(+t.dataset.vp); },
    mount: (root) => {
      const p = F.products[st().product] || F.products.pc;
      const item = () => {
        const sel = root.querySelector('[data-var].ink');
        const vn = sel ? sel.dataset.var : null, price = sel ? +sel.dataset.vp : p.price;
        return { key: 'merch:' + p.id + ':' + (vn || '-'), kind: 'merch', name: p.name, sub: (vn ? 'Ukuran ' + vn + ' · ' : '') + 'Pre-order', price, qty: +root.querySelector('.stepper .val').textContent, max: p.max, bg: p.bg, group: p.group, gc: p.gc };
      };
      root.querySelector('[data-addcart]').addEventListener('click', () => { S.addCart(item()); refreshBadge(root); F.toast('Ditambahkan ke keranjang'); });
      root.querySelector('[data-buynow]').addEventListener('click', () => { S.startCheckout([Object.assign({ id: 'direct' }, item())], 'direct'); F._navCount++; F.go('f13'); });
    },
  });

  /* Shop: kartu produk memilih produk yang dibuka di f10 */
  const PMAP = { 'Photocard Set Vol.2': 'pc', 'Light Stick v2': 'ls', 'Vinyl “Senja Kala”': 'vn', 'T-shirt Tour 2026': 'ts' };
  ['f07', 'f09d'].forEach((id) => {
    const b = F.screens[id]; if (!b) return;
    F.screen(id, Object.assign({}, b, {
      mount: (root) => {
        const c = b.mount && b.mount(root);
        root.querySelectorAll('[data-go="f10"]').forEach((el) => {
          const name = [...el.querySelectorAll('.bs,.h2,.h3')].map((x) => x.textContent.trim()).find((t) => PMAP[t]);
          el.addEventListener('click', () => { st().product = name ? PMAP[name] : 'pc'; S.save(); });
        });
        root.querySelectorAll('[data-go="f12"]').forEach((el) => { const d = el.querySelector('.dot'); if (d && !S.cartCount()) d.remove(); });
        return c;
      },
    }));
  });

  /* =========================================================
     11a Pesan tiket cheki (PO atau OTS di hari H) · 11c tiket acara
     ========================================================= */
  const EV = {
    f11a: { event: 'Idol Fest', date: 'Sab, 29 Nov', venue: 'GOR Bulungan', kind: 'cheki' },
    f11c: { event: '3rd Anniversary Live', date: 'Min, 14 Des', venue: 'Live house Kemang', kind: 'entry' },
  };
  const OTS_LEFT = { Lissa: 2, Velyne: 9, Prew: 4, Ai: 0, Debo: 6, Eiri: 7, Yola: 12, Arisu: 4, Tara: 0 };
  /* Konteks event yang dipesan: Amai Monogatari (PO) atau Yume Palette (OTS hari ini) */
  const ORDER_EV = {
    amai: { event: 'Idol Fest', group: 'Amai Monogatari', gc: 'pink', date: 'Sab, 29 Nov', venue: 'GOR Bulungan', bg: 'blue', members: () => D.members, gch: () => D.groupCheki, ots: false },
    yume: { event: 'Mangdu Fest', group: 'Yume Palette', gc: 'mint', date: 'Hari ini, 28 Nov', venue: 'Mangga Dua Square', bg: 'mint', members: () => D.yumeMembers, gch: () => D.yumeCheki, ots: true },
  };
  const curEv = () => ORDER_EV[st().orderEv] || ORDER_EV.amai;
  const isOts = () => curEv().ots || !!st().dayH;
  const evHead = (bg, t, s2) => card(`${art(bg, 56, 56, 36, 'cream', 14)}<div class="col g2 grow"><div class="bs">${t}</div><div class="cap muted" style="font-weight:400">${s2}</div></div>`, { row: true, style: 'align-items:center;gap:12px' });
  const memList = (ots) => card(curEv().members().map((m, i) => {
    const left = ots ? OTS_LEFT[m.name] : m.left, price = ots ? m.ots : m.po;
    return `${i ? F.hr() : ''}<div class="row g12" style="padding:12px 0;${left ? '' : 'opacity:.55'}">${avatar(m.color, 44)}
      <div class="col g0 grow"><span class="bs">${m.name}</span><span class="cap"><b style="font-weight:600">${F.rp(price)}</b> <span class="${left ? 'muted' : 'danger'}" style="font-weight:400">· ${left ? 'Sisa ' + left : 'Habis'}</span></span></div>
      ${left ? stepper(0, { price, key: m.name, max: Math.min(left, 10) }) : chip('Habis', 'white', 's', 'style="color:var(--muted)"')}</div>`;
  }).join(''), { style: 'gap:0;padding:4px 16px' });
  const groupRow = (ots) => {
    const ms = curEv().members(), gc = curEv().gch(), n = ms.length, price = ots ? gc.ots : gc.po;
    return `<div class="card bg-yellow row" style="border:0;align-items:center;gap:12px">
      <span class="row" style="gap:0">${ms.slice(0, 3).map((m, i) => `<span style="margin-left:${i ? -14 : 0}px;border:2px solid #fff;border-radius:50%;display:inline-flex">${avatar(m.color, 30)}</span>`).join('')}<span class="cic" style="width:34px;height:34px;margin-left:-14px;background:var(--ink);color:#fff;font-size:12px;font-weight:800;border:2px solid #fff">+${n - 3}</span></span>
      <div class="col g0 grow"><span class="bs">Cheki grup</span><span class="cap muted" style="font-weight:400">${F.rp(price)} · ${n} member</span></div>
      ${stepper(0, { price, key: 'Grup', max: 5 })}</div>`;
  };
  const sumBar = () => bottom(`<div class="row between"><span class="body muted" data-fsum>Belum ada tiket dipilih</span><span class="h3" data-total>Rp0</span></div>` + bbRow(`<button class="btn secondary" data-addcart data-need-qty disabled>${icon('cart-plus', 20)}Keranjang</button>` + btn('Pesan sekarang', { grow: true, attrs: 'data-buynow data-need-qty disabled' })));
  const sumText = (root, unit) => {
    const it = [...root.querySelectorAll('[data-stepper][data-key]')].map((s2) => [s2.dataset.key, +s2.querySelector('.val').textContent]).filter((x) => x[1] > 0);
    const n = it.reduce((a, x) => a + x[1], 0);
    root.querySelector('[data-fsum]').textContent = n ? `${n} ${unit} · ${it.map(([k, q]) => `${k} ${q}`).join(', ')}` : 'Belum ada tiket dipilih';
  };

  F.screen('f11a', {
    title: '11a Pesan Tiket Cheki (PO / OTS hari H)', group: 'fan',
    body: () => {
      const ots = isOts(), E = curEv();
      return `
      ${topCart('Pesan tiket cheki')}
      ${evHead(E.bg, E.event + ' · ' + E.group, E.date + ' · ' + E.venue)}
      ${ots
        ? `<div class="card bg-yellow row" style="border:0;align-items:center;gap:10px;padding:12px 14px">${chip('Hari ini', 'ink', 's')}<span class="cap" style="font-weight:600">Penjualan OTS dibuka di lokasi. Harga OTS berlaku; tiket langsung bisa dipakai check-in di booth.</span></div>`
        : `<div class="card row" style="align-items:center;gap:10px;padding:12px 14px">${icon('clock', 18)}<span class="cap" style="font-weight:400"><b>Harga PO</b> sampai 28 Nov, 20.00. Jika kuota masih ada, <b>OTS</b> dibuka di hari acara (mulai Rp40.000).</span></div>`}
      ${sh(ots ? 'Pilih member · harga OTS' : 'Pilih member & jumlah')}
      ${memList(ots)}
      ${sh('Cheki grup')}
      ${groupRow(ots)}
      ${hint('Harga diatur grup. Tiap member punya 1 QR. Nomor antrean didapat saat kamu check-in di booth pada hari acara.')}`;
    },
    bottom: sumBar,
    onChange: (root) => sumText(root, 'tiket'),
  });

  ['f11a', 'f11c'].forEach((id) => {
    const b = F.screens[id]; const ev = EV[id];
    const items = (root) => [...root.querySelectorAll('[data-stepper][data-key]')].map((s2) => {
      const k = s2.dataset.key, q = +s2.querySelector('.val').textContent, price = +s2.dataset.price;
      const isEntry = ev.kind === 'entry', E = isEntry ? { event: ev.event, date: ev.date, venue: ev.venue, group: 'Amai Monogatari', gc: 'pink', members: () => D.members } : curEv();
      const m = E.members().find((x) => x.name === k), ots = !isEntry && isOts();
      return q > 0 && {
        key: `${ev.kind}:${E.event}:${k}${ots ? ':ots' : ''}`, kind: ev.kind, name: isEntry ? `Tiket ${k}` : k === 'Grup' ? 'Cheki grup' : `Cheki · ${k}`,
        sub: `${E.event} · ${E.date}${ots ? ' · OTS' : ''}`, price, qty: q, max: 10, bg: isEntry ? 'blue' : m ? m.color : 'yellow',
        group: E.group, gc: E.gc, member: k, event: E.event, date: E.date, venue: E.venue, ots,
      };
    }).filter(Boolean);
    F.screen(id, Object.assign({}, b, {
      bottom: id === 'f11a' ? b.bottom : sumBar,
      mount: (root) => {
        if (id === 'f11c') { const tb = root.querySelector('.content .topbar'); if (tb) tb.outerHTML = topCart('Pesan tiket acara'); }
        sumText(root, 'tiket');
        root.querySelector('[data-addcart]').addEventListener('click', () => { items(root).forEach((i) => S.addCart(i)); refreshBadge(root); F.toast('Tiket ditambahkan ke keranjang'); });
        root.querySelector('[data-buynow]').addEventListener('click', () => { S.startCheckout(items(root).map((i, n) => Object.assign({ id: 'd' + n }, i)), 'direct'); F._navCount++; F.go('f13'); });
      },
      onChange: (root) => sumText(root, 'tiket'),
    }));
  });

  /* =========================================================
     12 Keranjang
     ========================================================= */
  let pendingDel = null;
  const groupBy = (arr) => arr.reduce((m, i) => ((m[i.group] = m[i.group] || []).push(i), m), {});
  const cartRow = (i) => `<div class="row top g12" data-cid="${i.id}">${art(i.bg, 64, 64, 40, 'cream', 14)}<div class="col g2 grow"><span class="bs">${esc(i.name)}</span><span class="cap muted" style="font-weight:400">${esc(i.sub)}</span><div class="row between" style="margin-top:6px"><span class="bs">${F.rp(i.price)}</span>${stepper(i.qty, { min: 0, max: i.max || 10, key: i.id })}</div></div></div>`;
  const cartTotals = (root) => {
    const sub = st().cart.reduce((a, i) => a + i.price * i.qty, 0), n = S.cartCount();
    const set = (sel, v) => { const e = root.querySelector(sel); if (e) e.textContent = v; };
    set('[data-csub]', `Subtotal (${n} barang)`); set('[data-csubv]', F.rp(sub)); set('[data-ctot]', F.rp(sub + (n ? 3000 : 0)));
    set('[data-ctitle]', `Keranjang (${n})`);
  };
  F.screen('f12', {
    title: '12 Keranjang', group: 'fan',
    body: () => {
      const c = st().cart;
      if (!c.length) return `
        ${top('Keranjang')}
        <div class="col g10" style="align-items:center;text-align:center;margin-top:70px">${mascot('yellow', 110)}<div class="h2" style="margin-top:8px">Keranjangmu masih kosong</div><div class="body muted">Simpan merch atau tiket cheki di sini, lalu bayar sekaligus.</div></div>
        ${btn('Belanja sekarang', { go: 'f07', full: true })}`;
      const g = groupBy(c);
      return `
        <div class="topbar">${ib('arrow-left', { back: true })}<div class="tb-title" data-ctitle>Keranjang (${S.cartCount()})</div><span class="ib hidden"></span></div>
        ${Object.keys(g).map((name) => card(`<div class="row g8">${avatar(g[name][0].gc, 24)}<span class="bs">${name}</span></div>${g[name].map(cartRow).join('')}`, { style: 'gap:14px' })).join('')}
        <div class="card row" style="align-items:center;gap:10px;padding:10px 12px 10px 16px">${icon('ticket', 20, 'var(--muted)')}<input class="grow" data-promo-in placeholder="Masukkan kode promo" style="border:0;outline:none;background:transparent;font-size:14px;min-width:0"/>${chip('Pakai', 'ink', 's', 'data-promo style="cursor:pointer"')}</div>
        <div class="col g6"><div class="row between"><span class="body muted" data-csub></span><span class="bs" data-csubv></span></div>${dl('Biaya layanan', 'Rp3.000')}</div>`;
    },
    bottom: () => (st().cart.length ? bottom(bbRow(`<div class="col g0" style="min-width:110px"><span class="cap muted" style="font-weight:400">Total</span><span class="h3" data-ctot></span></div>` + btn('Checkout', { grow: true, attrs: 'data-checkout' }))) : ''),
    onChange: (root) => {
      root.querySelectorAll('[data-stepper][data-key]').forEach((sp) => {
        const id = sp.dataset.key, q = +sp.querySelector('.val').textContent;
        const it = st().cart.find((i) => i.id === id); if (!it || it.qty === q) return;
        if (q === 0) { pendingDel = id; F.openSheet('del'); return; }
        S.setQty(id, q);
      });
      cartTotals(root);
    },
    sheets: {
      del: () => { const it = st().cart.find((i) => i.id === pendingDel) || { name: '' }; return F.sheet(`<div class="h3">Hapus dari keranjang?</div><div class="body muted">Apakah kamu ingin menghapus <b style="color:var(--ink)">${esc(it.name)}</b> dari keranjang?</div><div class="bb-row">${btn('Batal', { type: 'secondary', grow: true, attrs: 'data-del-no' })}${btn('Hapus', { type: 'danger', grow: true, attrs: 'data-del-yes' })}</div>`); },
    },
    sheetMount: {
      del: (ov) => {
        ov.querySelector('[data-del-yes]').addEventListener('click', () => { S.removeCart(pendingDel); pendingDel = null; F.closeSheet(); F.toast('Produk dihapus dari keranjang'); F.go('f12', true); });
        const cancel = () => { const sp = document.querySelector(`[data-stepper][data-key="${pendingDel}"] .val`); if (sp) sp.textContent = '1'; S.setQty(pendingDel, 1); pendingDel = null; F.closeSheet(); cartTotals(document.querySelector('#app .screen')); };
        ov.querySelector('[data-del-no]').addEventListener('click', cancel);
        ov.querySelector('.dim').addEventListener('click', cancel, { capture: true });
      },
    },
    mount: (root) => {
      cartTotals(root);
      const co = root.querySelector('[data-checkout]');
      if (co) co.addEventListener('click', () => { if (!st().cart.length) return; S.startCheckout(st().cart, 'cart'); F._navCount++; F.go('f13'); });
      const pr = root.querySelector('[data-promo]');
      if (pr) pr.addEventListener('click', () => { const v = root.querySelector('[data-promo-in]').value.trim(); F.toast(v ? `Kode “${v}” tidak berlaku untuk pesanan ini` : 'Masukkan kode promo dulu'); });
    },
  });

  /* =========================================================
     13 Checkout · 14 Metode Bayar · 15 QRIS · 16 Berhasil
     ========================================================= */
  const noCheckout = () => `${top('Checkout')}<div class="col g10" style="align-items:center;text-align:center;margin-top:70px">${mascot('blue', 100)}<div class="h3">Belum ada yang dipesan</div><div class="body muted">Pilih produk atau tiket dulu.</div></div>${btn('Ke Shop', { go: 'f07', full: true })}`;
  const shipCard = (ic, t, s, v, on) => `<div class="card tap ${on ? 'sel' : ''}" data-radio-card data-ship="${v}" style="gap:6px;padding:14px 16px"><div class="row between">${icon(ic, 22)}${radio(on, 'ship')}</div><span class="bs" style="margin-top:4px">${t}</span><span class="cap muted" style="font-weight:400">${s}</span></div>`;
  const sumCard = () => {
    const t = S.checkoutTotals(), g = groupBy(st().checkout.items);
    return `<span class="lab muted">Ringkasan</span>${Object.keys(g).map((n) => dl(n, F.rp(g[n].reduce((a, i) => a + i.price * i.qty, 0)))).join('')}${t.hasMerch ? dl('Ongkos kirim', t.ongkir ? F.rp(t.ongkir) : 'Gratis (ambil di acara)') : ''}${dl('Biaya layanan', F.rp(t.fee))}<div class="hr"></div>${dl('Total', F.rp(t.total), 'h3')}`;
  };
  F.screen('f13', {
    title: '13 Checkout', group: 'fan',
    body: () => {
      const c = st().checkout; if (!c || !c.items.length) return noCheckout();
      const g = groupBy(c.items), t = S.checkoutTotals();
      return `
      ${top('Checkout')}
      ${Object.keys(g).map((n) => `<span class="lab muted">${n} · ${g[n].reduce((a, i) => a + i.qty, 0)} item</span>${card(g[n].map((i) => `<div class="row g12">${art(i.bg, 48, 48, 30, 'cream', 12)}<div class="col g0 grow"><span class="bs">${esc(i.name)}</span><span class="cap muted" style="font-weight:400">${esc(i.sub)} · ${i.qty}×</span></div><span class="bs">${F.rp(i.price * i.qty)}</span></div>`).join(''), { style: 'gap:12px;margin-top:-6px' })}`).join('')}
      ${t.hasMerch ? `<span class="lab muted">Pengambilan merch</span>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:-6px">${shipCard('pin', 'Ambil di acara', 'Tanpa ongkir', 'pick', c.ship === 'pick')}${shipCard('truck', 'Kirim ke alamat', 'JNE Reguler · Rp18.000', 'send', c.ship === 'send')}</div>
        <div data-shipnote>${c.ship === 'pick' ? note('Ambil di booth grup saat acara. Tunjukkan QR pesanan saat mengambil.', 'mint', 'pin') : note('Dikirim ke: Rumah · Jl. Kemang Raya No. 12, Jakarta Selatan 12730.', 'blue', 'truck')}</div>` : ''}
      ${t.hasMerch && t.count > c.items.filter((i) => i.kind === 'merch').reduce((a, i) => a + i.qty, 0) ? hint('Tiket cheki/acara tidak dikirim. QR-nya masuk ke tab Tiket.') : ''}
      <div class="card" style="gap:10px" data-sum>${sumCard()}</div>
      ${note('Pengelola grup hanya melihat nama tampilan, member, dan jumlah tiket. Nomor HP tidak dibagikan; alamat hanya untuk pesanan yang dikirim.', 'mint', 'shield')}`;
    },
    bottom: () => (st().checkout && st().checkout.items.length ? bottom(bbRow(`<div class="col g0" style="min-width:110px"><span class="cap muted" style="font-weight:400">Total</span><span class="h3" data-ctotal>${F.rp(S.checkoutTotals().total)}</span></div>` + btn('Pilih pembayaran', { go: 'f14', grow: true }))) : ''),
    mount: (root) => {
      root.querySelectorAll('[data-ship]').forEach((c) => c.addEventListener('click', () => {
        st().checkout.ship = c.dataset.ship; S.save();
        root.querySelector('[data-shipnote]').innerHTML = c.dataset.ship === 'pick' ? note('Ambil di booth grup saat acara. Tunjukkan QR pesanan saat mengambil.', 'mint', 'pin') : note('Dikirim ke: Rumah · Jl. Kemang Raya No. 12, Jakarta Selatan 12730.', 'blue', 'truck');
        root.querySelector('[data-sum]').innerHTML = sumCard();
        root.querySelector('[data-ctotal]').textContent = F.rp(S.checkoutTotals().total);
      }));
    },
  });

  const payRow = (ic, bg, t, s, on, extra = '') => `<div class="card row tap ${on ? 'sel' : ''}" data-radio-card style="align-items:center;gap:12px;padding:14px 16px">${cic(ic, bg, 40, 20)}<div class="col g2 grow"><span class="bs">${t}</span><span class="cap muted" style="font-weight:400">${s}</span>${extra}</div>${radio(on, 'pay')}</div>`;
  F.screen('f14', {
    title: '14 Pilih Metode Bayar', group: 'fan',
    body: () => {
      const c = st().checkout; if (!c || !c.items.length) return noCheckout();
      const t = S.checkoutTotals();
      return `
      ${top('Metode pembayaran')}
      ${st().saldo > 0 ? `<div class="card row" style="align-items:center;gap:12px;padding:14px 16px">${cic('wallet', 'mint', 40, 20)}<div class="col g0 grow"><span class="bs">Saldo FAVO</span><span class="cap muted" style="font-weight:400">Tersedia ${F.rp(st().saldo)} · potong dari saldo</span></div>${toggle(c.useSaldo)}</div>` : ''}
      <div class="card bg-ink row" style="align-items:center;justify-content:space-between;padding:18px 16px"><div class="col g0"><span class="cap" style="color:var(--yellow);font-weight:400">Total bayar</span><span class="h1">${F.rp(t.total)}</span></div>${chip(t.count + ' item', 'yellow', 's', 'style="color:var(--ink)"')}</div>
      ${sh('Rekomendasi')}
      ${payRow('qr', 'mint', 'QRIS', 'Semua e-wallet &amp; m-banking', true, chip('Terverifikasi otomatis', 'mint', 's', 'style="align-self:flex-start;margin-top:4px"'))}
      ${sh('Metode lain')}
      ${payRow('wallet', 'blue', 'GoPay', 'Saldo Rp120.500')}
      ${payRow('wallet', 'pink', 'OVO', 'Hubungkan akun')}
      ${payRow('wallet', 'yellow', 'ShopeePay', 'Hubungkan akun')}
      ${payRow('wallet', 'cream', 'Virtual Account BCA', 'Dicek otomatis dalam 5 menit')}`;
    },
    bottom: () => (st().checkout && st().checkout.items.length ? bottom(btn('Bayar ' + F.rp(S.checkoutTotals().pay), { full: true, attrs: 'data-paybtn' })) : ''),
    onChange: (root) => { const tg = root.querySelector('[data-toggle]'); if (tg) { st().checkout.useSaldo = tg.classList.contains('on'); S.save(); } root.querySelector('[data-paybtn]').textContent = 'Bayar ' + F.rp(S.checkoutTotals().pay); },
    mount: (root) => { const b = root.querySelector('[data-paybtn]'); if (b) b.addEventListener('click', () => { F._navCount++; F.go(S.checkoutTotals().pay === 0 ? 'f16' : 'f15'); }); },
  });

  const b15 = F.screens.f15;
  F.screen('f15', Object.assign({}, b15, {
    body: () => {
      if (!st().checkout) return noCheckout();
      const t = S.checkoutTotals();
      return b15.body().replace(/<span class="h1">Rp[\d.]+<\/span>\s*(<span class="cap muted"[^>]*>Rp73\.000[^<]*<\/span>)?/, `<span class="h1">${F.rp(t.pay)}</span>${t.saldoUsed ? `<span class="cap muted" style="font-weight:400;margin-top:-8px">${F.rp(t.saldoUsed)} sudah dipotong dari Saldo FAVO</span>` : ''}`);
    },
  }));

  F.screen('f16', {
    title: '16 Pembayaran Berhasil', group: 'fan',
    body: () => {
      S.completeCheckout();
      const c = st().checkout || {}; const t = c.paid || { total: 0, saldoUsed: 0, pay: 0 };
      const items = c.items || []; const hasTicket = items.some((i) => i.kind !== 'merch'), hasMerch = items.some((i) => i.kind === 'merch');
      return `
      <div style="position:relative;align-self:center;margin-top:40px">${mascot('mint', 160)}<span class="cic" style="position:absolute;right:-6px;bottom:-4px;width:56px;height:56px;background:var(--ink)">${icon('check', 26, '#fff')}</span></div>
      <div class="h1 center" style="margin-top:12px">Pembayaran berhasil!</div>
      <div class="body muted center" style="margin-top:-4px">Pesanan #FV-2611-00${40 + (st().seq % 50)} sudah lunas. Status diperbarui otomatis, tidak perlu kirim bukti transfer.</div>
      <div class="card" style="gap:12px">${dl('Total pesanan', F.rp(t.total))}${t.saldoUsed ? dl('Saldo FAVO', '−' + F.rp(t.saldoUsed)) : ''}${dl(t.saldoUsed ? 'Dibayar via QRIS' : 'Metode', t.saldoUsed ? F.rp(t.pay) : 'QRIS')}${dl('Status', 'Dibayar')}</div>
      ${hasTicket ? note('Tiket sudah masuk ke tab Tiket, lengkap dengan QR per member.', 'yellow', 'check') : ''}
      ${hasMerch ? note('Pesanan merch masuk ke Pesanan Saya.', 'mint', 'package') : ''}
      <div class="col g12" style="margin-top:auto;padding-top:16px">${hasTicket ? btn('Lihat tiket saya', { go: 'f21', full: true }) : ''}${btn(hasTicket ? 'Kembali ke Beranda' : 'Lihat pesanan', { type: hasTicket ? 'secondary' : 'primary', go: hasTicket ? 'f04' : 'f18', full: true })}</div>`;
    },
  });

  /* =========================================================
     21 Tiket Saya · 22 QR · 22b Check-in · 22c OTS · 23 Antrean
     ========================================================= */
  const evGroups = () => st().tickets.reduce((m, t) => ((m[t.event] = m[t.event] || []).push(t), m), {});
  F.screen('f21', {
    title: '21 Tiket Saya', group: 'fan', nav: 'fan', active: 'Tiket',
    body: () => {
      const g = evGroups(), events = Object.keys(g).sort((x, y) => (g[x][0].status === 'batal') - (g[y][0].status === 'batal')), aktif = events.filter((e) => g[e][0].status !== 'batal').length;
      const head = `<div class="h1" style="margin-top:8px">Tiket saya</div><div class="row g8" style="margin-top:-6px">${chip(`Aktif (${aktif})`, 'ink', 's')}${chip('Riwayat', 'white', 's', 'data-go="f20b" style="cursor:pointer"')}</div>`;
      if (!events.length) return `${head}
        <div class="col g10" style="align-items:center;text-align:center;margin-top:50px">${mascot('pink', 110)}<div class="h2" style="margin-top:8px">Belum ada tiket</div><div class="body muted">Tiket cheki dan tiket acara yang kamu beli akan muncul di sini, lengkap dengan QR per member.</div></div>
        ${btn('Lihat cheki & acara', { full: true, go: 'f08' })}
        ${hint('Di hari acara, tiket OTS (on the spot) juga dibeli dari halaman yang sama, selama grup membukanya.')}`;
      return head + events.map((e) => {
        const ts = g[e], t0 = ts[0];
        if (t0.status === 'batal') return card(`<div class="row between top"><div class="col g0"><span class="h3">${e} · ${t0.group}</span><span class="cap muted">${t0.date} · ${t0.venue}</span></div>${chip('Dibatalkan', 'pink', 's')}</div><div class="hr"></div><div class="row g12">${cic('wallet', 'mint', 40, 20)}<div class="col g0 grow"><span class="bs" style="font-size:15px">Tiket masuk ${t0.member} · ${t0.qty} orang</span><span class="cap muted">Event dibatalkan · dana dikembalikan</span></div>${chip('Lihat detail', 'white', 's', 'data-go="f24a" style="cursor:pointer;padding:5px 10px"')}</div>`, { cls: 'tap', attrs: 'data-go="f24a"' });
        if (t0.kind === 'entry') return card(`<div class="row between top"><div class="col g0"><span class="h3">${e} · ${t0.group}</span><span class="cap muted">${t0.date} · ${t0.venue}</span></div>${chip('Tiket masuk', 'blue', 's')}</div><div class="hr"></div>${ts.map((t) => `<div class="row g12">${cic('ticket', 'blue', 40, 20)}<div class="col g0 grow"><span class="bs" style="font-size:15px">${t.member} · ${t.qty} orang</span><span class="cap muted">Dipindai di pintu masuk</span></div>${chip('Lihat QR', 'white', 's', 'data-go="f22d" style="cursor:pointer;padding:5px 10px"')}</div>`).join('')}`);
        const antre = ts.find((t) => t.status === 'antre'), belum = ts.some((t) => t.status === 'belum');
        ts.forEach((t) => { if (t.status === 'selesai') t.queue = t.queue || '—'; });
        return card(`<div class="row between top"><div class="col g0"><span class="h3">${e} · ${t0.group}</span><span class="cap muted">${t0.date} · ${t0.venue}</span></div>${antre ? chip('Antre ' + antre.queue, 'mint', 's') : chip('Belum check-in', 'yellow', 's')}</div><div class="hr"></div>
          ${ts.map((t) => `<div class="row g12">${avatar(t.color, 40)}<div class="col g0 grow"><span class="bs" style="font-size:15px">${t.member === 'Grup' ? 'Cheki grup' : t.member} · ${t.qty} tiket${t.ots ? ' (OTS)' : ''}</span><span class="cap muted">${t.status === 'selesai' ? 'Sesi cheki selesai' : t.status === 'antre' ? 'Nomor ' + t.queue : '1 QR untuk semua tiket ' + t.member}</span></div>${t.status === 'selesai' ? chip('Beri ulasan', 'yellow', 's', 'data-go="f20b" style="cursor:pointer;padding:5px 10px"') : chip(t.status === 'antre' ? 'Lihat antrean' : 'Lihat QR', t.status === 'antre' ? 'mint' : 'white', 's', `data-go="${t.status === 'antre' ? 'f23' : 'f22'}" data-mem="${t.member}" style="cursor:pointer;padding:5px 10px"`)}</div>`).join('')}
          ${belum ? btn('Check-in di booth', { full: true, go: 'f22b' }) : ''}`);
      }).join('') + F.listItem('pin', 'mint', 'Denah booth & alur check-in', 'Check-in → antre → QR dipindai → foto', { go: 'f08b' });
    },
    mount: (root) => root.querySelectorAll('[data-mem]').forEach((c) => c.addEventListener('click', () => { st().selMember = c.dataset.mem; S.save(); })),
  });

  F.screen('f22', {
    title: '22 Tiket QR', group: 'fan',
    body: () => {
      const ts = S.chekiTickets();
      if (!ts.length) return `${top('Tiket cheki')}<div class="col g10" style="align-items:center;text-align:center;margin-top:70px">${mascot('pink', 100)}<div class="h3">Belum ada tiket cheki</div></div>${btn('Pesan tiket cheki', { go: 'f11a', full: true })}`;
      const sel = ts.find((t) => t.member === st().selMember) || ts[0];
      return `
      ${top('Tiket cheki', 'share', { rightToast: 'Tautan tiket disalin' })}
      <div class="row g8 wrap">${ts.map((t) => chip(`${t.member} · ${t.qty} tiket`, t === sel ? 'ink' : 'white', 's', `data-group="mem" data-m="${t.member}" style="cursor:pointer"`)).join('')}</div>
      <div class="card" style="padding:0;gap:0;overflow:hidden">
        <div class="row g12" data-head style="background:var(--${sel.color});padding:16px">${avatar('white', 44, sel.color)}<div class="col g0"><span class="lab" data-lab>Cheki · ${sel.member}</span><span class="h3" style="font-size:17px">${sel.event}</span><span class="cap" style="font-weight:400">${sel.group}</span></div></div>
        <div class="col g10" style="align-items:center;padding:12px 16px 16px">
          <div data-qr>${F.qr(sel.member.length * 7 + 3, 190)}</div>
          <span class="cap muted" data-code>FV-TK-8842-${sel.member.toUpperCase()}</span>
          <div class="row between" style="width:100%;margin-top:6px">
            <div class="col g0"><span class="cap muted" style="font-weight:400">Tanggal</span><span class="bs">29 Nov</span></div>
            <div class="col g0" style="align-items:center"><span class="cap muted" style="font-weight:400">Jumlah</span><span class="bs" data-qty>${sel.qty} cheki</span></div>
            <div class="col g0" style="align-items:flex-end"><span class="cap muted" style="font-weight:400">Antrean</span><span class="bs" data-q>${sel.queue || 'Belum'}</span></div>
          </div>
        </div>
      </div>
      ${note(sel.queue ? 'Saat nomormu dipanggil, tunjukkan QR ini ke staf untuk dipindai.' : 'QR ini dipindai staf saat giliranmu tiba. Check-in dulu di booth untuk mendapat nomor antrean.', 'yellow', 'qr')}
      ${sel.queue ? `<span class="cap center tap" data-simscan style="text-decoration:underline;font-weight:400">Simulasikan QR dipindai staf</span>` : ''}`;
    },
    mount: (root) => {
      const sim = root.querySelector('[data-simscan]'); if (!sim) return;
      const done = () => {
        const sel = S.chekiTickets().find((t) => t.member === st().selMember) || S.chekiTickets()[0];
        if (sel) { sel.status = 'selesai'; S.save(); }
        F.toast('QR dipindai · selamat menikmati sesi cheki!');
        setTimeout(() => { F._navCount++; F.go('f20b'); }, 1300);
      };
      sim.addEventListener('click', done);
      root.querySelector('[data-qr]').addEventListener('click', done);
    },
    bottom: () => { const ts = S.chekiTickets(); return ts.length && ts.some((t) => t.status === 'belum') ? bottom(btn('Check-in di booth', { full: true, go: 'f22b' })) : ''; },
    onSelect: (g, t) => { if (g === 'mem') { st().selMember = t.dataset.m; S.save(); F.go('f22', true); } },
  });

  const b22b = F.screens.f22b;
  F.screen('f22b', Object.assign({}, b22b, {
    mount: (root) => {
      const ok = root.querySelector('[data-ok]');
      { const tk = S.chekiTickets().find((t) => t.status === 'belum') || S.chekiTickets()[0]; const ds = root.querySelector('.content .body.muted'); if (tk && ds) ds.textContent = 'Pindai QR yang ditempel di meja booth ' + tk.group + '. Nomor antrean langsung kamu dapat setelah check-in.'; }
      const scan = () => {
        const fr = root.querySelector('[data-frame]');
        fr.style.borderStyle = 'solid'; fr.style.borderColor = 'var(--mint)'; fr.innerHTML = icon('check', 64, 'var(--mint)', 3);
        root.querySelector('[data-scan-txt]').textContent = 'QR booth terbaca';
        root.querySelector('[data-scan-link]').classList.add('hidden');
        const done = S.checkIn(), all = S.chekiTickets().filter((t) => t.status === 'antre');
        if (done.length || all.length) {
          const t = (done[0] || all[0]);
          ok.innerHTML = card(`${cic('check', 'white', 40, 20)}<div class="col g0"><span class="bs">Check-in berhasil · 13.05</span><span class="cap">Nomor antreanmu ${t.queue} (${t.member})</span></div>`, { row: true, bg: 'mint', style: 'align-items:center;border:0' });
        } else {
          ok.innerHTML = card(`${cic('alert', 'white', 40, 20)}<div class="col g0"><span class="bs">Belum ada tiket untuk event ini</span><span class="cap">Check-in hanya untuk pemilik tiket. Beli tiket cheki dulu; di hari acara tersedia harga OTS.</span></div>`, { row: true, bg: 'yellow', style: 'align-items:center;border:0' });
          const btnA = root.querySelector('.bottombar .btn'); if (btnA) { btnA.textContent = 'Beli tiket cheki'; btnA.dataset.go = 'f11a'; }
        }
        ok.classList.remove('hidden');
      };
      root.querySelector('[data-scan]').addEventListener('click', scan);
      root.querySelector('[data-scan-link]').addEventListener('click', scan);
    },
  }));

  /* OTS tidak lagi punya layar sendiri: dibeli lewat 11a saat hari H */
  delete F.screens.f22c; F.order.splice(F.order.indexOf('f22c'), 1);

  /* Antrean & giliran memakai nomor dari tiket yang sudah check-in */
  const myQ = () => { const a = S.chekiTickets().filter((t) => t.status === 'antre'); return a.find((t) => t.member === st().selMember) || a.find((t) => t.id === st().lastQ) || a[0]; };
  ['f23', 'f23b'].forEach((id) => {
    const b = F.screens[id];
    F.screen(id, Object.assign({}, b, {
      body: () => {
        const q = myQ(); let h = b.body();
        if (q) h = h.split('A-024').join(q.queue).split('Booth Lissa').join('Booth ' + q.member).split('booth Lissa').join('booth ' + q.member).split('QR Lissa').join('QR ' + q.member);
        return h;
      },
    }));
  });

  /* Navbar selalu ada di layar utama (profil artis, cari, komunitas, channel) */
  ['f09a', 'f09b', 'f09c', 'f09d', 'f09f', 'f27', 'f04s', 'fe1'].forEach((id) => {
    const b = F.screens[id]; if (!b) return;
    if (b.raw) { const r = b.raw; F.screen(id, Object.assign({}, b, { raw: () => r() + F.navbar('fan', 'Beranda') })); }
    else if (!b.nav) F.screen(id, Object.assign({}, b, { nav: 'fan', active: 'Beranda' }));
  });

  /* Shop · Cheki & Acara: event Yume Palette hari ini (OTS) + konteks pesanan */
  const b08 = F.screens.f08;
  F.screen('f08', Object.assign({}, b08, {
    mount: (root) => {
      const c = b08.mount && b08.mount(root);
      root.querySelectorAll('[data-go="f11a"], [data-go="f08b"]').forEach((el) => el.addEventListener('click', () => { st().orderEv = 'amai'; S.save(); }, true));
      const nt = root.querySelector('.note');
      if (nt) {
        nt.insertAdjacentHTML('afterend', card(`
          <div class="row between"><div class="row g8">${chip('HARI INI', 'ink', 's')}${chip('OTS dibuka', 'yellow', 's')}</div><span class="cap muted" style="font-weight:400">28 Nov</span></div>
          <div class="row g12">${art('mint', 56, 56, 36, 'cream', 14)}<div class="col g2 grow"><div class="bs">Mangdu Fest · Yume Palette</div><div class="row g6 cap muted" style="font-weight:400">${icon('pin', 14)}Mangga Dua Square · DS 14.00–16.00</div></div></div>
          ${btn('Pesan tiket cheki', { full: true, attrs: 'data-yume' })}`, { style: 'gap:10px;padding:12px', attrs: 'data-yume-card' }));
        root.querySelector('[data-yume]').addEventListener('click', () => { st().orderEv = 'yume'; S.save(); F._navCount++; F.go('f11a'); });
      }
      return c;
    },
  }));
  /* Layar lain yang membuka 11a (notifikasi, profil, feed) memakai event Amai Monogatari */
  ['f04', 'f06', 'f09a', 'f08b'].forEach((id) => {
    const b = F.screens[id]; if (!b) return;
    F.screen(id, Object.assign({}, b, { mount: (root) => { const c = b.mount && b.mount(root); root.querySelectorAll('[data-go="f11a"]').forEach((el) => el.addEventListener('click', () => { st().orderEv = 'amai'; S.save(); }, true)); return c; } }));
  });
})();
