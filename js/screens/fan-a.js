/* =========================================================
   PENGGEMAR · Bagian A
   1 · Akses, Onboarding & Beranda  |  2 · Shop & Pembelian
   ========================================================= */
(function () {
  const F = window.FAVO, D = F.data;
  const { icon, mascot, avatar, art, chip, btn, ib, cic, top, sh, card, input, toggle, stepper, note, hint, dl, bottom, bbRow, buyBar, story } = F;

  /* ---------- 01 Sambutan ---------- */
  F.screen('f01', {
    title: '01 Sambutan', group: 'fan',
    body: () => `
      <div class="row" style="gap:6px;margin-top:8px"><span class="row g2"><i style="width:9px;height:12px;border-radius:50%;background:#111;display:block"></i><i style="width:9px;height:12px;border-radius:50%;background:#111;display:block"></i></span><div class="col g0"><span class="h3" style="line-height:18px">FAVO</span><span class="lab" style="font-size:7px;line-height:8px">fan commerce</span></div></div>
      <div style="position:relative;height:300px;margin-top:8px">
        <div style="position:absolute;left:10px;top:20px">${mascot('cream', 150)}</div>
        <div style="position:absolute;right:20px;top:110px">${mascot('yellow', 150)}</div>
        <div style="position:absolute;right:40px;top:10px">${mascot('pink', 60)}</div>
      </div>
      <div class="h1" style="font-size:26px;line-height:34px">Dekat dengan idolmu, semua di satu tempat.</div>
      <div class="body muted">Ikuti kabar dan story idol, belanja merch PO, beli sesi cheki, dan simpan tiket antrean tanpa pindah aplikasi.</div>`,
    bottom: () => bottom(btn('Mulai Sekarang', { go: 'f02', full: true }) + `<div class="cap muted center">Sudah punya akun? <b class="tap" data-go="f02" style="color:var(--ink)">Masuk</b></div>`),
  });

  /* ---------- 02 Masuk / Daftar ---------- */
  F.screen('f02', {
    title: '02 Masuk / Daftar', group: 'fan',
    body: () => `
      ${top('')}
      <div class="row g12">${mascot('yellow', 44)}<div class="col g0"><div class="h2">Buat akun FAVO</div><div class="cap muted">Cukup email dan kata sandi.</div></div></div>
      ${input('Email atau nomor HP', '', { ph: 'raka@email.com' })}
      ${input('Kata sandi', '', { ph: '••••••••', type: 'password' })}
      ${btn('Daftar', { go: 'f03', full: true })}
      <div class="row g10"><span class="hr" style="flex:1"></span><span class="cap muted">atau</span><span class="hr" style="flex:1"></span></div>
      ${btn('Lanjut dengan Google', { type: 'secondary', go: 'f03', full: true })}
      ${note('Data minimal: FAVO hanya meminta data yang dibutuhkan untuk transaksi. Atur kapan saja di Privasi & Data.', 'mint', 'shield')}
      <div class="cap muted center" style="margin-top:auto">Sudah punya akun? <b class="tap" data-go="f04" style="color:var(--ink)">Masuk</b></div>`,
  });

  /* ---------- 03 Pilih Idol Favorit ---------- */
  F.screen('f03', {
    title: '03 Pilih Idol Favorit', group: 'fan',
    body: () => `
      <div class="row" style="justify-content:flex-end"><span class="cap muted tap" data-go="fe1">Lewati</span></div>
      <div class="h1" style="font-size:28px;line-height:36px">Ikuti grup<br/>favoritmu</div>
      <div class="body muted">Pantau aktivitas grup favoritmu dengan mengikuti mereka.</div>
      <div class="row g6" style="overflow-x:auto">${F.ib('search', { size: 18 })}${chip('Semua', 'ink', 'm', 'data-group="cat"')}${chip('Idol Group', 'white', 'm', 'data-group="cat"')}${chip('Penyanyi', 'white', 'm', 'data-group="cat"')}${chip('Band', 'white', 'm', 'data-group="cat"')}</div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px 10px">
        ${D.groups.map((g, i) => `
          <div class="col g2 tap" data-follow style="align-items:center;text-align:center">
            <span style="position:relative;display:inline-block">
              <span class="avatar" style="width:96px;height:96px;background:var(--${g.color});border:3px solid ${i < 3 ? 'var(--ink)' : 'transparent'}">${mascot('cream', 70)}</span>
              <span class="cic fcheck ${i < 3 ? '' : 'hidden'}" style="position:absolute;right:2px;bottom:2px;width:28px;height:28px;background:var(--yellow);border:2px solid var(--ink)">${icon('check', 14)}</span>
            </span>
            <span class="bs">${g.name}</span><span class="cap muted">${g.type}</span>
          </div>`).join('')}
      </div>`,
    bottom: () => bottom(`<div class="cap muted center" data-count>3 grup dipilih</div>` + btn('Ikuti 3 grup', { go: 'f04', full: true, attrs: 'data-follow-btn' })),
    mount: (root) => {
      const upd = () => {
        const n = root.querySelectorAll('[data-follow].on, [data-follow][data-on]').length;
        root.querySelector('[data-count]').textContent = n + ' grup dipilih';
        const b = root.querySelector('[data-follow-btn]'); b.lastChild.textContent = n ? `Ikuti ${n} grup` : 'Pilih minimal 1 grup'; b.disabled = !n;
      };
      root.querySelectorAll('[data-follow]').forEach((el, i) => {
        if (i < 3) el.dataset.on = '1';
        el.addEventListener('click', () => {
          const on = !el.dataset.on; if (on) el.dataset.on = '1'; else delete el.dataset.on;
          el.querySelector('.avatar').style.borderColor = on ? 'var(--ink)' : 'transparent';
          el.querySelector('.fcheck').classList.toggle('hidden', !on); upd();
        });
      });
    },
  });

  /* ---------- 04 Beranda (Feed) ---------- */
  const post = (o) => `
    <div class="col g0" style="margin:0 -20px;background:var(--cream)">
      <div class="row g10" style="padding:12px 20px"><span class="tap" data-vg="${o.name}">${avatar(o.color, 36)}</span><div class="col g0 grow"><div class="row g6 tap" data-vg="${o.name}" style="align-self:flex-start"><span class="bs">${o.name}</span>${icon('verified', 16)}</div><span class="cap ${o.promo ? '' : 'muted'}">${o.promo ? 'Dipromosikan' : o.time}</span></div><span class="tap" data-sheet="report">${icon('more', 22)}</span></div>
      <div style="position:relative">${art(o.bg, '100%', 260, 150, 'cream', 0)}<span class="chip white s" style="position:absolute;top:12px;right:12px">1/3</span></div>
      <div style="padding:10px 20px" class="col g6">
        <div class="row between"><div class="row g16"><span class="tap fa-like" data-like-post="${o.handle}">${icon('heart', 24)}</span><span class="tap" data-sheet="comments" data-cpost="${o.handle}">${icon('message', 24)}</span><span class="tap" data-toast="Tautan postingan disalin">${icon('send', 24)}</span></div>${icon('bookmark', 24)}</div>
        <div class="bs"><span data-likes="${o.handle}" data-base="${o.likes.replace('.', '')}">${o.likes}</span> suka</div>
        <div class="body" data-cap><b>${o.handle}</b>&nbsp; <span data-captext>${o.caption}</span></div>
        ${o.jp ? `<span class="cap muted tap" data-translate>Lihat terjemahan</span>` : ''}
        ${card(`${art('blue', 44, 44, 30)}<div class="col g0 grow"><div class="bs">${o.cardTitle}</div><div class="cap muted">${o.cardSub}</div></div>${chip('Pesan Sekarang', 'ink', 's')}`, { row: true, go: o.cardGo, style: 'align-items:center;padding:10px 12px;gap:10px' })}
        <span class="cap muted tap" data-sheet="comments" data-cpost="${o.handle}">Lihat semua <span data-ccount="${o.handle}">128</span> komentar</span>
      </div>
    </div>`;
  F.screen('f04', {
    title: '04 Beranda (Feed)', group: 'fan', nav: 'fan', active: 'Beranda',
    body: () => `
      <div class="row between"><div class="row g6"><span class="row g2"><i style="width:9px;height:12px;border-radius:50%;background:#111;display:block"></i><i style="width:9px;height:12px;border-radius:50%;background:#111;display:block"></i></span><div class="col g0"><span class="h3" style="line-height:18px">FAVO</span><span class="lab" style="font-size:7px;line-height:8px">fan commerce</span></div></div><div class="row g8">${ib('search', { go: 'f04s' })}${ib('bell', { go: 'f06', dot: 3 })}</div></div>
      <div class="hscroll">${story('Amai Monogatari', 'pink', { live: true, go: 'f05c' })}${story('Yume Palette', 'mint', { go: 'f05' })}${story('Reality Club', 'blue', { seen: true, go: 'f05' })}${story('Naykilla', 'yellow', { sug: true, go: 'f05b' })}${story('Kohi Sekai', 'pink', { sug: true, go: 'f05' })}</div>
      ${post({ name: 'Amai Monogatari', color: 'pink', time: '2 mnt', bg: 'pink', likes: '2.418', handle: 'amaimonogatari', jp: true, caption: 'アイドルフェスまであと4日！土曜日のチェキ会で待ってるね💛', cardTitle: 'Cheki Idol Fest', cardSub: 'Sesi dibuka · mulai Rp35.000', cardGo: 'f11a' })}
      ${post({ name: 'Yume Palette', color: 'mint', promo: true, bg: 'mint', likes: '1.106', handle: 'yumepalette', caption: 'Light Stick v2 edisi terbatas, PO dibuka sampai 30 Nov! 💚', cardTitle: 'Light Stick v2', cardSub: 'Edisi terbatas · Rp250.000', cardGo: 'f10' })}
      ${post({ name: 'Reality Club', color: 'blue', time: '3 jam', bg: 'blue', likes: '864', handle: 'realityclub', caption: 'Teaser single baru, rilis Jumat ini 🎧', cardTitle: 'Reality Club · Profil', cardSub: 'Dengar teaser di Karya', cardGo: 'f09a' })}`,
    mount: (root) => {
      const S = F.store, st = S.s;
      const fmtN = (n) => n.toLocaleString('id-ID');
      root.querySelectorAll('[data-like-post]').forEach((b) => {
        const h = b.dataset.likePost, cnt = root.querySelector(`[data-likes="${h}"]`);
        const paint = () => { const on = !!st.liked[h]; b.classList.toggle('on', on); cnt.textContent = fmtN(+cnt.dataset.base + (on ? 1 : 0)); };
        paint();
        b.addEventListener('click', () => { st.liked[h] = !st.liked[h]; S.save(); paint(); if (st.liked[h]) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); } });
      });
      root.querySelectorAll('[data-ccount]').forEach((c) => (c.textContent = 128 + ((st.comments[c.dataset.ccount] || []).length)));
      root.querySelectorAll('[data-cpost]').forEach((b) => b.addEventListener('click', () => { F._cpost = b.dataset.cpost; }, true));
      root.querySelectorAll('[data-vg]').forEach((b) => b.addEventListener('click', () => { st.viewGroup = b.dataset.vg; S.save(); F._navCount++; F.go('f09a'); }));
      root.querySelectorAll('[data-translate]').forEach((t) => {
        const cap = t.parentElement.querySelector('[data-captext]'); const orig = cap.textContent;
        t.addEventListener('click', () => {
          const tr = t.dataset.on;
          cap.textContent = tr ? orig : '4 hari lagi menuju Idol Fest! Kami tunggu di sesi cheki hari Sabtu ya 💛';
          t.textContent = tr ? 'Lihat terjemahan' : 'Diterjemahkan dari bahasa Jepang · Lihat versi asli';
          if (tr) delete t.dataset.on; else t.dataset.on = '1';
        });
      });
    },
    sheetMount: {
      comments: (ov) => {
        const S = F.store, st = S.s, h = F._cpost || 'amaimonogatari';
        const list = ov.querySelector('[data-clist]'), inp = ov.querySelector('[data-cinput]'), send = ov.querySelector('[data-csend]');
        const row = (t) => `<div class="row top g10">${F.avatar('yellow', 32)}<div class="col g2 grow"><div class="row g6"><span class="bs">@${st.uname || 'kamu'}</span><span class="cap muted">baru saja</span></div><span class="body">${t}</span></div></div>`;
        list.innerHTML = (st.comments[h] || []).map(row).join('');
        const upd = () => (send.style.opacity = inp.value.trim() ? 1 : 0.35);
        const go = () => {
          const v = inp.value.trim(); if (!v) return;
          const safe = v.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
          (st.comments[h] = st.comments[h] || []).push(safe); S.save();
          list.insertAdjacentHTML('beforeend', row(safe)); inp.value = ''; upd();
          const c = document.querySelector(`[data-ccount="${h}"]`); if (c) c.textContent = 128 + st.comments[h].length;
          list.lastElementChild.scrollIntoView({ block: 'nearest' });
        };
        inp.addEventListener('input', upd); inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
        send.addEventListener('click', go);
      },
    },
    sheets: {
      comments: () => F.sheet(`
        <div class="h3">Komentar</div>
        ${[['Amai Monogatari ✓', 'pink', 'Makasih semuanya! Sampai ketemu Sabtu 💛', '2j'], ['fajar.r', 'mint', 'Semangat latihannya!', '1j'], ['nadia.s', 'blue', 'Lissa lucu banget pas bagian reff 😆', '40m']].map(([n, c, t, tm]) => `<div class="row top g10">${avatar(c, 32)}<div class="col g2 grow"><div class="row g6"><span class="bs">${n}</span><span class="cap muted">${tm}</span></div><span class="body">${t}</span></div><span class="tap" data-sheet="report">${icon('more', 18, 'var(--muted)')}</span></div>`).join('')}
        <div data-clist class="col g12"></div>
        <div class="row g8"><input class="minifield" data-cinput style="flex:1;padding:12px 14px;border-radius:999px;font-size:16px" placeholder="Tulis komentar…"/><button class="cic" data-csend aria-label="Kirim komentar" style="width:44px;height:44px;background:var(--ink);opacity:.35">${icon('send', 20, '#fff')}</button></div>`),
      report: () => F.sheet(`
        <div class="h3">Laporkan komentar</div>
        <div class="cap muted">Laporan bersifat anonim dan ditinjau pengelola grup serta admin FAVO.</div>
        ${['Menanyakan data pribadi member', 'Pelecehan atau konten seksual', 'Ujaran kebencian', 'Spam / penipuan'].map((l, i) => `<div class="row g12 tap" data-radio-card style="padding:6px 0">${F.radio(i === 0, 'rep')}<span class="body">${l}</span></div>`).join('')}
        <div class="bb-row">${btn('Sembunyikan saja', { type: 'secondary', close: true, toast: 'Komentar disembunyikan' })}${btn('Kirim laporan', { grow: true, close: true, toast: 'Laporan terkirim' })}</div>`),
    },
  });

  /* ---------- Gaya lokal bagian A (f05–f17, fe1) ---------- */
  (function () {
    if (document.getElementById('fan-a-css')) return;
    const s = document.createElement('style');
    s.id = 'fan-a-css';
    s.textContent = `
      .fa-full{position:absolute;inset:0;display:flex;flex-direction:column;overflow:hidden}
      .fa-sbars{display:flex;gap:4px;padding:0 12px;flex:none}
      .fa-sbars i{flex:1;height:3px;border-radius:2px;background:rgba(255,255,255,.4);overflow:hidden;display:block}
      .fa-sbars i b{display:block;height:100%;width:0;background:#fff}
      .fa-reply{flex:1;min-width:0;height:48px;border-radius:999px;background:transparent;padding:0 18px;outline:none;color:inherit;font-size:14px}
      .fa-reply::placeholder{color:inherit;opacity:.75}
      .fa-bubble{align-self:flex-start;background:rgba(255,255,255,.9);color:var(--ink);border-radius:14px;padding:6px 10px;font-size:13px;line-height:18px;max-width:82%}
      .fa-bubble b{font-weight:700;margin-right:6px}
      .fa-bubble.gift{background:var(--yellow)}
      .fa-gift{background:var(--cream);border:2px solid transparent;border-radius:16px;padding:12px 4px 10px;display:flex;flex-direction:column;align-items:center;gap:0;cursor:pointer}
      .fa-gift.sel{background:var(--yellow);border-color:var(--ink)}
      .fa-gift .em{font-size:22px;line-height:32px}
      .fa-idol{display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer;flex:none}
      .fa-idol .ring{width:70px;height:70px;border-radius:50%;border:3px solid transparent;display:flex;align-items:center;justify-content:center}
      .fa-idol.sel .ring{border-color:var(--ink)}
      .fa-idol.sel .cap{font-weight:800}
      .fa-opt.sel{background:var(--yellow)}
      .fa-cd{background:var(--white);color:var(--ink);border-radius:14px;padding:8px 0 6px;text-align:center;flex:1;display:flex;flex-direction:column}
      .fa-dis{opacity:.45}
      .fa-tdot{display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--danger);margin-left:4px;vertical-align:middle}
      .fa-line{height:6px;border-radius:3px;background:var(--line)}
    `;
    document.head.appendChild(s);
  })();

  /* =========================================================
     05 Story Idol · 05b Story Promosi
     ========================================================= */
  const storyRaw = (o) => `
    <div class="fa-full" style="background:${o.bg};color:${o.fg}">
      ${F.statusbar(o.fg === '#fff')}
      <div class="fa-sbars">${[0, 1, 2].map((i) => `<i><b ${i === o.done ? 'data-sbar' : ''} style="${i < o.done ? 'width:100%' : ''}"></b></i>`).join('')}</div>
      <div class="row g10" style="padding:12px 16px">${avatar('pink', 36)}<div class="col g0 grow"><div class="row g6"><span class="bs">${o.name}</span>${icon('verified', 16)}</div><span class="cap" style="opacity:.85">${o.sub}</span></div><span class="tap" data-toast="Story disembunyikan dari beranda">${icon('more', 24)}</span><span class="tap" data-back style="margin-left:8px">${icon('x', 24)}</span></div>
      <div style="flex:1;min-height:0;margin:${o.panel ? '0 12px' : '0'};background:${o.panel || 'transparent'};border-radius:20px;padding:${o.panel ? '22px 16px 16px' : '16px 26px 0'};display:flex;flex-direction:column;position:relative">
        <div class="h1 center" style="color:var(--ink)">${o.title}</div>
        <div style="flex:1;display:flex;align-items:center;justify-content:center">${mascot('cream', 180)}</div>
        <div class="card" style="gap:4px;position:relative;z-index:2;border:0;color:var(--ink)"><span class="lab muted">${o.lab}</span><span class="h3" style="font-size:17px">${o.ctaTitle}</span><span class="cap muted" style="font-weight:400">${o.ctaSub}</span>${btn('Pesan sekarang', { type: 'yellow', full: true, go: o.go, style: 'margin-top:10px;min-height:48px' })}</div>
        ${o.prev ? `<div data-prev style="position:absolute;top:0;left:0;width:35%;bottom:180px;z-index:1;cursor:pointer"></div>` : ''}
        <div data-next style="position:absolute;top:0;right:0;width:50%;bottom:180px;z-index:1;cursor:pointer"></div>
      </div>
      <div class="row g12" style="padding:14px 16px 26px"><input class="fa-reply" placeholder="Balas ke ${o.name}…" style="border:1.5px solid ${o.fg === '#fff' ? 'rgba(255,255,255,.75)' : 'rgba(255,255,255,.9)'};${o.fg === '#fff' ? '' : 'color:#fff'}"/><span class="tap" data-like>${icon('heart', 26, o.fg === '#fff' ? '#fff' : '#fff')}</span><span class="tap" data-toast="Story dibagikan">${icon('send', 26, '#fff')}</span></div>
    </div>`;
  const storyMount = (next, prev) => (root) => {
    const bar = root.querySelector('[data-sbar]');
    let t;
    requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.transition = 'width 6s linear'; bar.style.width = '100%'; }));
    if (next) t = setTimeout(() => F.go(next, true), 6000);
    root.querySelector('[data-next]').addEventListener('click', () => { if (next) F.go(next, true); else F.back(); });
    const p = root.querySelector('[data-prev]');
    if (p) p.addEventListener('click', () => F.go(prev, true));
    root.querySelector('.fa-reply').addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.value.trim()) { e.target.value = ''; F.toast('Balasan terkirim'); } });
    root.querySelector('[data-like]').addEventListener('click', (e) => { const s = e.currentTarget.querySelector('svg'); const on = s.getAttribute('fill') !== 'none' && s.getAttribute('fill'); s.setAttribute('fill', on ? 'none' : 'var(--danger)'); s.setAttribute('stroke', on ? '#fff' : 'var(--danger)'); });
    return () => clearTimeout(t);
  };

  F.screen('f05', {
    title: '05 Story Idol', group: 'fan',
    raw: () => storyRaw({ bg: 'var(--ink)', fg: '#fff', done: 0, name: 'Amai Monogatari', sub: '2 jam lalu', panel: 'var(--mint)', title: 'H-4 menuju<br/>Idol Fest!', lab: 'Sesi cheki dibuka', ctaTitle: 'Idol Fest · Sab, 29 Nov', ctaSub: 'Sisa 42 slot · mulai Rp35.000', go: 'f11a' }),
    mount: storyMount('f05b'),
  });

  F.screen('f05b', {
    title: '05b Story · Promosi', group: 'fan',
    raw: () => storyRaw({ bg: 'var(--blue)', fg: '#fff', done: 1, name: 'Yume Palette', sub: 'Promosi', title: 'Light Stick v2 PO dibuka!', lab: 'Edisi terbatas', ctaTitle: 'Light Stick v2 · Yume Palette', ctaSub: 'PO tutup 30 Nov · Rp250.000', go: 'f10', prev: true }),
    mount: storyMount(null, 'f05'),
  });

  /* =========================================================
     05c Live Idol · 05d Kirim Gift
     ========================================================= */
  const GIFTS = [['🌸', 'Bunga', 2000], ['💛', 'Hati', 5000], ['🎤', 'Mic', 10000], ['🌟', 'Lightstick', 25000], ['🎂', 'Kue', 50000], ['👑', 'Mahkota', 100000]];
  const liveRaw = () => `
    <div class="fa-full" style="background:var(--pink)">
      ${F.statusbar()}
      <div class="row g10" style="padding:6px 16px">${avatar('white', 36, 'pink')}<div class="col g0 grow" style="min-width:0"><span class="bs">Amai Monogatari</span><span class="cap ellipsis" style="font-weight:400">Latihan terakhir sebelum Sabtu 💛</span></div><span class="live-badge">LIVE</span><span class="chip s" style="background:rgba(17,17,17,.75);color:#fff;padding:4px 8px">${icon('eye', 14)} 1,2 rb</span><span class="tap" data-back style="margin-left:4px">${icon('x', 24)}</span></div>
      <div style="flex:1;display:flex;align-items:center;justify-content:center;min-height:0">${mascot('cream', 180)}</div>
      <div class="col g6" data-comments style="padding:0 16px 10px">
        <div class="fa-bubble"><b>fajar.r</b>semangat latihannya!!</div>
        <div class="fa-bubble"><b>nadia.s</b>Lissa pose love dong 🫶</div>
        <div class="fa-bubble gift"><b>bima.k</b>mengirim 🌟 Lightstick</div>
        <div class="fa-bubble"><b>ayu.l</b>sampai ketemu Sabtu</div>
      </div>
      <div class="row g10" style="padding:6px 16px 26px"><input data-cin class="fa-reply" placeholder="Tulis komentar…" style="border:0;height:44px;background:rgba(17,17,17,.68);color:#fff"/><button class="cic" data-sheet="gift" aria-label="Kirim gift" style="width:44px;height:44px;background:var(--yellow);font-size:18px">🎁</button><button class="cic" data-like aria-label="Suka" style="width:44px;height:44px;background:#fff">${icon('heart', 22)}</button></div>
    </div>`;
  const addBubble = (root, html, gift) => {
    const box = root.querySelector('[data-comments]');
    box.insertAdjacentHTML('beforeend', `<div class="fa-bubble ${gift ? 'gift' : ''}">${html}</div>`);
    while (box.children.length > 5) box.firstElementChild.remove();
  };
  let giftSel = 3;
  const liveDef = {
    group: 'fan',
    raw: liveRaw,
    sheets: {
      gift: () => F.sheet(`
        <div class="h3" style="font-size:18px">Kirim gift ke Amai Monogatari</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${GIFTS.map((g, i) => `<div class="fa-gift ${i === 3 ? 'sel' : ''}" data-group="gift" data-i="${i}"><span class="em">${g[0]}</span><span class="body">${g[1]}</span><span class="cap muted" style="font-weight:400">${F.rp(g[2])}</span></div>`).join('')}</div>
        <div class="row between"><span class="cap muted" style="font-weight:400">Bayar dengan</span>${chip('GoPay · ganti', 'white', 's', 'data-toast="Metode bayar gift: GoPay" style="cursor:pointer"')}</div>
        <div class="cap muted" style="font-weight:400">Gift tampil di layar live. Tidak ada peringkat penyumbang. Pendapatan gift masuk ke grup setelah potongan platform.</div>
        ${btn('Kirim Lightstick · Rp25.000', { full: true, close: true, toast: 'Gift Lightstick terkirim 💛', attrs: 'data-gsend' })}`),
    },
    sheetMount: {
      gift: (ov) => {
        giftSel = 3;
        ov.querySelector('[data-gsend]').addEventListener('click', () => { const g = GIFTS[giftSel]; addBubble(ov.parentElement, `<b>kamu</b>mengirim ${g[0]} ${g[1]}`, true); });
      },
    },
    onSelect: (g, t, root) => {
      if (g !== 'gift') return;
      giftSel = +t.dataset.i; const gf = GIFTS[giftSel];
      const b = root.querySelector('[data-gsend]');
      b.textContent = `Kirim ${gf[1]} · ${F.rp(gf[2])}`;
      b.dataset.toast = `Gift ${gf[1]} terkirim 💛`;
    },
  };
  const liveMount = (root) => {
    const inp = root.querySelector('[data-cin]');
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && inp.value.trim()) { addBubble(root, `<b>kamu</b>${inp.value.replace(/</g, '&lt;')}`); inp.value = ''; } });
    const likeBtn = root.querySelector('[data-like]'), stage = root.querySelector('.fa-full') || root;
    const HC = ['#D94F6A', '#FFB5C1', '#FFE59A', '#ff7aa2', '#B7E1D1'];
    const burst = (x, y) => {
      for (let i = 0; i < 3; i++) {
        const el = document.createElement('span'); el.className = 'float-heart';
        const c = HC[Math.floor(Math.random() * HC.length)];
        el.innerHTML = `<svg width="30" height="30" viewBox="0 0 24 24" fill="${c}" stroke="${c}" stroke-width="1"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`;
        el.style.left = x - 15 + (Math.random() * 30 - 15) + 'px'; el.style.top = y - 30 + 'px';
        el.style.setProperty('--dx', Math.round(Math.random() * 80 - 40) + 'px');
        el.style.animationDelay = i * 90 + 'ms';
        stage.appendChild(el); setTimeout(() => el.remove(), 1800);
      }
    };
    likeBtn.addEventListener('click', () => {
      const s = likeBtn.querySelector('svg'); s.setAttribute('fill', 'var(--danger)'); s.setAttribute('stroke', 'var(--danger)');
      const r = likeBtn.getBoundingClientRect(), p = stage.getBoundingClientRect();
      burst(r.left - p.left + r.width / 2, r.top - p.top);
      likeBtn.classList.remove('pop'); void likeBtn.offsetWidth; likeBtn.classList.add('pop');
    });
    /* ketuk dua kali di layar live juga mengirim hati, seperti TikTok */
    stage.addEventListener('dblclick', (e) => { if (e.target.closest('input,button,[data-sheet],.tap')) return; const p = stage.getBoundingClientRect(); burst(e.clientX - p.left, e.clientY - p.top); });
    const msgs = [['rara.p', 'Velyne cantik bangett'], ['dimas.a', 'hadir dari Bandung!'], ['salsa.m', 'nggak sabar Sabtu 😭']];
    let k = 0;
    const iv = setInterval(() => { const m = msgs[k++ % msgs.length]; addBubble(root, `<b>${m[0]}</b>${m[1]}`); }, 4000);
    return () => clearInterval(iv);
  };
  F.screen('f05c', Object.assign({}, liveDef, { title: '05c Live Idol', mount: liveMount }));
  F.screen('f05d', Object.assign({}, liveDef, {
    title: '05d Live · Kirim Gift',
    mount: (root) => { const c = liveMount(root); const t = setTimeout(() => F.openSheet('gift'), 30); return () => { clearTimeout(t); c(); }; },
  }));

  /* =========================================================
     06 Notifikasi
     ========================================================= */
  const NOTIFS = [
    ['Hari ini', [
      { ic: 'wallet', bg: 'mint', t: 'Event dibatalkan · dana dikembalikan', d: 'Winter Gig (13 Des) batal. Rp108.000 masuk ke Saldo FAVO-mu.', hl: 1, go: 'f24a', cat: 'Pesanan' },
      { ic: 'star', bg: 'yellow', t: 'Sesi cheki dengan Lissa selesai', tm: 'baru saja', d: 'Mau simpan foto cheki-mu? Beri ulasan sesi.', go: 'f20b', cat: 'Antrean' },
      { ic: 'star', bg: 'blue', t: 'Terima kasih sudah datang!', tm: '2 j', d: 'Tiket masukmu dipindai. Beri ulasan & foto 3rd Anniversary Live.', go: 'f20c', cat: 'Antrean' },
      { ic: 'clock', bg: 'yellow', t: 'PO cheki tutup besok', tm: '5 mnt', d: 'Kamu belum beli cheki Idol Fest. Kuota tersisa 24.', go: 'f11a', cat: 'Idol' },
      { ic: 'calendar', bg: 'blue', t: 'Event baru dari Amai Monogatari', tm: '20 mnt', d: '3rd Anniversary Live · Min, 14 Des. Tiket presale sudah dibuka.', go: 'f11c', cat: 'Idol' },
      { ic: 'bell', bg: 'mint', t: 'Besok: Idol Fest', tm: '1 jam', d: 'Amai Monogatari tampil 13.00 · check-in booth B3 dibuka 13.15.', go: 'f08b', cat: 'Antrean' },
      { ic: 'clock', bg: 'yellow', t: 'Giliranmu sebentar lagi!', tm: '2 mnt', d: 'Nomor A-024 dipanggil ±5 menit lagi di booth cheki Lissa.', hl: 1, go: 'f23b', cat: 'Antrean' },
      { ic: 'live', bg: 'pink', t: 'Amai Monogatari membuat story baru', tm: '1 jam', d: '“Sesi cheki Idol Fest sudah dibuka!”', hl: 1, go: 'f05', cat: 'Idol' },
      { ic: 'check', bg: 'mint', t: 'Pembayaran berhasil', tm: '1 jam', d: 'Pesanan #FV-2611 dibayar via QRIS. Tidak perlu kirim bukti transfer.', go: 'f16', cat: 'Pesanan' },
    ]],
    ['Kemarin', [
      { ic: 'truck', bg: 'blue', t: 'Pesanan dikirim', tm: '1 hr', d: 'Photocard Set Vol.2 dikirim JNE. Resi otomatis JN0012345678.', go: 'f19', cat: 'Pesanan' },
      { ic: 'megaphone', bg: 'cream', t: 'PO Light Stick v2 tutup besok', tm: '1 hr', d: 'Yume Palette · kuota tersisa 12.', go: 'f10', cat: 'Idol' },
    ]],
  ];
  F.screen('f06', {
    title: '06 Notifikasi', group: 'fan', contentClass: 'tight',
    body: () => `
      <div class="topbar">${ib('arrow-left', { back: true })}<div class="tb-title">Notifikasi</div><button class="ib" data-toast="Atur jenis notifikasi di Profil › Pengaturan" aria-label="Atur"><svg class="ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg></button></div>
      <div class="row g6" style="margin-bottom:6px">${['Semua', 'Idol', 'Pesanan', 'Antrean'].map((c, i) => chip(c, i ? 'white' : 'ink', 'm', 'data-group="nf" style="cursor:pointer"')).join('')}</div>
      ${NOTIFS.map(([day, list]) => `
        <div class="col g10" data-daysec>
          <span class="lab muted" style="margin-top:4px">${day}</span>
          ${list.map((n) => `<div class="card tap" data-go="${n.go}" data-cat="${n.cat}" style="flex-direction:row;align-items:flex-start;gap:12px;padding:14px 16px;${n.hl ? 'border:1.5px solid var(--ink)' : ''}">${cic(n.ic, n.bg, 40, 20)}<div class="col g2 grow"><div class="row between top g8"><span class="bs">${n.t}</span>${n.tm ? `<span class="cap muted" style="flex:none;font-weight:400">${n.tm}</span>` : ''}</div><span class="cap" style="font-weight:400;color:#3d3a37">${n.d}</span></div></div>`).join('')}
        </div>`).join('')}`,
    onSelect: (g, t, root) => {
      if (g !== 'nf') return;
      const c = t.textContent.trim();
      root.querySelectorAll('[data-cat]').forEach((el) => el.classList.toggle('hidden', c !== 'Semua' && el.dataset.cat !== c));
      root.querySelectorAll('[data-daysec]').forEach((s) => s.classList.toggle('hidden', !s.querySelector('[data-cat]:not(.hidden)')));
    },
  });

  /* =========================================================
     E1 Beranda Kosong
     ========================================================= */
  const recPost = (o) => card(`
    <div class="row g10">${avatar(o.color, 36)}<div class="col g0 grow"><span class="bs">${o.name}</span><span class="cap" style="font-weight:400">${o.sub}</span></div>${chip('Ikuti', 'ink', 's', `data-follow-chip="${o.name}" style="cursor:pointer"`)}</div>
    <div class="body">${o.text}</div>
    ${o.art ? art(o.color, '100%', 150, 70, 'cream', 16) : ''}`, { style: 'gap:10px' });
  F.screen('fe1', {
    title: 'E1 Beranda Kosong', group: 'fan', nav: 'fan', active: 'Beranda',
    body: () => `
      <div class="row between"><span class="h1">FAVO</span>${ib('bell', { go: 'f06' })}</div>
      <div class="col" style="align-items:center;gap:8px;margin-top:20px">${mascot('blue', 110)}<div class="h2 center" style="margin-top:14px">Beranda masih sepi</div><div class="body muted center">Ikuti grup favoritmu untuk melihat postingan, story, dan jadwal PO mereka di sini.</div></div>
      ${btn('Cari grup untuk diikuti', { go: 'f03', full: true })}
      ${sh('Rekomendasi')}
      <div class="hscroll" style="gap:14px">${[['Amai Monogatari', 'pink'], ['Yume Palette', 'mint'], ['Reality Club', 'blue'], ['Idgitaf', 'yellow']].map(([n, c]) => `<div class="col tap" data-go="f09a" style="align-items:center;gap:6px;flex:none">${avatar(c, 64)}<span class="cap">${n}</span></div>`).join('')}</div>
      ${sh('Status dari grup rekomendasi')}
      ${recPost({ name: 'Yume Palette', color: 'mint', sub: 'Promosi', text: 'Light Stick v2 edisi terbatas, PO dibuka sampai 30 Nov! 💚', art: true })}
      ${recPost({ name: 'Reality Club', color: 'blue', sub: 'Disarankan untukmu', text: 'Rilis single baru Jumat ini, dengar teaser-nya di profil kami 🎧' })}`,
    mount: (root) => {
      root.querySelectorAll('[data-follow-chip]').forEach((c) => c.addEventListener('click', () => {
        const on = c.classList.contains('ink');
        c.classList.toggle('ink', !on); c.classList.toggle('white', on);
        c.textContent = on ? 'Mengikuti' : 'Ikuti';
        F.toast(on ? 'Kamu mengikuti ' + c.dataset.followChip : 'Berhenti mengikuti ' + c.dataset.followChip);
      }));
    },
  });

  /* =========================================================
     07 Shop · 08 Cheki & Acara
     ========================================================= */
  const IDOLS = [['Semua', 'ink'], ['Amai Monogatari', 'pink'], ['Yume Palette', 'mint'], ['Reality Club', 'blue'], ['Naykilla', 'yellow']];
  const shopHead = (sel) => `
    <div class="row between"><span class="h1" style="font-size:28px">Shop</span><div class="row g8">${ib('search', { toast: 'Cari produk & acara' })}${ib('cart', { go: 'f12', dot: F.state.cart })}</div></div>
    <div class="hscroll" style="gap:12px">${IDOLS.map(([n, c], i) => `<div class="fa-idol ${sel.includes(i) ? 'sel' : ''}" data-group="idol"><span class="ring">${i === 0 ? `<span class="cic" style="width:58px;height:58px;background:var(--ink)">${icon('grid', 24, '#fff')}</span>` : avatar(c, 58)}</span><span class="cap" style="font-weight:600">${n}</span></div>`).join('')}</div>`;
  const PRODUCTS = [
    ['pink', 'Tutup 2 hari', 'yellow', 'Photocard Set Vol.2', 'Amai Monogatari', 85000],
    ['mint', 'Edisi terbatas', 'pink', 'Light Stick v2', 'Yume Palette', 250000],
    ['blue', 'PO', 'yellow', 'Vinyl “Senja Kala”', 'Reality Club', 320000],
    ['yellow', 'PO · 5 hari', 'yellow', 'T-shirt Tour 2026', 'Amai Monogatari', 175000],
    ['pink', 'PO · 3 hari', 'yellow', 'Photocard Set Debut', 'Yume Palette', 75000],
    ['blue', 'Baru', 'mint', 'Tote Bag Palette', 'Yume Palette', 90000],
    ['yellow', 'PO', 'yellow', 'Kaos “Lagu Kita”', 'Naykilla', 160000],
  ];
  F.screen('f07', {
    title: '07 Shop (Merch)', group: 'fan', nav: 'fan', active: 'Shop',
    body: () => `
      ${shopHead([0])}
      <div class="card bg-yellow tap" data-go="f10" style="border:0;position:relative;padding:22px 18px;gap:8px">
        ${chip('PRE-ORDER', 'white', 's', 'style="align-self:flex-start;letter-spacing:.8px"')}
        <div class="h2" style="font-size:22px">Photocard Set Vol.2</div>
        <div class="cap">Amai Monogatari · tutup 2 hari lagi</div>
        <div style="position:absolute;right:24px;top:34px">${mascot('pink', 80)}</div>
        ${chip('Promosi', 'white', 's', 'style="position:absolute;top:12px;right:12px"')}
      </div>
      <div class="row" style="justify-content:center;gap:5px;margin-top:-6px"><i style="width:18px;height:5px;border-radius:3px;background:var(--ink);display:block"></i><i style="width:5px;height:5px;border-radius:3px;background:var(--line);display:block"></i><i style="width:5px;height:5px;border-radius:3px;background:var(--line);display:block"></i></div>
      <div class="tabs" style="border-bottom:0"><span class="tb on">Semua</span><span class="tb">Merch</span><span class="tb" data-go="f08">Cheki &amp; Acara<i class="fa-tdot"></i></span></div>
      ${sh('PO terbaru dari idolmu', 'Lihat semua', 'f07')}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">${PRODUCTS.map(([bg, c, cc, n, g, p]) => `<div class="card tap" data-go="f10" style="padding:10px;gap:4px">${art(bg, '100%', 112, 56, 'cream', 14)}${chip(c, cc, 's', 'style="align-self:flex-start;margin:6px 0 2px"')}<div class="bs">${n}</div><div class="cap muted" style="font-weight:400">${g}</div><div class="bs" style="margin-top:2px">${F.rp(p)}</div></div>`).join('')}</div>`,
  });

  const evCard = (o) => card(`
    <div style="position:relative">${art(o.bg, '100%', 130, 70, 'cream', 14)}${chip(o.date, 'white', 's', 'style="position:absolute;top:10px;left:10px"')}</div>
    <div class="h3" style="font-size:17px">${o.title}</div>
    <div class="row g6 cap muted" style="font-weight:400">${icon('pin', 16)}${o.venue}</div>
    <div class="row g6 wrap">${chip(o.c1, 'yellow', 's')}${chip(o.c2, 'white', 's')}</div>
    ${F.progress(o.p)}
    <div class="row between cap" style="font-weight:400"><span>${o.left}</span><span>${o.close}</span></div>
    ${btn('Pesan tiket cheki', { go: o.btnGo, full: true })}`, { go: o.go, style: 'gap:10px;padding:12px' });
  F.screen('f08', {
    title: '08 Shop · Cheki & Acara', group: 'fan', nav: 'fan', active: 'Shop',
    body: () => `
      ${shopHead([0])}
      <div class="tabs" style="border-bottom:0"><span class="tb" data-go="f07">Semua</span><span class="tb" data-go="f07">Merch</span><span class="tb on">Cheki &amp; Acara<i class="fa-tdot"></i></span></div>
      ${F.note('Beli di sini. Tiket QR &amp; nomor antrean otomatis masuk ke tab Tiket.', 'mint', 'ticket')}
      ${evCard({ bg: 'blue', date: 'SAB, 29 NOV', title: 'Idol Fest · Amai Monogatari', venue: 'GOR Bulungan, Jakarta', c1: 'Per member · mulai Rp35.000', c2: 'Cheki grup · Rp120.000', p: 0.72, left: 'Sisa 42 dari 200 slot', close: 'Tutup 28 Nov, 20.00', go: 'f08b', btnGo: 'f11a' })}
      ${card(`${art('yellow', 56, 56, 36, 'cream', 14)}<div class="col g2 grow"><div class="bs">Amai Monogatari 3rd Anniversary Live</div><div class="cap muted" style="font-weight:400">Event sendiri · tiket masuk + cheki</div></div>${chip('Tiket', 'ink', 's')}`, { row: true, go: 'f11c', style: 'align-items:center;gap:12px' })}
      ${evCard({ bg: 'pink', date: 'MIN, 7 DES', title: 'Amai Monogatari × Yume Palette Fest', venue: 'Sabuga, Bandung', c1: 'Tiket masuk · Rp120.000', c2: '+ Cheki', p: 0.38, left: 'Sisa 310 tiket', close: 'Tutup 5 Des', go: 'f11c', btnGo: 'f11c' })}`,
  });

  /* =========================================================
     08b Detail Acara
     ========================================================= */
  const zoomBox = (bg, title) => `<div class="col" style="background:var(--white);border-radius:14px;padding:16px;gap:10px;align-items:center;width:100%"><div class="h3" style="font-weight:600;letter-spacing:.3px">${title}</div>${[80, 70, 80, 60].map((w) => `<div class="fa-line" style="width:${w}%"></div>`).join('')}</div>`;
  const photoPh = (bg, title, sheet) => `<div class="tap" data-sheet="${sheet}" style="background:var(--${bg});border-radius:20px;height:250px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:0 24px">${zoomBox(bg, title)}${chip(icon('search', 12) + ' Ketuk untuk perbesar', 'white', 's')}</div>`;
  const zoomSheet = (bg, title, rows) => () => F.sheet(`
    <div class="row between"><span class="h3">${title}</span>${F.ib('x', { attrs: 'data-close', size: 18 })}</div>
    <div style="background:var(--${bg});border-radius:20px;padding:24px 16px">${`<div class="col" style="background:var(--white);border-radius:14px;padding:16px;gap:10px"><div class="h3 center">${title.toUpperCase()}</div>${rows.map(([a, b]) => `<div class="row between body"><span class="bs">${a}</span><span>${b}</span></div>`).join('')}</div>`}</div>
    <div class="cap muted center" style="font-weight:400">Cubit untuk memperbesar · diunggah pengelola</div>`);
  F.screen('f08b', {
    title: '08b Detail Acara', group: 'fan',
    body: () => `
      ${top('Detail acara', 'share', { rightToast: 'Link acara disalin' })}
      ${art('blue', '100%', 150, 80, 'cream', 20)}
      <div class="h1">Idol Fest Vol.12</div>
      <div class="row g6" style="margin-top:-8px">${chip('Sab, 29 Nov', 'yellow', 's')}${chip('GOR Bulungan, Jakarta', 'white', 's')}</div>
      <div class="card bg-ink" style="gap:12px">
        <span class="lab" style="color:var(--yellow)">PO cheki Amai Monogatari ditutup dalam</span>
        <div class="row g10"><div class="fa-cd"><span class="h1" data-cd="d">02</span><span class="cap muted" style="font-weight:400">hari</span></div><div class="fa-cd"><span class="h1" data-cd="h">14</span><span class="cap muted" style="font-weight:400">jam</span></div><div class="fa-cd"><span class="h1" data-cd="m">30</span><span class="cap muted" style="font-weight:400">menit</span></div></div>
        <div class="row between"><span class="cap" style="font-weight:400">Sisa kuota 24 dari 200</span><span class="row g8"><span class="cap" style="color:var(--yellow);font-weight:400">Ingatkan saya</span>${toggle(true)}</span></div>
      </div>
      ${sh('Member yang hadir')}
      <div class="row g16">${D.members.map((m) => `<div class="col" style="align-items:center;gap:6px">${avatar(m.color, 52)}<span class="cap" style="font-weight:400">${m.name}</span></div>`).join('')}</div>
      <div class="cap muted" style="font-weight:400;margin-top:-6px">Sesuai member yang dibuka di form cheki</div>
      <div class="card bg-yellow" style="border:0;gap:10px">
        <span class="lab">Direct selling Amai Monogatari</span>
        <div class="row g10 bs">${icon('clock', 18)}13.30–15.30 · check-in dibuka 13.15</div>
        <div class="row g10 bs">${icon('pin', 18)}Booth B3, sebelah kanan pintu masuk</div>
      </div>
      ${sh('Rundown')}
      ${photoPh('blue', 'RUNDOWN IDOL FEST', 'rundown')}
      <div class="cap muted" style="font-weight:400;margin-top:-6px">Foto rundown diunggah pengelola dari penyelenggara</div>
      ${sh('Denah booth')}
      ${photoPh('mint', 'DENAH VENUE · BOOTH B3', 'denah')}`,
    bottom: () => bottom(btn('Pesan tiket cheki', { go: 'f11a', full: true })),
    sheets: {
      rundown: zoomSheet('blue', 'Rundown Idol Fest', [['12.00', 'Open gate'], ['13.00', 'Amai Monogatari tampil'], ['13.30', 'Direct selling cheki'], ['15.30', 'DS ditutup'], ['16.00', 'Penampil berikutnya']]),
      denah: zoomSheet('mint', 'Denah venue · Booth B3', [['Pintu masuk', 'Sisi utara'], ['Panggung', 'Tengah'], ['Booth B3', 'Kanan pintu masuk'], ['Merch', 'Booth B1–B2']]),
    },
    mount: (root) => {
      let left = 2 * 86400 + 14 * 3600 + 30 * 60;
      const p = (n) => String(n).padStart(2, '0');
      const put = () => {
        root.querySelector('[data-cd="d"]').textContent = p(Math.floor(left / 86400));
        root.querySelector('[data-cd="h"]').textContent = p(Math.floor((left % 86400) / 3600));
        root.querySelector('[data-cd="m"]').textContent = p(Math.floor((left % 3600) / 60));
      };
      const iv = setInterval(() => { left = Math.max(0, left - 1); put(); }, 1000);
      return () => clearInterval(iv);
    },
  });

  /* =========================================================
     10 Detail Produk
     ========================================================= */
  F.screen('f10', {
    title: '10 Detail Produk', group: 'fan', unit: 'barang',
    body: () => `
      ${top('Detail produk', 'heart', { rightToast: 'Disimpan ke favorit' })}
      ${art('pink', '100%', 210, 110, 'cream', 20)}
      <div class="row g6">${chip('Pre-order', 'yellow', 's')}${chip('Edisi terbatas', 'blue', 's')}</div>
      <div class="col g6" style="margin-top:-6px"><div class="h1">Photocard Set Vol.2</div><div class="row g6">${avatar('pink', 20)}<span class="cap muted" style="font-weight:400">Amai Monogatari · isi 8 kartu + 1 acak</span></div></div>
      <div class="h2">Rp85.000</div>
      <div class="row between"><div class="col g0"><span class="bs">Jumlah</span><span class="cap muted" style="font-weight:400">Maks. 2 per akun</span></div>${stepper(1, { min: 1, max: 2, price: 85000 })}</div>
      <div class="card bg-yellow" style="border:0;gap:10px">
        <div class="row g8">${icon('clock', 20)}<span class="body">PO ditutup dalam</span><b class="bs" style="margin-left:6px" data-po>2h : 14j : 30m</b></div>
        <div class="progress" style="background:#fff;height:8px"><i style="width:94%"></i></div>
        <div class="row between cap" style="font-weight:400"><span>188 / 200 terjual</span><span>Maks. 2 per akun</span></div>
      </div>
      <div class="card" style="gap:14px">
        ${[['truck', 'Estimasi kirim 15–20 Des 2026'], ['package', 'Resi dikirim otomatis ke aplikasi'], ['shield', 'Dijual resmi oleh pengelola Amai Monogatari']].map(([i, t]) => `<div class="row g12">${icon(i, 20)}<span class="body">${t}</span></div>`).join('')}
      </div>`,
    bottom: () => bottom(F.bbRow(F.cartBtn('f12') + btn('Pesan sekarang', { go: 'f13', grow: true }))),
  });

  /* =========================================================
     11a Pesan Tiket Cheki · 11c Pesan Tiket Acara
     ========================================================= */
  const sumBottom = (cart) => F.bottom(`<div class="row between"><span class="body muted" data-fsum></span><span class="h3" data-total></span></div>` + F.bbRow(cart + btn('Pesan sekarang', { go: 'f13', grow: true, attrs: 'data-need-qty' })));
  const sumText = (root, unit, fmt) => {
    const items = [...root.querySelectorAll('[data-stepper][data-key]')].map((s) => [s.dataset.key, +s.querySelector('.val').textContent]).filter((x) => x[1] > 0);
    const n = items.reduce((a, x) => a + x[1], 0);
    root.querySelector('[data-fsum]').textContent = n ? `${n} ${unit} · ${fmt(items)}` : 'Belum ada tiket dipilih';
  };
  const evHead = (bg, t, s) => card(`${art(bg, 56, 56, 36, 'cream', 14)}<div class="col g2 grow"><div class="bs">${t}</div><div class="cap muted" style="font-weight:400">${s}</div></div>`, { row: true, style: 'align-items:center;gap:12px' });
  const init11a = {};
  F.screen('f11a', {
    title: '11a Pesan Tiket Cheki', group: 'fan',
    body: () => `
      ${top('Pesan tiket cheki')}
      ${evHead('blue', 'Idol Fest · Amai Monogatari', 'Sab, 29 Nov · GOR Bulungan')}
      ${sh('Pilih member & jumlah')}
      <div class="card" style="gap:0;padding:4px 16px">${D.members.map((m, i) => `${i ? F.hr() : ''}<div class="row g12" style="padding:12px 0">
        <span class="${m.left ? '' : 'fa-dis'}">${avatar(m.color, 44)}</span>
        <div class="col g0 grow"><span class="bs ${m.left ? '' : 'muted'}">${m.name}</span><span class="cap"><b class="${m.left ? '' : 'muted'}" style="font-weight:600">${F.rp(m.po)}</b> <span class="${m.left ? 'muted' : 'danger'}" style="font-weight:400">· ${m.left ? 'Sisa ' + m.left : 'Habis'}</span></span></div>
        ${m.left ? stepper(init11a[m.name] || 0, { price: m.po, key: m.name, max: Math.min(m.left, 10) }) : chip('Habis', 'white', 's', 'style="color:var(--muted)"')}
      </div>`).join('')}</div>
      ${sh('Cheki grup')}
      <div class="card bg-yellow row" style="border:0;align-items:center;gap:12px">
        <span class="row" style="gap:0">${['pink', 'mint', 'blue'].map((c, i) => `<span style="margin-left:${i ? -14 : 0}px;border:2px solid #fff;border-radius:50%;display:inline-flex">${avatar(c, 30)}</span>`).join('')}<span class="cic" style="width:34px;height:34px;margin-left:-14px;background:var(--ink);color:#fff;font-size:12px;font-weight:800;border:2px solid #fff">+2</span></span>
        <div class="col g0 grow"><span class="bs">Cheki grup</span><span class="cap muted" style="font-weight:400">${F.rp(D.groupCheki.po)} · 5 member</span></div>
        ${stepper(0, { price: D.groupCheki.po, key: 'Grup', max: 5 })}
      </div>
      ${hint('Harga per member diatur grup. Tiap member punya 1 QR. Nomor antrean didapat saat kamu check-in di booth pada hari acara.')}`,
    bottom: () => sumBottom(F.cartBtn('f12')),
    onChange: (root) => sumText(root, 'tiket', (it) => it.map(([k, q]) => `${k} ${q}`).join(', ')),
    mount: (root) => setTimeout(() => sumText(root, 'tiket', (it) => it.map(([k, q]) => `${k} ${q}`).join(', '))),
  });

  const fmt11c = (it) => (it.length === 1 ? it[0][0] : it.map(([k, q]) => `${k} ${q}`).join(', '));
  F.screen('f11c', {
    title: '11c Pesan Tiket Acara', group: 'fan',
    body: () => `
      ${top('Pesan tiket acara')}
      ${evHead('yellow', 'Amai Monogatari 3rd Anniversary Live', 'Min, 14 Des · Live house Kemang')}
      ${sh('Tiket masuk')}
      <div class="card" style="gap:0;padding:4px 16px">
        <div class="row g12" style="padding:12px 0">${cic('ticket', 'cream', 40, 20, 'var(--muted)')}<div class="col g0 grow"><span class="bs muted">Presale · Rp60.000</span><span class="cap danger" style="font-weight:400">Habis</span></div>${chip('Habis', 'white', 's')}</div>
        ${F.hr()}
        <div class="row g12" style="padding:12px 0">${cic('ticket', 'blue', 40, 20)}<div class="col g0 grow"><span class="bs">Reguler · Rp75.000</span><span class="cap muted" style="font-weight:400">Sisa 42</span></div>${stepper(0, { price: 75000, key: 'Reguler', max: 10 })}</div>
        ${F.hr()}
        <div class="row g12" style="padding:12px 0">${cic('ticket', 'blue', 40, 20)}<div class="col g0 grow"><span class="bs">VIP · Rp150.000</span><span class="cap muted" style="font-weight:400">Termasuk cheki grup · sisa 6</span></div>${stepper(0, { price: 150000, key: 'VIP', max: 6 })}</div>
      </div>
      ${F.listItem('camera', 'pink', 'Tambah tiket cheki?', 'Per member mulai Rp35.000 · cheki grup', { go: 'f11a' })}
      ${hint('Tiket masuk dipindai di pintu masuk. Simpan di menu Tiket.')}`,
    bottom: () => sumBottom(btn('+ Keranjang', { type: 'secondary', go: 'f12', toast: 'Ditambahkan ke keranjang' })),
    onChange: (root) => sumText(root, 'tiket', fmt11c),
    mount: (root) => setTimeout(() => sumText(root, 'tiket', fmt11c)),
  });

  /* =========================================================
     12 Keranjang
     ========================================================= */
  const cartItem = (o) => `<div class="row top g12">${art(o.bg, 64, 64, 40, 'cream', 14)}<div class="col g2 grow"><span class="bs">${o.n}</span><span class="cap muted" style="font-weight:400">${o.s}</span><div class="row between" style="margin-top:6px"><span class="bs">${F.rp(o.p)}</span>${stepper(o.q, { price: o.p, min: 1, max: o.max || 10, key: o.n })}</div>${o.limit ? `<div class="row g6 cap danger" data-limit style="font-weight:400;margin-top:4px">${icon('alert', 14)}Batas 2 per akun tercapai</div>` : ''}</div></div>`;
  const updCart = (root) => {
    let qty = 0, sum = 0;
    root.querySelectorAll('[data-stepper][data-price]').forEach((s) => { const q = +s.querySelector('.val').textContent; qty += q; sum += q * +s.dataset.price; });
    root.querySelector('[data-fsub]').textContent = `Subtotal (${qty} barang)`;
    root.querySelector('[data-fsubv]').textContent = F.rp(sum);
    root.querySelector('[data-ftotal]').textContent = F.rp(sum + 3000);
    const pc = root.querySelector('[data-key="Photocard Set Vol.2"] .val');
    root.querySelector('[data-limit]').classList.toggle('hidden', +pc.textContent < 2);
  };
  F.screen('f12', {
    title: '12 Keranjang', group: 'fan',
    body: () => `
      ${top('Keranjang (3)')}
      ${card(`<div class="row g8">${avatar('pink', 24)}<span class="bs">Amai Monogatari</span></div>
        ${cartItem({ bg: 'pink', n: 'Photocard Set Vol.2', s: 'Pre-order · kirim Des 2026', p: 85000, q: 2, max: 2, limit: true })}
        ${cartItem({ bg: 'blue', n: 'Cheki · Lissa', s: 'Sesi 13.30 · tiket masuk tab Tiket', p: 35000, q: 1 })}`, { style: 'gap:14px' })}
      ${card(`<div class="row g8">${avatar('mint', 24)}<span class="bs">Yume Palette</span></div>
        ${cartItem({ bg: 'mint', n: 'Light Stick v2', s: 'Pre-order · kirim Jan 2027', p: 250000, q: 1 })}`, { style: 'gap:14px' })}
      <div class="card row" style="align-items:center;gap:10px;padding:10px 12px 10px 16px">${icon('ticket', 20, 'var(--muted)')}<input class="grow" placeholder="Masukkan kode promo" style="border:0;outline:none;background:transparent;font-size:14px;min-width:0"/>${chip('Pakai', 'ink', 's', 'data-promo style="cursor:pointer"')}</div>
      <div class="col g6">
        <div class="row between"><span class="body muted" data-fsub>Subtotal (4 barang)</span><span class="bs" data-fsubv>Rp455.000</span></div>
        ${F.dl('Biaya layanan', 'Rp3.000')}
      </div>`,
    bottom: () => F.bottom(F.bbRow(`<div class="col g0" style="min-width:110px"><span class="cap muted" style="font-weight:400">Total</span><span class="h3" data-ftotal>Rp458.000</span></div>` + btn('Checkout', { go: 'f13', grow: true }))),
    onChange: updCart,
    mount: (root) => {
      updCart(root);
      root.querySelector('[data-promo]').addEventListener('click', () => { const v = root.querySelector('input').value.trim(); F.toast(v ? `Kode “${v}” tidak berlaku untuk pesanan ini` : 'Masukkan kode promo dulu'); });
    },
  });

  /* =========================================================
     13 Checkout
     ========================================================= */
  const shipOpt = (ic, t, s, on) => `<div class="card fa-opt tap ${on ? 'sel' : ''}" data-radio-card data-ship="${on ? 'pick' : 'send'}" style="gap:6px;padding:14px 16px"><div class="row between">${icon(ic, 22)}${F.radio(on, 'ship')}</div><span class="bs" style="margin-top:4px">${t}</span><span class="cap muted" style="font-weight:400">${s}</span></div>`;
  F.screen('f13', {
    title: '13 Checkout', group: 'fan',
    body: () => `
      ${top('Checkout')}
      <span class="lab muted">Amai Monogatari · 2 barang</span>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:-6px">${shipOpt('pin', 'Ambil di acara', 'Tanpa alamat', true)}${shipOpt('truck', 'Kirim ke alamat', 'Pilih kurir', false)}</div>
      <div data-pick>${F.note('Ambil di booth Amai Monogatari, GOR Bulungan · Sab, 29 Nov. Tunjukkan QR pesanan saat mengambil.', 'mint', 'pin')}</div>
      <div data-send class="hidden">${F.note('Ongkos kirim dihitung setelah kurir dipilih. Alamat sama dengan pesanan Yume Palette.', 'blue', 'truck')}</div>
      <span class="lab muted">Yume Palette · 1 barang</span>
      <div class="card" style="gap:14px;margin-top:-6px">
        <div class="row top g12">${cic('pin', 'blue', 40, 20)}<div class="col g2 grow"><div class="row between"><span class="bs">Rumah · Raka</span><span class="bs tap" data-toast="Ubah alamat pengiriman">Ubah</span></div><span class="cap muted" style="font-weight:400">Jl. Kemang Raya No. 12, Jakarta Selatan 12730</span></div></div>
        ${F.hr()}
        <div class="row g12">${cic('truck', 'cream', 40, 20)}<div class="col g2 grow"><span class="bs">JNE Reguler · 2–3 hari</span><span class="cap muted" style="font-weight:400">Resi otomatis setelah dikirim</span></div><span class="bs">Rp18.000</span></div>
      </div>
      <div class="card" style="gap:10px"><span class="lab muted">Ringkasan</span>${F.dl('Amai Monogatari', 'Rp205.000')}${F.dl('Yume Palette', 'Rp250.000')}${F.dl('Ongkos kirim', 'Rp18.000')}${F.dl('Biaya layanan', 'Rp3.000')}</div>
      ${F.note('Pengelola grup hanya melihat nama tampilan, member, dan jumlah tiket. Nomor HP tidak dibagikan; alamat hanya untuk pesanan yang dikirim.', 'mint', 'shield')}`,
    bottom: () => F.bottom(F.bbRow(`<div class="col g0" style="min-width:110px"><span class="cap muted" style="font-weight:400">Total</span><span class="h3">Rp476.000</span></div>` + btn('Pilih pembayaran', { go: 'f14', grow: true }))),
    mount: (root) => {
      root.querySelectorAll('[data-ship]').forEach((c) => c.addEventListener('click', () => {
        const pick = c.dataset.ship === 'pick';
        root.querySelector('[data-pick]').classList.toggle('hidden', !pick);
        root.querySelector('[data-send]').classList.toggle('hidden', pick);
      }));
    },
  });

  /* =========================================================
     14 Pilih Metode Bayar
     ========================================================= */
  const payRow = (ic, bg, t, s, on, extra = '') => `<div class="card row tap ${on ? 'sel' : ''}" data-radio-card style="align-items:center;gap:12px;padding:14px 16px">${cic(ic, bg, 40, 20)}<div class="col g2 grow"><span class="bs">${t}</span><span class="cap muted" style="font-weight:400">${s}</span>${extra}</div>${F.radio(on, 'pay')}</div>`;
  F.screen('f14', {
    title: '14 Pilih Metode Bayar', group: 'fan',
    body: () => `
      ${top('Metode pembayaran')}
      <div class="card row" style="align-items:center;gap:12px;padding:14px 16px">${cic('wallet', 'mint', 40, 20)}<div class="col g0 grow"><span class="bs">Saldo FAVO</span><span class="cap muted" style="font-weight:400">Potong Rp73.000 dari saldo</span></div>${toggle(true)}</div>
      <div class="card bg-ink row" style="align-items:center;justify-content:space-between;padding:18px 16px"><div class="col g0"><span class="cap" style="color:var(--yellow);font-weight:400">Total bayar</span><span class="h1">Rp476.000</span></div>${chip('3 barang', 'yellow', 's', 'style="color:var(--ink)"')}</div>
      ${sh('Rekomendasi')}
      ${payRow('qr', 'mint', 'QRIS', 'Semua e-wallet &amp; m-banking', true, chip('Terverifikasi otomatis', 'mint', 's', 'style="align-self:flex-start;margin-top:4px"'))}
      ${sh('Metode lain')}
      ${payRow('wallet', 'blue', 'GoPay', 'Saldo Rp120.500')}
      ${payRow('wallet', 'pink', 'OVO', 'Hubungkan akun')}
      ${payRow('wallet', 'yellow', 'ShopeePay', 'Hubungkan akun')}
      ${payRow('wallet', 'cream', 'Virtual Account BCA', 'Dicek otomatis dalam 5 menit')}`,
    bottom: () => F.bottom(btn('Bayar Rp403.000', { go: 'f15', full: true, attrs: 'data-paybtn' })),
    onChange: (root) => { const on = root.querySelector('[data-toggle]').classList.contains('on'); root.querySelector('[data-paybtn]').textContent = on ? 'Bayar Rp403.000' : 'Bayar Rp476.000'; F.state.paySaldo = on; },
  });

  /* =========================================================
     15 Pembayaran QRIS · 16 Berhasil · 17 Gagal
     ========================================================= */
  F.screen('f15', {
    title: '15 Pembayaran QRIS', group: 'fan',
    body: () => `
      ${top('Pembayaran QRIS', 'help', { rightToast: 'Scan dengan e-wallet atau m-banking apa pun' })}
      <span class="chip yellow m" style="align-self:center;gap:8px;padding:8px 16px">${icon('clock', 16)}<span style="font-weight:600">Selesaikan dalam</span><b style="font-size:15px;margin-left:4px" data-timer>14:52</b></span>
      <div class="card" style="align-items:center;gap:14px;padding:20px 16px">
        <div class="row g6"><span class="h3" style="font-size:17px">QRIS</span><span class="cap muted" style="font-weight:400">· FAVO x Amai Monogatari</span></div>
        ${F.qr(11, 200)}
        <span class="h1">${F.state.paySaldo === false ? 'Rp476.000' : 'Rp403.000'}</span>
        ${F.state.paySaldo === false ? '' : '<span class="cap muted" style="font-weight:400;margin-top:-8px">Rp73.000 sudah dipotong dari Saldo FAVO</span>'}
        <span class="row g6 cap muted tap" data-toast="ID pesanan disalin" style="font-weight:400">ID Pesanan FV-2611-0042 ${icon('copy', 14)}</span>
      </div>
      <div class="note bg-blue" style="align-items:center;padding:14px 16px">${F.cic('clock', 'white', 32, 18)}<div class="col g0"><span class="bs">Menunggu pembayaran…</span><span class="cap" style="font-weight:400">Halaman ini berubah sendiri setelah kamu bayar.</span></div></div>
      <span class="cap muted center tap" data-go="f17" style="text-decoration:underline;font-weight:400">Simulasi gagal</span>`,
    bottom: () => F.bottom(F.bbRow(btn('Unduh QR', { type: 'secondary', toast: 'QR disimpan ke galeri' }) + btn('Cek status', { go: 'f16', grow: true }))),
    mount: (root) => {
      let left = 14 * 60 + 52;
      const el = root.querySelector('[data-timer]');
      const iv = setInterval(() => {
        left--;
        if (left <= 0) { clearInterval(iv); F.go('f17', true); return; }
        el.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
      }, 1000);
      return () => clearInterval(iv);
    },
  });

  const resultHero = (color, ic, badge) => `<div style="position:relative;align-self:center;margin-top:40px">${mascot(color, 160)}<span class="cic" style="position:absolute;right:-6px;bottom:-4px;width:56px;height:56px;background:${badge}">${icon(ic, 26, '#fff')}</span></div>`;
  F.screen('f16', {
    title: '16 Pembayaran Berhasil', group: 'fan',
    body: () => `
      ${resultHero('mint', 'check', 'var(--ink)')}
      <div class="h1 center" style="margin-top:12px">Pembayaran berhasil!</div>
      <div class="body muted center" style="margin-top:-4px">Pesanan #FV-2611-0042 sudah lunas. Status diperbarui otomatis, tidak perlu kirim bukti transfer.</div>
      <div class="card" style="gap:12px">${F.dl('Total pesanan', 'Rp476.000')}${F.state.paySaldo === false ? F.dl('Metode', 'QRIS') : F.dl('Saldo FAVO', '−Rp73.000') + F.dl('Dibayar via QRIS', 'Rp403.000')}${F.dl('Waktu', '24 Nov 2026, 19.42')}${F.dl('Status', 'Dibayar')}</div>
      ${F.note('Tiket cheki Lissa (13.30) sudah masuk ke tab Tiket.', 'yellow', 'check')}
      <div class="col g12" style="margin-top:auto;padding-top:16px">${btn('Lihat tiket saya', { go: 'f21', full: true })}${btn('Lihat detail pesanan', { type: 'secondary', go: 'f18', full: true })}</div>`,
  });

  F.screen('f17', {
    title: '17 Pembayaran Gagal', group: 'fan',
    body: () => `
      ${resultHero('pink', 'x', 'var(--danger)')}
      <div class="h1 center" style="margin-top:12px">Pembayaran belum berhasil</div>
      <div class="body muted center" style="margin-top:-4px">Waktu pembayaran QRIS habis. Tenang, pesanan dan kuota PO-mu masih disimpan selama 30 menit.</div>
      <div class="card" style="gap:12px">${F.dl('ID pesanan', 'FV-2611-0042')}${F.dl('Total', 'Rp476.000')}${F.dl('Kuota disimpan hingga', '20.12 WIB')}</div>
      ${F.note('Saldo terpotong tapi status gagal? Dana kembali otomatis maks. 1×24 jam.', 'blue', 'help')}
      <div class="col g12" style="margin-top:auto;padding-top:16px">${btn('Coba bayar lagi', { go: 'f15', full: true })}${btn('Ganti metode bayar', { type: 'secondary', go: 'f14', full: true })}</div>`,
  });
})();
