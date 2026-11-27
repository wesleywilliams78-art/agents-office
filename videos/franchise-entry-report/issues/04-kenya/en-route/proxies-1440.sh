#!/bin/bash
# 1440p proxies for the Kenya En Route recap (Issue 04), built like Portugal's (./../03-portugal/en-route/proxies-1440.sh): landscape at 3840x2160 so every 1440p size
# scales DOWN, portrait at 1440x2560 only for the full-bleed clips (c0, c8, c9), light denoise + local contrast + fine detail, graded, all-intra 30 fps.
# Footage and licences: output/library/video/kenya-en-route/ (footage/, FOOTAGE-SHORTLIST.md). Five of the clips are 1080p, so the title and close are softer.
# name | source | start s | output seconds | speed (0.6 = 60p slowed to 30) | portrait crop centre (0-1, "-" = no portrait proxy) | optional pre-crop
set -e
cd "$(dirname "$0")"; F=../../../../../output/library/video/kenya-en-route/footage; mkdir -p proxies1440
GRADE="eq=contrast=1.05:saturation=0.9,colorbalance=rs=-0.03:bs=0.04:rh=0.04:bh=-0.03,curves=all='0/0.025 1/0.985'"
ENH="hqdn3d=1.2:1.2:3:3,unsharp=lx=13:ly=13:la=0.55:cx=5:cy=5:ca=0,unsharp=lx=5:ly=5:la=0.7:cx=5:cy=5:ca=0"
mk() { n=$1; src=$F/$2.mp4; ss=$3; dur=$4; sp=$5; cx=$6; pre="${7:+$7,}"
  srcdur=$(python -c "print($dur*$sp+0.2)")
  base="${pre}setpts=PTS/$sp,fps=30,$GRADE"
  ffmpeg -y -loglevel error -ss $ss -t $srcdur -i $src -vf "$base,scale=3840:2160:force_original_aspect_ratio=increase:flags=lanczos,crop=3840:2160,$ENH" -t $dur -an -c:v libx264 -preset veryfast -crf 16 -g 1 -bf 0 -pix_fmt yuv420p -movflags +faststart proxies1440/$n-l.mp4
  if [ "$cx" != "-" ]; then
  ffmpeg -y -loglevel error -ss $ss -t $srcdur -i $src -vf "$base,crop=ih*9/16:ih:(iw-ih*9/16)*$cx:0,scale=1440:2560:flags=lanczos,$ENH" -t $dur -an -c:v libx264 -preset veryfast -crf 16 -g 1 -bf 0 -pix_fmt yuv420p -movflags +faststart proxies1440/$n-p.mp4
  fi
  echo "$n done"; }
mk c0 c0-nairobi-sunset 0.5 7 1 0.5 &
mk c1 c1-timelapse 1 6 1 - &
mk c2 c2-nairobi-giraffe 18 6 1 - &
wait
mk c3 c3-payment 0.5 10.5 0.95 - &
# the pizza sits top right in the blurred background: cropped off
mk c4 c4-chicken 3 6 1 - "crop=iw*0.7:ih*0.7:0:ih*0.3" &
# the fuel brand's price board is at the right edge of this clip: cropped off (the attendants' uniforms still show the colours)
mk c5 c5-fuel 4 6 0.6 - "crop=iw*0.72:ih*0.72:0:ih*0.28" &
wait
mk c6 c6-mombasa-nyali 3 6 1 - &
mk c7 c6-mombasa-nyali 24 6 1 - &
mk c8 c8-dryland 1 9.5 1 0.5 &
mk c9 c0-nairobi-sunset 13 7 1 0.5 &
wait
