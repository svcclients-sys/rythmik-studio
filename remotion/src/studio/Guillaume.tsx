import React from "react";
import { useCurrentFrame } from "remotion";

// Guillaume v2 : illustration « premium » semi-réaliste (SVG, aucune image générée).
// open/round : bouche pilotée par la voix ; expr : visage ; pose : gestes à deux bras articulés ;
// outfit : tenue selon le sujet ; yaw : tête de face (0) ou de trois-quarts (-1 à 1) ;
// look : regard (0 = droit dans la caméra, -1 gauche, 1 droite).

export type Expr = "neutral" | "warm" | "smile" | "surprised" | "thinking" | "serious";
export type Pose = "rest" | "explain" | "open" | "point" | "count" | "lean" | "ask";
export type Outfit = "blazer" | "shirt" | "hoodie";

const SKIN = "#7E4B2E";
const SKIN_L = "#A2683F";
const SKIN_D = "#56301B";
const HAIR = "#141110";
const LIP = "#6A3428";

const EXPR: Record<Expr, { bL: number; bR: number; inner: number; lid: number; smile: number; tilt: number }> = {
  neutral: { bL: 0, bR: 0, inner: 0, lid: 0.95, smile: 0.25, tilt: 0 },
  warm: { bL: -2, bR: -2, inner: -2, lid: 0.85, smile: 0.7, tilt: 2.5 },
  smile: { bL: -4, bR: -4, inner: -3, lid: 0.78, smile: 1, tilt: 2 },
  surprised: { bL: -11, bR: -11, inner: -6, lid: 1.15, smile: 0.3, tilt: -2 },
  thinking: { bL: 2, bR: -9, inner: 3, lid: 0.85, smile: 0.15, tilt: 4 },
  serious: { bL: 2, bR: 2, inner: 5, lid: 0.9, smile: 0, tilt: 0 },
};

const OUTFIT: Record<Outfit, { main: string; dark: string; inner: string; accent: string }> = {
  blazer: { main: "#2A2A33", dark: "#1A1A20", inner: "#0E0E10", accent: "#F2C14E" },
  shirt: { main: "#7A2A22", dark: "#561C17", inner: "#6B4A33", accent: "#E8D9C4" },
  hoodie: { main: "#4A4D55", dark: "#33353B", inner: "#2A2C31", accent: "#E3121B" },
};

// angles (degrés) épaule / coude ; 0 = bras le long du corps, positif = vers l'extérieur
const armPose = (pose: Pose, f: number, side: -1 | 1): [number, number, number] => {
  const s = Math.sin;
  const ph = side === 1 ? 1.3 : 0;
  switch (pose) {
    case "explain":
      return [24 + 8 * s(f / 9 + ph), -68 - 12 * s(f / 6 + ph), 4];
    case "open":
      return [30 + 4 * s(f / 10 + ph), -95 + 6 * s(f / 8), 5];
    case "point":
      return side === 1 ? [62 + 3 * s(f / 12), -18, 1] : [8, -4, 0];
    case "count":
      return side === 1 ? [32, -196 + 3 * s(f / 10), 0] : [10, -6, 0];
    case "ask":
      return side === 1 ? [34, -118 + 6 * s(f / 9), 5] : [8, -4, 0];
    case "lean":
      return [22, -72 + 4 * s(f / 11 + ph), 4];
    default:
      return [7, -4, 0];
  }
};

// segment de membre effilé (largeur wa au point a, wb au point b), bouts arrondis
const band = (a: { x: number; y: number }, b: { x: number; y: number }, wa: number, wb: number) => {
  const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L, ny = dx / L;
  return `M${a.x + nx * wa / 2} ${a.y + ny * wa / 2} L${b.x + nx * wb / 2} ${b.y + ny * wb / 2} L${b.x - nx * wb / 2} ${b.y - ny * wb / 2} L${a.x - nx * wa / 2} ${a.y - ny * wa / 2} Z`;
};

type P = { x: number; y: number };
// membre au contour courbe : renflement (muscle) vers 35 % de la longueur ; out/inn = renflement de chaque côté
const muscle = (a: P, b: P, wa: number, wb: number, out: number, inn: number, t = 0.35) => {
  const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L, ny = dx / L;
  const m = { x: a.x + dx * t, y: a.y + dy * t };
  const w = (wa + (wb - wa) * t) / 2;
  const pt = (q: P, k: number) => `${q.x + nx * k} ${q.y + ny * k}`;
  return `M${pt(a, wa / 2)} Q${pt(m, w + out)} ${pt(b, wb / 2)} L${pt(b, -wb / 2)} Q${pt(m, -(w + inn))} ${pt(a, -wa / 2)} Z`;
};

const Hand: React.FC<{ fingers: number; flip: boolean }> = ({ fingers, flip }) => {
  // main vue de dos, doigts vers le haut (-y), poignet en (0, 0)
  // fingers : 0 = main détendue (doigts légèrement repliés), n = n doigts tendus
  const F = [
    { x: -17, len: 40, w: 12 },
    { x: -5, len: 46, w: 13 },
    { x: 8, len: 44, w: 13 },
    { x: 20, len: 36, w: 11.5 },
  ];
  return (
    <g transform={flip ? "scale(-1 1)" : undefined}>
      {/* paume */}
      <path d="M-22 -4 C -30 -30, -28 -52, -22 -60 L 26 -60 C 30 -48, 30 -28, 22 -4 Q 0 6 -22 -4 Z" fill={SKIN} />
      <path d="M8 -58 C 18 -44, 20 -24, 14 -6" stroke={SKIN_D} strokeWidth={6} opacity={0.25} fill="none" />
      {F.map((d, i) => {
        const up = fingers === 0 ? 0.62 : i < fingers ? 1 : 0.34;
        const len = d.len * up;
        return (
          <g key={i}>
            <rect x={d.x - d.w / 2} y={-58 - len} width={d.w} height={len + 6} rx={d.w / 2} fill={i < fingers || fingers === 0 ? SKIN : SKIN_D} />
            {up > 0.5 && <line x1={d.x - d.w * 0.3} x2={d.x + d.w * 0.3} y1={-58 - len * 0.45} y2={-58 - len * 0.45} stroke={SKIN_D} strokeWidth={1.6} opacity={0.6} />}
            <circle cx={d.x} cy={-60} r={d.w * 0.42} fill={SKIN_L} opacity={0.25} />
          </g>
        );
      })}
      {/* pouce */}
      <path d="M-20 -22 C -36 -30, -46 -44, -44 -56 C -42 -62, -34 -62, -32 -54 C -30 -46, -24 -40, -16 -38 Z" fill={SKIN} />
      <path d="M-20 -22 C -36 -30, -46 -44, -44 -56" stroke={SKIN_D} strokeWidth={2} fill="none" opacity={0.4} />
    </g>
  );
};

const Arm: React.FC<{ side: -1 | 1; pose: Pose; f: number; o: (typeof OUTFIT)[Outfit]; outfit: Outfit }> = ({ side, pose, f, o, outfit }) => {
  const [a1, a2, fingers] = armPose(pose, f, side);
  const S = { x: side === -1 ? 162 : 438, y: 582 };
  const r = (d: number) => (d * Math.PI) / 180;
  const E = { x: S.x + side * Math.sin(r(a1)) * 185, y: S.y + Math.cos(r(a1)) * 185 };
  const b = r(a1 + a2);
  const at = (k: number) => ({ x: E.x + side * Math.sin(b) * 160 * k, y: E.y + Math.cos(b) * 160 * k });
  const W = at(1);
  const cuff = outfit === "shirt" ? 0.42 : 0.9; // chemise : manches retroussées
  const C = at(cuff);
  const count = pose === "count" && side === 1 ? 1 + (Math.floor(f / 45) % 3) : fingers;
  return (
    <g>
      {/* épaule (deltoïde) puis bras supérieur légèrement musclé */}
      <ellipse cx={S.x - side * 4} cy={S.y + 4} rx={44} ry={46} fill={o.main} />
      <path d={muscle(S, E, 94, 66, 10 * side, 6 * side)} fill={o.main} />
      <path d={muscle({ x: S.x + side * 26, y: S.y + 24 }, E, 22, 10, 4, 2)} fill={o.dark} opacity={0.3} />
      <ellipse cx={E.x} cy={E.y} rx={33} ry={33} fill={o.main} />
      {/* plis du tissu au coude */}
      {[-0.12, -0.04].map((k, i) => {
        const P1 = { x: S.x + (E.x - S.x) * (1 + k), y: S.y + (E.y - S.y) * (1 + k) };
        return <path key={i} d={`M${P1.x - 22} ${P1.y - 4 + i * 3} Q ${P1.x} ${P1.y + 8} ${P1.x + 22} ${P1.y - 4}`} stroke={o.dark} strokeWidth={3} fill="none" opacity={0.45} strokeLinecap="round" />;
      })}
      <path d={muscle(E, C, 68, 62, 4, 3)} fill={o.main} />
      {outfit === "shirt" && (
        <>
          {/* manche retroussée : rouleau de tissu avec reflet */}
          <path d={band(at(cuff - 0.07), at(cuff + 0.05), 74, 70)} fill={o.main} />
          <path d={band(at(cuff - 0.07), at(cuff - 0.03), 74, 72)} fill={o.dark} opacity={0.7} />
          <path d={band(at(cuff + 0.0), at(cuff + 0.03), 66, 64)} fill="#A9483C" opacity={0.6} />
        </>
      )}
      {/* avant-bras : plus épais vers le coude, poignet fin */}
      <path d={muscle(C, W, outfit === "shirt" ? 54 : 58, 38, 7, 3, 0.25)} fill={outfit === "shirt" ? SKIN : o.main} />
      {outfit === "shirt" && <path d={muscle(at(cuff + 0.1), at(0.92), 10, 4, 2, 1)} fill={SKIN_L} opacity={0.35} />}
      {outfit === "shirt" && <path d={muscle(at(cuff + 0.15), W, 14, 6, 2, 1)} fill={SKIN_D} opacity={0.3} transform={`translate(${side * 8} 0)`} />}
      {outfit === "blazer" && <path d={band(at(0.86), at(0.96), 58, 56)} fill="#EDE6DC" />}
      <g transform={`translate(${W.x} ${W.y}) rotate(${side === 1 ? 180 - (a1 + a2) : -(180 - (a1 + a2))})`}>
        <Hand fingers={count} flip={side === -1} />
      </g>
    </g>
  );
};

export const Guillaume: React.FC<{
  open: number;
  round?: number;
  expr?: Expr;
  pose?: Pose;
  outfit?: Outfit;
  yaw?: number;
  look?: number;
  width: number;
}> = ({ open, round = 0.5, expr = "neutral", pose = "rest", outfit = "blazer", yaw = 0, look = 0, width }) => {
  const f = useCurrentFrame();
  const e = EXPR[expr];
  const o = OUTFIT[outfit];
  const m = Math.min(1, Math.max(0, open));
  const blink = f % 113 < 4 || (f + 57) % 251 < 4 ? 0.06 : 1;
  const breathe = Math.sin(f / 22) * 3;
  const nod = Math.max(-3, Math.min(3, Math.sin(f / 19) * 0.9 + m * 0.8 + e.tilt));
  const sway = Math.sin(f / 31) * 1.5;
  const lean = pose === "lean" ? 1 : 0;
  const bodyY = breathe * 0.4 - lean * 10; // décalage vertical du buste (hors -48 fixe)
  const headY = breathe * 0.4 + lean * 4; // la tête suit le buste : plus de glissement
  const yx = yaw * 26; // décalage des traits pour le trois-quarts
  const gx = look * 6 + yaw * 3 + Math.sin(f / 70) * 1;
  const sm = e.smile;
  // bouche
  const mw = (30 + 6 * m) * (1.12 - 0.3 * round) + 5 * sm;
  const mh = (3 + 22 * m) * (0.85 + 0.3 * round);

  const eye = (cx: number, far: boolean) => {
    const sx = far ? 1 - Math.abs(yaw) * 0.25 : 1;
    const lid = blink * e.lid; // ouverture
    const up = 271 - 18 * lid; // bord de la paupière supérieure
    const id = `eye${cx}`;
    const almond = `M${cx - 27} 270 C ${cx - 18} 256, ${cx + 10} 252, ${cx + 27} 266 C ${cx + 14} 279, ${cx - 12} 281, ${cx - 27} 270 Z`;
    return (
      <g transform={`translate(${cx} 268) scale(${sx} 1) translate(${-cx} -268)`}>
        {/* creux de l'orbite */}
        <ellipse cx={cx} cy={262} rx={36} ry={22} fill={SKIN_D} opacity={0.28} filter="url(#soft4)" />
        <clipPath id={id}><path d={almond} /></clipPath>
        <g clipPath={`url(#${id})`}>
          <path d={almond} fill="url(#g-sclera)" />
          <circle cx={cx + gx} cy={268} r={11.5} fill="url(#iris)" />
          <circle cx={cx + gx} cy={268} r={11.5} fill="none" stroke="#120904" strokeWidth={1.6} opacity={0.8} />
          <circle cx={cx + gx} cy={268} r={4.6} fill="#050302" />
          <circle cx={cx + gx + 3.5} cy={264} r={2.4} fill="white" opacity={0.9} />
          <circle cx={cx + gx - 4} cy={272} r={1.1} fill="white" opacity={0.5} />
          {/* paupière supérieure (peau) + ombre portée sur l'œil */}
          <rect x={cx - 40} y={230} width={80} height={up - 230} fill={SKIN} />
          <rect x={cx - 40} y={up} width={80} height={5} fill="#000" opacity={0.28} />
        </g>
        {/* ligne de cils supérieure, épaisse vers l'extérieur */}
        <path d={`M${cx - 28} 270 C ${cx - 18} ${up - 1}, ${cx + 10} ${up - 4}, ${cx + 28} ${266 - 1 * lid}`} stroke="#120A06" strokeWidth={3.6} fill="none" strokeLinecap="round" />
        {/* pli de la paupière */}
        <path d={`M${cx - 24} ${up - 9} C ${cx - 10} ${up - 18}, ${cx + 12} ${up - 18}, ${cx + 26} ${up - 8}`} stroke={SKIN_D} strokeWidth={2.2} fill="none" opacity={0.6} />
        {/* paupière inférieure et cerne léger */}
        <path d={`M${cx - 24} 273 C ${cx - 10} 281, ${cx + 10} 281, ${cx + 25} 269`} stroke="#3A1E10" strokeWidth={1.6} fill="none" opacity={0.55} />
        <path d={`M${cx - 20} 283 C ${cx - 6} 291, ${cx + 10} 290, ${cx + 22} 281`} stroke={SKIN_D} strokeWidth={4} fill="none" opacity={0.25} filter="url(#soft2)" />
      </g>
    );
  };

  return (
    <svg viewBox="0 0 600 900" width={width} height={width * 1.5} style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id="g-face" cx="42%" cy="38%" r="70%">
          <stop offset="0%" stopColor={SKIN_L} />
          <stop offset="62%" stopColor={SKIN} />
          <stop offset="100%" stopColor={SKIN_D} />
        </radialGradient>
        <radialGradient id="iris" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#6B4426" />
          <stop offset="100%" stopColor="#2A170C" />
        </radialGradient>
        <linearGradient id="g-hair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E1916" />
          <stop offset="100%" stopColor={HAIR} />
        </linearGradient>
        <linearGradient id="g-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={HAIR} stopOpacity={0.85} />
          <stop offset="100%" stopColor={HAIR} stopOpacity={0.15} />
        </linearGradient>
        <linearGradient id="g-rim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFB35C" stopOpacity={0.55} />
          <stop offset="25%" stopColor="#FFB35C" stopOpacity={0} />
          <stop offset="80%" stopColor="#FF5040" stopOpacity={0} />
          <stop offset="100%" stopColor="#FF5040" stopOpacity={0.35} />
        </linearGradient>
        <linearGradient id="g-cloth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={o.main} />
          <stop offset="100%" stopColor={o.dark} />
        </linearGradient>
        <linearGradient id="g-neck" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={SKIN_D} />
          <stop offset="30%" stopColor={SKIN} />
          <stop offset="55%" stopColor={SKIN_L} />
          <stop offset="80%" stopColor={SKIN} />
          <stop offset="100%" stopColor={SKIN_D} />
        </linearGradient>
        <radialGradient id="g-sclera" cx="50%" cy="65%" r="60%">
          <stop offset="0%" stopColor="#F1E7DC" />
          <stop offset="100%" stopColor="#B9A493" />
        </radialGradient>
        <radialGradient id="g-lip" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#7A3E30" />
          <stop offset="100%" stopColor="#4A2219" />
        </radialGradient>
        <filter id="soft2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2" /></filter>
        <filter id="soft4" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5" /></filter>
        <filter id="soft8" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9" /></filter>
        {/* grain de peau : bruit fin, très léger */}
        <filter id="grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="7" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.1  0 0 0 0 0.05  0 0 0 0.9 -0.35" result="d" />
          <feComposite in="d" in2="SourceGraphic" operator="in" />
        </filter>
        {/* barbe : poils (bruit étiré) découpés par la forme, bords adoucis */}
        <filter id="stubble" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2.2" result="a" />
          <feTurbulence type="fractalNoise" baseFrequency="1.1 2.2" numOctaves="2" seed="3" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.05  0 0 0 0 0.04  0 0 0 0 0.035  0 0 0 2.4 -0.7" result="h" />
          <feComposite in="h" in2="a" operator="in" result="hair" />
          <feComposite in="SourceGraphic" in2="a" operator="in" result="base" />
          <feMerge><feMergeNode in="base" /><feMergeNode in="hair" /></feMerge>
        </filter>
        <clipPath id="face-clip">
          <path d="M175 260 C 172 150, 230 112, 300 112 C 370 112, 428 150, 425 260 C 425 340, 400 400, 350 432 C 330 445, 270 445, 250 432 C 200 400, 175 340, 175 260 Z" />
        </clipPath>
        <pattern id="p-hair" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="#2C2420" />
        </pattern>
      </defs>

      {/* cou : court, large, dessiné SOUS le buste et la tête pour rester bien attaché */}
      <g transform={`translate(0 ${headY * 0.6 + bodyY * 0.4}) rotate(${nod * 0.5} 300 520)`}>
        <path d="M236 340 C 238 400, 236 450, 226 520 L 374 520 C 364 450, 362 400, 364 340 Z" fill="url(#g-neck)" />
        {/* ombre portée du menton (douce, collée à la mâchoire) */}
        <ellipse cx={300} cy={446} rx={66} ry={26} fill={SKIN_D} opacity={0.5} />
        <ellipse cx={300} cy={440} rx={52} ry={16} fill={SKIN_D} opacity={0.35} />
        {/* muscles du cou discrets */}
        <path d="M256 452 C 264 470, 276 486, 286 500" stroke={SKIN_D} strokeWidth={5} fill="none" opacity={0.25} strokeLinecap="round" />
        <path d="M344 452 C 336 470, 324 486, 314 500" stroke={SKIN_D} strokeWidth={5} fill="none" opacity={0.25} strokeLinecap="round" />
        <ellipse cx={300} cy={474} rx={9} ry={11} fill={SKIN_L} opacity={0.25} />
      </g>

      {/* buste */}
      <g transform={`translate(0 ${breathe * 0.4 - lean * 10 - 48}) rotate(${sway * 0.4} 300 700)`}>
        <path d="M150 920 L 140 720 C 128 660, 118 625, 140 598 C 170 566, 210 552, 238 542 L 362 542 C 390 552, 430 566, 460 598 C 482 625, 472 660, 460 720 L 450 920 Z" fill="url(#g-cloth)" />
        <path d="M150 920 L 140 720 C 128 660, 118 625, 140 598 C 160 640, 175 700, 185 920 Z" fill={o.dark} opacity={0.55} />
        <path d="M450 920 L 460 720 C 472 660, 482 625, 460 598 C 440 640, 425 700, 415 920 Z" fill={o.dark} opacity={0.4} />
        <path d="M190 700 C 220 740, 230 800, 228 880" stroke={o.dark} strokeWidth={5} fill="none" opacity={0.45} strokeLinecap="round" />
        <path d="M410 700 C 380 740, 372 800, 374 880" stroke={o.dark} strokeWidth={5} fill="none" opacity={0.45} strokeLinecap="round" />
        {/* ombre du col autour du cou */}
        <path d="M236 544 Q 300 566 364 544" stroke="#000" strokeWidth={10} fill="none" opacity={0.18} strokeLinecap="round" />
        <path d="M300 700 L 300 920" stroke={o.dark} strokeWidth={3} opacity={outfit === "shirt" ? 0.6 : 0} />
        {outfit === "blazer" && (
          <>
            <path d="M240 545 L300 660 L360 545 Z" fill={o.inner} />
            <path d="M226 547 L300 700 L262 800 L180 610 Z" fill={o.dark} />
            <path d="M374 547 L300 700 L338 800 L420 610 Z" fill={o.dark} />
            <circle cx={200} cy={690} r={7} fill={o.accent} />
          </>
        )}
        {outfit === "shirt" && (
          <>
            <path d="M244 545 L300 650 L356 545 Z" fill={SKIN} /><path d="M262 560 L300 640 L338 560 Q300 600 262 560 Z" fill={SKIN_D} opacity={0.5} />
            <path d="M232 538 L300 652 L262 668 L198 586 L 214 548 Z" fill={o.main} stroke={o.dark} strokeWidth={4} strokeLinejoin="round" />
            <path d="M368 538 L300 652 L338 668 L402 586 L 386 548 Z" fill={o.main} stroke={o.dark} strokeWidth={4} strokeLinejoin="round" />
            {[700, 770, 840, 910].map((y) => (
              <circle key={y} cx={300} cy={y} r={5} fill={o.accent} opacity={0.8} />
            ))}
          </>
        )}
        {outfit === "hoodie" && (
          <>
            <path d="M196 560 C 230 630, 370 630, 404 560 L 384 548 C 350 595, 250 595, 216 548 Z" fill={o.dark} />
            <line x1={270} y1={640} x2={262} y2={740} stroke={o.accent} strokeWidth={5} strokeLinecap="round" />
            <line x1={330} y1={640} x2={338} y2={740} stroke={o.accent} strokeWidth={5} strokeLinecap="round" />
            {/* casque de studio posé autour du cou */}
            <path d="M186 560 C 200 630, 400 630, 414 560" stroke="#151518" strokeWidth={14} fill="none" />
            <rect x={156} y={530} width={52} height={70} rx={20} fill="#151518" />
            <rect x={392} y={530} width={52} height={70} rx={20} fill="#151518" />
            <rect x={168} y={548} width={6} height={34} rx={3} fill={o.accent} />
          </>
        )}
      </g>

      {/* tête */}
      <g transform={`translate(0 ${headY}) rotate(${nod} 300 440) translate(300 440) scale(${1 + lean * 0.04}) translate(-300 -440)`}>
        {/* oreilles */}
        {yaw < 0.6 && <g><ellipse cx={168 + yx * 0.6} cy={290} rx={20} ry={34} fill={SKIN_D} /><path d={`M${172 + yx * 0.6} 266 C ${158 + yx * 0.6} 272, ${158 + yx * 0.6} 306, ${172 + yx * 0.6} 314`} stroke="#3A1E10" strokeWidth={4} fill="none" opacity={0.6} /></g>}
        {yaw > -0.6 && <g><ellipse cx={432 + yx * 0.6} cy={290} rx={20} ry={34} fill={SKIN_D} /><path d={`M${428 + yx * 0.6} 266 C ${442 + yx * 0.6} 272, ${442 + yx * 0.6} 306, ${428 + yx * 0.6} 314`} stroke="#3A1E10" strokeWidth={4} fill="none" opacity={0.6} /></g>}
        <path
          d={`M175 260 C 172 150, 230 112, 300 112 C 370 112, 428 150, 425 260 C 425 340, 400 400, 350 432 C 330 445, 270 445, 250 432 C 200 400, 175 340, 175 260 Z`}
          fill="url(#g-face)"
          transform={`translate(${yx * 0.25} 0)`}
        />
        <path
          d={`M175 260 C 172 150, 230 112, 300 112 C 370 112, 428 150, 425 260 C 425 340, 400 400, 350 432 C 330 445, 270 445, 250 432 C 200 400, 175 340, 175 260 Z`}
          fill="url(#g-rim)"
          transform={`translate(${yx * 0.25} 0)`}
        />
        {/* modelé : volumes du visage (lumière clé à gauche), grain de peau */}
        <g clipPath="url(#face-clip)" transform={`translate(${yx * 0.25} 0)`}>
          <ellipse cx={268} cy={175} rx={70} ry={34} fill={SKIN_L} opacity={0.35} filter="url(#soft8)" />
          <ellipse cx={182} cy={300} rx={22} ry={80} fill={SKIN_D} opacity={0.5} filter="url(#soft8)" />
          <ellipse cx={420} cy={300} rx={26} ry={90} fill={SKIN_D} opacity={0.6} filter="url(#soft8)" />
          <ellipse cx={232} cy={318} rx={30} ry={14} fill={SKIN_L} opacity={0.35} filter="url(#soft4)" />
          <ellipse cx={368} cy={318} rx={30} ry={14} fill={SKIN_L} opacity={0.22} filter="url(#soft4)" />
          <ellipse cx={226} cy={360} rx={26} ry={40} fill={SKIN_D} opacity={0.3} filter="url(#soft8)" />
          <ellipse cx={374} cy={360} rx={26} ry={40} fill={SKIN_D} opacity={0.38} filter="url(#soft8)" />
          <rect x={160} y={100} width={280} height={350} fill="#000" filter="url(#grain)" opacity={0.55} />
        </g>
        {/* cheveux : coupe courte dégradée */}
        <path d={`M172 245 C 160 140, 225 92, 300 92 C 378 92, 442 140, 428 245 C 420 205, 410 180, 392 172 C 340 156, 260 156, 208 172 C 190 180, 180 205, 172 245 Z`} fill="#16110E" filter="url(#stubble)" transform={`translate(${yx * 0.3} 0)`} />
        <path d={`M172 245 C 160 140, 225 92, 300 92 C 378 92, 442 140, 428 245 C 420 205, 410 180, 392 172 C 340 156, 260 156, 208 172 C 190 180, 180 205, 172 245 Z`} fill="url(#p-hair)" opacity={0.18} transform={`translate(${yx * 0.3} 0)`} />
        <path d="M174 250 L 172 300 L 182 300 L 186 230 Z" fill="url(#g-fade)" />
        <path d="M426 250 L 428 300 L 418 300 L 414 230 Z" fill="url(#g-fade)" />

        <g transform={`translate(${yx} 0)`}>
          {/* sourcils */}
          <g fill="#17110E" filter="url(#stubble)">
            <path transform={`translate(0 ${e.bL - 5 * m * 0.5}) rotate(${e.inner} 262 232)`} d="M204 242 C 214 228, 240 222, 268 229 L 266 236 C 244 231, 222 234, 204 242 Z" />
            <path transform={`translate(0 ${e.bR - 5 * m * 0.5}) rotate(${-e.inner} 338 232)`} d="M396 242 C 386 228, 360 222, 332 229 L 334 236 C 356 231, 378 234, 396 242 Z" />
          </g>
          {eye(240, yaw > 0.2)}
          {eye(360, yaw < -0.2)}
          {/* nez */}
          {/* nez : arête, flancs ombrés, ailes, narines */}
          <path d="M284 262 C 282 292, 276 316, 270 332" stroke={SKIN_D} strokeWidth={9} fill="none" opacity={0.35} filter="url(#soft4)" />
          <path d="M316 262 C 318 292, 324 316, 330 332" stroke={SKIN_D} strokeWidth={11} fill="none" opacity={0.45} filter="url(#soft4)" />
          <path d="M298 276 C 297 300, 297 318, 299 332" stroke={SKIN_L} strokeWidth={7} strokeLinecap="round" opacity={0.45} filter="url(#soft2)" />
          <ellipse cx={300} cy={338} rx={17} ry={12} fill={SKIN_L} opacity={0.35} filter="url(#soft2)" />
          <path d="M268 340 C 262 330, 270 320, 280 326" stroke={SKIN_D} strokeWidth={3} fill="none" opacity={0.7} strokeLinecap="round" />
          <path d="M332 340 C 338 330, 330 320, 320 326" stroke={SKIN_D} strokeWidth={3} fill="none" opacity={0.75} strokeLinecap="round" />
          <path d="M268 341 C 276 352, 290 352, 296 349 C 300 352, 304 352, 304 349 C 310 352, 324 352, 332 341" stroke={SKIN_D} strokeWidth={3} fill="none" opacity={0.55} strokeLinecap="round" />
          <ellipse cx={285} cy={346} rx={7.5} ry={3.6} fill="#1E0D06" opacity={0.85} transform="rotate(12 285 346)" />
          <ellipse cx={315} cy={346} rx={7.5} ry={3.6} fill="#1E0D06" opacity={0.85} transform="rotate(-12 315 346)" />
          {/* sillons nasogéniens */}
          <path d="M262 346 C 252 362, 250 378, 254 392" stroke={SKIN_D} strokeWidth={4} fill="none" opacity={0.35 + 0.2 * sm} filter="url(#soft2)" />
          <path d="M338 346 C 348 362, 350 378, 346 392" stroke={SKIN_D} strokeWidth={4} fill="none" opacity={0.35 + 0.2 * sm} filter="url(#soft2)" />
          {/* pommettes */}
          <ellipse cx={226} cy={330 - 6 * sm} rx={26} ry={12} fill={SKIN_L} opacity={0.1 + 0.12 * sm} filter="url(#soft4)" />
          <ellipse cx={374} cy={330 - 6 * sm} rx={26} ry={12} fill={SKIN_L} opacity={0.08 + 0.1 * sm} filter="url(#soft4)" />
          {/* barbe courte taillée */}
          <path d="M196 330 C 200 400, 250 438, 300 440 C 350 438, 400 400, 404 330 C 396 372, 372 400, 344 408 C 320 396, 280 396, 256 408 C 228 400, 204 372, 196 330 Z" fill="#1A1310" opacity={0.9} filter="url(#stubble)" />
          {/* moustache */}
          <path d="M258 370 C 270 358, 290 356, 300 361 C 310 356, 330 358, 342 370 C 330 366, 312 366, 300 369 C 288 366, 270 366, 258 370 Z" fill="#1A1310" filter="url(#stubble)" />
          {/* bouche */}
          {m < 0.06 ? (
            <g>
              {/* lèvre supérieure (arc de Cupidon) */}
              <path d={`M${300 - mw} ${384 - 4 * sm} C ${300 - mw * 0.6} 377, ${300 - 10} 374, 300 378 C ${300 + 10} 374, ${300 + mw * 0.6} 377, ${300 + mw} ${384 - 4 * sm} Q 300 ${388 + 6 * sm} ${300 - mw} ${384 - 4 * sm} Z`} fill="url(#g-lip)" />
              {/* lèvre inférieure, plus claire, reflet */}
              <path d={`M${300 - mw * 0.92} ${385 - 3 * sm} Q 300 ${390 + 7 * sm} ${300 + mw * 0.92} ${385 - 3 * sm} C ${300 + mw * 0.6} ${400 + 4 * sm}, ${300 - mw * 0.6} ${400 + 4 * sm}, ${300 - mw * 0.92} ${385 - 3 * sm} Z`} fill={LIP} />
              <ellipse cx={300} cy={393 + 4 * sm} rx={mw * 0.35} ry={2.6} fill="#C08070" opacity={0.45} filter="url(#soft2)" />
              <path d={`M${300 - mw} ${384 - 4 * sm} Q 300 ${388 + 6 * sm} ${300 + mw} ${384 - 4 * sm}`} stroke="#1E0905" strokeWidth={2.4} fill="none" strokeLinecap="round" />
            </g>
          ) : (
            <g>
              <path d={`M${300 - mw} 384 Q 300 ${376 - 2} ${300 + mw} 384 Q 300 ${384 + mh * 2} ${300 - mw} 384 Z`} fill="#240B07" />
              <rect x={300 - mw * 0.7} y={384 - 1} width={mw * 1.4} height={Math.min(8, 2 + 7 * m)} rx={3} fill="#DCD0C0" opacity={0.92} />
              <ellipse cx={300} cy={384 + mh * 1.25} rx={mw * 0.45} ry={Math.max(2, mh * 0.35)} fill="#6E2E2C" opacity={0.8} />
              <path d={`M${300 - mw} 384 Q 300 ${377} ${300 + mw} 384`} stroke="#5A2A20" strokeWidth={7} fill="none" strokeLinecap="round" />
              <path d={`M${300 - mw * 0.9} ${386 + mh * 1.6} Q 300 ${392 + mh * 2.1} ${300 + mw * 0.9} ${386 + mh * 1.6}`} stroke="#4E241B" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.9} />
            </g>
          )}
        </g>
      </g>

      {/* bras devant le buste */}
      <g transform={`translate(0 ${breathe * 0.4 - 48})`}>
        <Arm side={-1} pose={pose} f={f} o={o} outfit={outfit} />
        <Arm side={1} pose={pose} f={f} o={o} outfit={outfit} />
      </g>
    </svg>
  );
};
