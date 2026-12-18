import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";
import { Guillaume, Expr, Pose, Outfit } from "../../studio/Guillaume";
import { Studio, Zone, ZONE_X } from "../../studio/Studio";
import {
  Brand, Captions, Cue, EndCard, FONT, FPS, GOLD, RED, Scene, Sfx, Voice, WordsCtx,
  buildTimeline, keyFrame, totalFrames, useAt, useIn, useMouth,
} from "../../studio/engine";

// Rythmik Hits — « Ferré Gola, ce n'est pas son vrai nom » (famille CULTURE)
// Sources : Wikipédia FR et EN « Ferré Gola » ; concert : plenitudearena.com (27 mars 2027, 20 h).

const voice = VOICE as Voice;
export const TL: Scene[] = buildTimeline(SCRIPT, voice);
export const FERRE_FRAMES = totalFrames(TL);
const OUTFIT: Outfit = "shirt";

type Size = "close" | "medium" | "wide";
type Shot = { key?: string; zone: Zone; size: Size; pos: "left" | "center" | "right"; expr: Expr; pose: Pose; yaw?: number; look?: number; light?: "warm" | "cool" | "soft" };

// découpage : un plan au début de chaque scène, puis des changements de plan sur des mots précis
const SHOTS: Record<string, Shot[]> = {
  hook: [{ zone: "screen", size: "close", pos: "center", expr: "surprised", pose: "lean" }],
  nom: [{ zone: "vinyl", size: "medium", pos: "left", expr: "warm", pose: "explain" }],
  ferre: [
    { zone: "screen", size: "medium", pos: "center", expr: "thinking", pose: "ask" },
    { key: "1996", zone: "vinyl", size: "wide", pos: "right", expr: "neutral", pose: "open", yaw: -0.5, look: -1 },
    { key: "rien", zone: "screen", size: "close", pos: "center", expr: "smile", pose: "rest" },
  ],
  debuts: [
    { zone: "console", size: "medium", pos: "left", expr: "neutral", pose: "explain" },
    { key: "separation", zone: "console", size: "wide", pos: "left", expr: "serious", pose: "point", yaw: 0.45, look: 1 },
  ],
  vita: [{ zone: "screen", size: "close", pos: "center", expr: "smile", pose: "rest", light: "soft" }],
  solo: [
    { zone: "vinyl", size: "medium", pos: "right", expr: "warm", pose: "open", yaw: -0.25, look: -0.6 },
    { key: "disque", zone: "vinyl", size: "medium", pos: "right", expr: "surprised", pose: "explain" },
  ],
  surnoms: [{ zone: "screen", size: "medium", pos: "center", expr: "smile", pose: "count" }],
  concert: [
    { zone: "screen", size: "medium", pos: "left", expr: "smile", pose: "point", yaw: 0.35, look: 1 },
    { key: "billetterie", zone: "screen", size: "close", pos: "center", expr: "surprised", pose: "lean" },
  ],
  cta: [
    { zone: "screen", size: "close", pos: "center", expr: "warm", pose: "ask" },
    { key: "rythmik", zone: "screen", size: "medium", pos: "center", expr: "smile", pose: "explain" },
  ],
};

type Cut = Shot & { start: number; end: number };
const CUTS: Cut[] = (() => {
  const list: (Shot & { start: number })[] = [];
  for (const sc of TL) {
    for (const s of SHOTS[sc.id] ?? []) {
      list.push({ ...s, start: s.key ? keyFrame(sc, s.key) - 4 : sc.from });
    }
  }
  return list.map((c, i) => ({ ...c, end: i + 1 < list.length ? list[i + 1].start : FERRE_FRAMES }));
})();

// ---------- caméra : studio + Guillaume selon le plan ----------
const HOST: Record<Size, { w: number; headY: number }> = {
  close: { w: 1150, headY: 1030 },
  medium: { w: 830, headY: 1080 },
  wide: { w: 560, headY: 1170 },
};
const BG: Record<Size, { z: number; blur: number }> = {
  close: { z: 1.45, blur: 7 },
  medium: { z: 1.2, blur: 4.5 },
  wide: { z: 1.0, blur: 2.5 },
};

const Camera: React.FC = () => {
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
const card: React.CSSProperties = {
  background: "rgba(18,12,9,0.82)",
  border: "1.5px solid rgba(242,193,78,0.55)",
  borderRadius: 22,
  boxShadow: "0 20px 50px rgba(0,0,0,0.45)",
  fontFamily: FONT,
  color: "white",
  backdropFilter: "blur(8px)",
};

const Pop: React.FC<{ at: number; children: React.ReactNode; style?: React.CSSProperties; from?: "up" | "left" | "right" }> = ({ at, children, style, from = "up" }) => {
  const p = useIn(at, 13);
  const f = useCurrentFrame();
  if (f < at) return null;
  const t = from === "left" ? `translateX(${(1 - p) * -120}px)` : from === "right" ? `translateX(${(1 - p) * 120}px)` : `translateY(${(1 - p) * 60}px)`;
  return <div style={{ position: "absolute", opacity: Math.min(1, p * 1.4), transform: `${t} scale(${0.9 + 0.1 * p})`, ...style }}>{children}</div>;
};

const Typed: React.FC<{ text: string; at: number; speed?: number }> = ({ text, at, speed = 1.6 }) => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.min(text.length, Math.floor((f - at) * speed)));
  return <>{text.slice(0, n)}</>;
};

const Hook: React.FC = () => {
  const vrai = useAt("vrai", 40);
  const p = useIn(2, 12);
  const s = useIn(vrai, 9);
  return (
    <>
      <div style={{ position: "absolute", top: 410, width: "100%", textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 132, color: "white", letterSpacing: -2, transform: `scale(${0.8 + 0.2 * p})`, opacity: p, textShadow: "0 10px 40px rgba(0,0,0,0.6)" }}>
        FERRÉ GOLA
      </div>
      {useCurrentFrame() >= vrai && (
        <div style={{ position: "absolute", top: 580, width: "100%", display: "flex", justifyContent: "center" }}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 54, color: RED, border: `6px solid ${RED}`, borderRadius: 12, padding: "6px 22px", background: "rgba(255,255,255,0.92)", transform: `rotate(-6deg) scale(${2 - s})`, opacity: s }}>
            PAS SON VRAI NOM ?
          </div>
        </div>
      )}
    </>
  );
};

const Nom: React.FC = () => {
  const at = useAt("nom", 6);
  const kin = useAt("kinshasa", 60);
  const year = useAt("1976", 90);
  const row = (label: string, value: string, t: number) => (
    <div style={{ display: "flex", gap: 16, fontSize: 30, marginTop: 14 }}>
      <span style={{ color: "rgba(255,255,255,0.55)", width: 130 }}>{label}</span>
      <span style={{ fontWeight: 800 }}>
        <Typed text={value} at={t} />
      </span>
    </div>
  );
  return (
    <Pop at={at} from="right" style={{ left: 520, top: 470, width: 500 }}>
      <div style={{ ...card, padding: "26px 30px" }}>
        <div style={{ color: GOLD, fontWeight: 800, letterSpacing: 4, fontSize: 24 }}>ÉTAT CIVIL</div>
        {row("Prénom", "HERVÉ", at + 6)}
        {row("Nom", "GOLA BATARINGE", at + 14)}
        {row("Né à", "KINSHASA", kin)}
        {row("En", "1976", year)}
      </div>
    </Pop>
  );
};

const Ferre: React.FC = () => {
  const f = useCurrentFrame();
  const rien = useAt("rien", 9999);
  const out = interpolate(f, [rien - 6, rien], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const y = useAt("1996", 40);
  const dom = useAt("dominguez", 70);
  const sty = useAt("styliste", 120);
  const morph = interpolate(f - y, [8, 26], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const letters = ["H→F", "E", "R", "V→R", "É"].map((l) => (l.includes("→") ? (morph > 0.5 ? l.split("→")[1] : l.split("→")[0]) : l));
  if (out <= 0) return null;
  return (
    <div style={{ opacity: out }}>
      <Pop at={y} style={{ left: 60, top: 430, width: 560 }}>
        <div style={{ ...card, padding: "22px 28px", textAlign: "center" }}>
          <div style={{ color: GOLD, fontWeight: 800, fontSize: 28, letterSpacing: 4 }}>1996</div>
          <div style={{ fontWeight: 900, fontSize: 92, letterSpacing: 6 }}>
            {letters.map((l, i) => (
              <span key={i} style={{ color: (i === 0 || i === 3) && morph > 0.5 ? GOLD : "white", display: "inline-block", transform: (i === 0 || i === 3) ? `rotateX(${Math.abs(0.5 - morph) < 0.5 ? (1 - Math.abs(morph - 0.5) * 2) * 90 : 0}deg)` : undefined }}>
                {l}
              </span>
            ))}
          </div>
        </div>
      </Pop>
      <Pop at={dom} from="left" style={{ left: 60, top: 680 }}>
        <div style={{ ...card, padding: "12px 22px", fontSize: 30, fontWeight: 700 }}>
          Nom donné par <span style={{ color: GOLD }}>Adolphe Dominguez</span>
        </div>
      </Pop>
      <Pop at={sty} style={{ left: 60, top: 790, width: 560 }}>
        <div style={{ ...card, padding: "20px 24px", display: "flex", gap: 22, alignItems: "center" }}>
          <svg viewBox="0 0 100 120" width={90} height={108}>
            <path d="M30 10 L50 30 L70 10 L90 25 L80 60 L75 115 L25 115 L20 60 L10 25 Z" fill="#2A2A33" stroke={GOLD} strokeWidth={3} />
            <path d="M50 30 L40 70 L50 115 L60 70 Z" fill="#14141A" />
            <circle cx={58} cy={72} r={3} fill={GOLD} />
          </svg>
          <div>
            <div style={{ fontWeight: 900, fontSize: 36 }}>Gianfranco Ferré</div>
            <div style={{ fontSize: 26, color: "rgba(255,255,255,0.7)", marginTop: 4 }}>Grand styliste italien</div>
            <div style={{ display: "flex", height: 8, width: 150, marginTop: 12, borderRadius: 4, overflow: "hidden" }}>
              <div style={{ flex: 1, background: "#1F8A4C" }} />
              <div style={{ flex: 1, background: "#F2F2F2" }} />
              <div style={{ flex: 1, background: "#D2333B" }} />
            </div>
          </div>
        </div>
      </Pop>
    </div>
  );
};

const Debuts: React.FC = () => {
  const steps = [
    { key: "werrason", label: "Repéré par", value: "WERRASON" },
    { key: "rejoint", label: "Il rejoint", value: "WENGE MUSICA" },
    { key: "separation", label: "1997", value: "Séparation du groupe" },
    { key: "maison", label: "Il continue avec", value: "WENGE MUSICA MAISON MÈRE" },
  ];
  const ats = steps.map((s, i) => useAt(s.key, 20 + i * 60)); // eslint-disable-line react-hooks/rules-of-hooks
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 560, top: 430, width: 470 }}>
      <div style={{ position: "absolute", left: 18, top: 20, width: 4, height: interpolate(f, [ats[0], ats[3] + 10], [0, 560], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), background: GOLD, opacity: 0.6 }} />
      {steps.map((s, i) => (
        <Pop key={i} at={ats[i]} from="right" style={{ left: 0, top: i * 150 }}>
          <div style={{ display: "flex", gap: 18, alignItems: "flex-start" }}>
            <div style={{ width: 40, height: 40, borderRadius: 20, background: i === 2 ? RED : GOLD, marginTop: 6, boxShadow: "0 0 18px rgba(242,193,78,0.6)" }} />
            <div style={{ ...card, padding: "12px 18px", width: 390 }}>
              <div style={{ fontSize: 22, color: i === 2 ? "#FF7A7A" : "rgba(255,255,255,0.6)", fontWeight: 700 }}>{s.label}</div>
              <div style={{ fontSize: i === 2 ? 28 : 32, fontWeight: 900, marginTop: 2 }}>{s.value}</div>
            </div>
          </div>
        </Pop>
      ))}
    </div>
  );
};

const Vita: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt("vita", 30);
  return (
    <Pop at={useAt("1999", 4)} style={{ left: 140, top: 400, width: 800 }}>
      <div style={{ ...card, padding: "22px 28px", display: "flex", alignItems: "center", gap: 26 }}>
        <svg viewBox="0 0 100 100" width={120} height={120} style={{ transform: `rotate(${f * 4}deg)` }}>
          <circle cx={50} cy={50} r={48} fill="#111" />
          {[40, 33, 26].map((r) => <circle key={r} cx={50} cy={50} r={r} fill="none" stroke="#2A2A2A" strokeWidth={1.5} />)}
          <circle cx={50} cy={50} r={15} fill={RED} />
          <circle cx={50} cy={50} r={3} fill="#111" />
        </svg>
        <div style={{ flex: 1 }}>
          <div style={{ color: GOLD, fontWeight: 800, fontSize: 26, letterSpacing: 3 }}>1999 · WENGE MUSICA MAISON MÈRE</div>
          <div style={{ fontWeight: 900, fontSize: 52, opacity: f >= at ? 1 : 0.25 }}>« Vita Imana »</div>
          <div style={{ display: "flex", gap: 5, alignItems: "flex-end", height: 40, marginTop: 8 }}>
            {Array.from({ length: 32 }).map((_, i) => (
              <div key={i} style={{ width: 8, borderRadius: 4, background: i % 6 === 0 ? RED : GOLD, height: 8 + 30 * Math.abs(Math.sin(i * 0.8 + f / 4)) * (f >= at ? 1 : 0.2) }} />
            ))}
          </div>
        </div>
      </div>
    </Pop>
  );
};

const Solo: React.FC = () => {
  const f = useCurrentFrame();
  const alb = useAt("album", 40);
  const disq = useAt("disque", 150);
  const g = useIn(disq, 11);
  return (
    <>
      <Pop at={useAt("solo", 20)} from="left" style={{ left: 60, top: 430 }}>
        <div style={{ ...card, padding: "12px 22px", fontSize: 34, fontWeight: 900 }}>
          CARRIÈRE <span style={{ color: GOLD }}>SOLO</span>
        </div>
      </Pop>
      <Pop at={alb} from="left" style={{ left: 60, top: 540 }}>
        <div style={{ ...card, padding: "20px 24px" }}>
          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 24, fontWeight: 700 }}>Album · 2009</div>
          <div style={{ fontWeight: 900, fontSize: 40, lineHeight: 1.1, marginTop: 6, whiteSpace: "nowrap" }}>« Qui est derrière toi&nbsp;? »</div>
        </div>
      </Pop>
      {f >= disq && (
        <div style={{ position: "absolute", left: 120, top: 780, transform: `scale(${g}) rotate(${(1 - g) * -90}deg)`, display: "flex", alignItems: "center", gap: 24 }}>
          <svg viewBox="0 0 100 100" width={200} height={200} style={{ filter: `drop-shadow(0 0 ${20 + 10 * Math.sin(f / 5)}px rgba(242,193,78,0.8))` }}>
            <defs>
              <radialGradient id="gold" cx="35%" cy="30%" r="80%">
                <stop offset="0%" stopColor="#FFF1B8" />
                <stop offset="45%" stopColor="#F2C14E" />
                <stop offset="100%" stopColor="#8A6418" />
              </radialGradient>
            </defs>
            <circle cx={50} cy={50} r={48} fill="url(#gold)" />
            {[40, 33, 26].map((r) => <circle key={r} cx={50} cy={50} r={r} fill="none" stroke="rgba(120,80,10,0.5)" strokeWidth={1} />)}
            <circle cx={50} cy={50} r={10} fill="#5A3E0E" />
            <path d={`M10 30 L ${30 + ((f * 3) % 60)} 8`} stroke="white" strokeWidth={4} opacity={0.5} />
          </svg>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 52, color: GOLD, textShadow: "0 4px 20px rgba(0,0,0,0.6)" }}>DISQUE<br />D'OR</div>
        </div>
      )}
    </>
  );
};

const Surnoms: React.FC = () => {
  const names = [
    { key: "chair", t: "Chair de poule" },
    { key: "jesus", t: "Jésus de Nuances" },
    { key: "padre", t: "Le Padre" },
  ];
  const ats = names.map((n, i) => useAt(n.key, 30 + i * 40)); // eslint-disable-line react-hooks/rules-of-hooks
  return (
    <>
      {names.map((n, i) => (
        <Pop key={i} at={ats[i]} from={i % 2 ? "right" : "left"} style={{ left: 0, right: 0, top: 410 + i * 120, display: "flex", justifyContent: "center" }}>
          <div style={{ ...card, padding: "14px 34px", fontWeight: 900, fontSize: i === 2 ? 60 : 44, color: i === 2 ? GOLD : "white", borderColor: i === 2 ? GOLD : "rgba(242,193,78,0.4)" }}>
            {n.t}
          </div>
        </Pop>
      ))}
    </>
  );
};

const Concert: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt("samedi", 30);
  const arena = useAt("plenitude", 120);
  const bil = useAt("billetterie", 200);
  const close = useAt("billetterie", 9999);
  const shift = f >= close - 4 ? 1 : 0;
  return (
    <div style={{ position: "absolute", left: shift ? 140 : 520, top: shift ? 330 : 440, width: shift ? 800 : 500, transition: "none" }}>
      <Pop at={at} from="right" style={{ left: 0, top: 0, width: "100%" }}>
        <div style={{ ...card, overflow: "hidden" }}>
          {/* lumières de scène */}
          <svg viewBox="0 0 500 120" width="100%" height={shift ? 130 : 110} style={{ display: "block", background: "#120A06" }}>
            {[0, 1, 2, 3, 4].map((i) => (
              <path key={i} d={`M${60 + i * 95} 0 L${20 + i * 95 + 40 * Math.sin(f / 15 + i)} 120 L${100 + i * 95 + 40 * Math.sin(f / 15 + i)} 120 Z`} fill={i % 2 ? GOLD : RED} opacity={0.22} />
            ))}
            {Array.from({ length: 40 }).map((_, i) => (
              <circle key={i} cx={8 + i * 12.5} cy={108 - 6 * Math.abs(Math.sin(i * 1.7 + f / 6))} r={6} fill="#000" opacity={0.85} />
            ))}
          </svg>
          <div style={{ padding: "18px 24px" }}>
            <div style={{ color: GOLD, fontWeight: 800, fontSize: 26, letterSpacing: 2 }}>SAM. 27 MARS 2027 · 20 H</div>
            <div style={{ fontWeight: 900, fontSize: shift ? 50 : 40, lineHeight: 1.1, marginTop: 6 }}>Paris La Défense Arena</div>
            <div style={{ fontSize: 24, color: "rgba(255,255,255,0.7)", marginTop: 4, opacity: f >= arena ? 1 : 0 }}>devenue Plenitude Arena · Nanterre</div>
          </div>
        </div>
      </Pop>
      <Pop at={bil} style={{ left: 0, right: 0, top: shift ? 300 : 300, display: "flex", justifyContent: "center" }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: "white", background: RED, padding: "10px 26px", borderRadius: 40, boxShadow: "0 0 30px rgba(227,18,27,0.6)" }}>
          BILLETTERIE OUVERTE
        </div>
      </Pop>
    </div>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt("titre", 20);
  const site = useAt("rythmik", 160);
  return (
    <>
      <Pop at={at} style={{ left: 150, top: 410, width: 780 }}>
        <div style={{ ...card, padding: "22px 28px", display: "flex", gap: 20, alignItems: "center" }}>
          <svg viewBox="0 0 60 60" width={70} height={70}>
            <path d="M8 10 H52 V40 H26 L14 52 V40 H8 Z" fill={GOLD} />
            {[0, 1, 2].map((i) => <circle key={i} cx={20 + i * 10} cy={25} r={3.5} fill="#1A120C" opacity={0.4 + 0.6 * ((Math.floor(f / 6) + i) % 3 === 0 ? 1 : 0)} />)}
          </svg>
          <div style={{ fontWeight: 900, fontSize: 44 }}>Ton titre préféré de Ferré Gola ?</div>
        </div>
      </Pop>
      <Pop at={site} style={{ left: 0, right: 0, top: 620, display: "flex", justifyContent: "center" }}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: "white", background: RED, padding: "12px 30px", borderRadius: 40 }}>rythmikhits.com</div>
      </Pop>
    </>
  );
};

const ILLUS: Record<string, React.FC> = { hook: Hook, nom: Nom, ferre: Ferre, debuts: Debuts, vita: Vita, solo: Solo, surnoms: Surnoms, concert: Concert, cta: Cta };

// ---------- effets sonores calés sur les plans et les révélations ----------
const CUES: Cue[] = (() => {
  const c: Cue[] = CUTS.slice(1).map((x) => ({ at: x.start - 6, name: "whoosh" as const }));
  const sc = (id: string) => TL.find((s) => s.id === id)!;
  c.push({ at: keyFrame(sc("hook"), "vrai") - 2, name: "impact" });
  c.push({ at: keyFrame(sc("nom"), "nom"), name: "swipe" });
  for (const k of ["kinshasa", "1976"]) c.push({ at: keyFrame(sc("nom"), k), name: "tick" });
  c.push({ at: keyFrame(sc("ferre"), "1996") + 10, name: "reveal" });
  c.push({ at: keyFrame(sc("ferre"), "styliste"), name: "pop" });
  for (const k of ["werrason", "rejoint", "maison"]) c.push({ at: keyFrame(sc("debuts"), k), name: "pop" });
  c.push({ at: keyFrame(sc("vita"), "vita"), name: "reveal" });
  c.push({ at: keyFrame(sc("solo"), "album"), name: "swipe" });
  c.push({ at: keyFrame(sc("solo"), "disque"), name: "disc" });
  for (const k of ["chair", "jesus", "padre"]) c.push({ at: keyFrame(sc("surnoms"), k), name: "pop" });
  c.push({ at: keyFrame(sc("concert"), "samedi"), name: "reveal" });
  c.push({ at: keyFrame(sc("concert"), "billetterie"), name: "impact", vol: 0.14 });
  c.push({ at: keyFrame(sc("cta"), "titre"), name: "pop" });
  return c;
})();

export const FerreGola: React.FC = () => (
  <AbsoluteFill style={{ background: "#0B0706" }}>
    <Camera />
    {voice.audio && <Html5Audio src={staticFile(voice.audio)} />}
    <Sfx cues={CUES} />
    {TL.map((s) => {
      const Ill = ILLUS[s.id];
      return (
        <Sequence key={s.id} from={s.from} durationInFrames={s.frames} layout="none">
          <WordsCtx.Provider value={s.words}>
            <AbsoluteFill>
              {Ill && <Ill />}
              <Captions />
            </AbsoluteFill>
          </WordsCtx.Provider>
        </Sequence>
      );
    })}
    <Brand />
    <EndCard total={FERRE_FRAMES} sources="Sources : Wikipédia (FR, EN) · plenitudearena.com" />
  </AbsoluteFill>
);
