/* =========================================================
   Penyimpanan sesi: keranjang, tiket, grup diikuti, like, komentar.
   Disimpan di sessionStorage supaya bertahan saat halaman dimuat
   ulang, dan kosong lagi saat tab ditutup / "Mulai ulang".
   Tambahkan ?demo ke URL untuk mengisi contoh tiket & saldo
   (berguna saat moderator memulai tugas dari tengah alur).
   ========================================================= */
(function () {
  const F = window.FAVO;
  const KEY = 'favo-store-v2';

  /* Katalog produk merch */
  F.products = {
    pc: { id: 'pc', name: 'Photocard Set Vol.2', group: 'Amai Monogatari', gc: 'pink', bg: 'pink', price: 85000, max: 2, chip: ['Pre-order', 'yellow'], chip2: ['Edisi terbatas', 'blue'], sub: 'isi 8 kartu + 1 acak', ship: 'Estimasi kirim 15–20 Des 2026', variants: null, sold: '188 / 200 terjual' },
    ls: { id: 'ls', name: 'Light Stick v2', group: 'Yume Palette', gc: 'mint', bg: 'mint', price: 250000, max: 2, chip: ['Pre-order', 'yellow'], chip2: ['Edisi terbatas', 'blue'], sub: 'baterai AAA ×3, mode warna 7', ship: 'Estimasi kirim Jan 2027', variants: null, sold: '92 / 150 terjual' },
    vn: { id: 'vn', name: 'Vinyl “Senja Kala”', group: 'Reality Club', gc: 'blue', bg: 'blue', price: 320000, max: 3, chip: ['PO', 'yellow'], chip2: null, sub: 'piringan hitam 12 inci', ship: 'Estimasi kirim Feb 2027', variants: null, sold: '41 / 100 terjual' },
    ts: { id: 'ts', name: 'T-shirt Tour 2026', group: 'Amai Monogatari', gc: 'pink', bg: 'yellow', price: 150000, max: 5, chip: ['PO · 5 hari', 'yellow'], chip2: null, sub: 'katun combed 24s', ship: 'Estimasi kirim 10–15 Jan 2027', variants: [['S', 150000], ['M', 150000], ['L', 150000], ['XL', 160000], ['XXL', 170000]], sold: '64 / 120 terjual' },
  };

  /* 1 tiket di awal: Winter Gig dibatalkan → refund Rp108.000 ke Saldo FAVO */
  const BATAL = () => ({ id: 't0', kind: 'entry', event: 'Winter Gig', group: 'Amai Monogatari', date: 'Sab, 13 Des', venue: 'Aeon Mall BSD', member: 'Reguler', color: 'pink', qty: 1, status: 'batal' });
  const blank = () => ({ cart: [], tickets: [BATAL()], saldo: 108000, following: [], liked: {}, comments: {}, checkout: null, viewGroup: null, product: 'pc', seq: 1, nextQueue: 24 });
  let s;
  try { s = JSON.parse(sessionStorage.getItem(KEY)) || blank(); } catch (e) { s = blank(); }

  /* ?reset → mulai dari data kosong; ?demo → isi contoh tiket & saldo (setiap kali link dibuka) */
  if (/[?&]reset\b/.test(location.search)) s = blank();
  if (/[?&]harih\b/.test(location.search)) s.dayH = true;
  if (/[?&]po\b/.test(location.search)) s.dayH = false;
  const demo = /[?&]demo\b/.test(location.search);
  if (demo) {
    s = blank();
    s.demoSeeded = true;
    s.saldo = 108000;
    s.following = ['Amai Monogatari', 'Yume Palette', 'Reality Club'];
    s.tickets = [
      BATAL(),
      { id: 't1', kind: 'cheki', event: 'Idol Fest', group: 'Amai Monogatari', date: 'Sab, 29 Nov', venue: 'GOR Bulungan', member: 'Lissa', color: 'pink', qty: 2, status: 'belum' },
      { id: 't2', kind: 'cheki', event: 'Idol Fest', group: 'Amai Monogatari', date: 'Sab, 29 Nov', venue: 'GOR Bulungan', member: 'Velyne', color: 'mint', qty: 1, status: 'belum' },
      { id: 't3', kind: 'entry', event: '3rd Anniversary Live', group: 'Amai Monogatari', date: 'Min, 14 Des', venue: 'Live house Kemang', member: 'Reguler', color: 'blue', qty: 1, status: 'belum' },
    ];
  }

  /* ?ds → sesi direct selling Idol Fest sudah dimulai (untuk tugas hari acara) */
  if (demo || /[?&]ds/.test(location.search)) s.ds = true;

  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  save();

  const GROUPS = () => F.data.groups;
  F.store = {
    get s() { return s; },
    save,
    reset() { s = blank(); save(); },
    cartCount() { return s.cart.reduce((a, i) => a + i.qty, 0); },
    /* item: {key, kind:'merch'|'cheki'|'entry', name, sub, price, qty, max, bg, group, gc, member?, event?} */
    addCart(item) {
      const ex = s.cart.find((i) => i.key === item.key);
      if (ex) ex.qty = Math.min(ex.max || 99, ex.qty + item.qty);
      else s.cart.push(Object.assign({ id: 'c' + s.seq++ }, item));
      save();
    },
    setQty(id, q) { const it = s.cart.find((i) => i.id === id); if (it) { it.qty = q; save(); } },
    removeCart(id) { s.cart = s.cart.filter((i) => i.id !== id); save(); },
    startCheckout(items, source) { s.checkout = { items: items.map((i) => Object.assign({}, i)), source, ship: 'pick', useSaldo: s.saldo > 0 }; save(); },
    checkoutTotals() {
      const c = s.checkout || { items: [] };
      const sub = c.items.reduce((a, i) => a + i.price * i.qty, 0);
      const hasMerch = c.items.some((i) => i.kind === 'merch');
      const ongkir = hasMerch && c.ship === 'send' ? 18000 : 0;
      const fee = c.items.length ? 3000 : 0;
      const total = sub + ongkir + fee;
      const saldoUsed = c.useSaldo ? Math.min(s.saldo, total) : 0;
      return { sub, ongkir, fee, total, saldoUsed, pay: total - saldoUsed, hasMerch, count: c.items.reduce((a, i) => a + i.qty, 0) };
    },
    /* dipanggil saat pembayaran berhasil */
    completeCheckout() {
      const c = s.checkout; if (!c || c.done) return;
      const t = this.checkoutTotals();
      c.items.forEach((i) => {
        if (i.kind === 'cheki' || i.kind === 'entry') {
          const ex = s.tickets.find((x) => x.kind === i.kind && x.event === i.event && x.member === i.member);
          if (ex) ex.qty += i.qty;
          else s.tickets.push({ id: 't' + s.seq++, kind: i.kind, event: i.event, group: i.group, date: i.date, venue: i.venue, member: i.member, color: i.bg, qty: i.qty, status: 'belum' });
        }
      });
      if (c.source === 'cart') { const ids = c.items.map((i) => i.id); s.cart = s.cart.filter((i) => !ids.includes(i.id)); }
      s.saldo -= t.saldoUsed;
      c.done = true; c.paid = t;
      save();
    },
    chekiTickets(ev) { return s.tickets.filter((t) => t.kind === 'cheki' && (!ev || t.event === ev)); },
    /* check-in di booth event hari ini; kalau tidak ada, event pertama yang tiketnya belum check-in */
    checkIn(ev) {
      const belum = this.chekiTickets().filter((t) => t.status === 'belum');
      const target = ev || ((belum.find((t) => /Hari ini/.test(t.date)) || belum[0] || {}).event);
      const ts = belum.filter((t) => t.event === target);
      ts.forEach((t) => { t.status = 'antre'; t.queue = 'A-0' + String(s.nextQueue++).padStart(2, '0'); });
      if (ts.length) { s.lastQ = ts[0].id; s.selMember = ts[0].member; }
      save();
      return ts;
    },
    addOts(items) {
      items.forEach((i) => s.tickets.push({ id: 't' + s.seq++, kind: 'cheki', event: 'Idol Fest', group: 'Amai Monogatari', date: 'Sab, 29 Nov', venue: 'GOR Bulungan', member: i.member, color: i.color, qty: i.qty, status: 'antre', ots: true, queue: 'A-0' + String(s.nextQueue++).padStart(2, '0') }));
      save();
    },
    isFollowing(n) { return s.following.includes(n); },
    toggleFollow(n) { s.following = this.isFollowing(n) ? s.following.filter((x) => x !== n) : s.following.concat(n); save(); return this.isFollowing(n); },
    group(n) { return GROUPS().find((g) => g.name === n) || GROUPS()[0]; },
  };

  /* F.state.cart dipakai beberapa layar sebagai angka badge keranjang */
  Object.defineProperty(F.state, 'cart', { get: () => F.store.cartCount() || '', configurable: true });
  Object.defineProperty(F.state, 'paySaldo', { get: () => !!(s.checkout && s.checkout.useSaldo), set: (v) => { if (s.checkout) { s.checkout.useSaldo = !!v; save(); } }, configurable: true });
})();
