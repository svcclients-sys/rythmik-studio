import React from "react";
import { AbsoluteFill, Easing, Html5Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Brand, Captions, Cue, EndCard, FONT, FPS, Scene, Sfx, Voice, WordsCtx, buildTimeline, keyFrame, totalFrames, useMouth } from "../studio/engine";
import { Presenter } from "../illustre/Presenter";
import { Fox } from "../illustre/Fox";
import type { Expr } from "../studio/Guillaume";
import { BgVariant, PALETTE, PremiumBackground } from "./Background";
import { FilmStrip3D, StripCam } from "./FilmStrip3D";

// Moteur « pellicule » : en haut la question, au milieu la pellicule 3D qui MONTRE, en bas le
// présentateur original qui RACONTE, derrière un fond premium. Tout est calé sur la voix.
type Pose = React.ComponentProps<typeof Presenter>["pose"];

export type Shot = {
  scene: string; // id de la ligne du script
  at?: string; // mot déclencheur (sinon début de la scène)
  cam?: Partial<StripCam>; // nouvelle position de la pellicule (transition douce)
  host?: { expr?: Expr; pose?: Pose };
  sfx?: Cue["name"];
};
export type CinemaCfg = {
  // choc : écran plein dès l'image 0 (format court) — lignes du gros texte, durée en images (défaut 42)
  hook: { kicker: string; question: string; chapters?: { scene: string; at?: string; kicker: string }[]; choc?: { lines: string[]; frames?: number } };
  // render(t, k) : t = images depuis le début de la case ; k(mot, scène?) = image du mot, relative à ce début
  frames: { from: string; at?: string; render: (t: number, k: (key: string, scene?: string) => number) => React.ReactNode; label?: string }[];
  shots: Shot[];
  // Structure V4 : mention commerciale pendant la partie « pub », appel à l'action unique sur la carte de fin
  pub?: { mention?: string; from?: string }; // from = scène où commence la partie commerciale (mention affichée à partir de là)
  cta?: { label: string; site?: string };
  brand?: "rythmikhits" | "googjet"; // marque de la vidéo (logo en haut à droite, carte de fin)
};

// Titres de chapitre automatiques quand le script porte des « part » (structure V4)
const PART_LABEL: Record<string, string> = { probleme: "LE PROBLÈME", solution: "LA SOLUTION", surprise: "LA SURPRISE", pub: "BON PLAN", cta: "À TOI" };

const BASE: StripCam = { offset: 0, rotX: 8, rotY: -16, rotZ: 0, z: 0, y: 0, focus: 0, enter: 0 };
const MOVE = 20; // durée d'une transition de caméra (images)

export function makeCinema(script: { id: string; sec: number; text: string; part?: string }[], voiceJson: unknown, cfg: CinemaCfg) {
  const voice = voiceJson as Voice;
  const TL: Scene[] = buildTimeline(script, voice);
  const FRAMES = totalFrames(TL);
  const at = (scene: string, key?: string) => {
    const sc = TL.find((s) => s.id === scene)!;
    return key ? keyFrame(sc, key, 0) : sc.from; // keyFrame renvoie déjà une image absolue
  };
  const SHOTS = cfg.shots.map((s) => ({ ...s, start: at(s.scene, s.at) })).sort((a, b) => a.start - b.start);
  const FR = cfg.frames.map((fr) => ({ ...fr, start: at(fr.from, fr.at) }));
  const autoChapters = script
    .filter((l, i) => l.part && l.part !== "hook" && l.part !== (script[i - 1]?.part ?? "") && PART_LABEL[l.part])
    .map((l) => ({ scene: l.id, kicker: PART_LABEL[l.part!] }));
  const CHAPTERS = (cfg.hook.chapters ?? autoChapters).map((c) => ({ ...c, at: (c as { at?: string }).at, start: at(c.scene, (c as { at?: string }).at) }));
  const PUB = script.filter((l) => l.part === "pub").map((l) => TL.find((x) => x.id === l.id)!).filter(Boolean);
  const outro = TL.find((x) => x.id === "outro");
  const CUES: Cue[] = SHOTS.filter((s) => s.sfx).map((s) => ({ at: s.start, name: s.sfx! }));

  // position de la pellicule à l'image f : chaque plan part de l'état précédent (fondu de caméra)
  const camAt = (f: number): StripCam => {
    let cur: StripCam = { ...BASE };
    for (const s of SHOTS) {
      if (s.start > f) break;
      if (!s.cam) continue;
      const k = interpolate(f, [s.start, s.start + MOVE], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
      const next: StripCam = { ...cur, ...s.cam };
      const mix = {} as StripCam;
      (Object.keys(next) as (keyof StripCam)[]).forEach((key) => {
        const a = cur[key];
        const b = next[key];
        (mix as Record<string, unknown>)[key] = typeof a === "number" && typeof b === "number" ? a + (b - a) * k : b;
      });
      cur = mix;
    }
    // respiration permanente très légère : la pellicule n'est jamais figée
    return { ...cur, rotY: cur.rotY + Math.sin(f / 50) * 1.2, rotX: cur.rotX + Math.sin(f / 70) * 0.6 };
  };

  const Hook: React.FC<{ variant: BgVariant }> = ({ variant }) => {
    const f = useCurrentFrame();
    const p = PALETTE[variant];
    const dark = variant === "nuit";
    const pop = spring({ frame: f, fps: FPS, config: { damping: 14, mass: 0.6 } });
    const words = cfg.hook.question.split(" ");
    let ch = { text: cfg.hook.kicker, start: 0 };
    for (const c of CHAPTERS) if (c.start <= f) ch = { text: c.kicker, start: c.start };
    const chPop = ch.start ? spring({ frame: f - ch.start, fps: FPS, config: { damping: 12 } }) : 1;
    return (
      <div style={{ position: "absolute", left: 70, top: 236, width: 840, transform: `translateY(${(1 - pop) * -30}px)`, opacity: pop }}>
        <div style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 30, letterSpacing: 3, color: dark ? "#0E1424" : "#FFFFFF", background: p.accent, padding: "6px 16px", borderRadius: 6, transform: `scale(${0.85 + 0.15 * chPop})`, transformOrigin: "0 50%" }}>
          {ch.text}
        </div>
        <div style={{ marginTop: 14, fontFamily: FONT, fontWeight: 900, fontSize: 64, lineHeight: 1.08, color: p.text, textShadow: dark ? "0 4px 18px rgba(0,0,0,0.5)" : "none" }}>
          {words.map((w, i) => {
            const k = spring({ frame: f - 2 - i * 2, fps: FPS, config: { damping: 16 } });
            return (
              <span key={i} style={{ display: "inline-block", marginRight: 16, transform: `translateY(${(1 - k) * 24}px)`, opacity: k }}>{w}</span>
            );
          })}
        </div>
      </div>
    );
  };

  // Écran « choc » : le chiffre en très grand dès la première image, puis il s'efface vers la pellicule
  const CHOC = cfg.hook.choc;
  const CHOC_END = CHOC?.frames ?? 42;
  const Choc: React.FC<{ variant: BgVariant }> = ({ variant }) => {
    const f = useCurrentFrame();
    if (!CHOC || f > CHOC_END + 12) return null;
    const p = PALETTE[variant];
    const out = interpolate(f, [CHOC_END, CHOC_END + 12], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const beat = 1 + 0.04 * Math.max(0, Math.sin((f / FPS) * Math.PI * 3));
    return (
      <AbsoluteFill style={{ zIndex: 5, opacity: out, background: `radial-gradient(circle at 50% 45%, rgba(10,12,24,0.55), rgba(10,12,24,0.92))`, alignItems: "center", justifyContent: "center" }}>
        <div style={{ transform: `scale(${beat * (0.9 + 0.1 * out)})`, textAlign: "center", marginTop: -260 }}>
          {CHOC.lines.map((l, i) => (
            <div key={i} style={{ fontFamily: FONT, fontWeight: 900, fontSize: i === 0 ? 150 : 120, lineHeight: 1.05, color: i === CHOC.lines.length - 1 ? p.accent : "#FFFFFF", textShadow: "0 8px 30px rgba(0,0,0,0.6)", letterSpacing: -2 }}>
              {l}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    );
  };

  // Bandeau « réponds en commentaire » pendant la ligne « question »
  const QUESTION = TL.find((x) => x.id === "question");
  const AskComment: React.FC<{ variant: BgVariant }> = ({ variant }) => {
    const f = useCurrentFrame();
    if (!QUESTION || f < QUESTION.from || f > QUESTION.from + QUESTION.frames) return null;
    const p = PALETTE[variant];
    const k = spring({ frame: f - QUESTION.from, fps: FPS, config: { damping: 12 } });
    return (
      <div style={{ position: "absolute", left: 0, right: 0, top: 1000, display: "flex", justifyContent: "center", zIndex: 6, transform: `scale(${k})` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, background: p.accent, borderRadius: 60, padding: "18px 38px", boxShadow: "0 10px 30px rgba(0,0,0,0.45)" }}>
          <svg width="54" height="50" viewBox="0 0 54 50"><path d="M6 4 H48 Q52 4 52 8 V32 Q52 36 48 36 H22 L10 46 V36 H6 Q2 36 2 32 V8 Q2 4 6 4 Z" fill="#0E1424" /><circle cx="16" cy="20" r="4" fill="#fff" /><circle cx="27" cy="20" r="4" fill="#fff" /><circle cx="38" cy="20" r="4" fill="#fff" /></svg>
          <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 46, color: "#0E1424" }}>RÉPONDS EN COMMENTAIRE</span>
        </div>
      </div>
    );
  };

  // Mention commerciale (obligatoire si lien affilié / partenariat) pendant la partie « pub »
  const Mention: React.FC = () => {
    const f = useCurrentFrame();
    if (!cfg.pub?.mention || !PUB.length) return null;
    const a = cfg.pub.from ? (TL.find((x) => x.id === cfg.pub!.from)?.from ?? PUB[0].from) : PUB[0].from;
    const b = PUB[PUB.length - 1].from + PUB[PUB.length - 1].frames;
    if (f < a || f > b) return null;
    const k = spring({ frame: f - a, fps: FPS, config: { damping: 14 } });
    return (
      <div style={{ position: "absolute", left: 0, right: 0, top: 1010, display: "flex", justifyContent: "center", zIndex: 6, opacity: k }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 30, letterSpacing: 3, color: "#0E1424", background: "rgba(244,239,230,0.95)", padding: "8px 22px", borderRadius: 8 }}>{cfg.pub.mention}</div>
      </div>
    );
  };

  const Host: React.FC = () => {
    const f = useCurrentFrame();
    const { open, round, wide, energy } = useMouth(voice, TL);
    let h: Shot["host"] = undefined;
    for (const s of SHOTS) if (s.start <= f && s.host) h = s.host;
    const W = 760;
    const push = 1 + 0.02 * energy;
    return (
      <div style={{ position: "absolute", left: 540 - W / 2, top: 1110, transform: `scale(${push})`, transformOrigin: `50% ${300 * (W / 600)}px` }}>
        {cfg.brand === "googjet" ? <Fox open={open} round={round} wide={wide} expr={h?.expr ?? "warm"} pose={h?.pose ?? "explain"} width={W} /> : <Presenter open={open} round={round} wide={wide} expr={h?.expr ?? "warm"} pose={h?.pose ?? "explain"} width={W} />}
      </div>
    );
  };

  const Component: React.FC<{ variant: BgVariant }> = ({ variant }) => {
    const f = useCurrentFrame();
    const p = PALETTE[variant];
    const cam = camAt(f);
    const enter = spring({ frame: f - 3, fps: FPS, config: { damping: 18, mass: 0.9 } });
    const frames = FR.map((fr) => fr.render(Math.max(0, f - fr.start), (key, scene) => at(scene ?? fr.from, key) - fr.start));
    return (
      <AbsoluteFill style={{ background: p.base, overflow: "hidden" }}>
        <PremiumBackground variant={variant} />
        <FilmStrip3D frames={frames} cam={{ ...cam, enter }} film={p.film} hole={variant === "nuit" ? "#2A2F45" : "#EDE3D1"} labels={FR.map((x) => x.label ?? "")} />
        <Hook variant={variant} />
        <Host />
        <AskComment variant={variant} />
        <Mention />
        <Choc variant={variant} />
        {voice.audio && <Html5Audio src={staticFile(voice.audio)} />}
        <Sfx cues={[{ at: CHOC ? 0 : 3, name: CHOC ? "impact" : "whoosh" }, ...(CHOC ? [{ at: CHOC_END, name: "whoosh" as const }] : []), ...CUES]} />
        {TL.map((s) => (
          <Sequence key={s.id} from={s.from} durationInFrames={s.frames} layout="none">
            <WordsCtx.Provider value={s.words}>
              <Captions top={1790} />
            </WordsCtx.Provider>
          </Sequence>
        ))}
        <Brand {...(cfg.brand === "googjet" ? { logo: variant === "nuit" ? "brands/googjet-white.png" : "brands/googjet.png", wide: true } : {})} />
        {outro && (
          <AbsoluteFill style={{ zIndex: 10 }}>
            <EndCard total={FRAMES} from={outro.from} sources="" headline={cfg.cta?.label} site={cfg.cta?.site} brand={cfg.brand} />
          </AbsoluteFill>
        )}
      </AbsoluteFill>
    );
  };
  return { Component, FRAMES };
}
