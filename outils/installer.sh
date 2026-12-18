#!/usr/bin/env bash
# Remet tout en place dans une nouvelle session (le conteneur est effacé à chaque fin de session).
set -euo pipefail
R="$(cd "$(dirname "$0")/.." && pwd)"
S=/home/user/video-studio
# 1. Le projet est utilisé depuis /home/user/video-studio (chemins codés en dur)
[ -e "$S" ] || ln -s "$R" "$S"
# 2. Dépendances Remotion
(cd "$R/remotion" && npm ci --silent)
# 3. Outils GitHub (skills déjà copiés dans .claude/skills ; ici le serveur vidéo)
mkdir -p "$R/vendor" && cd "$R/vendor"
[ -d claude-video-vision ] || git clone -q --depth 1 https://github.com/jordanrendric/claude-video-vision.git
(cd claude-video-vision/mcp-server && npm ci --silent && npm run build --silent)
mkdir -p ~/.claude-video-vision
echo '{ "backend": "local", "whisper_engine": "python", "whisper_model": "small" }' > ~/.claude-video-vision/config.json
# 3b. Voix clonée : référence propre (sans données personnelles)
mkdir -p "$R/voix/moi" && cp "$R/voix-reference/reference.wav" "$R/voix/moi/reference.wav"
# 3c. Outils supplémentaires (styles 3D, catalogue)
[ -d doorlessai_explainer-video ] || git clone -q --depth 1 https://github.com/doorlessai/explainer-video.git doorlessai_explainer-video
mkdir -p ~/.cache/doorlessai && ln -sfn "$R/vendor/doorlessai_explainer-video" ~/.cache/doorlessai/explainer-video
pip install -q mediapipe opencv-python-headless || true
# 4. Claude Mem (local, sans cloud ni télémétrie) + restauration de la mémoire
export CLAUDE_MEM_ONLINE_OPTIN=false
npx -y claude-mem@latest install --ide claude-code --provider claude --runtime worker --no-auto-start < /dev/null
npx -y claude-mem@latest telemetry disable
if [ -f "$R/memoire/claude-mem.db" ]; then mkdir -p ~/.claude-mem; cp "$R/memoire/claude-mem.db" ~/.claude-mem/claude-mem.db; rm -f ~/.claude-mem/claude-mem.db-wal ~/.claude-mem/claude-mem.db-shm; fi
(setsid nohup npx -y claude-mem@latest start > /dev/null 2>&1 < /dev/null &)
# 5. Banque de sons complète (le kit normalisé est déjà dans le dépôt)
python3 -I "$R/outils/telecharger_sons_mixkit.py" || true
echo "OK — relire MEMOIRE.md et REGLES_PRODUCTION.md"
