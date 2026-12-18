"""Cale la vidéo sur une voix enregistrée.

Usage : python3 -I tools/sync_voice.py <fichier_audio> [modele_whisper] [--brut] [--sans-coupe] [--sans-controle]
(à lancer depuis le dossier remotion/)

1. Convertit l'audio en public/voice.wav (mono, volume normalisé).
2. Whisper retrouve l'heure exacte de chaque mot (français).
3. Aligne ces mots sur le script de src/script.json : début de chaque scène,
   sous-titres, déclenchement des animations.
4. Mesure le volume image par image pour la bouche de la mascotte.
5. Écrit src/voice.json, lu par la vidéo.
"""
import difflib
import json
import subprocess
import sys
import unicodedata
from pathlib import Path

import numpy as np
import whisper

FPS = 30

# Chaîne « studio podcast » (désactivable avec --brut) :
# coupe des graves parasites, réduction du souffle, chaleur, moins de « carton »,
# présence et clarté, sifflantes adoucies, compression type radio, volume podcast -16 LUFS.
RNN = Path(__file__).parent / "models/sh.rnnn"
PODCAST = ",".join([
    "highpass=f=80",
    f"arnndn=m={RNN}:mix=0.9",  # débruitage par réseau de neurones (RNNoise), garde le naturel
    "afftdn=nf=-32:tn=1",
    "equalizer=f=120:t=q:w=1:g=2",
    "equalizer=f=350:t=q:w=1.2:g=-2.5",
    "equalizer=f=3500:t=q:w=1.5:g=3",
    "equalizer=f=10000:t=h:w=2000:g=1.5",
    "deesser=i=0.4:f=0.5",
    "acompressor=threshold=-20dB:ratio=3:attack=5:release=90:makeup=3dB",
    "alimiter=limit=0.95",
    "loudnorm=I=-16:TP=-1.5:LRA=7",
])
ROOT = Path.cwd()
EP = next((a.split("=",1)[1] for a in sys.argv if a.startswith("--episode=")), None)
SRC = ROOT / "src" / "episodes" / EP if EP else ROOT / "src"
PUB_REL = f"{EP}/voice.wav" if EP else "voice.wav"
SCRIPT = json.loads((SRC / "script.json").read_text())


def norm(s: str) -> str:
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return "".join(c for c in s if c.isalnum())


def tighten_pauses(wav: Path, max_pause=0.45, keep=0.32) -> None:
    """Raccourcit les silences trop longs (hésitations, respirations) : narration plus dynamique,
    sans couper les mots ni rendre le débit artificiel."""
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(wav), "-f", "s16le", "-ac", "1", "-ar", "48000", "-"],
                         check=True, capture_output=True).stdout
    x = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768
    hop = 480  # 10 ms
    rms = np.array([np.sqrt(np.mean(x[i:i + hop] ** 2)) for i in range(0, len(x) - hop, hop)])
    db = 20 * np.log10(rms + 1e-9)
    quiet = db < max(-48, np.percentile(db, 90) - 32)
    out, i, n, removed = [], 0, len(quiet), 0.0
    last = 0
    while i < n:
        if quiet[i]:
            j = i
            while j < n and quiet[j]:
                j += 1
            dur = (j - i) * hop / 48000
            if dur > max_pause and i > 0 and j < n:
                cut_a = (i * hop) + int(keep / 2 * 48000)
                cut_b = (j * hop) - int(keep / 2 * 48000)
                out.append(x[last:cut_a])
                fade = int(0.01 * 48000)
                out[-1][-fade:] *= np.linspace(1, 0, fade)
                seg = x[cut_b:cut_b + fade].copy() * np.linspace(0, 1, fade)
                out.append(seg)
                last = cut_b + fade
                removed += (cut_b - cut_a) / 48000
            i = j
        else:
            i += 1
    out.append(x[last:])
    y = np.concatenate(out)
    pcm = (np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", "48000", "-ac", "1", "-i", "-", str(wav)],
                   input=pcm, check=True)
    print(f"Pauses raccourcies : {removed:.1f} s de silence retirés")


def pronunciation_report(model, wav: Path) -> None:
    """Contrôle qualité : transcription SANS le script en indice, pour vérifier que les noms
    propres et termes clés s'entendent vraiment (sinon : phrase à réenregistrer)."""
    res = model.transcribe(str(wav), language="fr")
    heard = [norm(w) for w in res["text"].split()]
    terms = []
    for i, sc in enumerate(SCRIPT):
        ws = sc["text"].split()
        for k, w in enumerate(ws):
            nw = norm(w)
            if len(nw) < 4:
                continue
            proper = w[0].isupper() and k > 0 and not ws[k - 1].endswith((".", "?", "!", "…", ":"))
            if proper or nw in TERMS:
                terms.append((i + 1, w.strip(",.?!…:"), nw))
    print("\nContrôle de prononciation (transcription libre, sans le script) :")
    bad = []
    for scene, w, nw in terms:
        best = max((difflib.SequenceMatcher(None, nw, h).ratio() for h in heard), default=0)
        ok = best >= 0.8
        print(f"  {'OK ' if ok else '?? '} scène {scene:2d} : {w}  (ressemblance {best:.0%})")
        if not ok:
            bad.append((scene, w))
    if bad:
        print("  À vérifier à l'écoute, ou phrase à réenregistrer :", ", ".join(f"{w} (scène {s})" for s, w in bad))
    else:
        print("  Tous les noms propres et termes clés sont bien compris.")


TERMS = {"wenge", "werrason", "bataringe", "padre", "gianfranco", "seben", "atalaku", "ndombolo", "soukous", "rumba", "unesco", "rdc"}


def main() -> None:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    src = Path(args[0])
    model_name = args[1] if len(args) > 1 else "small"
    wav = ROOT / "public" / PUB_REL
    wav.parent.mkdir(parents=True, exist_ok=True)
    wav.parent.mkdir(exist_ok=True)
    subprocess.run(
        ["ffmpeg", "-loglevel", "error", "-y", "-i", str(src), "-ac", "1", "-ar", "48000",
         "-af", PODCAST if "--brut" not in sys.argv else "loudnorm=I=-16:TP=-1.5", str(wav)],
        check=True,
    )

    if "--sans-coupe" not in sys.argv:
        tighten_pauses(wav)

    # volume par image
    raw = subprocess.run(
        ["ffmpeg", "-loglevel", "error", "-i", str(wav), "-f", "s16le", "-ac", "1", "-ar", "48000", "-"],
        check=True, capture_output=True,
    ).stdout
    pcm = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768
    duration = len(pcm) / 48000
    hop = 48000 // FPS
    rms = np.array([np.sqrt(np.mean(pcm[i:i + hop] ** 2)) if len(pcm[i:i + hop]) else 0
                    for i in range(0, len(pcm), hop)])
    ref = np.percentile(rms, 95) or 1
    amp = np.clip(rms / ref, 0, 1)
    # légère anticipation (1 image) : la bouche s'ouvre juste avant le son, comme en animation
    amp = np.concatenate([amp[1:], [0]])
    # forme de la bouche : sons graves (o, ou) = bouche ronde ; sons aigus (i, é, s) = bouche étirée
    rnd = []
    for i in range(0, len(pcm), hop):
        seg = pcm[i:i + hop]
        if len(seg) < 64:
            rnd.append(0.5)
            continue
        spec = np.abs(np.fft.rfft(seg * np.hanning(len(seg))))
        fr = np.fft.rfftfreq(len(seg), 1 / 48000)
        band = (fr > 150) & (fr < 4000)
        cen = float((spec[band] * fr[band]).sum() / (spec[band].sum() + 1e-9))
        rnd.append(float(np.clip((1600 - cen) / 1000, 0, 1)))
    rnd = np.convolve(np.concatenate([rnd[1:], [0.5]]), [0.3, 0.4, 0.3], mode="same")

    # mots prononcés
    script_words = [(i, w) for i, s in enumerate(SCRIPT) for w in s["text"].split()]
    sw_norm = [norm(w) for _, w in script_words]
    real = [k for k, n in enumerate(sw_norm) if n]  # la ponctuation seule ne compte pas

    def align(name, prompt=True):
        m = whisper.load_model(name)
        r = m.transcribe(str(wav), language="fr", word_timestamps=True,
                         condition_on_previous_text=False,  # évite que Whisper saute des passages
                         initial_prompt=" ".join(s["text"] for s in SCRIPT) if prompt else None)
        hd = [(norm(w["word"]), w["start"], w["end"]) for seg in r["segments"] for w in seg.get("words", [])]
        hd = [h for h in hd if h[0]]
        tm: list = [None] * len(script_words)
        sm = difflib.SequenceMatcher(None, sw_norm, [h[0] for h in hd], autojunk=False)
        for a, b, size in sm.get_matching_blocks():
            for k in range(size):
                tm[a + k] = (hd[b + k][1], hd[b + k][2])
        return m, r, tm, sum(tm[k] is not None for k in real)

    model, res, times, matched = align(model_name)
    if matched / len(real) < 0.8 and model_name != "medium":
        print(f"Alignement faible ({matched}/{len(real)}), nouvel essai avec le modèle medium…")
        model, res, times, matched = align("medium")
    if matched / len(real) < 0.5:
        # le script en amorce fait parfois « décrocher » Whisper (transcription vide) : on réessaie sans
        print(f"Alignement très faible ({matched}/{len(real)}), nouvel essai sans amorce…")
        model, res, times, matched = align(model_name, prompt=False)
    if "--sans-controle" not in sys.argv:
        pronunciation_report(model, wav)

    # mots non reconnus : interpolation entre les voisins reconnus
    known = [i for i, t in enumerate(times) if t]
    if not known:
        sys.exit("Aucun mot du script reconnu dans l'audio : vérifie que tu lis bien le script.")
    for i, t in enumerate(times):
        if t:
            continue
        prev = max((k for k in known if k < i), default=None)
        nxt = min((k for k in known if k > i), default=None)
        if prev is None:
            st = times[nxt][0]
        elif nxt is None:
            st = times[prev][1]
        else:
            r = (i - prev) / (nxt - prev)
            st = times[prev][1] + r * (times[nxt][0] - times[prev][1])
        times[i] = (st, st + 0.2)

    # scènes : chacune commence juste avant son premier mot
    firsts = []
    for si in range(len(SCRIPT)):
        idx = next(k for k, (s, _) in enumerate(script_words) if s == si)
        firsts.append(times[idx][0])
    starts = [0.0] + [max(firsts[i] - 0.25, 0) for i in range(1, len(SCRIPT))]
    ends = starts[1:] + [duration + 2.2]  # + carte de fin
    scenes = [{"id": s["id"], "start": round(a, 3), "end": round(b, 3)}
              for s, a, b in zip(SCRIPT, starts, ends)]
    words = [{"text": w, "start": round(t[0], 3), "end": round(t[1], 3), "scene": s}
             for (s, w), t in zip(script_words, times)]

    out = {"audio": PUB_REL, "duration": round(duration, 3), "scenes": scenes,
           "words": words, "amp": [round(float(a), 3) for a in amp],
           "round": [round(float(r), 2) for r in rnd]}
    (SRC / "voice.json").write_text(json.dumps(out, ensure_ascii=False))

    print(f"Durée de la voix : {duration:.1f} s")
    print(f"Mots du script reconnus : {matched}/{len(real)} ({100 * matched / len(real):.0f} %)")
    for sc in scenes:
        print(f"  {sc['id']:8s} {sc['start']:6.2f} s -> {sc['end']:6.2f} s")
    print("Transcription Whisper :", res["text"].strip())


if __name__ == "__main__":
    main()
