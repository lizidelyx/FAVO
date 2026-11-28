/* =========================================================
   PENGGEMAR · sesi direct selling & pencarian Shop
   - Notifikasi "Sesi direct selling dimulai" (06 + banner di Beranda)
   - Check-in Weekend Stage baru bisa setelah pengelola memulai sesi
   - Kolom cari produk di Shop
   ========================================================= */
(function () {
  const F = window.FAVO;
  const { icon, cic } = F;
  const st = () => F.store.s;
  const ds = () => !!st().ds;
  const wrap = (id, patch) => { const b = F.screens[id]; if (b) F.screen(id, Object.assign({}, b, patch(b))); };

  const DS_TEXT = 'Amai Monogatari membuka booth B3 di Weekend Stage. Check-in sekarang untuk mendapat nomor antrean.';

  /* 06 Notifikasi: notifikasi baru paling atas */
  wrap('f06', (b) => ({
    body: () => {
      const h = b.body();
      if (!ds()) return h;
      const n = `<div class="col g10" data-daysec><span class="lab muted" style="margin-top:4px">Baru saja</span><div class="card tap" data-go="f21" data-cat="Antrean" style="flex-direction:row;align-items:flex-start;gap:12px;padding:14px 16px;border:1.5px solid var(--danger)">${cic('live', 'pink', 40, 20)}<div class="col g2 grow"><span class="bs">Sesi direct selling dimulai!</span><span class="cap" style="font-weight:400">${DS_TEXT}</span></div></div></div>`;
      const i = h.indexOf('<div class="col g10" data-daysec>');
      return i < 0 ? h + n : h.slice(0, i) + n + h.slice(i);
    },
  }));

  /* 04 Beranda: banner notifikasi sekali setelah sesi dimulai */
  wrap('f04', (b) => ({
    mount: (root) => {
      const c = b.mount && b.mount(root);
      if (ds() && !st().dsSeen) {
        st().dsSeen = true; F.store.save();
        const el = document.createElement('div');
        el.className = 'tap';
        el.style.cssText = 'position:absolute;left:12px;right:12px;top:48px;z-index:30;background:var(--ink);color:#fff;border-radius:18px;padding:12px 14px;display:flex;gap:12px;align-items:center;box-shadow:0 10px 28px rgba(0,0,0,.3);transition:opacity .3s';
        el.innerHTML = `${cic('live', 'pink', 36, 18)}<div style="display:flex;flex-direction:column;gap:2px;min-width:0"><span class="bs" style="color:#fff">Sesi direct selling dimulai!</span><span class="cap" style="color:#ddd;font-weight:400">Amai Monogatari · Booth B3 · ketuk untuk check-in</span></div>`;
        el.addEventListener('click', () => { el.remove(); F.go('f21'); });
        root.appendChild(el);
        setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 300); }, 6000);
      }
      return c;
    },
  }));

  /* 22b Check-in: Weekend Stage terkunci sebelum sesi dimulai */
  wrap('f22b', (b) => ({
    mount: (root) => {
      const c = b.mount && b.mount(root);
      const tk = F.store.chekiTickets().find((t) => t.status === 'belum');
      if (tk && tk.event === 'Weekend Stage' && !ds()) {
        const block = (e) => {
          e.stopImmediatePropagation(); e.preventDefault();
          const ok = root.querySelector('[data-ok]');
          ok.innerHTML = F.card(`${cic('clock', 'white', 40, 20)}<div class="col g0"><span class="bs">Sesi direct selling belum dimulai</span><span class="cap">Check-in dibuka saat Amai Monogatari memulai sesi (jadwal 13.30). Kamu akan mendapat notifikasi.</span></div>`, { row: true, bg: 'yellow', style: 'align-items:center;border:0' });
          ok.classList.remove('hidden');
        };
        root.querySelectorAll('[data-scan],[data-scan-link]').forEach((el) => el.addEventListener('click', block, true));
      }
      return c;
    },
  }));

  /* 25 Profil & 24b: kartu Saldo FAVO besar, seperti saldo di profil pengelola */
  const saldoCard = () => F.card(`<span class="row g6 cap" style="color:var(--yellow);font-weight:400">${icon('wallet', 16, 'var(--yellow)')}Saldo FAVO · hanya terlihat olehmu</span><span class="h1" style="font-size:28px">${F.rp(st().saldo || 0)}</span><span class="cap" style="font-weight:400">Dari refund event · bisa dipakai di grup mana pun</span><div class="row g10" style="margin-top:4px">${F.btn('Riwayat', { type: 'secondary', grow: true, go: 'f24b', style: 'background:transparent;color:#fff;border-color:#fff' })}${F.btn('Pakai belanja', { type: 'yellow', grow: true, go: 'f07' })}</div>`, { bg: 'ink', style: 'gap:6px;padding:18px 16px' });
  wrap('f25', (b) => ({
    body: () => { const h = b.body(); const j = h.indexOf('<div class="lab">Grup yang diikuti'); return j < 0 ? h : h.slice(0, j) + saldoCard() + h.slice(j); },
  }));
  wrap('f24b', (b) => ({ body: () => b.body().replace(/(font-size:32px;line-height:40px;font-weight:800">)Rp73\.000/, `$1${F.rp(st().saldo || 0)}`) }));

  /* 07 Shop: kolom cari produk */
  wrap('f07', (b) => ({
    body: () => {
      const h = b.body();
      const bar = `<div class="row g8" style="border:1px solid var(--line);background:var(--white);border-radius:999px;padding:11px 14px">${icon('search', 18)}<input data-q placeholder="Cari produk atau artis" style="border:0;outline:none;background:none;flex:1;min-width:0;font-size:15px"/></div><div class="col g6 hidden" data-none style="align-items:center;padding:16px 0"><span class="cap muted">Produk tidak ditemukan</span></div>`;
      const i = h.indexOf('<div class="hscroll"');
      return i < 0 ? bar + h : h.slice(0, i) + bar + h.slice(i);
    },
    mount: (root) => {
      const c = b.mount && b.mount(root);
      const q = root.querySelector('[data-q]');
      if (q) q.addEventListener('input', () => {
        const v = q.value.toLowerCase().trim(); let n = 0;
        root.querySelectorAll('.content [data-go="f10"]').forEach((el) => { const show = !v || el.textContent.toLowerCase().includes(v); el.classList.toggle('hidden', !show); if (show) n++; });
        root.querySelector('[data-none]').classList.toggle('hidden', n > 0);
      });
      return c;
    },
  }));
})();
