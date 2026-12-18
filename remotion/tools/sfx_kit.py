"""Kit d'effets sonores Rythmik Hits (synthétisés ici, aucun sample externe, aucune musique).

Usage : python3 -I tools/sfx_kit.py   (depuis remotion/)
Écrit public/sfx/*.wav : whoosh, swipe, pop, tick, reveal, impact, disc.
Sons doux, sans souffle de fond : fondus d'entrée et de sortie, filtrés, pic à -6 dBFS.
"""
import wave
from pathlib import Path

import numpy as np

SR = 48000
OUT = Path.cwd() / "public/sfx"
rng = np.random.default_rng(11)


def env(n, a, r):
    t = np.arange(n) / SR
    return np.minimum(1, t / a) * np.exp(-t / r)


def onepole(x, coef):
    y = np.empty_like(x)
    acc = 0.0
    for i, v in enumerate(x):
        c = coef[i] if hasattr(coef, "__len__") else coef
        acc += c * (v - acc)
        y[i] = acc
    return y


def fade(x, ms=6):
    n = int(SR * ms / 1000)
    x[:n] *= np.linspace(0, 1, n)
    x[-n:] *= np.linspace(1, 0, n)
    return x


def whoosh(dur=0.45):
    n = int(dur * SR)
    k = np.arange(n) / n
    x = onepole(rng.standard_normal(n), 0.015 + 0.18 * np.sin(np.pi * k) ** 2)
    return x * np.sin(np.pi * k) ** 2


def swipe():
    return whoosh(0.28)


def pop():
    n = int(0.09 * SR)
    t = np.arange(n) / SR
    f = 520 * (1 + 0.5 * np.exp(-t * 70))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.025)


def tick():
    n = int(0.05 * SR)
    t = np.arange(n) / SR
    return np.sin(2 * np.pi * 1400 * t) * env(n, 0.0008, 0.008) * 0.6


def reveal():
    n = int(0.9 * SR)
    t = np.arange(n) / SR
    chord = sum(np.sin(2 * np.pi * f * t) for f in (523.25, 659.25, 783.99, 1046.5)) / 4
    shimmer = 1 + 0.15 * np.sin(2 * np.pi * 7 * t)
    return chord * shimmer * env(n, 0.01, 0.32)


def impact():
    n = int(0.7 * SR)
    t = np.arange(n) / SR
    sub = np.sin(2 * np.pi * (45 + 50 * np.exp(-t * 14)) * t) * env(n, 0.003, 0.22)
    body = onepole(rng.standard_normal(n), 0.08) * env(n, 0.001, 0.05)
    return sub + body * 0.6


def disc():
    # « disque d'or » : petit carillon brillant
    n = int(1.2 * SR)
    t = np.arange(n) / SR
    out = np.zeros(n)
    for i, f in enumerate((1318.5, 1568.0, 2093.0)):
        d = int(i * 0.08 * SR)
        out[d:] += np.sin(2 * np.pi * f * t[: n - d]) * env(n - d, 0.002, 0.35)
    return out / 3


def write(name, x):
    x = fade(x.astype(np.float64))
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.5  # -6 dBFS
    with wave.open(str(OUT / f"{name}.wav"), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for name, fn in [("whoosh", whoosh), ("swipe", swipe), ("pop", pop), ("tick", tick),
                     ("reveal", reveal), ("impact", impact), ("disc", disc)]:
        write(name, fn())
    print("OK", sorted(p.name for p in OUT.iterdir()))
