# Kodinhi, desa kembar (@aeydmotion)

1080x1920, 30 fps, 1767 frame (58,9 detik), 28 gambar dengan rata-rata 2,10 detik. Semua set, tokoh, musik, dan efek dibuat dari kode; tidak ada gambar, model, atau suara unduhan selain voiceover dan font.

## Menjalankan di GitHub
1. Taruh seluruh isi folder ini di akar repositori, termasuk folder `.github` (sering tersembunyi).
2. Tab Actions > **Render Twin Village** > Run workflow. Gerbang jalan dulu; kalau ada butir gagal, termasuk satu tabrakan saja, render tidak dimulai. Setelah itu 12 mesin merender bagiannya masing-masing, lalu satu mesin mencampur suara dan meng-encode.
3. Ambil `twin-village-mp4` di bagian Artifacts.

Lokal: `npm install && npx playwright install chromium`, `node check.mjs`, `node render.mjs frames 0-1766`, `bash finish.sh`. Intipan: `SCALE=.5 node render.mjs cek "0,640,1748"`.

## Library dan aset
Node 22, playwright 1.63.0 (Chromium), Python 3 + numpy, ffmpeg. Font Anton sudah ada di `web/fonts`. `sheet.py` (opsional) memakai Pillow. Tidak ada aset lain yang perlu dicari.

## Suara narator
`voiceover.wav` lengkap sampai "Don't forget to follow @aeydmotion". Waktu tiap kata di `web/words.js` diperkirakan dari jeda dan suku kata oleh `timing.py`. Kalau rekamannya diganti: `python3 timing.py voiceover.wav naskah.txt --out work`, sesuaikan `TOTAL` di `web/story.js` serta `T` dan `D` di `finish.sh`, lalu `node check.mjs`.

## Cerita gambar
Narator menangkap seragam sekolah yang nyaris jatuh ke sumur dan ingin mengembalikannya. Lawannya: semua orang di desa punya kembaran. Akibatnya, saat seragam akhirnya terpasang di anak yang benar, ia sendiri yang membuat dua anak itu tidak bisa dibedakan.

Objek kunci, dua seragam identik: nyaris hilang di sumur, ternyata ada dua, pertanyaan di tiap rumah, barang bukti di laboratorium, penyamaran untuk bertukar tempat di kelas, bendera asosiasi, lalu pulang berdampingan di jemuran.

## Pemeriksa tabrakan (`tabrakan.mjs`)
Jalan otomatis di dalam `check.mjs`, bisa juga sendiri: `node tabrakan.mjs` atau `node tabrakan.mjs 1360-1419`. Memeriksa setiap frame, termasuk kedua lapisan saat transisi, dengan segitiga dan siluet yang sama dengan yang dilukis.
- tokoh x benda: kepala, badan, pakaian, kaki, sepatu, lengan, tangan, dan tiap jari
- tokoh x tokoh: bidang yang bersilangan atau berjarak kurang dari 10 cm saat bertindihan di layar
- benda x benda: segitiga berpotongan, atau satu benda seluruhnya di dalam benda padat lain
- benda dan tokoh x tanah, lantai, dinding, batang pohon; telapak melayang atau tenggelam
- duduk: pinggul harus setinggi permukaan bangku (toleransi 3 cm)
- desa: teras dan anak tangga rumah, tembok laterit, dinding sumur, jemuran, dermaga, panggung
- saudara kembar diuji satu sama lain, juga setiap orang di kerumunan
- genggaman: di antara telapak dan empat jari harus ada benda, paling jauh 4,5 cm
- gambar tokoh tidak boleh terpotong tepi kartunya
- kamera tidak boleh masuk ke tanah, air, benda, pohon, atau wajah

Pengecualian yang disengaja: sampan dan seragam boleh masuk ke AIR, tiang spanduk tertanam di tanah, tali dan ikatan menempel pada ujungnya.
Pemeriksa sudah diuji dengan 20 pelanggaran buatan (badan masuk dinding sumur, bayi menembus buaian, lampu lepas dari tangan, dan lainnya); semuanya ditolak. Gerbang butuh sekitar 2 menit karena kerumunan.
Cara tangan memegang: telapak digambar di belakang benda, empat jari di depannya (`lapisKartu`, `pegangBatang`, `gapai`, `bawaS` di `web/story.js`).

## Isi
| File | Isi |
|---|---|
| `web/story.js` | naskah gambar: cahaya, kamera, akting, benda di tangan, transisi, daftar bunyi, subtitle |
| `web/world.js`, `web/terrain.js` | desa Kodinhi, kelas, laboratorium, rumah jauh, semua benda, pijakan |
| `web/stickman.js` | narator, dua anak kembar, dan pasangan kembar sedesa; kerangka dan siluet untuk pemeriksa |
| `web/shaders.js`, `web/main.js` | mesin gambar dan 11 teknik render |
| `web/words.js` | waktu tiap kata (dari `timing.py`) |
| `check.mjs`, `tabrakan.mjs` | gerbang kualitas; menulis `work/bunyi.json` hanya kalau lolos |
| `audio.py`, `mix.py`, `finish.sh` | musik satu tema, efek, campuran, encode, pemeriksaan akhir |
| `stills/`, `referensi/` | intipan dan lembar standar; tidak dibaca kode |

## Sebelas teknik render, dipakai sesuai scene
| No | Teknik | Di mana terasa |
|---|---|---|
| 01 | Procedural Noise | tanah laterit, rumput, sawah, noda dinding kapur |
| 02 | Bump Mapping | genteng, bata laterit, jejak roda, serat kayu |
| 03 | Roughness Map | lantai semen merah licin, bata kusam, kuningan dan ember mengilap |
| 04 | Ambient Occlusion | dalam sumur, bawah atap teras, sudut kelas; tidak menggelapkan tokoh |
| 05 | Directional Shadow | bayangan daun kelapa di tanah dan panggung; tepi lembut |
| 06 | Subsurface Scattering | daun, padi, kain, kertas |
| 07 | Planar Reflection | hanya di air sumur dan sungai; tidak ada genangan karena tidak ada hujan |
| 08 | Fresnel Rim | permukaan air, tepi logam, tepi tokoh menghadap cahaya |
| 09 | Distance Fog | tipis di siang hari, lebih tebal di sungai saat senja |
| 10 | Emissive Bloom | lampu minyak, lampion, untai DNA |
| 11 | ACES Tone Mapping | dunia memakai ACES; tokoh memakai kurva sendiri supaya putihnya bersih |

## Angka di gambar
Ladang berisi 1000 lampu untuk 1000 kelahiran. 9 lampu kembar menyala untuk rata-rata India (batas atas 4-9), lalu 45 untuk Kodinhi (batas atas 42-45). Satu lampion lawan sepuluh lampion untuk "ten times higher".

## Tambahan gambar yang tidak ada di naskah
Seragam di sumur, ladang lampu, foto 1949, perpisahan di sungai, bubuk warna, dan semua tokoh adalah bahasa gambar, bukan orang atau peristiwa nyata. Seragam bukan salinan seragam sekolah tertentu.

## Hasil gerbang
```
LOLOS  Potongan keras                     2                          maks 5
LOLOS  Whip pan                           8                          5-8
LOLOS  Dissolve / tembus / sambung        14 / 3 / 0                 tembus min 2
LOLOS  Ekor setelah kata terakhir         6 frame                    maks 15
LOLOS  Dua tokoh berdiri sejajar          0                          maks 2 shot
LOLOS  Shot dengan aksi seluruh badan     28/28                      min 60%
LOLOS  Shot narator sebagai pelaku        28/28                      min 60%
LOLOS  Narator terlihat                   28/28                      min 85% shot berwajah
LOLOS  Ukuran gambar berubah >= 1,4x      22/28                      min 70%
LOLOS  Kamera beku                        4.2%                       maks 10%
LOLOS  Pergantian gambar                  28                         24-30 (napas 2-2,5 dtk)
LOLOS  Napas rata-rata per gambar         2.10 dtk                   2,0-2,5
LOLOS  Set / suasana cahaya               10 / 10                    min 5 / 3
LOLOS  Makro / lebar                      4 / 5                      min 4 / 3
LOLOS  Objek kunci (dua seragam)          21 shot, 18 arti           min 3 shot, min 3 arti
LOLOS  Ekspresi berbeda                   16                         min 8
LOLOS  Rangkaian ekspresi 3 tahap         14                         min 2
LOLOS  Close-up wajah                     13                         min 3
LOLOS  Kata per subtitle                  2                          maks 2
LOLOS  Suara mulai                        0 frame                    maks 3
LOLOS  Hook frame 0: tangan + seragam + risiko seragam di atas mulut sumur ada
LOLOS  Akibat: seragam jatuh ke air       frame 118, kata nobody knows why 102 sebelum 135 (4,5 dtk)
LOLOS  Peristiwa bunyi                    53, dari benda 81%         36-54 (35-50 per 57 dtk), benda min 70%
LOLOS  Bunyi kontak diuji jarak           37 dihitung, 0 dilihat     min 20 dihitung
LOLOS  Sudut kamera di desa (utama)       22                         min 8
LOLOS  Teknik render terpasang            11/11, pantulan 2 shot     11
LOLOS  Banner                             2.4 dtk                    maks 2,5 dtk
LOLOS  Tabrakan, semua frame              0 dari 610466 pasangan     0 (1979 frame)
1767 frame, 20503 posisi tokoh, 0 temuan
```
