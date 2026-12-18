import React from "react";
import { useCurrentFrame } from "remotion";
import type { Expr, Pose } from "../studio/Guillaume";

// Présentateur Googjet : un renard malin (SVG dessiné en code, aucune image générée).
// Fourrure rousse, masque blanc, lunettes fines, veste de voyage bleu Googjet,
// foulard et badge avion. Mêmes entrées que Presenter : bouche pilotée par la voix,
// expressions et gestes.

const FUR = "#E0702A";
const FUR_D = "#B9541A";
const FUR_L = "#F2924A";
const CREAM = "#FBF3E6";
const CREAM_D = "#E9DCC6";
const PAW = "#3B2A22";
const JACKET = "#1F6FEB";
const JACKET_D = "#1857BD";
const JACKET_L = "#4B8DF2";
const INK = "#1E1B18";

const EXPR: Record<Expr, { brow: number; inner: number; lid: number; smile: number; tilt: number; ear: number }> = {
  neutral: { brow: 0, inner: 0, lid: 1, smile: 0.3, tilt: 0, ear: 0 },
  warm: { brow: -3, inner: -2, lid: 0.88, smile: 0.75, tilt: 2, ear: 2 },
  smile: { brow: -5, inner: -3, lid: 0.8, smile: 1, tilt: 3, ear: 3 },
  surprised: { brow: -16, inner: -6, lid: 1.2, smile: 0.35, tilt: -2, ear: -8 },
  thinking: { brow: 4, inner: 6, lid: 0.8, smile: 0.2, tilt: 5, ear: 6 },
  serious: { brow: 3, inner: 8, lid: 0.9, smile: 0.05, tilt: 0, ear: 0 },
};

type G = "rest" | "point" | "both" | "explain";
const GESTURE: Record<Pose, G> = { rest: "rest", explain: "explain", open: "both", point: "point", count: "point", lean: "rest", ask: "both" };

const Arm: React.FC<{ side: -1 | 1; lift: number; f: number; finger: boolean }> = ({ side, lift, f, finger }) => {
  if (lift <= 0.01) return null;
  const x0 = 300 + side * 215;
  const hx = 300 + side * (230 + 18 * Math.sin(f / 13 + side));
  const hy = 760 - lift * (400 + 10 * Math.sin(f / 9 + side));
  const ex = 300 + side * 270;
  const ey = (760 + hy) / 2 + 30;
  return (
    <g>
      <path d={`M${x0 - 40} 790 Q${ex} ${ey + 40} ${hx} ${hy + 40}`} stroke={JACKET_D} strokeWidth={92} fill="none" strokeLinecap="round" />
      <path d={`M${x0 - 40} 790 Q${ex} ${ey + 40} ${hx} ${hy + 40}`} stroke={JACKET} strokeWidth={78} fill="none" strokeLinecap="round" />
      {/* poignet de fourrure */}
      <rect x={hx - 42} y={hy + 26} width={84} height={30} rx={14} fill={FUR_L} />
      <g transform={`translate(${hx} ${hy}) rotate(${side * -6})`}>
        <rect x={-34} y={-30} width={68} height={66} rx={28} fill={PAW} />
        {finger ? (
          <rect x={-12 * side - 10} y={-94} width={22} height={72} rx={11} fill={PAW} />
        ) : (
          [-24, -8, 8, 24].map((x, i) => <rect key={i} x={x - 8} y={-66 + Math.abs(x) * 0.5} width={17} height={48} rx={8.5} fill={PAW} />)
        )}
        <ellipse cx={0} cy={8} rx={16} ry={12} fill="#5A4034" />
      </g>
    </g>
  );
};

export const Fox: React.FC<{ open: number; round?: number; wide?: number; expr?: Expr; pose?: Pose; width: number }> = ({ open, round = 0.5, wide = 0, expr = "warm", pose = "explain", width }) => {
  const f = useCurrentFrame();
  const e = EXPR[expr];
  const g = GESTURE[pose];
  const m = Math.min(1, Math.max(0, open));
  const blink = f % 113 < 4 || (f + 57) % 271 < 4;
  const lid = blink ? 0.08 : e.lid;
  const breathe = Math.sin(f / 22) * 3;
  const tilt = e.tilt + Math.sin(f / 37) * 1.2 + m * 0.6;
  const look = Math.sin(f / 80) * 2;
  const earWig = e.ear + Math.sin(f / 29) * 2 + (f % 151 < 6 ? 6 : 0); // petit mouvement d'oreille
  const liftR = g === "point" ? 1 : g === "both" ? 0.75 : g === "explain" ? 0.45 + 0.08 * Math.sin(f / 11) : 0;
  const liftL = g === "both" ? 0.75 : 0;
  const sm = e.smile;
  const rd = Math.min(1, Math.max(0, round));
  const wd = Math.min(1, Math.max(0, wide));
  const mw = 50 + 10 * sm + 14 * wd - 20 * rd;
  const mh = (3 + 36 * m) * (1 - 0.15 * rd) * (1 - 0.35 * wd);
  const jd = 8 * m;
  const lipPath = (w: number, h: number, up: number, dn: number) =>
    `M${-w / 2} 0 C${-w / 3} ${-h * up - 3} ${-w * 0.08} ${-h * up - 1} 0 ${-h * up + 1} C${w * 0.08} ${-h * up - 1} ${w / 3} ${-h * up - 3} ${w / 2} 0 C${w / 3} ${h * dn + 3} ${-w / 3} ${h * dn + 3} ${-w / 2} 0 Z`;
  return (
    <svg width={width} height={(width * 760) / 600} viewBox="0 0 600 760" style={{ overflow: "visible" }}>
      {/* buste : veste de voyage */}
      <g transform={`translate(0 ${breathe})`}>
        <path d="M40 760 Q48 560 170 520 L430 520 Q552 560 560 760 Z" fill={JACKET} />
        <path d="M40 760 Q48 560 170 520 L190 520 Q110 600 100 760 Z" fill={JACKET_D} opacity={0.8} />
        <path d="M560 760 Q552 560 430 520 L410 520 Q490 600 500 760 Z" fill={JACKET_L} opacity={0.6} />
        {/* plastron de fourrure blanche */}
        <path d="M220 520 Q300 500 380 520 L330 700 Q300 720 270 700 Z" fill={CREAM} />
        {/* revers */}
        <path d="M200 522 L268 700 L236 700 L178 540 Z" fill={JACKET_D} />
        <path d="M400 522 L332 700 L364 700 L422 540 Z" fill={JACKET_D} />
        {/* cou */}
        <path d="M245 430 L355 430 L362 545 Q300 575 238 545 Z" fill={FUR_D} />
        {/* foulard */}
        <path d="M222 520 Q300 572 378 520 L384 548 Q300 600 216 548 Z" fill="#F4C430" />
        <path d="M330 560 L362 640 L338 646 L316 572 Z" fill="#E0AE1E" />
        {/* badge avion */}
        <circle cx={448} cy={650} r={36} fill="white" stroke={INK} strokeWidth={4} />
        <path d="M424 656 L470 640 L476 646 L452 660 L456 676 L450 678 L440 664 L428 668 Z" fill={JACKET} />
      </g>
      {/* tête */}
      <g transform={`translate(0 ${breathe * 0.6}) rotate(${tilt} 300 300)`}>
        {/* oreilles pointues */}
        <g transform={`rotate(${-earWig} 230 190)`}>
          <path d="M196 214 L176 52 Q180 40 192 48 L282 160 Z" fill={FUR} />
          <path d="M204 196 L190 82 L262 166 Z" fill={CREAM_D} />
          <path d="M176 52 Q180 40 192 48 L214 76 L184 98 Z" fill={PAW} />
        </g>
        <g transform={`rotate(${earWig} 370 190)`}>
          <path d="M404 214 L424 52 Q420 40 408 48 L318 160 Z" fill={FUR} />
          <path d="M396 196 L410 82 L338 166 Z" fill={CREAM_D} />
          <path d="M424 52 Q420 40 408 48 L386 76 L416 98 Z" fill={PAW} />
        </g>
        {/* tête rousse avec touffes de joues */}
        <path d={`M300 132 Q404 136 416 236 Q422 290 452 340 Q420 352 404 360 Q380 ${430 + jd} 300 ${448 + jd} Q220 ${430 + jd} 196 360 Q180 352 148 340 Q178 290 184 236 Q196 136 300 132 Z`} fill={FUR} />
        <path d="M300 132 Q360 136 388 176 Q330 158 300 160 Q270 158 212 176 Q240 136 300 132 Z" fill={FUR_L} opacity={0.6} />
        {/* masque blanc : joues et museau */}
        <path d={`M160 338 Q210 318 250 330 Q276 312 300 312 Q324 312 350 330 Q390 318 440 338 Q404 356 384 372 Q360 ${436 + jd} 300 ${450 + jd} Q240 ${436 + jd} 216 372 Q196 356 160 338 Z`} fill={CREAM} />
        {/* raie claire au front */}
        <path d="M288 170 Q300 160 312 170 L306 250 Q300 256 294 250 Z" fill={FUR_L} opacity={0.7} />
        {/* sourcils */}
        <path d={`M226 ${232 + e.brow} Q250 ${220 + e.brow} 276 ${232 + e.brow + e.inner}`} stroke={PAW} strokeWidth={10} strokeLinecap="round" fill="none" />
        <path d={`M324 ${232 + e.brow + e.inner} Q350 ${220 + e.brow} 374 ${232 + e.brow}`} stroke={PAW} strokeWidth={10} strokeLinecap="round" fill="none" />
        {/* yeux en amande, iris ambre */}
        {[252, 348].map((cx, i) => (
          <g key={i}>
            <path d={`M${cx - 26} 274 Q${cx} ${274 - 22 * lid} ${cx + 26} ${270 - (i ? -4 : 4)} Q${cx} ${274 + 16 * lid} ${cx - 26} 274 Z`} fill="white" />
            {!blink && <circle cx={cx + look} cy={274} r={12 * Math.min(1, lid + 0.1)} fill="#D98A12" />}
            {!blink && <circle cx={cx + look} cy={274} r={6 * Math.min(1, lid + 0.1)} fill="#1A0F08" />}
            {!blink && <circle cx={cx + look + 4} cy={270} r={3} fill="white" />}
            <path d={`M${cx - 28} 274 Q${cx} ${272 - 24 * lid} ${cx + 28} ${270 - (i ? -4 : 4)}`} stroke={PAW} strokeWidth={5} fill="none" strokeLinecap="round" />
          </g>
        ))}
        {/* lunettes fines demi-cerclées : le renard malin */}
        <g fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round">
          <path d="M210 262 L294 262 Q292 306 252 308 Q212 306 210 262 Z" />
          <path d="M306 262 L390 262 Q388 306 348 308 Q308 306 306 262 Z" />
          <path d="M294 266 Q300 258 306 266" />
          <path d="M210 262 L188 254 M390 262 L412 254" />
        </g>
        {/* museau et truffe */}
        <path d="M262 330 Q300 316 338 330 Q336 370 300 378 Q264 370 262 330 Z" fill="white" opacity={0.7} />
        <path d="M280 330 Q300 322 320 330 Q318 346 300 352 Q282 346 280 330 Z" fill={INK} />
        <ellipse cx={292} cy={330} rx={6} ry={3} fill="white" opacity={0.5} />
        <path d="M300 352 L300 366" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        {/* moustaches */}
        <g stroke={PAW} strokeWidth={3} strokeLinecap="round" opacity={0.7}>
          <path d="M252 356 L196 346 M254 366 L200 372" />
          <path d="M348 356 L404 346 M346 366 L400 372" />
        </g>
        {/* bouche */}
        <g transform="translate(300 380)">
          {m > 0.06 ? (
            <g>
              <path d={lipPath(mw + 8, mh + 6, 0.4, 0.75)} fill={INK} />
              <path d={lipPath(mw, mh, 0.4, 0.75)} fill="#3A1210" />
              <clipPath id="boucheRenard">
                <path d={lipPath(mw, mh, 0.4, 0.75)} />
              </clipPath>
              <g clipPath="url(#boucheRenard)">
                <rect x={-mw / 2} y={-mh * 0.4 - 4} width={mw} height={6 + 5 * wd} fill="#FFFFFF" />
                {mh > 12 && <ellipse cx={0} cy={mh * 0.62} rx={mw * 0.3} ry={mh * 0.28} fill="#D2655E" />}
              </g>
            </g>
          ) : (
            <path d={`M${-mw / 2} -2 Q${-mw / 4} ${10 * sm + 4 - 4 * rd} 0 0 Q${mw / 4} ${10 * sm + 4 - 4 * rd} ${mw / 2} -2`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
          )}
        </g>
      </g>
      <Arm side={1} lift={liftR} f={f} finger={g === "point"} />
      <Arm side={-1} lift={liftL} f={f} finger={false} />
    </svg>
  );
};
