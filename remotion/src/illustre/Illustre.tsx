import React from "react";
import { AbsoluteFill, Html5Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";

import { Brand, Captions, Cue, EndCard, FONT, FPS, Scene, Sfx, Voice, WordsCtx, buildTimeline, keyFrame, totalFrames, useMouth } from "../studio/engine";
import type { Expr, Pose } from "../studio/Guillaume";
import { Presenter } from "./Presenter";
import { Fox } from "./Fox";
import { FigPose, FigSpec, Figure } from "./Figure";
import { Bubble, Icon, IconName, Prop, PropSpec, Stamp, Sticker, Tag } from "./Props";

// Style « illustré » Rythmik Hits : fond papier crème, le présentateur (Presenter.tsx) en grand en bas de l'écran, et au-dessus
// une petite scène où des figurines dessinées en code jouent l'histoire, avec étiquettes et accessoires.
// L'épisode est décrit en « temps forts » (beats) calés sur des mots de la voix : à chaque temps fort, la
// scène change ; les éléments qui restent glissent à leur nouvelle place, les nouveaux apparaissent.

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const GROUND = 1150; // ligne du sol de la scène (pieds des figurines)
const PAPER = "#EFE6D6";

export type Item =
  | { id: string; t: "portrait"; x: number; y?: number; w?: number; h?: number; img: string; pos?: string; name?: string; talk?: boolean; rot?: number; dim?: boolean; accent?: string }
  | { id: string; t: "role"; x: number; y?: number; w?: number; h?: number; icon: IconName; bg?: string; name?: string; talk?: boolean; rot?: number; dim?: boolean; accent?: string }
  | { id: string; t: "fig"; x: number; y?: number; h?: number; fig: FigSpec; name?: string; pose?: FigPose; talk?: boolean; flip?: boolean; item?: "mic" | "phone" | "card"; itemColor?: string; dim?: boolean }
  | { id: string; t: "prop"; x: number; y: number; w: number; prop: PropSpec; rot?: number }
  | { id: string; t: "sticker"; x: number; y: number; text: string; color?: string; size?: number; rot?: number }
  | { id: string; t: "tag"; x: number; y: number; text: string; color?: string; size?: number }
  | { id: string; t: "bubble"; x: number; y: number; text: string; tail?: "left" | "right" | "down"; w?: number; size?: number; think?: boolean }
  | { id: string; t: "stamp"; x: number; y: number; text: string; color?: string; size?: number }
  | { id: string; t: "count"; x: number; y: number; to: number; decimals?: number; prefix?: string; suffix?: string; label?: string };

// keep : true = reprend tous les éléments du temps fort précédent ; liste = seulement ceux-là. drop : à retirer.
export type Beat = { scene: string; at?: string; items: Item[]; keep?: boolean | string[]; drop?: string[]; host?: { expr?: Expr; pose?: Pose }; sfx?: Cue["name"] };
export type IllustreCfg = {
  folder: string; tag?: string; cast?: Record<string, FigSpec>; beats: Beat[];
  // options du style « référence » : renard Googjet, titre-question à l'accroche, scène de fin et carte de fin de marque
  host?: "presenter" | "fox"; brand?: "rythmikhits" | "googjet";
  title?: { scene: string; top: string; accent: string };
  end?: string; cta?: { label: string; site: string };
  bell?: boolean; // cloche (son + icône) juste après la question choc d'ouverture ; activée par défaut
};

type Placed = { start: number; items: Item[]; host?: Beat["host"] };

const resolve = (tl: Scene[], beats: Beat[]): Placed[] => {
  const out: Placed[] = [];
  let prev: Item[] = [];
  for (const b of beats) {
    const sc = tl.find((s) => s.id === b.scene);
    if (!sc) continue;
    const start = b.at ? keyFrame(sc, b.at) - 3 : sc.from;
    let base: Item[] = b.keep === true ? prev : Array.isArray(b.keep) ? prev.filter((i) => (b.keep as string[]).includes(i.id)) : [];
    if (b.drop) base = base.filter((i) => !b.drop!.includes(i.id));
    const ids = new Set(b.items.map((i) => i.id));
    const items = [...base.filter((i) => !ids.has(i.id)), ...b.items];
    out.push({ start, items, host: b.host });
    prev = items;
  }
  return out.sort((a, b) => a.start - b.start);
};

// ---------- fond papier avec petits motifs musicaux ----------
const Paper: React.FC = () => {
  const f = useCurrentFrame();
  const icons = ["note", "disc", "mic", "star", "box"];
  const cells: React.ReactNode[] = [];
  for (let r = 0; r < 15; r++)
    for (let c = 0; c < 9; c++) {
      const k = icons[(r * 3 + c * 2) % icons.length];
      const x = c * 130 + (r % 2) * 65 + 10;
      const y = r * 135 + 20 - ((f * 0.4) % 135);
      const col = "rgba(150,120,80,0.11)";
      cells.push(
        <g key={`${r}-${c}`} transform={`translate(${x} ${y})`}>
          {k === "note" && <path d="M10 26 L10 4 L26 0 L26 20" stroke={col} strokeWidth={4} fill="none" />}
          {k === "note" && <circle cx={7} cy={27} r={5} fill={col} />}
          {k === "disc" && <circle cx={16} cy={16} r={13} stroke={col} strokeWidth={5} fill="none" />}
          {k === "mic" && <rect x={10} y={2} width={12} height={22} rx={6} fill={col} />}
          {k === "star" && <path d="M16 2 L20 12 L30 12 L22 19 L25 29 L16 23 L7 29 L10 19 L2 12 L12 12 Z" fill={col} />}
          {k === "box" && <rect x={2} y={8} width={30} height={18} rx={4} stroke={col} strokeWidth={4} fill="none" />}
        </g>,
      );
    }
  return (
    <AbsoluteFill style={{ background: PAPER }}>
      <svg width={1080} height={2100} style={{ position: "absolute", top: 0 }}>{cells}</svg>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(255,255,255,0.35), rgba(0,0,0,0) 60%)" }} />
    </AbsoluteFill>
  );
};

// ---------- rendu d'un élément ----------
const ItemView: React.FC<{ it: Item; folder: string; f: number; talking: boolean }> = ({ it, folder, f, talking }) => {
  switch (it.t) {
    case "portrait": {
      // photo officielle posée sur la scène comme un portrait encadré, avec ombre au sol et nom
      const w = it.w ?? 380;
      const h = it.h ?? 440;
      const bounce = it.talk && talking ? 1 + 0.015 * Math.abs(Math.sin(f / 4)) : 1;
      return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", opacity: it.dim ? 0.45 : 1, filter: it.dim ? "grayscale(0.85)" : undefined }}>
          <div style={{ transform: `rotate(${it.rot ?? 0}deg) scale(${bounce})`, transformOrigin: "50% 100%", background: "white", padding: 12, paddingBottom: 14, borderRadius: 10, boxShadow: "0 14px 22px rgba(60,40,20,0.28)", border: `4px solid ${it.accent ?? "#1E1B18"}` }}>
            <div style={{ width: w, height: h, overflow: "hidden", borderRadius: 6 }}>
              <Img src={staticFile(`${folder}/${it.img}`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: it.pos ?? "center", transform: `scale(${1.04 + 0.02 * Math.sin(f / 45)})` }} />
            </div>
          </div>
          {it.name && <div style={{ marginTop: -14, zIndex: 1, fontFamily: FONT, fontWeight: 900, fontSize: 34, color: "white", background: it.accent ?? "#1E1B18", padding: "4px 18px", borderRadius: 6, whiteSpace: "nowrap" }}>{it.name}</div>}
          <div style={{ width: w * 0.9, height: 22, marginTop: 6, borderRadius: "50%", background: "rgba(60,40,20,0.15)" }} />
        </div>
      );
    }
    case "role": {
      // carte de rôle (personne fictive) : même cadre que les photos officielles, pictogramme au lieu d'un visage
      const w = it.w ?? 320;
      const h = it.h ?? 360;
      const bounce = it.talk && talking ? 1 + 0.02 * Math.abs(Math.sin(f / 4)) : 1;
      return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", opacity: it.dim ? 0.45 : 1, filter: it.dim ? "grayscale(0.85)" : undefined }}>
          <div style={{ transform: `rotate(${it.rot ?? 0}deg) scale(${bounce})`, transformOrigin: "50% 100%", background: "white", padding: 12, borderRadius: 10, boxShadow: "0 14px 22px rgba(60,40,20,0.28)", border: `4px solid ${it.accent ?? "#1E1B18"}` }}>
            <div style={{ width: w, height: h, borderRadius: 6, background: it.bg ?? "#1F2340", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
              <Icon name={it.icon} size={Math.min(w, h) * 0.72} frame={f} />
            </div>
          </div>
          {it.name && <div style={{ marginTop: -14, zIndex: 1, fontFamily: FONT, fontWeight: 900, fontSize: 34, color: "white", background: it.accent ?? "#1E1B18", padding: "4px 18px", borderRadius: 6, whiteSpace: "nowrap" }}>{it.name}</div>}
          <div style={{ width: w * 0.9, height: 22, marginTop: 6, borderRadius: "50%", background: "rgba(60,40,20,0.15)" }} />
        </div>
      );
    }
    case "fig": {
      const h = it.h ?? 560;
      return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", opacity: it.dim ? 0.45 : 1, filter: it.dim ? "grayscale(0.8)" : undefined }}>
          <Figure spec={it.fig} pose={it.pose} talk={it.talk && talking} frame={f} height={h} flip={it.flip} item={it.item} itemColor={it.itemColor} />
          {it.name && <div style={{ marginTop: -8, fontFamily: FONT, fontWeight: 900, fontSize: 28, color: "white", background: "#1E1B18", padding: "3px 14px", borderRadius: 6, whiteSpace: "nowrap" }}>{it.name}</div>}
        </div>
      );
    }
    case "prop":
      return <div style={{ transform: it.rot ? `rotate(${it.rot}deg)` : undefined }}><Prop spec={it.prop} w={it.w} folder={folder} frame={f} /></div>;
    case "sticker":
      return <Sticker text={it.text} color={it.color} size={it.size} rot={it.rot} />;
    case "tag":
      return <Tag text={it.text} color={it.color} size={it.size} />;
    case "bubble":
      return <Bubble text={it.text} tail={it.tail} w={it.w} size={it.size} think={it.think} />;
    case "stamp":
      return <Stamp text={it.text} color={it.color} size={it.size} />;
    case "count":
      return null;
  }
};

const Count: React.FC<{ it: Extract<Item, { t: "count" }>; k: number }> = ({ it, k }) => {
  const p = interpolate(k, [0, 24], [0, 1], { ...clamp, easing: (t) => 1 - Math.pow(1 - t, 3) });
  const v = (it.to * p).toFixed(it.decimals ?? 0).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return (
    <div style={{ fontFamily: FONT, textAlign: "center" }}>
      <div style={{ fontWeight: 900, fontSize: 110, color: "#1E1B18", lineHeight: 1 }}>{it.prefix}{v}{it.suffix}</div>
      {it.label && <div style={{ marginTop: 6, fontWeight: 900, fontSize: 30, color: "white", background: "#E3121B", padding: "4px 14px", borderRadius: 6, display: "inline-block" }}>{it.label}</div>}
    </div>
  );
};

const grounded = (it: Item) => it.t === "fig" || it.t === "portrait" || it.t === "role";
const anchorOf = (it: Item) => (grounded(it) ? "translate(-50%, -100%)" : "translate(-50%, -50%)");
const posOf = (it: Item) => ({ x: it.x, y: grounded(it) ? (it as { y?: number }).y ?? GROUND : (it as { y: number }).y });

const Stage: React.FC<{ beats: Placed[]; folder: string; talking: boolean }> = ({ beats, folder, talking }) => {
  const f = useCurrentFrame();
  let i = -1;
  for (let k = 0; k < beats.length; k++) if (beats[k].start <= f) i = k;
  if (i < 0) return null;
  const cur = beats[i];
  const prev = i > 0 ? beats[i - 1] : undefined;
  const k = f - cur.start;
  const move = spring({ frame: k, fps: FPS, config: { damping: 18, mass: 0.8 } });
  const nodes: React.ReactNode[] = [];
  // sorties (éléments du temps fort précédent qui disparaissent)
  if (prev && k < 10) {
    for (const it of prev.items) {
      if (cur.items.some((c) => c.id === it.id)) continue;
      const q = interpolate(k, [0, 9], [1, 0], clamp);
      const { x, y } = posOf(it);
      nodes.push(
        <div key={`out-${it.id}`} style={{ position: "absolute", width: "max-content", left: x, top: y, transform: `${anchorOf(it)} scale(${0.6 + 0.4 * q})`, opacity: q, transformOrigin: grounded(it) ? "50% 100%" : "50% 50%" }}>
          {it.t === "count" ? <Count it={it} k={99} /> : <ItemView it={it} folder={folder} f={f} talking={false} />}
        </div>,
      );
    }
  }
  cur.items.forEach((it, n) => {
    const old = prev?.items.find((o) => o.id === it.id);
    const to = posOf(it);
    let x = to.x;
    let y = to.y;
    let sc = 1;
    let op = 1;
    let born = cur.start;
    if (old) {
      const from = posOf(old);
      x = from.x + (to.x - from.x) * move;
      y = from.y + (to.y - from.y) * move;
      // naissance réelle : premier temps fort consécutif où l'élément existe
      for (let j = i; j >= 0 && beats[j].items.some((o) => o.id === it.id); j--) born = beats[j].start;
    } else {
      const p = spring({ frame: k - n * 3, fps: FPS, config: { damping: 11, mass: 0.7 } });
      sc = 0.3 + 0.7 * p;
      op = Math.min(1, p * 1.6);
      if (grounded(it)) y = to.y - (1 - p) * 60;
      if (k - n * 3 < 0) op = 0;
    }
    nodes.push(
      <div key={it.id} style={{ position: "absolute", width: "max-content", left: x, top: y, transform: `${anchorOf(it)} scale(${sc})`, opacity: op, transformOrigin: grounded(it) ? "50% 100%" : "50% 50%", zIndex: grounded(it) ? 1 : 2 }}>
        {it.t === "count" ? <Count it={it} k={f - born} /> : <ItemView it={it} folder={folder} f={f} talking={talking} />}
      </div>,
    );
  });
  return <AbsoluteFill>{nodes}</AbsoluteFill>;
};

// ---------- titre-question de l'accroche (2 lignes, la 2e en couleur, soulignée) ----------
const Title: React.FC<{ top: string; accent: string; from: number; to: number }> = ({ top, accent, from, to }) => {
  const f = useCurrentFrame();
  if (f < from || f > to + 8) return null;
  const k = spring({ frame: f - from, fps: FPS, config: { damping: 12, mass: 0.6 } });
  const k2 = spring({ frame: f - from - 5, fps: FPS, config: { damping: 12, mass: 0.6 } });
  const out = interpolate(f, [to - 4, to + 6], [1, 0], clamp);
  const line = interpolate(f - from, [8, 18], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 420, textAlign: "center", fontFamily: FONT, opacity: out, transform: `scale(${0.96 + 0.04 * out})` }}>
      <div style={{ fontWeight: 900, fontSize: 92, lineHeight: 1.02, color: "#2A2420", letterSpacing: -1, transform: `translateY(${(1 - k) * 30}px)`, opacity: k }}>{top}</div>
      <div style={{ fontWeight: 900, fontSize: 112, lineHeight: 1.05, color: "#8E2A3A", letterSpacing: -1, transform: `scale(${0.7 + 0.3 * k2})`, opacity: k2 }}>{accent}</div>
      <div style={{ margin: "14px auto 0", height: 8, width: 360 * line, background: "#8E2A3A", borderRadius: 4 }} />
    </div>
  );
};

// ---------- cloche : sonne juste après la question choc d'ouverture (et rappelle « active la cloche ») ----------
const Bell: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const k = f - at;
  if (k < 0 || k > 50) return null;
  const p = spring({ frame: k, fps: FPS, config: { damping: 10, mass: 0.5 } });
  const swing = 22 * Math.sin(k / 2.2) * Math.exp(-k / 14);
  const out = interpolate(k, [40, 50], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", right: 60, top: 640, display: "flex", flexDirection: "column", alignItems: "center", opacity: out, transform: `scale(${0.4 + 0.6 * p})` }}>
      <Img src={staticFile("icons3d/bell_3d.png")} style={{ width: 190, transform: `rotate(${swing}deg)`, transformOrigin: "50% 8%", filter: "drop-shadow(0 10px 14px rgba(60,40,20,0.3))" }} />
      <div style={{ marginTop: 4, fontFamily: FONT, fontWeight: 900, fontSize: 30, color: "white", background: "#E3121B", padding: "4px 14px", borderRadius: 8, whiteSpace: "nowrap" }}>ACTIVE LA CLOCHE</div>
    </div>
  );
};

// ---------- présentateur en bas, grand, sur le papier ----------
const Host: React.FC<{ voice: Voice; tl: Scene[]; beats: Placed[]; fox?: boolean }> = ({ voice, tl, beats, fox }) => {
  const f = useCurrentFrame();
  const { open, round, wide, energy } = useMouth(voice, tl);
  let h: Placed["host"] = undefined;
  for (const b of beats) if (b.start <= f && b.host) h = b.host;
  const W = 760;
  const scale = W / 600;
  const top = 1110;
  const push = 1 + 0.025 * energy;
  return (
    <div style={{ position: "absolute", left: 540 - W / 2, top, transform: `scale(${push})`, transformOrigin: `50% ${300 * scale}px` }}>
      {fox ? <Fox open={open} round={round} wide={wide} expr={h?.expr ?? "warm"} pose={h?.pose ?? "explain"} width={W} />
        : <Presenter open={open} round={round} wide={wide} expr={h?.expr ?? "warm"} pose={h?.pose ?? "explain"} width={W} />}
    </div>
  );
};

export function makeIllustre(script: { id: string; sec: number; text: string }[], voiceJson: unknown, cfg: IllustreCfg) {
  const voice = voiceJson as Voice;
  const TL: Scene[] = buildTimeline(script, voice);
  const FRAMES = totalFrames(TL);
  const BEATS = resolve(TL, cfg.beats);
  const CUES: Cue[] = (() => {
    const c: Cue[] = [{ at: 2, name: "reveal" }];
    cfg.beats.forEach((b, i) => {
      const at = BEATS[i]?.start;
      if (at === undefined || i === 0) return;
      c.push({ at: at, name: b.sfx ?? (b.at ? "pop" : "whoosh"), vol: b.sfx ? undefined : 0.1 });
    });
    return c;
  })();
  const outro = TL.find((x) => x.id === (cfg.end ?? "outro"))!;
  // cloche : fin du premier mot portant « ? » dans l'accroche (sinon fin de la première phrase)
  const first = TL[0];
  const qw = first.words.find((w) => /\?/.test(w.text)) ?? first.words.find((w) => /[.!?]$/.test(w.text)) ?? first.words[first.words.length - 1];
  const BELL = cfg.bell === false || !qw ? -1 : first.from + qw.e + 2;
  if (BELL >= 0) CUES.push({ at: BELL, name: "bell" });
  const titleSc = cfg.title ? TL.find((x) => x.id === cfg.title!.scene) : undefined;

  const Component: React.FC = () => {
    const f = useCurrentFrame();
    const sc = TL.find((s) => f >= s.from && f < s.from + s.frames);
    const lf = sc ? f - sc.from : 0;
    const talking = sc ? sc.words.some((w) => lf >= w.f && lf <= w.e + 2) : false;
    return (
      <AbsoluteFill style={{ background: PAPER }}>
        <Paper />
        <Stage beats={BEATS} folder={cfg.folder} talking={talking} />
        <Host voice={voice} tl={TL} beats={BEATS} fox={cfg.host === "fox"} />
        {cfg.title && titleSc && <Title top={cfg.title.top} accent={cfg.title.accent} from={titleSc.from} to={titleSc.from + titleSc.frames} />}
        {voice.audio && <Html5Audio src={staticFile(voice.audio)} />}
        <Sfx cues={CUES} />
        {BELL >= 0 && <Bell at={BELL} />}
        {TL.map((s) => (
          <Sequence key={s.id} from={s.from} durationInFrames={s.frames} layout="none">
            <WordsCtx.Provider value={s.words}>
              <Captions top={1790} />
            </WordsCtx.Provider>
          </Sequence>
        ))}
        {cfg.tag && (
          <div style={{ position: "absolute", left: 40, top: 300, fontFamily: FONT, fontWeight: 900, fontSize: 26, color: "white", background: "#E3121B", padding: "6px 16px", borderRadius: 6, opacity: interpolate(f, [5, 12, 110, 125], [0, 1, 1, 0], clamp) }}>{cfg.tag}</div>
        )}
        {cfg.brand === "googjet" ? <Brand logo="brands/googjet.png" wide /> : <Brand />}
        <AbsoluteFill style={{ zIndex: 10 }}>
          <EndCard total={FRAMES} from={outro.from} sources="" brand={cfg.brand} headline={cfg.cta?.label} site={cfg.cta?.site} />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  };
  return { Component, FRAMES };
}
