import React from "react";
import { Img, interpolate, staticFile } from "remotion";
import { FONT } from "../studio/engine";

// Accessoires dessinés en code pour le style « illustré » (aucune image générée).
// Les seules images réelles passent par `tv` / `phone` : miniatures de chaînes officielles.

export const NAVY = "#1F2340";
export const INK = "#1E1B18";

export type PropSpec =
  | { p: "card"; color: string; label?: string }
  | { p: "record"; metal: "gold" | "platinum"; label?: string }
  | { p: "money"; stacks?: number }
  | { p: "coins"; n?: number }
  | { p: "tv"; img: string; label?: string; views?: string }
  | { p: "phone"; img?: string; text?: string; user?: string; fake?: boolean }
  | { p: "contract"; label?: string }
  | { p: "calendar"; top: string; big: string }
  | { p: "mic" }
  | { p: "tomb"; text: string }
  | { p: "medal"; text: string }
  | { p: "ballot" }
  | { p: "robot" }
  | { p: "warning" }
  | { p: "chart"; up?: boolean }
  | { p: "vinyl"; label?: string }
  | { p: "hourglass" }
  | { p: "crown" }
  | { p: "colosseum"; label?: string }
  | { p: "ticket"; price: string; label?: string; crossed?: boolean; free?: boolean }
  | { p: "flag"; country: "it" | "va"; label?: string }
  | { p: "plane" }
  | { p: "hotel" }
  | { p: "people"; n?: number };

const Label: React.FC<{ text: string; dark?: boolean; size?: number }> = ({ text, dark = true, size = 22 }) => (
  <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: size, color: dark ? "white" : INK, background: dark ? INK : "white", padding: "4px 10px", borderRadius: 6, textAlign: "center", marginTop: 8, whiteSpace: "nowrap" }}>{text}</div>
);

export const Prop: React.FC<{ spec: PropSpec; w: number; folder: string; frame: number }> = ({ spec, w, folder, frame: f }) => {
  const box: React.CSSProperties = { width: w, display: "flex", flexDirection: "column", alignItems: "center" };
  switch (spec.p) {
    case "card":
      return (
        <div style={box}>
          <svg width={w * 0.62} height={w * 0.86} viewBox="0 0 62 86" style={{ transform: `rotate(${-8 + 2 * Math.sin(f / 18)}deg)`, filter: "drop-shadow(0 8px 10px rgba(0,0,0,0.25))" }}>
            <rect x={1} y={1} width={60} height={84} rx={6} fill={spec.color} stroke="rgba(0,0,0,0.25)" strokeWidth={2} />
            <rect x={8} y={8} width={10} height={50} rx={4} fill="rgba(255,255,255,0.35)" />
          </svg>
          {spec.label && <Label text={spec.label} />}
        </div>
      );
    case "record": {
      const disc = spec.metal === "gold" ? ["#F4CF5A", "#B88A1E"] : ["#E6EAF0", "#9AA3B0"];
      return (
        <div style={box}>
          <svg width={w} height={w * 1.2} viewBox="0 0 100 120">
            <rect x={2} y={2} width={96} height={116} rx={4} fill="#1D1F2A" stroke="#3A3D4C" strokeWidth={3} />
            <circle cx={50} cy={50} r={36} fill={disc[0]} />
            <circle cx={50} cy={50} r={24} fill="none" stroke={disc[1]} strokeWidth={2} />
            <circle cx={50} cy={50} r={10} fill="#8C2A24" />
            <rect x={18} y={94} width={64} height={14} rx={2} fill={disc[0]} />
          </svg>
          {spec.label && <Label text={spec.label} />}
        </div>
      );
    }
    case "money":
      return (
        <svg width={w} height={w * 0.55} viewBox="0 0 120 66">
          {Array.from({ length: spec.stacks ?? 3 }).map((_, i) => (
            <g key={i} transform={`translate(${i * 36} ${i % 2 ? 8 : 0})`}>
              {[0, 1, 2, 3].map((k) => (
                <rect key={k} x={2} y={40 - k * 10} width={44} height={22} rx={3} fill={k % 2 ? "#3E8E4E" : "#4FA35F"} stroke="#2C6A39" strokeWidth={1.5} />
              ))}
              <rect x={18} y={10} width={12} height={22} fill="#E8D9A8" opacity={0.85} />
            </g>
          ))}
        </svg>
      );
    case "coins":
      return (
        <svg width={w} height={w} viewBox="0 0 60 60">
          {Array.from({ length: spec.n ?? 6 }).map((_, i) => (
            <ellipse key={i} cx={30} cy={52 - i * 7} rx={22} ry={7} fill={i % 2 ? "#E0AE2E" : "#F2C14E"} stroke="#B8861A" strokeWidth={1.5} />
          ))}
        </svg>
      );
    case "tv":
      return (
        <div style={box}>
          <div style={{ width: w, background: "#16171D", borderRadius: 16, padding: 10, boxShadow: "0 12px 24px rgba(0,0,0,0.25)" }}>
            <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", overflow: "hidden", borderRadius: 8 }}>
              <Img src={staticFile(`${folder}/${spec.img}`)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.03 + 0.02 * Math.sin(f / 40)})` }} />
              <svg width={64} height={46} viewBox="0 0 96 68" style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", opacity: 0.9 }}>
                <rect width={96} height={68} rx={18} fill="#FF0000" />
                <path d="M38 18 L66 34 L38 50 Z" fill="white" />
              </svg>
            </div>
            {(spec.label || spec.views) && (
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT, fontWeight: 800, fontSize: 20, color: "white", marginTop: 8, padding: "0 4px" }}>
                <span>{spec.label}</span>
                <span style={{ color: "#F2C14E" }}>{spec.views}</span>
              </div>
            )}
          </div>
          <div style={{ width: 80, height: 18, background: "#16171D", borderRadius: "0 0 8px 8px" }} />
        </div>
      );
    case "phone":
      return (
        <div style={{ width: w, height: w * 1.9, background: "#16171D", borderRadius: w * 0.14, padding: w * 0.06, boxShadow: "0 12px 24px rgba(0,0,0,0.25)", position: "relative" }}>
          <div style={{ width: "100%", height: "100%", background: "white", borderRadius: w * 0.09, overflow: "hidden", display: "flex", flexDirection: "column", fontFamily: FONT }}>
            {spec.user && (
              <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 10px 4px" }}>
                <div style={{ width: 30, height: 30, borderRadius: 99, background: "#222", color: "white", fontWeight: 900, fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>𝕏</div>
                <div style={{ fontWeight: 800, fontSize: 18, color: INK }}>{spec.user}</div>
              </div>
            )}
            {spec.img && <Img src={staticFile(`${folder}/${spec.img}`)} style={{ width: "100%", height: "45%", objectFit: "cover" }} />}
            {spec.text && <div style={{ padding: 10, fontWeight: 700, fontSize: 19, lineHeight: 1.25, color: INK }}>{spec.text}</div>}
          </div>
          {spec.fake && (
            <svg viewBox="0 0 100 100" style={{ position: "absolute", left: "10%", top: "40%", width: "80%", height: "50%" }}>
              <path d="M20 20 L80 80 M80 20 L20 80" stroke="#E3121B" strokeWidth={9} strokeLinecap="round" opacity={0.85} />
            </svg>
          )}
        </div>
      );
    case "contract":
      return (
        <div style={box}>
          <svg width={w} height={w * 1.3} viewBox="0 0 100 130">
            <rect x={4} y={4} width={92} height={122} rx={4} fill="#FFFDF6" stroke="#C9BFA8" strokeWidth={2} />
            {[22, 34, 46, 58, 70, 82].map((y) => <rect key={y} x={14} y={y} width={y % 24 ? 72 : 56} height={4} rx={2} fill="#CFC6B2" />)}
            <path d="M18 108 Q30 96 40 108 T62 104" stroke="#2A4FA0" strokeWidth={3} fill="none" />
          </svg>
          {spec.label && <Label text={spec.label} />}
        </div>
      );
    case "calendar":
      return (
        <div style={{ width: w, borderRadius: 14, overflow: "hidden", boxShadow: "0 10px 20px rgba(0,0,0,0.2)", fontFamily: FONT, textAlign: "center" }}>
          <div style={{ background: "#E3121B", color: "white", fontWeight: 900, fontSize: w * 0.15, padding: "6px 0" }}>{spec.top}</div>
          <div style={{ background: "white", color: INK, fontWeight: 900, fontSize: w * 0.3, padding: "6px 0 10px" }}>{spec.big}</div>
        </div>
      );
    case "mic":
      return (
        <svg width={w} height={w * 2.4} viewBox="0 0 50 120">
          <rect x={23} y={30} width={4} height={82} fill="#3A3A3A" />
          <ellipse cx={25} cy={114} rx={18} ry={5} fill="#2A2A2A" />
          <rect x={17} y={8} width={16} height={28} rx={8} fill="#5E5E5E" />
          <rect x={17} y={8} width={16} height={12} rx={6} fill="#8A8A8A" />
        </svg>
      );
    case "tomb":
      return (
        <div style={{ ...box, position: "relative" }}>
          <svg width={w} height={w * 1.1} viewBox="0 0 100 110">
            <path d="M14 108 L14 40 Q14 6 50 6 Q86 6 86 40 L86 108 Z" fill="#9FA3AA" stroke="#6E737B" strokeWidth={3} />
            <ellipse cx={50} cy={108} rx={46} ry={5} fill="#6C8F4E" />
          </svg>
          <div style={{ position: "absolute", top: w * 0.32, fontFamily: FONT, fontWeight: 900, fontSize: w * 0.15, color: "#2F3338", textAlign: "center", lineHeight: 1.05, width: w * 0.62 }}>{spec.text}</div>
        </div>
      );
    case "medal":
      return (
        <div style={{ ...box, position: "relative" }}>
          <svg width={w} height={w} viewBox="0 0 100 100">
            <circle cx={50} cy={50} r={44} fill="#F2C14E" stroke="#B8861A" strokeWidth={4} />
            <circle cx={50} cy={50} r={34} fill="none" stroke="#B8861A" strokeWidth={2} strokeDasharray="4 4" />
          </svg>
          <div style={{ position: "absolute", top: w * 0.38, fontFamily: FONT, fontWeight: 900, fontSize: w * 0.15, color: "#5A3E08" }}>{spec.text}</div>
        </div>
      );
    case "ballot":
      return (
        <svg width={w} height={w * 1.05} viewBox="0 0 100 105">
          <rect x={40} y={4 + 4 * Math.sin(f / 10)} width={26} height={34} rx={2} fill="white" stroke="#BDB6A6" strokeWidth={2} />
          <rect x={10} y={34} width={80} height={68} rx={6} fill="#DCE7F5" stroke="#6E8DB8" strokeWidth={3} opacity={0.95} />
          <rect x={30} y={34} width={40} height={6} rx={3} fill="#3E5A85" />
        </svg>
      );
    case "robot":
      return (
        <div style={{ ...box, position: "relative" }}>
          <svg width={w} height={w} viewBox="0 0 100 100">
            <line x1={50} y1={6} x2={50} y2={20} stroke="#6E737B" strokeWidth={4} />
            <circle cx={50} cy={6} r={5} fill="#E3121B" />
            <rect x={14} y={20} width={72} height={60} rx={14} fill="#C9D1DC" stroke="#7D8794" strokeWidth={3} />
            <circle cx={36} cy={46} r={8} fill="#2A9DF4" />
            <circle cx={64} cy={46} r={8} fill="#2A9DF4" />
            <rect x={34} y={62} width={32} height={6} rx={3} fill="#7D8794" />
          </svg>
          <Label text="IA" />
        </div>
      );
    case "warning":
      return (
        <svg width={w} height={w * 0.9} viewBox="0 0 100 90" style={{ transform: `rotate(${3 * Math.sin(f / 5)}deg)` }}>
          <path d="M50 4 L96 86 L4 86 Z" fill="#F2C14E" stroke="#1E1B18" strokeWidth={5} strokeLinejoin="round" />
          <rect x={46} y={30} width={8} height={30} rx={3} fill="#1E1B18" />
          <circle cx={50} cy={72} r={5} fill="#1E1B18" />
        </svg>
      );
    case "chart": {
      const h = [28, 40, 54, 78];
      return (
        <svg width={w} height={w * 0.8} viewBox="0 0 100 80">
          <line x1={6} y1={76} x2={96} y2={76} stroke="#1E1B18" strokeWidth={3} />
          {h.map((v, i) => <rect key={i} x={12 + i * 22} y={76 - v * Math.min(1, Math.max(0, (f - i * 4) / 14))} width={16} height={v * Math.min(1, Math.max(0, (f - i * 4) / 14))} rx={2} fill={i === 3 ? "#E3121B" : "#2E9E5B"} />)}
        </svg>
      );
    }
    case "vinyl":
      return (
        <div style={box}>
          <svg width={w} height={w} viewBox="0 0 100 100" style={{ transform: `rotate(${f * 4}deg)` }}>
            <circle cx={50} cy={50} r={48} fill="#141414" />
            {[40, 32, 24].map((r) => <circle key={r} cx={50} cy={50} r={r} fill="none" stroke="#2C2C2C" strokeWidth={2} />)}
            <circle cx={50} cy={50} r={15} fill="#E3121B" />
            <circle cx={50} cy={50} r={3} fill="#141414" />
          </svg>
          {spec.label && <Label text={spec.label} />}
        </div>
      );
    case "hourglass":
      return (
        <svg width={w} height={w * 1.4} viewBox="0 0 70 100" style={{ transform: `rotate(${(f * 3) % 360 < 180 ? 0 : 0}deg)` }}>
          <rect x={6} y={2} width={58} height={8} rx={3} fill="#8A5A2B" />
          <rect x={6} y={90} width={58} height={8} rx={3} fill="#8A5A2B" />
          <path d="M14 10 L56 10 Q56 34 35 50 Q56 66 56 90 L14 90 Q14 66 35 50 Q14 34 14 10 Z" fill="rgba(200,230,255,0.5)" stroke="#8A5A2B" strokeWidth={3} />
          <path d={`M22 ${16 + Math.min(20, f / 6)} L48 ${16 + Math.min(20, f / 6)} L35 48 Z`} fill="#E0B25A" />
          <path d={`M35 90 L${35 - Math.min(18, f / 6)} 90 L35 ${90 - Math.min(26, f / 5)} L${35 + Math.min(18, f / 6)} 90 Z`} fill="#E0B25A" />
        </svg>
      );
    case "colosseum": {
      // Colisée simplifié : ellipse à trois rangées d'arcades, côté droit en ruine
      const arcs = (y: number, h: number, n: number, x0: number, x1: number) => Array.from({ length: n }, (_, i) => {
        const x = x0 + ((x1 - x0) * (i + 0.5)) / n;
        const aw = ((x1 - x0) / n) * 0.55;
        return <path key={`${y}-${i}`} d={`M${x - aw / 2} ${y + h} L${x - aw / 2} ${y + aw / 2} Q${x} ${y - aw * 0.15} ${x + aw / 2} ${y + aw / 2} L${x + aw / 2} ${y + h} Z`} fill="#7A5A3A" />;
      });
      return (
        <div style={box}>
          <svg width={w} height={w * 0.62} viewBox="0 0 200 124">
            <ellipse cx={100} cy={118} rx={96} ry={6} fill="rgba(60,40,20,0.15)" />
            <path d="M8 116 L8 40 Q100 8 192 26 L192 50 L176 58 L176 116 Z" fill="#E9C58E" stroke="#B88A55" strokeWidth={3} strokeLinejoin="round" />
            <path d="M8 40 Q100 8 192 26" stroke="#B88A55" strokeWidth={3} fill="none" />
            <line x1={8} y1={64} x2={176} y2={64} stroke="#B88A55" strokeWidth={3} />
            <line x1={8} y1={90} x2={176} y2={90} stroke="#B88A55" strokeWidth={3} />
            {arcs(42, 20, 8, 12, 172)}
            {arcs(68, 20, 8, 12, 172)}
            {arcs(94, 22, 8, 12, 172)}
          </svg>
          {spec.label && <Label text={spec.label} size={w * 0.1} />}
        </div>
      );
    }
    case "ticket": {
      const x = spec.crossed ? interpolate(f, [8, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
      return (
        <div style={{ ...box, position: "relative" }}>
          <div style={{ width: w, height: w * 0.5, background: spec.free ? "#3DAA5C" : "#F2C14E", borderRadius: 14, border: `5px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 900, fontSize: w * 0.22, color: INK, boxShadow: "6px 6px 0 rgba(30,27,24,0.2)", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", left: w * 0.26, top: 0, bottom: 0, borderLeft: `4px dashed ${INK}` }} />
            <span style={{ marginLeft: w * 0.22, color: spec.free ? "white" : INK }}>{spec.price}</span>
          </div>
          {spec.crossed && <div style={{ position: "absolute", left: -10, top: w * 0.25 - 6, width: (w + 20) * x, height: 12, background: "#E3121B", transform: "rotate(-14deg)", transformOrigin: "0 50%", borderRadius: 6 }} />}
          {spec.label && <Label text={spec.label} size={w * 0.11} />}
        </div>
      );
    }
    case "flag": {
      const wave = Math.sin(f / 7) * 2;
      return (
        <div style={box}>
          <svg width={w} height={w * 0.9} viewBox="0 0 100 90">
            <rect x={6} y={4} width={4} height={84} rx={2} fill="#5B4A3A" />
            <g transform={`skewY(${wave})`}>
              {spec.country === "it" ? (
                <>
                  <rect x={10} y={6} width={28} height={50} fill="#1E9A4A" />
                  <rect x={38} y={6} width={28} height={50} fill="#FFFFFF" />
                  <rect x={66} y={6} width={28} height={50} fill="#D7262C" />
                </>
              ) : (
                <>
                  <rect x={10} y={6} width={42} height={50} fill="#F2C318" />
                  <rect x={52} y={6} width={42} height={50} fill="#FFFFFF" />
                  <path d="M66 22 L80 40 M80 22 L66 40" stroke="#C9A04A" strokeWidth={4} />
                  <path d="M73 16 L73 22" stroke="#C9A04A" strokeWidth={4} />
                </>
              )}
              <rect x={10} y={6} width={84} height={50} fill="none" stroke={INK} strokeWidth={3} />
            </g>
          </svg>
          {spec.label && <Label text={spec.label} size={w * 0.13} />}
        </div>
      );
    }
    case "plane":
      return (
        <svg width={w} height={w * 0.6} viewBox="0 0 100 60" style={{ transform: `translateY(${Math.sin(f / 9) * 3}px) rotate(-8deg)` }}>
          <path d="M6 32 Q4 26 12 26 L84 26 Q96 28 96 32 Q96 36 84 38 L12 38 Q4 38 6 32 Z" fill="#F4F4F4" stroke={INK} strokeWidth={3} />
          <path d="M42 28 L60 6 L68 6 L58 28 Z M42 36 L60 56 L68 56 L58 36 Z" fill="#1F6FEB" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <path d="M10 26 L6 12 L14 12 L22 26 Z" fill="#1F6FEB" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          {[70, 76, 82].map((x) => <circle key={x} cx={x} cy={31} r={2.2} fill="#4BA3FF" />)}
        </svg>
      );
    case "hotel":
      return (
        <svg width={w} height={w * 1.1} viewBox="0 0 100 110">
          <rect x={14} y={14} width={72} height={92} rx={4} fill="#F4EFE6" stroke={INK} strokeWidth={4} />
          <rect x={10} y={6} width={80} height={14} rx={3} fill="#1F6FEB" stroke={INK} strokeWidth={3} />
          {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => <rect key={`${r}-${c}`} x={24 + c * 20} y={28 + r * 16} width={12} height={10} rx={2} fill={(r + c + Math.floor(f / 20)) % 4 === 0 ? "#F2C14E" : "#9DB7D8"} />))}
          <rect x={42} y={88} width={16} height={18} fill="#7A5A3A" />
        </svg>
      );
    case "people": {
      const n = spec.n ?? 7;
      return (
        <svg width={w} height={w * 0.45} viewBox="0 0 200 90">
          {Array.from({ length: n }, (_, i) => {
            const x = 16 + (i * 168) / (n - 1);
            const y = Math.abs(Math.sin(f / 6 + i)) * -3;
            const c = ["#1F2340", "#E3121B", "#3DAA5C", "#F2C14E", "#1F6FEB", "#7A5A3A", "#8E44AD"][i % 7];
            return <g key={i} transform={`translate(${x} ${y + (i % 2) * 6})`}><circle cx={0} cy={22} r={10} fill="#C68E5E" /><rect x={-12} y={34} width={24} height={44} rx={10} fill={c} /></g>;
          })}
        </svg>
      );
    }
    case "crown":
      return (
        <svg width={w} height={w * 0.7} viewBox="0 0 100 70">
          <path d="M8 60 L14 18 L34 40 L50 8 L66 40 L86 18 L92 60 Z" fill="#F2C14E" stroke="#B8861A" strokeWidth={3} strokeLinejoin="round" />
          <rect x={8} y={58} width={84} height={10} rx={3} fill="#E0AE2E" />
        </svg>
      );
  }
};

// Étiquette-titre (gros sticker) et petit tag chiffré
export const Sticker: React.FC<{ text: string; color?: string; size?: number; rot?: number }> = ({ text, color = NAVY, size = 58, rot = -2 }) => (
  <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.02, color: "white", background: color, padding: `${size * 0.18}px ${size * 0.34}px`, borderBottom: "6px solid #E3121B", boxShadow: "6px 6px 0 rgba(30,27,24,0.25)", transform: `rotate(${rot}deg)`, textTransform: "uppercase", textAlign: "center", letterSpacing: -0.5, whiteSpace: "pre-line" }}>
    {text}
  </div>
);

export const Tag: React.FC<{ text: string; color?: string; size?: number }> = ({ text, color = INK, size = 34 }) => (
  <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: size, color: "white", background: color, padding: `${size * 0.16}px ${size * 0.38}px`, borderRadius: 6, boxShadow: "4px 4px 0 rgba(30,27,24,0.2)", whiteSpace: "pre-line", textAlign: "center", lineHeight: 1.1 }}>
    {text}
  </div>
);

export const Bubble: React.FC<{ text: string; tail?: "left" | "right" | "down"; w?: number; size?: number; think?: boolean }> = ({ text, tail = "down", w = 360, size = 30, think }) => (
  <div style={{ position: "relative", width: w }}>
    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: size, color: INK, background: "white", border: `4px solid ${INK}`, borderRadius: think ? 60 : 26, padding: "16px 22px", lineHeight: 1.2, textAlign: "center" }}>{text}</div>
    {!think && (
      <svg width={40} height={34} viewBox="0 0 40 34" style={{ position: "absolute", bottom: -29, left: tail === "left" ? 30 : tail === "right" ? w - 70 : w / 2 - 20 }}>
        <path d={tail === "right" ? "M4 0 L36 0 L34 32 Z" : "M4 0 L36 0 L6 32 Z"} fill="white" stroke={INK} strokeWidth={4} />
        <rect x={6} y={-4} width={28} height={8} fill="white" />
      </svg>
    )}
    {think && (
      <>
        <div style={{ position: "absolute", bottom: -26, left: w / 2 - 8, width: 22, height: 22, borderRadius: 99, background: "white", border: `4px solid ${INK}` }} />
        <div style={{ position: "absolute", bottom: -48, left: w / 2 + 4, width: 13, height: 13, borderRadius: 99, background: "white", border: `3px solid ${INK}` }} />
      </>
    )}
  </div>
);

// Tampon diagonal
export const Stamp: React.FC<{ text: string; color?: string; size?: number }> = ({ text, color = "#E3121B", size = 56 }) => (
  <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: size, color, border: `7px solid ${color}`, borderRadius: 12, padding: "6px 20px", transform: "rotate(-12deg)", background: "rgba(255,255,255,0.75)", whiteSpace: "nowrap" }}>{text}</div>
);

// Pictogrammes des rôles (personnes fictives d'un épisode « Comment ça marche ») : aucun visage dessiné.
export type IconName = "artist" | "manager" | "producer" | "venue" | "brand" | "label" | "phone" | "team" | "no" | "money";
export const Icon: React.FC<{ name: IconName; size: number; frame: number }> = ({ name, size, frame: f }) => {
  const s = size;
  switch (name) {
    case "artist":
      return (
        <svg width={s} height={s} viewBox="0 0 100 100">
          <rect x={38} y={10} width={24} height={44} rx={12} fill="#F4EFE6" />
          <rect x={38} y={10} width={24} height={18} rx={9} fill="#C9C2B6" />
          <path d="M30 44 Q30 66 50 66 Q70 66 70 44" stroke="#F4EFE6" strokeWidth={5} fill="none" />
          <rect x={47} y={66} width={6} height={18} fill="#F4EFE6" />
          <rect x={34} y={84} width={32} height={6} rx={3} fill="#F4EFE6" />
          <path d={`M78 ${22 + 3 * Math.sin(f / 8)} L78 6 L90 3 L90 18`} stroke="#F2C14E" strokeWidth={4} fill="none" />
          <circle cx={75} cy={23 + 3 * Math.sin(f / 8)} r={5} fill="#F2C14E" />
        </svg>
      );
    case "manager":
      return (
        <svg width={s} height={s} viewBox="0 0 100 100">
          <rect x={14} y={34} width={72} height={50} rx={8} fill="#F4EFE6" />
          <path d="M38 34 L38 24 Q38 20 42 20 L58 20 Q62 20 62 24 L62 34" stroke="#F4EFE6" strokeWidth={6} fill="none" />
          <rect x={14} y={52} width={72} height={6} fill="#C9C2B6" />
          <rect x={44} y={48} width={12} height={14} rx={2} fill="#F2C14E" />
        </svg>
      );
    case "producer":
      return (
        <svg width={s} height={s} viewBox="0 0 100 100">
          <rect x={8} y={40} width={84} height={40} rx={6} fill="#F4EFE6" />
          {[20, 36, 52, 68, 84].map((x, i) => (
            <g key={x}>
              <rect x={x - 2} y={46} width={4} height={28} fill="#8A8378" />
              <rect x={x - 6} y={50 + ((i * 7 + Math.round(f / 6)) % 18)} width={12} height={6} rx={2} fill="#E3121B" />
            </g>
          ))}
          <ellipse cx={50} cy={26} rx={16} ry={6} fill="#F2C14E" />
          <ellipse cx={50} cy={20} rx={16} ry={6} fill="#E0AE2E" />
          <ellipse cx={50} cy={14} rx={16} ry={6} fill="#F2C14E" />
        </svg>
      );
    case "venue":
      return (
        <svg width={s} height={s} viewBox="0 0 100 100">
          <path d="M22 10 L34 60 L10 60 Z M78 10 L90 60 L66 60 Z" fill="rgba(242,193,78,0.45)" />
          <rect x={6} y={60} width={88} height={14} fill="#8A5A2B" />
          <rect x={6} y={74} width={88} height={16} fill="#5E3C1C" />
          <rect x={46} y={36} width={8} height={24} rx={3} fill="#F4EFE6" />
          <circle cx={50} cy={32} r={7} fill="#F4EFE6" />
        </svg>
      );
    case "brand":
      return (
        <svg width={s} height={s} viewBox="0 0 100 100">
          <path d="M30 14 L42 10 Q50 20 58 10 L70 14 L92 30 L82 46 L72 40 L72 90 L28 90 L28 40 L18 46 L8 30 Z" fill="#F4EFE6" />
          <circle cx={50} cy={50} r={10} fill="#E3121B" />
        </svg>
      );
    case "label":
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" style={{ transform: `rotate(${f * 3}deg)` }}>
          <circle cx={50} cy={50} r={42} fill="#141414" stroke="#F4EFE6" strokeWidth={3} />
          {[34, 26].map((r) => <circle key={r} cx={50} cy={50} r={r} fill="none" stroke="#3A3A3A" strokeWidth={2} />)}
          <circle cx={50} cy={50} r={14} fill="#F2C14E" />
          <circle cx={50} cy={50} r={3} fill="#141414" />
        </svg>
      );
    case "phone":
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" style={{ transform: `rotate(${6 * Math.sin(f * 1.3)}deg)` }}>
          <rect x={30} y={10} width={40} height={80} rx={8} fill="#F4EFE6" />
          <rect x={35} y={18} width={30} height={58} rx={3} fill="#4AA3FF" />
          <path d="M18 30 Q10 50 18 70 M82 30 Q90 50 82 70" stroke="#F2C14E" strokeWidth={4} fill="none" />
        </svg>
      );
    case "team":
      return (
        <svg width={s} height={s} viewBox="0 0 100 100">
          {[[28, 0.85], [72, 0.85], [50, 1]].map(([x, k], i) => (
            <g key={i} transform={`translate(${x} 56) scale(${k})`}>
              <circle cx={0} cy={-18} r={12} fill="#F4EFE6" />
              <path d="M-20 22 Q-20 -2 0 -2 Q20 -2 20 22 Z" fill="#F4EFE6" />
            </g>
          ))}
        </svg>
      );
    case "no":
      return (
        <svg width={s} height={s} viewBox="0 0 100 100">
          <circle cx={50} cy={50} r={40} fill="none" stroke="#E3121B" strokeWidth={10} />
          <path d="M22 22 L78 78" stroke="#E3121B" strokeWidth={10} />
        </svg>
      );
    case "money":
      return (
        <svg width={s} height={s} viewBox="0 0 100 100">
          {[0, 1, 2].map((k) => <rect key={k} x={14 + k * 4} y={30 + k * 12} width={72} height={34} rx={4} fill={k % 2 ? "#3E8E4E" : "#4FA35F"} stroke="#F4EFE6" strokeWidth={2} />)}
          <circle cx={54} cy={71} r={9} fill="#E8D9A8" />
        </svg>
      );
  }
};
