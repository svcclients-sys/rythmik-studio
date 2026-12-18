import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

// PremiumBackground : trois directions artistiques, toutes calmes et en profondeur, pensées autour
// du présentateur (sweat moutarde, peau brune, lunettes dorées) et du logo or.
export type BgVariant = "ivoire" | "nuit" | "sable";

export const PALETTE: Record<BgVariant, { base: string; ink: string; soft: string; accent: string; text: string; film: string; glow: string }> = {
  ivoire: { base: "#F3ECDF", ink: "#1E1B18", soft: "#E4D8C3", accent: "#C9A04A", text: "#1E1B18", film: "#16161A", glow: "rgba(255,248,232,0.9)" },
  nuit: { base: "#0E1424", ink: "#F4EFE6", soft: "#1A2440", accent: "#E2B65A", text: "#F4EFE6", film: "#08080B", glow: "rgba(226,182,90,0.28)" },
  sable: { base: "#E9D9C2", ink: "#2A1A12", soft: "#D9B99A", accent: "#B4532F", text: "#2A1A12", film: "#1A1412", glow: "rgba(255,236,210,0.8)" },
};

export const PremiumBackground: React.FC<{ variant: BgVariant }> = ({ variant }) => {
  const f = useCurrentFrame();
  const p = PALETTE[variant];
  const drift = Math.sin(f / 90) * 14; // parallaxe très lente
  if (variant === "ivoire") {
    return (
      <AbsoluteFill style={{ background: `radial-gradient(120% 70% at 50% 38%, #FBF7EF 0%, ${p.base} 55%, #E6DAC6 100%)` }}>
        <svg width={1080} height={1920} style={{ position: "absolute" }}>
          <defs>
            <linearGradient id="arch" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.75} />
              <stop offset="1" stopColor="#FFFFFF" stopOpacity={0} />
            </linearGradient>
          </defs>
          {/* arches architecturales en retrait */}
          <g transform={`translate(${drift * 0.4} 0)`} opacity={0.9}>
            {[-260, 1340].map((x, i) => (
              <path key={i} d={`M${x - 300} 1500 L${x - 300} 640 A300 300 0 0 1 ${x + 300} 640 L${x + 300} 1500 Z`} fill="url(#arch)" />
            ))}
            <path d="M190 1500 L190 520 A350 350 0 0 1 890 520 L890 1500" fill="none" stroke="#D9C9AE" strokeWidth={3} opacity={0.7} />
            <path d="M230 1500 L230 540 A310 310 0 0 1 850 540 L850 1500" fill="none" stroke={p.accent} strokeWidth={1.5} opacity={0.45} />
          </g>
          {/* sol : ligne d'horizon douce sous le présentateur */}
          <rect x={0} y={1460} width={1080} height={460} fill="#E2D3BB" opacity={0.55} />
          <line x1={0} y1={1460} x2={1080} y2={1460} stroke={p.accent} strokeWidth={2} opacity={0.35} />
        </svg>
      </AbsoluteFill>
    );
  }
  if (variant === "nuit") {
    return (
      <AbsoluteFill style={{ background: `radial-gradient(90% 55% at 50% 42%, #22305A 0%, ${p.base} 60%, #05070D 100%)` }}>
        <svg width={1080} height={1920} style={{ position: "absolute" }}>
          <defs>
            <radialGradient id="spot" cx="0.5" cy="0" r="1">
              <stop offset="0" stopColor="#FFE7B0" stopOpacity={0.22} />
              <stop offset="1" stopColor="#FFE7B0" stopOpacity={0} />
            </radialGradient>
          </defs>
          {/* éclairage indirect venu du haut */}
          <path d={`M${420 + drift} -40 L${80 + drift} 1300 L${1000 + drift} 1300 L${660 + drift} -40 Z`} fill="url(#spot)" />
          {/* panneaux acoustiques verticaux */}
          {Array.from({ length: 9 }).map((_, i) => (
            <rect key={i} x={i * 124 - 10 + drift * 0.3} y={0} width={4} height={1920} fill={p.accent} opacity={0.05} />
          ))}
          <rect x={0} y={1460} width={1080} height={460} fill="#05070D" opacity={0.55} />
          <line x1={0} y1={1460} x2={1080} y2={1460} stroke={p.accent} strokeWidth={2} opacity={0.4} />
        </svg>
      </AbsoluteFill>
    );
  }
  // sable / terracotta
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #F2E6D4 0%, ${p.base} 50%, #DCC3A4 100%)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <g transform={`translate(${drift * 0.5} 0)`}>
          <circle cx={900} cy={360} r={260} fill={p.accent} opacity={0.14} />
          <rect x={-80} y={1080} width={420} height={420} rx={210} fill="#C98A62" opacity={0.16} />
          <path d="M760 1500 L1080 1180 L1080 1500 Z" fill={p.accent} opacity={0.12} />
        </g>
        {/* grain fin */}
        {Array.from({ length: 140 }).map((_, i) => (
          <circle key={i} cx={(i * 397) % 1080} cy={(i * 811) % 1920} r={1.6} fill="#7A4A30" opacity={0.12} />
        ))}
        <rect x={0} y={1460} width={1080} height={460} fill="#CFAE8C" opacity={0.45} />
        <line x1={0} y1={1460} x2={1080} y2={1460} stroke={p.accent} strokeWidth={2} opacity={0.35} />
      </svg>
    </AbsoluteFill>
  );
};
