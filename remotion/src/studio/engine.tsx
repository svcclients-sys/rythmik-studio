import React, { createContext, useContext } from "react";
import { Html5Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";

// Moteur commun des épisodes Rythmik Hits v2 : chronologie calée sur la voix, mots, sous-titres,
// bouche, logo, carte de fin et effets sonores.

export const FPS = 30;
export const GOLD = "#F2C14E";
export const RED = "#E3121B";
export const FONT = "Inter, 'DejaVu Sans', sans-serif";

export type ScriptLine = { id: string; sec: number; text: string };
export type Voice = {
  audio: string | null;
  duration?: number;
  scenes?: { id: string; start: number; end: number }[];
  words?: { text: string; start: number; end: number; scene: number }[];
  amp?: number[];
  round?: number[];
  mouth?: number[][]; // [ouverture, largeur, arrondi] par image (tools/mouth.py)
};
export type Word = { text: string; f: number; e: number };
export type Scene = { id: string; text: string; from: number; frames: number; words: Word[] };

export const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");

const fakeWords = (text: string, frames: number): Word[] => {
  const w = text.split(" ");
  const total = w.reduce((a, x) => a + x.length + 1, 0);
  let acc = 0;
  return w.map((t) => {
    const f = Math.round((acc / total) * (frames - 12)) + 4;
    acc += t.length + 1;
    return { text: t, f, e: Math.round((acc / total) * (frames - 12)) + 4 };
  });
};

export const END_CARD = 75;

export const buildTimeline = (script: ScriptLine[], voice: Voice): Scene[] => {
  if (voice.audio && voice.scenes && voice.words) {
    return voice.scenes.map((s, i) => {
      const from = Math.round(s.start * FPS);
      const frames = Math.max(1, Math.round(s.end * FPS) - from);
      const words = voice.words!
        .filter((w) => w.scene === i)
        .map((w) => ({ text: w.text, f: Math.round(w.start * FPS) - from, e: Math.round(w.end * FPS) - from }));
      return { id: s.id, text: script[i].text, from, frames, words };
    });
  }
  let from = 0;
  return script.map((s, i) => {
    const frames = Math.round(s.sec * FPS) + (i === script.length - 1 ? END_CARD : 0);
    const t = { id: s.id, text: s.text, from, frames, words: fakeWords(s.text, Math.round(s.sec * FPS)) };
    from += frames;
    return t;
  });
};

export const totalFrames = (tl: Scene[]) => tl[tl.length - 1].from + tl[tl.length - 1].frames;

// mot clé -> image globale où il est prononcé
export const keyFrame = (sc: Scene, key: string, fallback = 10) => {
  const k = norm(key);
  const w = sc.words.find((x) => norm(x.text).startsWith(k));
  return sc.from + (w ? w.f : fallback);
};

export const WordsCtx = createContext<Word[]>([]);
export const useAt = (key: string, fallback = 10) => {
  const words = useContext(WordsCtx);
  const k = norm(key);
  const w = words.find((x) => norm(x.text).startsWith(k));
  return w ? Math.max(0, w.f - 2) : fallback;
};
export const useIn = (at: number, damping = 14) => {
  const f = useCurrentFrame();
  return spring({ frame: f - at, fps: FPS, config: { damping } });
};

// bouche : volume de la voix image par image (ou imitation si pas encore de voix)
export const useMouth = (voice: Voice, tl: Scene[]) => {
  const f = useCurrentFrame();
  if (voice.mouth && voice.mouth.length) {
    const m = voice.mouth[Math.min(voice.mouth.length - 1, f)] ?? [0, 0, 0];
    let avg = 0;
    for (let i = Math.max(0, f - 15); i <= f; i++) avg += voice.mouth[Math.min(voice.mouth.length - 1, i)]?.[0] ?? 0;
    return { open: m[0], wide: m[1], round: m[2], energy: avg / 16 };
  }
  if (voice.amp && voice.amp.length) {
    const a = voice.amp[Math.min(voice.amp.length - 1, f)] ?? 0;
    const r = voice.round?.[Math.min(voice.round.length - 1, f)] ?? 0.5;
    let avg = 0;
    for (let i = Math.max(0, f - 15); i <= f; i++) avg += voice.amp[Math.min(voice.amp.length - 1, i)] ?? 0;
    return { open: a < 0.07 ? 0 : Math.min(1, a * 1.3), wide: 0, round: r, energy: avg / 16 };
  }
  const sc = tl.find((s) => f >= s.from && f < s.from + s.frames);
  const lf = sc ? f - sc.from : 0;
  const talking = sc ? sc.words.some((w) => lf >= w.f && lf <= w.e + 2) : false;
  const open = talking ? 0.25 + 0.6 * Math.abs(Math.sin(f * 0.9)) * Math.abs(Math.sin(f * 0.37 + 1)) : 0;
  return { open, wide: 0, round: 0.5 + 0.4 * Math.sin(f / 5), energy: talking ? 0.5 : 0.1 };
};

// ---------- sous-titres : discrets, mot prononcé en or ----------
export const Captions: React.FC<{ top?: number }> = ({ top = 1400 }) => {
  const frame = useCurrentFrame();
  const words = useContext(WordsCtx);
  if (!words.length) return null;
  const chunks: Word[][] = [];
  let cur: Word[] = [];
  for (const w of words) {
    // guillemets / ponctuation isolés : jamais affichés seuls, ils ne servent qu'à couper la phrase
    if (/^[«»"“”'’,.;:!?…\s]+$/.test(w.text)) {
      if (cur.length && /[.,;:?!…]/.test(w.text)) { chunks.push(cur); cur = []; }
      continue;
    }
    cur.push(w);
    if (cur.length >= 5 || /[.,;:?!…»]$/.test(w.text)) {
      chunks.push(cur);
      cur = [];
    }
  }
  if (cur.length) chunks.push(cur);
  const idx = chunks.findIndex((c, i) => frame >= c[0].f - 2 && (i === chunks.length - 1 || frame < chunks[i + 1][0].f - 2));
  if (idx < 0) return null;
  const chunk = chunks[idx];
  const last = chunk[chunk.length - 1];
  if (frame > last.e + 18 && idx === chunks.length - 1) return null;
  const inP = interpolate(frame - (chunk[0].f - 2), [0, 4], [0, 1], { extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", top, left: 70, right: 70, display: "flex", justifyContent: "center" }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          columnGap: 14,
          padding: "12px 26px",
          borderRadius: 18,
          background: "rgba(8,6,5,0.55)",
          backdropFilter: "blur(6px)",
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: 46,
          lineHeight: 1.2,
          opacity: inP,
          transform: `translateY(${(1 - inP) * 8}px)`,
        }}
      >
        {chunk.map((w, i) => {
          const on = frame >= w.f - 1 && frame <= w.e + 1;
          return (
            <span key={i} style={{ color: on ? GOLD : "rgba(255,255,255,0.94)" }}>
              {w.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// ---------- logo : petite apparition au début puis discret en haut à droite ----------
export const Brand: React.FC<{ logo?: string; wide?: boolean }> = ({ logo = "logo.png", wide }) => {
  const f = useCurrentFrame();
  const p = spring({ frame: f - 4, fps: FPS, config: { damping: 13 } });
  return (
    <div style={{ position: "absolute", right: 46, top: 300, width: wide ? 150 : 96, height: wide ? 75 : 96, transform: `scale(${p})`, opacity: 0.92 }}>
      <Img src={staticFile(logo)} style={{ width: "100%", height: "100%", objectFit: "contain", filter: wide ? "none" : "drop-shadow(0 4px 14px rgba(0,0,0,0.6))" }} />
    </div>
  );
};

// Carte de fin : playlist en bio + chaîne YouTube. `from` = début de la scène « outro » (sinon les 75 dernières images).
export const EndCard: React.FC<{ total: number; sources: string; from?: number; headline?: string; site?: string; brand?: "rythmikhits" | "googjet" }> = ({ total, sources, from, headline, site, brand = "rythmikhits" }) => {
  const f = useCurrentFrame();
  const start = from ?? total - END_CARD + 10;
  if (f < start - 8) return null;
  const k = f - start;
  const fade = interpolate(k, [-8, 6], [0, 1], { extrapolateRight: "clamp" });
  const p = spring({ frame: k, fps: FPS, config: { damping: 12 } });
  const q = spring({ frame: k - 18, fps: FPS, config: { damping: 12 } });
  const bob = Math.sin(k / 4) * 16;
  const breathe = 1 + 0.035 * Math.sin(k / 6);
  const sweep = ((k * 14) % 900) - 300;
  const pulse = 1 + 0.06 * Math.max(0, Math.sin(k / 3.5));
  if (brand === "googjet") {
    // carte de fin Googjet : une action, le logo, le site, la mention commerciale
    return (
      <div style={{ position: "absolute", inset: 0, background: `rgba(10,7,5,${0.96 * fade})`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 40, opacity: fade, fontFamily: FONT }}>
        {headline && <div style={{ fontWeight: 900, fontSize: 64, lineHeight: 1.1, color: "white", textAlign: "center", maxWidth: 900, transform: `scale(${0.8 + 0.2 * p})`, opacity: p }}>{headline}</div>}
        <Img src={staticFile("brands/googjet-white.png")} style={{ width: 460, transform: `scale(${(0.8 + 0.2 * p) * breathe})` }} />
        <div style={{ position: "relative", overflow: "hidden", fontWeight: 900, fontSize: 64, color: "#111", background: "#F4EFE6", padding: "14px 44px", borderRadius: 40, opacity: q, transform: `scale(${pulse})` }}>{site ?? "googjet.com"}<div style={{ position: "absolute", top: 0, bottom: 0, left: sweep, width: 120, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.75), transparent)", transform: "skewX(-20deg)" }} /></div>
        <div style={{ fontWeight: 800, fontSize: 28, letterSpacing: 2, color: "rgba(255,255,255,0.7)", opacity: q }}>PUBLICITÉ · LIENS AFFILIÉS, SANS SURCOÛT</div>
        {/* partenaire : playlists Rythmik Hits */}
        <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "16px 28px", borderRadius: 28, background: "rgba(255,255,255,0.08)", border: "2px solid rgba(255,255,255,0.18)", opacity: q, marginTop: 20 }}>
          <Img src={staticFile("logo.png")} style={{ width: 90, height: 90, borderRadius: 12 }} />
          <div>
            <div style={{ fontWeight: 900, fontSize: 38, color: "white" }}>🎧 La playlist du voyage</div>
            <div style={{ fontWeight: 800, fontSize: 34, color: GOLD }}>www.rythmikhits.com · dispo en bio</div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div style={{ position: "absolute", inset: 0, background: `rgba(10,7,5,${0.96 * fade})`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24, opacity: fade, fontFamily: FONT }}>
      {/* appel à l'action principal (structure V4) : une seule action, en premier */}
      {headline && <div style={{ fontWeight: 900, fontSize: 60, lineHeight: 1.1, color: "white", textAlign: "center", maxWidth: 900, transform: `scale(${0.8 + 0.2 * p})`, opacity: p }}>{headline}</div>}
      <Img src={staticFile("logo-cut.png")} style={{ width: headline ? 220 : 300, transform: `scale(${(0.7 + 0.3 * p) * breathe}) rotate(${Math.sin(k / 9) * 2}deg)` }} />
      {/* 1. playlist en bio, flèche vers le haut (la bio est en haut du profil) */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", opacity: p, transform: `translateY(${(1 - p) * 40}px)` }}>
        <svg width={70} height={70} viewBox="0 0 70 70" style={{ transform: `translateY(${bob}px)` }}>
          <path d="M35 8 L60 36 H45 V62 H25 V36 H10 Z" fill={GOLD} />
        </svg>
        <div style={{ position: "relative", overflow: "hidden", fontWeight: 900, fontSize: 54, color: "#111", background: GOLD, padding: "14px 36px", borderRadius: 40, transform: `scale(${breathe})` }}>PLAYLIST DISPO EN BIO<div style={{ position: "absolute", top: 0, bottom: 0, left: sweep, width: 120, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.75), transparent)", transform: "skewX(-20deg)" }} /></div>
      </div>
      {/* 2. chaîne YouTube */}
      <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "18px 28px", borderRadius: 28, background: "rgba(255,255,255,0.08)", border: "2px solid rgba(255,255,255,0.18)", opacity: q, transform: `translateY(${(1 - q) * 40}px)` }}>
        <svg width={96} height={68} viewBox="0 0 96 68"><rect width={96} height={68} rx={18} fill="#FF0000" /><path d="M38 18 L66 34 L38 50 Z" fill="white" /></svg>
        <div>
          <div style={{ fontWeight: 900, fontSize: 40, color: "white" }}>Abonne-toi sur YouTube</div>
          <div style={{ fontWeight: 800, fontSize: 34, color: GOLD }}>@rythmikhits</div>
        </div>
      </div>
      <div style={{ fontWeight: 900, fontSize: 36, color: "white", background: "#FF0000", padding: "12px 40px", borderRadius: 12, opacity: q, transform: `scale(${pulse})` }}>S'ABONNER</div>
      {site && <div style={{ fontWeight: 900, fontSize: 44, color: GOLD, opacity: q }}>{site}</div>}
      {/* partenaire voyage : Googjet (liens affiliés) */}
      <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "12px 24px", borderRadius: 22, background: "#F4EFE6", opacity: q }}>
        <Img src={staticFile("brands/googjet.png")} style={{ height: 60 }} />
        <div>
          <div style={{ fontWeight: 900, fontSize: 30, color: "#111" }}>Partenaire voyage : www.googjet.com</div>
          <div style={{ fontWeight: 800, fontSize: 20, letterSpacing: 1, color: "#555" }}>VOLS · HÔTELS · ACTIVITÉS — PUBLICITÉ, LIENS AFFILIÉS</div>
        </div>
      </div>
      <div style={{ fontSize: 24, color: "rgba(255,255,255,0.55)", marginTop: 6 }}>{sources}</div>
    </div>
  );
};

// ---------- effets sonores ----------
export type Cue = { at: number; name: "whoosh" | "swipe" | "pop" | "tick" | "reveal" | "impact" | "disc" | "bell"; vol?: number };
const BASE_VOL: Record<Cue["name"], number> = { whoosh: 0.16, swipe: 0.12, pop: 0.14, tick: 0.1, reveal: 0.16, impact: 0.2, disc: 0.16, bell: 0.3 };
export const Sfx: React.FC<{ cues: Cue[] }> = ({ cues }) => (
  <>
    {cues.map((c, i) => (
      <Sequence key={i} from={Math.max(0, Math.round(c.at))} durationInFrames={40} layout="none">
        <Html5Audio src={staticFile(`sfx/${c.name}.wav`)} volume={c.vol ?? BASE_VOL[c.name]} />
      </Sequence>
    ))}
  </>
);
