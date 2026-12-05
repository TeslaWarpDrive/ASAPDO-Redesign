#!/usr/bin/env bash
# Round 4 multi-industry split-screen film. Builds assets/film/industries/ from the Pexels pack in $FOOTAGE
# and the apartment clips kept in assets/film/apartments/. Usage: bash _source/film-encode.sh [crf_lg] [crf_sm]
# Left = the workplace (wide), right = the person doing the work (close). Five chapters, the same cut times on both sides.
set -euo pipefail
cd "$(dirname "$0")/.."
FOOTAGE=${FOOTAGE:-/home/user/footage}
APT=assets/film/apartments
OUT=assets/film/industries
TMP=${TMP_FILM:-/tmp/filmwork}
CRF_LG=${1:-27}; CRF_SM=${2:-26}
D=1.75   # chapter length (s)
F=0.25   # crossfade (s)
mkdir -p "$OUT" "$TMP"

# seg <name> <src> <start> <crop-width> <crop-x> <crop-y> [setpts factor]
# crop height = width / 0.9 (the film's 648x720 portrait frame); every segment is normalised to 648x720, 12 fps.
seg(){ local n=$1 src=$2 ss=$3 w=$4 x=$5 y=$6 pts=${7:-1}
  local h; h=$(python3 -c "print(round($w/0.9/2)*2)")
  ffmpeg -v error -y -ss "$ss" -i "$src" -t "$(python3 -c "print($D/$pts+0.1)")" \
    -vf "crop=$w:$h:$x:$y,setpts=$pts*PTS,scale=648:720:flags=lanczos,fps=12,setsar=1,format=yuv420p" \
    -t $D -an -c:v libx264 -crf 8 -preset veryfast "$TMP/$n.mp4"; }

# chapter 1: manufacturing
seg L1 "$FOOTAGE/manufacturing-4941455.mp4" 5.0  648 296 0
seg R1 "$FOOTAGE/manufacturing-7480064.mp4" 5.5  648 560 0
# chapter 2: call center
seg L2 "$FOOTAGE/callcenter-5452540.mp4"    1.0  648 430 0
seg R2 "$FOOTAGE/callcenter-8201578.mp4"    2.3  648 30  0
# chapter 3: apartment community (existing illustrative clips: aerial push-in, make-ready)
seg L3 "$APT/film-left-lg.mp4"              0.0  648 0   0 1.5
seg R3 "$APT/film-right-lg.mp4"             0.4  648 0   0
# chapter 4: office
seg L4 "$FOOTAGE/office-8465132.mp4"        2.0  648 420 0
seg R4 "$FOOTAGE/office-8691678.mp4"        0.0  648 280 0
# chapter 5: warehouse (wide crop keeps the branded forklift out of frame)
seg L5 "$FOOTAGE/warehouse-6079421.mp4"     0.0  648 0   0
seg R5 "$FOOTAGE/warehouse-4294435.mp4"     2.0  648 400 0

join(){ local side=$1
  local o1 o2 o3 o4
  o1=$(python3 -c "print($D-$F)"); o2=$(python3 -c "print(2*($D-$F))"); o3=$(python3 -c "print(3*($D-$F))"); o4=$(python3 -c "print(4*($D-$F))")
  ffmpeg -v error -y -i "$TMP/${side}1.mp4" -i "$TMP/${side}2.mp4" -i "$TMP/${side}3.mp4" -i "$TMP/${side}4.mp4" -i "$TMP/${side}5.mp4" -filter_complex \
   "[0][1]xfade=transition=fade:duration=$F:offset=$o1[a];[a][2]xfade=transition=fade:duration=$F:offset=$o2[b];[b][3]xfade=transition=fade:duration=$F:offset=$o3[c];[c][4]xfade=transition=fade:duration=$F:offset=$o4,fps=12,format=yuv420p[v]" \
   -map "[v]" -an -c:v libx264 -crf 6 -preset veryfast "$TMP/$side-joined.mp4"; }
join L; join R

# all-intra (every frame a keyframe) so scroll seeking is exact both ways; no audio; faststart
enc(){ local in=$1 out=$2 size=$3 crf=$4
  ffmpeg -v error -y -i "$in" -vf "hqdn3d=1.5:1.5:3:3,scale=$size:flags=lanczos,setsar=1" -an -c:v libx264 -preset slow -tune film -crf "$crf" \
    -g 1 -keyint_min 1 -sc_threshold 0 -x264-params "keyint=1" -pix_fmt yuv420p -profile:v high -movflags +faststart -r 12 "$out"; }
for s in left right; do S=$([ $s = left ] && echo L || echo R)
  enc "$TMP/$S-joined.mp4" "$OUT/film-$s-lg.mp4" 648:720 "$CRF_LG"
  enc "$TMP/$S-joined.mp4" "$OUT/film-$s-sm.mp4" 432:480 "$CRF_SM"
  # posters: first and last frame of each side, both sizes
  for sz in lg:648:720 sm:432:480; do IFS=: read k w h <<< "$sz"
    ffmpeg -v error -y -i "$TMP/$S-joined.mp4" -frames:v 1 -vf "scale=$w:$h:flags=lanczos" -c:v libwebp -quality 72 "$OUT/$s-first-$k.webp"
    ffmpeg -v error -y -sseof -0.1 -i "$TMP/$S-joined.mp4" -frames:v 1 -update 1 -vf "scale=$w:$h:flags=lanczos" -c:v libwebp -quality 72 "$OUT/$s-last-$k.webp"
  done
done
ls -l "$OUT"
