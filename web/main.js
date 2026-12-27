// Penyusun frame: bayangan -> langit, dunia, tokoh -> efek -> AO, DOF, bloom, warna -> transisi antar shot -> subtitle.
import { GL, V, mul4, persp, ortho, lookAt, inv4, MAT } from './lib/gl.js';
import * as X from './shaders.js'; import * as S from './story.js'; import { paintSign, noiseData, billow3 } from './paint.js';
import { buildWorld } from './world.js'; import { stickmanFront, CW, CH, SOLE, U } from './stickman.js';

const q = new URLSearchParams(location.search), SC = +(q.get('s') || 1), Wd = Math.round(1080 * SC / 4) * 4, Hd = Math.round(1920 * SC / 4) * 4;
const out = document.getElementById('c'); out.width = Wd; out.height = Hd; const ctx = out.getContext('2d');
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
await document.fonts.load('64px Anton');
const cv = mk(Wd, Hd), G = new GL(cv), gl = G.gl;
const P = { main: G.prog(X.VS, X.FS), shad: G.prog(X.VS, X.FS_SH), sky: G.prog(X.VS_F, X.FS_SKY), card: G.prog(X.VS_CARD, X.FS_CARD), csh: G.prog(X.VS_CARD, X.FS_CSH), sp: G.prog(X.VS_SP, X.FS_SP), bl: G.prog(X.VS_F, X.FS_BL), ao: G.prog(X.VS_F, X.FS_AO), dof: G.prog(X.VS_F, X.FS_DOF), post: G.prog(X.VS_F, X.FS_POST), ray: G.prog(X.VS_F, X.FS_RAY), bake: G.prog(X.VS_F, X.FS_BAKE) };
const uN = G.tex(512, 512, { ifmt: gl.RGBA8, fmt: gl.RGBA, type: gl.UNSIGNED_BYTE, data: noiseData(), rep: true, mip: true });
const uN3 = gl.createTexture(); gl.bindTexture(gl.TEXTURE_3D, uN3); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage3D(gl.TEXTURE_3D, 0, gl.R8, 48, 48, 48, 0, gl.RED, gl.UNSIGNED_BYTE, billow3()); G.par(gl.TEXTURE_3D, true, true, false);
const uSign = G.canvasTex(paintSign(mk));
const world = buildWorld(G);
const quad = G.mesh({ v: new Float32Array([0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 1, 0, 0, 0, 0, 1, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0, 0, 1, 0, 0, 0, 1, 1, 1, 1, 0]), i: new Uint32Array([0, 1, 2, 0, 2, 3]) });
// atlas awan dan asap
const uAt = G.tex(2048, 1024, { ifmt: gl.RGBA8, fmt: gl.RGBA, type: gl.UNSIGNED_BYTE }); { G.fbo([uAt]); gl.viewport(0, 0, 2048, 1024); gl.disable(gl.DEPTH_TEST); G.use(P.bake, { uN, uN3 }); G.full(); gl.bindTexture(gl.TEXTURE_2D, uAt); G.par(gl.TEXTURE_2D, true, false, true); }
// target render
const ms = G.msaa(Wd, Hd, 4), col = G.hdr(Wd, Hd), dep = G.depth(Wd, Hd), fR = G.fbo([col], dep), fC = G.fbo([col]), shT = G.depth(2048, 2048, true), fS = G.fbo([], shT);
const hw = Wd >> 1, hh = Hd >> 1, qw = Wd >> 2, qh = Hd >> 2, rf = G.hdr(hw, hh), fRf = G.fbo([rf], G.depth(hw, hh)), ry = G.hdr(qw, qh), fRy = G.fbo([ry]), ao = G.tex(hw, hh, { ifmt: gl.RGBA8, fmt: gl.RGBA, type: gl.UNSIGNED_BYTE }), fAo = G.fbo([ao]), df = G.hdr(hw, hh), fDf = G.fbo([df]), b1 = G.hdr(qw, qh), b2 = G.hdr(qw, qh), fB1 = G.fbo([b1]), fB2 = G.fbo([b2]);
const TI = [1, 1, 1, 0];
const ID = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
// kartu tokoh
const cards = []; const card = (i, a) => { const c = cards[i] || (cards[i] = { c: mk(2, 2), key: '', t: null }); const res = Math.max(.4, a.res * Math.max(.5, SC)), w = Math.round(CW * res), h = Math.round(CH * res), key = JSON.stringify([a.o, res], (k, v) => typeof v === 'number' ? Math.round(v * 100) / 100 : v); if (key !== c.key) { c.key = key; c.c.width = w; c.c.height = h; const g = c.c.getContext('2d'); g.setTransform(res, 0, 0, res, 0, 0); stickmanFront(g, a.o); c.t = G.canvasTex(c.c, c.t); } return c; };
const CLOUDS = [[-300, 118, -780, 190, 0], [40, 175, -900, 230, 1], [330, 125, -800, 200, 2], [-90, 80, -950, 170, 3], [210, 70, -960, 150, 0], [-420, 60, -900, 180, 2], [500, 210, -700, 210, 3], [-560, 200, -600, 210, 1], [620, 90, -300, 190, 0], [-650, 95, -250, 200, 2], [-240, 270, -650, 200, 3], [260, 290, -620, 210, 1]];

const gambarShot = (f, s, putar) => {
  const cam = S.camOf(f, s, putar), w = S.worldOf(f, s), L = S.lightOf(f, s), A = S.actorsOf(f, s, cam), D = S.dofOf(f, s, cam), t = f / 30, N = .06, F = 1700;
  const az = L.az * Math.PI / 180, el = L.el * Math.PI / 180, sun = [Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az)];
  const PM = persp(cam.fov, Wd / Hd, N, F), VM = lookAt(cam.pos, cam.look, cam.roll || 0), VP = mul4(PM, VM), IVP = inv4(VP), fwd = V.mul(VM.back, -1);
  const [ce, ex] = S.shadowOf(f, s), SV = lookAt(V.add(ce, V.mul(sun, 260)), ce), SM = mul4(ortho(ex, ex, 60, 460), SV);
  const pr = [2 * N * F / (F - N), (F + N) / (F - N), .5, 1 / Math.tan(cam.fov * Math.PI / 360)], com = { uN, uN3, uT: t, uSun: sun, uSunC: L.sun, uAmbU: L.up, uAmbD: L.dn, uFog: L.fog, uFogD: L.fd, uEye: cam.pos, uSh: shT, uSM: SM, uGlowP: w.glow ? w.glow.p : [0, -999, 0], uGlowC: w.glow ? w.glow.c : [0, 0, 0], uGlowK: w.glow ? w.glow.k : 1, uShR: L.lembut || 2.4, uMir: 0, uClip: 0 };
  const list = [...world[w.set].list(w), ...w.obj.map(([n, m, x]) => { if (!world.D[n]) throw new Error('benda tidak ada: ' + n); return [world.D[n], m, { nc: S.NC.has(n), ...x }]; })];
  // kartu tokoh: sumbu bebas dari story.js (tegak, miring, rebah)
  const cd = A.map((a, i) => { const c = card(i, a), q = S.sumbu(a, cam.pos); return { a, c, u: { uO: q.O, uX: q.X, uY: q.Y, uQ: [CW * U * a.s, CH * U * a.s, (CH - SOLE) * U * a.s, 0], uTex: c.t, uA: a.a } }; });
  const geo = (pg, vals, vp) => { G.use(pg, { ...vals, uVP: vp }); for (const [m, p, x] of list) { if (x && (x.bening || (pg === P.shad && x.nc))) continue; G.set(pg, pg === P.shad ? { uMo: p || ID } : { uMo: p || ID, uTi: x && x.t ? x.t : TI }); G.draw(m); } };
  gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthMask(true);
  gl.bindFramebuffer(gl.FRAMEBUFFER, fS); gl.viewport(0, 0, 2048, 2048); gl.clear(gl.DEPTH_BUFFER_BIT); geo(P.shad, { uT: t }, SM);
  { const sx = V.norm([sun[2], 0, -sun[0]]); G.use(P.csh, { uVP: SM }); for (const c of cd) if (c.a.kind !== 'pov' && !c.a.lapis && !w.dalam) { G.set(P.csh, { ...c.u, uX: c.a.ax || c.a.rot ? c.u.uX : sx }); G.draw(quad); } }
  const mv = { ...com, uWet: w.basah || 0, uCer: w.cermin != null ? 1 : 0, uLampu: L.lampu || 0, uDan: w.keruh != null ? [w.keruh, 0, 0, 1] : [0, 0, 0, 1], uPs: w.pusat ? [w.pusat[0], w.pusat[1], 0, 0] : [0, 0, 0, 0], uSign, uRefl: rf, uRes: [Wd, Hd], uZenR: L.zen, uHorR: L.hor };
  const sky = { uN, uN3, uZen: L.zen, uHor: L.hor, uSun: sun, uSunC: L.sun, uDisc: L.disc || 0, uCeil: 0, uCeA: [0, 0, 0], uCeB: [0, 0, 0], uT: t, uFlash: 0 };
  const spr = (x) => { G.set(P.sp, { uSp: [x.k, x.sel || 0, x.a, x.ph || 0], uLc: x.lc || [1, 1, 1], uSc: x.sc || [0, 0, 0] }); gl.bindVertexArray(quad.vao); gl.vertexAttrib4f(4, x.p[0], x.p[1], x.p[2], x.s); gl.vertexAttrib4f(5, x.rot || 0, x.asp || 1, 1, 0); gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_INT, 0); };
  const awan = (vp, eye, rt, up) => { gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE_MINUS_SRC_ALPHA); G.use(P.sp, { uN, uAt, uVP: vp, uRt: rt, uUp: up, uUseD: 0, uEye: eye, uFog: L.hor, uFogD: .0006, uT: t, uRes: [Wd, Hd], uPr: pr }); for (const [x, y, z, sz, k] of CLOUDS) for (const sg of [1, -1]) spr({ k: 0, sel: k, p: [sg * x + cam.pos[0] + t * 2.4, y + cam.pos[1] * .6, sg * z + cam.pos[2]], s: sz * .62, asp: 1.35, a: L.awan ?? 1, lc: L.cl, sc: L.cs }); gl.disable(gl.BLEND); };
  const kartuGambar = (vp, x = {}) => { gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); G.use(P.card, { ...com, ...x, uVP: vp, uTint: L.card, uRim: L.rim || [0, 0, 0] }); const sd = Math.sign(V.dot(sun, VM.right)) || 1; for (const c of cd) { G.set(P.card, { ...c.u, uRimD: [.7 * sd, -.7] }); G.draw(quad); } gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); };
  // 07 Planar Reflection: dunia dirender sekali lagi terbalik, setengah resolusi, hanya kalau shot punya air
  if (w.cermin != null) { const y = w.cermin, R = ID.slice(); R[5] = -1; R[13] = 2 * y; const vp = mul4(VP, R), eye = [cam.pos[0], 2 * y - cam.pos[1], cam.pos[2]]; gl.bindFramebuffer(gl.FRAMEBUFFER, fRf); gl.viewport(0, 0, hw, hh); gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT); gl.depthMask(false); G.use(P.sky, { ...sky, uIVP: inv4(vp), uEye: cam.pos }); G.full(); if (!w.dalam) awan(vp, cam.pos, VM.right, VM.up); gl.depthMask(true); geo(P.main, { ...mv, uRefl: b1, uMir: 1, uClip: y - .02, uRes: [hw, hh] }, vp); G.use(P.card, { ...com, uVP: vp, uTint: L.card, uRim: [0, 0, 0], uMir: 1, uClip: y - .02 }); for (const c of cd) { G.set(P.card, { ...c.u, uRimD: [0, 0] }); G.draw(quad); } }
  gl.bindFramebuffer(gl.FRAMEBUFFER, ms); gl.viewport(0, 0, Wd, Hd); gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT); gl.depthMask(false); G.use(P.sky, { ...sky, uIVP: IVP, uEye: cam.pos }); G.full(); if (!w.dalam) awan(VP, cam.pos, VM.right, VM.up);
  gl.depthMask(true); geo(P.main, mv, VP); kartuGambar(VP);
  // kaca dan benda bening: paling akhir, tercampur, tidak menulis kedalaman
  { const bn = list.filter((q) => q[2] && q[2].bening); if (bn.length) { gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); gl.depthMask(false); G.use(P.main, { ...mv, uVP: VP }); for (const [q, p, x] of bn) { G.set(P.main, { uMo: p || ID, uTi: x.t || TI }); G.draw(q); } gl.depthMask(true); gl.disable(gl.BLEND); } }
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER, ms); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, fR); gl.blitFramebuffer(0, 0, Wd, Hd, 0, 0, Wd, Hd, gl.COLOR_BUFFER_BIT, gl.NEAREST); gl.blitFramebuffer(0, 0, Wd, Hd, 0, 0, Wd, Hd, gl.DEPTH_BUFFER_BIT, gl.NEAREST);
  gl.disable(gl.DEPTH_TEST);
  // AO sebelum asap
  gl.bindFramebuffer(gl.FRAMEBUFFER, fAo); gl.viewport(0, 0, hw, hh); G.use(P.ao, { uDep: dep, uPr: pr, uRes: [hw, hh] }); G.full();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fC); gl.viewport(0, 0, Wd, Hd); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE_MINUS_SRC_ALPHA);
  { const fx = S.fxOf(f, s), dz = (p) => V.dot(V.sub(p, cam.pos), fwd); G.use(P.sp, { uN, uAt, uDep: dep, uVP: VP, uRt: VM.right, uUp: VM.up, uUseD: 1, uEye: cam.pos, uFog: L.fog, uFogD: L.fd, uT: t, uRes: [Wd, Hd], uPr: pr });
    for (const x of fx.map((x) => [dz(x.p), x]).filter((x) => x[0] > .4).sort((a, b) => b[0] - a[0])) { G.set(P.sp, { uPr: [pr[0], pr[1], Math.min(6, Math.max(.05, x[1].s * .5)), 0] }); spr(x[1]); }
    // debu melayang di dekat kamera: menangkap cahaya matahari
    const nd = s.debu ?? 46; if (nd) { G.set(P.sp, { uPr: [pr[0], pr[1], .05, 0] }); const h = (i, k) => { const v = Math.sin(i * 91.7 + k * 47.3) * 43758.5; return v - Math.floor(v); }, wr = (v, n) => ((v % n) + n) % n; for (let i = 0; i < nd; i++) { const bx = 7, z = 1.4 + h(i, 3) * 8, px = wr(h(i, 1) * bx + t * .22 + Math.sin(t * .9 + i) * .25, bx) - bx / 2, py = wr(h(i, 2) * bx + t * (.05 - .12 * h(i, 5)), bx) - bx / 2; spr({ k: 2, p: V.add(cam.pos, V.add(V.mul(VM.right, px), V.add(V.mul(VM.up, py), V.mul(fwd, z)))), s: .012 + h(i, 4) * .022, a: .30 + .3 * Math.sin(t * 2 + i * 3), lc: L.sun.map((v) => v * .42) }); } } }
  gl.disable(gl.BLEND);
  const ci = D.ci * SC; if (ci > .4) { gl.bindFramebuffer(gl.FRAMEBUFFER, fDf); gl.viewport(0, 0, hw, hh); G.use(P.dof, { uTex: col, uDep: dep, uPr: pr, uRes: [hw, hh], uFoc: D.focus, uCi: ci }); G.full(); }
  gl.viewport(0, 0, qw, qh); gl.bindFramebuffer(gl.FRAMEBUFFER, fB1); G.use(P.bl, { uTex: col, uD: [1.5 / qw, 0], uTh: 1.35 }); G.full(); gl.bindFramebuffer(gl.FRAMEBUFFER, fB2); G.use(P.bl, { uTex: b1, uD: [0, 1.5 / qh], uTh: 0 }); G.full(); gl.bindFramebuffer(gl.FRAMEBUFFER, fB1); G.use(P.bl, { uTex: b2, uD: [3.5 / qw, 0], uTh: 0 }); G.full(); gl.bindFramebuffer(gl.FRAMEBUFFER, fB2); G.use(P.bl, { uTex: b1, uD: [0, 3.5 / qh], uTh: 0 }); G.full();
  const ps = [0, 1, 3].map((r) => VP[r] * sun[0] + VP[4 + r] * sun[1] + VP[8 + r] * sun[2]), depan = ps[2] > .02, SS = depan ? [ps[0] / ps[2] * .5 + .5, ps[1] / ps[2] * .5 + .5] : [0, 0], god = depan && Math.abs(SS[0] - .5) < 1.1 && Math.abs(SS[1] - .5) < 1.1 ? (w.god ?? L.god ?? .5) : 0;
  gl.bindFramebuffer(gl.FRAMEBUFFER, fRy); gl.viewport(0, 0, qw, qh); if (god) { G.use(P.ray, { uTex: col, uDep: dep, uSS: SS }); G.full(); } else gl.clear(gl.COLOR_BUFFER_BIT);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, Wd, Hd); G.use(P.post, { uTex: col, uRay: ry, uRayC: L.sun, uGod: god, uPanas: w.panas || 0, uT: t, uN, uBl: b2, uAO: ao, uDof: df, uDep: dep, uPr: pr, uRes: [Wd, Hd], uExp: L.exp, uSat: L.sat, uVig: L.vig, uFl: S.flashAt(f), uCi: ci, uFoc: D.focus, uBloom: L.bloom * 2.2, uCon: L.con, uGain: [1, 1, 1] }); G.full();
};
/** tempel hasil shot ke kanvas akhir; kabur = [geser x, geser y, zoom] sebagian lebar layar, dipecah menjadi beberapa ketukan */
const tempel = ({ a, kabur }) => { const n = kabur ? 30 : 1; for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) - .5 : 0, z = 1 + (kabur ? kabur[2] * (i / n) : 0), dx = kabur ? kabur[0] * u * Wd : 0, dy = kabur ? kabur[1] * u * Hd : 0; ctx.globalAlpha = a / (i + 1); if (!kabur) { ctx.drawImage(cv, 0, 0); continue; } const p = kabur[2] ? 1 : 1 + Math.max(kabur[0], kabur[1]); ctx.drawImage(cv, Wd / 2 - Wd * z * p / 2 + dx, Hd / 2 - Hd * z * p / 2 + dy, Wd * z * p, Hd * z * p); } ctx.globalAlpha = 1; };
window.renderFrame = (f) => {
  const L = S.lapis(f); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (L.length === 2) { gambarShot(f, L[0].s, L[0].putar); tempel(L[0]); // lapisan kedua dirata-rata di kanvas sendiri supaya kabur dan alfa tidak bercampur
    const c0 = document.createElement('canvas'); c0.width = Wd; c0.height = Hd; const k0 = c0.getContext('2d'); k0.drawImage(out, 0, 0); gambarShot(f, L[1].s, L[1].putar); tempel({ ...L[1], a: 1 }); ctx.globalAlpha = 1 - L[1].a; ctx.drawImage(c0, 0, 0); ctx.globalAlpha = 1; }
  else { gambarShot(f, L[0].s, L[0].putar); tempel(L[0]); }
  if (q.get('sub') !== '0') subtitle(f);
};
function subtitle(f) { // Anton 64, putih, kata berjalan kuning; watermark menempel tepat di bawah barisnya
  const s = S.subAt(f), B = S.SUB; ctx.setTransform(SC, 0, 0, SC, 0, 0); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  if (s) { ctx.font = `${B.size}px Anton`; const sp = ctx.measureText(' ').width, ws = s.words.map((x) => ctx.measureText(x).width), tw = ws.reduce((a, b) => a + b, 0) + sp * (ws.length - 1); let x = 540 - tw / 2; const y = 1920 * B.y; const pos = ws.map((v) => { const o = x; x += v + sp; return o; });
    ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 10 * SC; ctx.shadowOffsetY = 5 * SC; ctx.lineWidth = 13; ctx.strokeStyle = '#0c0a0a'; s.words.forEach((k, i) => ctx.strokeText(k, pos[i], y)); ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0; s.words.forEach((k, i) => { ctx.fillStyle = i === s.on ? '#ffe600' : '#ffffff'; ctx.fillText(k, pos[i], y); }); }
  ctx.globalAlpha = .46; ctx.font = '25px Anton'; ctx.textAlign = 'center'; ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,.55)'; ctx.strokeText(B.wm, 540, 1920 * B.wmY); ctx.fillStyle = '#fff'; ctx.fillText(B.wm, 540, 1920 * B.wmY); ctx.globalAlpha = 1;
}
window.ready = true;
