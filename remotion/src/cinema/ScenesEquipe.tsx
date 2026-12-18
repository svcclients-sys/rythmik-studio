import React from "react";
import { interpolate, spring } from "remotion";
import { Beams, Cam, Chip, FONT, Money, Person, clamp, ease } from "./Scenes";

// Scènes du sujet « Qui travaille autour d'un rappeur ? ». Nova (violet) = rappeur imaginaire,
// Momo (costume marine) = son manager. Équipe : beatmaker, ingé son, attaché de presse, label, booker.
const NOVA = { shirt: "#7B3FC4", skin: "#6B3E26" } as const;
const MOMO = { shirt: "#1F2340", skin: "#8C5A3A", suit: true } as const;
const BEAT = { shirt: "#D32A22", cap: true } as const;
const INGE = { shirt: "#1F8A8A", skin: "#5E3A24" } as const;
const PRESSE = { shirt: "#E07A2E", skin: "#7A4A2E" } as const;
const LABEL = { shirt: "#2A2A30", skin: "#8C5A3A", suit: true } as const;
const BOOK = { shirt: "#C9A04A", skin: "#5E3A24" } as const;
const FIX = "#2E7D4F"; // payé pour son travail
const PCT = "#C9A04A"; // payé au pourcentage
const pop = (t: number, at: number, d = 12) => spring({ frame: t - at, fps: 30, config: { damping: d } });

const Room: React.FC<{ wall: string; floor: string; y?: number }> = ({ wall, floor, y = 290 }) => (
  <g>
    <rect x={-300} y={-300} width={1240} height={1000} fill={wall} />
    <rect x={-300} y={y} width={1240} height={500} fill={floor} />
  </g>
);

const PieBit: React.FC<{ x: number; y: number; r: number; share: number; c: string; bg?: string }> = ({ x, y, r, share, c, bg = "#2A3352" }) => {
  const a = Math.max(0.001, Math.min(0.999, share)) * Math.PI * 2;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={bg} />
      <path d={`M${x} ${y} L${x} ${y - r} A${r} ${r} 0 ${a > Math.PI ? 1 : 0} 1 ${x + r * Math.sin(a)} ${y - r * Math.cos(a)} Z`} fill={c} />
      <circle cx={x} cy={y} r={r} fill="none" stroke="#F4EFE6" strokeWidth={3} />
    </g>
  );
};

// HOOK — Nova au centre, l'équipe apparaît autour de lui
export const SCrew: React.FC<{ t: number }> = ({ t }) => {
  const crew = [MOMO, BEAT, INGE, PRESSE, LABEL, BOOK];
  return (
    <Cam s={interpolate(t, [0, 120], [1.15, 1.0], clamp)} cx={320} cy={200}>
      <Room wall="#141628" floor="#1C2038" y={320} />
      <Beams t={t} color="#C9A6FF" />
      {crew.map((p, i) => {
        const a = pop(t, 10 + i * 6, 12);
        const x = [60, 160, 480, 580, 110, 530][i];
        const y = [200, 150, 150, 200, 290, 290][i];
        return <g key={i} opacity={a} transform={`translate(0 ${30 * (1 - a)})`}><Person x={x} y={y} s={0.62} {...p} t={t + i * 3} turn={x < 320 ? 1 : -1} /></g>;
      })}
      <Person x={320} y={190} s={1.0} {...NOVA} t={t} mic />
    </Cam>
  );
};

// INTRO — Nova et Momo ; Momo « monte l'équipe » : des cases se remplissent
export const SNovaMomo: React.FC<{ t: number; kMomo: number; kTeam: number }> = ({ t, kMomo, kTeam }) => (
  <Cam s={1.0} cx={320} cy={200}>
    <Room wall="#1A1430" floor="#241C40" />
    <Person x={130} y={180} s={1.0} {...NOVA} t={t} turn={1} />
    <Chip x={130} y={44} text="NOVA (FICTIF)" bg="#7B3FC4" size={18} s={pop(t, 4)} />
    <g opacity={ease(t, kMomo - 4, kMomo + 6)}>
      <Person x={300} y={180} s={1.0} {...MOMO} t={t} armUp={ease(t, kTeam, kTeam + 10) * 0.7} />
      <Chip x={300} y={44} text="MOMO · MANAGER" bg="#1F2340" size={16} />
    </g>
    {[0, 1, 2, 3, 4].map((i) => {
      const a = pop(t, kTeam + i * 5, 12);
      return (
        <g key={i} transform={`translate(${470 + (i % 2) * 80} ${80 + i * 58}) scale(${a})`}>
          <rect x={-34} y={-24} width={68} height={48} rx={8} fill="#2A3352" stroke="#8A9AC8" strokeWidth={2} />
          <circle cx={0} cy={-4} r={9} fill="#8A9AC8" />
          <path d="M-14 18 Q0 4 14 18" fill="#8A9AC8" />
        </g>
      );
    })}
  </Cam>
);

// DEUX FAÇONS — à gauche « pour son travail » (facture), à droite « au pourcentage »
export const STwoWays: React.FC<{ t: number; kWork: number; kPct: number }> = ({ t, kWork, kPct }) => {
  const a = pop(t, kWork - 2);
  const b = pop(t, kPct - 2);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <rect x={-300} y={-300} width={620} height={1000} fill="#14261C" />
      <rect x={320} y={-300} width={620} height={1000} fill="#2A2414" />
      <line x1={320} y1={-300} x2={320} y2={700} stroke="#F4EFE6" strokeWidth={3} />
      <g transform={`translate(160 190) scale(${a})`}>
        <rect x={-70} y={-90} width={140} height={180} rx={6} fill="#F4EFE6" />
        <text x={0} y={-56} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={18} fill="#1E1B18">FACTURE</text>
        {[0, 1, 2].map((i) => <rect key={i} x={-50} y={-34 + i * 22} width={100} height={8} rx={4} fill="#CFC4B2" />)}
        <text x={0} y={66} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill={FIX}>€</text>
      </g>
      <Chip x={160} y={44} text="POUR SON TRAVAIL" bg={FIX} size={18} o={a} />
      <g transform={`translate(480 190) scale(${b})`}>
        <PieBit x={0} y={0} r={80} share={0.15} c={PCT} />
        <text x={0} y={14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill="#FFFFFF">%</text>
      </g>
      <Chip x={480} y={44} text="AU POURCENTAGE" bg={PCT} color="#1A1610" size={18} o={b} />
    </Cam>
  );
};

// BEATMAKER — location (quelques dizaines d'€) ou exclusivité (jusqu'à plusieurs milliers)
export const SBeatSale: React.FC<{ t: number; kLoc: number; kExclu: number }> = ({ t, kLoc, kExclu }) => {
  const tag = (x: number, y: number, k: number, top: string, price: string, c: string, rot: number) => {
    const a = pop(t, k - 2, 11);
    return (
      <g transform={`translate(${x} ${y + 30 * (1 - a)}) rotate(${rot})`} opacity={a}>
        <rect x={-118} y={-50} width={236} height={100} rx={10} fill="#F4EFE6" />
        <circle cx={-102} cy={0} r={6} fill="#141628" />
        <text x={8} y={-14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={18} fill={c}>{top}</text>
        <text x={8} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={14} fill="#1E1B18">{price}</text>
      </g>
    );
  };
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#241418" floor="#30202A" y={320} />
      <Person x={120} y={180} s={1.0} {...BEAT} t={t} turn={1} />
      <rect x={60} y={246} width={120} height={40} rx={4} fill="#16161C" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={70 + i * 27} y={254} width={22} height={22} rx={3} fill={Math.floor(t / 5) % 4 === i ? "#E3121B" : "#3A3A46"} />)}
      <Chip x={120} y={44} text="BEATMAKER" bg="#D32A22" size={18} s={pop(t, 4)} />
      {tag(420, 105, kLoc, "LOCATION", "QUELQUES DIZAINES D'€", "#1F8A8A", -4)}
      {tag(440, 225, kExclu, "EXCLUSIVITÉ", "JUSQU'À DES MILLIERS", "#D32A22", 5)}
      <Chip x={430} y={340} text="PAYÉ POUR SON TRAVAIL" bg={FIX} size={15} o={ease(t, kExclu + 10, kExclu + 20)} />
    </Cam>
  );
};

// INGÉ SON — cabine vitrée avec Nova, console, « au titre » / « à la journée »
export const SEngineer: React.FC<{ t: number; kTitre: number; kJour: number }> = ({ t, kTitre, kJour }) => (
  <Cam s={1.0} cx={320} cy={200}>
    <Room wall="#14202A" floor="#1C2C36" y={300} />
    <rect x={330} y={40} width={260} height={220} rx={8} fill="#0E1620" stroke="#5A6A7C" strokeWidth={6} />
    <rect x={340} y={50} width={240} height={200} fill="#9CC2FF" opacity={0.08} />
    <Person x={460} y={170} s={0.85} {...NOVA} t={t} mic />
    <Person x={150} y={170} s={1.0} {...INGE} t={t} turn={1} />
    <rect x={60} y={238} width={230} height={56} rx={6} fill="#22252E" />
    {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={72 + i * 24} y={248 + Math.abs(Math.sin(t / 6 + i)) * 26} width={12} height={8} rx={2} fill="#F2C14E" />)}
    <Chip x={150} y={44} text="INGÉ SON" bg="#1F8A8A" size={18} s={pop(t, 4)} />
    <Chip x={380} y={340} text="AU TITRE" bg={FIX} size={18} s={pop(t, kTitre - 2)} o={ease(t, kTitre - 4, kTitre)} />
    <Chip x={540} y={340} text="À LA JOURNÉE" bg={FIX} size={18} s={pop(t, kJour - 2)} o={ease(t, kJour - 4, kJour)} />
  </Cam>
);

// ATTACHÉ DE PRESSE — au téléphone ; journal, radio, écran affichent NOVA ; « forfait »
export const SPress: React.FC<{ t: number; kForfait: number }> = ({ t, kForfait }) => {
  const media = ["JOURNAL", "RADIO", "TV"];
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#2A1E14" floor="#362818" y={310} />
      <Person x={120} y={180} s={1.0} {...PRESSE} t={t} turn={1} armUp={0.55} />
      <rect x={130} y={92} width={16} height={30} rx={4} fill="#16161C" />
      <Chip x={120} y={44} text="ATTACHÉ DE PRESSE" bg="#E07A2E" size={16} s={pop(t, 4)} />
      {media.map((m, i) => {
        const a = pop(t, 10 + i * 10, 11);
        return (
          <g key={m} transform={`translate(${420 + (i % 2) * 80} ${80 + i * 90}) scale(${a})`}>
            <rect x={-90} y={-36} width={180} height={72} rx={8} fill="#F4EFE6" />
            <text x={0} y={-8} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={13} fill="#5A5248">{m}</text>
            <text x={0} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill="#7B3FC4">NOVA</text>
          </g>
        );
      })}
      <Chip x={160} y={350} text="SOUVENT UN FORFAIT" bg={FIX} size={18} o={ease(t, kForfait - 6, kForfait + 4)} />
    </Cam>
  );
};

// PAYÉS QUOI QU'IL ARRIVE — le son marche ou pas (✓ / ✗), les trois sont payés
export const SFixed: React.FC<{ t: number; kOuPas: number }> = ({ t, kOuPas }) => {
  const flop = t > kOuPas;
  const who = [BEAT, INGE, PRESSE];
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#14261C" floor="#1C3226" y={310} />
      <g transform="translate(320 60)">
        <rect x={-110} y={-30} width={220} height={60} rx={30} fill={flop ? "#5A1A1A" : "#1C4A2E"} />
        <text x={0} y={12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill="#FFFFFF">{flop ? "LE SON FLOPE ✗" : "LE SON CARTONNE ✓"}</text>
      </g>
      {who.map((p, i) => (
        <g key={i}>
          <Person x={140 + i * 180} y={200} s={0.85} {...p} t={t + i * 4} />
          {(() => {
            const q = ((t + i * 9) % 30) / 30;
            return <Money x={140 + i * 180 + 40} y={90 + q * 110} w={50} label="€" rot={-10 + q * 20} />;
          })()}
        </g>
      ))}
      <Chip x={320} y={360} text="PAYÉS QUOI QU'IL ARRIVE" bg={FIX} size={18} />
    </Cam>
  );
};

// LABEL — il paie enregistrement et promo, garde l'essentiel ; Nova a son pourcentage
export const SLabelDeal: React.FC<{ t: number; kGarde: number; kPct: number }> = ({ t, kGarde, kPct }) => {
  const g = ease(t, kGarde - 4, kGarde + 12);
  const p = ease(t, kPct - 4, kPct + 12);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#18181E" floor="#22222A" y={310} />
      <Person x={110} y={180} s={1.0} {...LABEL} t={t} turn={1} />
      <Chip x={110} y={44} text="LABEL" bg="#2A2A30" size={22} s={pop(t, 4)} />
      {["STUDIO", "PROMO"].map((b, i) => {
        const a = pop(t, 8 + i * 8);
        return <Chip key={b} x={110} y={300 + i * 46} text={`PAIE : ${b}`} bg="#3A3A46" size={14} s={a} o={a} />;
      })}
      <PieBit x={420} y={190} r={110} share={0.1 * p} c="#7B3FC4" bg={g > 0 ? "#3A3A46" : "#22222A"} />
      <g opacity={g}>
        <text x={440} y={180} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill="#F4EFE6">L'ESSENTIEL</text>
        <text x={440} y={208} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={16} fill="#F4EFE6">POUR LE LABEL</text>
      </g>
      <Chip x={440} y={52} text="NOVA : % DU CONTRAT" bg="#7B3FC4" size={15} o={p} />
      <Chip x={420} y={350} text="PAYÉ AU POURCENTAGE" bg={PCT} color="#1A1610" size={15} o={p} />
    </Cam>
  );
};

// CALCUL — 1 million d'écoutes : barres label (milliers) contre Nova (centaines), exemple à 10 %
export const SCalc: React.FC<{ t: number; kMillion: number; kNova: number }> = ({ t, kMillion, kNova }) => {
  const n = Math.round(interpolate(t, [kMillion - 6, kMillion + 24], [0, 1000000], clamp));
  const l = ease(t, kMillion + 10, kMillion + 34);
  const v = ease(t, kNova - 4, kNova + 18);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#101626" floor="#161E34" y={340} />
      <text x={320} y={70} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill="#BFE3FF">{n.toLocaleString("fr-FR").replace(/ | /g, " ")} ▶</text>
      <Chip x={320} y={118} text="EXEMPLE À 10 % · ORDRE DE GRANDEUR" bg="#3A4570" size={13} />
      <rect x={150} y={330 - 170 * l} width={110} height={170 * l} rx={8} fill="#3A3A46" />
      <text x={205} y={356} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={16} fill="#F4EFE6">LABEL</text>
      <text x={205} y={318 - 170 * l} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={15} fill="#F4EFE6" opacity={l}>QUELQUES MILLIERS €</text>
      <rect x={380} y={330 - 22 * v} width={110} height={22 * v} rx={6} fill="#7B3FC4" />
      <text x={435} y={356} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={16} fill="#F4EFE6">NOVA</text>
      <text x={435} y={292} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={15} fill="#C9A6FF" opacity={v}>QUELQUES CENTAINES €</text>
    </Cam>
  );
};

// AVANCE — la jauge « avance » se remplit avec la part de Nova ; tant qu'elle n'est pas pleine, rien de plus
export const SAdvance: React.FC<{ t: number; kTant: number; kMais: number }> = ({ t, kTant, kMais }) => {
  const fill = interpolate(t, [10, kMais], [0, 0.62], clamp);
  const m = ease(t, kMais - 4, kMais + 10);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#1A1A26" floor="#232334" y={330} />
      <Person x={110} y={180} s={1.0} {...NOVA} t={t} turn={1} />
      {/* jauge */}
      <rect x={260} y={90} width={330} height={60} rx={30} fill="#22253A" stroke="#5A6A9C" strokeWidth={3} />
      <rect x={260} y={90} width={330 * fill} height={60} rx={30} fill="#7B3FC4" />
      <text x={425} y={130} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill="#FFFFFF">AVANCE · {Math.round(fill * 100)} %</text>
      <Chip x={425} y={50} text="REMBOURSÉE SUR SA PART" bg="#3A4570" size={15} s={pop(t, 6)} />
      {/* poche vide */}
      <g opacity={ease(t, kTant - 4, kTant + 8)}>
        <rect x={300} y={200} width={130} height={80} rx={10} fill="#3A2A5C" />
        <text x={365} y={250} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#FFFFFF">0 €</text>
        <text x={365} y={302} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={13} fill="#C9A6FF">EN PLUS POUR NOVA</text>
      </g>
      <Chip x={430} y={360} text="SI ÇA NE MARCHE PAS : PAS DE SA POCHE" bg="#2E7D4F" size={13} o={m} s={0.9 + 0.1 * m} />
    </Cam>
  );
};

// BOOKER — il vend le concert à la salle, prend souvent ~10 % (rarement plus de 15 %)
export const SBooker: React.FC<{ t: number; kSouvent: number }> = ({ t, kSouvent }) => {
  const s = interpolate(t, [kSouvent - 4, kSouvent + 20], [0, 0.1], clamp);
  const tk = ease(t, 8, 30);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#241C10" floor="#30261A" y={310} />
      <Person x={100} y={180} s={0.95} {...BOOK} t={t} turn={1} armUp={0.4} />
      <Chip x={100} y={44} text="BOOKER" bg="#C9A04A" color="#1A1610" size={20} s={pop(t, 4)} />
      {/* salle */}
      <g transform="translate(520 170)">
        <path d="M-90 40 L-90 -30 L0 -80 L90 -30 L90 40 Z" fill="#3A2A5C" />
        <rect x={-24} y={0} width={48} height={40} fill="#1A1430" />
        <text x={0} y={-24} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={16} fill="#F2C14E">SALLE</text>
      </g>
      {/* billet qui va du booker vers la salle */}
      <g transform={`translate(${interpolate(tk, [0, 1], [170, 430])} ${150 - Math.sin(tk * Math.PI) * 50}) rotate(${-8 + tk * 16})`}>
        <rect x={-50} y={-24} width={100} height={48} rx={6} fill="#F4EFE6" />
        <text x={0} y={7} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={14} fill="#1E1B18">CONCERT</text>
      </g>
      <g opacity={ease(t, kSouvent - 6, kSouvent + 4)}>
        <PieBit x={320} y={290} r={60} share={s} c={PCT} />
        <text x={320} y={300} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill="#FFFFFF">≈ 10 %</text>
        <Chip x={520} y={330} text="RAREMENT + DE 15 %" bg={PCT} color="#1A1610" size={15} />
      </g>
    </Cam>
  );
};

// MANAGER + RÉCAP — label, booker et Momo reliés aux gains de Nova : ils gagnent si Nova gagne
export const SLinked: React.FC<{ t: number; kPct: number; kLink: number }> = ({ t, kPct, kLink }) => {
  const l = ease(t, kLink - 4, kLink + 14);
  const crew = [
    { p: LABEL, x: 110, l: "LABEL" },
    { p: BOOK, x: 320, l: "BOOKER" },
    { p: MOMO, x: 530, l: "MOMO" },
  ];
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#1C1A10" floor="#28241A" y={320} />
      <g transform="translate(320 60)">
        <Person x={0} y={0} s={0.6} {...NOVA} t={t} armUp={0.8} />
      </g>
      <Chip x={500} y={36} text="MOMO : 10 À 15 %" bg="#1F2340" size={16} s={pop(t, kPct - 2)} o={ease(t, kPct - 4, kPct)} />
      {crew.map((c, i) => (
        <g key={c.l}>
          <line x1={320} y1={110} x2={c.x} y2={190} stroke={PCT} strokeWidth={4} strokeDasharray="10 8" strokeDashoffset={-t * 2} opacity={l} />
          <g opacity={i === 2 ? 1 : l}>
            <Person x={c.x} y={240} s={0.75} {...c.p} t={t + i * 4} />
            <Chip x={c.x} y={350} text={c.l} bg={PCT} color="#1A1610" size={15} />
          </g>
        </g>
      ))}
      <Chip x={320} y={160} text="SI NOVA GAGNE" bg="#7B3FC4" size={15} o={l} />
    </Cam>
  );
};

// BILAN — le gâteau d'un cachet se fait découper ; Nova garde ce qui reste
export const SLeftover: React.FC<{ t: number; kReste: number }> = ({ t, kReste }) => {
  const cuts = [0.15, 0.1, 0.1, 0.12];
  const cols = ["#1F2340", "#C9A04A", "#2A2A30", "#1F8A8A"];
  let acc = 0;
  const r = ease(t, kReste - 4, kReste + 10);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#141628" floor="#1C2038" y={330} />
      <circle cx={260} cy={200} r={130} fill="#7B3FC4" />
      {cuts.map((c, i) => {
        const a = ease(t, 6 + i * 10, 18 + i * 10) * c * Math.PI * 2;
        const a0 = acc;
        acc += c * Math.PI * 2;
        const a1 = a0 + a;
        const off = 16 * ease(t, 18 + i * 10, 26 + i * 10);
        const mid = (a0 + a1) / 2;
        return (
          <path key={i} transform={`translate(${Math.sin(mid) * off} ${-Math.cos(mid) * off})`} d={`M260 200 L${260 + 130 * Math.sin(a0)} ${200 - 130 * Math.cos(a0)} A130 130 0 0 1 ${260 + 130 * Math.sin(a1)} ${200 - 130 * Math.cos(a1)} Z`} fill={cols[i]} stroke="#141628" strokeWidth={3} />
        );
      })}
      <Person x={520} y={190} s={1.0} {...NOVA} t={t} turn={-1} />
      <Chip x={520} y={44} text="CE QUI RESTE" bg="#7B3FC4" size={20} o={r} s={0.9 + 0.1 * r} />
    </Cam>
  );
};

// CTA — quel rôle ? cartes de l'équipe
export const SAskTeam: React.FC<{ t: number }> = ({ t }) => {
  const roles = [
    { p: BEAT, l: "BEATMAKER", c: "#D32A22" },
    { p: INGE, l: "INGÉ SON", c: "#1F8A8A" },
    { p: MOMO, l: "MANAGER", c: "#1F2340" },
    { p: BOOK, l: "BOOKER", c: "#C9A04A" },
  ];
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#141A2A" floor="#1C2438" y={320} />
      {roles.map((r, i) => {
        const a = pop(t, 4 + i * 7, 11);
        return (
          <g key={r.l} opacity={a}>
            <Person x={90 + i * 153} y={200 - 10 * Math.max(0, Math.sin(t / 8 - i * 1.6))} s={0.8} {...r.p} t={t + i * 5} />
            <Chip x={90 + i * 153} y={60} text={r.l} bg={r.c} size={15} s={a} />
          </g>
        );
      })}
      <text x={320} y={370} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#F2C14E">ET TOI ?</text>
    </Cam>
  );
};
