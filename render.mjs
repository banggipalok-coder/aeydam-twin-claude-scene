// node render.mjs <folder> <frame: "a-b" atau "1,2,3"> [langkah] [mutu]   env: SCALE=0.5 (pratinjau) RESUME=1 (lanjutkan) SUB=0 (tanpa teks)
import { chromium } from 'playwright'; import http from 'http'; import fs from 'fs'; import path from 'path';
const [,, outdir, spec, step = '1', qual = '0.95'] = process.argv; if (!spec) { console.log('pakai: node render.mjs frames "0-1766"'); process.exit(1); }
fs.mkdirSync(outdir, { recursive: true }); let frames = []; for (const p of spec.split(',')) { if (p.includes('-')) { const [a, b] = p.split('-').map(Number); for (let f = a; f <= b; f += +step) frames.push(f); } else frames.push(+p); }
const name = (f) => path.join(outdir, `f${String(f).padStart(4, '0')}.jpg`); frames = frames.filter((f) => f <= 1766); if (process.env.RESUME) frames = frames.filter((f) => !fs.existsSync(name(f)));
const root = path.resolve('web'), T = { '.js': 'text/javascript', '.html': 'text/html', '.ttf': 'font/ttf' };
const srv = http.createServer((q, s) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!p.startsWith(root) || !fs.existsSync(p)) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': T[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(s); }).listen(0); await new Promise((r) => srv.on('listening', r));
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), pg = await b.newPage(); pg.setDefaultTimeout(600000);
pg.on('console', (m) => { if (!/GPU stall|GroupMarker/.test(m.text())) console.log('HALAMAN', m.text()); }); pg.on('pageerror', (e) => console.log('GALAT', e.message));
await pg.goto(`http://localhost:${srv.address().port}/index.html?s=${process.env.SCALE || 1}&sub=${process.env.SUB || 1}`); await pg.waitForFunction(() => window.ready || window.err, null, { timeout: 600000 });
const err = await pg.evaluate(() => window.err); if (err) { console.log('GALAT', err); process.exit(1); }
const t0 = Date.now(); let n = 0; for (const f of frames) { const d = await pg.evaluate(([f, q]) => { window.renderFrame(f); return document.getElementById('c').toDataURL('image/jpeg', q); }, [f, +qual]); fs.writeFileSync(name(f), Buffer.from(d.split(',')[1], 'base64')); if (++n % 30 === 0) console.log(`${n}/${frames.length}  ${((Date.now() - t0) / n / 1000).toFixed(2)} dtk/frame`); }
console.log(`selesai ${frames.length} frame, ${((Date.now() - t0) / Math.max(1, frames.length) / 1000).toFixed(2)} dtk/frame`); await b.close(); srv.close();
