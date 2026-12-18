import React from "react";
import { staticFile, useCurrentFrame } from "remotion";

// Le studio Rythmik Hits : un panorama de 2400 x 1920 en trois zones, filmé par la caméra.
//  - vinyl   (x ≈ 500)  : mur de vinyles, canapé, lampe chaude     → culture, histoire
//  - screen  (x ≈ 1200) : grand écran, néon du logo                → actu, chiffres
//  - console (x ≈ 1900) : table de mixage, écrans, enceintes        → métier, production

export type Zone = "vinyl" | "screen" | "console";
export const ZONE_X: Record<Zone, number> = { vinyl: 520, screen: 1200, console: 1880 };
export const PANO_W = 2400;

const WOOD = "#3A2418";

const Vinyls: React.FC = () => {
  const covers = ["#C2402F", "#E2B04A", "#2F5D7C", "#8E3B5C", "#D9D2C3", "#3F7A4B", "#B5652B", "#1F1F27", "#C98E2C", "#6B2D2D"];
  return (
    <g>
      {[0, 1, 2].map((row) =>
        Array.from({ length: 6 }).map((_, i) => {
          const c = covers[(row * 6 + i * 3) % covers.length];
          const x = 210 + i * 108;
          const y = 520 + row * 150;
          return (
            <g key={`${row}-${i}`}>
              <rect x={x} y={y} width={92} height={92} fill={c} />
              <circle cx={x + 46} cy={y + 46} r={26 + ((i + row) % 3) * 6} fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth={6} />
              <rect x={x} y={y} width={92} height={92} fill="url(#cover-sheen)" />
            </g>
          );
        }),
      )}
      {[0, 1, 2].map((row) => (
        <rect key={row} x={190} y={614 + row * 150} width={660} height={10} fill={WOOD} />
      ))}
    </g>
  );
};

const Console: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {/* écrans */}
    {[1560, 1840, 2120].map((x, i) => (
      <g key={x}>
        <rect x={x - 120} y={760} width={240} height={150} rx={8} fill="#0C0D12" stroke="#2A2C35" strokeWidth={6} />
        {Array.from({ length: 22 }).map((_, k) => {
          const h = 12 + 50 * Math.abs(Math.sin(k * 0.7 + i + f / 9));
          return <rect key={k} x={x - 104 + k * 9.5} y={880 - h} width={6} height={h} fill={k % 5 === 0 ? "#E3121B" : "#F2C14E"} opacity={0.75} />;
        })}
      </g>
    ))}
    {/* enceintes */}
    {[1400, 2290].map((x) => (
      <g key={x}>
        <rect x={x - 60} y={820} width={120} height={200} rx={10} fill="#16161B" />
        <circle cx={x} cy={870} r={22} fill="#0A0A0D" stroke="#2C2C34" strokeWidth={4} />
        <circle cx={x} cy={955} r={42} fill="#0A0A0D" stroke="#2C2C34" strokeWidth={5} />
      </g>
    ))}
    {/* table de mixage */}
    <path d="M1380 1060 L2340 1060 L2400 1180 L1320 1180 Z" fill="#1B1B21" />
    {Array.from({ length: 40 }).map((_, k) => (
      <rect key={k} x={1420 + k * 22} y={1080 + (k % 3) * 18} width={8} height={30} rx={3} fill={k % 7 === 0 ? "#E3121B" : "#6A6A75"} />
    ))}
  </g>
);

export const Studio: React.FC<{ light?: "warm" | "cool" | "soft" }> = ({ light = "warm" }) => {
  const f = useCurrentFrame();
  const flick = 0.92 + 0.08 * Math.sin(f / 13);
  return (
    <svg viewBox={`0 0 ${PANO_W} 1920`} width={PANO_W} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#17110E" />
          <stop offset="60%" stopColor="#2A1C16" />
          <stop offset="100%" stopColor="#120D0B" />
        </linearGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3B2519" />
          <stop offset="100%" stopColor="#140C08" />
        </linearGradient>
        <linearGradient id="cover-sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity={0.18} />
          <stop offset="50%" stopColor="white" stopOpacity={0} />
        </linearGradient>
        <radialGradient id="lamp" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFC679" stopOpacity={0.9} />
          <stop offset="100%" stopColor="#FFC679" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="screenglow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E3121B" stopOpacity={0.35} />
          <stop offset="100%" stopColor="#E3121B" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={PANO_W} height={1920} fill="url(#wall)" />
      {/* panneaux acoustiques en lattes de bois */}
      {Array.from({ length: 120 }).map((_, i) => (
        <rect key={i} x={i * 20} y={180} width={12} height={1000} fill={WOOD} opacity={i % 2 ? 0.55 : 0.4} />
      ))}
      <rect x={0} y={1180} width={PANO_W} height={740} fill="url(#floor)" />
      <rect x={0} y={1176} width={PANO_W} height={8} fill="#E3121B" opacity={0.55} />

      {/* zone vinyles */}
      <rect x={170} y={480} width={700} height={500} fill="#0F0B09" opacity={0.6} />
      <Vinyls />
      <ellipse cx={980} cy={560} rx={230} ry={230} fill="url(#lamp)" opacity={0.55 * flick} />
      <rect x={972} y={560} width={10} height={560} fill="#2A1A10" />
      <path d="M930 520 L1030 520 L1010 580 L950 580 Z" fill="#E8B46A" />
      <path d="M180 1120 C 180 1060, 840 1060, 840 1120 L840 1250 L180 1250 Z" fill="#5A2A20" />

      {/* zone écran */}
      <ellipse cx={1200} cy={720} rx={520} ry={360} fill="url(#screenglow)" />
      <rect x={950} y={450} width={500} height={330} rx={14} fill="#0A0A0E" stroke="#26262E" strokeWidth={10} />
      <image href={staticFile("logo.png")} x={1110} y={505} width={180} height={180} opacity={0.85} />
      <text x={1200} y={740} textAnchor="middle" fill="#F2C14E" fontSize={34} fontFamily="Inter, sans-serif" fontWeight={800} letterSpacing={6}>
        RYTHMIK HITS
      </text>

      <Console f={f} />

      {/* plantes et lumières pratiques */}
      <ellipse cx={1500} cy={360} rx={160} ry={160} fill="url(#lamp)" opacity={0.35} />
      <ellipse cx={300} cy={330} rx={180} ry={180} fill="url(#lamp)" opacity={0.3} />
      {[1050, 1350].map((x) => (
        <g key={x}>
          <rect x={x - 30} y={1080} width={60} height={90} rx={8} fill="#2A1A12" />
          {[-40, -15, 10, 35].map((dx, i) => (
            <ellipse key={i} cx={x + dx * 0.6} cy={1040 - i * 18} rx={18} ry={46} fill="#2F4A2A" transform={`rotate(${dx} ${x} 1080)`} />
          ))}
        </g>
      ))}

      {/* ambiance de la lumière */}
      <rect width={PANO_W} height={1920} fill={light === "cool" ? "#1B2A4A" : light === "soft" ? "#3A2A22" : "#4A2A10"} opacity={0.18} style={{ mixBlendMode: "screen" }} />
    </svg>
  );
};
