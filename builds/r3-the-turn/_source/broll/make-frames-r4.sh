#!/bin/sh
# Round 4: the multi-industry film. One chapter per industry, 10 fps, 0.5 s (5-frame) crossfades,
# light shared grade on the stock clips (the apartment frames already carry the round-3 grade).
# Usage: make-frames-r4.sh <footage-dir> <assets/film dir> <work dir>
#   footage-dir: the Pexels clips (1280x720, 25 fps) listed in TOOL-LOG Round 4.
#   The apartment chapter reuses the existing round-3 leasing-tour frames f124..f168 (land + port),
#   which are snapshotted into <work>/apt-{land,port} before the old frames are replaced.
set -e
IN="$1"; OUT="$2"; TMP="$3"; FF=ffmpeg; mkdir -p "$TMP"
GRADE="hqdn3d=1.5:1.5:3:3,eq=contrast=1.04:saturation=0.94,colorbalance=rm=0.02:bm=-0.02"
# name | clip | start s | dur s | land pre-filter | portrait crop x (on the 1280x720 land frame)
cat > "$TMP/clips.txt" <<'L'
mfg manufacturing-7480064 5.0 3.5 null 460
wh warehouse-5100054 5.0 3.5 null 400
call callcenter-8201578 2.0 3.5 null 180
admin office-8691678 1.0 3.5 crop=1040:585:220:60,scale=1280:720:flags=lanczos 420
sales sales-7691547 11.45 3.5 null 130
L
while read n c s d pre px; do
  for o in land port; do rm -rf "$TMP/$n-$o"; mkdir -p "$TMP/$n-$o"; done
  $FF -nostdin -v error -y -ss "$s" -t "$d" -i "$IN/$c.mp4" -vf "$pre,fps=10,$GRADE" -start_number 0 "$TMP/$n-land/f%03d.png"
  $FF -nostdin -v error -y -ss "$s" -t "$d" -i "$IN/$c.mp4" -vf "$pre,fps=10,$GRADE,crop=480:720:$px:0" -start_number 0 "$TMP/$n-port/f%03d.png"
done < "$TMP/clips.txt"
python3 "$(dirname "$0")/join-r4.py" "$TMP" "$OUT" mfg wh call admin sales apt
