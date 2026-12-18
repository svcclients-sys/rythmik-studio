import React from "react";
import { interpolate, spring, useCurrentFrame } from "remotion";

// Couche « jeu vidéo » : niveaux, barre de progression, points XP gagnés sur chaque mot clé,
// et cartes d'objets débloqués qui illustrent ce que dit Guillaume, dans l'espace libre.

const RED = "#E3121B";
const GOLD = "#F2C14E";
const YELLOW = "#FFE03A";
const PIXEL = "'DejaVu Sans Mono', monospace";
const FPS = 30;

type Dir = {
  pos: "left" | "right" | "center";
  size: "wide" | "medium" | "close";
  expr: string;
  pose: string;
  card?: { title: string; label: string; icon: string; key: string };
};

// Mise en scène de chaque scène : place et cadrage du présentateur, expression, geste,
// et objet illustré affiché de l'autre côté de l'écran
export const DIRECTION: Record<string, Dir> = {
  hook: { pos: "center", size: "close", expr: "excited", pose: "explain" },
  intro: { pos: "right", size: "medium", expr: "smile", pose: "explain", card: { title: "NOUVELLE QUÊTE", label: "2 UNIVERS À EXPLORER", icon: "split", key: "deux" } },
  rumba1: { pos: "left", size: "wide", expr: "neutral", pose: "point", card: { title: "CARTE DÉBLOQUÉE", label: "FLEUVE CONGO", icon: "map", key: "kinshasa" } },
  rumba2: { pos: "right", size: "medium", expr: "smile", pose: "explain", card: { title: "OBJET OBTENU", label: "GUITARE RUMBA", icon: "guitar", key: "guitares" } },
  unesco: { pos: "left", size: "close", expr: "excited", pose: "point", card: { title: "TROPHÉE", label: "UNESCO 2021", icon: "trophy", key: "unesco" } },
  ndo1: { pos: "right", size: "medium", expr: "surprised", pose: "explain", card: { title: "NOUVELLE ÉPOQUE", label: "ANNÉES 1990", icon: "vinyl", key: "annees" } },
  ndo2: { pos: "left", size: "close", expr: "excited", pose: "dance", card: { title: "BONUS", label: "TEMPO x2", icon: "drum", key: "tempo" } },
  debat: { pos: "right", size: "medium", expr: "thinking", pose: "shrug", card: { title: "COFFRE MYSTÈRE", label: "QUI L'A INVENTÉ\u00A0?", icon: "chest", key: "inventeur" } },
  resume: { pos: "left", size: "medium", expr: "smile", pose: "count", card: { title: "NIVEAU TERMINÉ", label: "2 STYLES MAÎTRISÉS", icon: "star", key: "resumer" } },
  cta: { pos: "center", size: "close", expr: "smile", pose: "explain" },
};

const LEVELS: Record<string, [string, string]> = {
  hook: ["NIV. 1", "RUMBA"],
  intro: ["NIV. 1", "RUMBA"],
  rumba1: ["NIV. 1", "RUMBA"],
  rumba2: ["NIV. 1", "RUMBA"],
  unesco: ["NIV. 1", "RUMBA"],
  ndo1: ["NIV. 2", "NDOMBOLO"],
  ndo2: ["NIV. 2", "NDOMBOLO"],
  debat: ["BOSS", "LE DÉBAT"],
  resume: ["BRAVO", "NIVEAU FINI"],
  cta: ["À TOI", "DE JOUER"],
};

export const KEYS: Record<string, string[]> = {
  hook: ["ndombolo", "difference"],
  intro: ["deux", "musique"],
  rumba1: ["kinshasa", "brazzaville", "annees"],
  rumba2: ["chant", "histoires", "seben"],
  unesco: ["unesco", "patrimoine"],
  ndo1: ["soukous", "annees", "rdc"],
  ndo2: ["atalaku", "hanches"],
  debat: ["radja", "wenge"],
  resume: ["racine", "energie"],
  cta: ["commentaire", "abonne"],
};

const pixelBox = (color: string): React.CSSProperties => ({
  background: "rgba(10,10,14,0.88)",
  border: `4px solid ${color}`,
  boxShadow: `4px 4px 0 ${color}, 0 0 24px rgba(227,18,27,0.35)`,
  fontFamily: PIXEL,
  fontWeight: 700,
  color: "white",
});

// ---------- icônes illustratives (SVG) ----------
const Icon: React.FC<{ name: string; f: number }> = ({ name, f }) => {
  const s = Math.sin;
  switch (name) {
    case "map":
      return (
        <svg viewBox="0 0 120 120" width={120} height={120}>
          <rect x={6} y={6} width={108} height={108} rx={10} fill="#1C2A1C" stroke={GOLD} strokeWidth={3} />
          <path d="M60 8 C 45 40, 75 60, 58 112" stroke="#4DA3FF" strokeWidth={9} fill="none" />
          <circle cx={36} cy={52 + 3 * s(f / 6)} r={9} fill={RED} />
          <circle cx={86} cy={62 + 3 * s(f / 6 + 1)} r={9} fill={RED} />
        </svg>
      );
    case "guitar":
      return (
        <svg viewBox="0 0 120 120" width={120} height={120} style={{ transform: `rotate(${-30 + 6 * s(f / 8)}deg)` }}>
          <rect x={56} y={4} width={9} height={64} fill="#6B3E26" />
          <rect x={52} y={0} width={17} height={12} rx={3} fill="#2B1A10" />
          <circle cx={60} cy={78} r={26} fill="#C8792E" />
          <circle cx={60} cy={98} r={20} fill="#C8792E" />
          <circle cx={60} cy={82} r={8} fill="#2B1A10" />
          {[0, 1, 2].map((i) => (
            <line key={i} x1={57 + i * 3} y1={8} x2={57 + i * 3} y2={104} stroke="#EEE" strokeWidth={0.8} />
          ))}
        </svg>
      );
    case "trophy":
      return (
        <svg viewBox="0 0 120 120" width={120} height={120} style={{ filter: `drop-shadow(0 0 ${8 + 8 * Math.abs(s(f / 6))}px ${GOLD})` }}>
          <path d="M30 14 H90 V44 C 90 66, 74 78, 60 78 C 46 78, 30 66, 30 44 Z" fill={GOLD} />
          <path d="M30 22 H14 C 14 44, 26 52, 34 52" stroke={GOLD} strokeWidth={7} fill="none" />
          <path d="M90 22 H106 C 106 44, 94 52, 86 52" stroke={GOLD} strokeWidth={7} fill="none" />
          <rect x={52} y={76} width={16} height={18} fill={GOLD} />
          <rect x={36} y={94} width={48} height={14} rx={3} fill="#B8862B" />
          <text x={60} y={50} textAnchor="middle" fontSize={22} fontWeight={900} fill="#7A5410" fontFamily={PIXEL}>21</text>
        </svg>
      );
    case "vinyl":
      return (
        <svg viewBox="0 0 120 120" width={120} height={120} style={{ transform: `rotate(${f * 6}deg)` }}>
          <circle cx={60} cy={60} r={54} fill="#111" stroke="#333" strokeWidth={2} />
          {[44, 36, 28].map((r) => (
            <circle key={r} cx={60} cy={60} r={r} fill="none" stroke="#2A2A2A" strokeWidth={2} />
          ))}
          <circle cx={60} cy={60} r={18} fill={RED} />
          <text x={60} y={66} textAnchor="middle" fontSize={16} fontWeight={900} fill="white" fontFamily={PIXEL}>90s</text>
        </svg>
      );
    case "drum": {
      const hit = Math.abs(s(f / 3.5));
      return (
        <svg viewBox="0 0 120 120" width={120} height={120}>
          <ellipse cx={60} cy={34} rx={40} ry={12} fill="#E8D8B8" transform={`translate(0 ${hit * 3})`} />
          <path d="M20 34 V96 C 20 110, 100 110, 100 96 V34" fill="#8B3A1A" />
          {[30, 50, 70, 90].map((x) => (
            <line key={x} x1={x} y1={40} x2={x - 8} y2={100} stroke="#E8D8B8" strokeWidth={3} />
          ))}
          <line x1={30} y1={4 + 10 * hit} x2={50} y2={30} stroke="#DDD" strokeWidth={5} strokeLinecap="round" />
          <line x1={90} y1={14 - 10 * hit} x2={70} y2={30} stroke="#DDD" strokeWidth={5} strokeLinecap="round" />
        </svg>
      );
    }
    case "chest": {
      const lid = Math.max(0, s(f / 10)) * 14;
      return (
        <svg viewBox="0 0 120 120" width={120} height={120}>
          <rect x={16} y={56} width={88} height={52} rx={6} fill="#7A4A1E" stroke={GOLD} strokeWidth={4} />
          <g transform={`rotate(${-lid} 16 56)`}>
            <path d="M16 56 V40 C 16 26, 104 26, 104 40 V56 Z" fill="#8E5A26" stroke={GOLD} strokeWidth={4} />
          </g>
          <text x={60} y={96} textAnchor="middle" fontSize={34} fontWeight={900} fill={YELLOW} fontFamily={PIXEL}>?</text>
        </svg>
      );
    }
    case "star":
      return (
        <svg viewBox="0 0 120 120" width={120} height={120} style={{ transform: `rotate(${s(f / 8) * 12}deg) scale(${1 + 0.06 * s(f / 4)})` }}>
          <path d="M60 8 L74 44 L112 46 L82 70 L92 108 L60 86 L28 108 L38 70 L8 46 L46 44 Z" fill={YELLOW} stroke={GOLD} strokeWidth={4} />
        </svg>
      );
    case "split":
    default:
      return (
        <svg viewBox="0 0 120 120" width={120} height={120}>
          <rect x={8} y={20} width={50} height={80} rx={8} fill="#1E1E22" stroke="white" strokeWidth={3} />
          <rect x={62} y={20} width={50} height={80} rx={8} fill={RED} stroke="white" strokeWidth={3} />
          <text x={33} y={70} textAnchor="middle" fontSize={28} fontWeight={900} fill="white" fontFamily={PIXEL}>R</text>
          <text x={87} y={70} textAnchor="middle" fontSize={28} fontWeight={900} fill="white" fontFamily={PIXEL}>N</text>
        </svg>
      );
  }
};

// Carte d'objet débloqué : apparaît sur le mot prononcé, dans l'espace libre à côté du présentateur
export const ItemCard: React.FC<{ id: string; at: (key: string) => number }> = ({ id, at }) => {
  const frame = useCurrentFrame();
  const d = DIRECTION[id];
  if (!d?.card || d.pos === "center") return null;
  const start = Math.max(0, at(d.card.key) - 3);
  const p = spring({ frame: frame - start, fps: FPS, config: { damping: 11 } });
  if (frame < start) return null;
  const left = d.pos === "left" ? 560 : 40;
  const float = Math.sin(frame / 12) * 6;
  const flash = interpolate(frame - start, [0, 6, 14], [1, 0.6, 0], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left,
        top: 1250 + float,
        width: 480,
        ...pixelBox(RED),
        padding: "16px 18px",
        display: "flex",
        gap: 18,
        alignItems: "center",
        transform: `scale(${p}) rotate(${(1 - p) * (d.pos === "left" ? 12 : -12)}deg)`,
        transformOrigin: d.pos === "left" ? "100% 50%" : "0% 50%",
      }}
    >
      <Icon name={d.card.icon} f={frame} />
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ color: YELLOW, fontSize: 24, letterSpacing: 2 }}>★ {d.card.title}</div>
        <div style={{ fontSize: 32, lineHeight: 1.1 }}>{d.card.label}</div>
        <div style={{ color: GOLD, fontSize: 22 }}>+50 XP</div>
      </div>
      <div style={{ position: "absolute", inset: 0, background: "white", opacity: flash }} />
    </div>
  );
};

type TL = { id: string; from: number; frames: number; words: { text: string; f: number }[] };

// Interface de jeu permanente : niveau, barre de progression, compteur d'XP, « +10 XP » qui s'envolent
export const GameLayer: React.FC<{ timeline: TL[]; norm: (s: string) => string }> = ({ timeline, norm }) => {
  const frame = useCurrentFrame();
  const total = timeline[timeline.length - 1].from + timeline[timeline.length - 1].frames;
  const events: { g: number; pts: number }[] = [];
  for (const sc of timeline) {
    for (const key of KEYS[sc.id] ?? []) {
      const w = sc.words.find((x) => norm(x.text).startsWith(key));
      if (w) events.push({ g: sc.from + w.f, pts: 10 });
    }
    const card = DIRECTION[sc.id]?.card;
    if (card && DIRECTION[sc.id].pos !== "center") {
      const w = sc.words.find((x) => norm(x.text).startsWith(norm(card.key)));
      events.push({ g: sc.from + (w?.f ?? 20) + 8, pts: 50 });
    }
  }
  const score = events.filter((e) => frame >= e.g + 18).reduce((a, e) => a + e.pts, 0);
  const sc = timeline.find((t) => frame >= t.from && frame < t.from + t.frames) ?? timeline[0];
  const [lvl, name] = LEVELS[sc.id] ?? ["", ""];
  const lvlPop = spring({ frame: frame - sc.from, fps: FPS, config: { damping: 12 } });
  const progress = Math.min(1, frame / total);
  const appear = spring({ frame: frame - 20, fps: FPS, config: { damping: 15 } });
  return (
    <>
      {/* niveau + barre de progression */}
      <div style={{ position: "absolute", left: 30, top: 315, width: 330, opacity: appear, transform: `translateX(${(1 - appear) * -200}px)` }}>
        <div style={{ ...pixelBox(RED), padding: "8px 14px", display: "flex", gap: 12, alignItems: "baseline", transform: `scale(${0.85 + 0.15 * lvlPop})`, transformOrigin: "0 50%" }}>
          <span style={{ color: YELLOW, fontSize: 26 }}>{lvl}</span>
          <span style={{ fontSize: 26 }}>{name}</span>
        </div>
        <div style={{ marginTop: 10, height: 18, border: `3px solid ${GOLD}`, background: "rgba(0,0,0,0.6)" }}>
          <div style={{ width: `${progress * 100}%`, height: "100%", background: `repeating-linear-gradient(90deg, ${RED} 0 14px, #FF4A4A 14px 18px)` }} />
        </div>
      </div>
      {/* compteur d'XP */}
      <div style={{ position: "absolute", right: 30, top: 315, ...pixelBox(GOLD), padding: "8px 16px", fontSize: 30, opacity: appear, transform: `translateX(${(1 - appear) * 200}px)` }}>
        <span style={{ color: YELLOW }}>XP</span> {String(score).padStart(4, "0")}
      </div>
      {/* points qui s'envolent vers le compteur */}
      {events.map((e, i) => {
        const t = frame - e.g;
        if (t < 0 || t > 22) return null;
        const k = t / 22;
        const x = interpolate(k, [0, 1], [500, 880]);
        const y = interpolate(k, [0, 1], [1060, 340], { easing: (u) => u * u });
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, fontFamily: PIXEL, fontWeight: 900, fontSize: e.pts > 10 ? 44 : 34, color: e.pts > 10 ? YELLOW : GOLD, opacity: 1 - k * 0.6, textShadow: "0 0 12px rgba(242,193,78,0.8), 3px 3px 0 #000" }}>
            +{e.pts}
          </div>
        );
      })}
    </>
  );
};
