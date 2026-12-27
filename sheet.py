#!/usr/bin/env python3
"""Lembar still:  python3 sheet.py stills/x lembar.jpg [kolom] [lebar]"""
import sys, glob, os
from PIL import Image
d, out = sys.argv[1], sys.argv[2]; W = int(sys.argv[3]) if len(sys.argv) > 3 else 7; w = int(sys.argv[4]) if len(sys.argv) > 4 else 270; h = w * 16 // 9
fs = sorted(glob.glob(d + "/f*.jpg")); W = min(W, len(fs)); sh = Image.new("RGB", (w * W, h * ((len(fs) + W - 1) // W)))
for i, f in enumerate(fs): sh.paste(Image.open(f).resize((w, h), Image.LANCZOS), ((i % W) * w, (i // W) * h))
sh.save(out, quality=90); print(out, [os.path.basename(f)[1:5] for f in fs])
