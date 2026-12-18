import React from "react";
import { interpolate, spring } from "remotion";
import { Beams, Cam, Chip, FONT, Money, Person, clamp, ease } from "./Scenes";

// Scènes du sujet « Un disque de diamant, ça rapporte combien ? ».
// Nova = artiste imaginaire (violet). Le label = costume marine. Aucune photo : tout est illustré.
const NOVA = { shirt: "#7B3FC4", skin: "#6B3E26" } as const;
const pop = (t: number, at: number, d = 12) => spring({ frame: t - at, fps: 30, config: { damping: d } });
const fmt = (n: number) => Math.round(n).toLocaleString("fr-FR").replace(/ | /g, " ");

const Room: React.FC<{ wall: string; floor: string; y?: number }> = ({ wall, floor, y = 290 }) => (
  <g>
    <rect x={-300} y={-300} width={1240} height={1000} fill={wall} />
    <rect x={-300} y={y} width={1240} height={500} fill={floor} />
  </g>
);

// Disque encadré (or ou diamant), sans dégradé pour éviter les conflits d'identifiants SVG
export const Disc: React.FC<{ x: number; y: number; s?: number; kind: "or" | "diamant"; t: number; frame?: boolean; label?: string }> = ({ x, y, s = 1, kind, t, frame = true, label }) => {
  const c = kind === "or" ? { disc: "#E2B54A", ring: "#B88A2A", hi: "#FFE6A0", bg: "#2A2216" } : { disc: "#D8ECFF", ring: "#9CC2E8", hi: "#FFFFFF", bg: "#141C2C" };
  const shine = (Math.sin(t / 9) + 1) / 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {frame && <rect x={-78} y={-92} width={156} height={184} rx={6} fill="#1A1610" stroke="#C9A04A" strokeWidth={5} />}
      {frame && <rect x={-66} y={-80} width={132} height={160} fill={c.bg} />}
      <circle cx={0} cy={-8} r={54} fill={c.disc} />
      {[46, 38, 30].map((r) => <circle key={r} cx={0} cy={-8} r={r} fill="none" stroke={c.ring} strokeWidth={1.6} opacity={0.8} />)}
      <circle cx={0} cy={-8} r={16} fill={kind === "or" ? "#7A1F1A" : "#1F2340"} />
      <circle cx={0} cy={-8} r={3} fill="#0E0E12" />
      <path d={`M-40 -40 Q-10 -56 22 -50`} stroke={c.hi} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.35 + 0.5 * shine} />
      {frame && <rect x={-50} y={54} width={100} height={16} rx={2} fill="#C9A04A" />}
      {frame && <text x={0} y={66} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={11} fill="#1A1610">{label ?? (kind === "or" ? "DISQUE D'OR" : "DIAMANT")}</text>}
    </g>
  );
};

// Petit diamant (pictogramme)
const Gem: React.FC<{ x: number; y: number; s?: number; o?: number; color?: string }> = ({ x, y, s = 1, o = 1, color = "#BFE3FF" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-30 -10 L-16 -26 L16 -26 L30 -10 L0 28 Z" fill={color} stroke="#FFFFFF" strokeWidth={2.5} strokeLinejoin="round" />
    <path d="M-30 -10 L30 -10 M-16 -26 L-8 -10 L0 28 L8 -10 L16 -26" stroke="#FFFFFF" strokeWidth={1.6} fill="none" opacity={0.7} />
  </g>
);

const Sparkles: React.FC<{ t: number; cx: number; cy: number; r: number; n?: number }> = ({ t, cx, cy, r, n = 6 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const a = (i / n) * Math.PI * 2 + t / 40;
      const k = (Math.sin(t / 5 + i * 1.3) + 1) / 2;
      return <path key={i} transform={`translate(${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r}) scale(${0.5 + k * 0.7})`} d="M0 -10 L2.5 -2.5 L10 0 L2.5 2.5 L0 10 L-2.5 2.5 L-10 0 L-2.5 -2.5 Z" fill="#FFFFFF" opacity={0.3 + 0.7 * k} />;
    })}
  </g>
);

// HOOK — le disque de diamant au mur, puis l'étiquette « 0 € » : le trophée ne paie rien
export const SDiamondWall: React.FC<{ t: number; kZero: number }> = ({ t, kZero }) => {
  const z = pop(t, kZero, 10);
  return (
    <Cam s={interpolate(t, [0, 120], [1.0, 1.2], clamp)} cx={320} cy={190}>
      <Room wall="#141A2A" floor="#1C2438" y={320} />
      <Beams t={t} color="#BFE3FF" />
      <Disc x={320} y={180} s={1.35} kind="diamant" t={t} />
      <Sparkles t={t} cx={320} cy={170} r={130} />
      <g transform={`translate(470 ${300 - 40 * (1 - z)}) rotate(${10 - 4 * z})`} opacity={z}>
        <rect x={-70} y={-34} width={140} height={68} rx={8} fill="#F4EFE6" />
        <circle cx={-56} cy={0} r={5} fill="#141A2A" />
        <text x={8} y={16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} fill="#E3121B">0 €</text>
      </g>
    </Cam>
  );
};

// SEUIL — dix disques d'or s'alignent, le compteur grimpe à 500 000, puis tout devient diamant
export const SGoldToDiamond: React.FC<{ t: number; kTen: number }> = ({ t, kTen }) => {
  const n = Math.min(10, Math.floor(interpolate(t, [4, kTen - 8], [1, 10.99], clamp)));
  const morph = ease(t, kTen + 12, kTen + 26);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#1A1712" floor="#241F18" y={330} />
      <g opacity={1 - morph}>
        {Array.from({ length: 10 }).map((_, i) => {
          const a = i < n ? pop(t, 4 + i * ((kTen - 12) / 10), 13) : 0;
          return <Disc key={i} x={80 + (i % 5) * 120} y={(i < 5 ? 130 : 262) + 20 * (1 - a)} s={0.6 * a} kind="or" t={t + i * 7} frame={false} />;
        })}
        <Chip x={320} y={50} text={`${fmt(n * 50000)} VENTES`} bg="#C9A04A" color="#1A1610" size={24} />
        <Chip x={540} y={350} text={`× ${n}`} bg="#E3121B" size={26} o={ease(t, kTen - 6, kTen)} />
      </g>
      <g opacity={morph} transform={`translate(320 205) scale(${0.7 + 0.3 * morph}) translate(-320 -205)`}>
        <Disc x={320} y={205} s={1.3} kind="diamant" t={t} label="500 000 VENTES" />
        <Sparkles t={t} cx={320} cy={195} r={140} n={8} />
      </g>
    </Cam>
  );
};

// STREAMING — un téléphone, 1 500 écoutes = 1 vente, compteur jusqu'à 750 millions
export const SStreams: React.FC<{ t: number; kRule: number; kTotal: number }> = ({ t, kRule, kTotal }) => {
  const v = interpolate(t, [kTotal - 10, kTotal + 30], [0, 750], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  return (
    <Cam s={interpolate(t, [0, 160], [1.05, 0.98], clamp)} cx={320} cy={200}>
      <Room wall="#101626" floor="#161E34" y={340} />
      {/* téléphone */}
      <g transform={`translate(160 200) rotate(${-6 + Math.sin(t / 25) * 2})`}>
        <rect x={-70} y={-140} width={140} height={280} rx={20} fill="#0B0B10" stroke="#3A3A46" strokeWidth={4} />
        <rect x={-58} y={-118} width={116} height={236} rx={8} fill="#1C2340" />
        <rect x={-40} y={-100} width={80} height={80} rx={6} fill="#7B3FC4" />
        <Gem x={0} y={-60} s={0.8} />
        {[0, 1, 2].map((i) => <rect key={i} x={-40} y={-4 + i * 20} width={80 - i * 20} height={8} rx={4} fill="#3A4570" />)}
        <circle cx={0} cy={84} r={18} fill="#2E7D4F" />
        <path d="M-6 74 L10 84 L-6 94 Z" fill="#FFFFFF" />
        {/* notes qui s'échappent */}
        {[0, 1, 2].map((i) => {
          const p = ((t + i * 20) % 60) / 60;
          return <text key={i} x={30 + p * 60} y={70 - p * 140} fontFamily={FONT} fontWeight={900} fontSize={26} fill="#F2C14E" opacity={1 - p}>♪</text>;
        })}
      </g>
      {/* règle d'équivalence */}
      <g opacity={ease(t, kRule - 4, kRule + 8)} transform={`translate(440 120) scale(${0.9 + 0.1 * pop(t, kRule)})`}>
        <rect x={-175} y={-46} width={350} height={92} rx={12} fill="#F4EFE6" />
        <text x={-88} y={14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#1E1B18">1 500 ▶</text>
        <text x={20} y={14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={36} fill="#E3121B">=</text>
        <text x={104} y={12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill="#1E1B18">1 VENTE</text>
      </g>
      {/* total */}
      <g opacity={ease(t, kTotal - 10, kTotal)}>
        <text x={440} y={262} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={56} fill="#BFE3FF">{Math.round(v)} M</text>
        <text x={440} y={300} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} fill="#F4EFE6">D'ÉCOUTES</text>
      </g>
    </Cam>
  );
};

// LABEL — Nova chante, les euros filent dans le coffre du label (propriétaire des enregistrements)
export const SLabelVault: React.FC<{ t: number; kMoney: number; kOwn: number }> = ({ t, kMoney, kOwn }) => {
  const flow = t > kMoney ? (t - kMoney) : -1;
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#1A1430" floor="#241C40" />
      <Person x={110} y={170} s={1.0} {...NOVA} t={t} mic />
      <Chip x={110} y={44} text="NOVA (FICTIF)" bg="#7B3FC4" size={18} s={pop(t, 4)} />
      {/* coffre du label */}
      <g transform="translate(480 220)">
        <rect x={-100} y={-90} width={200} height={170} rx={10} fill="#2A3352" stroke="#5A6A9C" strokeWidth={4} />
        <circle cx={0} cy={-6} r={34} fill="#1C2236" stroke="#8A9AC8" strokeWidth={4} />
        <path d={`M0 -6 L${Math.cos(t / 10) * 24} ${-6 + Math.sin(t / 10) * 24}`} stroke="#F2C14E" strokeWidth={4} strokeLinecap="round" />
        <text x={0} y={60} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill="#F4EFE6">LABEL</text>
      </g>
      {/* flux d'argent */}
      {flow >= 0 && [0, 1, 2, 3, 4].map((i) => {
        const p = ((flow + i * 9) % 45) / 45;
        return <Money key={i} x={interpolate(p, [0, 1], [180, 440])} y={150 - Math.sin(p * Math.PI) * 70} w={60} label="€" rot={p * 40 - 20} />;
      })}
      <Chip x={430} y={44} text="≈ 2 À 3 M€ · ESTIMATION" bg="#2E7D4F" size={18} o={ease(t, kMoney, kMoney + 10)} />
      <Chip x={480} y={360} text="PROPRIÉTAIRE DES ENREGISTREMENTS" bg="#1F2340" size={13} o={ease(t, kOwn - 4, kOwn + 6)} />
    </Cam>
  );
};

// Camembert : part de l'artiste (violet) contre le reste
const Pie: React.FC<{ x: number; y: number; r: number; share: number }> = ({ x, y, r, share }) => {
  const a = Math.max(0.001, Math.min(0.999, share)) * Math.PI * 2;
  const ex = x + r * Math.sin(a);
  const ey = y - r * Math.cos(a);
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#2A3352" />
      <path d={`M${x} ${y} L${x} ${y - r} A${r} ${r} 0 ${a > Math.PI ? 1 : 0} 1 ${ex} ${ey} Z`} fill="#7B3FC4" />
      <circle cx={x} cy={y} r={r} fill="none" stroke="#F4EFE6" strokeWidth={3} />
    </g>
  );
};

// ARTISTE — contrat d'artiste : la part de Nova reste petite (moins de la moitié)
export const SArtistShare: React.FC<{ t: number; kHalf: number }> = ({ t, kHalf }) => {
  const share = interpolate(t, [10, 40], [0, 0.18], clamp);
  const half = ease(t, kHalf - 6, kHalf + 6);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#161A2C" floor="#1E2440" y={330} />
      <Person x={110} y={180} s={1.0} {...NOVA} t={t} turn={1} />
      <g transform="translate(110 64)"><rect x={-56} y={-26} width={112} height={50} rx={4} fill="#FBF8F1" /><text x={0} y={6} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={11} fill="#1E1B18">CONTRAT</text></g>
      <Pie x={400} y={190} r={120} share={share} />
      {/* repère 50 % */}
      <line x1={400} y1={60} x2={400} y2={320} stroke="#E3121B" strokeWidth={4} strokeDasharray="10 8" opacity={half} />
      <Chip x={400} y={46} text="50 %" bg="#E3121B" size={20} o={half} />
      <Chip x={400} y={366} text="SOUVENT BIEN MOINS DE LA MOITIÉ" bg="#7B3FC4" size={16} o={half} />
    </Cam>
  );
};

// INDÉPENDANT — la part monte à 70 % et plus… puis les factures : studio, clips, promo
export const SIndie: React.FC<{ t: number; kUp: number; kPay: number }> = ({ t, kUp, kPay }) => {
  const share = interpolate(t, [kUp - 6, kUp + 24], [0.18, 0.72], clamp);
  const bills = ["STUDIO", "CLIPS", "PROMO"];
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#14201A" floor="#1C2C24" y={330} />
      <Pie x={190} y={200} r={110} share={share} />
      <text x={190} y={210} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#FFFFFF">{Math.round(share * 100)} %</text>
      <Chip x={190} y={50} text="INDÉPENDANT" bg="#2E7D4F" size={22} s={pop(t, 2)} />
      {bills.map((b, i) => {
        const a = pop(t, kPay + i * 8, 12);
        return (
          <g key={b} transform={`translate(${480 + (1 - a) * 220} ${100 + i * 96}) rotate(${-4 + i * 4})`} opacity={a}>
            <rect x={-100} y={-34} width={200} height={68} rx={8} fill="#FFFFFF" stroke="#D9CBB4" strokeWidth={2} />
            <text x={0} y={-6} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} fill="#1E1B18">{b}</text>
            <text x={0} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={16} fill="#E3121B">À PAYER</text>
          </g>
        );
      })}
    </Cam>
  );
};

// SACEM — l'enveloppe des droits d'auteur se partage en trois
export const SRights: React.FC<{ t: number; kSplit: number }> = ({ t, kSplit }) => {
  const sp = ease(t, kSplit - 8, kSplit + 14);
  const who = [
    { x: 120, l: "AUTEURS", c: "#7B3FC4" },
    { x: 320, l: "COMPOSITEURS", c: "#C9A04A" },
    { x: 520, l: "ÉDITEURS", c: "#2E7D4F" },
  ];
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#1C1626" floor="#261E34" y={340} />
      <g transform={`translate(320 ${130 - 10 * sp}) scale(${1 - 0.2 * sp})`}>
        <rect x={-110} y={-66} width={220} height={132} rx={8} fill="#F4EFE6" />
        <path d="M-110 -66 L0 10 L110 -66" stroke="#D9CBB4" strokeWidth={4} fill="none" />
        <text x={0} y={46} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={18} fill="#1E1B18">DROITS D'AUTEUR</text>
      </g>
      <Chip x={320} y={30} text="SACEM" bg="#E3121B" size={22} s={pop(t, 4)} />
      {who.map((w, i) => {
        const a = ease(t, kSplit + i * 5, kSplit + 18 + i * 5);
        return (
          <g key={w.l} opacity={a}>
            <path d={`M320 200 Q${(320 + w.x) / 2} 230 ${w.x} ${250 * a + 200 * (1 - a)}`} stroke={w.c} strokeWidth={3} strokeDasharray="8 6" fill="none" />
            <Money x={w.x} y={268} w={70} label="€" color={w.c} rot={-6 + i * 6} />
            <Chip x={w.x} y={336} text={w.l} bg={w.c} size={15} />
          </g>
        );
      })}
      <Chip x={320} y={232} text="PLUSIEURS CENTAINES DE MILLIERS D'€" bg="#1F2340" size={13} o={ease(t, kSplit + 20, kSplit + 30)} />
    </Cam>
  );
};

// LE TEMPS — un calendrier, une pièce tombe chaque mois dans le pot
export const SDrip: React.FC<{ t: number }> = ({ t }) => {
  const months = ["JAN", "FÉV", "MAR", "AVR", "MAI", "JUN", "JUL", "AOÛ", "SEP", "OCT", "NOV", "DÉC"];
  const m = Math.min(11, Math.floor(t / 11));
  const fill = Math.min(1, t / 140);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#1A1A26" floor="#232334" y={340} />
      {/* calendrier */}
      <g transform="translate(180 190)">
        <rect x={-130} y={-140} width={260} height={280} rx={10} fill="#F4EFE6" />
        <rect x={-130} y={-140} width={260} height={54} rx={10} fill="#E3121B" />
        <text x={0} y={-102} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#FFFFFF">{months[m]}</text>
        {Array.from({ length: 12 }).map((_, i) => (
          <g key={i} transform={`translate(${-90 + (i % 4) * 60} ${-50 + Math.floor(i / 4) * 64})`}>
            <rect x={-24} y={-24} width={48} height={48} rx={6} fill={i <= m ? "#2E7D4F" : "#E2D8C6"} />
            <text x={0} y={7} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={13} fill={i <= m ? "#FFFFFF" : "#8A8070"}>{months[i]}</text>
          </g>
        ))}
      </g>
      {/* pot */}
      <g transform="translate(470 250)">
        <path d="M-80 -90 L80 -90 L66 90 L-66 90 Z" fill="#BFE3FF" opacity={0.25} stroke="#BFE3FF" strokeWidth={4} />
        <path d={`M${-80 + 14 * fill} ${90 - 170 * fill} L${80 - 14 * fill} ${90 - 170 * fill} L66 90 L-66 90 Z`} fill="#E2B54A" opacity={0.9} />
        {(() => {
          const p = (t % 11) / 11;
          return <circle cx={0} cy={-170 + p * (170 - 170 * fill + 70)} r={16} fill="#F2C14E" stroke="#B88A2A" strokeWidth={3} opacity={1 - p * 0.3} />;
        })()}
      </g>
      <Chip x={470} y={46} text="CHAQUE ÉCOUTE COMPTE" bg="#2E7D4F" size={18} />
    </Cam>
  );
};

// PNL — carte d'album en texte (aucune pochette), trois diamants qui s'allument, compteur 1,5 M
export const SPnl: React.FC<{ t: number; kTriple: number; kMillion: number }> = ({ t, kTriple, kMillion }) => {
  const v = interpolate(t, [kMillion - 6, kMillion + 28], [0, 1500000], clamp);
  return (
    <Cam s={interpolate(t, [0, 200], [1.04, 0.96], clamp)} cx={320} cy={200}>
      <Room wall="#0E1220" floor="#151B30" y={340} />
      <Beams t={t} color="#BFE3FF" />
      <g transform={`translate(320 92) scale(${pop(t, 2)})`}>
        <rect x={-210} y={-62} width={420} height={124} rx={12} fill="#F4EFE6" />
        <text x={0} y={-14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#1E1B18">DANS LA LÉGENDE</text>
        <text x={0} y={32} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill="#5A5248">PNL · 2016</text>
      </g>
      {[0, 1, 2].map((i) => {
        const a = pop(t, kTriple + i * 6, 10);
        return <Gem key={i} x={200 + i * 120} y={232} s={1.3 * a} o={a} />;
      })}
      <g opacity={ease(t, kMillion - 8, kMillion)}>
        <text x={320} y={340} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={48} fill="#BFE3FF">+ {fmt(v)}</text>
        <text x={320} y={374} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={17} fill="#F4EFE6">ÉQUIVALENTS VENTES · TRIPLE DIAMANT</text>
      </g>
    </Cam>
  );
};

// BILAN — le chèque barré à gauche, le robinet qui coule à droite : une rente
export const SRente: React.FC<{ t: number; kRente: number }> = ({ t, kRente }) => {
  const cross = ease(t, 16, 30);
  const r = ease(t, kRente - 6, kRente + 6);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <rect x={-300} y={-300} width={620} height={1000} fill="#261818" />
      <rect x={320} y={-300} width={620} height={1000} fill="#16261E" />
      <line x1={320} y1={-300} x2={320} y2={700} stroke="#F2C14E" strokeWidth={3} />
      {/* chèque */}
      <g transform="translate(160 190) rotate(-6)">
        <rect x={-130} y={-60} width={260} height={120} rx={6} fill="#F4EFE6" />
        <text x={-110} y={-26} fontFamily={FONT} fontWeight={900} fontSize={18} fill="#1E1B18">CHÈQUE</text>
        <rect x={-110} y={-6} width={200} height={6} rx={3} fill="#CFC4B2" />
        <rect x={-110} y={14} width={140} height={6} rx={3} fill="#CFC4B2" />
        <path d={`M-140 -70 L${-140 + 280 * cross} ${-70 + 140 * cross}`} stroke="#E3121B" strokeWidth={10} strokeLinecap="round" />
      </g>
      <Chip x={160} y={44} text="PAS UN CHÈQUE" bg="#E3121B" size={20} o={cross} />
      {/* robinet */}
      <g transform="translate(480 110)">
        <rect x={-90} y={-20} width={110} height={30} rx={8} fill="#8A9AC8" />
        <rect x={10} y={-10} width={30} height={50} rx={6} fill="#8A9AC8" />
        {[0, 1, 2, 3].map((i) => {
          const p = ((t + i * 8) % 32) / 32;
          return <circle key={i} cx={25} cy={50 + p * 190} r={11} fill="#F2C14E" stroke="#B88A2A" strokeWidth={2} />;
        })}
        <ellipse cx={25} cy={250} rx={70} ry={20} fill="#E2B54A" />
      </g>
      <Chip x={480} y={44} text="UNE RENTE" bg="#2E7D4F" size={24} o={r} s={0.9 + 0.1 * r} />
    </Cam>
  );
};

// CTA — quel album mérite le diamant ? disque qui tourne, bulles de commentaires
export const SAskAlbum: React.FC<{ t: number }> = ({ t }) => (
  <Cam s={1.0} cx={320} cy={200}>
    <Room wall="#141A2A" floor="#1C2438" y={340} />
    <g transform={`translate(220 200) rotate(${t * 3})`}>
      <Disc x={0} y={8} s={1.4} kind="diamant" t={t} frame={false} />
    </g>
    <Sparkles t={t} cx={220} cy={190} r={110} />
    {["?", "TON ALBUM ?", "…"].map((b, i) => {
      const a = pop(t, 8 + i * 10, 11);
      return (
        <g key={i} transform={`translate(${470 + (i % 2) * 40} ${90 + i * 100}) scale(${a})`}>
          <rect x={-90} y={-32} width={180} height={64} rx={20} fill={i === 1 ? "#E3121B" : "#F4EFE6"} />
          <path d="M-60 30 L-74 50 L-40 30 Z" fill={i === 1 ? "#E3121B" : "#F4EFE6"} />
          <text x={0} y={11} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={i === 1 ? 24 : 30} fill={i === 1 ? "#FFFFFF" : "#1E1B18"}>{b}</text>
        </g>
      );
    })}
  </Cam>
);
