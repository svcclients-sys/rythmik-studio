"""Contrôle qualité avant export.

Usage : python3 -I tools/qc.py <video.mp4>   (depuis remotion/)

Vérifie : volume (-16 LUFS podcast), crêtes, images figées trop longtemps,
écrans noirs, et que la voix entendue correspond bien au script.
"""
import difflib
import json
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

import whisper

ROOT = Path.cwd()
EP = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--episode=")), None)
SCRIPT = json.loads(((ROOT / "src/episodes" / EP) if EP else (ROOT / "src")).joinpath("script.json").read_text())


def norm(s):
    s = unicodedata.normalize("NFD", s.lower())
    return "".join(c for c in s if c.isalnum() and unicodedata.category(c) != "Mn")


def ff(args):
    return subprocess.run(["ffmpeg", "-hide_banner", *args, "-f", "null", "-"], capture_output=True, text=True).stderr


def main():
    v = [a for a in sys.argv[1:] if not a.startswith("--")][0]
    ok = True
    print(f"Contrôle qualité : {v}\n")

    loud = ff(["-i", v, "-af", "ebur128=peak=true"])
    i_lufs = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", loud)[-1])
    tp = float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", loud)[-1])
    good = -17 <= i_lufs <= -15
    print(f"{'OK ' if good else 'XX '} Volume : {i_lufs} LUFS (cible -16)")
    ok &= good
    good = tp <= -1.0
    print(f"{'OK ' if good else 'XX '} Crête : {tp} dBTP (max -1)")
    ok &= good

    fr = ff(["-i", v, "-vf", "freezedetect=n=0.002:d=2", "-an"])
    freezes = re.findall(r"freeze_duration: ([\d.]+)", fr)
    good = not freezes
    print(f"{'OK ' if good else 'XX '} Images figées plus de 2 s : {len(freezes)} " + (str(freezes) if freezes else ""))
    ok &= good

    bl = ff(["-i", v, "-vf", "blackdetect=d=0.3:pix_th=0.05", "-an"])
    blacks = re.findall(r"black_start:([\d.]+)", bl)
    good = not blacks
    print(f"{'OK ' if good else 'XX '} Écrans noirs : {len(blacks)} " + (str(blacks) if blacks else ""))
    ok &= good

    model = whisper.load_model("small")
    res = model.transcribe(v, language="fr", condition_on_previous_text=False)
    heard = [norm(w) for w in res["text"].split() if norm(w)]
    script = [norm(w) for s in SCRIPT for w in s["text"].split() if norm(w)]
    ratio = difflib.SequenceMatcher(None, script, heard, autojunk=False).ratio()
    good = ratio >= 0.85
    print(f"{'OK ' if good else 'XX '} Voix conforme au script : {ratio:.0%} (transcription libre)")
    ok &= good
    sm = difflib.SequenceMatcher(None, script, heard, autojunk=False)
    diffs = [(" ".join(script[a:b]), " ".join(heard[c:d])) for t, a, b, c, d in sm.get_opcodes() if t != "equal"]
    if diffs:
        print("   Écarts entendus (souvent des noms propres mal transcrits, à écouter) :")
        for a, b in diffs[:15]:
            print(f"     script « {a} »  ->  entendu « {b} »")
    print("\nRÉSULTAT :", "prêt à exporter" if ok else "à corriger avant export")


if __name__ == "__main__":
    main()
