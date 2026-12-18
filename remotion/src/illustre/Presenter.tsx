import React from "react";
import { useCurrentFrame } from "remotion";
import type { Expr, Pose } from "../studio/Guillaume";

// Présentateur du style « illustré » Rythmik Hits (SVG, dessiné en code, aucune image générée) :
// jeune animateur, twists sur le dessus, lunettes rondes fines, casque de studio autour du cou,
// sweat moutarde avec badge « RH ». Mêmes entrées que Guillaume : bouche pilotée par la voix,
// expressions et gestes.

const SKIN = "#8A5536";
const SKIN_D = "#6E4128";
const SKIN_L = "#A86C47";
const HAIR = "#17110E";
const HOOD = "#E3A626";
const HOOD_D = "#C1861A";
const HOOD_L = "#F1BE4A";
const INK = "#1E1B18";

const EXPR: Record<Expr, { brow: number; inner: number; lid: number; smile: number; tilt: number }> = {
  neutral: { brow: 0, inner: 0, lid: 1, smile: 0.25, tilt: 0 },
  warm: { brow: -3, inner: -2, lid: 0.9, smile: 0.7, tilt: 2 },
  smile: { brow: -5, inner: -3, lid: 0.82, smile: 1, tilt: 2.5 },
  surprised: { brow: -16, inner: -6, lid: 1.18, smile: 0.35, tilt: -2 },
  thinking: { brow: 4, inner: 6, lid: 0.85, smile: 0.1, tilt: 4 },
  serious: { brow: 3, inner: 8, lid: 0.92, smile: 0, tilt: 0 },
};

type G = "rest" | "point" | "both" | "explain";
const GESTURE: Record<Pose, G> = { rest: "rest", explain: "explain", open: "both", point: "point", count: "point", lean: "rest", ask: "both" };

// bras : de l'épaule (hors champ en bas) jusqu'à la main levée
const Arm: React.FC<{ side: -1 | 1; lift: number; f: number; finger: boolean }> = ({ side, lift, f, finger }) => {
  if (lift <= 0.01) return null;
  const x0 = 300 + side * 215;
  const hx = 300 + side * (230 + 18 * Math.sin(f / 13 + side));
  const hy = 760 - lift * (400 + 10 * Math.sin(f / 9 + side));
  const ex = 300 + side * 270;
  const ey = (760 + hy) / 2 + 30;
  return (
    <g>
      <path d={`M${x0 - 40} 790 Q${ex} ${ey + 40} ${hx} ${hy + 40}`} stroke={HOOD_D} strokeWidth={92} fill="none" strokeLinecap="round" />
      <path d={`M${x0 - 40} 790 Q${ex} ${ey + 40} ${hx} ${hy + 40}`} stroke={HOOD} strokeWidth={78} fill="none" strokeLinecap="round" />
      <rect x={hx - 40} y={hy + 30} width={80} height={26} rx={12} fill={HOOD_D} />
      <g transform={`translate(${hx} ${hy}) rotate(${side * -6})`}>
        <rect x={-34} y={-30} width={68} height={66} rx={26} fill={SKIN} />
        {finger ? (
          <>
            <rect x={-12 * side - 9} y={-96} width={20} height={74} rx={10} fill={SKIN} />
            <rect x={-12 * side - 9} y={-96} width={20} height={20} rx={10} fill={SKIN_L} opacity={0.5} />
            <rect x={-34} y={-30} width={68} height={22} rx={11} fill={SKIN_D} opacity={0.35} />
          </>
        ) : (
          [-24, -8, 8, 24].map((x, i) => <rect key={i} x={x - 8} y={-70 + Math.abs(x) * 0.5} width={16} height={52} rx={8} fill={SKIN} />)
        )}
        <rect x={side * 22 - 9} y={-18} width={18} height={40} rx={9} fill={SKIN_D} transform={`rotate(${side * 28} ${side * 22} 0)`} />
      </g>
    </g>
  );
};

export const Presenter: React.FC<{ open: number; round?: number; wide?: number; expr?: Expr; pose?: Pose; width: number }> = ({ open, round = 0.5, wide = 0, expr = "warm", pose = "explain", width }) => {
  const f = useCurrentFrame();
  const e = EXPR[expr];
  const g = GESTURE[pose];
  const m = Math.min(1, Math.max(0, open));
  const blink = f % 109 < 4 || (f + 61) % 263 < 4;
  const lid = blink ? 0.08 : e.lid;
  const breathe = Math.sin(f / 22) * 3;
  const tilt = e.tilt + Math.sin(f / 37) * 1.2 + m * 0.6;
  const look = Math.sin(f / 80) * 2;
  // gestes : levée des bras (0 = bas, 1 = haut), lissée dans le temps par le parent via la pose
  const liftR = g === "point" ? 1 : g === "both" ? 0.75 : g === "explain" ? 0.45 + 0.08 * Math.sin(f / 11) : 0;
  const liftL = g === "both" ? 0.75 : 0;
  // bouche
  // bouche : ouverture (syllabes), largeur (s/ch/f, i/é), arrondi (o/ou/u) — voir tools/mouth.py
  const sm = e.smile;
  const rd = Math.min(1, Math.max(0, round));
  const wd = Math.min(1, Math.max(0, wide));
  const mw = 54 + 10 * sm + 16 * wd - 24 * rd;
  const mh = (3 + 40 * m) * (1 - 0.15 * rd) * (1 - 0.35 * wd);
  const jd = 9 * m; // la mâchoire descend avec l'ouverture
  const lipPath = (w: number, h: number, up: number, dn: number) =>
    `M${-w / 2} 0 C${-w / 3} ${-h * up - 3} ${-w * 0.08} ${-h * up - 1} 0 ${-h * up + 1} C${w * 0.08} ${-h * up - 1} ${w / 3} ${-h * up - 3} ${w / 2} 0 C${w / 3} ${h * dn + 3} ${-w / 3} ${h * dn + 3} ${-w / 2} 0 Z`;
  return (
    <svg width={width} height={(width * 760) / 600} viewBox="0 0 600 760" style={{ overflow: "visible" }}>
      {/* buste / sweat */}
      <g transform={`translate(0 ${breathe})`}>
        <path d="M40 760 Q48 560 170 520 L430 520 Q552 560 560 760 Z" fill={HOOD} />
        <path d="M40 760 Q48 560 170 520 L190 520 Q110 600 100 760 Z" fill={HOOD_D} opacity={0.7} />
        <path d="M560 760 Q552 560 430 520 L410 520 Q490 600 500 760 Z" fill={HOOD_L} opacity={0.6} />
        {/* capuche derrière le cou */}
        <path d="M180 530 Q300 470 420 530 Q400 600 300 610 Q200 600 180 530 Z" fill={HOOD_D} />
        {/* cou */}
        <path d="M250 430 L350 430 L356 560 Q300 590 244 560 Z" fill={SKIN_D} />
        {/* casque de studio autour du cou */}
        <path d="M206 540 Q300 640 394 540" stroke="#26262C" strokeWidth={20} fill="none" strokeLinecap="round" />
        <g>
          <rect x={176} y={500} width={64} height={84} rx={26} fill="#2E2E36" />
          <rect x={186} y={512} width={44} height={60} rx={18} fill="#E3121B" />
          <rect x={360} y={500} width={64} height={84} rx={26} fill="#2E2E36" />
          <rect x={370} y={512} width={44} height={60} rx={18} fill="#E3121B" />
        </g>
        {/* cordons + badge */}
        <path d="M268 610 L262 700" stroke="#F4EFE6" strokeWidth={8} strokeLinecap="round" />
        <path d="M332 610 L338 700" stroke="#F4EFE6" strokeWidth={8} strokeLinecap="round" />
        <circle cx={430} cy={660} r={34} fill={INK} />
        <text x={430} y={672} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={30} fill={HOOD}>RH</text>
      </g>
      {/* tête */}
      <g transform={`translate(0 ${breathe * 0.6}) rotate(${tilt} 300 300)`}>
        {/* oreilles */}
        <ellipse cx={186} cy={300} rx={24} ry={34} fill={SKIN_D} />
        <ellipse cx={414} cy={300} rx={24} ry={34} fill={SKIN_D} />
        <circle cx={412} cy={330} r={6} fill="#F2C14E" />
        {/* visage */}
        <path d={`M196 250 Q196 140 300 136 Q404 140 404 250 L402 330 Q396 ${440 + jd} 300 ${452 + jd} Q204 ${440 + jd} 198 330 Z`} fill={SKIN} />
        <path d="M206 330 Q214 430 300 446 Q240 420 226 330 Z" fill={SKIN_D} opacity={0.35} />
        {/* barbe courte */}
        <path d={`M222 360 Q232 ${446 + jd} 300 ${452 + jd} Q368 ${446 + jd} 378 360 Q360 404 332 ${400 + jd * 0.6} Q300 ${392 + jd * 0.6} 268 ${400 + jd * 0.6} Q240 404 222 360 Z`} fill={HAIR} opacity={0.55} />
        {/* cheveux : dégradé sur les côtés + twists sur le dessus */}
        <path d="M194 262 Q188 150 300 128 Q412 150 406 262 Q398 200 300 192 Q202 200 194 262 Z" fill={HAIR} opacity={0.75} />
        {Array.from({ length: 11 }).map((_, i) => {
          const x = 214 + i * 17.2;
          const h = 70 - Math.abs(i - 5) * 6;
          return <rect key={i} x={x - 9} y={190 - h - Math.abs(i - 5) * 2} width={18} height={h + 20} rx={9} fill={HAIR} transform={`rotate(${(i - 5) * 3} ${x} 190)`} />;
        })}
        {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={236 + i * 32} cy={118 + Math.abs(i - 2) * 9} r={5} fill="#3A2C24" />)}
        {/* sourcils */}
        <path d={`M232 ${244 + e.brow} Q256 ${232 + e.brow} 282 ${244 + e.brow + e.inner}`} stroke={HAIR} strokeWidth={12} strokeLinecap="round" fill="none" />
        <path d={`M318 ${244 + e.brow + e.inner} Q344 ${232 + e.brow} 368 ${244 + e.brow}`} stroke={HAIR} strokeWidth={12} strokeLinecap="round" fill="none" />
        {/* yeux */}
        {[256, 344].map((cx, i) => (
          <g key={i}>
            <ellipse cx={cx} cy={282} rx={22} ry={16 * lid} fill="white" />
            {!blink && <circle cx={cx + look} cy={283} r={11 * Math.min(1, lid + 0.1)} fill="#2A1A12" />}
            {!blink && <circle cx={cx + look + 4} cy={279} r={3.5} fill="white" />}
            <path d={`M${cx - 23} ${282 - 15 * lid} Q${cx} ${276 - 22 * lid} ${cx + 23} ${282 - 15 * lid}`} stroke={SKIN_D} strokeWidth={5} fill="none" />
          </g>
        ))}
        {/* lunettes rondes fines */}
        <g fill="none" stroke="#C9A04A" strokeWidth={6}>
          <circle cx={256} cy={284} r={40} />
          <circle cx={344} cy={284} r={40} />
          <path d="M296 280 Q300 272 304 280" />
          <path d="M216 278 L198 270 M384 278 L402 270" />
        </g>
        {/* nez */}
        <path d="M292 300 Q284 342 300 348 Q316 342 308 300" fill={SKIN_D} opacity={0.5} />
        <path d="M282 340 Q300 352 318 340" stroke={SKIN_D} strokeWidth={5} fill="none" strokeLinecap="round" />
        {/* bouche */}
        <g transform="translate(300 392)">
          {m > 0.06 ? (
            <g>
              {/* lèvres */}
              <path d={lipPath(mw + 10, mh + 8, 0.5, 0.7)} fill="#6E2C27" />
              {/* intérieur */}
              <path d={lipPath(mw, mh, 0.5, 0.7)} fill="#2E0F0E" />
              <clipPath id="bouche">
                <path d={lipPath(mw, mh, 0.5, 0.7)} />
              </clipPath>
              <g clipPath="url(#bouche)">
                {/* dents du haut, et du bas quand les lèvres s'étirent */}
                <rect x={-mw / 2} y={-mh * 0.5 - 4} width={mw} height={7 + 6 * wd} fill="#F4EFE6" />
                {wd > 0.3 && <rect x={-mw / 2} y={mh * 0.7 - 4 - 4 * wd} width={mw} height={8} fill="#E8E1D4" />}
                {/* langue */}
                {mh > 14 && <ellipse cx={0} cy={mh * 0.62} rx={mw * 0.3} ry={mh * 0.28} fill="#C2544E" />}
              </g>
              {/* reflet lèvre inférieure */}
              <path d={`M${-mw * 0.22} ${mh * 0.7 + 6} Q0 ${mh * 0.7 + 9} ${mw * 0.22} ${mh * 0.7 + 6}`} stroke="#9A4A40" strokeWidth={3} fill="none" strokeLinecap="round" />
            </g>
          ) : (
            <g>
              <path d={`M${-mw / 2} -2 Q0 ${14 * sm + 2 - 4 * rd} ${mw / 2} -2`} stroke="#5A2622" strokeWidth={9} fill="none" strokeLinecap="round" />
              <path d={`M${-mw * 0.25} ${10 + 6 * sm} Q0 ${14 + 6 * sm} ${mw * 0.25} ${10 + 6 * sm}`} stroke="#7A3A32" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} />
            </g>
          )}
        </g>
      </g>
      {/* mains devant */}
      <Arm side={1} lift={liftR} f={f} finger={g === "point"} />
      <Arm side={-1} lift={liftL} f={f} finger={false} />
    </svg>
  );
};
