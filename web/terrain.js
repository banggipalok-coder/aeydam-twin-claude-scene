// Pijakan semua tempat (murni matematika, dipakai mesin render, uji pijakan, DAN uji tembus).
const h2 = (x, y) => { let n = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
export const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); return (h2(i, j) * (1 - u) + h2(i + 1, j) * u) * (1 - v) + (h2(i, j + 1) * (1 - u) + h2(i + 1, j + 1) * u) * v; };
export const fbm = (x, y, o = 4) => { let s = 0, a = .5; for (let k = 0; k < o; k++) { s += a * vn(x, y); x = x * 2.03 + 17.1; y = y * 2.03 + 9.7; a *= .5; } return s; };
export const ss = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
/** Desa Kodinhi: jalan tanah merah sepanjang sumbu x (z -3 .. 3). Semua titik penting di sini. */
export const SUMUR = { x: -9, z: -6.2, r: .85, tebal: .16, h: .74, air: -.75, lantai: 2.1 };
/** rumah berteras: tepi depan teras di z, lebar w, tinggi lantai h, dua anak tangga di tengah */
export const RUMAH = { x: 10, z: -5.2, w: 7.4, h: .42, dalam: 7, teras: 2.2, tg: 1.7, lari: .32 };
export const PANGGUNG = { x: 46, z: -7, w: 11, d: 3.6, h: .60 };
/** sungai di ujung barat: garis tengah x, setengah lebar, muka air; dermaga kayu menjorok ke air */
export const SUNGAI = { x: -96, w: 15, air: -.55 }, DERMAGA = { x0: -87.2, x1: -78.5, z: 0, w: 2.2, y: .16 };
export const LADANG = { x: 84, z: 64, r: 34 };
/** jarak ke tepi sungai, negatif di air */
export const tepiS = (x, z) => Math.abs(x - SUNGAI.x) - SUNGAI.w + 2.2 * (vn(z * .09 + 5, x > SUNGAI.x ? 1.3 : 7.7) - .5) * ss(4, 14, Math.abs(z)) + ss(60, 300, Math.abs(z)) * -4;
export const ground = (set, x, z) => {
  if (set !== 'desa') return 0;
  const R = RUMAH, P = PANGGUNG, D = DERMAGA, S = SUMUR;
  if (Math.abs(x - R.x) < R.w / 2 && z <= R.z && z > R.z - R.dalam) return R.h;
  if (Math.abs(x - R.x) < R.tg / 2 && z > R.z && z < R.z + R.lari) return R.h / 2;
  if (Math.abs(x - P.x) < P.w / 2 && Math.abs(z - P.z) < P.d / 2) return P.h;
  if (x > D.x0 && x < D.x1 && Math.abs(z - D.z) < D.w / 2) return D.y;
  const d = Math.hypot(x - S.x, z - S.z); if (d < S.r) return S.air - .6; if (d < S.lantai) return .06;
  return lerp(-2.4, 0, ss(-4, 1.4, tepiS(x, z))); };
