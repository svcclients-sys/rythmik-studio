import React from "react";
import { AbsoluteFill, Easing, Html5Audio, Img, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Cue, EndCard, FONT, FPS, Scene, Sfx, Voice, WordsCtx, buildTimeline, keyFrame, totalFrames, useMouth } from "../studio/engine";
import { Fox } from "../illustre/Fox";
import { Presenter } from "../illustre/Presenter";

// Style « reel » : vraies photos plein écran (zoom lent), un plan toutes les 1,5 à 3 s,
// gros sous-titres mot à mot dans la zone visible des réseaux, présentateur en incrustation
// seulement à l'accroche et au CTA. Bruitage sur chaque coupe.

export type Move = "in" | "out" | "left" | "right" | "up";
export type Shot = {
  scene: string; // ligne du script où le plan commence
  at?: string; // mot déclencheur dans la ligne (sinon début de la ligne)
  img: string; // chemin dans public/
  move?: Move;
  focus?: [number, number]; // point d'intérêt (0-1) pour le cadrage
  big?: string; // gros texte sur l'image
  small?: string; // petit texte sous le gros
  tone?: "gold" | "green" | "red" | "white";
  credit?: string; // crédit photo affiché en tout petit
};
export type ReelCfg = {
  brand: "googjet" | "rythmikhits";
  shots: Shot[];
  pub?: { scene: string; main: "googjet" | "rythmikhits"; partner?: "googjet" | "rythmikhits"; items: string[] };
  cta: { label: string; site: string };
  mention?: string; // ex. « PUBLICITÉ · LIENS AFFILIÉS »
};

const TONE = { gold: "#F2C14E", green: "#3DDC84", red: "#FF4D4D", white: "#FFFFFF" };
const SITES = { googjet: "www.googjet.com", rythmikhits: "www.rythmikhits.com" };
const LOGOS = { googjet: "brands/googjet-white.png", rythmikhits: "logo.png" };

const Photo: React.FC<{ shot: Shot; t: number; len: number }> = ({ shot, t, len }) => {
  const p = Math.min(1, t / Math.max(1, len));
  const m = shot.move ?? "in";
  const [fx, fy] = shot.focus ?? [0.5, 0.5];
  const s = m === "out" ? 1.22 - 0.14 * p : 1.08 + 0.14 * p;
  const dx = m === "left" ? 50 - 100 * p : m === "right" ? -50 + 100 * p : 0;
  const dy = m === "up" ? 40 - 80 * p : 0;
  // petite secousse d'entrée pour marquer la coupe
  const punch = 1 + 0.06 * Math.exp(-t / 3);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <Img
        src={staticFile(shot.img)}
        style={{
          position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: `${fx * 100}% ${fy * 100}%`,
          transform: `translate(${dx}px, ${dy}px) scale(${s * punch})`, transformOrigin: `${fx * 100}% ${fy * 100}%`,
          filter: "contrast(1.08) saturate(1.12)",
        }}
      />
      {/* lisibilité : dégradés haut et bas + vignette */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.65) 100%)" }} />
      <AbsoluteFill style={{ boxShadow: "inset 0 0 220px rgba(0,0,0,0.55)" }} />
      {/* flash blanc très court à la coupe */}
      <AbsoluteFill style={{ background: "white", opacity: Math.max(0, 0.35 - t * 0.12) }} />
    </AbsoluteFill>
  );
};

const BigText: React.FC<{ shot: Shot; t: number }> = ({ shot, t }) => {
  if (!shot.big) return null;
  const k = spring({ frame: t - 2, fps: FPS, config: { damping: 12, mass: 0.6 } });
  const c = TONE[shot.tone ?? "white"];
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 430, textAlign: "center", fontFamily: FONT, transform: `scale(${0.7 + 0.3 * k})`, opacity: k }}>
      <div style={{ fontWeight: 900, fontSize: shot.big.length > 12 ? 92 : 140, lineHeight: 1, color: c, letterSpacing: -3, textShadow: "0 6px 0 rgba(0,0,0,0.35), 0 0 40px rgba(0,0,0,0.6)", WebkitTextStroke: "3px rgba(0,0,0,0.35)" }}>{shot.big}</div>
      {shot.small && (
        <div style={{ display: "inline-block", marginTop: 22, fontWeight: 900, fontSize: 44, letterSpacing: 2, color: "#111", background: "#fff", padding: "8px 24px", borderRadius: 12 }}>{shot.small}</div>
      )}
    </div>
  );
};

// sous-titres : 3 mots max, jamais à cheval sur deux phrases ; les adresses web restent seules et lisibles
const isUrl = (t: string) => /www|\.com/i.test(t);
const chunkWords = (words: { text: string; f: number; e: number }[]) => {
  const out: (typeof words)[] = [];
  let cur: typeof words = [];
  for (const w of words) {
    if (isUrl(w.text) && cur.length) { out.push(cur); cur = []; }
    cur.push(w);
    if (cur.length >= 3 || /[.,;:!?…]$/.test(w.text) || isUrl(w.text)) { out.push(cur); cur = []; }
  }
  if (cur.length) out.push(cur);
  return out;
};
const BigCaptions: React.FC<{ accent: string; chunks: { text: string; f: number; e: number }[][] }> = ({ accent, chunks }) => {
  const f = useCurrentFrame();
  const ci = chunks.findIndex((c, i) => f >= c[0].f - 2 && (i === chunks.length - 1 || f < chunks[i + 1][0].f - 2) && f < c[c.length - 1].e + 12);
  if (ci < 0) return null;
  const group = chunks[ci];
  const wi = group.findIndex((w) => f >= w.f && f < w.e + 4);
  const pop = wi >= 0 ? spring({ frame: f - group[wi].f, fps: FPS, config: { damping: 14, mass: 0.4 } }) : 0;
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 1150, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0 26px", fontFamily: FONT }}>
      {group.map((w, j) => {
        const on = j === wi;
        const url = isUrl(w.text);
        const txt = url ? w.text.replace(/[,;:!?…«»]|\.$/g, "").toLowerCase() : w.text.replace(/[,.;:!?…«»]/g, "").toUpperCase();
        return (
          <span key={j} style={{
            fontWeight: 900, fontSize: url ? 66 : 82, lineHeight: 1.12, color: on || url ? accent : "#fff",
            transform: on ? `scale(${1 + 0.08 * pop})` : undefined, display: "inline-block",
            textShadow: "0 5px 0 #000, 0 0 18px rgba(0,0,0,0.85)", WebkitTextStroke: "2px #000",
          }}>{txt}</span>
        );
      })}
    </div>
  );
};

export function makeReel(script: { id: string; sec: number; text: string; part?: string }[], voiceJson: unknown, cfg: ReelCfg) {
  const voice = voiceJson as Voice;
  const TL: Scene[] = buildTimeline(script, voice);
  const FRAMES = totalFrames(TL);
  const at = (scene: string, key?: string) => {
    const sc = TL.find((s) => s.id === scene)!;
    return key ? keyFrame(sc, key, 0) : sc.from;
  };
  const outro = TL.find((x) => x.id === "outro")!;
  const hook = TL[0];
  const SH = cfg.shots.map((s) => ({ ...s, start: at(s.scene, s.at) })).sort((a, b) => a.start - b.start);
  const ENDS = SH.map((s, i) => (i + 1 < SH.length ? SH[i + 1].start : outro.from + outro.frames));
  const pubSc = cfg.pub ? TL.find((x) => x.id === cfg.pub!.scene)! : undefined;
  const CUES: Cue[] = SH.map((s, i) => ({ at: s.start, name: i === 0 ? "impact" : s.big ? "pop" : "whoosh", vol: 0.5 }));
  const accent = cfg.brand === "googjet" ? "#4BA3FF" : "#F2C14E";
  const allWords: { text: string; f: number; e: number }[] = [];
  for (const sc of TL) for (const w of sc.words) {
    const ww = { ...w, f: w.f + sc.from, e: w.e + sc.from };
    if (/^[«»"“”'’,.;:!?…\s]+$/.test(w.text)) { if (allWords.length) allWords[allWords.length - 1].text += w.text.trim(); }
    else allWords.push(ww);
  }
  const CHUNKS = chunkWords(allWords);

  const Host: React.FC = () => {
    const f = useCurrentFrame();
    const { open, round, wide } = useMouth(voice, TL);
    // visible pendant l'accroche et le CTA seulement
    const inHook = f < hook.from + hook.frames;
    const inCta = f >= outro.from && f < outro.from + outro.frames - 20;
    const k = inHook ? interpolate(f, [hook.from + hook.frames - 8, hook.from + hook.frames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : inCta ? spring({ frame: f - outro.from, fps: FPS, config: { damping: 14 } }) : 0;
    if (k <= 0.01) return null;
    const W = 440;
    const Who = cfg.brand === "googjet" ? Fox : Presenter;
    return (
      <div style={{ position: "absolute", left: 10, top: 1330 + (1 - k) * 300, width: W, height: 420, overflow: "hidden", opacity: k }}>
        <Who open={open} round={round} wide={wide} expr={inHook ? "surprised" : "smile"} pose={inHook ? "point" : "open"} width={W} />
      </div>
    );
  };

  const Pub: React.FC = () => {
    const f = useCurrentFrame();
    if (!cfg.pub || !pubSc) return null;
    const t = f - pubSc.from;
    if (t < 0 || t > pubSc.frames + 6) return null;
    const k = spring({ frame: t, fps: FPS, config: { damping: 13 } });
    const main = cfg.pub.main, partner = cfg.pub.partner;
    return (
      <div style={{ position: "absolute", left: 50, right: 50, top: 330, fontFamily: FONT, transform: `translateY(${(1 - k) * 60}px)`, opacity: k }}>
        <div style={{ background: "rgba(10,14,26,0.86)", borderRadius: 34, padding: "54px 30px", textAlign: "center", border: `3px solid ${accent}` }}>
          <Img src={staticFile(LOGOS[main])} style={{ height: main === "googjet" ? 130 : 190, objectFit: "contain" }} />
          <div style={{ display: "flex", gap: 14, justifyContent: "center", margin: "22px 0" }}>
            {cfg.pub.items.map((it, j) => (
              <span key={it} style={{ fontWeight: 900, fontSize: 46, color: "#111", background: "#fff", padding: "8px 24px", borderRadius: 30, opacity: interpolate(t, [8 + j * 8, 14 + j * 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>{it}</span>
            ))}
          </div>
          <div style={{ fontWeight: 900, fontSize: 74, color: "#fff", letterSpacing: -1 }}>{SITES[main]}</div>
          {partner && (
            <div style={{ marginTop: 26, display: "flex", alignItems: "center", justifyContent: "center", gap: 16, background: "rgba(255,255,255,0.1)", borderRadius: 18, padding: "12px 18px" }}>
              <Img src={staticFile(LOGOS[partner])} style={{ height: partner === "googjet" ? 50 : 84, objectFit: "contain" }} />
              <span style={{ fontWeight: 800, fontSize: 46, color: "#F2C14E" }}>{SITES[partner]}</span>
            </div>
          )}
          {cfg.mention && <div style={{ marginTop: 20, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: "#cfd6e4" }}>{cfg.mention}</div>}
        </div>
      </div>
    );
  };

  const Component: React.FC = () => {
    const f = useCurrentFrame();
    const idx = Math.max(0, SH.findIndex((s, i) => f >= s.start && f < ENDS[i]));
    const cur = SH[idx];
    const t = f - cur.start;
    const endStart = outro.from + outro.frames - 75;
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <WordsCtx.Provider value={allWords}>
          <Photo shot={cur} t={t} len={ENDS[idx] - cur.start} />
          <BigText shot={cur} t={t} />
          {cur.credit && <div style={{ position: "absolute", left: 24, top: 1880, fontFamily: FONT, fontSize: 20, color: "rgba(255,255,255,0.75)", textShadow: "0 1px 3px #000" }}>📷 {cur.credit}</div>}
          <Pub />
          {/* logo de la marque, discret en haut */}
          <div style={{ position: "absolute", left: 0, right: 0, top: 150, display: "flex", justifyContent: "center", opacity: 0.92 }}>
            <Img src={staticFile(LOGOS[cfg.brand])} style={{ height: cfg.brand === "googjet" ? 84 : 120, objectFit: "contain", filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.6))" }} />
          </div>
          {f < endStart && <BigCaptions accent={accent} chunks={CHUNKS} />}
          <Host />
          <Sfx cues={CUES} />
          {voice.audio && <Html5Audio src={staticFile(voice.audio)} />}
          <EndCard total={FRAMES} sources="" from={endStart} headline={cfg.cta.label} site={cfg.cta.site} brand={cfg.brand} />
        </WordsCtx.Provider>
      </AbsoluteFill>
    );
  };
  return { Component, FRAMES };
}

export const ease = Easing.inOut(Easing.cubic);
