#!/bin/bash
cd /home/user/video-studio/remotion
for ep in "$@"; do
  echo "######## $ep"
  python3 -I tools/piper_voice.py $ep --prises=4 2>&1 | grep -E "^\[|Error" ; [ ${PIPESTATUS[0]} -eq 0 ] || exit 1
  python3 -I tools/sync_voice.py ../voix/$ep/voix.wav small --brut --sans-coupe --sans-controle --episode=$ep 2>&1 | grep -v -i warn | tail -2
  n=$(python3 -c "import json;print(len(json.load(open('src/episodes/$ep/script.json'))))")
  files=$(for i in $(seq 0 $((n-1))); do echo -n "../voix/$ep/t$i.wav "; done)
  python3 -I tools/align_lines.py --episode=$ep 0.35 $files 2>&1 | tail -1
  python3 -I tools/mouth.py --episode=$ep
  python3 - "$ep" <<'PY'
import json,sys
p=f'src/episodes/{sys.argv[1]}/voice.json'; d=json.load(open(p))
last=max(w['end'] for w in d['words']); d['scenes'][-1]['end']=round(last+1.2,3); json.dump(d,open(p,'w'),ensure_ascii=False)
print('durée', round(d['scenes'][-1]['end'],1),'s')
PY
done
echo FINI
