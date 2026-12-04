#!/bin/sh
# Round 3 (rev 2): builds the scroll-scrubbed B-roll frame sequences from four ElevenLabs Seedance 2.5 clips
# (1280x720, 5 s, 24 fps; generated in round 2, downloaded in round 3 from the ElevenLabs History page).
# Usage: make-frames.sh <dir-with-clips> <out-assets-film-dir>
# Order = the turn: make-ready -> maintenance (HVAC) -> grounds -> leasing tour.
# No blur anywhere. The HVAC clip's cordless drill carries AI-garbled lettering, and its closed-unit opening
# shows a smeared reflection, so the HVAC chapter uses only source frames 108-120 (panel open: copper lines,
# gauge, gloved hand; no drill, no lettering), held at 6x so the chapter has room to read.
set -e
IN="$1"; OUT="$2"; FF=/opt/homebrew/bin/ffmpeg; FP=/opt/homebrew/bin/ffprobe; TMP="$IN/work"; mkdir -p "$TMP"
$FF -v error -y -i "$IN/hvac.mp4" -vf "trim=start_frame=108:end_frame=121,setpts=6*(PTS-STARTPTS),fps=24" -an -c:v libx264 -crf 12 -pix_fmt yuv420p "$TMP/hvac.mp4"
cp "$IN/makeready.mp4" "$TMP/makeready.mp4"; cp "$IN/grounds.mp4" "$TMP/grounds.mp4"; cp "$IN/leasing.mp4" "$TMP/leasing.mp4"
D() { $FP -v error -show_entries format=duration -of csv=p=0 "$1"; }
DM=$(D "$TMP/makeready.mp4"); DH=$(D "$TMP/hvac.mp4"); DG=$(D "$TMP/grounds.mp4")
O1=$(echo "$DM - 0.5" | bc -l); O2=$(echo "$O1 + $DH - 0.5" | bc -l); O3=$(echo "$O2 + $DG - 0.5" | bc -l)
echo "offsets $O1 $O2 $O3 (hvac $DH s)"
GRADE="eq=contrast=1.04:saturation=0.96"
join() {
  $FF -v error -y -i "$TMP/makeready.mp4" -i "$TMP/hvac.mp4" -i "$TMP/grounds.mp4" -i "$TMP/leasing.mp4" -filter_complex "\
[0:v]$1,settb=AVTB,fps=24[c0];[1:v]$2,settb=AVTB,fps=24[c1];[2:v]$3,settb=AVTB,fps=24[c2];[3:v]$4,settb=AVTB,fps=24[c3];\
[c0][c1]xfade=transition=fade:duration=0.5:offset=$O1[x1];\
[x1][c2]xfade=transition=fade:duration=0.5:offset=$O2[x2];\
[x2][c3]xfade=transition=fade:duration=0.5:offset=$O3,$GRADE,fps=10[v]" -map "[v]" -an -c:v libx264 -crf 12 -pix_fmt yuv420p "$5"
}
join "null" "null" "null" "null" "$TMP/land.mp4"
# portrait: 480x720 crops centred on each clip's subject (the leasing crop pans right to follow the agent)
join "crop=480:720:620:0" "crop=480:720:420:0" "crop=480:720:360:0" "crop=480:720:x='420+28*t':y=0" "$TMP/port.mp4"
# ffmpeg here has no libwebp, so frames go out as lossless PNG and Pillow encodes the webp.
for o in land port; do mkdir -p "$TMP/png-$o"; find "$TMP/png-$o" -name 'f*.png' -delete; $FF -v error -y -i "$TMP/$o.mp4" -start_number 0 "$TMP/png-$o/f%03d.png"; done
mkdir -p "$OUT/land" "$OUT/port"; find "$OUT/land" "$OUT/port" -name 'f*.webp' -delete
python3 "$(dirname "$0")/to-webp.py" "$TMP" "$OUT"
ls "$OUT/land" | wc -l
