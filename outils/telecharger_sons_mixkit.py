import re, json, urllib.request, html, os, sys, time
OUT = "/home/user/video-studio/remotion/public/sons"
UA = {"User-Agent": "Mozilla/5.0"}
def get(u):
    return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read()
SFX = ["whoosh", "transition", "swoosh", "impact", "hit", "riser", "suspense", "cinematic", "glitch", "bell", "notification", "camera", "typewriter", "heartbeat", "crowd", "drum", "boom", "tension", "horror", "magic"]
MUSIC = ["hip-hop", "trap", "suspense", "cinematic", "dramatic", "afrobeat", "epic", "mystery", "upbeat", "travel"]
man = []
def scrape(kind, cat, n):
    base = "free-sound-effects" if kind == "sfx" else "free-stock-music"
    try:
        s = get(f"https://mixkit.co/{base}/{cat}/").decode("utf-8", "ignore")
    except Exception as e:
        print("X", cat, e); return
    # cartes : titre + url audio
    cards = []
    for chunk in s.split('class="item-grid__item"')[1:]:
        u = re.search(r'https://assets\.mixkit\.co/[^"]+?\.mp3', chunk)
        t = re.search(r'item-grid-card__title[^>]*>\s*(.*?)\s*</h2>', chunk, re.S)
        if u: cards.append((t.group(1) if t else "", u.group(0)))
    k = 0
    for title, u in cards:
        if k >= n: break
        title = html.unescape(re.sub(r"<[^>]+>", "", title)).strip()
        num = re.search(r"/(\d+)/", u).group(1)
        fn = f"{kind}_{cat}_{num}.mp3"
        p = os.path.join(OUT, fn)
        if not os.path.exists(p):
            try:
                open(p, "wb").write(get(u)); time.sleep(0.3)
            except Exception as e:
                print("X", u, e); continue
        man.append({"fichier": fn, "type": kind, "categorie": cat, "titre": title, "source": u, "licence": "Mixkit Free License (usage commercial, sans attribution)"})
        k += 1
    print(kind, cat, k)
for c in SFX: scrape("sfx", c, 8)
for c in MUSIC: scrape("musique", c, 5)
json.dump(man, open(os.path.join(OUT, "manifeste.json"), "w"), ensure_ascii=False, indent=1)
