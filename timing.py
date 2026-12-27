#!/usr/bin/env python3
"""Word timings for a voiceover -> words.json + phrases.json.

Usage:
  python3 tools/timing.py voice.mp3 [script.txt] [--out work/]

1. If faster-whisper or openai-whisper is importable, transcribe with word timestamps (best).
2. Otherwise needs the script text: detects speech segments by silence (ffmpeg silencedetect),
   splits the script into phrases at punctuation, and aligns phrases to segments with a DP that
   matches phrase length (syllables) to segment duration. Words inside a phrase are spread by syllables.
Always eyeball phrases.json against the audio waveform; hand-fix if a phrase landed in the wrong gap.
"""
import json, re, subprocess, sys, os

KHUSUS = {"aeydmotion": 4, "village": 2, "almost": 2, "every": 2, "family": 3, "nobody": 3, "kodinhi": 3, "kerala": 3, "india": 3, "indias": 3, "thousand": 2, "families": 3, "among": 2, "four": 1, "hundred": 2, "lowest": 2, "births": 1, "forty-two": 3, "forty-five": 3, "forty-nine": 3, "roughly": 2, "higher": 2, "oldest": 2, "known": 1, "born": 1, "nineteen": 2, "number": 2, "rising": 2, "women": 2, "marriage": 2, "away": 2, "scientists": 3, "studied": 2, "water": 2, "food": 1, "dna": 3, "single": 2, "explanation": 4, "teachers": 2, "special": 2, "problem": 2, "identical": 4, "swapping": 2, "places": 2, "eight": 1, "formed": 1, "association": 5, "solving": 2, "mystery": 3, "celebrating": 4, "forget": 2, "follow": 2}
def syll(w):
    """Suku kata bahasa Inggris: daftar khusus dulu, lalu gugus vokal dikurangi e mati."""
    k = re.sub(r"[^a-z-]", "", w.lower())
    if k in KHUSUS: return KHUSUS[k]
    k = k.replace("-", "")
    if not k: return 1
    n = len(re.findall(r"[aeiouy]+", k))
    if k.endswith("e") and not k.endswith("le") and n > 1: n -= 1
    if k.endswith("ed") and not k.endswith(("ted", "ded")) and n > 1: n -= 1
    return max(1, n)

def num_words(text):  # "30" spoken as "thirty" -> 2 syllables handled by isdigit
    return text

def duration(path):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path], capture_output=True, text=True).stdout)

def speech_segments(path, db=-35, mind=0.12):
    err = subprocess.run(["ffmpeg", "-i", path, "-af", f"silencedetect=n={db}dB:d={mind}", "-f", "null", "-"], capture_output=True, text=True).stderr
    starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", err)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", err)]
    D = duration(path); segs = []; cur = 0.0
    for s, e in zip(starts, ends + [D] * (len(starts) - len(ends))):
        if s - cur > 0.08: segs.append([cur, s])
        cur = e
    if D - cur > 0.08: segs.append([cur, D])
    # trim leading silence of first segment if file starts with silence
    return segs, D

def whisper_words(path):
    try:
        from faster_whisper import WhisperModel
        m = WhisperModel("small", compute_type="int8")
        segs, _ = m.transcribe(path, language="en", word_timestamps=True)
        return [{"w": w.word.strip(), "s": round(w.start, 3), "e": round(w.end, 3)} for s in segs for w in s.words]
    except Exception:
        pass
    try:
        import whisper
        r = whisper.load_model("small").transcribe(path, language="en", word_timestamps=True)
        return [{"w": w["word"].strip(), "s": round(w["start"], 3), "e": round(w["end"], 3)} for s in r["segments"] for w in s["words"]]
    except Exception:
        return None

FINE = []
ANCHOR = {}
def align(script, segs):
    # phrases: split after , . ; : ! ? and closing quotes
    raw = re.findall(r"[^,.;:!?]+[,.;:!?\"”']*", script.replace("\n", " "))
    phrases = [p.strip() for p in raw if p.strip()]
    P, S = len(phrases), len(segs)
    syl = [sum(syll(w) for w in p.split()) for p in phrases]
    tot_syl = sum(syl); tot_dur = sum(e - s for s, e in segs); rate = tot_syl / tot_dur
    import functools
    INF = 1e9
    # dp over (phrase i, segment j): segment j holds phrases [i..k); a phrase may also span several segments (merge)
    @functools.lru_cache(None)
    def best(i, j):
        if i == P and j == S: return (0.0, ())
        if i == P or j == S: return (INF, ())
        out = (INF, ())
        for k in range(i + 1, min(P, i + 4) + 1):          # 1-3 phrases into one segment
            for l in range(j + 1, min(S, j + 3) + 1):      # or one group across 1-2 segments
                if k - i > 2 and l - j > 1: continue
                d = segs[l - 1][1] - segs[j][0]; s_ = sum(syl[i:k]) / rate
                cost = (d - s_) ** 2 / max(d, 0.3) + (0.25 if k - i > 1 and l - j > 1 else 0) + (3 * (s_ / d - 1.6) if s_ > 1.6 * d else 0)   # kata tak boleh terjepit di potongan suara yang terlalu pendek
                # a sentence end inside a segment is unlikely (speakers pause there); a long gap inside one phrase too
                cost += sum(0.35 for m in range(i, k - 1) if re.search(r"[.!?][\"”']?$", phrases[m]))
                cost += sum(1.5 * (segs[m + 1][0] - segs[m][1]) for m in range(j, l - 1))
                for key, sec in ANCHOR.items():      # jangkar manual: frasa ini mulai di detik ini
                    for m in range(i, k):
                        if phrases[m].startswith(key) and (m > i or abs(segs[j][0] - sec) > .15): cost += 100
                sub = best(k, l)
                if sub[0] + cost < out[0]: out = (sub[0] + cost, ((i, k, j, l),) + sub[1])
        return out
    cost, plan = best(0, 0)
    words, phr = [], []
    for i, k, j, l in plan:
        a, b = segs[j][0], segs[l - 1][1]
        text = " ".join(phrases[i:k]); ws = text.split(); sy = [syll(w) for w in ws]; T = sum(sy); t = a
        phr.append({"text": text, "s": round(a, 3), "e": round(b, 3)})
        voiced = [(max(a, x), min(b, y)) for x, y in FINE if y > a and x < b] or [(a, b)]
        tot = sum(y - x for x, y in voiced)
        def at(u):                                   # u = detik bersuara -> detik nyata
            for x, y in voiced:
                if u <= y - x + 1e-6: return x + u
                u -= y - x
            return b
        acc = 0; cuts = [a]
        for s_ in sy[:-1]:
            acc += s_; tt = at(tot * acc / T)
            gap = min(((abs((y0 + x1) / 2 - tt), x1) for (_, y0), (x1, _) in zip(voiced, voiced[1:])), default=(9, 0))
            if gap[0] < 0.16 and gap[1] > cuts[-1] + 0.08: tt = gap[1]   # tempel ke jeda terdekat
            cuts.append(max(tt, cuts[-1] + 0.06))
        cuts.append(b)
        for w, x, y in zip(ws, cuts, cuts[1:]): words.append({"w": w, "s": round(x, 3), "e": round(y, 3)})
    return words, phr, cost

if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    out = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else "."
    os.makedirs(out, exist_ok=True)
    for a in sys.argv[1:]:
        if a.startswith("--jangkar="): k_, v_ = a[10:].rsplit("=", 1); ANCHOR[k_] = float(v_)
    audio = args[0]; script = open(args[1]).read() if len(args) > 1 and os.path.exists(args[1]) else (args[1] if len(args) > 1 else None)
    words = whisper_words(audio)
    FINE[:] = speech_segments(audio, -38, 0.05)[0]
    segs, D = speech_segments(audio)
    if words:
        phr = []; cur = []
        for w in words:
            cur.append(w)
            if re.search(r"[,.;:!?]$", w["w"]): phr.append({"text": " ".join(x["w"] for x in cur), "s": cur[0]["s"], "e": cur[-1]["e"]}); cur = []
        if cur: phr.append({"text": " ".join(x["w"] for x in cur), "s": cur[0]["s"], "e": cur[-1]["e"]})
        src = "whisper"
    elif script:
        words, phr, cost = align(script, segs); src = f"silence-align (cost {cost:.2f})"
    else:
        print("NO_ASR: no whisper available and no script given. Ask the user for the script text (or install faster-whisper)."); sys.exit(2)
    import array                                  # amplop suara per frame (30 fps) untuk gerak mulut
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", audio, "-ac", "1", "-ar", "12000", "-f", "s16le", "-"], capture_output=True).stdout
    pcm = array.array("h", raw); env = [(sum(v * v for v in pcm[i:i + 400]) / 400) ** .5 for i in range(0, len(pcm) - 399, 400)]
    pk = sorted(env)[int(len(env) * .95)]; json.dump([round(min(1, v / pk), 2) for v in env], open(os.path.join(out, "env.json"), "w"))
    json.dump(words, open(os.path.join(out, "words.json"), "w"), indent=1)
    json.dump({"duration": D, "frames30": int(round(D * 30)), "source": src, "segments": segs, "phrases": phr}, open(os.path.join(out, "phrases.json"), "w"), indent=1)
    if os.path.isdir("web"):                      # dibaca story.js dan main.js
        open("web/words.js", "w").write("// dibuat otomatis oleh timing.py\nexport const WORDS = " + json.dumps([[w["w"], round(w["s"] * 30), round(w["e"] * 30)] for w in words], ensure_ascii=False) + ";\nexport const ENV = " + json.dumps([round(min(1, v / pk), 2) for v in env]) + ";\n")
    print(f"source={src} duration={D:.2f}s frames={int(round(D*30))}")
    for p in phr: print(f"{p['s']:6.2f}-{p['e']:6.2f}  f{int(p['s']*30):4d}-{int(p['e']*30):4d}  {p['text']}")
