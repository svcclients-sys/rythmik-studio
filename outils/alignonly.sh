#!/bin/bash
cd /home/user/video-studio/remotion; ep=$1
n=$(python3 -c "import json;print(len(json.load(open('src/episodes/$ep/script.json'))))")
files=$(for i in $(seq 0 $((n-1))); do echo -n "../voix/$ep/t$i.wav "; done)
python3 -I tools/align_lines.py --episode=$ep 0.35 $files 2>&1 | grep -v -i warn
python3 - "$ep" <<'PY'
import json,sys
p=f'src/episodes/{sys.argv[1]}/voice.json'; d=json.load(open(p))
last=max(w['end'] for w in d['words']); d['scenes'][-1]['end']=round(last+1.2,3); json.dump(d,open(p,'w'),ensure_ascii=False)
print('durée', round(d['scenes'][-1]['end'],1),'s')
PY
python3 -I tools/mouth.py --episode=$ep
