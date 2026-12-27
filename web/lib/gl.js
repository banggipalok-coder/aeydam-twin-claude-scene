// Mesin WebGL2 mini tanpa dependensi: matematika, pembuat geometri, program, tekstur.
export const V = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  mul: (a, s) => [a[0] * s, a[1] * s, a[2] * s], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  len: (a) => Math.hypot(a[0], a[1], a[2]), norm: (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
};
export const mul4 = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; };
export const persp = (fov, asp, n, f) => { const t = 1 / Math.tan(fov * Math.PI / 360); return new Float32Array([t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]); };
export const ortho = (w, h, n, f) => new Float32Array([1 / w, 0, 0, 0, 0, 1 / h, 0, 0, 0, 0, 2 / (n - f), 0, 0, 0, (n + f) / (n - f), 1]);
export const lookAt = (e, c, roll = 0, flipY = false) => {
  const z = V.norm(V.sub(e, c)); let x = V.norm(V.cross(Math.abs(z[1]) > .999 ? [0, 0, -1] : [0, 1, 0], z)), y = V.cross(z, x);
  if (roll) { const a = roll * Math.PI / 180, cs = Math.cos(a), sn = Math.sin(a); const x2 = V.add(V.mul(x, cs), V.mul(y, sn)); y = V.sub(V.mul(y, cs), V.mul(x, sn)); x = x2; }
  const m = new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -V.dot(x, e), -V.dot(y, e), -V.dot(z, e), 1]);
  m.right = x; m.up = y; m.back = z; return m;
};
export const inv4 = (m) => { // invers umum
  const a = [...m], o = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  for (let i = 0; i < 4; i++) { let p = i; for (let r = i + 1; r < 4; r++) if (Math.abs(a[i * 4 + r]) > Math.abs(a[i * 4 + p])) p = r;
    for (let c = 0; c < 4; c++) { [a[c * 4 + i], a[c * 4 + p]] = [a[c * 4 + p], a[c * 4 + i]]; [o[c * 4 + i], o[c * 4 + p]] = [o[c * 4 + p], o[c * 4 + i]]; }
    const d = a[i * 4 + i]; for (let c = 0; c < 4; c++) { a[c * 4 + i] /= d; o[c * 4 + i] /= d; }
    for (let r = 0; r < 4; r++) if (r !== i) { const k = a[i * 4 + r]; for (let c = 0; c < 4; c++) { a[c * 4 + r] -= k * a[c * 4 + i]; o[c * 4 + r] -= k * o[c * 4 + i]; } } }
  return new Float32Array(o);
};
export const hex = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255].map((c) => { c /= 255; return c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); }); };
export const rng = (s) => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

// id material (dibaca shader)
export const MAT = { PLAIN: 0, TANAH: 1, ROCK: 2, WOOD: 4, LEAF: 5, AIR: 10, SIGN: 14, CLOTH: 15, UBIN: 17, SAWAH: 18, GENTENG: 19, BATA: 20, CAT: 21, KERTAS: 22, LOGAM: 23, BESI: 24, KACA: 26, EMIS: 34 };

/** Pengumpul segitiga. Format verteks: pos3 nrm3 warna3 mat1 */
export class Geo {
  constructor() { this.v = []; this.i = []; this.st = [[1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]]; }
  get m() { return this.st[this.st.length - 1]; }
  push(p = [0, 0, 0], r = [0, 0, 0], s = 1) {
    const S = Array.isArray(s) ? s : [s, s, s]; const [cx, cy, cz] = r.map(Math.cos), [sx, sy, sz] = r.map(Math.sin);
    const R = [cy * cz + sy * sx * sz, cx * sz, -sy * cz + cy * sx * sz, 0, -cy * sz + sy * sx * cz, cx * cz, sy * sz + cy * sx * cz, 0, sy * cx, -sx, cy * cx, 0, 0, 0, 0, 1];
    for (let k = 0; k < 3; k++) for (let j = 0; j < 3; j++) R[k * 4 + j] *= S[k]; R[12] = p[0]; R[13] = p[1]; R[14] = p[2];
    this.st.push([...mul4(this.m, R)]); return this;
  }
  pop() { this.st.pop(); return this; }
  vert(p, n, c, mt) {
    const m = this.m, x = m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], y = m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], z = m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14];
    const sx = m[0] * m[0] + m[1] * m[1] + m[2] * m[2], sy = m[4] * m[4] + m[5] * m[5] + m[6] * m[6], sz = m[8] * m[8] + m[9] * m[9] + m[10] * m[10];
    const nn = V.norm([m[0] * n[0] / sx + m[4] * n[1] / sy + m[8] * n[2] / sz, m[1] * n[0] / sx + m[5] * n[1] / sy + m[9] * n[2] / sz, m[2] * n[0] / sx + m[6] * n[1] / sy + m[10] * n[2] / sz]);
    this.v.push(x, y, z, nn[0], nn[1], nn[2], c[0], c[1], c[2], mt); return this.v.length / 10 - 1;
  }
  quad(a, b, c, d, col, mt, n) { const N = n || V.norm(V.cross(V.sub(b, a), V.sub(d, a))); const k = [a, b, c, d].map((p, i) => this.vert(p, N, Array.isArray(col[0]) ? col[i] : col, mt)); this.i.push(k[0], k[1], k[2], k[0], k[2], k[3]); return this; }
  box(w, h, d, c, mt = 0, tp = 1) { // tp: skala tutup atas (limas terpancung)
    const x = w / 2, z = d / 2, X = x * tp, Z = z * tp;
    const B = [[-x, 0, z], [x, 0, z], [x, 0, -z], [-x, 0, -z]], T = [[-X, h, Z], [X, h, Z], [X, h, -Z], [-X, h, -Z]];
    this.quad(T[0], T[1], T[2], T[3], c, mt); this.quad(B[3], B[2], B[1], B[0], c, mt);
    for (let k = 0; k < 4; k++) { const j = (k + 1) % 4; this.quad(B[k], B[j], T[j], T[k], c, mt); } return this;
  }
  cyl(r0, r1, h, c, mt = 0, n = 12, cap = true) {
    const s = this.v.length / 10, sl = (r0 - r1) / h;
    for (let k = 0; k <= n; k++) { const a = k / n * 6.28319, x = Math.cos(a), z = Math.sin(a); this.vert([x * r0, 0, z * r0], V.norm([x, sl, z]), c, mt); this.vert([x * r1, h, z * r1], V.norm([x, sl, z]), c, mt); }
    for (let k = 0; k < n; k++) { const i = s + k * 2; this.i.push(i, i + 1, i + 3, i, i + 3, i + 2); }
    if (cap) { const t = this.vert([0, h, 0], [0, 1, 0], c, mt), q = []; for (let k = 0; k <= n; k++) { const a = k / n * 6.28319; q.push(this.vert([Math.cos(a) * r1, h, Math.sin(a) * r1], [0, 1, 0], c, mt)); } for (let k = 0; k < n; k++) this.i.push(t, q[k + 1], q[k]); }
    return this;
  }
  /** tongkat dari titik a ke b */
  rod(a, b, r0, r1, c, mt = 0, n = 8) {
    const d = V.sub(b, a), L = V.len(d), y = V.mul(d, 1 / L), x = V.norm(V.cross(Math.abs(y[1]) > .95 ? [1, 0, 0] : [0, 1, 0], y)), z = V.cross(x, y);
    this.st.push([...mul4(this.m, [...x, 0, ...y, 0, ...z, 0, ...a, 1])]); this.cyl(r0, r1, L, c, mt, n); this.st.pop(); return this;
  }
  sph(rx, ry, rz, c, mt = 0, n = 10, disp = null) {
    const s = this.v.length / 10, m = Math.max(5, Math.round(n * .7)), P = [];
    for (let j = 0; j <= m; j++) for (let k = 0; k <= n; k++) { const t = j / m * Math.PI, a = (k % n) / n * 6.28319, d = [Math.sin(t) * Math.cos(a), Math.cos(t), Math.sin(t) * Math.sin(a)], q = disp ? 1 + disp(d) : 1; P.push([d[0] * rx * q, d[1] * ry * q, d[2] * rz * q]); }
    for (let j = 0; j <= m; j++) for (let k = 0; k <= n; k++) { const p = P[j * (n + 1) + k];
      let N = [p[0] / rx / rx, p[1] / ry / ry, p[2] / rz / rz];
      if (disp && j > 0 && j < m) { const l = P[j * (n + 1) + (k + n - 1) % n], r = P[j * (n + 1) + (k + 1) % n], u = P[(j - 1) * (n + 1) + k], d = P[(j + 1) * (n + 1) + k]; N = V.cross(V.sub(r, l), V.sub(u, d)); if (V.dot(N, p) < 0) N = V.mul(N, -1); }
      this.vert(p, V.norm(N), typeof c === 'function' ? c(p) : c, mt); }
    for (let j = 0; j < m; j++) for (let k = 0; k < n; k++) { const i = s + j * (n + 1) + k; this.i.push(i, i + 1, i + n + 1, i + 1, i + n + 2, i + n + 1); }
    return this;
  }
  data() { return { v: new Float32Array(this.v), i: new Uint32Array(this.i) }; }
}

export class GL {
  constructor(cv) {
    const gl = this.gl = cv.getContext('webgl2', { antialias: false, preserveDrawingBuffer: true, alpha: false });
    if (!gl) throw new Error('WebGL2 tidak tersedia'); gl.getExtension('EXT_color_buffer_float'); gl.getExtension('OES_texture_float_linear'); this.fsq = gl.createVertexArray();
  }
  prog(vs, fs) {
    const gl = this.gl, H = '#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;precision highp sampler3D;precision highp sampler2DShadow;\n', p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, H + s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h) + '\n' + s.split('\n').slice(0, 3).join('\n')); gl.attachShader(p, h); }
    ['aP', 'aN', 'aC', 'aM', 'iP', 'iR'].forEach((n, k) => gl.bindAttribLocation(p, k, n)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let k = 0; k < n; k++) { const a = gl.getActiveUniform(p, k); u[a.name.replace('[0]', '')] = { l: gl.getUniformLocation(p, a.name), t: a.type }; }
    let unit = 0; for (const k in u) if ([gl.SAMPLER_2D, gl.SAMPLER_3D, gl.SAMPLER_2D_SHADOW].includes(u[k].t)) u[k].unit = unit++;
    return { p, u };
  }
  use(P, vals) { const gl = this.gl; gl.useProgram(P.p); this.set(P, vals); }
  set(P, vals) {
    const gl = this.gl; for (const k in vals) { const U = P.u[k], x = vals[k]; if (!U || x == null) continue;
      if (U.unit != null) { gl.activeTexture(gl.TEXTURE0 + U.unit); gl.bindTexture(U.t === gl.SAMPLER_3D ? gl.TEXTURE_3D : gl.TEXTURE_2D, x); gl.uniform1i(U.l, U.unit); }
      else if (U.t === gl.FLOAT) gl.uniform1f(U.l, x); else if (U.t === gl.INT) gl.uniform1i(U.l, x); else if (U.t === gl.FLOAT_VEC2) gl.uniform2fv(U.l, x); else if (U.t === gl.FLOAT_VEC3) gl.uniform3fv(U.l, x); else if (U.t === gl.FLOAT_VEC4) gl.uniform4fv(U.l, x); else if (U.t === gl.FLOAT_MAT4) gl.uniformMatrix4fv(U.l, false, x); }
  }
  mesh(d, inst) { // d:{v,i}; inst: Float32Array 8/instans (xyz skala | yaw condong rona fase)
    const gl = this.gl, m = { vao: gl.createVertexArray(), vb: gl.createBuffer(), ib: gl.createBuffer(), n: d.i.length, inst: inst ? inst.length / 8 : 0 };
    gl.bindVertexArray(m.vao); gl.bindBuffer(gl.ARRAY_BUFFER, m.vb); gl.bufferData(gl.ARRAY_BUFFER, d.v, gl.DYNAMIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, d.i, gl.STATIC_DRAW);
    [[0, 3, 0], [1, 3, 12], [2, 3, 24], [3, 1, 36]].forEach(([l, n, o]) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, 40, o); });
    if (inst) { m.nb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, m.nb); gl.bufferData(gl.ARRAY_BUFFER, inst, gl.DYNAMIC_DRAW); [[4, 0], [5, 16]].forEach(([l, o]) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 4, gl.FLOAT, false, 32, o); gl.vertexAttribDivisor(l, 1); }); }
    gl.bindVertexArray(null); return m;
  }
  upd(m, v) { const gl = this.gl; gl.bindBuffer(gl.ARRAY_BUFFER, m.vb); gl.bufferData(gl.ARRAY_BUFFER, v, gl.DYNAMIC_DRAW); }
  updI(m, a) { const gl = this.gl; gl.bindBuffer(gl.ARRAY_BUFFER, m.nb); gl.bufferData(gl.ARRAY_BUFFER, a, gl.DYNAMIC_DRAW); m.inst = a.length / 8; }
  draw(m) { const gl = this.gl; gl.bindVertexArray(m.vao); if (m.nb) { if (m.inst) gl.drawElementsInstanced(gl.TRIANGLES, m.n, gl.UNSIGNED_INT, 0, m.inst); } else { gl.vertexAttrib4f(4, 0, 0, 0, 1); gl.vertexAttrib4f(5, 0, 0, 1, 0); gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_INT, 0); } }
  full() { const gl = this.gl; gl.bindVertexArray(this.fsq); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  tex(w, h, { ifmt, fmt, type, data = null, lin = true, rep = false, mip = false }) {
    const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, ifmt, w, h, 0, fmt, type, data); this.par(gl.TEXTURE_2D, lin, rep, mip); return t;
  }
  par(T, lin, rep, mip) { const gl = this.gl; gl.texParameteri(T, gl.TEXTURE_MAG_FILTER, lin ? gl.LINEAR : gl.NEAREST); gl.texParameteri(T, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : lin ? gl.LINEAR : gl.NEAREST); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T, gl.TEXTURE_WRAP_R]) if (T === gl.TEXTURE_3D || k !== gl.TEXTURE_WRAP_R) gl.texParameteri(T, k, rep ? gl.REPEAT : gl.CLAMP_TO_EDGE); if (mip) gl.generateMipmap(T); }
  canvasTex(c, t) { const gl = this.gl; t = t || gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); this.par(gl.TEXTURE_2D, true, false, true); return t; }
  hdr(w, h) { const gl = this.gl; return this.tex(w, h, { ifmt: gl.RGBA16F, fmt: gl.RGBA, type: gl.HALF_FLOAT }); }
  depth(w, h, cmp) { const gl = this.gl, t = this.tex(w, h, { ifmt: gl.DEPTH_COMPONENT24, fmt: gl.DEPTH_COMPONENT, type: gl.UNSIGNED_INT, lin: !!cmp }); if (cmp) { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL); } return t; }
  fbo(cols, dep) { const gl = this.gl, f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); cols.forEach((c, k) => gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + k, gl.TEXTURE_2D, c, 0)); if (dep) gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, dep, 0); gl.drawBuffers(cols.length ? cols.map((_, k) => gl.COLOR_ATTACHMENT0 + k) : [gl.NONE]); return f; }
  msaa(w, h, n) { const gl = this.gl, f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); for (const [a, i] of [[gl.COLOR_ATTACHMENT0, gl.RGBA16F], [gl.DEPTH_ATTACHMENT, gl.DEPTH_COMPONENT24]]) { const r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, i, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, a, gl.RENDERBUFFER, r); } return f; }
}
