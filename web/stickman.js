// Karakter 2D stickman: narator (ikat kepala merah, baju teal), dua anak kembar, dan pasangan kembar sedesa. Digambar di kanvas transparan 1040x1040, telapak kaki di y=965.
// Tidak menyentuh DOM: story.js dan check.mjs juga memakai POSES / EXPR dari sini.
export const CW = 1040, CH = 1040, CX = 520, SOLE = 965, U = 0.00225; // U = meter per satuan
export const HEAD = { y: 246, r: 158 }, HEM = 690, TOP = 70;
const INK = '#151012', WHITE = '#fffefb';

// ekspresi: semua angka, jadi bisa dilebur mulus
// ey bukaan mata, es ukuran mata (0 normal, 1 melotot), ba sudut alis, bh tinggi alis, mw/mo lebar/bukaan mulut, mc lengkung, mr bulat
export const EXPR = { // hap = mata lengkung tertawa, gig = gigi rapat, ti = mulut miring
  senyum: { ey: 1, es: 0, ba: -4, bh: 0, mw: 34, mo: .10, mc: 14, mr: 0 }, ceria: { ey: 1, es: .1, ba: -6, bh: -8, mw: 38, mo: .62, mc: 12, mr: 0 },
  kaget: { ey: 1, es: 1, ba: -12, bh: -22, mw: 27, mo: 1.25, mc: 0, mr: 1 }, serius: { ey: .72, es: 0, ba: 15, bh: 8, mw: 26, mo: 0, mc: -2, mr: 0 },
  sedih: { ey: .8, es: 0, ba: -20, bh: 0, mw: 26, mo: 0, mc: -13, mr: 0 }, takut: { ey: 1, es: .62, ba: -22, bh: -10, mw: 38, mo: .22, mc: -9, mr: 0 },
  kagum: { ey: 1, es: .45, ba: -10, bh: -18, mw: 22, mo: .7, mc: 4, mr: .8 }, tekad: { ey: .85, es: 0, ba: 16, bh: 7, mw: 32, mo: .04, mc: 5, mr: 0, ti: 5 },
  datar: { ey: .46, es: 0, ba: 0, bh: 4, mw: 28, mo: 0, mc: 0, mr: 0 }, ejek: { ey: .56, es: 0, ba: -8, bh: -6, mw: 32, mo: 0, mc: 9, mr: 0, ti: 12 },
  tawa: { ey: 1, es: 0, ba: -10, bh: -12, mw: 46, mo: 1.05, mc: 18, mr: 0, hap: 1 }, puas: { ey: 1, es: 0, ba: -6, bh: -2, mw: 26, mo: 0, mc: 13, mr: 0, hap: 1 },
  marah: { ey: .8, es: .1, ba: 25, bh: 16, mw: 42, mo: .5, mc: -8, mr: 0, gig: 1 }, cemas: { ey: 1, es: .34, ba: -22, bh: -6, mw: 24, mo: .12, mc: -7, mr: 0, ti: 5 },
  teriak: { ey: 1, es: .9, ba: -14, bh: -20, mw: 44, mo: 1.7, mc: -4, mr: .75 }, sakit: { ey: 0, es: 0, ba: 20, bh: 12, mw: 38, mo: .42, mc: -8, mr: 0, gig: 1, per: 1 },
  tidur: { ey: 0, es: 0, ba: -8, bh: 4, mw: 20, mo: 0, mc: 3, mr: 0 }, lega: { ey: .62, es: 0, ba: -16, bh: -4, mw: 32, mo: .18, mc: 13, mr: 0 }, bingung: { ey: .9, es: .2, ba: 9, bh: -10, mw: 20, mo: 0, mc: -4, mr: 0, ti: 9 },
};
// pose: posisi tangan relatif pusat badan (x) dan kanvas (y); hl/hr bentuk tangan; ln condong, ht miring kepala, sq jongkok
export const POSES = {
  ayun: { l: [-40, 540], r: [150, 360], hl: 'kepal', hr: 'kepal', depan: 1, ln: 5 }, junjung: { l: [-120, 160], r: [120, 160], hl: 'buka', hr: 'buka' }, bujuk: { l: [-150, 470], r: [90, 520], hl: 'buka', hr: 'kepal', depan: 1, ln: 6 }, mohon: { l: [-60, 470], r: [60, 470], hl: 'buka', hr: 'buka', depan: 1, ln: 10, ht: 8, sq: 40 }, berlutut: { l: [-60, 560], r: [60, 560], hl: 'rileks', hr: 'rileks', depan: 1, sq: 110, ht: 10, ln: 6 }, pundak: { l: [-150, 300], r: [150, 300], hl: 'kepal', hr: 'kepal', depan: 1 }, perut: { l: [-60, 600], r: [40, 600], hl: 'kepal', hr: 'kepal', depan: 1, ln: 12, ht: -10 },
  diam: { l: [-104, 592], r: [104, 592], hl: 'rileks', hr: 'rileks' }, pinggang: { l: [-74, 628], r: [74, 628], hl: 'kepal', hr: 'kepal', out: 1 },
  tunjukR: { l: [-76, 626], r: [222, 372], hl: 'kepal', hr: 'tunjuk', ln: 4, ht: 3 }, tunjukL: { l: [-222, 372], r: [76, 626], hl: 'tunjuk', hr: 'kepal', ln: -4, ht: -3 },
  tunjukAtasR: { l: [-78, 622], r: [176, 282], hl: 'kepal', hr: 'tunjuk', ln: -3, ht: 6 }, tunjukBawah: { l: [-80, 624], r: [178, 566], hl: 'kepal', hr: 'tunjuk', ln: 5, ht: 5 },
  buka: { l: [-188, 500], r: [188, 500], hl: 'buka', hr: 'buka' }, angkat: { l: [-180, 292], r: [180, 292], hl: 'buka', hr: 'buka' }, pipi: { l: [-126, 338], r: [126, 338], hl: 'buka', hr: 'buka', depan: 1, sq: 8 },
  tangkis: { l: [-168, 262], r: [176, 300], hl: 'buka', hr: 'buka', ln: -9, ht: -6, sq: 26 }, gigil: { l: [44, 520], r: [-46, 548], hl: 'kepal', hr: 'kepal', depan: 1, sq: 16 }, limbung: { l: [-212, 400], r: [204, 480], hl: 'buka', hr: 'buka', ln: -10, ht: -8, sq: 14 },
  pikir: { l: [-20, 590], r: [84, 414], hl: 'kepal', hr: 'tunjuk', depan: 1, ht: -5 }, lambai: { l: [-78, 624], r: [176, 292], hl: 'kepal', hr: 'buka', ht: 4 }, pegang: { l: [-52, 566], r: [118, 520], hl: 'kepal', hr: 'kepal', depan: 1 },
  dorong: { l: [-60, 520], r: [60, 520], hl: 'kepal', hr: 'kepal', depan: 1, ln: 6, ht: -3 }, dorongKeras: { l: [-70, 500], r: [70, 500], hl: 'buka', hr: 'buka', depan: 1, ln: 15, ht: -8, sq: 22 }, tarik: { l: [-60, 510], r: [70, 520], hl: 'kepal', hr: 'kepal', depan: 1, ln: -20, ht: 8, sq: 34 },
  gantung: { l: [-86, 268], r: [86, 268], hl: 'kepal', hr: 'kepal', depan: 0 }, dengar: { l: [-150, 470], r: [138, 268], hl: 'buka', hr: 'buka', ln: 8, ht: 10 }, tuang: { l: [-74, 600], r: [150, 452], hl: 'kepal', hr: 'kepal', depan: 1, ln: 9, ht: 7 },
  lipat: { l: [40, 500], r: [-40, 520], hl: 'kepal', hr: 'kepal', depan: 1, ht: -3 }, lari: { l: [-120, 470], r: [120, 540], hl: 'kepal', hr: 'kepal', ln: 14, ht: 2 }, bahu: { l: [-190, 468], r: [190, 468], hl: 'buka', hr: 'buka', ht: 7 }, doa: { l: [-14, 500], r: [16, 500], hl: 'kepal', hr: 'kepal', depan: 1, ht: 5, ln: 2 },
  tukar: { l: [-150, 470], r: [150, 470], hl: 'kepal', hr: 'kepal', depan: 1 }, terjun: { l: [-206, 330], r: [206, 330], hl: 'buka', hr: 'buka' }, sesap: { l: [-60, 590], r: [58, 392], hl: 'kepal', hr: 'kepal', depan: 1, ht: -4 }, duduk: { l: [-70, 640], r: [70, 640], hl: 'rileks', hr: 'rileks', depan: 1 }, peluk: { l: [-30, 440], r: [34, 470], hl: 'kepal', hr: 'kepal', depan: 1, sq: 20, ht: 4 },
};

const L = (g, p, w, c = INK) => { g.beginPath(); g.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) g.lineTo(p[i][0], p[i][1]); g.lineCap = g.lineJoin = 'round'; g.lineWidth = w; g.strokeStyle = c; g.stroke(); };
const F = (g, fn, fill, w = 9, st = INK) => { g.beginPath(); fn(g); g.fillStyle = fill; g.fill(); if (w) { g.lineWidth = w; g.strokeStyle = st; g.lineJoin = 'round'; g.stroke(); } };
const ik = (a, b, l1, l2, s) => { let dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; const m = (l1 + l2) * .998; if (d > m) { dx *= m / d; dy *= m / d; d = m; } const k = Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))), an = Math.atan2(dy, dx) + s * Math.acos(k); return [[a[0] + Math.cos(an) * l1, a[1] + Math.sin(an) * l1], [a[0] + dx, a[1] + dy]]; };

function hand(g, x, y, a, shape, sx) { // sarung tangan putih berjari
  g.save(); g.translate(x, y); g.rotate(a); g.scale(sx, 1);
  const finger = (r, len, w = 13) => { g.save(); g.rotate(r); F(g, (c) => c.roundRect(-w / 2, -len, w, len, w / 2), WHITE, 5.5); g.restore(); };
  if (shape === 'buka') { finger(-.62, 38); finger(-.18, 45); finger(.26, 43); finger(1.15, 32); }
  else if (shape === 'tunjuk') { finger(0, 50, 14); }
  F(g, (c) => c.ellipse(0, 0, 20, 21, 0, 0, 7), WHITE, 6.5);
  if (shape === 'tunjuk') { F(g, (c) => c.roundRect(-19, -6, 24, 13, 6), WHITE, 4.5); F(g, (c) => c.roundRect(-18, 5, 22, 12, 6), WHITE, 4.5); }
  g.restore();
}

const PIRANG = '#f0c14e';
const K = { // kostum
  narator: { shirt: '#17948d', shade: '#0f706d', sleeve: '#17948d', trim: '#e6b34a', skirt: '#4a2a1a', shoe: '#8a5a36', ikat: 1 },
  // seragam sekolah: kemeja biru langit, rok biru tua, dasi pita merah; sama persis dengan benda 'seragam' di world.js
  siswa: { shirt: '#9cc9ee', shade: '#6d9cc6', rok: '#24386e', shoe: '#1d1d24', hair: '#1c1416', w: 1, kepang: '#d8323c', kerah: '#ffffff', simpul: '#d8323c' },
  siswaK: { shirt: '#9cc9ee', shade: '#6d9cc6', rok: '#24386e', shoe: '#1d1d24', bibir: 1, kerudung: '#f7f5ee', kerah: '#ffffff' },
  siswaL: { shirt: '#9cc9ee', shade: '#6d9cc6', skirt: '#24386e', shoe: '#1d1d24', hair: '#1c1416', rambut: 1, kerah: '#ffffff', simpul: '#d8323c' },
  kembar: { shirt: '#f08a3c', shade: '#c0601e', rok: '#f08a3c', trim: '#ffe08a', shoe: '#8a4a2a', hair: '#1c1416', w: 1, kepang: '#d8323c', titik: '#ffe9b0' },
  ibuA: { shirt: '#c22f4c', shade: '#7e1a30', sari: '#d8405c', tepi: '#f2c14e', shoe: '#7a4a2a', hair: '#1d1416', sanggul: 1, bibir: 1, melati: 1 },
  ibuB: { shirt: '#1f7a5a', shade: '#125040', sari: '#2f9a72', tepi: '#f2d06a', shoe: '#7a4a2a', hair: '#1d1416', sanggul: 1, bibir: 1, melati: 1 },
  ibuC: { shirt: '#6a3f94', shade: '#452463', sari: '#8a58b8', tepi: '#f6d9a0', shoe: '#7a4a2a', bibir: 1, kerudung: '#f0dfef' },
  bapakA: { shirt: '#f3efe4', shade: '#c8c0ac', dhoti: '#f8f4e8', shoe: '#6a4028', hair: '#1a1414', rambut: 1, must: 1 },
  bapakB: { shirt: '#4f86b8', shade: '#335f88', dhoti: '#f8f4e8', shoe: '#6a4028', hair: '#1a1414', rambut: 1, jenggot: '#1a1414' },
  pemuda: { shirt: '#e2b23a', shade: '#ab8020', panjangC: '#39455e', shoe: '#2a2320', hair: '#1a1414', rambut: 1, kerah: '#fff1c8' },
  gadis: { shirt: '#e86a8a', shade: '#b03f60', panjang: 1, shoe: '#8a4a2a', hair: '#1c1416', w: 1, trim: '#ffe6a0' },
  nenek: { shirt: '#b98a3a', shade: '#cdbf9e', sari: '#fbf6e6', tepi: '#d9a83a', shoe: '#7a4a2a', hair: '#dcd8d0', sanggul: 1, bibir: 1, keriput: 1 },
  nona: { shirt: '#e9d8ae', shade: '#b89f6c', rok: '#8d6a44', shoe: '#5b3420', hair: '#2a1e18', w: 1, kepang: '#8d3a2c', kerah: '#f7efd8' },
  pengantin: { shirt: '#a81c30', shade: '#74101f', sari: '#d02438', tepi: '#ffce54', shoe: '#7a2f2a', hair: '#1d1416', sanggul: 1, bibir: 1, melati: 1 },
  guru: { shirt: '#3a6a9a', shade: '#a8884a', sari: '#e8c56a', tepi: '#b8323c', shoe: '#5b3420', hair: '#1d1416', sanggul: 1, bibir: 1, kaca: 1 },
  ilmuwan: { shirt: '#f4f7f8', shade: '#c0ccd2', panjang: 1, blus: '#7ab0c8', shoe: '#2a2a30', hair: '#3a2c24', rambut: 1, kaca: 1, must: 1 },
  ilmuwanW: { shirt: '#f4f7f8', shade: '#c0ccd2', panjang: 1, blus: '#d88a6a', shoe: '#2a2a30', hair: '#2a1a16', w: 1, kaca: 1 },
};
/** tepi bawah pakaian dalam koordinat kartu: dipakai siluet dan uji subtitle */
export const hem = (kind) => { const k = K[kind] || K.narator; return k.sari ? 862 : k.panjangC ? 822 : k.dhoti ? 812 : k.panjang ? 802 : k.rok ? 764 : 712; };
export const KINDS = Object.keys(K);
/** kerangka: titik sendi dalam koordinat kartu, dipakai pelukis dan uji tembus supaya keduanya selalu sama */
export const rangka = (o) => { const P = o.P, hipY = 696 + P.sq + o.bob, hx = CX + (o.hip || 0), LG = o.kakiL || 130;
  const kaki = [-1, 1].map((s, i) => { const ft = o.feet[i], a = [hx + s * 36, hipY], b = [CX + ft[0], SOLE - 14 - ft[1]], [kn, an] = ik(a, b, LG, LG, s * (o.dir ? -Math.sign(o.dir) * s : -1)); return { a, kn, an, ft, s }; });
  const lengan = [-1, 1].map((s) => { const h = s < 0 ? P.l : P.r, a = [CX + s * 78, 436], b = [CX + h[0], h[1]], up = b[1] < 420, bend = P.out ? -s : up ? s : -s, jl = Math.min(206, Math.max(100, Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.99)), [el, w] = ik(a, b, jl, jl, bend); return { a, el, w, s, an: Math.atan2(w[0] - el[0], -(w[1] - el[1])) }; });
  return { kaki, lengan, hx, hipY }; };
/** koordinat badan (sebelum condong) -> koordinat kartu */
export const keKartu = (o, [x, y]) => { const r = o.P.ln * Math.PI / 180, dx = x - CX, dy = y - 700; return [CX + dx * Math.cos(r) - dy * Math.sin(r) + (o.hip || 0), 700 + dx * Math.sin(r) + dy * Math.cos(r) + o.P.sq + o.bob]; };
/** siluet tokoh sebagai lingkaran [x, y, r, bagian]: dipakai pemeriksa tabrakan */
export const siluet = (o) => { const R = rangka(o), L = [], garis = (p, q, r, nm) => { const n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / (r * 1.3))); for (let i = 0; i <= n; i++) L.push([p[0] + (q[0] - p[0]) * i / n, p[1] + (q[1] - p[1]) * i / n, r, nm]); }, k = K[o.kind] || K.narator, si = (m) => (m.s < 0 ? 'l' : 'r'), kk = (p) => keKartu(o, p);
  const satuLengan = (m) => { garis(kk(m.a), kk(m.el), 7, 'lengan'); garis(kk(m.el), kk(m.w), 7, 'lengan'); L.push([...kk(m.w), 20, 'tangan']); };
  if (o.mode === 'jari') { for (const m of R.lengan) if (o.sisi.includes(si(m))) { const w = kk(m.w), sg = o.balik ? -m.s : m.s, gr = o.gr ?? 30, x0 = gr + 9, x1 = -Math.max(2, gr * .30), c = Math.cos(o.jr || 0), d = Math.sin(o.jr || 0), n = Math.max(1, Math.ceil((x0 - x1 - 16) / 12)); for (let i = 0; i < 4; i++) for (let j = 0; j <= n; j++) { const x = sg * (x1 + 9 + (x0 - x1 - 18) * j / n), y = -23 + i * 15; L.push([w[0] + x * c - y * d, w[1] + x * d + y * c, 9.5, 'jari']); } } return L; } // persis empat jari yang dilukis jariDepan
  if (o.mode === 'lengan') { for (const m of R.lengan) if (o.sisi.includes(si(m))) satuLengan(m); return L; }
  if (o.kind === 'lengan') { for (const m of R.lengan) if (o.satu === si(m)) { const w = kk(m.w), d = o.arahL, n = Math.hypot(...d); L.push([...w, 22, 'tangan']); garis([w[0] + d[0] / n * 30, w[1] + d[1] / n * 30], [w[0] + d[0] * 1.2, w[1] + d[1] * 1.2], 26, 'lengan'); } return L; }
  for (const q of R.kaki) { garis(q.a, q.kn, 7, 'kaki'); garis(q.kn, q.an, 7, 'kaki'); L.push([q.an[0] + 14 * (o.dir || q.s), SOLE - 13 - q.ft[1], 12, 'sepatu'], [q.an[0] + 36 * (o.dir || q.s), SOLE - 11 - q.ft[1], 9, 'sepatu']); }
  const bw = hem(o.kind); for (let y = 410; y <= bw - 34; y += 34) for (const x of [-46, 0, 46]) L.push([...kk([CX + x, y]), 32, y > 640 ? 'pakaian' : 'badan']);
  const ra = (o.P.ht + (o.sway || 0)) * Math.PI / 180, th = [CX - Math.sin(ra) * (HEAD.y - 396), 396 + Math.cos(ra) * (HEAD.y - 396)]; L.push([...kk(th), 164, 'kepala']); if (k.sanggul) L.push([...kk([th[0] + 34, th[1] - 176]), 50, 'rambut']); if (k.kerudung) for (const g of [-1, 1]) L.push([...kk([th[0] + g * 140, HEAD.y + 96]), 46, 'rambut']); if (k.w) for (const [x, y, r] of k.kepang ? [[158, 60, 30], [172, 120, 24], [178, 170, 22], [182, 214, 24]] : [[186, 128, 40], [168, 40, 34], [150, 176, 32]]) for (const g of [-1, 1]) L.push([...kk([th[0] + g * x, HEAD.y + y]), r, 'rambut']); if (k.hat) for (const x of [-150, 0, 150]) L.push([...kk([th[0] + x, HEAD.y - 96]), 44, 'topi']);
  for (const m of R.lengan) if (!(o.tanpa || '').includes(si(m))) satuLengan(m);
  return L; };

function torso(g, k, c) {
  const sl = (s) => F(g, (q) => { q.moveTo(CX + s * 48, 398); q.lineTo(CX + s * 98, 424); q.lineTo(CX + s * 88, 470); q.lineTo(CX + s * 52, 462); q.closePath(); }, k.fur ? WHITE : k.shirt, 10);
  if (k.rok) { F(g, (q) => { q.moveTo(CX - 74, 630); q.lineTo(CX + 74, 630); q.lineTo(CX + 104, 762); q.quadraticCurveTo(CX, 784, CX - 104, 762); q.closePath(); }, k.rok, 10); g.beginPath(); g.moveTo(CX + 30, 664); g.lineTo(CX + 44, 764); g.moveTo(CX - 30, 664); g.lineTo(CX - 44, 764); g.lineWidth = 5; g.strokeStyle = k.shade; g.stroke(); if (k.trim) L(g, [[CX - 98, 744], [CX, 762], [CX + 98, 744]], 6, k.trim); }
  if (k.panjang) F(g, (q) => { q.moveTo(CX - 74, 630); q.lineTo(CX + 74, 630); q.lineTo(CX + 92, 800); q.lineTo(CX + 6, 806); q.lineTo(CX, 700); q.lineTo(CX - 6, 806); q.lineTo(CX - 92, 800); q.closePath(); }, k.shirt, 10);
  if (k.rokP) { F(g, (q) => { q.moveTo(CX - 74, 630); q.lineTo(CX + 74, 630); q.lineTo(CX + 80, 806); q.quadraticCurveTo(CX, 820, CX - 80, 806); q.closePath(); }, k.rokP, 10); L(g, [[CX + 18, 740], [CX + 20, 806]], 4, 'rgba(0,0,0,.4)'); }
  if (k.panjangC) F(g, (q) => { q.moveTo(CX - 74, 630); q.lineTo(CX + 74, 630); q.lineTo(CX + 80, 822); q.lineTo(CX + 8, 826); q.lineTo(CX, 706); q.lineTo(CX - 8, 826); q.lineTo(CX - 80, 822); q.closePath(); }, k.panjangC, 10);
  if (k.dhoti) { F(g, (q) => { q.moveTo(CX - 76, 640); q.lineTo(CX + 76, 640); q.quadraticCurveTo(CX + 96, 730, CX + 72, 812); q.quadraticCurveTo(CX + 34, 822, CX + 14, 806); q.lineTo(CX, 742); q.lineTo(CX - 14, 806); q.quadraticCurveTo(CX - 34, 822, CX - 72, 812); q.quadraticCurveTo(CX - 96, 730, CX - 76, 640); q.closePath(); }, k.dhoti, 10); for (const [a, b] of [[-40, -46], [-8, -22], [24, 20], [50, 52]]) L(g, [[CX + a, 668], [CX + b, 786]], 4, 'rgba(120,96,60,.45)'); }
  if (k.sari) { F(g, (q) => { q.moveTo(CX - 74, 630); q.lineTo(CX + 74, 630); q.lineTo(CX + 96, 862); q.quadraticCurveTo(CX, 884, CX - 96, 862); q.closePath(); }, k.sari, 10); L(g, [[CX - 91, 842], [CX, 862], [CX + 91, 842]], 13, k.tepi); for (const a of [-34, -8, 18]) L(g, [[CX + a, 660], [CX + a * 1.35, 838]], 4, k.shade); }
  if (!k.fur) { for (const s of [-1, 1]) { sl(s); if (k.trim) L(g, [[CX + s * 97, 428], [CX + s * 88, 467]], 8, k.trim); } }
  if (k.skirt) { F(g, (q) => { q.moveTo(CX - 76, 640); q.lineTo(CX + 76, 640); q.lineTo(CX + 82, 706); q.quadraticCurveTo(CX, 722, CX - 82, 706); q.closePath(); }, k.skirt, 10);
    if (k.ikat) { g.fillStyle = '#d79a4a'; for (let i = -3; i <= 3; i++) for (let j = 0; j < 2; j++) { g.save(); g.translate(CX + i * 22 + (j ? 11 : 0), 672 + j * 22); g.rotate(.785); if (Math.abs(i * 22 + (j ? 11 : 0)) < 72) g.fillRect(-4.5, -4.5, 9, 9); g.restore(); } } }
  const body = (q) => { q.moveTo(CX - 58, 396); q.lineTo(CX + 58, 396); q.lineTo(CX + 70, 520); q.lineTo(CX + 78, 654); q.quadraticCurveTo(CX, 666, CX - 78, 654); q.lineTo(CX - 70, 520); q.closePath(); };
  if (!k.fur) {
    F(g, body, k.shirt, 11); g.save(); g.beginPath(); body(g); g.clip(); g.fillStyle = k.shade; g.globalAlpha = .55; g.fillRect(CX + 40, 390, 60, 280); g.globalAlpha = 1;
    if (k.ikat) { g.fillStyle = '#f0c05c'; g.fillRect(CX - 13, 390, 26, 236); L(g, [[CX - 13, 396], [CX - 13, 626]], 4, '#8a5a1c'); L(g, [[CX + 13, 396], [CX + 13, 626]], 4, '#8a5a1c'); for (let i = 0; i < 5; i++) F(g, (q) => q.arc(CX, 432 + i * 42, 6, 0, 7), '#fff3cf', 3); g.fillStyle = '#d8392f'; g.fillRect(CX - 90, 618, 180, 12); g.fillStyle = '#f7ead0'; g.fillRect(CX - 90, 630, 180, 8); g.fillStyle = '#d8392f'; g.fillRect(CX - 90, 638, 180, 30); }
    if (k.titik) { g.fillStyle = k.titik; for (let i = 0; i < 26; i++) { g.beginPath(); g.arc(CX - 66 + (i * 37) % 134, 412 + i * 10, 4.5, 0, 7); g.fill(); } }
    if (k.tambal) { g.save(); g.translate(CX - 38, 560); g.rotate(-.1); F(g, (q) => q.rect(-20, -20, 42, 40), '#c08a4e', 0); g.setLineDash([7, 6]); g.lineWidth = 4; g.strokeStyle = '#6a4522'; g.strokeRect(-20, -20, 42, 40); g.restore(); } if (k.sari) { F(g, (q) => { q.moveTo(CX - 62, 390); q.lineTo(CX - 14, 390); q.lineTo(CX + 82, 640); q.lineTo(CX + 82, 668); q.lineTo(CX - 10, 668); q.closePath(); }, k.sari, 0); L(g, [[CX - 12, 390], [CX + 84, 628]], 13, k.tepi); L(g, [[CX - 54, 440], [CX + 20, 650]], 4, k.shade); } if (k.gamcha) { F(g, (q) => { q.moveTo(CX + 20, 388); q.lineTo(CX + 58, 388); q.lineTo(CX + 66, 590); q.lineTo(CX + 28, 584); q.closePath(); }, k.gamcha, 5); for (const y of [430, 480, 530]) L(g, [[CX + 24, y], [CX + 62, y + 3]], 6, '#fff0d0'); L(g, [[CX + 29, 578], [CX + 66, 584]], 7, '#fff0d0'); }
    if (!k.ikat && !k.sari) { L(g, [[CX, 400], [CX, 660]], 4, k.shade); for (let i = 0; i < 4; i++) F(g, (q) => q.arc(CX + 9, 452 + i * 48, 5.5, 0, 7), k.trim || '#fff', 2.5); }
    if (k.blus) { F(g, (q) => { q.moveTo(CX - 34, 392); q.lineTo(CX + 34, 392); q.lineTo(CX + 14, 560); q.lineTo(CX - 14, 560); q.closePath(); }, k.blus, 5); for (let i = 0; i < 3; i++) F(g, (q) => q.arc(CX, 446 + i * 36, 4.5, 0, 7), '#c9a24a', 2); for (const s of [-1, 1]) F(g, (q) => { q.moveTo(CX, 398); q.lineTo(CX + s * 40, 388); q.lineTo(CX + s * 30, 430); q.closePath(); }, k.blus, 5); }
    if (k.syalk) F(g, (q) => { q.moveTo(CX - 40, 388); q.quadraticCurveTo(CX, 424, CX + 40, 388); q.lineTo(CX + 26, 424); q.lineTo(CX + 6, 420); q.lineTo(CX + 16, 486); q.lineTo(CX - 12, 480); q.lineTo(CX - 8, 420); q.lineTo(CX - 28, 422); q.closePath(); }, k.syalk, 5);
    if (k.strip) { for (const y of [500, 612]) { g.fillStyle = k.strip; g.fillRect(CX - 90, y, 180, 24); g.fillStyle = '#e9e9ea'; g.fillRect(CX - 90, y + 8, 180, 8); } }
    if (k.kerah) for (const s of [-1, 1]) F(g, (q) => { q.moveTo(CX, 396); q.lineTo(CX + s * 54, 394); q.lineTo(CX + s * 34, 446); q.closePath(); }, k.kerah, 6);
    if (k.simpul) { for (const a of [-1, 1]) F(g, (q) => { q.moveTo(CX, 424); q.lineTo(CX + a * 34, 408); q.lineTo(CX + a * 34, 442); q.closePath(); q.moveTo(CX, 428); q.lineTo(CX + a * 20, 486); q.lineTo(CX + a * 4, 480); q.closePath(); }, k.simpul, 5); F(g, (q) => q.arc(CX, 425, 9, 0, 7), k.simpul, 5); }
    if (k.dasi) F(g, (q) => { q.moveTo(CX - 10, 400); q.lineTo(CX + 10, 400); q.lineTo(CX + 17, 540); q.lineTo(CX, 566); q.lineTo(CX - 17, 540); q.closePath(); }, k.dasi, 6);
    if (k.epolet) { g.fillStyle = '#e6b34a'; for (const x of [-46, 38]) g.fillRect(CX + x, 440, 8, 200); }
    if (k.bulu) { F(g, (q) => q.roundRect(CX - 26, 392, 52, 300, 16), k.bulu, 5); F(g, (q) => q.roundRect(CX - 76, 388, 152, 40, 18), k.bulu, 7); L(g, [[CX - 80, 574], [CX + 80, 574]], 17, '#3a2416'); F(g, (q) => q.rect(CX - 15, 562, 30, 25), '#d9a441', 5); }
    if (k.stet) { g.beginPath(); g.moveTo(CX - 34, 392); g.quadraticCurveTo(CX - 40, 500, CX - 4, 512); g.quadraticCurveTo(CX + 40, 500, CX + 34, 392); g.lineWidth = 7; g.strokeStyle = '#2a3a44'; g.stroke(); F(g, (q) => q.arc(CX - 4, 522, 13, 0, 7), '#b9c0c6', 5); F(g, (q) => q.roundRect(CX + 24, 540, 36, 40, 4), '#e4ebea', 4); }
    g.restore(); g.beginPath(); body(g); g.lineWidth = 11; g.strokeStyle = INK; g.stroke();
    if (k.syal) { F(g, (q) => { q.moveTo(CX - 46, 388); q.quadraticCurveTo(CX, 424, CX + 46, 388); q.lineTo(CX + 40, 416); q.quadraticCurveTo(CX, 446, CX - 40, 416); q.closePath(); }, k.syal, 7); F(g, (q) => { q.moveTo(CX - 6, 424); q.lineTo(CX - 34, 482); q.lineTo(CX - 6, 474); q.lineTo(CX + 14, 490); q.lineTo(CX + 12, 426); q.closePath(); }, k.syal, 6); F(g, (q) => q.ellipse(CX, 426, 14, 12, 0, 0, 7), k.syal, 5); }
    if (k.lencana && c !== 'x') { F(g, (q) => q.roundRect(CX + 14, 468, 56, 24, 4), '#fffaf0', 4); g.fillStyle = '#23407f'; g.font = '17px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(k.lencana, CX + 42, 481); }
  }
}

function face(g, e, fx, fy, pup, k = {}) {
  const x0 = CX + fx, y0 = HEAD.y + 8 + fy;
  for (const s of [-1, 1]) {
    const x = x0 + s * 58, w = 27 + e.es * 12, h = (34 + e.es * 17) * Math.max(.06, e.ey);
    if ((e.hap || 0) > .5) { g.beginPath(); g.arc(x, y0 + 14, 27, Math.PI + .35, -.35); g.lineWidth = 9; g.strokeStyle = INK; g.lineCap = 'round'; g.stroke(); }
    else if ((e.per || 0) > .5) { L(g, [[x - s * -22, y0 - 16], [x - s * 20, y0], [x - s * -22, y0 + 16]], 8); }
    else if (e.ey < .12) { g.beginPath(); g.arc(x, y0 - 10, 26, .35, 2.8); g.lineWidth = 7; g.strokeStyle = INK; g.lineCap = 'round'; g.stroke(); }
    else {
      g.save(); g.beginPath(); g.ellipse(x, y0, w, h, 0, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 5 + e.es * 2.5; g.strokeStyle = INK; g.stroke(); g.clip();
      const pr = 17 - e.es * 6.5, px = x + pup[0] * (w - pr) * .75, py = y0 + pup[1] * (h - pr) * .6; g.fillStyle = '#0b0809'; g.beginPath(); g.ellipse(px, py, pr, pr * 1.35, 0, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(px - pr * .35, py - pr * .5, pr * .36, 0, 7); g.arc(px + pr * .35, py + pr * .5, pr * .2, 0, 7); g.fill(); g.restore();
      if (e.ey < .9 && e.es < .5) L(g, [[x - w, y0 - h * .55], [x, y0 - h], [x + w, y0 - h * .55]], 8);
    }
    if (k.w || k.bibir) for (const j of [0, 1]) L(g, [[x + s * (w + 1 - j * 4), y0 - h * (.25 + j * .4)], [x + s * (w + 15 - j * 3), y0 - h * (.45 + j * .42) - 5]], 6);
    const a = -e.ba * Math.PI / 180 * s, by = y0 - 56 - e.es * 14 + e.bh; g.save(); g.translate(x, by); g.rotate(a); g.beginPath(); g.moveTo(-27, 5); g.quadraticCurveTo(0, -9, 27, 5); g.lineWidth = 10; g.lineCap = 'round'; g.strokeStyle = INK; g.stroke(); g.restore();
  }
  const ti = e.ti || 0, mx = x0, my = y0 + 78, w = e.mw, o = e.mo * 34; if (k.w || k.bibir) { g.fillStyle = 'rgba(240,110,110,.34)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(x0 + s * 96, y0 + 48, 24, 15, 0, 0, 7); g.fill(); } }
  if (o < 3) { g.beginPath(); g.moveTo(mx - w, my - e.mc * .5 + ti * .4); g.quadraticCurveTo(mx, my + e.mc * 1.3, mx + w, my - e.mc * .5 - ti); g.lineWidth = 8; g.lineCap = 'round'; g.strokeStyle = INK; g.stroke(); return; }
  const mp = (q) => { const r = e.mr, up = my - o * (.12 + .88 * r) - e.mc * .5 * (1 - r), c = my - e.mc * .5; q.moveTo(mx - w, c); q.bezierCurveTo(mx - w, up - o * .2 * r, mx - w * .55, up + e.mc * .35, mx, up + e.mc * .35); q.bezierCurveTo(mx + w * .55, up + e.mc * .35, mx + w, up - o * .2 * r, mx + w, c); q.bezierCurveTo(mx + w, my + o * 1.05 + e.mc * .4, mx + w * .55, my + o * 1.25 + e.mc * .4, mx, my + o * 1.25 + e.mc * .4); q.bezierCurveTo(mx - w * .55, my + o * 1.25 + e.mc * .4, mx - w, my + o * 1.05 + e.mc * .4, mx - w, c); q.closePath(); };
  if ((e.gig || 0) > .5) { F(g, mp, '#fff', 7); g.save(); g.beginPath(); mp(g); g.clip(); L(g, [[mx - w, my + o * .3], [mx + w, my + o * .3]], 5); for (let i = -3; i <= 3; i++) L(g, [[mx + i * w * .3, my - o * 1.4], [mx + i * w * .3, my + o * 1.7]], 5); g.restore(); g.beginPath(); mp(g); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); return; }
  F(g, mp, '#5a0c18', 7); g.save(); g.beginPath(); mp(g); g.clip(); g.fillStyle = '#ef7f7a'; g.beginPath(); g.ellipse(mx, my + o * 1.25 + e.mc * .4, w * .72, o * .55, 0, 0, 7); g.fill(); if (e.mr < .5 && o > 8) { g.fillStyle = '#fff'; g.fillRect(mx - w * .8, my - o * .5 - e.mc, w * 1.6, o * .42 + e.mc * .55); } g.restore(); g.beginPath(); mp(g); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
}

function hairBack(g, k) { const y = HEAD.y, r = HEAD.r;
  if (k.sanggul) { F(g, (q) => q.ellipse(CX + 34, y - 176, 66, 54, .2, 0, 7), k.hair, 9); F(g, (q) => { q.arc(CX, y, r + 13, Math.PI * .93, Math.PI * 2.07); q.lineTo(CX + 140, y + 64); q.lineTo(CX - 140, y + 64); q.closePath(); }, k.hair, 9); return; }
  if (k.sari) { F(g, (q) => { q.moveTo(CX - 60, y + 176); q.bezierCurveTo(CX - 214, y + 150, CX - 206, y - 60, CX - 128, y - 134); q.bezierCurveTo(CX - 60, y - 204, CX + 60, y - 204, CX + 128, y - 134); q.bezierCurveTo(CX + 206, y - 60, CX + 214, y + 150, CX + 60, y + 176); q.closePath(); }, k.sari, 10); return; }
  if (k.kerudung) { F(g, (q) => { q.moveTo(CX - 70, y + 190); q.bezierCurveTo(CX - 214, y + 160, CX - 200, y - 60, CX - 128, y - 134); q.bezierCurveTo(CX - 60, y - 200, CX + 60, y - 200, CX + 128, y - 134); q.bezierCurveTo(CX + 200, y - 60, CX + 214, y + 160, CX + 70, y + 190); q.closePath(); }, k.kerudung, 10); return; }
  if (k.kepang) { F(g, (q) => { q.arc(CX, y, r + 12, Math.PI * .90, Math.PI * 2.10); q.lineTo(CX + 150, y + 92); q.lineTo(CX - 150, y + 92); q.closePath(); }, k.hair, 9);
    for (const s of [-1, 1]) { [[156, 66, 26], [170, 106, 24], [177, 146, 22], [181, 184, 20]].forEach(([x, yy, q], i) => F(g, (c) => c.ellipse(CX + s * x, y + yy, q, 23, s * .25 * (i % 2 ? 1 : -1), 0, 7), k.hair, 7)); F(g, (c) => { c.moveTo(CX + s * 172, y + 214); c.lineTo(CX + s * 166, y + 244); c.lineTo(CX + s * 184, y + 236); c.lineTo(CX + s * 200, y + 244); c.lineTo(CX + s * 192, y + 214); c.closePath(); }, k.hair, 6); for (const a of [-1, 1]) F(g, (c) => { c.moveTo(CX + s * 182, y + 206); c.lineTo(CX + s * 182 + a * 26, y + 192); c.lineTo(CX + s * 182 + a * 26, y + 220); c.closePath(); }, k.kepang, 6); F(g, (c) => c.arc(CX + s * 182, y + 206, 7, 0, 7), k.kepang, 5); } return; }
  if (k.sorban || k.dhoti && !k.rambut) return;
  if (k.w) { const b = k.keriting; F(g, (q) => { q.moveTo(CX - 120, y - 110); q.bezierCurveTo(CX - 232, y - 40, CX - 196, y + 120, CX - (b ? 236 : 226), y + (b ? 128 : 176)); q.quadraticCurveTo(CX - 150, y + (b ? 196 : 214), CX - 96, y + 150); q.lineTo(CX + 96, y + 150); q.quadraticCurveTo(CX + 150, y + (b ? 196 : 214), CX + (b ? 236 : 226), y + (b ? 128 : 176)); q.bezierCurveTo(CX + 196, y + 120, CX + 232, y - 40, CX + 120, y - 110); q.closePath(); }, k.hair, 10); return; }
  if (k.long || k.fur) F(g, (q) => { const n = 15; for (let i = 0; i <= n; i++) { const a = Math.PI * (.86 + 1.28 * i / n), R = r + (i % 2 ? (k.fur ? 34 : 16) : (k.fur ? 6 : 10)), x = CX + Math.cos(a) * R, yy = y + Math.sin(a) * R; i ? q.lineTo(x, yy) : q.moveTo(x, yy); } if (k.long) { q.lineTo(CX + 176, 452); q.lineTo(CX + 128, 432); q.lineTo(CX - 128, 432); q.lineTo(CX - 176, 452); } q.closePath(); }, k.hair, 10);
  else if (k.hat === 'jerami') F(g, (q) => { q.arc(CX, y, r + 12, Math.PI * .92, Math.PI * 2.08); q.lineTo(CX + 150, y + 78); q.lineTo(CX - 150, y + 78); q.closePath(); }, k.hair, 9);
  else if (!k.hat && !k.rambut) F(g, (q) => { const p = [[-78, 118], [-88, 74], [-52, 92], [-46, 48], [-14, 78], [6, 36], [28, 76], [62, 52], [58, 94], [92, 84], [80, 122]]; p.forEach(([x, yy], i) => i ? q.lineTo(CX + x, yy) : q.moveTo(CX + x, yy)); q.closePath(); }, '#1c1414', 7);
}
function headTop(g, k, sway) { const y = HEAD.y, r = HEAD.r;
  if (k.sanggul) { F(g, (q) => { q.moveTo(CX - r - 4, y + 22); q.arc(CX, y, r + 4, Math.PI - .12, .12); q.quadraticCurveTo(CX + r - 20, y - 44, CX + 70, y - 96); q.quadraticCurveTo(CX - 20, y - 70, CX - 96, y - 86); q.quadraticCurveTo(CX - r + 22, y - 40, CX - r - 4, y + 22); q.closePath(); }, k.hair, 9); g.lineWidth = 5; g.strokeStyle = 'rgba(40,16,8,.5)'; for (const [a, b] of [[60, 110], [20, 84], [-40, -96]]) { g.beginPath(); g.moveTo(CX + a, y - 148 + Math.abs(a) * .12); g.quadraticCurveTo(CX + (a + b) / 2 + 8, y - 128, CX + b, y - 96); g.stroke(); } if (k.uban) { g.lineWidth = 11; g.strokeStyle = '#efeae2'; g.beginPath(); g.moveTo(CX + 52, y - 150); g.quadraticCurveTo(CX + 106, y - 116, CX + 124, y - 62); g.stroke(); } if (k.melati) { for (let i = 0; i < 9; i++) F(g, (q) => q.arc(CX - 26 + i * 15, y - 150 - 14 * Math.sin(i / 8 * Math.PI) + i * 1.2, 8.5, 0, 7), i % 3 ? '#fffdf2' : '#ffb347', 3); F(g, (q) => q.arc(CX, y - 60, 8, 0, 7), '#c8202c', 2.5); } else L(g, [[CX + 2, y - 206], [CX + 78, y - 150]], 7, '#d9a441'); return; }
  if (k.sari) { // belahan tengah, sindur, tudung sari, bindi
    F(g, (q) => { q.moveTo(CX - r + 6, y + 6); q.arc(CX, y, r - 2, Math.PI + .02, -.02); q.quadraticCurveTo(CX + 104, y - 70, CX, y - 122); q.quadraticCurveTo(CX - 104, y - 70, CX - r + 6, y + 6); q.closePath(); }, k.hair, 8); L(g, [[CX, y - 150], [CX, y - 124]], 9, '#d8322b');
    F(g, (q) => { q.moveTo(CX - r - 22, y + 96); q.bezierCurveTo(CX - r - 30, y - 50, CX - 118, y - 176, CX, y - 180); q.bezierCurveTo(CX + 118, y - 176, CX + r + 30, y - 50, CX + r + 22, y + 96); q.bezierCurveTo(CX + r - 2, y - 40, CX + 96, y - 138, CX, y - 142); q.bezierCurveTo(CX - 96, y - 138, CX - r + 2, y - 40, CX - r - 22, y + 96); q.closePath(); }, k.sari, 9); g.beginPath(); g.moveTo(CX - r - 14, y + 62); g.bezierCurveTo(CX - r + 4, y - 42, CX - 96, y - 146, CX, y - 150); g.bezierCurveTo(CX + 96, y - 146, CX + r - 4, y - 42, CX + r + 14, y + 62); g.lineWidth = 11; g.strokeStyle = k.tepi; g.stroke();
    F(g, (q) => q.arc(CX, y - 62, 9, 0, 7), '#c8202c', 3); return; }
  if (k.kerudung) { F(g, (q) => { q.moveTo(CX - r - 20, y + 110); q.bezierCurveTo(CX - r - 30, y - 50, CX - 118, y - 176, CX, y - 178); q.bezierCurveTo(CX + 118, y - 176, CX + r + 30, y - 50, CX + r + 20, y + 110); q.bezierCurveTo(CX + r + 4, y + 182, CX + 60, y + 196, CX, y + 206); q.bezierCurveTo(CX - 60, y + 196, CX - r - 4, y + 182, CX - r - 20, y + 110); q.closePath(); q.moveTo(CX, y + 146); q.bezierCurveTo(CX + 96, y + 146, CX + r - 16, y + 60, CX + r - 18, y - 10); q.bezierCurveTo(CX + r - 24, y - 80, CX + 84, y - 116, CX, y - 116); q.bezierCurveTo(CX - 84, y - 116, CX - r + 24, y - 80, CX - r + 18, y - 10); q.bezierCurveTo(CX - r + 16, y + 60, CX - 96, y + 146, CX, y + 146); q.closePath(); }, k.kerudung, 9); return; }
  if (k.sorban) { // sorban lilit dengan ujung kain
    const ek = (a, l) => { g.save(); g.translate(CX - r + 6, y - 56); g.rotate(a + sway); F(g, (q) => { q.moveTo(0, -10); q.quadraticCurveTo(-l * .5, -4, -l * .8, l * .7); q.lineTo(-l * .5, l * .82); q.quadraticCurveTo(-l * .2, 24, 6, 14); q.closePath(); }, k.sorban, 7); g.restore(); }; ek(0, 92);
    F(g, (q) => { q.moveTo(CX - r - 8, y - 38); q.bezierCurveTo(CX - r - 24, y - 150, CX - 96, y - 214, CX + 4, y - 210); q.bezierCurveTo(CX + 108, y - 212, CX + r + 26, y - 146, CX + r + 8, y - 38); q.quadraticCurveTo(CX, y - 106, CX - r - 8, y - 38); q.closePath(); }, k.sorban, 10);
    g.lineCap = 'round'; for (const [a, b, c, d, e] of [[-158, -64, -20, -170, 70], [-140, -110, 10, -176, 120], [-60, -104, 60, -136, 158]]) { g.beginPath(); g.moveTo(CX + a, y + b); g.quadraticCurveTo(CX + c, y + d, CX + e, y - 88 - (e - 70) * -.1); g.lineWidth = 6; g.strokeStyle = 'rgba(70,45,20,.55)'; g.stroke(); } g.beginPath(); g.moveTo(CX - 154, y - 52); g.quadraticCurveTo(CX, y - 122, CX + 154, y - 52); g.lineWidth = 13; g.strokeStyle = k.sorban2; g.stroke(); F(g, (q) => q.ellipse(CX + 66, y - 156, 40, 24, -.5, 0, 7), k.sorban, 7); return; }
  if (k.w) { // poni menyamping dan topi lapangan
    F(g, (q) => { q.moveTo(CX - r - 6, y + 34); q.arc(CX, y, r + 6, Math.PI - .2, .2); q.quadraticCurveTo(CX + r - 18, y - 34, CX + 96, y - 82); q.quadraticCurveTo(CX + 10, y - 44, CX - 74, y - 74); q.quadraticCurveTo(CX - r + 18, y - 40, CX - r - 6, y + 34); q.closePath(); }, k.hair, 9); g.lineWidth = 5; g.strokeStyle = 'rgba(80,40,10,.45)'; g.beginPath(); g.moveTo(CX + 30, y - 146); g.quadraticCurveTo(CX + 96, y - 120, CX + 118, y - 74); g.moveTo(CX - 20, y - 148); g.quadraticCurveTo(CX - 90, y - 126, CX - 118, y - 66); g.stroke();
    if (k.bunga) { g.save(); g.translate(CX + 122, y - 92); for (const [a, b, z] of [[0, 0, 1], [-40, -30, .8]]) { g.save(); g.translate(a, b); g.scale(z, z); for (let i = 0; i < 5; i++) F(g, (q) => q.ellipse(Math.cos(i * 1.257) * 19, Math.sin(i * 1.257) * 19, 15, 13, i * 1.257, 0, 7), '#fffaf0', 5); F(g, (q) => q.arc(0, 0, 9, 0, 7), '#f2b63f', 4); g.restore(); } g.restore(); }
    if (k.pita) { g.save(); g.translate(CX + 96, y - 128); g.rotate(.5); for (const a of [-1, 1]) F(g, (q) => { q.moveTo(0, 0); q.lineTo(a * 46, -26); q.lineTo(a * 46, 26); q.closePath(); }, k.pita, 7); F(g, (q) => q.arc(0, 0, 11, 0, 7), k.pita, 6); g.restore(); }
    if (k.hat === 'lapang') { F(g, (q) => { q.moveTo(CX - 108, y - 92); q.bezierCurveTo(CX - 104, y - 208, CX - 46, y - 212, CX, y - 200); q.bezierCurveTo(CX + 46, y - 212, CX + 104, y - 208, CX + 108, y - 92); q.closePath(); }, k.topi, 10); F(g, (q) => { q.moveTo(CX - 109, y - 122); q.quadraticCurveTo(CX, y - 98, CX + 109, y - 122); q.lineTo(CX + 109, y - 88); q.quadraticCurveTo(CX, y - 64, CX - 109, y - 88); q.closePath(); }, k.pita, 6); F(g, (q) => { q.moveTo(CX - 214, y - 62); q.quadraticCurveTo(CX - 110, y - 112, CX, y - 104); q.quadraticCurveTo(CX + 110, y - 112, CX + 214, y - 62); q.quadraticCurveTo(CX, y - 30, CX - 214, y - 62); q.closePath(); }, k.topi, 10); }
    return; }
  if (k.ikat) { // ikat kepala merah bintik emas
    const band = (q) => { q.moveTo(CX - r + 4, y - 38); q.arc(CX, y, r + 2, Math.PI + .24, -.24); q.quadraticCurveTo(CX, y - 98, CX - r + 4, y - 38); q.closePath(); };
    const tail = (a, l) => { g.save(); g.translate(CX + r - 4, y - 50); g.rotate(a + sway); F(g, (q) => { q.moveTo(0, -9); q.quadraticCurveTo(l * .5, -20, l, -4); q.lineTo(l * .86, 10); q.lineTo(l * .98, 26); q.quadraticCurveTo(l * .45, 20, 0, 10); q.closePath(); }, '#c7202c', 8); g.restore(); };
    tail(.62, 84); tail(.12, 74); F(g, band, '#d32733', 10); g.save(); g.beginPath(); band(g); g.clip(); g.fillStyle = '#8f1420'; g.globalAlpha = .5; g.beginPath(); g.ellipse(CX + 120, y - 60, 70, 110, 0, 0, 7); g.fill(); g.globalAlpha = 1; g.fillStyle = '#ffd873'; for (let j = 0; j < 4; j++) for (let i = -5; i <= 5; i++) { g.beginPath(); g.arc(CX + i * 32 + (j % 2) * 16, y - 150 + j * 27 + Math.abs(i) * Math.abs(i) * 1.6, 5.2, 0, 7); g.fill(); } g.restore(); g.beginPath(); band(g); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
    F(g, (q) => q.ellipse(CX + r - 6, y - 50, 17, 20, .3, 0, 7), '#d32733', 8);
  } else if (k.fur) { F(g, (q) => { q.moveTo(CX - r + 3, y - 34); q.arc(CX, y, r + 3, Math.PI + .22, -.22); const p = k.long ? [[70, -92], [6, -112], [-70, -88]] : [[118, -84], [84, -52], [58, -98], [22, -62], [-12, -104], [-46, -64], [-78, -98], [-112, -54]]; p.forEach(([x, yy]) => q.lineTo(CX + x, y + yy)); q.closePath(); }, k.hair, 9);
    if (k.long) { g.save(); g.translate(CX + 74, y - 128); g.rotate(-.5); F(g, (q) => { q.roundRect(-42, -7, 84, 14, 7); }, '#f3ead2', 6); for (const s of [-1, 1]) F(g, (q) => { q.arc(s * 44, -7, 9, 0, 7); q.moveTo(s * 44 + 9, 7); q.arc(s * 44, 7, 9, 0, 7); }, '#f3ead2', 5); g.restore(); }
  } else if (k.rambut) { F(g, (q) => { q.moveTo(CX - r + 3, y - 34); q.arc(CX, y, r + 3, Math.PI + .22, -.22); const p = k.long ? [[70, -92], [6, -112], [-70, -88]] : [[132, -72], [96, -92], [40, -74], [-8, -96], [-60, -78], [-118, -96]]; p.forEach(([x, yy]) => q.lineTo(CX + x, y + yy)); q.closePath(); }, k.hair, 9);
    if (k.bunga) { g.save(); g.translate(CX + 118, y - 104); for (let i = 0; i < 5; i++) F(g, (q) => q.ellipse(Math.cos(i * 1.257) * 19, Math.sin(i * 1.257) * 19, 15, 13, i * 1.257, 0, 7), '#fff4c2', 5); F(g, (q) => q.arc(0, 0, 9, 0, 7), '#f2a51f', 4); g.restore(); }
  } 
}

/** o: {kind, e(ekspresi), P(pose hasil lebur), blink, look:[x,y], fx, feet:[[x,y],[x,y]], hip, bob, sway, propR, sweat} */
/** jari yang melingkari benda dari depan; telapaknya ada di kartu tokoh, di belakang benda */
const jariDepan = (g, x, y, s, gr, tb, rt = 0) => { g.save(); g.translate(x, y); g.rotate(rt); g.scale(s, 1); const n = 4, w = 15, x0 = gr + 9, x1 = -Math.max(2, gr * .30); for (let i = 0; i < n; i++) F(g, (q) => q.roundRect(x1 + Math.abs(i - 1.2) * 3, -31 + i * w, x0 - x1, w + 1, 8), WHITE, 5); if (tb) F(g, (q) => q.ellipse(x0 - 6, -34, 9, 15, .5, 0, 7), WHITE, 5); g.restore(); };
export const stickmanFront = (g, o) => {
  const cuma = o.kind === 'lengan', k = K[cuma ? o.lk || 'narator' : o.kind], e = { ...o.e }, P = o.P; if (o.blink) e.ey *= 1 - o.blink; if (!k) throw new Error('kostum tidak ada: ' + o.kind);
  const R = rangka(o), hx = R.hx, si = (m) => (m.s < 0 ? 'l' : 'r');
  if (!cuma && !o.mode) for (const { a, kn, an, ft, s } of R.kaki) { L(g, [a, kn, an], 13); const d = o.dir || s; F(g, (q) => { q.moveTo(an[0] - d * 14, SOLE - ft[1]); q.quadraticCurveTo(an[0] - d * 16, SOLE - 26 - ft[1], an[0] + d * 6, SOLE - 26 - ft[1]); q.quadraticCurveTo(an[0] + d * 48, SOLE - 20 - ft[1], an[0] + d * 48, SOLE - ft[1]); q.closePath(); }, k.shoe, 7); } // telapak terkunci di titik pijak, lutut dihitung IK
  g.save(); g.translate(hx - CX, P.sq + o.bob); g.translate(CX, 700); g.rotate(P.ln * Math.PI / 180); g.translate(-CX, -700);
  const A = R.lengan.filter((m) => o.mode ? o.sisi.includes(si(m)) : cuma ? o.satu === si(m) : !(o.tanpa || '').includes(si(m))), limb = (m) => L(g, [m.a, m.el, m.w], 13), bt = (m) => (m.s < 0 ? P.hl : P.hr), hd = (m) => hand(g, m.w[0], m.w[1], bt(m) === 'buka' ? m.an * .35 + (o.wv || 0) * (m.w[1] < 380 ? 1 : 0) : m.an, bt(m) === 'genggam' ? 'kepal' : bt(m), m.s);
  if (o.mode === 'jari') { for (const m of A) jariDepan(g, m.w[0], m.w[1], o.balik ? -m.s : m.s, o.gr ?? 30, o.jempol, o.jr); g.restore(); return; }
  if (cuma) { for (const m of A) { const [x, y] = m.w, dr = o.arahL, n = Math.hypot(...dr), a = [x + dr[0] / n * 70, y + dr[1] / n * 70], q = [x + dr[0] * 2.4, y + dr[1] * 2.4]; L(g, [m.w, a], 26); L(g, [m.w, a], 13, WHITE); L(g, [a, q], 64); L(g, [a, q], 47, k.shirt); L(g, [a, [a[0] + dr[0] / n * 7, a[1] + dr[1] / n * 7]], 54, k.trim || k.shade); hd(m); } g.restore(); return; }
  if (o.mode === 'lengan') { A.forEach(limb); A.forEach(hd); g.restore(); return; }
  if (!P.depan) A.forEach(limb); torso(g, k, o.kind);
  // kepala besar putih
  g.save(); g.translate(CX, 396); g.rotate((P.ht + o.sway) * Math.PI / 180); g.translate(-CX, -396);
  hairBack(g, k); F(g, (q) => q.arc(CX, HEAD.y, HEAD.r, 0, 7), WHITE, 12);
  g.save(); g.beginPath(); g.arc(CX, HEAD.y, HEAD.r - 5, 0, 7); g.clip(); g.fillStyle = '#c9d3ea'; g.globalAlpha = .62; g.beginPath(); g.rect(0, 0, CW, CH); g.moveTo(CX - 26 + HEAD.r + 4, HEAD.y - 22); g.arc(CX - 26, HEAD.y - 22, HEAD.r + 4, 0, Math.PI * 2); g.fill('evenodd'); g.restore();
  if (o.rona) { g.save(); g.beginPath(); g.arc(CX, HEAD.y, HEAD.r - 6, 0, 7); g.clip(); g.fillStyle = o.rona; g.globalAlpha = o.ronaA ?? .4; g.fillRect(0, HEAD.y - HEAD.r + (o.ronaY || 0) * HEAD.r * 2, CW, 400); g.restore(); }
  face(g, e, o.fx, 0, o.look, k);
  if (k.keriput) { for (const s of [-1, 1]) { L(g, [[CX + o.fx + s * 96, HEAD.y + 14], [CX + o.fx + s * 116, HEAD.y + 6]], 4.5, '#8a847a'); L(g, [[CX + o.fx + s * 94, HEAD.y + 26], [CX + o.fx + s * 116, HEAD.y + 28]], 4.5, '#8a847a'); } L(g, [[CX + o.fx - 36, HEAD.y - 80], [CX + o.fx + 36, HEAD.y - 80]], 4, '#a8a298'); }
  if (k.jenggot) F(g, (q) => { const x = CX + o.fx * .5, y = HEAD.y; q.moveTo(x - 128, y + 58); q.quadraticCurveTo(x - 116, y + 150, x - 50, y + 168); q.quadraticCurveTo(x, y + 204, x + 50, y + 168); q.quadraticCurveTo(x + 116, y + 150, x + 128, y + 58); q.quadraticCurveTo(x + 92, y + 118, x + 58, y + 112 + e.mo * 22); q.quadraticCurveTo(x, y + 132 + e.mo * 36, x - 58, y + 112 + e.mo * 22); q.quadraticCurveTo(x - 92, y + 118, x - 128, y + 58); q.closePath(); }, k.jenggot, 7);
  if (k.must) for (const s of [-1, 1]) F(g, (q) => { q.moveTo(CX + o.fx, HEAD.y + 56); q.quadraticCurveTo(CX + o.fx + s * 28, HEAD.y + 44, CX + o.fx + s * 50, HEAD.y + 66); q.quadraticCurveTo(CX + o.fx + s * 22, HEAD.y + 68, CX + o.fx, HEAD.y + 62); q.closePath(); }, k.must === 1 ? INK : k.must, k.must === 1 ? 3 : 5);
  headTop(g, k, (o.sway || 0) * .06);
  if (k.kaca) { g.lineWidth = 7; g.strokeStyle = '#7a5a2a'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(CX + o.fx + s * 58, HEAD.y + 8, 45 + e.es * 4, 47 + e.es * 8, 0, 0, 7); g.stroke(); } L(g, [[CX + o.fx - 13, HEAD.y + 6], [CX + o.fx + 13, HEAD.y + 6]], 7, '#7a5a2a'); }
  if (o.sweat > 0) for (const [x, y] of [[-128, -30], [132, 6]]) F(g, (q) => { const yy = HEAD.y + y + o.sweat * 26; q.moveTo(CX + x, yy - 24); q.quadraticCurveTo(CX + x + 18, yy + 4, CX + x, yy + 10); q.quadraticCurveTo(CX + x - 18, yy + 4, CX + x, yy - 24); }, '#a8dcff', 5);
  if (o.air > 0) for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { const u = (o.air + i * .5) % 1; F(g, (q) => q.ellipse(CX + o.fx + s * (76 + u * 20), HEAD.y + 34 + u * 96, 9, 13, 0, 0, 7), '#8fd0ff', 4.5); }
  if (o.uap > 0) for (const s of [-1, 1]) { const u = o.uap % 1; g.globalAlpha = 1 - u; F(g, (q) => { q.arc(CX + s * (190 + u * 60), HEAD.y - 20 - u * 40, 16 + u * 22, 0, 7); }, '#fff', 5); g.globalAlpha = 1; }
  if (o.tanya > 0) { g.save(); g.translate(CX + 150, HEAD.y - 150); g.scale(o.tanya, o.tanya); g.rotate(.15); g.font = '120px Anton'; g.textAlign = 'center'; g.lineWidth = 20; g.strokeStyle = INK; g.strokeText('?', 0, 30); g.fillStyle = '#ffe21f'; g.fillText('?', 0, 30); g.restore(); }
  g.restore();
  if (P.depan) A.forEach(limb); A.forEach(hd); g.restore();
};
