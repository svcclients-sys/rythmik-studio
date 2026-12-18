"""Veille des tendances pour choisir les sujets de vidéos (Rythmik Hits et Googjet).
Usage : python3 -I veille.py [--pays=FR] [--n=12]
Sources gratuites qui répondent depuis ce serveur :
  - YouTube (Shorts et vidéos) : recherches récentes par thème, classées par vues par jour (yt-dlp)
  - Google Trends : recherches en forte hausse du jour dans le pays (flux RSS public)
TikTok, Instagram et Facebook bloquent l'accès automatique : leurs tendances se relèvent par
recherche web au moment de l'analyse (et par vidIQ quand les crédits reviennent).
Écrit out/veille/veille_<date>.md
"""
import datetime as dt, json, re, subprocess, sys, urllib.request, html
from pathlib import Path

ARGS = dict(a[2:].split("=", 1) for a in sys.argv[1:] if a.startswith("--") and "=" in a)
PAYS = ARGS.get("pays", "FR")
N = int(ARGS.get("n", 12))
OUT = Path(__file__).resolve().parents[2] / "out/veille"

THEMES = {
    "Rythmik Hits · musique": [
        "rap français nouveau son", "musique africaine tendance", "rumba congolaise", "afrobeat 2026",
        "industrie musicale explication", "streaming combien rapporte artiste", "coulisses rappeur", "concert polémique",
    ],
    "Googjet · voyage": [
        "bon plan voyage", "voyage pas cher", "billet avion pas cher", "astuce aéroport",
        "vacances de Noël voyage", "voyage Japon", "voyage Albanie", "week-end Europe pas cher",
    ],
}


def youtube(q: str, n: int):
    # filtre YouTube « cette semaine » + « moins de 4 min » (formats courts), classement par vues
    from urllib.parse import quote_plus
    url = f"https://www.youtube.com/results?search_query={quote_plus(q)}&sp=EgQIAxgB"
    cmd = ["yt-dlp", "--flat-playlist", "--no-warnings", "--dump-json", "--playlist-end", str(n), url]
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=300)
    out = []
    for line in r.stdout.splitlines():
        try:
            v = json.loads(line)
        except Exception:
            continue
        if not v.get("view_count"):
            continue
        out.append({"titre": v.get("title", ""), "chaine": v.get("channel", "") or "", "vues": v["view_count"],
                    "duree": v.get("duration") or 0, "url": v.get("url", "")})
    return out


def google_trends(pays: str):
    req = urllib.request.Request(f"https://trends.google.com/trending/rss?geo={pays}", headers={"User-Agent": "Mozilla/5.0"})
    x = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")
    items = re.findall(r"<item>(.*?)</item>", x, re.S)
    res = []
    for it in items:
        t = re.search(r"<title>(.*?)</title>", it, re.S)
        tr = re.search(r"<ht:approx_traffic>(.*?)</ht:approx_traffic>", it, re.S)
        news = re.findall(r"<ht:news_item_title>(.*?)</ht:news_item_title>", it, re.S)
        res.append({"sujet": html.unescape(t.group(1)) if t else "", "trafic": tr.group(1) if tr else "",
                    "info": html.unescape(re.sub(r"<!\[CDATA\[|\]\]>", "", news[0])) if news else ""})
    return res


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    date = dt.date.today().isoformat()
    L = [f"# Veille tendances · {date} · pays {PAYS}", "",
         "YouTube : vidéos de moins de 4 min publiées ces 7 derniers jours, classées par vues (ce qui monte en ce moment).", ""]
    try:
        gt = google_trends(PAYS)
        L += ["## Google · recherches en hausse aujourd'hui", "", "| Sujet | Recherches | Contexte |", "|---|---|---|"]
        L += [f"| {g['sujet']} | {g['trafic']} | {g['info'][:90]} |" for g in gt[:20]]
        L.append("")
    except Exception as e:
        L += [f"_Google Trends indisponible : {e}_", ""]
    for theme, qs in THEMES.items():
        vids = []
        for q in qs:
            try:
                for v in youtube(q, N):
                    v["requete"] = q
                    vids.append(v)
            except Exception as e:
                print("échec", q, e, file=sys.stderr)
        seen, top = set(), []
        for v in sorted(vids, key=lambda v: -v["vues"]):
            mots = [m for m in re.findall(r"\w{4,}", v["requete"].lower())]
            if v["url"] in seen or not any(m in v["titre"].lower() for m in mots):
                continue
            seen.add(v["url"]); top.append(v)
        L += [f"## YouTube · {theme} · formats courts publiés cette semaine", "", "| Vues | Durée | Titre | Chaîne | Requête |", "|---|---|---|---|---|"]
        for v in top[:15]:
            titre = v["titre"].replace("|", "/")[:80]
            L.append(f"| {v['vues']:,}".replace(",", " ") + f" | {int(v['duree'])} s | [{titre}]({v['url']}) | {v['chaine'][:30]} | {v['requete']} |")
        L.append("")
    p = OUT / f"veille_{date}.md"
    p.write_text("\n".join(L))
    print(p)


if __name__ == "__main__":
    main()
