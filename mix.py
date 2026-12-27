#!/usr/bin/env python3
"""Campur suara narator + musik + efek + ruang, lalu ukur. Keluar kode 1 kalau di luar standar.
Musik -11 dB dari narator dan turun 3 dB lagi selama narator bicara; efek penuh di celah suara, -5 dB saat narator bicara; ruang -27 dB."""
import subprocess, sys, wave, numpy as np
SR = 48000; DUR = float(sys.argv[1]); OUT = sys.argv[2] if len(sys.argv) > 2 else "mix_raw.wav"; N = round(DUR * SR)
def baca(p):
    x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ar", str(SR), "-ac", "1", "-"], capture_output=True, check=True).stdout, np.float32).astype(float); return np.pad(x, (0, max(0, N - len(x))))[:N]
def rms_g(x, g=-45):
    b = int(.4 * SR); r = np.array([np.sqrt((x[i:i + b] ** 2).mean() + 1e-15) for i in range(0, len(x), b)]); r = r[r > r.max() * 10 ** (g / 20)]; return np.sqrt((r ** 2).mean())
v, m, s, r = (baca(p) for p in ("voiceover.wav", "music.wav", "sfx.wav", "ruang.wav")); V = rms_g(v)
# amplop bicara: 0 di celah, 1 saat bicara; naik 40 ms, turun 160 ms
h = 480; e = np.sqrt(np.add.reduceat(v ** 2, np.arange(0, N, h)) / h); on = (e > V * .16).astype(float); y = np.zeros(len(on)); a = 0
for i, o in enumerate(on): a += (o - a) * (.45 if o > a else .07); y[i] = a
bicara = np.interp(np.arange(N), np.arange(len(y)) * h, y); db = lambda x: 10 ** (x / 20)
m *= V * db(-11) / rms_g(m); m *= db(-3 * bicara); r *= V * db(-27) / rms_g(r)
pk = np.percentile(np.abs(v), 99.95); s *= pk * 1.05 / np.abs(s).max(); s *= db(-5 * bicara)
x = v + m + s + r; w = int(.35 * SR); x[-w:] *= np.concatenate([np.ones(w - 4800), np.linspace(1, 0, 4800)])
x *= min(1, .97 / np.abs(x).max()); st = np.repeat((x * 32767).astype("<i2")[:, None], 2, 1)
with wave.open(OUT, "wb") as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes(st.tobytes())
k = int(.02 * SR); L = lambda q: 20 * np.log10(np.convolve(np.sqrt((q[:N // k * k].reshape(-1, k) ** 2).mean(1)), np.ones(3) / 3, "same") + 1e-7); X = L(x); beda = np.percentile(X, 90) - np.percentile(X, 10); mv = 20 * np.log10(rms_g(m) / V)
print(f"musik {mv:.1f} dB dari narator (rata-rata, termasuk saat merunduk) | suara di atas dasar campuran {beda:.1f} dB | durasi {N / SR:.2f} dtk")
if not 14 <= beda <= 20: sys.exit("GAGAL: jarak suara ke dasar campuran harus 14-20 dB (sasaran 17)")
