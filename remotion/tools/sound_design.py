"""Habillage sonore original (aucun sample externe, tout est synthétisé ici).

Usage : python3 -I tools/sound_design.py   (depuis remotion/, après sync_voice.py)

- Musique de fond : groove afro original (~104 BPM), guitare pincée façon rumba,
  basse, percussions ; plus de percussions à partir de la partie ndombolo.
- Effets : whoosh à chaque changement de scène, impacts et « pops » sur les mots clés,
  montée avant la conclusion, petits sons numériques (habillage futuriste).
- Mixage : la musique baisse automatiquement quand Guillaume parle (sidechain),
  puis volume final podcast -16 LUFS. Sortie : public/mix.wav
"""
import json
import subprocess
import unicodedata
import wave
from pathlib import Path

import numpy as np

SR = 48000
ROOT = Path.cwd()
VOICE = json.loads((ROOT / "src/voice.json").read_text())
rng = np.random.default_rng(7)

KEYS = {
    "hook": ["ou", "ndombolo", "difference"],
    "intro": ["pourtant", "deux", "musique"],
    "rumba1": ["kinshasa", "brazzaville", "annees"],
    "rumba2": ["chant", "histoires", "seben", "accelere"],
    "unesco": ["unesco", "patrimoine"],
    "ndo1": ["soukous", "annees", "rdc"],
    "ndo2": ["atalaku", "hanches"],
    "debat": ["radja", "wenge", "divise"],
    "resume": ["rumba", "ndombolo"],
    "cta": ["ndombolo", "commentaire", "abonne"],
}


def norm(s: str) -> str:
    s = unicodedata.normalize("NFD", s.lower())
    return "".join(c for c in s if c.isalnum() and unicodedata.category(c) != "Mn")


def env(n, a=0.005, r=0.2):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / max(r, 1e-4))
    return e


def add(buf, sig, t, gain=1.0, pan=0.0):
    i = int(t * SR)
    if i >= len(buf):
        return
    sig = sig[: len(buf) - i]
    l, r = np.sqrt((1 - pan) / 2), np.sqrt((1 + pan) / 2)
    buf[i:i + len(sig), 0] += sig * gain * l
    buf[i:i + len(sig), 1] += sig * gain * r


def lowpass(x, a):
    y = np.empty_like(x)
    acc = 0.0
    for i, v in enumerate(x):
        acc += a * (v - acc)
        y[i] = acc
    return y


# ---------- instruments ----------
def kick():
    n = int(0.35 * SR)
    t = np.arange(n) / SR
    f = 50 + 90 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.12)


def clap():
    n = int(0.18 * SR)
    noise = rng.standard_normal(n)
    hp = noise - lowpass(noise, 0.15)
    return hp * env(n, 0.001, 0.05) * 0.6


def shaker():
    n = int(0.06 * SR)
    noise = rng.standard_normal(n)
    hp = noise - lowpass(noise, 0.5)
    return hp * env(n, 0.003, 0.018) * 0.25


def pluck(freq, dur=0.6):
    """Guitare pincée (Karplus-Strong) : rappelle les guitares de la rumba."""
    n = int(dur * SR)
    p = max(2, int(SR / freq))
    buf = rng.uniform(-1, 1, p)
    out = np.empty(n)
    for i in range(n):
        out[i] = buf[i % p]
        buf[i % p] = 0.5 * (buf[i % p] + buf[(i + 1) % p]) * 0.996
    return out * env(n, 0.002, dur * 0.6)


def bass(freq, dur=0.45):
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = np.sin(2 * np.pi * freq * t) + 0.3 * np.sin(4 * np.pi * freq * t)
    return s * env(n, 0.005, dur * 0.5) * 0.7


# ---------- effets ----------
def whoosh(dur=0.55, up=True):
    n = int(dur * SR)
    noise = rng.standard_normal(n)
    out = np.empty(n)
    acc = 0.0
    for i in range(n):
        k = i / n
        a = 0.02 + 0.5 * (k if up else 1 - k) ** 2
        acc += a * (noise[i] - acc)
        out[i] = acc
    shape = np.sin(np.pi * np.arange(n) / n) ** 1.5
    return out * shape * 1.4


def impact():
    n = int(0.9 * SR)
    t = np.arange(n) / SR
    sub = np.sin(2 * np.pi * (40 + 60 * np.exp(-t * 12)) * t) * env(n, 0.002, 0.35)
    noise = rng.standard_normal(n) * env(n, 0.001, 0.04) * 0.4
    return sub + noise


def pop(freq=880):
    n = int(0.12 * SR)
    t = np.arange(n) / SR
    f = freq * (1 + 0.6 * np.exp(-t * 60))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.001, 0.03) * 0.5


def digital():
    n = int(0.25 * SR)
    t = np.arange(n) / SR
    sq = np.sign(np.sin(2 * np.pi * 1600 * t)) * (np.sin(2 * np.pi * 37 * t) > 0)
    return sq * env(n, 0.001, 0.06) * 0.12


def riser(dur=2.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = 200 * (8 ** (t / dur))
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.2
    noise = rng.standard_normal(n) * 0.25
    return (tone + noise) * (t / dur) ** 2


def write_wav(path, buf):
    buf = np.clip(buf, -1, 1)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((buf * 32767).astype(np.int16).tobytes())


def main():
    total = max(VOICE["duration"] + 2.0, VOICE["scenes"][-1]["end"])
    N = int(total * SR)
    music = np.zeros((N, 2))
    sfx = np.zeros((N, 2))
    scenes = VOICE["scenes"]
    ndo_start = next(s["start"] for s in scenes if s["id"] == "ndo1")
    cta_start = scenes[-1]["start"]

    # --- musique : 104 BPM, progression A - E - F#m - D (ton lumineux)
    bpm = 104
    beat = 60 / bpm
    prog = [(110.0, [220.0, 277.18, 329.63]), (82.41, [164.81, 207.65, 246.94]),
            (92.5, [185.0, 220.0, 277.18]), (73.42, [146.83, 185.0, 220.0])]
    K, C, S = kick(), clap(), shaker()
    t, bar = 0.0, 0
    while t < total:
        root, chord = prog[bar % 4]
        for b in range(4):
            tb = t + b * beat
            add(music, K, tb, 0.9)
            if b in (1, 3):
                add(music, C, tb, 0.7)
            for s16 in range(4):
                add(music, S, tb + s16 * beat / 4, 0.8 if s16 % 2 else 0.5, pan=0.4)
            if tb >= ndo_start:  # partie ndombolo : percussions plus denses
                add(music, K, tb + beat * 0.75, 0.5)
                add(music, S, tb + beat * 0.375, 0.7, pan=-0.4)
            # basse syncopée
            add(music, bass(root), tb, 0.6)
            add(music, bass(root * 1.5, 0.25), tb + beat * 0.5, 0.35)
        # guitare : arpège pincé façon rumba (croches)
        notes = chord + [chord[1] * 2, chord[2] * 2, chord[1] * 2, chord[2]]
        for k in range(8):
            add(music, pluck(notes[k % len(notes)] * 2, 0.5), t + k * beat / 2, 0.22, pan=-0.3 + 0.6 * (k % 2))
        t += 4 * beat
        bar += 1
    # fondu d'entrée/sortie
    fade = np.ones(N)
    fi, fo = int(0.8 * SR), int(1.8 * SR)
    fade[:fi] = np.linspace(0, 1, fi)
    fade[-fo:] = np.linspace(1, 0, fo)
    music *= fade[:, None]

    # --- effets
    add(sfx, impact(), 0.0, 0.8)
    for s in scenes[1:]:
        add(sfx, whoosh(), max(0, s["start"] - 0.3), 0.5, pan=float(rng.uniform(-0.5, 0.5)))
    words = VOICE["words"]
    for si, s in enumerate(scenes):
        sw = [w for w in words if w["scene"] == si]
        for key in KEYS.get(s["id"], []):
            w = next((x for x in sw if norm(x["text"]).startswith(key)), None)
            if w:
                add(sfx, pop(float(rng.choice([660, 880, 990]))), w["start"], 0.45, pan=float(rng.uniform(-0.4, 0.4)))
                add(sfx, digital(), w["start"] + 0.05, 1.0)
    # « 2021 » et « seben » : impact ; montée avant la conclusion
    for sid, key in (("unesco", None), ("rumba2", "seben")):
        si = next(i for i, s in enumerate(scenes) if s["id"] == sid)
        t0 = scenes[si]["start"]
        if key:
            w = next((x for x in words if x["scene"] == si and norm(x["text"]).startswith(key)), None)
            t0 = w["start"] if w else t0
        add(sfx, impact(), t0, 0.6)
    add(sfx, riser(1.8), cta_start - 1.8, 0.35)
    end_card = scenes[-1]["end"] - 2.0
    add(sfx, impact(), end_card, 0.6)
    for k in range(6):
        add(sfx, pop(1320 + 220 * k), end_card + 0.15 + k * 0.06, 0.25, pan=-0.5 + 0.2 * k)
    add(sfx, whoosh(0.5, up=False), 0.45, 0.45)
    add(sfx, impact(), cta_start, 0.5)

    tmp = ROOT / "public"
    write_wav(tmp / "_music.wav", music * 0.5)
    write_wav(tmp / "_sfx.wav", sfx * 0.5)

    # --- mixage : la musique se baisse sous la voix (sidechain), puis -16 LUFS
    graph = (
        "[0:a]aformat=channel_layouts=stereo,asplit=2[v][vk];"
        "[1:a]volume=0.55[m];"
        "[m][vk]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=300[md];"
        "[2:a]volume=0.8[s];"
        "[v][md][s]amix=inputs=3:normalize=0:duration=longest,"
        "alimiter=limit=0.95,loudnorm=I=-16:TP=-1.5:LRA=9[out]"
    )
    subprocess.run(
        ["ffmpeg", "-loglevel", "error", "-y", "-i", str(tmp / "voice.wav"), "-i", str(tmp / "_music.wav"),
         "-i", str(tmp / "_sfx.wav"), "-filter_complex", graph, "-map", "[out]", "-ar", "48000",
         str(tmp / "mix.wav")],
        check=True,
    )
    VOICE["mix"] = "mix.wav"
    (ROOT / "src/voice.json").write_text(json.dumps(VOICE, ensure_ascii=False))
    print("Mix écrit : public/mix.wav")


if __name__ == "__main__":
    main()
