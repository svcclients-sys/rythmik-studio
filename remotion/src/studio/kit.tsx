import React from "react";
import { AbsoluteFill, spring, useCurrentFrame } from "remotion";
import { Guillaume, Expr, Pose, Outfit } from "./Guillaume";
import { Studio, Zone, ZONE_X } from "./Studio";
import { FONT, FPS, RED, Scene, Voice, keyFrame, useIn, useMouth } from "./engine";

// Kit de réalisation commun : plans, caméra (studio + Guillaume), cartes d'illustration.

export type Size = "close" | "medium" | "wide";
export type Shot = { key?: string; zone: Zone; size: Size; pos: "left" | "center" | "right"; expr: Expr; pose: Pose; yaw?: number; look?: number; light?: "warm" | "cool" | "soft" };
export type Cut = Shot & { start: number; end: number };

export const makeCuts = (tl: Scene[], shots: Record<string, Shot[]>, total: number): Cut[] => {
  const list: (Shot & { start: number })[] = [];
  for (const sc of tl) for (const s of shots[sc.id] ?? []) list.push({ ...s, start: s.key ? keyFrame(sc, s.key) - 4 : sc.from });
  return list.map((c, i) => ({ ...c, end: i + 1 < list.length ? list[i + 1].start : total }));
};

// ---------- caméra : studio + Guillaume selon le plan ----------
export const HOST: Record<Size, { w: number; headY: number }> = {
  close: { w: 1150, headY: 1030 },
  medium: { w: 830, headY: 1080 },
  wide: { w: 560, headY: 1170 },
};
export const BG: Record<Size, { z: number; blur: number }> = {
  close: { z: 1.45, blur: 7 },
  medium: { z: 1.2, blur: 4.5 },
  wide: { z: 1.0, blur: 2.5 },
};

export const Camera: React.FC<{ cuts: Cut[]; voice: Voice; tl: Scene[]; outfit: Outfit }> = ({ cuts: CUTS, voice, tl: TL, outfit: OUTFIT }) => {
  const f = useCurrentFrame();
  const cut = CUTS.find((c) => f >= c.start && f < c.end) ?? CUTS[CUTS.length - 1];
  const k = (f - cut.start) / Math.max(1, cut.end - cut.start);
  const settle = spring({ frame: f - cut.start, fps: FPS, config: { damping: 20 } });
  const { open, round, energy } = useMouth(voice, TL);
  // fond
  const bg = BG[cut.size];
  const z = bg.z * (1 + 0.035 * k);
  const targetX = cut.pos === "left" ? 720 : cut.pos === "right" ? 360 : 540;
  const tx = targetX - ZONE_X[cut.zone] * z;
  const ty = 960 - 820 * z;
  // présentateur
  const h = HOST[cut.size];
  const scale = h.w / 600;
  const cx = cut.size === "close" ? 540 : cut.pos === "left" ? 300 : cut.pos === "right" ? 780 : 540;
  const left = cx - h.w / 2;
  const top = h.headY - 300 * scale;
  const push = 1 + 0.025 * k + 0.05 * energy + (1 - settle) * 0.03;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${tx}px, ${ty}px) scale(${z})`, transformOrigin: "0 0", filter: `blur(${bg.blur}px)` }}>
        <Studio light={cut.light ?? "warm"} />
      </div>
      {/* lumière chaude sur le présentateur */}
      <div style={{ position: "absolute", left: cx - 600, top: h.headY - 700, width: 1200, height: 1200, background: "radial-gradient(circle, rgba(255,190,120,0.16), rgba(0,0,0,0) 60%)" }} />
      <div style={{ position: "absolute", left, top, transform: `scale(${push})`, transformOrigin: `50% ${300 * scale}px` }}>
        <Guillaume open={open} round={round} expr={cut.expr} pose={cut.pose} outfit={OUTFIT} yaw={cut.yaw ?? 0} look={cut.look ?? 0} width={h.w} />
      </div>
      {/* bureau au premier plan dans les plans larges */}
      {cut.size === "wide" && <div style={{ position: "absolute", left: 0, right: 0, top: 1660, height: 300, background: "linear-gradient(#2A1A12, #120B08)", borderTop: `6px solid ${RED}` }} />}
      {/* vignette cinéma */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)" }} />
    </AbsoluteFill>
  );
};

// ---------- illustrations ----------
export const card: React.CSSProperties = {
  background: "rgba(18,12,9,0.82)",
  border: "1.5px solid rgba(242,193,78,0.55)",
  borderRadius: 22,
  boxShadow: "0 20px 50px rgba(0,0,0,0.45)",
  fontFamily: FONT,
  color: "white",
  backdropFilter: "blur(8px)",
};

export const Pop: React.FC<{ at: number; children: React.ReactNode; style?: React.CSSProperties; from?: "up" | "left" | "right" }> = ({ at, children, style, from = "up" }) => {
  const p = useIn(at, 13);
  const f = useCurrentFrame();
  if (f < at) return null;
  const t = from === "left" ? `translateX(${(1 - p) * -120}px)` : from === "right" ? `translateX(${(1 - p) * 120}px)` : `translateY(${(1 - p) * 60}px)`;
  return <div style={{ position: "absolute", opacity: Math.min(1, p * 1.4), transform: `${t} scale(${0.9 + 0.1 * p})`, ...style }}>{children}</div>;
};

export const Typed: React.FC<{ text: string; at: number; speed?: number }> = ({ text, at, speed = 1.6 }) => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.min(text.length, Math.floor((f - at) * speed)));
  return <>{text.slice(0, n)}</>;
};

