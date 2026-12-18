import React from "react";
import { useCurrentFrame } from "remotion";

// Mascotte présentatrice Rythmik Hits : personnage 2D original, en SVG.
// open : ouverture de la bouche (0 à 1), à brancher plus tard sur le volume de la voix.
// gesture : 0 = bras baissé, 1 = main levée qui explique.

const SKIN = "#7A4A2E";
const SKIN_DARK = "#5E3620";
const HAIR = "#141414";
const RED = "#E3121B";

export const Mascot: React.FC<{
  open: number;
  gesture: number;
  wave?: boolean;
  width: number;
}> = ({ open, gesture, wave, width }) => {
  const f = useCurrentFrame();
  // clignement toutes les ~3,5 s
  const blinkPhase = f % 105;
  const blink = blinkPhase < 4 ? 0.1 : 1;
  // hochement de tête léger, au rythme
  const bob = Math.sin(f / 8) * 2.2;
  const nod = Math.sin(f / 15) * 2;
  const brow = -6 * Math.min(1, open * 1.4);
  const mouthRy = 3 + 30 * open;
  const armAngle = wave ? 150 + 22 * Math.sin(f / 4) : 12 + 115 * gesture + 8 * Math.sin(f / 9) * gesture;

  return (
    <svg viewBox="0 0 400 600" width={width} height={width * 1.5} style={{ overflow: "visible" }}>
      {/* corps : t-shirt rouge */}
      <g transform={`translate(0 ${bob * 0.5})`}>
        <path d="M60 820 L60 600 C 60 470, 110 420, 200 420 C 290 420, 340 470, 340 600 L340 820 Z" fill={RED} />
        <path d="M165 420 L200 465 L235 420 Z" fill={SKIN_DARK} />
        <text x={200} y={545} textAnchor="middle" fontFamily="'Inter Display', Inter, sans-serif" fontWeight={900} fontSize={58} fill="white">
          RH
        </text>
        {/* bras droit (côté gauche de l'image) qui explique */}
        <g transform={`rotate(${armAngle} 95 470)`}>
          <rect x={80} y={465} width={34} height={150} rx={17} fill={RED} />
          <circle cx={97} cy={622} r={26} fill={SKIN} />
        </g>
      </g>
      {/* cou */}
      <rect x={172} y={340} width={56} height={90} rx={20} fill={SKIN_DARK} />
      {/* tête */}
      <g transform={`translate(0 ${bob}) rotate(${nod} 200 260)`}>
        {/* oreilles */}
        <ellipse cx={82} cy={265} rx={20} ry={30} fill={SKIN} />
        <ellipse cx={318} cy={265} rx={20} ry={30} fill={SKIN} />
        <ellipse cx={200} cy={250} rx={120} ry={135} fill={SKIN} />
        {/* cheveux : afro court */}
        <g fill={HAIR}>
          <ellipse cx={200} cy={155} rx={125} ry={72} />
          {[95, 130, 165, 200, 235, 270, 305].map((x, i) => (
            <circle key={i} cx={x} cy={130 + (i % 2) * 14 - Math.abs(200 - x) * -0.12} r={34} />
          ))}
        </g>
        {/* casque audio rouge */}
        <path d="M70 250 C 70 70, 330 70, 330 250" stroke={RED} strokeWidth={18} fill="none" strokeLinecap="round" />
        <rect x={52} y={225} width={40} height={80} rx={16} fill={RED} />
        <rect x={308} y={225} width={40} height={80} rx={16} fill={RED} />
        {/* sourcils */}
        <g transform={`translate(0 ${brow})`} fill={HAIR}>
          <rect x={120} y={192} width={56} height={13} rx={6} transform="rotate(-6 148 198)" />
          <rect x={224} y={192} width={56} height={13} rx={6} transform="rotate(6 252 198)" />
        </g>
        {/* yeux */}
        <g transform={`translate(0 ${245}) scale(1 ${blink}) translate(0 ${-245})`}>
          <ellipse cx={150} cy={245} rx={24} ry={28} fill="white" />
          <ellipse cx={250} cy={245} rx={24} ry={28} fill="white" />
          <circle cx={154} cy={250} r={13} fill={HAIR} />
          <circle cx={254} cy={250} r={13} fill={HAIR} />
          <circle cx={158} cy={245} r={4} fill="white" />
          <circle cx={258} cy={245} r={4} fill="white" />
        </g>
        {/* nez */}
        <path d="M190 280 Q200 300 210 280" stroke={SKIN_DARK} strokeWidth={6} fill="none" strokeLinecap="round" />
        {/* bouche */}
        {open < 0.05 ? (
          <path d="M160 322 Q200 350 240 322" stroke="#3A1A10" strokeWidth={8} fill="none" strokeLinecap="round" />
        ) : (
          <g>
            <ellipse cx={200} cy={330} rx={34 + 6 * open} ry={mouthRy} fill="#3A1A10" />
            <rect x={175} y={330 - mouthRy} width={50} height={Math.min(10, mouthRy)} rx={3} fill="white" />
            <ellipse cx={200} cy={330 + mouthRy * 0.55} rx={18} ry={mouthRy * 0.35} fill="#C2414B" />
          </g>
        )}
        {/* joues */}
        <ellipse cx={118} cy={300} rx={18} ry={10} fill={RED} opacity={0.18} />
        <ellipse cx={282} cy={300} rx={18} ry={10} fill={RED} opacity={0.18} />
      </g>
    </svg>
  );
};

// Bouche simulée tant qu'il n'y a pas de voix enregistrée
export const fakeMouth = (frame: number, talking: boolean) => {
  if (!talking) return 0;
  const v = Math.abs(Math.sin(frame * 0.9) * Math.sin(frame * 0.37 + 1.3)) + 0.15 * Math.sin(frame * 2.1);
  // petites pauses entre les mots
  const pause = Math.sin(frame * 0.21) > 0.85 ? 0 : 1;
  return Math.max(0, Math.min(1, v * pause));
};
