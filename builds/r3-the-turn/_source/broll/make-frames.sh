#!/bin/sh
# Round 3: builds the scroll-scrubbed B-roll frame sequences from four ElevenLabs Seedance 2.5 clips
# (1280x720, 5 s, 24 fps; generated in round 2, downloaded in round 3 from the ElevenLabs History page).
# Usage: make-frames.sh <dir-with-clips> <out-assets-film-dir>
# Order = the turn: make-ready -> maintenance (HVAC) -> grounds -> leasing tour.
set -e
IN="$1"; OUT="$2"; FF=/opt/homebrew/bin/ffmpeg; TMP="$IN/work"; mkdir -p "$TMP"
# 1) HVAC clip: soften the drill's AI-garbled pseudo brand text (no readable fake brands).
$FF -v error -y -i "$IN/hvac.mp4" -filter_complex "\
[0:v]split=3[base][a][b];\
[a]crop=260:120:620:140,gblur=sigma=7[ab];\
[b]crop=340:160:880:150,gblur=sigma=7[bb];\
[base][ab]overlay=620:140:enable='between(n,28,94)'[t1];\
[t1][bb]overlay=880:150:enable='between(n,16,29)+between(n,93,106)'[v]" -map "[v]" -an -c:v libx264 -crf 14 -pix_fmt yuv420p "$TMP/hvac.mp4"
cp "$IN/makeready.mp4" "$TMP/makeready.mp4"; cp "$IN/grounds.mp4" "$TMP/grounds.mp4"; cp "$IN/leasing.mp4" "$TMP/leasing.mp4"
# 2) join with 0.5 s crossfades, then sample at 10 fps. Shared grade: a touch of contrast, slightly cooler shadows.
GRADE="eq=contrast=1.04:saturation=0.96"
join() { # $1 = per-clip prefilter (crop), $2 = out file
  $FF -v error -y -i "$TMP/makeready.mp4" -i "$TMP/hvac.mp4" -i "$TMP/grounds.mp4" -i "$TMP/leasing.mp4" -filter_complex "\
[0:v]$1[c0];[1:v]$2[c1];[2:v]$3[c2];[3:v]$4[c3];\
[c0][c1]xfade=transition=fade:duration=0.5:offset=4.54[x1];\
[x1][c2]xfade=transition=fade:duration=0.5:offset=9.08[x2];\
[x2][c3]xfade=transition=fade:duration=0.5:offset=13.62,$GRADE,fps=10[v]" -map "[v]" -an -c:v libx264 -crf 12 -pix_fmt yuv420p "$5"
}
join "null" "null" "null" "null" "$TMP/land.mp4"
# portrait: 480x720 crops centred on each clip's subject (the leasing crop pans right to follow the agent)
join "crop=480:720:620:0" "crop=480:720:420:0" "crop=480:720:360:0" "crop=480:720:x='420+28*t':y=0" "$TMP/port.mp4"
mkdir -p "$OUT/land" "$OUT/port"
# ffmpeg here has no libwebp, so frames go out as lossless PNG and Pillow encodes the webp.
for o in land port; do mkdir -p "$TMP/png-$o"; $FF -v error -y -i "$TMP/$o.mp4" -start_number 0 "$TMP/png-$o/f%03d.png"; done
python3 "$(dirname "$0")/to-webp.py" "$TMP" "$OUT"
ls "$OUT/land" | wc -l; ls "$OUT/port" | wc -l
