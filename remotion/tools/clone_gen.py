"""Voix clonée de l'utilisateur (Chatterbox multilingue, licence MIT, calcul local).
Lancé par piper_voice.py --voix=moi avec le Python de l'environnement Chatterbox.
Usage : python clone_gen.py <dossier_sortie> <prises> <fichier_json [[i, texte], ...]>
Écrit raw{i}_{k}.wav pour chaque ligne demandée. Référence : ../voix/moi/reference.wav
"""
import json, sys
from pathlib import Path
import torchaudio as ta
from chatterbox.mtl_tts import ChatterboxMultilingualTTS

out, takes, todo = Path(sys.argv[1]), int(sys.argv[2]), json.loads(Path(sys.argv[3]).read_text())
import os
ref = Path(os.environ.get("VOIX_REF") or Path(__file__).resolve().parent.parent.parent / "voix/moi/reference.wav")
m = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
for i, text in todo:
    for k in range(takes):
        w = m.generate(text, language_id="fr", audio_prompt_path=str(ref), exaggeration=0.4, cfg_weight=0.4, temperature=0.7)
        ta.save(str(out / f"raw{i}_{k}.wav"), w, m.sr)
        print(f"ligne {i} prise {k}", flush=True)
