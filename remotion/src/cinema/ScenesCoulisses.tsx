import React from "react";
import { interpolate, spring } from "remotion";
import { Beams, Cam, Chip, Crowd, FONT, Person, clamp, ease } from "./Scenes";
import { Phone, Pile } from "./ScenesStream";

// Scènes de la série « Les coulisses de l'industrie musicale » (5 épisodes, textes de l'utilisateur).
// Artistes et entreprises fictifs ; tous les montants sont des hypothèses annoncées comme telles.
const ART = { shirt: "#7B3FC4", skin: "#6B3E26" } as const;
const LAB = { shirt: "#2A2A30", skin: "#8C5A3A", suit: true } as const;
const INV = { shirt: "#1F2340", skin: "#C08A64", suit: true } as const;
const OLD = { shirt: "#C9A04A", skin: "#6B3E26", hair: "#B8B0A8" } as const;
const pop = (t: number, at: number, d = 12) => spring({ frame: t - at, fps: 30, config: { damping: d } });
const fmt = (n: number) => Math.round(n).toLocaleString("fr-FR").replace(/ | /g, " ");
const rnd = (i: number) => ((i * 9301 + 49297) % 233280) / 233280;

const Room: React.FC<{ wall: string; floor: string; y?: number }> = ({ wall, floor, y = 300 }) => (
  <g>
    <rect x={-300} y={-300} width={1240} height={1000} fill={wall} />
    <rect x={-300} y={y} width={1240} height={500} fill={floor} />
  </g>
);

const Card: React.FC<{ x: number; y: number; w: number; h: number; s?: number; r?: number; o?: number; bg?: string; children?: React.ReactNode }> = ({ x, y, w, h, s = 1, r = 0, o = 1, bg = "#F4EFE6", children }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={bg} />
    {children}
  </g>
);

const T: React.FC<{ x?: number; y: number; size: number; fill?: string; w?: number; children: React.ReactNode; anchor?: "middle" | "start" | "end"; o?: number }> = ({ x = 0, y, size, fill = "#1E1B18", w = 900, children, anchor = "middle", o = 1 }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={FONT} fontWeight={w} fontSize={size} fill={fill} opacity={o}>{children}</text>
);

const Cheque: React.FC<{ x: number; y: number; s?: number; r?: number; amount: string; o?: number }> = ({ x, y, s = 1, r = 0, amount, o = 1 }) => (
  <Card x={x} y={y} w={300} h={130} s={s} r={r} o={o} bg="#EAF4E6">
    <rect x={-150} y={-65} width={300} height={22} rx={6} fill="#2E7D4F" />
    <T x={-130} y={-48} size={14} fill="#FFFFFF" anchor="start">LABEL · CHÈQUE</T>
    <T y={18} size={42} fill="#1E1B18">{amount}</T>
    <rect x={-120} y={36} width={150} height={5} rx={2} fill="#B8CCB0" />
    <path d="M60 44 q14 -16 26 0 t26 0" stroke="#1F2340" strokeWidth={3} fill="none" />
  </Card>
);

const Bank: React.FC<{ x: number; y: number; s?: number; amount: string; color?: string }> = ({ x, y, s = 1, amount, color = "#1E1B18" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-70} width={220} height={140} rx={16} fill="#1C2236" stroke="#5A6A9C" strokeWidth={3} />
    <rect x={-110} y={-40} width={220} height={22} fill="#0B0B10" />
    <rect x={-92} y={-4} width={40} height={28} rx={4} fill="#C9A04A" />
    <T x={0} y={-48} size={12} fill="#B8C0D8" w={800}>COMPTE BANCAIRE</T>
    <T x={40} y={46} size={30} fill={color}>{amount}</T>
  </g>
);

const Disc: React.FC<{ x: number; y: number; r?: number; t: number; c?: string; spin?: boolean }> = ({ x, y, r = 50, t, c = "#7B3FC4", spin = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${spin ? t * 2 : 0})`}>
    <circle r={r} fill="#111116" />
    {[0.85, 0.7, 0.55].map((k) => <circle key={k} r={r * k} fill="none" stroke="#2A2A32" strokeWidth={1.5} />)}
    <circle r={r * 0.32} fill={c} />
    <circle r={r * 0.06} fill="#0B0B10" />
    <path d={`M${-r * 0.7} ${-r * 0.3} A${r * 0.76} ${r * 0.76} 0 0 1 ${-r * 0.2} ${-r * 0.74}`} stroke="#FFFFFF" strokeWidth={3} fill="none" opacity={0.25} />
  </g>
);

const Coin: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 12, o = 1 }) => (
  <g opacity={o}><circle cx={x} cy={y} r={r} fill="#F2C14E" stroke="#B88A2A" strokeWidth={2} /><T x={x} y={y + r * 0.38} size={r * 1.05} fill="#8A6420">€</T></g>
);

// ───────────── VIDÉO 1 — 1 million d'écoutes, zéro euro ─────────────

// SITUATION — le single, le compteur à 1 M et l'hypothèse « 3 000 € »
export const S1Single: React.FC<{ t: number; kImag: number }> = ({ t, kImag }) => {
  const a = pop(t, kImag - 2);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#1A1430" floor="#241C40" />
      <Person x={100} y={180} s={1.0} {...ART} t={t} turn={1} mic />
      <Chip x={100} y={44} text="RAPPEUR (EXEMPLE)" bg="#7B3FC4" size={15} s={pop(t, 4)} />
      <Phone x={270} y={190} s={0.85} t={t} r={4} count={fmt(interpolate(t, [6, 50], [0, 1000000], clamp))} />
      <g opacity={a} transform={`translate(0 ${20 * (1 - a)})`}>
        <Pile x={490} y={270} n={6} t={t} />
        <Card x={490} y={120} w={210} h={90}>
          <T y={-6} size={40} fill="#2E7D4F">3 000 €</T>
          <T y={26} size={13} fill="#5A5248" w={800}>HYPOTHÈSE</T>
        </Card>
      </g>
    </Cam>
  );
};

// EXPLICATION — l'argent passe d'abord par le label / distributeur, le compte de l'artiste reste vide
export const S1Route: React.FC<{ t: number; kPasse: number }> = ({ t, kPasse }) => {
  const r = ease(t, kPasse - 4, kPasse + 10);
  const p = ((t % 40) / 40);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#161A2C" floor="#161A2C" />
      <Phone x={90} y={200} s={0.7} t={t} />
      <g opacity={r}>
        <rect x={230} y={130} width={180} height={140} rx={12} fill="#2A2A30" stroke="#8A8A9C" strokeWidth={3} />
        <T x={320} y={186} size={18} fill="#F4EFE6">LABEL</T>
        <T x={320} y={212} size={14} fill="#B8B8C8">OU</T>
        <T x={320} y={240} size={16} fill="#F4EFE6">DISTRIBUTEUR</T>
        <Chip x={320} y={92} text="DÉTENTEURS DES DROITS" bg="#3A4A8C" size={13} />
      </g>
      <Coin x={interpolate(p, [0, 1], [140, 222])} y={200 - Math.sin(p * Math.PI) * 50} o={1 - ease(p, 0.85, 1)} />
      <Bank x={520} y={210} s={0.8} amount="? €" color="#F2C14E" />
      <path d="M420 200 L440 200" stroke="#F2C14E" strokeWidth={4} strokeDasharray="6 6" opacity={r} />
      <Chip x={520} y={100} text="SELON SON CONTRAT" bg="#7B3FC4" size={14} o={r} />
    </Cam>
  );
};

// RÉSULTAT — 1 M d'écoutes = + 0 € sur le compte
export const S1Zero: React.FC<{ t: number; kZero: number }> = ({ t, kZero }) => {
  const z = pop(t, kZero - 2, 9);
  return (
    <Cam s={interpolate(t, [0, 120], [1.0, 1.12], clamp)} cx={320} cy={200}>
      <Room wall="#0E1A14" floor="#14241C" y={330} />
      <Phone x={150} y={200} s={0.85} t={t} r={-4} count="1 000 000" />
      <T x={300} y={215} size={60} fill="#F2C14E">=</T>
      <Bank x={480} y={200} s={1.05} amount={z > 0.5 ? "+ 0 €" : "…"} color={z > 0.5 ? "#E3121B" : "#F4EFE6"} />
      <Chip x={480} y={330} text="POTENTIELLEMENT" bg="#3A3A46" size={16} o={z} />
    </Cam>
  );
};

// CONCLUSION — streams sur une balance face aux droits de propriété
export const S1Scale: React.FC<{ t: number; kDroits: number }> = ({ t, kDroits }) => {
  const d = ease(t, kDroits - 4, kDroits + 20);
  const tilt = interpolate(d, [0, 1], [-10, 12]);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#141628" floor="#1C2038" y={340} />
      <Beams t={t} color="#FFD58A" />
      <rect x={312} y={140} width={16} height={190} fill="#8A7040" />
      <path d="M270 340 L370 340 L340 320 L300 320 Z" fill="#8A7040" />
      <g transform={`translate(320 140) rotate(${tilt})`}>
        <rect x={-220} y={-6} width={440} height={12} rx={6} fill="#C9A04A" />
        <g transform="translate(-200 0)">
          <path d="M-60 70 L60 70 L40 100 L-40 100 Z" fill="#C9A04A" transform="translate(0 -10)" />
          <T y={50} size={20} fill="#9ED9B0">STREAMS</T>
        </g>
        <g transform="translate(200 0)">
          <path d="M-60 70 L60 70 L40 100 L-40 100 Z" fill="#C9A04A" transform="translate(0 -10)" />
          <g opacity={d}><T y={32} size={15} fill="#F4EFE6">DROITS DE</T><T y={52} size={18} fill="#F2C14E">PROPRIÉTÉ</T></g>
        </g>
      </g>
    </Cam>
  );
};

// ───────────── VIDÉO 2 — l'avance de 500 000 € ─────────────

export const S2Gift: React.FC<{ t: number; kCadeau: number; kPas: number }> = ({ t, kCadeau, kPas }) => {
  const c = pop(t, kCadeau - 2, 10);
  const p = pop(t, kPas - 2, 9);
  return (
    <Cam s={interpolate(t, [0, 120], [1.0, 1.12], clamp)} cx={320} cy={200}>
      <Room wall="#14261C" floor="#1C3226" y={330} />
      <Beams t={t} color="#9ED9B0" />
      <Cheque x={240} y={180} s={pop(t, 4)} r={-6} amount="500 000 €" />
      <g transform={`translate(520 120) scale(${c})`}>
        <rect x={-60} y={-40} width={120} height={80} rx={8} fill="#E3121B" />
        <rect x={-8} y={-40} width={16} height={80} fill="#F2C14E" />
        <path d="M0 -40 q-30 -34 -40 -6 q20 8 40 6 q20 2 40 -6 q-10 -28 -40 6" fill="#F2C14E" />
        <T y={80} size={28} fill="#F2C14E">CADEAU ?</T>
      </g>
      <g transform={`translate(330 320) rotate(-5) scale(${p})`}>
        <rect x={-150} y={-30} width={300} height={60} rx={10} fill="#E3121B" />
        <T y={11} size={28} fill="#FFFFFF">PAS EXACTEMENT</T>
      </g>
    </Cam>
  );
};

export const S2Signing: React.FC<{ t: number; kAvance: number }> = ({ t, kAvance }) => {
  const a = pop(t, kAvance - 2);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#18181E" floor="#22222A" y={290} />
      <rect x={140} y={250} width={360} height={18} rx={4} fill="#6E4B32" />
      <Person x={150} y={170} s={1.0} {...ART} t={t} turn={1} armUp={0.3} />
      <Person x={490} y={170} s={1.0} {...LAB} t={t} turn={-1} />
      <Card x={320} y={228} w={90} h={56} r={-4}><T y={-6} size={11}>CONTRAT</T><path d={`M-30 14 q10 -${10 * ease(t, 8, 30)} 20 0 t20 0`} stroke="#1F2340" strokeWidth={2.5} fill="none" /></Card>
      <Chip x={150} y={44} text="JEUNE ARTISTE" bg="#7B3FC4" size={16} s={pop(t, 4)} />
      <Chip x={490} y={44} text="LABEL" bg="#2A2A30" size={18} s={pop(t, 8)} />
      <Cheque x={320} y={120} s={0.75 * a} amount="500 000 €" o={a} />
      <Chip x={320} y={340} text="AVANCE" bg="#2E7D4F" size={20} o={a} />
    </Cam>
  );
};

export const S2Lifestyle: React.FC<{ t: number; k: number[] }> = ({ t, k }) => {
  const car = pop(t, k[0] - 2);
  const box = pop(t, k[1] - 2);
  const life = pop(t, k[2] - 2);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#241830" floor="#30203C" y={300} />
      <g transform={`translate(${-80 + 200 * car} 260)`} opacity={car}>
        <path d="M-90 0 L-80 -34 Q-60 -60 -20 -62 L40 -62 Q70 -60 86 -34 L96 0 Z" fill="#E3121B" />
        <rect x={-50} y={-56} width={40} height={22} rx={4} fill="#9CC2FF" opacity={0.7} />
        <rect x={0} y={-56} width={40} height={22} rx={4} fill="#9CC2FF" opacity={0.7} />
        <circle cx={-52} cy={2} r={16} fill="#16171D" /><circle cx={56} cy={2} r={16} fill="#16171D" />
      </g>
      <g opacity={box}>
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${400 + (i % 2) * 54} ${250 - i * 44}) scale(${box})`}><rect x={-30} y={-24} width={60} height={48} fill="#B8875A" stroke="#8A6040" strokeWidth={2} /><rect x={-30} y={-6} width={60} height={8} fill="#D9B48A" /></g>)}
        <Chip x={430} y={60} text="DÉMÉNAGE" bg="#3A3A46" size={16} />
      </g>
      <g opacity={life}>
        <Person x={560} y={170} s={0.9} {...ART} t={t} armUp={0.8} />
        <circle cx={560} cy={150} r={20} fill="none" stroke="#F2C14E" strokeWidth={6} strokeDasharray="4 3" />
        <Chip x={500} y={330} text="NOUVEAU TRAIN DE VIE" bg="#C9A04A" color="#1A1610" size={13} />
      </g>
    </Cam>
  );
};

// EXPLICATION + FRAIS — l'avance repart vers le label ; production, clips, promo s'ajoutent
export const S2Recoup: React.FC<{ t: number; kRecup: number; kFrais?: number[] }> = ({ t, kRecup, kFrais }) => {
  const r = ease(t, kRecup - 4, kRecup + 14);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#18181E" floor="#22222A" y={320} />
      <Person x={100} y={180} s={0.9} {...ART} t={t} turn={1} />
      <Person x={540} y={180} s={0.9} {...LAB} t={t} turn={-1} />
      {!kFrais && (
        <>
          <Cheque x={interpolate(r, [0, 1], [200, 430])} y={110 - Math.sin(r * Math.PI) * 30} s={0.6} amount="500 000 €" />
          <path d="M200 200 Q320 260 440 200" stroke="#E3121B" strokeWidth={4} fill="none" strokeDasharray="10 8" strokeDashoffset={t * 2} opacity={r} />
          <Chip x={320} y={300} text="RÉCUPÉRABLE" bg="#E3121B" size={22} o={r} s={0.9 + 0.1 * r} />
          <Chip x={320} y={350} text="SUR SES REVENUS FUTURS" bg="#3A3A46" size={14} o={r} />
        </>
      )}
      {kFrais && ["PRODUCTION", "CLIPS", "PROMOTION"].map((f, i) => {
        const a = pop(t, kFrais[i] - 2, 12);
        const rec = ease(t, kFrais[3] - 2, kFrais[3] + 10);
        return (
          <g key={f} transform={`translate(320 ${90 + i * 80}) scale(${a})`}>
            <rect x={-110} y={-28} width={220} height={56} rx={8} fill="#F4EFE6" />
            <T y={8} size={20}>{f}</T>
            {i !== 1 && <g transform="translate(80 -22) rotate(-12)" opacity={rec}><rect x={-60} y={-14} width={120} height={28} rx={4} fill="none" stroke="#E3121B" strokeWidth={3} /><T y={6} size={12} fill="#E3121B">RÉCUPÉRABLE ?</T></g>}
          </g>
        );
      })}
      {kFrais && <Chip x={320} y={340} text="CERTAINS FRAIS · SELON LE CONTRAT" bg="#3A3A46" size={13} o={ease(t, kFrais[3], kFrais[3] + 10)} />}
    </Cam>
  );
};

// CALCUL + ATTENTE — 100 000 €/an remplissent le trou de 500 000 € : 5 ans
export const S2Years: React.FC<{ t: number; kRoy: number; kCinq: number; span: number }> = ({ t, kRoy, kCinq, span }) => {
  const prog = interpolate(t, [kRoy + 10, Math.max(kRoy + 40, kCinq + 20)], [0, 5], clamp);
  const yr = Math.floor(prog);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#101626" floor="#161E34" y={340} />
      <Chip x={160} y={44} text="100 000 € / AN" bg="#2E7D4F" size={20} s={pop(t, kRoy - 2)} />
      <rect x={380} y={70} width={200} height={250} rx={10} fill="#22253A" stroke="#5A6A9C" strokeWidth={3} />
      <rect x={380} y={320 - 250 * (prog / 5)} width={200} height={250 * (prog / 5)} rx={10} fill="#7B3FC4" />
      <T x={480} y={200} size={26} fill="#FFFFFF">{fmt(Math.min(500000, prog * 100000))} €</T>
      <T x={480} y={230} size={13} fill="#C9A6FF" w={800}>/ 500 000 € D'AVANCE</T>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${70 + i * 58} 230)`}>
          <rect x={-24} y={-40} width={48} height={80} rx={6} fill={i < yr ? "#2E7D4F" : "#2A2A36"} />
          <T y={8} size={16} fill="#FFFFFF">AN {i + 1}</T>
        </g>
      ))}
      <Chip x={190} y={330} text={yr >= 5 ? "5 ANS SANS NOUVELLES ROYALTIES" : "ROYALTIES → AVANCE"} bg={yr >= 5 ? "#E3121B" : "#3A3A46"} size={13} />
      {span > 0 && null}
    </Cam>
  );
};

// RETOURNEMENT — façade de millionnaire, relevé de royalties à 0 €
export const S2Facade: React.FC<{ t: number; kSans: number }> = ({ t, kSans }) => {
  const s = ease(t, kSans - 4, kSans + 12);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <rect x={-300} y={-300} width={620} height={1000} fill="#2A2414" />
      <rect x={320} y={-300} width={620} height={1000} fill="#1A1A26" />
      <line x1={320} y1={-300} x2={320} y2={700} stroke="#F4EFE6" strokeWidth={3} />
      <Beams t={t} color="#F2C14E" />
      <Person x={160} y={180} s={1.05} {...ART} t={t} armUp={0.6} />
      <circle cx={160} cy={150} r={20} fill="none" stroke="#F2C14E" strokeWidth={6} strokeDasharray="4 3" />
      <Chip x={160} y={44} text="VIE DE MILLIONNAIRE" bg="#C9A04A" color="#1A1610" size={15} />
      <g opacity={s}>
        <Card x={480} y={190} w={210} h={230}>
          <T y={-80} size={15}>RELEVÉ DE ROYALTIES</T>
          {[0, 1, 2].map((i) => <rect key={i} x={-80} y={-56 + i * 22} width={160} height={8} rx={4} fill="#CFC4B2" />)}
          <T y={40} size={44} fill="#E3121B">0 €</T>
          <T y={78} size={12} fill="#5A5248" w={800}>À VERSER POUR L'INSTANT</T>
        </Card>
      </g>
    </Cam>
  );
};

// CONCLUSION — la loupe sur les conditions du contrat
export const S2Conditions: React.FC<{ t: number; kCond: number }> = ({ t, kCond }) => {
  const c = ease(t, kCond - 6, kCond + 10);
  const lx = interpolate(t, [0, 120], [250, 380], clamp);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#141628" floor="#1C2038" y={340} />
      <Card x={320} y={190} w={300} h={280}>
        <T y={-104} size={22}>CONTRAT</T>
        {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-110} y={-80 + i * 22} width={i % 3 === 2 ? 140 : 220} height={7} rx={3} fill="#CFC4B2" />)}
      </Card>
      <g transform={`translate(${lx} 200)`}>
        <circle r={60} fill="#FFFFFF" opacity={0.25} stroke="#C9A04A" strokeWidth={8} />
        <rect x={40} y={40} width={16} height={70} rx={6} fill="#8A7040" transform="rotate(-45 48 48)" />
        <T y={8} size={17} fill="#E3121B" o={c}>CONDITIONS</T>
      </g>
      <Chip x={320} y={44} text="TOUT DÉPEND DES CONDITIONS" bg="#E3121B" size={17} o={c} />
    </Cam>
  );
};

// ───────────── VIDÉO 3 — la salle pleine ─────────────

export const S3Ticket: React.FC<{ t: number; kCombien: number }> = ({ t, kCombien }) => {
  const q = pop(t, kCombien - 2, 10);
  return (
    <Cam s={interpolate(t, [0, 120], [1.0, 1.1], clamp)} cx={320} cy={200}>
      <Room wall="#241018" floor="#301820" y={330} />
      <Beams t={t} color="#FF9CB0" />
      <g transform={`translate(220 190) rotate(${-8 + Math.sin(t / 15) * 3}) scale(${pop(t, 4)})`}>
        <path d="M-150 -70 L150 -70 L150 -20 A20 20 0 0 0 150 20 L150 70 L-150 70 L-150 20 A20 20 0 0 0 -150 -20 Z" fill="#F4EFE6" />
        <line x1={70} y1={-64} x2={70} y2={64} stroke="#CFC4B2" strokeWidth={3} strokeDasharray="6 6" />
        <T x={-40} y={-26} size={16} fill="#5A5248" w={800}>CONCERT · PLACE</T>
        <T x={-40} y={30} size={50} fill="#E3121B">100 €</T>
        <T x={110} y={8} size={22} fill="#1E1B18">N°1</T>
      </g>
      <g transform={`translate(500 170) scale(${q})`}>
        <circle r={70} fill="#7B3FC4" />
        <T y={-6} size={20} fill="#FFFFFF">POUR</T>
        <T y={20} size={20} fill="#FFFFFF">L'ARTISTE ?</T>
      </g>
    </Cam>
  );
};

export const S3Arena: React.FC<{ t: number; kBrut: number }> = ({ t, kBrut }) => {
  const n = Math.round(interpolate(t, [6, 50], [0, 10000], clamp));
  const b = ease(t, kBrut - 4, kBrut + 20);
  return (
    <Cam s={interpolate(t, [0, 200], [1.05, 0.92], clamp)} cx={320} cy={210}>
      <rect x={-300} y={-300} width={1240} height={1000} fill="#0B0B18" />
      <Beams t={t} color="#9CC2FF" />
      <rect x={220} y={150} width={200} height={14} rx={4} fill="#3A3A46" />
      <Person x={320} y={92} s={0.55} {...ART} t={t} mic />
      <Crowd t={t} y={250} n={16} scale={0.5} phones />
      <Crowd t={t + 7} y={300} n={13} scale={0.7} phones />
      <Crowd t={t + 3} y={370} n={10} scale={0.95} phones />
      <Chip x={160} y={36} text={`${fmt(n)} PERSONNES`} bg="#F4EFE6" color="#1E1B18" size={18} />
      <Chip x={470} y={36} text="× 100 €" bg="#E3121B" size={18} s={pop(t, 20)} />
      <g opacity={b} transform={`translate(320 ${210 - 10 * b})`}>
        <rect x={-170} y={-34} width={340} height={68} rx={12} fill="#2E7D4F" />
        <T y={10} size={30} fill="#FFFFFF">= {fmt(b * 1000000)} €</T>
        <T y={56} size={14} fill="#9ED9B0" w={800}>RECETTES BRUTES</T>
      </g>
    </Cam>
  );
};

// DÉPENSES — chaque poste apparaît au mot prononcé, la facture s'allonge
export const S3Costs: React.FC<{ t: number; k: number[]; items: string[]; kTax?: number }> = ({ t, k, items }) => (
  <Cam s={1.0} cx={320} cy={200}>
    <Room wall="#1C1626" floor="#1C1626" />
    <Card x={160} y={200} w={220} h={340}>
      <T y={-140} size={18}>FACTURE</T>
      <T y={-118} size={11} fill="#5A5248" w={800}>DU CONCERT</T>
    </Card>
    {items.map((it, i) => {
      const a = pop(t, k[i] - 2, 13);
      const col = i % 2;
      return (
        <g key={it} transform={`translate(${col ? 500 : 360} ${70 + Math.floor(i / 2) * 64}) scale(${a})`} opacity={a}>
          <rect x={-74} y={-22} width={148} height={44} rx={8} fill="#E3121B" />
          <T y={7} size={it.length > 11 ? 12 : 15} fill="#FFFFFF">− {it}</T>
        </g>
      );
    })}
    {items.map((_, i) => <rect key={i} x={70} y={110 + i * 24} width={180 * Math.min(1, ease(t, k[i] - 2, k[i] + 8))} height={8} rx={4} fill="#E3121B" opacity={0.7} />)}
  </Cam>
);

// CALCUL + RESTE — barre 1 M€ moins 700 000 € = 300 000 € à répartir
export const S3Waterfall: React.FC<{ t: number; k700: number; k300: number }> = ({ t, k700, k300 }) => {
  const d = ease(t, k700 - 2, k700 + 20);
  const r = ease(t, k300 - 2, k300 + 12);
  const H = 260;
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#101626" floor="#101626" />
      <rect x={90} y={340 - H} width={110} height={H} rx={8} fill="#2E7D4F" />
      <T x={145} y={364} size={14} fill="#F4EFE6">RECETTES</T>
      <T x={145} y={340 - H - 10} size={16} fill="#9ED9B0">1 000 000 €</T>
      <rect x={260} y={340 - H} width={110} height={H * 0.7 * d} rx={8} fill="#E3121B" />
      <T x={315} y={364} size={14} fill="#F4EFE6" o={d}>DÉPENSES</T>
      <T x={315} y={340 - H + H * 0.7 * d + 22} size={16} fill="#FFFFFF" o={d}>− 700 000 €</T>
      <rect x={430} y={340 - H * 0.3 * r} width={110} height={H * 0.3 * r} rx={8} fill="#C9A04A" />
      <T x={485} y={364} size={14} fill="#F4EFE6" o={r}>RESTE</T>
      <T x={485} y={340 - H * 0.3 * r - 12} size={18} fill="#F2C14E" o={r}>300 000 €</T>
      <Chip x={320} y={40} text="HYPOTHÈSE" bg="#3A3A46" size={16} s={pop(t, 4)} />
    </Cam>
  );
};

// RÉPARTITION — 300 000 € partagés entre partenaires ; ≠ cachet
export const S3Partners: React.FC<{ t: number; kCachet: number }> = ({ t, kCachet }) => {
  const c = ease(t, kCachet - 4, kCachet + 10);
  const who = [
    { l: "PRODUCTEUR DU SPECTACLE", x: 110, p: LAB },
    { l: "TOURNEUR", x: 320, p: INV },
    { l: "ARTISTE", x: 530, p: ART },
  ];
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#1C1A10" floor="#28241A" y={320} />
      <g transform="translate(320 70)"><rect x={-90} y={-28} width={180} height={56} rx={10} fill="#C9A04A" /><T y={9} size={24} fill="#1A1610">300 000 €</T></g>
      {who.map((w, i) => (
        <g key={w.l}>
          <path d={`M320 100 L${w.x} 150`} stroke="#F2C14E" strokeWidth={3} strokeDasharray="8 6" strokeDashoffset={-t * 2} />
          <Person x={w.x} y={220} s={0.75} {...w.p} t={t + i * 5} />
          <Chip x={w.x} y={340} text={w.l} bg="#3A3A46" size={w.l.length > 12 ? 11 : 14} />
        </g>
      ))}
      <g opacity={c} transform="translate(530 140) rotate(-8)">
        <rect x={-80} y={-22} width={160} height={44} rx={8} fill="#E3121B" />
        <T y={8} size={18} fill="#FFFFFF">≠ CACHET</T>
      </g>
      <Chip x={320} y={140} text="SELON LES ACCORDS" bg="#3A4570" size={13} o={ease(t, 6, 16)} />
    </Cam>
  );
};

// RETOURNEMENT + CONCLUSION — « COMPLET » ≠ « RENTABLE »
export const S3FullNotProfit: React.FC<{ t: number; kRent: number }> = ({ t, kRent }) => {
  const r = ease(t, kRent - 4, kRent + 10);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <rect x={-300} y={-300} width={1240} height={1000} fill="#0B0B18" />
      <Crowd t={t} y={330} n={12} scale={0.8} phones />
      <g transform={`translate(170 130) rotate(-6) scale(${pop(t, 4)})`}>
        <rect x={-130} y={-40} width={260} height={80} rx={10} fill="none" stroke="#2E7D4F" strokeWidth={8} />
        <T y={16} size={44} fill="#2E7D4F">COMPLET</T>
      </g>
      <T x={318} y={150} size={60} fill="#F4EFE6" o={r}>≠</T>
      <g transform={`translate(462 150) rotate(6) scale(${r})`}>
        <rect x={-120} y={-40} width={240} height={80} rx={10} fill="none" stroke="#E3121B" strokeWidth={8} />
        <T y={16} size={36} fill="#E3121B">RENTABLE</T>
      </g>
    </Cam>
  );
};

// ───────────── VIDÉO 4 — le tube qui rapporte pendant 30 ans ─────────────

export const S4Cassette: React.FC<{ t: number }> = ({ t }) => {
  const yrs = Math.round(interpolate(t, [10, 60], [0, 30], clamp));
  return (
    <Cam s={interpolate(t, [0, 150], [1.0, 1.12], clamp)} cx={320} cy={200}>
      <Room wall="#241C10" floor="#302618" y={330} />
      <Beams t={t} color="#FFD58A" />
      <g transform={`translate(240 190) rotate(-6) scale(${pop(t, 4)})`}>
        <rect x={-150} y={-90} width={300} height={180} rx={12} fill="#2A2A30" />
        <rect x={-126} y={-70} width={252} height={70} rx={6} fill="#F4EFE6" />
        <T y={-26} size={26} fill="#E3121B">TUBE · 1990</T>
        <circle cx={-60} cy={40} r={26} fill="#F4EFE6" /><circle cx={60} cy={40} r={26} fill="#F4EFE6" />
        {[-60, 60].map((x) => <g key={x} transform={`translate(${x} 40) rotate(${t * 6})`}>{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-3} y={-20} width={6} height={10} fill="#2A2A30" transform={`rotate(${i * 60})`} />)}</g>)}
      </g>
      <g transform="translate(500 180)">
        <T y={0} size={80} fill="#F2C14E">{yrs}</T>
        <T y={36} size={24} fill="#F4EFE6">ANS PLUS TARD</T>
      </g>
      {[0, 1, 2].map((i) => <Coin key={i} x={460 + i * 40} y={280 - ((t + i * 15) % 45)} o={1 - ((t + i * 15) % 45) / 45} />)}
    </Cam>
  );
};

// SITUATION — frise 1990 → aujourd'hui : radio, films, plateformes
export const S4Timeline: React.FC<{ t: number; k: number[] }> = ({ t, k }) => {
  const prog = ease(t, 6, k[0]);
  const uses = ["RADIO", "FILMS", "PLATEFORMES"];
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#141628" floor="#141628" />
      <line x1={60} y1={210} x2={580} y2={210} stroke="#3A4570" strokeWidth={8} strokeLinecap="round" />
      <line x1={60} y1={210} x2={60 + 520 * prog} y2={210} stroke="#C9A04A" strokeWidth={8} strokeLinecap="round" />
      <circle cx={60} cy={210} r={14} fill="#C9A04A" />
      <T x={60} y={256} size={20} fill="#F2C14E">1990</T>
      <T x={580} y={256} size={18} fill="#F4EFE6" o={prog}>AUJOURD'HUI</T>
      <circle cx={60 + 520 * prog} cy={210} r={12} fill="#F4EFE6" />
      {uses.map((u, i) => {
        const a = pop(t, k[i] - 2, 11);
        return (
          <g key={u} transform={`translate(${300 + i * 110} 120) scale(${a})`}>
            <rect x={-52} y={-30} width={104} height={60} rx={10} fill="#F4EFE6" />
            <T y={6} size={u.length > 6 ? 13 : 17}>{u}</T>
          </g>
        );
      })}
      <Disc x={150} y={110} r={50} t={t} c="#C9A04A" />
    </Cam>
  );
};

// EXPLICATION — composition (partition) / enregistrement (onde)
export const S4TwoRights: React.FC<{ t: number; kComp: number; kEnr: number }> = ({ t, kComp, kEnr }) => {
  const a = ease(t, kComp - 4, kComp + 10);
  const b = ease(t, kEnr - 4, kEnr + 10);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <rect x={-300} y={-300} width={620} height={1000} fill="#2A1E14" />
      <rect x={320} y={-300} width={620} height={1000} fill="#14202A" />
      <line x1={320} y1={-300} x2={320} y2={700} stroke="#F2C14E" strokeWidth={3} />
      <g opacity={a}>
        <Card x={160} y={200} w={150} h={190} r={-4}>
          {[0, 1, 2, 3].map((i) => <g key={i}>{[0, 1, 2, 3, 4].map((l) => <line key={l} x1={-58} x2={58} y1={-70 + i * 40 + l * 5} y2={-70 + i * 40 + l * 5} stroke="#B8AC98" strokeWidth={1} />)}<circle cx={-30 + i * 14} cy={-62 + i * 40} r={5} fill="#1E1B18" /><circle cx={20 - i * 8} cy={-58 + i * 40} r={5} fill="#1E1B18" /></g>)}
        </Card>
        <Chip x={160} y={44} text="COMPOSITION" bg="#E07A2E" size={20} />
      </g>
      <g opacity={b}>
        {Array.from({ length: 22 }).map((_, i) => {
          const h = (Math.sin(i * 0.9 + t / 4) * 0.5 + 0.5) * (0.4 + 0.6 * Math.abs(Math.sin(i * 0.37))) * 60;
          return <rect key={i} x={380 + i * 10} y={200 - h} width={6} height={2 * h} rx={2} fill="#9CC2FF" />;
        })}
        <Chip x={480} y={44} text="ENREGISTREMENT" bg="#2E7D4F" size={18} />
      </g>
    </Cam>
  );
};

// AYANTS DROIT — auteurs, compositeurs, interprètes, producteurs
export const S4Holders: React.FC<{ t: number; k: number[] }> = ({ t, k }) => {
  const ppl = [
    { l: "AUTEURS", p: { shirt: "#E07A2E", skin: "#7A4A2E" } },
    { l: "COMPOSITEURS", p: { shirt: "#1F8A8A", skin: "#5E3A24" } },
    { l: "INTERPRÈTES", p: ART },
    { l: "PRODUCTEURS", p: { shirt: "#2E7D4F", skin: "#6B3E26" } },
  ];
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#141A2A" floor="#1C2438" y={310} />
      {ppl.map((x, i) => {
        const a = pop(t, k[i] - 2, 11);
        return (
          <g key={x.l} opacity={a} transform={`translate(0 ${30 * (1 - a)})`}>
            <Person x={90 + i * 153} y={190} s={0.85} {...x.p} t={t + i * 4} />
            <Chip x={90 + i * 153} y={330} text={x.l} bg="#3A3A46" size={13} />
            <Coin x={90 + i * 153} y={70 - Math.abs(Math.sin(t / 10 + i)) * 10} r={14} />
          </g>
        );
      })}
      <Chip x={320} y={30} text="SELON LES UTILISATIONS ET LES CONTRATS" bg="#3A4570" size={12} o={ease(t, 4, 14)} />
    </Cam>
  );
};

// USAGES — film, publicité, réseaux (nouvelle génération)
export const S4Uses: React.FC<{ t: number; k: number[] }> = ({ t, k }) => {
  const f = pop(t, k[0] - 2);
  const p = pop(t, k[1] - 2);
  const s = pop(t, k[2] - 2);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#1A1430" floor="#241C40" y={320} />
      <g transform={`translate(120 170) scale(${f})`}>
        <rect x={-80} y={-40} width={160} height={110} rx={6} fill="#16161C" />
        <path d="M-80 -40 L80 -40 L80 -70 L-80 -70 Z" fill="#F4EFE6" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-70 + i * 40} -70 L${-50 + i * 40} -40`} stroke="#16161C" strokeWidth={10} />)}
        <T y={24} size={22} fill="#F4EFE6">FILM</T>
      </g>
      <g transform={`translate(320 170) scale(${p})`}>
        <rect x={-80} y={-60} width={160} height={110} rx={8} fill="#0B0B10" stroke="#3A3A46" strokeWidth={4} />
        <T y={0} size={22} fill="#F2C14E">PUB</T>
        <rect x={-20} y={50} width={40} height={20} fill="#3A3A46" />
      </g>
      <g transform={`translate(520 170) scale(${s})`}>
        <rect x={-52} y={-90} width={104} height={180} rx={14} fill="#0B0B10" stroke="#3A3A46" strokeWidth={4} />
        <rect x={-42} y={-76} width={84} height={152} rx={6} fill="#241C40" />
        <T y={-10} size={30} fill="#FF4F7A">♥</T>
        <T y={30} size={14} fill="#FFFFFF">RÉSEAUX</T>
      </g>
      <Chip x={520} y={330} text="NOUVELLE GÉNÉRATION" bg="#7B3FC4" size={13} o={s} />
    </Cam>
  );
};

// REVENUS — chaque utilisation envoie des pièces vers les détenteurs des droits
export const S4Flow: React.FC<{ t: number }> = ({ t }) => (
  <Cam s={1.0} cx={320} cy={200}>
    <Room wall="#14261C" floor="#1C3226" y={320} />
    {["FILM", "PUB", "RÉSEAUX"].map((l, i) => (
      <g key={l}>
        <Chip x={100} y={90 + i * 90} text={l} bg="#F4EFE6" color="#1E1B18" size={16} />
        {[0, 1].map((j) => {
          const p = ((t + i * 10 + j * 20) % 40) / 40;
          return <Coin key={j} x={interpolate(p, [0, 1], [160, 430])} y={interpolate(p, [0, 1], [90 + i * 90, 200])} />;
        })}
      </g>
    ))}
    <g transform="translate(520 200)">
      <rect x={-90} y={-70} width={180} height={140} rx={12} fill="#2E7D4F" />
      <T y={-8} size={18} fill="#FFFFFF">DÉTENTEURS</T>
      <T y={18} size={18} fill="#FFFFFF">DES DROITS</T>
    </g>
    <Chip x={520} y={330} text="NOUVEAUX REVENUS" bg="#C9A04A" color="#1A1610" size={15} o={ease(t, 10, 20)} />
  </Cam>
);

// PATRIMOINE — trois générations, la chanson passe de main en main
export const S4Heritage: React.FC<{ t: number; kPat: number }> = ({ t, kPat }) => {
  const g = ease(t, kPat - 4, kPat + 20);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#241C10" floor="#302618" y={310} />
      <Chip x={320} y={40} text="QUELQUES HEURES DE STUDIO" bg="#3A3A46" size={15} s={pop(t, 4)} />
      {[OLD, ART, { shirt: "#1F8A8A", skin: "#6B3E26" }].map((p, i) => (
        <g key={i} opacity={i === 0 ? 1 : ease(t, kPat + i * 8, kPat + 12 + i * 8)}>
          <Person x={120 + i * 200} y={200} s={1.0 - i * 0.12} {...p} t={t + i * 6} />
          {i < 2 && <path d={`M${170 + i * 200} 160 L${270 + i * 200} 160`} stroke="#F2C14E" strokeWidth={4} strokeDasharray="8 6" strokeDashoffset={-t * 2} opacity={g} />}
        </g>
      ))}
      <Disc x={320} y={110} r={30} t={t} c="#C9A04A" />
      <Chip x={320} y={350} text="UN PATRIMOINE SUR PLUSIEURS GÉNÉRATIONS" bg="#C9A04A" color="#1A1610" size={12} o={g} />
    </Cam>
  );
};

// CONDITION — la clé « les bons droits » ouvre le coffre
export const S4Key: React.FC<{ t: number }> = ({ t }) => {
  const turn = ease(t, 10, 40);
  return (
    <Cam s={interpolate(t, [0, 90], [1.0, 1.15], clamp)} cx={320} cy={200}>
      <Room wall="#0E1220" floor="#151B30" y={330} />
      <Beams t={t} color="#F2C14E" />
      <rect x={380} y={90} width={200} height={200} rx={14} fill="#2A3352" stroke="#C9A04A" strokeWidth={5} />
      <circle cx={480} cy={190} r={40} fill="#1C2236" stroke="#C9A04A" strokeWidth={5} />
      <g transform={`translate(${interpolate(turn, [0, 0.5], [180, 430], clamp)} 190) rotate(${interpolate(turn, [0.5, 1], [0, 90], clamp)})`}>
        <circle cx={-90} cy={0} r={30} fill="none" stroke="#F2C14E" strokeWidth={12} />
        <rect x={-60} y={-6} width={110} height={12} fill="#F2C14E" />
        <rect x={30} y={6} width={10} height={18} fill="#F2C14E" /><rect x={10} y={6} width={10} height={14} fill="#F2C14E" />
      </g>
      <Chip x={240} y={330} text="LES BONS DROITS" bg="#C9A04A" color="#1A1610" size={22} o={ease(t, 4, 14)} />
    </Cam>
  );
};

// ───────────── VIDÉO 5 — vendre son catalogue ─────────────

export const S5Shelf: React.FC<{ t: number; kVendre?: number; income?: boolean }> = ({ t, kVendre = 9999, income }) => {
  const v = pop(t, kVendre - 2, 10);
  return (
    <Cam s={interpolate(t, [0, 150], [1.05, 0.98], clamp)} cx={320} cy={200}>
      <Room wall="#1A1430" floor="#241C40" y={320} />
      <rect x={60} y={90} width={360} height={14} fill="#6E4B32" />
      <rect x={60} y={220} width={360} height={14} fill="#6E4B32" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = pop(t, 4 + i * 2, 13);
        return <g key={i} transform={`translate(${90 + (i % 6) * 58} ${(i < 6 ? 46 : 176) + 20 * (1 - a)}) scale(${a})`}><rect x={-26} y={-40} width={52} height={80} rx={3} fill={["#7B3FC4", "#C9A04A", "#1F8A8A", "#E3121B"][i % 4]} /><circle cx={0} cy={0} r={14} fill="#111116" /></g>;
      })}
      <Chip x={240} y={290} text="CATALOGUE (EXEMPLE)" bg="#7B3FC4" size={16} />
      {income && (
        <g opacity={ease(t, 20, 34)}>
          <Card x={530} y={170} w={190} h={120}>
            <T y={-12} size={34} fill="#2E7D4F">1 M€</T>
            <T y={22} size={16} fill="#5A5248" w={800}>PAR AN</T>
          </Card>
          {[0, 1, 2].map((i) => <Coin key={i} x={480 + i * 50} y={270 - ((t + i * 12) % 40)} o={1 - ((t + i * 12) % 40) / 40} />)}
        </g>
      )}
      {!income && (
        <g transform={`translate(505 170) scale(${v})`}>
          <rect x={-90} y={-46} width={180} height={92} rx={12} fill="#E3121B" />
          <T y={-6} size={22} fill="#FFFFFF">VENDRE</T>
          <T y={24} size={22} fill="#FFFFFF">SES TUBES ?</T>
        </g>
      )}
    </Cam>
  );
};

export const S5Offer: React.FC<{ t: number; k20: number }> = ({ t, k20 }) => {
  const o = pop(t, k20 - 2);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#18181E" floor="#22222A" y={300} />
      <Person x={120} y={170} s={1.0} {...ART} t={t} turn={1} />
      <Person x={520} y={170} s={1.0} {...INV} t={t} turn={-1} armUp={0.4 * o} />
      <Chip x={480} y={44} text="ENTREPRISE (FICTIVE)" bg="#1F2340" size={14} s={pop(t, 4)} />
      <g transform={`translate(${interpolate(o, [0, 1], [500, 330])} 230) scale(${0.6 + 0.4 * o})`} opacity={o}>
        <rect x={-80} y={-50} width={160} height={100} rx={10} fill="#2A2A30" stroke="#8A8A9C" strokeWidth={3} />
        <rect x={-24} y={-64} width={48} height={18} rx={6} fill="none" stroke="#8A8A9C" strokeWidth={5} />
        <T y={12} size={30} fill="#F2C14E">20 M€</T>
      </g>
      <Chip x={320} y={350} text="POUR CERTAINS DE SES DROITS" bg="#3A4570" size={14} o={o} />
    </Cam>
  );
};

// EXPLICATION + SOURCES — on achète des revenus futurs : années à venir, streaming / radio / pubs / films
export const S5Future: React.FC<{ t: number; kFutur: number; k?: number[] }> = ({ t, kFutur, k }) => {
  const f = ease(t, kFutur - 4, kFutur + 16);
  const src = ["STREAMING", "RADIO", "PUBS", "FILMS"];
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#101626" floor="#101626" />
      <line x1={60} y1={300} x2={60 + 520 * f} y2={300} stroke="#C9A04A" strokeWidth={6} />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} opacity={ease(t, kFutur + i * 4, kFutur + 8 + i * 4)}>
          <circle cx={100 + i * 110} cy={300} r={10} fill="#F2C14E" />
          <T x={100 + i * 110} y={336} size={14} fill="#F4EFE6">AN +{i + 1}</T>
          <Coin x={100 + i * 110} y={260 - Math.abs(Math.sin(t / 8 + i)) * 10} r={14} />
        </g>
      ))}
      {!k && <Chip x={320} y={70} text="DES REVENUS FUTURS" bg="#2E7D4F" size={22} s={pop(t, 4)} />}
      {k && src.map((s, i) => {
        const a = pop(t, k[i] - 2, 11);
        return <Chip key={s} x={110 + i * 140} y={120} text={s} bg="#F4EFE6" color="#1E1B18" size={15} s={a} o={a} />;
      })}
    </Cam>
  );
};

// RÉVÉLATION — l'artiste encaisse tout de suite, l'investisseur récupère année après année
export const S5Deal: React.FC<{ t: number; kInv: number }> = ({ t, kInv }) => {
  const i = ease(t, kInv - 4, kInv + 40);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <rect x={-300} y={-300} width={620} height={1000} fill="#1A1430" />
      <rect x={320} y={-300} width={620} height={1000} fill="#141628" />
      <line x1={320} y1={-300} x2={320} y2={700} stroke="#F4EFE6" strokeWidth={3} />
      <Person x={160} y={190} s={1.0} {...ART} t={t} armUp={0.8} />
      <Pile x={160} y={330} n={6} t={t} />
      <Chip x={160} y={44} text="TOUT DE SUITE" bg="#7B3FC4" size={18} s={pop(t, 4)} />
      <g opacity={ease(t, kInv - 6, kInv)}>
        <Person x={420} y={190} s={0.9} {...INV} t={t} />
        <rect x={480} y={90} width={40} height={220} rx={8} fill="#22253A" />
        <rect x={480} y={310 - 220 * i} width={40} height={220 * i} rx={8} fill="#2E7D4F" />
        <T x={500} y={80} size={14} fill="#9ED9B0">20 M€</T>
        <Chip x={480} y={44} text="AU FIL DES ANNÉES" bg="#1F2340" size={16} />
      </g>
    </Cam>
  );
};

// RISQUE — la courbe de popularité baisse, l'investisseur peut perdre
export const S5Risk: React.FC<{ t: number; kPerdre: number }> = ({ t, kPerdre }) => {
  const d = ease(t, 6, 60);
  const pts = Array.from({ length: 30 }).map((_, i) => {
    const x = 70 + i * 17;
    const y = 90 + (i / 29) * 180 * d + Math.sin(i * 1.3) * 10;
    return `${x},${y}`;
  }).join(" ");
  const p = ease(t, kPerdre - 4, kPerdre + 10);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#241018" floor="#241018" />
      <line x1={60} y1={300} x2={590} y2={300} stroke="#5A4048" strokeWidth={3} />
      <line x1={60} y1={60} x2={60} y2={300} stroke="#5A4048" strokeWidth={3} />
      <polyline points={pts} fill="none" stroke="#E3121B" strokeWidth={6} strokeLinejoin="round" />
      <T x={70} y={50} size={16} fill="#F4EFE6" anchor="start">POPULARITÉ</T>
      <g opacity={p}>
        <Person x={500} y={150} s={0.7} {...INV} t={t} />
        <Chip x={480} y={340} text="PEUT PERDRE DE L'ARGENT" bg="#E3121B" size={15} />
      </g>
    </Cam>
  );
};

// ACTIF — le disque se transforme en lingot
export const S5Asset: React.FC<{ t: number; kActif: number }> = ({ t, kActif }) => {
  const m = ease(t, kActif - 6, kActif + 14);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#141628" floor="#1C2038" y={330} />
      <Beams t={t} color="#FFD58A" />
      <g opacity={1 - m}><Disc x={320} y={190} r={100} t={t} /><Chip x={320} y={40} text="ŒUVRE ARTISTIQUE" bg="#7B3FC4" size={18} /></g>
      <g opacity={m} transform={`translate(320 200) scale(${0.6 + 0.4 * m})`}>
        <path d="M-120 40 L-80 -40 L80 -40 L120 40 Z" fill="#E2B54A" stroke="#B88A2A" strokeWidth={4} />
        <path d="M-80 -40 L-60 -60 L60 -60 L80 -40 Z" fill="#F2D27A" />
        <T y={16} size={26} fill="#6A4A10">ACTIF</T>
      </g>
      <Chip x={320} y={340} text="UN ACTIF ÉCONOMIQUE" bg="#C9A04A" color="#1A1610" size={18} o={m} />
    </Cam>
  );
};

// TRÉSOR — célébrité (projecteur) contre catalogue (coffre)
export const S5Treasure: React.FC<{ t: number; kCat: number }> = ({ t, kCat }) => {
  const c = ease(t, kCat - 4, kCat + 12);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#0E1220" floor="#151B30" y={320} />
      <g opacity={1 - 0.6 * c}>
        <path d="M160 -10 L80 320 L240 320 Z" fill="#FFF6D8" opacity={0.15} />
        <Person x={160} y={200} s={0.9} {...ART} t={t} armUp={0.7} />
        <Chip x={160} y={40} text="CÉLÉBRITÉ" bg="#3A3A46" size={18} />
      </g>
      <g transform={`translate(480 230) scale(${0.8 + 0.2 * c})`}>
        <rect x={-100} y={-40} width={200} height={100} rx={10} fill="#8A5A2A" stroke="#C9A04A" strokeWidth={5} />
        <path d={`M-100 -40 Q0 ${-110 - 20 * c} 100 -40`} fill="#A86A30" stroke="#C9A04A" strokeWidth={5} transform={`rotate(${-20 * c} -100 -40)`} />
        {[0, 1, 2, 3].map((i) => <Disc key={i} x={-60 + i * 40} y={-40} r={18} t={t} spin={false} c={["#7B3FC4", "#C9A04A", "#1F8A8A", "#E3121B"][i]} />)}
      </g>
      <Chip x={480} y={40} text="CATALOGUE" bg="#C9A04A" color="#1A1610" size={20} o={c} s={0.9 + 0.1 * c} />
      {rnd(1) > 2 && null}
    </Cam>
  );
};
