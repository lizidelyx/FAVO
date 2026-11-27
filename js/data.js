/* Data contoh yang dipakai bersama oleh semua layar */
(function () {
  const F = window.FAVO;
  F.data = {
    group: { name: 'Chika Idol', city: 'Jakarta', followers: '12,4 rb', posts: 320, color: 'pink' },
    members: [
      { name: 'Aya', role: 'Leader · Vokal', color: 'pink', po: 35000, ots: 40000, left: 18 },
      { name: 'Rin', role: 'Center · Dance', color: 'mint', po: 35000, ots: 40000, left: 25 },
      { name: 'Mei', role: 'Vokal', color: 'blue', po: 40000, ots: 45000, left: 9 },
      { name: 'Sora', role: 'Rap · Termuda', color: 'yellow', po: 35000, ots: 40000, left: 0 },
    ],
    groupCheki: { po: 120000, ots: 135000 },
    groups: [
      { name: 'Chika Idol', color: 'pink', type: 'Idol Group' },
      { name: 'Lumina 7', color: 'mint', type: 'Idol Group' },
      { name: 'Band Senja', color: 'blue', type: 'Band' },
      { name: 'Kirana', color: 'yellow', type: 'Penyanyi' },
      { name: 'Sora Nada', color: 'pink', type: 'Idol Group' },
      { name: 'Mirai Cheer', color: 'yellow', type: 'Idol Group' },
      { name: 'Yume', color: 'mint', type: 'Idol Group' },
      { name: 'Hoshi', color: 'blue', type: 'Idol Group' },
      { name: 'Melo', color: 'yellow', type: 'Idol Group' },
    ],
    event: { name: 'Weekend Stage', date: 'Sab, 29 Nov', venue: 'GOR Bulungan, Jakarta', booth: 'Booth B3', ds: '13.30–15.30', checkin: '13.15' },
    fan: { name: 'Raka Pratama', handle: '@rakapratama', since: 2024, oshi: 'Aya · Chika Idol' },
  };
  /* Status sederhana yang bertahan selama sesi (mis. jumlah keranjang) */
  F.state = { cart: 3, following: ['Chika Idol', 'Lumina 7', 'Band Senja'] };
})();
