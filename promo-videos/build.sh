#!/bin/bash
# ./build.sh <vid>  — кадрлар (3 параллель) → MP4 1080x1920 60fps H.264 yuv420p + AAC
set -e
V=$1; ROOT=$(cd "$(dirname "$0")" && pwd); FR=/tmp/claude-0/-home-user-gazelgo/e4dbf040-95d9-5f88-b06e-5fb7e25611a4/scratchpad/frames$V
rm -rf $FR; mkdir -p $FR
cd $ROOT
node render.js $V frames 0 700 $FR > /tmp/r${V}a.log 2>&1 &
node render.js $V frames 700 1400 $FR > /tmp/r${V}b.log 2>&1 &
node render.js $V frames 1400 2100 $FR > /tmp/r${V}c.log 2>&1 &
wait
N=$(ls $FR | wc -l); echo "frames: $N"
ffmpeg -y -loglevel error -framerate 60 -i $FR/f%05d.jpg -i audio/v$V.final.wav -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -profile:v high -level 4.2 -movflags +faststart -c:a aac -b:a 192k -ar 48000 -shortest out/Tasu_video$V.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,pix_fmt,sample_rate -show_entries format=duration -of compact out/Tasu_video$V.mp4
