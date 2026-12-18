#!/bin/bash
# renderpol.sh Comp ep : rendu + QC + version légère
cd /home/user/video-studio/remotion
O=/home/user/video-studio/out
npx remotion render $1 $O/$2.mp4 --log=error || { echo ECHEC_RENDU; exit 1; }
python3 -I tools/qc.py $O/$2.mp4 --episode=$2 2>&1 | tail -3
ffmpeg -y -loglevel error -i $O/$2.mp4 -c:v libx264 -preset slow -crf 26 -maxrate 1.4M -bufsize 2.8M -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart $O/$2_leger.mp4
ls -la $O/$2_leger.mp4; echo RENDU_OK
