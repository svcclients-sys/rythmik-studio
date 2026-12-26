#!/usr/bin/env python3
"""Vérifie le cadrage d'une vidéo verticale 1080x1920 par rapport aux zones
masquées par l'interface TikTok / Reels / Shorts.

Usage : python3 outils/verif_cadrage.py video.mp4 [sortie.png]

- Extrait une image toutes les 0,5 s.
- Repère les éléments (texte, icônes, logo) : zones de détail fort.
- Signale chaque élément qui tombe dans une zone cachée par l'interface.
- Produit une planche avec les zones interdites en rouge et les éléments en vert.
"""
import subprocess, sys, tempfile, os, glob
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

W, H = 1080, 1920
# Zones cachées par l'interface (valeurs prudentes, communes aux 3 réseaux)
ZONES = {
    "haut (onglets Pour toi / Reels)": (0, 0, W, 190),
    "bas (pseudo + description)": (0, 1540, W, H),
    "droite (boutons j'aime / commentaire)": (955, 700, W, 1540),
    "bord gauche": (0, 0, 50, H),
}


def frames(video, step=0.5):
    d = tempfile.mkdtemp()
    subprocess.run(["ffmpeg", "-v", "error", "-i", video, "-vf", f"fps=1/{step},scale={W}:{H}", f"{d}/f%04d.png"], check=True)
    return sorted(glob.glob(f"{d}/f*.png"))


def detail_mask(im):
    g = im.convert("L")
    blur = g.filter(ImageFilter.GaussianBlur(20))
    diff = np.abs(np.asarray(g, dtype=np.int16) - np.asarray(blur, dtype=np.int16))
    m = diff > 45
    # ignorer les points isolés (particules, grain)
    small = Image.fromarray((m * 255).astype("uint8")).resize((W // 8, H // 8), Image.BOX)
    return np.asarray(small) > 60  # cellules 8x8 avec beaucoup de détail


def main():
    video = sys.argv[1]
    out = sys.argv[2] if len(sys.argv) > 2 else os.path.splitext(video)[0] + "_cadrage.png"
    fs = frames(video)
    alerts, worst, worst_n = {}, None, -1
    for i, f in enumerate(fs):
        m = detail_mask(Image.open(f))
        n_total = 0
        for name, (x0, y0, x1, y1) in ZONES.items():
            n = int(m[y0 // 8:y1 // 8, x0 // 8:x1 // 8].sum())
            if n > 25:  # assez de détail pour être un vrai élément
                alerts.setdefault(name, []).append(round(i * 0.5, 1))
                n_total += n
        if n_total > worst_n:
            worst, worst_n, worst_m = f, n_total, m
    # planche de contrôle
    im = Image.open(worst).convert("RGBA")
    ov = Image.new("RGBA", im.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    for (x0, y0, x1, y1) in ZONES.values():
        d.rectangle([x0, y0, x1, y1], fill=(255, 0, 0, 70), outline=(255, 0, 0, 255), width=4)
    ys, xs = np.nonzero(worst_m)
    for y, x in zip(ys, xs):
        d.rectangle([x * 8, y * 8, x * 8 + 7, y * 8 + 7], fill=(0, 255, 0, 60))
    Image.alpha_composite(im, ov).convert("RGB").resize((540, 960)).save(out)
    if not alerts:
        print("CADRAGE OK : aucun élément dans les zones cachées.")
    else:
        print("ATTENTION, éléments dans des zones cachées :")
        for k, v in alerts.items():
            print(f" - {k} : à {v[0]} s" + (f" ... {v[-1]} s ({len(v)} images)" if len(v) > 1 else ""))
    print("Planche :", out)


if __name__ == "__main__":
    main()
