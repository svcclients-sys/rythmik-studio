"""Synchronisation labiale : calcule la forme de bouche image par image à partir de la voix.
Usage : python3 -I tools/mouth.py --episode=<ep>
Lit public/<ep>/voice.wav et src/episodes/<ep>/voice.json (mots alignés), écrit voice.json["mouth"] = [[ouverture, largeur, arrondi], ...] (une entrée par image, 30 i/s).

- ouverture : suit l'enveloppe des syllabes (pas le volume brut) : la bouche se referme entre deux syllabes et sur les consonnes m/b/p ;
- largeur   : consonnes sifflantes (s, ch, f, z) et voyelles i/é → lèvres étirées, dents visibles ;
- arrondi   : voyelles o/ou/u → lèvres arrondies (centroïde spectral bas).
En dehors des mots alignés, la bouche est fermée. Les lèvres bougent ~1 image avant le son (anticipation naturelle).
"""
import json, subprocess, sys
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
FPS, SR, HOP, WIN = 30, 16000, 160, 400  # analyse à 100 Hz, fenêtre 25 ms


def main():
    ep = next(a.split("=")[1] for a in sys.argv if a.startswith("--episode="))
    vj = ROOT / f"src/episodes/{ep}/voice.json"
    voice = json.loads(vj.read_text())
    pcm = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(ROOT / f"public/{ep}/voice.wav"), "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"],
                         capture_output=True, check=True).stdout
    x = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768
    n = max(1, (len(x) - WIN) // HOP)
    frames = np.stack([x[i * HOP:i * HOP + WIN] for i in range(n)]) * np.hanning(WIN)
    spec = np.abs(np.fft.rfft(frames, axis=1)) ** 2
    freqs = np.fft.rfftfreq(WIN, 1 / SR)
    band = lambda lo, hi: spec[:, (freqs >= lo) & (freqs < hi)].sum(1) + 1e-10
    e_tot = band(80, 8000)
    low = band(80, 1000)
    high = band(3500, 8000)
    db = 10 * np.log10(e_tot)
    voiced_band = spec[:, (freqs >= 250) & (freqs < 3500)]
    vf = freqs[(freqs >= 250) & (freqs < 3500)]
    centroid = (voiced_band * vf).sum(1) / (voiced_band.sum(1) + 1e-10)
    hi_ratio = high / e_tot
    lo_ratio = low / e_tot

    # 100 Hz -> 30 i/s (moyenne des tranches qui tombent dans l'image)
    total = int(np.ceil(len(x) / SR * FPS)) + 2
    idx = (np.arange(n) * HOP / SR * FPS).astype(int)
    def per_frame(v, how=np.mean):
        out = np.zeros(total)
        for f in range(total):
            s = v[idx == f]
            out[f] = how(s) if len(s) else (out[f - 1] if f else 0)
        return out
    dbf = per_frame(db, np.max)
    cen = per_frame(centroid)
    hir = per_frame(hi_ratio)
    lor = per_frame(lo_ratio)

    # masque des mots (bouche fermée hors parole)
    speak = np.zeros(total, bool)
    for w in voice.get("words", []):
        a, b = int(w["start"] * FPS) - 1, int(np.ceil(w["end"] * FPS))
        speak[max(0, a):min(total, b + 1)] = True

    floor = np.percentile(dbf[speak], 10) if speak.any() else dbf.min()
    top = np.percentile(dbf[speak], 95) if speak.any() else dbf.max()
    lvl = np.clip((dbf - floor) / max(1e-3, top - floor), 0, 1)
    # contraste syllabique : ce qui dépasse le creux local (±3 images) -> se referme entre deux syllabes
    pad = np.pad(lvl, 3, mode="edge")
    creux = np.array([pad[i:i + 7].min() for i in range(total)])
    syll = np.clip((lvl - creux) * 1.6, 0, 1)
    opn = np.clip(0.45 * lvl + 0.75 * syll, 0, 1)

    sifflante = (hir > 0.35) & (lor < 0.45)
    wide = np.clip((hir - 0.2) * 2.5, 0, 1)
    opn[sifflante] = np.minimum(opn[sifflante], 0.22)  # s/ch/f : dents serrées, lèvres étirées
    rnd = np.clip((1500 - cen) / 700, 0, 1) * (lor > 0.6) * (lvl > 0.3)
    # fermeture bilabiale (m/b/p) : chute nette d'énergie au milieu d'un mot
    ferme = speak & (lvl < 0.18)
    opn[ferme] = 0
    opn[~speak] = 0
    wide[~speak] = 0
    rnd[~speak] = 0

    # lissage : attaque rapide, relâchement un peu plus lent (pas de clignotement image par image)
    sm = np.zeros(total)
    for f in range(total):
        p = sm[f - 1] if f else 0
        sm[f] = p + (opn[f] - p) * (0.85 if opn[f] > p else 0.6)
    rnd = np.convolve(rnd, [0.25, 0.5, 0.25], mode="same")
    wide = np.convolve(wide, [0.25, 0.5, 0.25], mode="same")
    # anticipation : les lèvres précèdent le son d'une image
    sm, rnd, wide = (np.concatenate([v[1:], [0]]) for v in (sm, rnd, wide))
    voice["mouth"] = [[round(float(a), 2), round(float(b), 2), round(float(c), 2)] for a, b, c in zip(sm, wide, rnd)]
    vj.write_text(json.dumps(voice, ensure_ascii=False))
    parle = sm[speak[:len(sm)]]
    print(f"bouche : {total} images, ouverte {np.mean(parle > 0.1) * 100:.0f} % du temps de parole, fermetures {int((np.diff((sm > 0.1).astype(int)) == -1).sum())}")


if __name__ == "__main__":
    main()
