/* Data contoh yang dipakai bersama oleh semua layar */
(function () {
  const F = window.FAVO;
  F.data = {
    group: { name: 'Amai Monogatari', city: 'Jakarta', followers: '12,4 rb', posts: 320, color: 'pink' },
    members: [
      { name: 'Lissa', role: 'Leader · Vokal', color: 'pink', po: 35000, ots: 40000, left: 18 },
      { name: 'Velyne', role: 'Center · Dance', color: 'mint', po: 35000, ots: 40000, left: 25 },
      { name: 'Prew', role: 'Vokal', color: 'blue', po: 40000, ots: 45000, left: 9 },
      { name: 'Ai', role: 'Rap · Termuda', color: 'yellow', po: 35000, ots: 40000, left: 0 },
      { name: 'Debo', role: 'Dance · Vokal', color: 'pink', po: 35000, ots: 40000, left: 14 },
    ],
    groupCheki: { po: 120000, ots: 135000 },
    yumeMembers: [
      { name: 'Eiri', role: 'Leader', color: 'pink', po: 35000, ots: 40000, left: 7 },
      { name: 'Yola', role: 'Vokal', color: 'mint', po: 35000, ots: 40000, left: 12 },
      { name: 'Arisu', role: 'Dance', color: 'blue', po: 35000, ots: 40000, left: 4 },
      { name: 'Tara', role: 'Termuda', color: 'yellow', po: 35000, ots: 40000, left: 0 },
    ],
    yumeCheki: { po: 100000, ots: 110000 },
    groups: [
      { name: 'Amai Monogatari', color: 'pink', type: 'Idol Group', members: ['Lissa', 'Velyne', 'Prew', 'Ai', 'Debo'] },
      { name: 'Yume Palette', color: 'mint', type: 'Idol Group', members: ['Eiri', 'Yola', 'Arisu', 'Tara'] },
      { name: 'Kohi Sekai', color: 'yellow', type: 'Idol Group', members: ['Dea', 'Faatin', 'Vinci'] },
      { name: 'Crescendo', color: 'blue', type: 'Idol Group', members: ['Cilla', 'Liza', 'Riri', 'Luyi'] },
      { name: 'Naykilla', color: 'pink', type: 'Penyanyi' },
      { name: 'Idgitaf', color: 'yellow', type: 'Penyanyi' },
      { name: 'NPD', color: 'mint', type: 'Penyanyi' },
      { name: 'Reality Club', color: 'blue', type: 'Band' },
      { name: 'Lomba Sihir', color: 'yellow', type: 'Band' },
      { name: 'Efek Rumah Kaca', color: 'mint', type: 'Band' },
    ],
    event: { name: 'Weekend Stage', date: 'Sab, 29 Nov', venue: 'GOR Bulungan, Jakarta', booth: 'Booth B3', ds: '13.30–15.30', checkin: '13.15' },
    fan: { name: 'Raka Pratama', handle: '@rakapratama', since: 2024, oshi: 'Lissa · Amai Monogatari' },
  };
  /* Status sederhana yang bertahan selama sesi (mis. jumlah keranjang) */
  F.state = { cart: 3, following: ['Amai Monogatari', 'Yume Palette', 'Reality Club'] };
})();
