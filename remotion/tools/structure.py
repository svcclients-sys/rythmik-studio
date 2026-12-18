#!/usr/bin/env python3
"""Contrôle de la structure V4 : Accroche · Problème · Solution · Surprise · Pub · CTA.

Usage : python3 tools/structure.py <episode> <30|60>

- Avant la voix : estime le minutage de chaque partie à partir du nombre de mots.
- Après la voix (voice.json présent) : mesure le vrai début de chaque partie et le compare au gabarit.
Chaque ligne de script.json porte "part" : hook, probleme, solution, surprise, pub, cta (la dernière ligne, « outro », est le CTA).
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ORDER = ["hook", "probleme", "solution", "surprise", "pub", "cta"]
NOMS = {"hook": "Accroche", "probleme": "Problème", "solution": "Solution", "surprise": "Surprise", "pub": "Pub", "cta": "CTA"}
# gabarits (début, fin) en secondes
GABARITS = {
    60: {"hook": (0, 5), "probleme": (5, 20), "solution": (20, 35), "surprise": (35, 45), "pub": (45, 55), "cta": (55, 60)},
    30: {"hook": (0, 3), "probleme": (3, 9), "solution": (9, 15), "surprise": (15, 21), "pub": (21, 27), "cta": (27, 30)}  # pub de 6 s : les deux adresses www complètes,
}
TOL = {60: 3.0, 30: 2.0}  # écart toléré sur le début d'une partie (s)
MOTS_PAR_S = 3.0  # débit mesuré de la voix Pierre, pauses comprises (court-mille 2,95 ; court-zero 2,83 ; vendredi 3,2)
SITES = ("rythmikhits.com", "googjet.com")
ACTIONS = r"\b(abonne|partage|envoie|commente|dis-le|enregistre|d[ée]couvre|compare|clique|retrouve|r[ée]serve|teste|[ée]coute)"


def main():
    ep, fmt = sys.argv[1], int(sys.argv[2])
    G = GABARITS[fmt]
    d = ROOT / "src/episodes" / ep
    script = json.loads((d / "script.json").read_text())
    vj = d / "voice.json"
    voice = json.loads(vj.read_text()) if vj.exists() else None
    ok = True
    pb = []

    parts = [l.get("part") for l in script]
    if None in parts:
        pb.append("chaque ligne doit avoir un champ « part »")
    vus = [p for i, p in enumerate(parts) if p and (i == 0 or parts[i - 1] != p)]
    if vus != ORDER:
        pb.append(f"ordre des parties : {vus} (attendu {ORDER})")
    if script[-1]["id"] != "outro" or script[-1].get("part") != "cta":
        pb.append("la dernière ligne doit être id « outro », part « cta »")

    # règles de contenu
    first = re.split(r"[?.!]", script[0]["text"])[0]
    if len(first.split()) > 10:
        pb.append(f"accroche : première phrase de {len(first.split())} mots (10 maximum)")
    pub = " ".join(l["text"] for l in script if l.get("part") == "pub")
    if pub and not any(s in pub for s in SITES):
        pb.append("pub : l'adresse du site doit être prononcée")
    cta = " ".join(l["text"] for l in script if l.get("part") == "cta").lower()
    n_act = len(set(m.group(1) for m in re.finditer(ACTIONS, cta)))
    if n_act != 1:
        pb.append(f"CTA : {n_act} actions demandées (une seule attendue)")

    # minutage
    if voice:
        starts = {s["id"]: s["start"] for s in voice["scenes"]}
        total = voice["duration"]
        mode = "mesuré sur la voix"
    else:
        starts, t = {}, 0.0
        for l in script:
            starts[l["id"]] = t
            t += len(l["text"].split()) / MOTS_PAR_S
        total = t
        mode = "estimé (pas encore de voix)"
    print(f"{ep} — gabarit {fmt} s — minutage {mode}")
    print(f"{'Partie':<10} {'gabarit':>10} {'réel':>8} {'écart':>7}")
    for p in ORDER:
        ids = [l["id"] for l in script if l.get("part") == p]
        if not ids:
            continue
        a = starts[ids[0]]
        g = G[p][0]
        flag = "" if abs(a - g) <= TOL[fmt] else "  ⚠"
        if flag:
            ok = False
        print(f"{NOMS[p]:<10} {G[p][0]:>4}–{G[p][1]:<4}s {a:>6.1f}s {a - g:>+6.1f}{flag}")
    lim = fmt * 1.1
    print(f"Durée totale : {total:.1f} s (cible {fmt} s, maximum {lim:.0f} s)")
    if total > lim:
        pb.append(f"trop long : {total:.1f} s pour un format {fmt} s")
    if total < fmt * 0.88:
        pb.append(f"trop court : {total:.1f} s pour un format {fmt} s")
    mots = sum(len(l["text"].split()) for l in script)
    print(f"Mots : {mots} (repère : {int(fmt * MOTS_PAR_S * 0.95)} environ)")
    for x in pb:
        print("✗", x)
    ok = ok and not pb
    print("STRUCTURE :", "conforme" if ok else "à corriger")
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
