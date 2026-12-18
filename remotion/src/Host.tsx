import React from "react";
import { useCurrentFrame } from "remotion";

// Guillaume, chroniqueur de Rythmik Hits : personnage 2D original (SVG).
// open  : ouverture de la bouche (0 à 1), du volume de la voix
// round : forme de la bouche (0 = étirée « i/é », 1 = ronde « o/ou »)
// expr  : expression du visage ; pose : gestes des deux bras

export type Expr = "neutral" | "smile" | "surprised" | "thinking" | "excited";
export type Pose = "rest" | "explain" | "point" | "wave" | "shrug" | "dance" | "count";

const SKIN = "#8A5638";
const SKIN_SHADE = "#6B3E26";
const SKIN_LIGHT = "#A86C48";
const HAIR = "#121212";
const RED = "#E3121B";
const GOLD = "#F2C14E";

const EXPR: Record<Expr, { browL: number; browR: number; tilt: number; eye: number; smile: number; look: number }> = {
  neutral: { browL: 0, browR: 0, tilt: 0, eye: 1, smile: 0.2, look: 0 },
  smile: { browL: -3, browR: -3, tilt: 2, eye: 0.85, smile: 1, look: 0 },
  surprised: { browL: -12, browR: -12, tilt: -2, eye: 1.25, smile: 0, look: 0 },
  thinking: { browL: 4, browR: -12, tilt: 5, eye: 0.9, smile: 0.1, look: -7 },
  excited: { browL: -9, browR: -9, tilt: -3, eye: 1.1, smile: 1, look: 0 },
};

// angles des bras (épaule gauche de l'image, épaule droite de l'image)
const armAngles = (pose: Pose, f: number): [number, number] => {
  const s = Math.sin;
  switch (pose) {
    case "explain":
      return [70 + 25 * s(f / 7), -8 + 4 * s(f / 11)];
    case "point":
      return [128 + 4 * s(f / 9), -8];
    case "wave":
      return [150 + 22 * s(f / 4), -8];
    case "shrug":
      return [55 + 6 * s(f / 10), -55 - 6 * s(f / 10)];
    case "dance":
      return [110 + 35 * s(f / 4), -110 - 35 * s(f / 4 + 1.5)];
    case "count":
      return [95 + 10 * s(f / 6), -95 - 10 * s(f / 6 + 1)];
    default:
      return [12, -10];
  }
};

const Arm: React.FC<{ x: number; angle: number }> = ({ x, angle }) => (
  <g transform={`rotate(${angle} ${x} 490)`}>
    <rect x={x - 20} y={480} width={40} height={150} rx={20} fill="url(#jacket)" />
    <rect x={x - 18} y={612} width={36} height={14} rx={6} fill="white" />
    <ellipse cx={x} cy={642} rx={22} ry={26} fill={SKIN} />
  </g>
);

export const Host: React.FC<{
  open: number;
  round?: number;
  expr?: Expr;
  pose?: Pose;
  width: number;
}> = ({ open, round = 0.5, expr = "neutral", pose = "rest", width }) => {
  const f = useCurrentFrame();
  const e = EXPR[expr];
  const blink = f % 97 < 4 || (f + 40) % 211 < 4 ? 0.08 : 1;
  const bob = Math.sin(f / 9) * 2 + (pose === "dance" ? Math.abs(Math.sin(f / 4)) * -10 : 0);
  const nod = Math.sin(f / 17) * 1.6 + open * 1.5 + e.tilt;
  const look = Math.sin(f / 50) * 2 + e.look;
  const m = Math.min(1, open);
  const [aL, aR] = armAngles(pose, f);
  const led = 0.5 + 0.5 * Math.sin(f / 6);
  // bouche : largeur et hauteur selon la forme du son
  const mw = (24 + 6 * m) * (1.15 - 0.35 * round);
  const mh = (4 + 20 * m) * (0.85 + 0.35 * round);
  const sm = e.smile;

  return (
    <svg viewBox="0 0 400 620" width={width} height={width * 1.55} style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id="face" cx="45%" cy="40%" r="65%">
          <stop offset="0%" stopColor={SKIN_LIGHT} />
          <stop offset="70%" stopColor={SKIN} />
          <stop offset="100%" stopColor={SKIN_SHADE} />
        </radialGradient>
        <linearGradient id="jacket" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#24242C" />
          <stop offset="100%" stopColor="#17171D" />
        </linearGradient>
      </defs>

      <g transform={`translate(0 ${bob * 0.5})`}>
        <path d="M40 840 L40 600 C 40 480, 110 430, 200 430 C 290 430, 360 480, 360 600 L360 840 Z" fill="url(#jacket)" />
        <path d="M160 430 L200 520 L240 430 Z" fill={RED} />
        <path d="M150 432 L200 540 L172 600 L128 470 Z" fill="#2E2E38" />
        <path d="M250 432 L200 540 L228 600 L272 470 Z" fill="#2E2E38" />
        <circle cx={118} cy={520} r={10} fill={GOLD} />
        <Arm x={85} angle={aL} />
        <Arm x={315} angle={aR} />
      </g>

      <path d="M170 350 L170 440 Q200 460 230 440 L230 350 Z" fill={SKIN_SHADE} />

      <g transform={`translate(0 ${bob}) rotate(${nod} 200 280)`}>
        <ellipse cx={92} cy={265} rx={16} ry={26} fill={SKIN_SHADE} />
        <ellipse cx={308} cy={265} rx={16} ry={26} fill={SKIN_SHADE} />
        <path d="M95 230 C 95 130, 305 130, 305 230 C 305 300, 285 350, 245 375 C 225 388, 175 388, 155 375 C 115 350, 95 300, 95 230 Z" fill="url(#face)" />
        <path d="M95 225 C 90 120, 160 92, 205 95 C 265 98, 312 130, 305 225 C 298 190, 285 165, 260 158 C 220 150, 170 150, 140 160 C 115 170, 100 195, 95 225 Z" fill={HAIR} />
        <path d="M110 290 C 115 345, 150 385, 200 388 C 250 385, 285 345, 290 290 C 280 330, 260 355, 238 360 C 215 345, 185 345, 162 360 C 140 355, 120 330, 110 290 Z" fill={HAIR} opacity={0.88} />
        <path d="M165 318 C 180 306, 220 306, 235 318 C 222 314, 178 314, 165 318 Z" fill={HAIR} />
        {/* sourcils expressifs */}
        <g fill={HAIR}>
          <path transform={`translate(0 ${e.browL - 4 * m})`} d="M128 205 Q 150 190 178 200 L 176 208 Q 152 200 130 212 Z" />
          <path transform={`translate(0 ${e.browR - 4 * m})`} d="M272 205 Q 250 190 222 200 L 224 208 Q 248 200 270 212 Z" />
        </g>
        {/* yeux */}
        <g transform={`translate(0 236) scale(1 ${blink * e.eye}) translate(0 -236)`}>
          <path d="M128 236 Q 152 218 176 236 Q 152 250 128 236 Z" fill="white" />
          <path d="M224 236 Q 248 218 272 236 Q 248 250 224 236 Z" fill="white" />
          <circle cx={152 + look} cy={236} r={9} fill="#3B2314" />
          <circle cx={248 + look} cy={236} r={9} fill="#3B2314" />
          <circle cx={152 + look} cy={236} r={4} fill="#0A0A0A" />
          <circle cx={248 + look} cy={236} r={4} fill="#0A0A0A" />
          <circle cx={155 + look} cy={232} r={2.5} fill="white" />
          <circle cx={251 + look} cy={232} r={2.5} fill="white" />
        </g>
        {/* joues qui remontent quand il sourit */}
        <ellipse cx={130} cy={292 - 4 * sm} rx={18} ry={9} fill={RED} opacity={0.12 * sm} />
        <ellipse cx={270} cy={292 - 4 * sm} rx={18} ry={9} fill={RED} opacity={0.12 * sm} />
        <path d="M198 245 C 194 270, 186 282, 184 290 C 192 298, 208 298, 216 290 C 214 282, 206 270, 202 245" fill={SKIN_SHADE} opacity={0.55} />
        {/* bouche */}
        {m < 0.06 ? (
          <path d={`M175 ${333 - 3 * sm} Q 200 ${340 + 10 * sm} 225 ${333 - 3 * sm}`} stroke="#3A1A10" strokeWidth={6} fill="none" strokeLinecap="round" />
        ) : (
          <g>
            <ellipse cx={200} cy={335 + 2 * sm} rx={mw + 4 * sm} ry={mh} fill="#2A0F08" />
            <rect x={200 - mw * 0.75} y={335 - mh + 1} width={mw * 1.5} height={Math.min(7, 2 + 5 * m)} rx={3} fill="#F4EDE6" />
            <ellipse cx={200} cy={335 + mh * 0.55} rx={mw * 0.5} ry={Math.max(2, mh * 0.3)} fill="#B5464E" />
          </g>
        )}
        {/* casque */}
        <path d="M84 250 C 80 80, 320 80, 316 250" stroke="#1E1E24" strokeWidth={20} fill="none" strokeLinecap="round" />
        <path d="M92 230 C 92 100, 308 100, 308 230" stroke={RED} strokeWidth={4} fill="none" opacity={0.6 + 0.4 * led} />
        <rect x={64} y={222} width={44} height={86} rx={18} fill="#1E1E24" />
        <rect x={292} y={222} width={44} height={86} rx={18} fill="#1E1E24" />
        <rect x={74} y={240} width={6} height={50} rx={3} fill={RED} opacity={0.5 + 0.5 * led} />
        <rect x={320} y={240} width={6} height={50} rx={3} fill={RED} opacity={0.5 + 0.5 * led} />
      </g>
    </svg>
  );
};
