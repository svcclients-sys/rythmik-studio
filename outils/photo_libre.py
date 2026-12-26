#!/usr/bin/env python3
"""Trouve et télécharge une photo LIBRE DE DROITS (Wikimedia Commons) d'un artiste.

Usage :
  python3 outils/photo_libre.py liste "Freeze_Corleone"          # liste les photos de la catégorie
  python3 outils/photo_libre.py prendre "File:Freeze Corleone.jpg" remotion/public/photos/freeze.jpg

Règles (REGLES_PRODUCTION.md) :
- Seulement des licences libres qui autorisent l'usage commercial : CC0, domaine public, CC BY, CC BY-SA.
  Refus automatique de tout le reste (NC, ND, « fair use », inconnu).
- Le crédit (auteur + licence + lien) est écrit dans <photo>.credit.txt : il DOIT aller en 1er commentaire
  et en petit sur la vidéo.
- Jamais d'enfants, jamais de photo volée / paparazzi, jamais de vie privée (domicile, hôpital, tribunal).
"""
import json, re, sys, time, urllib.parse, urllib.request, os

API = "https://commons.wikimedia.org/w/api.php"
UA = "RythmikHitsStudio/1.0 (https://www.rythmikhits.com)"
OK_LIC = re.compile(r"^(CC0|Public domain|PD|CC BY(-SA)? \d(\.\d)?)", re.I)
BAD_LIC = re.compile(r"NC|ND|fair use|non-free", re.I)


def get(params, tries=6):
    url = API + "?" + urllib.parse.urlencode({**params, "format": "json"})
    for i in range(tries):
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        try:
            body = urllib.request.urlopen(req, timeout=30).read().decode()
            return json.loads(body)
        except Exception as e:  # trop de requêtes : on attend de plus en plus
            wait = 15 * (i + 1)
            print(f"  (Wikimedia occupé, nouvel essai dans {wait} s)", file=sys.stderr)
            time.sleep(wait)
    raise SystemExit("Wikimedia ne répond pas, réessayer plus tard.")


def clean(s):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", s or "")).strip()


def infos(pages):
    out = []
    for p in (pages or {}).values():
        if "imageinfo" not in p:
            continue
        ii = p["imageinfo"][0]
        m = ii.get("extmetadata", {})
        lic = clean(m.get("LicenseShortName", {}).get("value", ""))
        out.append({
            "titre": p["title"], "w": ii["width"], "h": ii["height"], "url": ii["url"],
            "page": ii.get("descriptionurl", ""), "licence": lic,
            "auteur": clean(m.get("Artist", {}).get("value", ""))[:80],
            "date": clean(m.get("DateTimeOriginal", {}).get("value", ""))[:10],
            "libre": bool(OK_LIC.match(lic)) and not BAD_LIC.search(lic),
        })
    return out


PROPS = {"prop": "imageinfo", "iiprop": "url|size|extmetadata",
         "iiextmetadatafilter": "LicenseShortName|Artist|DateTimeOriginal"}


def liste(cat):
    d = get({"action": "query", "generator": "categorymembers", "gcmtitle": "Category:" + cat,
             "gcmtype": "file", "gcmlimit": 30, **PROPS})
    for f in sorted(infos(d.get("query", {}).get("pages")), key=lambda x: -x["w"] * x["h"]):
        flag = "OK " if f["libre"] else "NON"
        print(f"{flag} {f['w']}x{f['h']} {f['licence']:<14} {f['date']:<10} {f['auteur'][:28]:<28} {f['titre']}")


def prendre(titre, dest):
    d = get({"action": "query", "titles": titre, **PROPS})
    fs = infos(d.get("query", {}).get("pages"))
    if not fs:
        raise SystemExit("Fichier introuvable : " + titre)
    f = fs[0]
    if not f["libre"]:
        raise SystemExit(f"REFUSÉ : licence « {f['licence']} » non libre pour un usage commercial.")
    os.makedirs(os.path.dirname(dest) or ".", exist_ok=True)
    req = urllib.request.Request(f["url"], headers={"User-Agent": UA})
    for i in range(6):
        try:
            open(dest, "wb").write(urllib.request.urlopen(req, timeout=60).read())
            break
        except Exception:
            time.sleep(15 * (i + 1))
    credit = f"Photo : {f['auteur']} / Wikimedia Commons, {f['licence']}"
    open(dest + ".credit.txt", "w").write(credit + "\n" + f["page"] + "\n")
    print("Téléchargé :", dest, f"({f['w']}x{f['h']})")
    print("Crédit     :", credit)
    print("Lien       :", f["page"])


if __name__ == "__main__":
    if len(sys.argv) >= 3 and sys.argv[1] == "liste":
        liste(sys.argv[2])
    elif len(sys.argv) >= 4 and sys.argv[1] == "prendre":
        prendre(sys.argv[2], sys.argv[3])
    else:
        print(__doc__)
