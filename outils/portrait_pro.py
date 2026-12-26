#!/usr/bin/env python3
"""Fabrique un portrait « pro » à partir d'une photo libre : recadrage, agrandissement IA ×4 (EDSR),
détourage IA (rembg BiRefNet), fond studio dégradé aux couleurs de la vidéo, liseré lumineux, netteté.

Usage : python3 outils/portrait_pro.py photo.jpg sortie.jpg x0 y0 x1 y1 "#couleur1" "#couleur2" [modele_edsr.pb]
(x0 y0 x1 y1 = zone à garder, en pixels de la photo source ; sortie au format 4:5, 1080×1350)
"""
import sys, os, numpy as np, cv2
from PIL import Image, ImageFilter, ImageChops

src, dst = sys.argv[1], sys.argv[2]
x0, y0, x1, y1 = map(int, sys.argv[3:7])
c1, c2 = sys.argv[7], sys.argv[8]
model = sys.argv[9] if len(sys.argv) > 9 else None

im = Image.open(src).convert("RGB").crop((x0, y0, x1, y1))
if model and min(im.size) < 900:
    from cv2 import dnn_superres
    sr = dnn_superres.DnnSuperResImpl_create(); sr.readModel(model); sr.setModel("edsr", 4)
    up = sr.upsample(cv2.cvtColor(np.array(im), cv2.COLOR_RGB2BGR))
    im = Image.fromarray(cv2.cvtColor(up, cv2.COLOR_BGR2RGB))
W, H = 1080, 1350
# cadrage 4:5 (cover)
r = max(W / im.width, H / im.height)
im = im.resize((round(im.width * r), round(im.height * r)), Image.LANCZOS)
l, t = (im.width - W) // 2, 0
im = im.crop((l, t, l + W, t + H))

from rembg import remove, new_session
cut = remove(im, session=new_session("birefnet-general"))
alpha = cut.split()[-1]
# fondu en bas (pas de coupe nette sous les épaules)
fade = np.clip((np.arange(H) - H * 0.72) / (H * 0.26), 0, 1)
alpha = Image.fromarray((np.array(alpha, float) * (1 - fade[:, None] ** 1.4)).astype(np.uint8))

def hx(c): c = c.lstrip("#"); return tuple(int(c[i:i + 2], 16) for i in (0, 2, 4))
a, b = np.array(hx(c1), float), np.array(hx(c2), float)
yy, xx = np.mgrid[0:H, 0:W]
d = np.clip(np.hypot((xx - W * 0.5) / W, (yy - H * 0.35) / H) * 1.6, 0, 1)[..., None]
bg = Image.fromarray((a * (1 - d) + b * d).astype(np.uint8))
# liseré lumineux autour du sujet
rim = alpha.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(14))
glow = Image.new("RGB", (W, H), tuple(min(255, int(v * 1.6) + 40) for v in hx(c1)))
bg = Image.composite(glow, bg, ImageChops.multiply(rim, Image.new("L", (W, H), 150)))
out = Image.composite(im, bg, alpha)
out = out.filter(ImageFilter.UnsharpMask(radius=2, percent=70, threshold=2))
out.save(dst, quality=93)
print("ok", dst, out.size)
