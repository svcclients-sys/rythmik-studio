"""Alignement fiable quand la voix est faite de phrases séparées (une par scène).

Usage : python3 -I tools/align_lines.py --episode=NOM silence_s phrase0.wav phrase1.wav ...
Les phrases ont été concaténées dans cet ordre avec `silence_s` secondes de silence entre elles.
Chaque phrase est transcrite seule (mots horodatés), puis les mots du script y sont calés.
Garde amp/round déjà calculés dans voice.json par sync_voice.py.
"""
import difflib, json, subprocess, sys, unicodedata
from pathlib import Path
import whisper

def norm(s):
    s = unicodedata.normalize("NFD", s.lower())
    return "".join(c for c in s if c.isalnum() and unicodedata.category(c) != "Mn")

ep = next(a.split("=", 1)[1] for a in sys.argv if a.startswith("--episode="))
args = [a for a in sys.argv[1:] if not a.startswith("--")]
sil, files = float(args[0]), args[1:]
SRC = Path.cwd() / "src/episodes" / ep
script = json.loads((SRC / "script.json").read_text())
voice = json.loads((SRC / "voice.json").read_text())
assert len(files) == len(script)
model = whisper.load_model("small")
t0, scenes, words = 0.0, [], []
for i, (f, sc) in enumerate(zip(files, script)):
    dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]))
    sw = sc["text"].split()
    print(f"  ligne {i} ({sc['id']})…", flush=True)
    best = None
    for prompt in (sc["text"], None):
        r = model.transcribe(f, language="fr", word_timestamps=True, initial_prompt=prompt, condition_on_previous_text=False, temperature=0.0)  # une seule passe : évite les boucles de repli
        h = [w for s in r["segments"] for w in s.get("words", [])]
        m = difflib.SequenceMatcher(None, [norm(w) for w in sw], [norm(w["word"]) for w in h], autojunk=False)
        n = sum(b.size for b in m.get_matching_blocks())
        if best is None or n > best[0]:
            best = (n, h, m)
        if n >= 0.7 * len(sw):
            break
    _, heard, sm = best
    times = [None] * len(sw)
    for a, b, n in sm.get_matching_blocks():
        for k in range(n):
            times[a + k] = (heard[b + k]["start"], heard[b + k]["end"])
    # interpolation des mots non reconnus
    known = [(j, t) for j, t in enumerate(times) if t]
    for j in range(len(sw)):
        if times[j] is None:
            prev = max([k for k in known if k[0] < j], default=(-1, (0.0, 0.0)), key=lambda k: k[0])
            nxt = min([k for k in known if k[0] > j], default=(len(sw), (dur, dur)), key=lambda k: k[0])
            frac = (j - prev[0]) / (nxt[0] - prev[0])
            st = prev[1][1] + frac * (nxt[1][0] - prev[1][1])
            times[j] = (st, st + 0.2)
    ok = sum(1 for k in known)
    print(f"{sc['id']:9s} {ok}/{len(sw)} mots reconnus  [{t0:.2f} s]")
    scenes.append({"id": sc["id"], "start": max(0.0, t0 - (0.2 if i else 0)), "end": 0})
    for w, (a, b) in zip(sw, times):
        words.append({"text": w, "start": round(t0 + a, 3), "end": round(t0 + b, 3), "scene": i})
    t0 += dur + sil
for i in range(len(scenes)):
    scenes[i]["end"] = scenes[i + 1]["start"] if i + 1 < len(scenes) else round(voice["duration"] + 2.5, 3)
voice["scenes"], voice["words"] = scenes, words
(SRC / "voice.json").write_text(json.dumps(voice, ensure_ascii=False))
print("voice.json mis à jour")
