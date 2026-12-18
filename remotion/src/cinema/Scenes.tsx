import React from "react";
import { interpolate, spring } from "remotion";
import { FH, FW } from "./FilmStrip3D";

// Scènes animées qui vivent DANS les cases de la pellicule. Chaque scène reçoit `t` (images depuis
// son début) et gère sa propre caméra (plan, travelling, zoom), ses personnages et ses chiffres.
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
export const FONT = "Inter, 'DejaVu Sans', sans-serif";

// Caméra interne à la case : zoom (s) et cadrage (cx, cy = point visé dans la scène 640×400)
export const Cam: React.FC<{ s: number; cx: number; cy: number; children: React.ReactNode }> = ({ s, cx, cy, children }) => (
  <svg width={FW} height={FH} viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" style={{ display: "block" }}>
    <g transform={`translate(320 200) scale(${s}) translate(${-cx} ${-cy})`}>{children}</g>
  </svg>
);

// Personnage secondaire (silhouette plate, lisible en petit). Nayo = rouge, Momo = bleu marine.
export const Person: React.FC<{ x: number; y: number; s?: number; shirt: string; skin?: string; hair?: string; t: number; mic?: boolean; armUp?: number; turn?: number; cap?: boolean; suit?: boolean }> = ({
  x, y, s = 1, shirt, skin = "#7A4A2E", hair = "#1A120C", t, mic, armUp = 0, turn = 0, cap, suit,
}) => {
  const bob = Math.sin(t / 5) * 2;
  const up = armUp;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      {/* jambes */}
      <rect x={-17} y={40} width={14} height={62} rx={6} fill="#22222A" />
      <rect x={3} y={40} width={14} height={62} rx={6} fill="#22222A" />
      {/* bras arrière */}
      <path d={`M-24 -4 Q${-40} ${30 - up * 50} ${-36} ${54 - up * 104}`} stroke={shirt} strokeWidth={13} fill="none" strokeLinecap="round" />
      {/* buste */}
      <path d="M-28 -12 Q0 -24 28 -12 L24 46 L-24 46 Z" fill={shirt} />
      {suit && <path d="M0 -16 L-8 20 L0 44 L8 20 Z" fill="#F4EFE6" />}
      {suit && <path d="M0 -10 L-4 12 L0 26 L4 12 Z" fill="#C9A04A" />}
      {/* bras avant (micro) */}
      <path d={`M24 -4 Q${38 + turn * 8} ${18 - (mic ? 26 : 0)} ${mic ? 14 : 34} ${mic ? -30 : 50}`} stroke={shirt} strokeWidth={13} fill="none" strokeLinecap="round" />
      {mic && <rect x={8} y={-50} width={9} height={24} rx={4} fill="#1A1A1E" transform="rotate(-12 12 -38)" />}
      {mic && <circle cx={12} cy={-52} r={8} fill="#3A3A40" />}
      {/* tête */}
      <circle cx={turn * 3} cy={-38} r={22} fill={skin} />
      <path d={`M${-21 + turn * 3} -42 Q${turn * 3} -70 ${21 + turn * 3} -42 Q${turn * 3} -54 ${-21 + turn * 3} -42 Z`} fill={hair} />
      {cap && <path d={`M${-22 + turn * 3} -46 Q${turn * 3} -72 ${22 + turn * 3} -46 L${34 + turn * 4} -44 L${22 + turn * 3} -40 Z`} fill="#1A1A1E" />}
      <circle cx={-7 + turn * 6} cy={-38} r={2.6} fill="#120A06" />
      <circle cx={7 + turn * 6} cy={-38} r={2.6} fill="#120A06" />
      <path d={`M${-6 + turn * 6} -28 Q${turn * 6} -24 ${6 + turn * 6} -28`} stroke="#120A06" strokeWidth={2} fill="none" strokeLinecap="round" />
    </g>
  );
};

// Public : têtes et mains qui sautent, lumières de téléphones
export const Crowd: React.FC<{ t: number; y: number; n: number; scale?: number; phones?: boolean }> = ({ t, y, n, scale = 1, phones }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const x = (i + 0.5) * (640 / n) + ((i * 37) % 13) - 6;
      const j = Math.max(0, Math.sin(t / 4 + i * 1.7)) * 8 * scale;
      const hand = (i * 7) % 3 === 0;
      return (
        <g key={i} transform={`translate(${x} ${y - j})`}>
          <ellipse cx={0} cy={26 * scale} rx={22 * scale} ry={30 * scale} fill={i % 2 ? "#14141C" : "#1C1C26"} />
          <circle cx={0} cy={-8 * scale} r={14 * scale} fill={i % 3 ? "#1E1E28" : "#26262F"} />
          {hand && <path d={`M${10 * scale} ${6 * scale} L${18 * scale} ${-34 * scale}`} stroke="#1E1E28" strokeWidth={8 * scale} strokeLinecap="round" />}
          {hand && phones && <rect x={13 * scale} y={-52 * scale} width={11 * scale} height={18 * scale} rx={2} fill="#FFF6D8" opacity={0.85 + 0.15 * Math.sin(t / 3 + i)} />}
        </g>
      );
    })}
  </g>
);

export const Beams: React.FC<{ t: number; color: string }> = ({ t, color }) => (
  <g style={{ mixBlendMode: "screen" }}>
    {[140, 320, 500].map((x, i) => {
      const sw = Math.sin(t / 18 + i * 2) * 60;
      return <path key={i} d={`M${x} -10 L${x - 90 + sw} 400 L${x + 90 + sw} 400 Z`} fill={color} opacity={0.16} />;
    })}
  </g>
);

export const Money: React.FC<{ x: number; y: number; label: string; rot?: number; w?: number; color?: string }> = ({ x, y, label, rot = 0, w = 120, color = "#3E8E5A" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-w / 2} y={-w * 0.27} width={w} height={w * 0.54} rx={6} fill={color} stroke="#E8F3E0" strokeWidth={3} />
    <circle cx={0} cy={0} r={w * 0.17} fill="none" stroke="#E8F3E0" strokeWidth={2} opacity={0.7} />
    <text x={0} y={w * 0.07} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={w * 0.2} fill="#FFFFFF">{label}</text>
  </g>
);

export const Chip: React.FC<{ x: number; y: number; text: string; bg: string; color?: string; size?: number; o?: number; s?: number }> = ({ x, y, text, bg, color = "#fff", size = 26, o = 1, s = 1 }) => {
  const w = text.length * size * 0.62 + 28;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <rect x={-w / 2} y={-size * 0.95} width={w} height={size * 1.5} rx={8} fill={bg} />
      <text x={0} y={size * 0.32} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={size} fill={color}>{text}</text>
    </g>
  );
};

// 1. ACCROCHE — plan large d'un concert, cachet de 500 € qui tombe, lent travelling avant
export const SceneConcert: React.FC<{ t: number }> = ({ t }) => {
  const s = interpolate(t, [0, 150], [1, 1.18], clamp);
  const tag = spring({ frame: t - 18, fps: 30, config: { damping: 12 } });
  return (
    <Cam s={s} cx={320} cy={190}>
      <rect x={-200} y={-200} width={1040} height={800} fill="#0B0B14" />
      <rect x={-200} y={210} width={1040} height={40} fill="#20202C" />
      <Beams t={t} color="#FFD58A" />
      <rect x={180} y={196} width={280} height={18} rx={4} fill="#2A2A36" />
      <Person x={320} y={104} s={0.95} shirt="#D32A22" t={t} mic armUp={0.2} cap />
      <Crowd t={t} y={330} n={9} phones />
      <g transform={`translate(520 ${-60 + 150 * tag}) rotate(${-8 + 8 * tag})`}>
        <rect x={-74} y={-40} width={148} height={80} rx={10} fill="#F4EFE6" />
        <text x={0} y={-12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={16} fill="#5A5248">CACHET</text>
        <text x={0} y={24} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={38} fill="#1E1B18">500 €</text>
      </g>
    </Cam>
  );
};

// 2. CONTRECHAMP — depuis la scène, derrière Nayo : la salle pleine, travelling latéral
export const SceneCrowd: React.FC<{ t: number }> = ({ t }) => {
  const pan = interpolate(t, [0, 120], [270, 370], clamp);
  return (
    <Cam s={1.1} cx={pan} cy={210}>
      <rect x={-200} y={-200} width={1040} height={800} fill="#121222" />
      <Beams t={t + 40} color="#9CC2FF" />
      <Crowd t={t} y={170} n={12} scale={0.7} phones />
      <Crowd t={t + 9} y={250} n={10} scale={0.9} phones />
      <Crowd t={t + 5} y={340} n={8} scale={1.15} phones />
      {/* Nayo de dos, au premier plan */}
      <g transform="translate(120 330) scale(1.9)">
        <path d="M-30 60 Q-28 0 0 -8 Q28 0 30 60 Z" fill="#D32A22" />
        <circle cx={0} cy={-26} r={20} fill="#6B3E26" />
        <path d="M-21 -30 Q0 -56 21 -30 L28 -26 L-20 -24 Z" fill="#1A1A1E" />
      </g>
      <Chip x={430} y={60} text="COMPLET" bg="#E3121B" size={24} s={spring({ frame: t - 20, fps: 30, config: { damping: 11 } })} />
    </Cam>
  );
};

// 3. LE PARTAGE — Nayo et Momo autour du cachet ; Momo prend 15 % (75 €) ; calcul animé
export const SceneSplit: React.FC<{ t: number; take: number }> = ({ t, take }) => {
  // take = image (dans la scène) où Momo prend sa part
  const k = ease(t, take, take + 18);
  const s = interpolate(t, [0, take, take + 30], [1.0, 1.04, 1.12], clamp);
  const cy = interpolate(t, [0, take + 30], [200, 215], clamp);
  return (
    <Cam s={s} cx={320} cy={cy}>
      <rect x={-200} y={-200} width={1040} height={800} fill="#2B2230" />
      <rect x={-200} y={-200} width={1040} height={330} fill="#3A2E3E" />
      {/* table */}
      <path d="M40 260 L600 260 L640 400 L0 400 Z" fill="#6E4B32" />
      <rect x={40} y={252} width={560} height={12} fill="#8A6344" />
      <Person x={120} y={160} s={1.05} shirt="#D32A22" t={t} turn={1} />
      <Person x={520} y={160} s={1.05} shirt="#1F2340" skin="#8C5A3A" t={t} turn={-1} suit />
      {/* billets : 5 × 100 € */}
      {[0, 1, 2, 3, 4].map((i) => {
        const app = spring({ frame: t - 4 - i * 4, fps: 30, config: { damping: 13 } });
        return <Money key={i} x={200 + i * 62} y={312 - 30 * (1 - app) + (i % 2) * 14} rot={-8 + i * 4} w={92} label="100 €" />;
      })}
      {/* la part de Momo glisse vers lui */}
      <g transform={`translate(${interpolate(k, [0, 1], [400, 520])} ${interpolate(k, [0, 1], [305, 240])})`} opacity={k > 0 ? 1 : 0}>
        <Money x={0} y={0} w={84} label="75 €" color="#2C5A8C" rot={8} />
      </g>
      <Chip x={320} y={70} text="MOMO · 15 %" bg="#1F2340" size={24} o={ease(t, take - 6, take + 4)} />
      <Chip x={320} y={122} text="− 75 €" bg="#E3121B" size={30} o={ease(t, take + 8, take + 18)} s={0.9 + 0.1 * ease(t, take + 8, take + 18)} />
    </Cam>
  );
};

// 4. CE QU'IL RESTE — 425 € dans la main de Nayo… et les factures qui arrivent (curiosité)
export const SceneRest: React.FC<{ t: number; bills: number }> = ({ t, bills }) => {
  const n = Math.round(interpolate(t, [0, 24], [500, 425], clamp));
  const s = interpolate(t, [0, 90], [1.12, 1.0], clamp); // dézoom de révélation
  const items = ["TRANSPORT ?", "STUDIO ?", "IMPÔTS ?"];
  return (
    <Cam s={s} cx={320} cy={200}>
      <rect x={-200} y={-200} width={1040} height={800} fill="#F1E7D6" />
      <circle cx={190} cy={210} r={150} fill="#E7D7BE" />
      <Person x={190} y={190} s={1.25} shirt="#D32A22" t={t} turn={1} />
      <Chip x={190} y={78} text={`${n} €`} bg="#2E7D4F" size={44} />
      {items.map((it, i) => {
        const a = spring({ frame: t - bills - i * 9, fps: 30, config: { damping: 12 } });
        return (
          <g key={i} transform={`translate(${470 + (1 - a) * 260} ${120 + i * 92}) rotate(${-4 + i * 4})`} opacity={a}>
            <rect x={-110} y={-36} width={220} height={72} rx={8} fill="#FFFFFF" stroke="#D9CBB4" strokeWidth={2} />
            <text x={0} y={10} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill="#E3121B">{it}</text>
          </g>
        );
      })}
    </Cam>
  );
};

// 5. Case « à suivre » : donne envie de voir la suite
export const SceneTeaser: React.FC<{ t: number }> = ({ t }) => (
  <Cam s={1} cx={320} cy={200}>
    <rect x={-200} y={-200} width={1040} height={800} fill="#15151C" />
    <text x={320} y={230} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={150} fill="#F2C14E" opacity={0.25 + 0.1 * Math.sin(t / 6)}>?</text>
  </Cam>
);
