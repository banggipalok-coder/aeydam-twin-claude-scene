"""Musik satu tema + efek suara untuk Kodinhi, desa kembar -> music.wav, sfx.wav, ruang.wav. Semua disintesis, tanpa sampel unduhan.
Efek dibaca dari work/bunyi.json (dibuat check.mjs dari daftar BUNYI di web/story.js). Efek tanpa penyebab di gambar DITOLAK."""
import json, sys, wave, zlib, numpy as np
D = json.load(open("work/bunyi.json")); SR, DUR = 48000, D["total"] / 30; N = int(DUR * SR); rng = np.random.default_rng(7)
def filt(x, lo=None, hi=None):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR) + 1e-6
    if hi: X = X / (1 + (f / hi) ** 4)
    if lo: X = X / (1 + (lo / f) ** 4)
    return np.fft.irfft(X, len(x))
def T(d): return np.arange(max(8, int(d * SR))) / SR
def noise(d): return rng.standard_normal(len(T(d)))
def put(buf, s, t, g=1.0):
    i = int(t * SR); i, s = (0, s[-i:]) if i < 0 else (i, s); j = min(len(buf), i + len(s))
    if j > i: buf[i:j] += s[:j - i] * g
def tepi(s, a=.02, b=.05): n = len(s); t = np.arange(n) / SR; return s * np.minimum(1, t / a) * np.clip((n / SR - t) / b, 0, 1)
mid = lambda m: 440 * 2 ** ((m - 69) / 12)
def gema(x, d=.9, g=.25): # gema pendek supaya bunyi berada di dalam ruang
    k = noise(d) * np.exp(-T(d) * 5.5); k = filt(k, 180, 4200); k /= np.sqrt((k ** 2).sum()); n = len(x) + len(k); return np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(k, n), n)[:len(x)] * g + x

# ================= MUSIK: satu tema 5 not (G A C' A G, nuansa raga Mohanam) untuk piano dan gesek. Nasib narator hanya mengubah lapisan, tempo tetap.
music = np.zeros(N); BPM = 88; B8 = 60 / BPM / 2
def piano(m, d=1.2, br=1.0): t = T(d); f = mid(m); return (sum(np.sin(2 * np.pi * f * k * t * (1 + .00035 * k * k)) * np.exp(-t * (1.7 + 1.25 * k)) / k ** (1.55 - .5 * br) for k in range(1, 9)) + filt(noise(d), 800, 3000) * np.exp(-t * 90) * .10) * np.minimum(1, t / .003) * .8
def senar(m, d): t = T(d); ph = 2 * np.pi * np.cumsum(mid(m) * (1 + .0045 * np.sin(2 * np.pi * 5.1 * t) * np.minimum(1, t / .5))) / SR; return filt(sum(np.sin(k * ph + k) / k ** 1.35 for k in range(1, 8)), None, 2300) * np.minimum(1, t / .16) * np.clip((d - t) / .30, 0, 1) * .5
def alas(ms, d): t = T(d); s = sum(np.sin(2 * np.pi * mid(m) * k * t * (1 + .0012 * np.sin(m)) + m) / k ** 1.8 for m in ms for k in range(1, 5)); return filt(s, None, 1100) * np.minimum(1, t / .45) * np.clip((d - t) / .5, 0, 1) / len(ms)
def bas(m, d=.6): t = T(d); return (np.sin(2 * np.pi * mid(m) * t) + .35 * np.sin(4 * np.pi * mid(m) * t)) * np.exp(-t * 3.6) * np.minimum(1, t / .008)
def drum(): t = T(.6); return np.sin(2 * np.pi * np.cumsum(46 + 62 * np.exp(-t * 26)) / SR) * np.exp(-t * 7)
def gendang(bawah): t = T(.22); f = 118 if bawah else 236; return (np.sin(2 * np.pi * np.cumsum(f * (1 + .35 * np.exp(-t * 40))) / SR) * np.exp(-t * (16 if bawah else 24)) + filt(noise(.22), 900, 4200) * np.exp(-t * 70) * .35) # gendang Kerala
def tik(): t = T(.07); return filt(noise(.07), 3000, 9000) * np.exp(-t * 75)
# tema "Kodinhi": lima nada pentatonik yang naik lalu pulang; bergema dua kali seperti saudara kembar. Warnanya ikut nasib narator
Cj, Am, F_, Gj, Dm, Em, Csus, Es = [48, 55, 60, 64, 67], [45, 57, 60, 64, 69], [41, 53, 57, 60, 69], [43, 55, 59, 62, 67], [38, 57, 62, 65, 69], [40, 52, 55, 59, 64], [48, 55, 60, 62, 67], [44, 52, 56, 59, 64]
JALUR = {"normal": [Cj, Am, F_, Gj], "terancam": [Am, F_, Dm, Es], "duka": [Am, Em, F_, Gj], "tipis": [Am, Csus, F_, Csus], "harap": [F_, Gj, Csus, Cj], "bangkit": [Cj, Gj, Am, F_], "puncak": [Am, F_, Dm, Es]}
TEMA, TEMA_M = [76, 74, 72, 74, 69], [79, 81, 84, 81, 79]
for a, b, mood in D["nasib"]:
    if mood == "jeda": continue
    t0, t1 = a / 30, (b + 1) / 30; J = JALUR[mood]; tm = TEMA_M if mood in ("normal", "bangkit", "harap") else TEMA; i = 0; t = t0
    while t < t1 - .06:
        c = J[(i // 8) % 4]; q = i % 8; sisa = t1 - t
        if q == 0:
            put(music, tepi(alas(c[1:], min(B8 * 8.8, sisa + .4))), t, {"tipis": .20, "duka": .34, "harap": .32, "puncak": .36}.get(mood, .26)); put(music, bas(c[0], 1.0), t, .22 if mood in ("tipis", "duka") else .32)
        if mood == "normal": put(music, piano(c[[1, 3, 2, 4, 3, 2, 4, 3][q]] + 12, .9, .7), t, .13)
        if mood == "terancam":
            put(music, piano(c[1] + (12 if q % 2 else 0), .4, 1.2), t, .15); put(music, tik(), t, .07 + .05 * (q % 2 == 0))
            if q in (0, 3, 6): put(music, drum(), t, .40)
        if mood == "puncak":
            if q in (0, 2, 3, 4, 6): put(music, drum(), t, .42)
            put(music, senar(c[2] if q % 2 else c[1], .30), t, .17)
        if mood == "bangkit":
            put(music, piano(c[[1, 3, 4, 3, 2, 4, 3, 4][q]] + 12, .9, .9), t, .15)
            if q in (0, 4): put(music, drum(), t, .26)
            if q in (2, 6): put(music, tik(), t, .14)
            if q in (0, 2, 3, 5, 6, 7): put(music, gendang(q in (0, 5)), t, .15)
        if mood == "tipis" and q in (0, 3, 6): put(music, piano(c[3] + 12, 1.4, .3), t, .11)
        if mood in ("duka", "harap") and q in (0, 4): put(music, piano(c[2 + (q == 4)], 1.6, .4), t, .15)
        if i % 16 == 0 and mood not in ("tipis", "puncak"):
            for k, x in enumerate(tm):
                tt = t + k * B8 * 2.6
                if tt < t1 - .2: put(music, (senar if mood in ("duka", "harap", "bangkit") else piano)(x, min(B8 * 3.2, t1 - tt + .2)), tt, {"duka": .20, "harap": .20, "bangkit": .17}.get(mood, .14))
        t += B8; i += 1
put(music, tepi(alas([48, 55, 60, 64, 67], 1.0), .02, .4), DUR - .75, .4); put(music, piano(84, .9), DUR - .75, .16)

# ================= EFEK SUARA: bahan menentukan frekuensi, momen besar = hentakan + bahan + gema
def denyut(f, d, k=10, tek=0): t = T(d); return np.sin(2 * np.pi * np.cumsum(f * (1 + tek * np.exp(-t * 30))) / SR) * np.exp(-t * k)
def des(d, lo, hi, p=2): t = T(d); return filt(noise(d), lo, hi) * np.sin(np.pi * np.minimum(1, t / d)) ** p
def pecah(d, lo, hi, k): t = T(d); return filt(noise(d), lo, hi) * np.exp(-t * k)
def logam(fs, d, k): t = T(d); return sum(np.sin(2 * np.pi * f * t + i) * np.exp(-t * k * (1 + .35 * i)) for i, f in enumerate(fs)) / len(fs)
def angin(d, lo, hi, v=.35): t = T(d); return tepi(filt(noise(d), lo, hi) * (.65 + .35 * np.sin(2 * np.pi * v * t + 1)), .06, .12)
def gemuruh(d, hi=110): t = T(d); return tepi(filt(noise(d), 22, hi) * 3 * (.7 + .3 * np.sin(2 * np.pi * 3.1 * t)), .03, .3)
def tumpuk(*P):
    n = max(int(o * SR) + len(s) for s, o, _ in P); x = np.zeros(n)
    for s, o, g in P: i = int(o * SR); x[i:i + len(s)] += s * g
    return x
def ledakan(d=2.2): t = T(d); return np.tanh(tumpuk((denyut(38, d, 2.2, 2.2), 0, 1.5), (pecah(d, 30, 900, 2.8), 0, 1.6), (pecah(d, 900, 6500, 7), 0, .9), (pecah(d * .8, 200, 2500, 3), .12, .5)))
def suara(f0, f1, d, br=.25): t = T(d); f = f0 + (f1 - f0) * t / d; ph = np.cumsum(f * (1 + .02 * np.sin(2 * np.pi * 6 * t))) / SR; g = (np.mod(ph, 1) < .35) * 1.0 - .35; return tepi(filt(g + noise(d) * br, 350, 2600), .04, .10)
def retih(d, n, lo, hi, k=60, naik=0): # n butir kecil acak: kerikil, tepuk, percik
    x = np.zeros(len(T(d)) + SR); r = np.random.default_rng(n + int(lo))
    for q in np.sort(r.random(n)) ** (1 + naik): e = .04 + .05 * r.random(); put(x, pecah(e, lo * (.7 + .6 * r.random()), hi, k), q * d, .4 + .6 * r.random())
    return x[:len(T(d)) + SR // 5]
def ramai(d, n, lo, hi): # banyak suara berseru
    x = np.zeros(len(T(d))); r = np.random.default_rng(n)
    for i in range(n): f = lo + (hi - lo) * r.random(); q = .3 + .5 * r.random(); put(x, suara(f * .9, f * 1.18, q, .3), r.random() * max(.05, d - q) * .7, .5 + .5 * r.random())
    return tepi(x, .06, .25)
def tetesan(d, i): # satu tetes air ke genangan
    x = np.zeros(len(T(d))); t = T(.09); put(x, np.sin(2 * np.pi * np.cumsum(900 + 260 * (i % 3) + 900 * np.exp(-t * 60)) / SR) * np.exp(-t * 45), .08 + i * .27 + .09 * (i % 4), .5 + .5 * (i % 2)); return x
def gelembung(d, n, lo=260, hi=900): # gelembung naik: nada pendek yang meluncur ke atas
    x = np.zeros(len(T(d)) + SR); r = np.random.default_rng(n * 7 + 1)
    for q in np.sort(r.random(n)): e = .05 + .07 * r.random(); t = T(e); f = lo + (hi - lo) * r.random(); put(x, np.sin(2 * np.pi * np.cumsum(f * (1 + 1.1 * t / e)) / SR) * np.sin(np.pi * t / e) ** .7, q * d, .3 + .7 * r.random())
    return x[:len(T(d))]
def tetesB(f=1150): t = T(.16); return np.sin(2 * np.pi * np.cumsum(f * (.55 + .75 * np.minimum(1, t / .05))) / SR) * np.exp(-t * 26)
def kaca(f, d=.7, k=7): return logam([f, f * 2.32, f * 4.25, f * 6.63], d, k)
def ombakS(d, per=3.4): t = T(d); return tepi(filt(noise(d), 180, 2400) * (.28 + .72 * np.sin(np.pi * ((t / per) % 1)) ** 3), .1, .2)
def kilauan(d, ms): return tumpuk(*[(tepi(kaca(mid(m), .9, 4), .004, .2), i * d / len(ms), .9 - .04 * i) for i, m in enumerate(ms)])
def orang(d, n, lo, hi, sd=3): # gumam banyak orang: vokal pendek acak
    x = np.zeros(len(T(d)) + SR); r = np.random.default_rng(sd)
    for q in np.sort(r.random(n)): e = .10 + .16 * r.random(); f = lo + (hi - lo) * r.random(); put(x, suara(f, f * (.86 + .3 * r.random()), e, .3), q * d, .25 + .5 * r.random())
    return tepi(filt(x[:len(T(d))], 160, 2600), .1, .2)
def hahaha(d, f, sd): # satu orang tertawa: suku "ha" berulang yang menurun
    x = np.zeros(len(T(d)) + SR); r = np.random.default_rng(sd); q = .04 * sd % .3; k = 0
    while q < d - .15: g = f * (1.18 - .30 * (k % 6) / 6); put(x, tumpuk((suara(g * 1.1, g * .86, .12, .3), 0, 1), (tepi(filt(noise(.09), 700, 3600), .01, .05), 0, .35)), q, .9 - .06 * (k % 6)); q += .15 + .03 * r.random() + (.22 if k % 6 == 5 else 0); k += 1
    return x[:len(T(d))]
def kicau(d): # burung taman jarang-jarang
    x = np.zeros(len(T(d)) + SR); r = np.random.default_rng(int(d * 100))
    for q in np.arange(.2, d, .9):
        for m in range(1 + int(r.random() * 3)): t = T(.09); f = 2700 + 1500 * r.random(); put(x, np.sin(2 * np.pi * np.cumsum(f * (1 + .22 * np.sin(np.pi * t / .09))) / SR) * np.sin(np.pi * t / .09), q + .5 * r.random() + m * .12, .22)
    return x[:len(T(d))]
def jangkrik(d, f, v): return tepi(np.sin(2 * np.pi * f * T(d)) * (np.sin(2 * np.pi * 14 * T(d)) > .4) * (np.sin(2 * np.pi * v * T(d)) > 0) * .035, .1, .2)
P = {
 "pagi": lambda d: angin(d, 140, 600, .2) * .4 + kicau(d) * .7, "desa": lambda d: angin(d, 140, 640, .2) * .45 + kicau(d) * .4 + orang(d, int(3 * d) + 1, 130, 260, 5) * .18, "ramai": lambda d: orang(d, int(16 * d) + 4, 110, 320) * .85 + angin(d, 140, 600, .2) * .25, "malam": lambda d: angin(d, 100, 420, .15) * .4 + jangkrik(d, 4300, .7) + jangkrik(d, 3700, .47) * .6, "senja": lambda d: angin(d, 110, 460, .15) * .5 + jangkrik(d, 4000, .6) * .8 + kicau(d) * .15, "piringan": lambda d: tepi(filt(noise(d), 1200, 6000) * .10 + retih(d, int(26 * d), 1500, 6000, 160)[:len(T(d))] * .30, .05, .1), "sungai": lambda d: tepi(filt(noise(d), 260, 2100) * (.42 + .14 * np.sin(2 * np.pi * .6 * T(d))), .1, .2) + kicau(d) * .2, "kamar": lambda d: angin(d, 80, 260, .15) * .5 + jangkrik(d, 4000, .5) * .35, "dengung": lambda d: angin(d, 70, 260, .1) * .4 + .07 * np.sin(2 * np.pi * 100 * T(d)) + .03 * np.sin(2 * np.pi * 200 * T(d)), "kelas": lambda d: orang(d, int(8 * d) + 2, 300, 520, 8) * .55 + angin(d, 120, 500, .2) * .25, "panggung": lambda d: orang(d, int(18 * d) + 4, 120, 420, 11) * .8 + angin(d, 140, 600, .2) * .2,
 "sambar": lambda d: tumpuk((des(.18, 500, 3800, 1.6), 0, 1), (denyut(170, .12, 30), .02, .9), (logam([1250, 2480], .25, 14), .02, .5)), "ayun": lambda d: tepi(filt(noise(max(d, .6)), 300, 1500) * np.abs(np.sin(2 * np.pi * 2.2 * T(max(d, .6)))) * .8, .05, .2), "kejut": lambda d: tumpuk((suara(300, 760, .13, .15), 0, .8), (des(.2, 700, 4200, 1), 0, .8), (denyut(240, .10, 26), .02, .7)), "selip": lambda d: tumpuk((logam([1450, 2900], .2, 20), 0, .8), (des(.14, 900, 4200, 1), 0, .7)), "jatuh": lambda d: tepi(np.sin(2 * np.pi * np.cumsum(np.linspace(900, 260, len(T(max(d, .4))))) / SR) * .35 + filt(noise(max(d, .4)), 300, 1800) * .5, .03, .06), "cebur": lambda d: np.tanh(tumpuk((denyut(74, .5, 8, 1.4), 0, 1.4), (pecah(.7, 300, 5200, 6), 0, 1.4), (retih(.9, 26, 500, 3800, 40), .10, .9), (denyut(420, .16, 18, -.4), .16, .4))), "tetes": lambda d: tumpuk(*[(denyut(880 + 240 * (k % 3), .13, 26, -.35), .02 + .15 * k, .7 - .1 * k) for k in range(5)]),
 "desir": lambda d: des(max(d, .4), 160, 1500, 1.6) * 1.2, "whip": lambda d: des(.4, 260, 2600, 2.4) * 1.3, "langkah_tanah": lambda d: tumpuk((retih(.10, 7, 700, 3600, 110), 0, .8), (denyut(92, .10, 32), 0, .9)), "langkah_rumput": lambda d: tumpuk((des(.12, 300, 2400, 1), 0, .9), (denyut(95, .09, 34), 0, .6)), "langkah_lantai": lambda d: tumpuk((pecah(.05, 300, 3000, 70), 0, .8), (denyut(150, .08, 38), 0, .9)), "hentak": lambda d: tumpuk((denyut(70, .22, 16, 1.0), 0, 1.2), (pecah(.08, 200, 2200, 45), 0, .8)),
 "ayam": lambda d: tumpuk(*[(suara(520 + 60 * (k % 2), 430, .07 if k < 5 else .22, .4), .02 + k * .13, .8) for k in range(6)]), "tanya": lambda d: tumpuk((piano(76, .3), 0, .8), (piano(83, .5), .11, .9)), "tawa": lambda d: tumpuk(*[(hahaha(max(d, .9), f, k + 1), .05 * k, .7) for k, f in enumerate([300, 330, 260, 390])]), "terkekeh": lambda d: tumpuk((hahaha(max(d, .8), 270, 2), 0, .7), (hahaha(max(d, .8), 285, 3), .06, .7)), "sorak": lambda d: tumpuk((orang(max(d, .9), 30, 240, 560, 9), 0, 1.1), (retih(max(d, .9), 40, 900, 4200, 60), .02, .7)),
 "api": lambda d: tepi(filt(noise(max(d, .8)), 120, 900) * .5 + retih(max(d, .8), 14, 900, 5200, 120)[:len(T(max(d, .8)))] * .5, .1, .2), "nyala": lambda d: tumpuk(*[((tumpuk((des(.16, 240, 1900, .7), 0, .9), (kaca(1500 + 180 * k, .35, 12), .03, .3))), k * .165, .9) for k in range(5)]), "jalar": lambda d: tumpuk((des(max(d, 1.2), 160, 1500, 1.1), 0, .9), (kilauan(max(d, 1.2), [60, 64, 67, 72, 76, 79, 84, 88]), 0, .9)), "hembus": lambda d: des(max(d, .7), 180, 1100, 1.2) * 1.1, "lampion": lambda d: tumpuk((des(max(d, 1.2), 140, 900, 1), 0, .7), (kilauan(max(d, 1.2), [67, 72, 76, 79, 84, 88]), .05, .8)), "jepret": lambda d: tumpuk((pecah(.04, 900, 6000, 90), 0, 1), (denyut(180, .08, 40), .01, .7), (des(.45, 2200, 7500, .7), .02, .5)), "puf": lambda d: tumpuk(*[(tumpuk((des(.16, 200, 1800, .8), 0, .9), (denyut(300 + 40 * k, .09, 30), .02, .5)), k * .133, .8) for k in range(5)]),
 "dayung": lambda d: tumpuk((des(.6, 250, 1700, 1.2), 0, .9), (retih(.7, 12, 500, 3000, 50), .25, .6)), "kibas": lambda d: tepi(filt(noise(max(d, .8)), 240, 1900) * (np.abs(np.sin(2 * np.pi * 2.3 * T(max(d, .8)))) ** 2) * 1.1, .03, .15), "derit": lambda d: tepi(suara(230, 300, max(d, .8), .5) * np.abs(np.sin(2 * np.pi * .8 * T(max(d, .8)))) * .6, .06, .15), "bayi": lambda d: tumpuk((suara(520, 640, .22, .15), 0, .5), (suara(560, 480, .28, .15), .34, .5)), "kerek": lambda d: tepi((np.mod(T(max(d, .8)) * 7, 1) < .16) * filt(noise(max(d, .8)), 500, 2600) * .9 + suara(190, 240, max(d, .8), .4) * .22, .03, .08), "denting": lambda d: tumpuk((kaca(2100, .9, 5), 0, 1), (kaca(3170, .7, 7), .02, .4)), "kilau": lambda d: kilauan(max(d, 1), [60, 67, 72, 76, 79, 84]) * .85, "kertas": lambda d: tumpuk((des(.22, 900, 6200, 1), 0, 1), (tepi(filt(noise(max(d, .9)), 1200, 5200) * (.4 + .6 * np.abs(np.sin(2 * np.pi * 9 * T(max(d, .9))))) * np.linspace(.6, .1, len(T(max(d, .9)))), .02, .2), .15, .5)),
 "pakai": lambda d: tumpuk((des(.24, 400, 4200, .9), 0, 1), (kilauan(.8, [72, 76, 79, 84, 88]), .04, .8), (denyut(210, .12, 24), .03, .8)), "tegak": lambda d: tumpuk((des(.55, 180, 1500, 1.4), 0, .9), (denyut(110, .2, 20), .52, 1), (pecah(.08, 300, 2600, 50), .52, .8)), "letus": lambda d: np.tanh(tumpuk((denyut(60, .5, 8, 1.2), 0, 1.4), (pecah(.8, 200, 3600, 6), 0, 1.3), (retih(1.0, 30, 700, 4200, 60), .05, .7))), "chenda": lambda d: tumpuk(*[(tumpuk((denyut(125 if k in (0, 3, 6, 8, 11) else 250, .2, 17, .5), 0, 1.1), (pecah(.05, 900, 4800, 80), 0, .6)), k * .13, .55 + .35 * (k in (0, 3, 6, 8, 11))) for k in range(12)]), "spanduk": lambda d: tumpuk((des(.35, 200, 2200, 1), 0, 1), (denyut(90, .2, 18), .26, .8), (pecah(.08, 300, 2600, 45), .26, .7)),
}
sfx, ruang = np.zeros(N), np.zeros(N); jumlah = {"kontak": 0, "gerak": 0, "ruang": 0}
for b in D["bunyi"]:
    if not b.get("sebab") or b.get("jenis") not in jumlah: sys.exit(f"DITOLAK: efek '{b['n']}' di frame {b['f']} tidak punya penyebab di gambar")
    if b["n"] not in P: sys.exit(f"DITOLAK: bunyi '{b['n']}' belum dibuat")
    rng = np.random.default_rng(zlib.crc32(f"{b['n']}{b['f']}".encode())); d = (b.get("dur") or 24) / 30; s = P[b["n"]](d); s = s / max(1e-9, np.abs(s).max()); jumlah[b["jenis"]] += 1
    if b["jenis"] == "ruang": put(ruang, s / max(1e-9, np.sqrt((s ** 2).mean())), b["f"] / 30, b["g"])
    else: put(sfx, s, b["f"] / 30, b["g"])   # sampel pertama tepat di frame sentuh
sfx = gema(sfx, .8, .16); music = gema(music, 1.4, .22)
def save(p, x, puncak=.9):
    x = x / max(1e-9, np.abs(x).max()) * puncak
    with wave.open(p, "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype("<i2").tobytes())
save("music.wav", music); save("sfx.wav", sfx); save("ruang.wav", ruang); print(f"music.wav, sfx.wav, ruang.wav siap: {DUR:.2f} detik, {jumlah}")
