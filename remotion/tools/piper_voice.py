"""Voix neuronale hors ligne (Piper, fr_FR-tom-medium) pour un épisode.
Usage : python3 -I tools/piper_voice.py <episode> [--check]
Écrit ../voix/<episode>/t{i}.wav (une par ligne du script) puis voix.wav (lignes + silences 0,35 s).
Génère N prises par ligne (--prises=4) et garde celle que Whisper comprend le mieux.
"""
import json, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PIPER = ROOT.parent / "tools/piper"
# Voix disponibles : nom -> (modèle, arguments). Défaut : pierre (upmc, plus naturel que tom).
VOIX = {
    "pierre": ("fr_FR-upmc-medium.onnx", ["--speaker", "1", "--length-scale", "0.88", "--noise-scale", "0.6", "--noise-w", "0.7", "--sentence-silence", "0.14"]),
    "tom": ("fr_FR-tom-medium.onnx", ["--length-scale", "0.92", "--sentence-silence", "0.12"]),
    "moi": (None, []),  # voix clonée de l'utilisateur : tools/clone_gen.py (Chatterbox)
    "jessica": ("fr_FR-upmc-medium.onnx", ["--speaker", "0", "--length-scale", "1.0", "--sentence-silence", "0.22"]),
}

# Réécritures phonétiques : texte affiché → texte prononcé
SAY = [
    (r"Fally Ipupa", "Fali Ipoupa"),
    (r"\bFally\b", "Fali"),
    (r"ING Arena", "I N G Aréna"),
    (r"\bAbidjan\b", "Abidjane"),
    (r"Rythmik Hits", "Rythmik Its"),
    (r"\bDélirium\b", "Dé-li-rium"),
    (r"\bteaser\b", "tizeur"),
    (r"\bl'IA\b", "l'I A"),
    (r"\bTikTok\b", "Tik Tok"),
    (r"6,8 millions", "six virgule huit millions"),
    (r"6,5 millions", "six virgule cinq millions"),
    (r"\b18 septembre", "dix-huit septembre"),
    (r"\b11 et 12\b", "onze et douze"),
    (r"\b24 et 25\b", "vingt-quatre et vingt-cinq"),
    (r"\bmanagers\b", "manadjeurs"),
    (r"\bmanager\b", "manadjeur"),
    (r"\bshowcase\b", "chau-quèsse"),
    (r"\bpaie\b", "paye"),
    (r"[«»]", ""),
]


EXTRA = []  # réécritures propres à l'épisode (src/episodes/<ep>/say.json : [[motif, remplacement], ...])


# adresses des sites : toujours dites en entier, avec www (règle prioritaire)
WWW = [
    (r"\b(?:www\.)?googjet\.com\b", "trois W point Gougue-djette point com"),
    (r"\b(?:www\.)?rythmikhits\.com\b", "trois W point Rythmik Its point com"),
]


def say(t: str) -> str:
    for a, b in WWW + EXTRA + SAY:
        t = re.sub(a, b, t)
    return re.sub(r"\s+", " ", t).strip()


def main():
    ep = sys.argv[1]
    script = json.loads((ROOT / f"src/episodes/{ep}/script.json").read_text())
    sj = ROOT / f"src/episodes/{ep}/say.json"
    if sj.exists():
        EXTRA[:] = [tuple(x) for x in json.loads(sj.read_text())]
    out = ROOT.parent / "voix" / ep
    out.mkdir(parents=True, exist_ok=True)
    sil = out / "sil.wav"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", "0.35", str(sil)], check=True)
    import difflib, unicodedata, whisper
    wm = whisper.load_model("small")
    norm = lambda s: re.sub(r"[^a-z0-9 ]", " ", unicodedata.normalize("NFD", s.lower()).encode("ascii", "ignore").decode()).split()
    takes = int(next((a.split("=")[1] for a in sys.argv if a.startswith("--prises=")), 4))
    only = next((a.split("=")[1].split(",") for a in sys.argv if a.startswith("--lignes=")), None)
    nom = next((a.split("=")[1] for a in sys.argv if a.startswith("--voix=")), "pierre")
    model, pargs = VOIX[nom]
    tempo = {"tom": "atempo=1.06,", "moi": "atempo=1.25,"}.get(nom, "")
    lst = []
    if nom == "moi":  # toutes les prises d'abord, en un seul chargement du modèle
        todo = [[i, say(l["text"])] for i, l in enumerate(script) if not (only and l["id"] not in only and (out / f"t{i}.wav").exists())]
        (out / "clone_todo.json").write_text(json.dumps(todo, ensure_ascii=False))
        venv = Path("/tmp/claude-0/s/668956206074/scratchpad/cbx/bin/python")
        subprocess.run([str(venv), "-I", str(ROOT / "tools/clone_gen.py"), str(out), str(takes), str(out / "clone_todo.json")], check=True)
    for i, line in enumerate(script):
        t = out / f"t{i}.wav"
        if only and line["id"] not in only and t.exists():  # --lignes=a,b : ne refait que ces lignes
            lst += [f"file '{t.name}'", f"file '{sil.name}'"]
            continue
        best = (-1, None, "")
        for k in range(takes):
            raw = out / f"raw{i}_{k}.wav"
            if nom != "moi":
              subprocess.run([sys.executable, "-m", "piper", "-m", str(PIPER / model), *pargs, "-f", str(raw)],
                           input=say(line["text"]).encode(), capture_output=True, check=True)
            heard = wm.transcribe(str(raw), language="fr")["text"].strip()
            score = difflib.SequenceMatcher(None, norm(line["text"]), norm(heard)).ratio()
            if score > best[0]:
                best = (score, raw, heard)
        print(f"[{line['id']}] {best[0]:.2f} | {best[2]}")
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(best[1]), "-af",
                        "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
                        + tempo + "highpass=f=70,equalizer=f=180:t=q:w=1:g=2,acompressor=threshold=-20dB:ratio=2:attack=10:release=120,aresample=24000",
                        "-ac", "1", str(t)], check=True)
        lst += [f"file '{t.name}'", f"file '{sil.name}'"]
    (out / "list.txt").write_text("\n".join(lst[:-1]) + "\n")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", "list.txt", "-c", "pcm_s16le", "voix.wav"], cwd=out, check=True)


if __name__ == "__main__":
    main()
