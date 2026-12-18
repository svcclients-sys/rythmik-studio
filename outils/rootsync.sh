#!/bin/bash
# Restaure Root.tsx complet en retirant les épisodes pol-* sans voice.json
cd /home/user/video-studio/remotion
cp /tmp/claude-0/s/668956206074/scratchpad/Root.full.tsx src/Root.tsx
for p in "PolBoobaRnboi:pol-booba-rnboi" "PolBoobaSinik:pol-booba-sinik" "PolKoffi:pol-koffi" "PolRapVote:pol-rap-vote"; do
  n=${p%%:*}; d=${p##*:}
  [ -f src/episodes/$d/voice.json ] || sed -i "/\b$n\b/d" src/Root.tsx
done
grep -c "Pol" src/Root.tsx
