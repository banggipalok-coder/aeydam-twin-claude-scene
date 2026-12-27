#!/usr/bin/env bash
# gerbang kualitas -> musik + efek -> campur -> encode -> pemeriksaan akhir. Berhenti di butir pertama yang gagal.
set -euo pipefail; O=out/twin-village.mp4; mkdir -p out; T=1767; D=58.9
node check.mjs
n=$(ls frames/f*.jpg | wc -l); [ "$n" -eq $T ] || { echo "Frame belum lengkap: $n dari $T"; exit 1; }
python3 audio.py; python3 mix.py $D mix_raw.wav
V=$(ffmpeg -i mix_raw.wav -af ebur128 -f null - 2>&1 | awk '/^ +I:/{v=$2} END{printf "%.2f", -14-v}')
ffmpeg -v error -y -i mix_raw.wav -af "volume=${V}dB,aresample=192000,alimiter=limit=0.73:attack=2:release=60:level=false,aresample=48000" -ar 48000 -ac 2 mix.wav
ffmpeg -v error -y -framerate 30 -i frames/f%04d.jpg -i mix.wav -map 0:v -map 1:a -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -preset slow -crf 17 -c:a aac -b:a 192k -t $D -movflags +faststart "$O"
ffprobe -v error -show_entries format=duration -show_entries stream=width,height,r_frame_rate -of compact "$O"
ffmpeg -hide_banner -i "$O" -af ebur128=peak=true -vn -f null - 2>&1 | grep -E "^ +(I|Peak):" | tail -2
echo "QA (kosong = tidak ada layar beku/hitam):"; ffmpeg -i "$O" -vf "freezedetect=n=0.0003:d=0.4,blackdetect=d=0.05" -an -f null - 2>&1 | grep -E "freeze_start|black_start" || true
ffmpeg -v error -y -i "$O" -vf "fps=1,scale=180:-1,tile=9x8" -frames:v 1 out/qa_lembar.jpg; echo "$O"
