import React from "react";
import { interpolate, spring } from "remotion";
import { Beams, Cam, Chip, FONT, Money, Person, clamp, ease } from "./Scenes";

// Scènes du sujet « Un million d'écoutes, l'artiste est-il riche ? ». Artiste fictif (violet).
// Aucun logo de plateforme : le téléphone et la « caisse » sont génériques.
const ART = { shirt: "#7B3FC4", skin: "#6B3E26" } as const;
const INDE = { shirt: "#2E7D4F", skin: "#5E3A24", cap: true } as const;
const pop = (t: number, at: number, d = 12) => spring({ frame: t - at, fps: 30, config: { damping: d } });
const fmt = (n: number) => Math.round(n).toLocaleString("fr-FR").replace(/ | /g, " ");

const Room: React.FC<{ wall: string; floor: string; y?: number }> = ({ wall, floor, y = 300 }) => (
  <g>
    <rect x={-300} y={-300} width={1240} height={1000} fill={wall} />
    <rect x={-300} y={y} width={1240} height={500} fill={floor} />
  </g>
);

export const Phone: React.FC<{ x: number; y: number; s?: number; r?: number; t: number; count?: string }> = ({ x, y, s = 1, r = 0, t, count }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-70} y={-140} width={140} height={280} rx={20} fill="#0B0B10" stroke="#3A3A46" strokeWidth={4} />
    <rect x={-58} y={-118} width={116} height={236} rx={8} fill="#13261C" />
    <rect x={-42} y={-102} width={84} height={84} rx={6} fill="#7B3FC4" />
    <text x={0} y={-50} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#FFFFFF">♪</text>
    <rect x={-42} y={-4} width={84} height={6} rx={3} fill="#2A4A36" />
    <rect x={-42} y={-4} width={84 * ((t % 90) / 90)} height={6} rx={3} fill="#1DB954" />
    {count && <text x={0} y={40} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={17} fill="#FFFFFF">{count}</text>}
    {count && <text x={0} y={60} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={10} fill="#9ED9B0">ÉCOUTES</text>}
    <circle cx={0} cy={94} r={16} fill="#1DB954" />
    <path d="M-5 85 L9 94 L-5 103 Z" fill="#0B0B10" />
  </g>
);

export const Pile: React.FC<{ x: number; y: number; n: number; t: number }> = ({ x, y, n, t }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => <Money key={i} x={x + ((i * 37) % 50) - 25} y={y - i * 12 + Math.sin(t / 10 + i) * 1.5} w={84} label="€" rot={-6 + ((i * 13) % 12)} />)}
  </g>
);

// HOOK — le compteur dépasse 1 000 000, « riche ? », puis « pas forcément »
export const SMillion: React.FC<{ t: number; kRiche: number; kPas: number }> = ({ t, kRiche, kPas }) => {
  const n = interpolate(t, [0, 40], [0, 1000000], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  const r = pop(t, kRiche - 2, 10);
  const p = pop(t, kPas - 2, 9);
  return (
    <Cam s={interpolate(t, [0, 120], [1.0, 1.15], clamp)} cx={320} cy={200}>
      <Room wall="#0E1A14" floor="#14241C" y={340} />
      <Beams t={t} color="#9ED9B0" />
      <Phone x={170} y={200} t={t} r={-5} count={fmt(n)} />
      <g transform={`translate(450 140) scale(${r})`}>
        <text x={0} y={0} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={64} fill="#F2C14E">RICHE ?</text>
      </g>
      <g transform={`translate(450 250) rotate(-6) scale(${p})`}>
        <rect x={-150} y={-34} width={300} height={68} rx={10} fill="#E3121B" />
        <text x={0} y={12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#FFFFFF">PAS FORCÉMENT</text>
      </g>
    </Cam>
  );
};

// SITUATION + ARGENT — l'artiste, son single, une pile « quelques milliers d'€ »… qui ne lui appartient pas
export const SSingle: React.FC<{ t: number; kArgent: number; kAttention: number }> = ({ t, kArgent, kAttention }) => {
  const a = ease(t, kArgent - 4, kArgent + 10);
  const att = ease(t, kAttention - 2, kAttention + 12);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#1A1430" floor="#241C40" />
      <Person x={110} y={180} s={1.0} {...ART} t={t} turn={1} />
      <Chip x={110} y={44} text="ARTISTE (EXEMPLE)" bg="#7B3FC4" size={16} s={pop(t, 4)} />
      <g transform={`translate(300 120) rotate(${-4 + Math.sin(t / 20) * 2}) scale(${pop(t, 10)})`}>
        <rect x={-62} y={-62} width={124} height={124} rx={8} fill="#7B3FC4" stroke="#F4EFE6" strokeWidth={4} />
        <text x={0} y={-8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={16} fill="#FFFFFF">NOUVEAU</text>
        <text x={0} y={16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={16} fill="#FFFFFF">SINGLE</text>
        <text x={0} y={46} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={14} fill="#F2C14E">1 M ▶</text>
      </g>
      <g opacity={a}>
        <Pile x={470} y={260} n={7} t={t} />
        <Chip x={450} y={46} text="QUELQUES MILLIERS D'€" bg="#2E7D4F" size={16} />
      </g>
      {/* mains qui se servent dans la pile */}
      {[0, 1, 2].map((i) => {
        const h = ease(t, kAttention + i * 6, kAttention + 14 + i * 6);
        return <path key={i} d={`M${640 - 10} ${120 + i * 70} L${640 - 70 * h} ${150 + i * 50}`} stroke="#B07A50" strokeWidth={14} strokeLinecap="round" opacity={att} />;
      })}
      <Chip x={430} y={360} text="PAS TOUT À LUI" bg="#E3121B" size={18} o={att} s={0.9 + 0.1 * att} />
    </Cam>
  );
};

// EXPLICATION — la caisse de la plateforme se partage selon la part des écoutes
export const SPool: React.FC<{ t: number; kRevenus: number; kPart: number }> = ({ t, kRevenus, kPart }) => {
  const r = pop(t, kRevenus - 2);
  const p = ease(t, kPart - 12, kPart + 6);
  const parts = [0.42, 0.26, 0.18, 0.14];
  const cols = ["#7B3FC4", "#1F8A8A", "#C9A04A", "#3A4A8C"];
  let a0 = 0;
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#0E1A14" floor="#14241C" y={330} />
      <g transform="translate(150 200)">
        <path d="M-90 -80 L90 -80 L74 100 L-74 100 Z" fill="#1DB954" opacity={0.25} stroke="#1DB954" strokeWidth={4} />
        <path d="M-84 -20 L84 -20 L74 100 L-74 100 Z" fill="#1DB954" opacity={0.7} />
        <text x={0} y={50} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} fill="#0B0B10">€ € €</text>
      </g>
      <Chip x={150} y={60} text="REVENUS GÉNÉRÉS" bg="#1DB954" color="#0B0B10" size={17} s={r} o={r} />
      <g opacity={p}>
        {parts.map((v, i) => {
          const a1 = a0 + v * Math.PI * 2 * p;
          const d = `M460 200 L${460 + 110 * Math.sin(a0)} ${200 - 110 * Math.cos(a0)} A110 110 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${460 + 110 * Math.sin(a1)} ${200 - 110 * Math.cos(a1)} Z`;
          a0 = a1;
          return <path key={i} d={d} fill={cols[i]} stroke="#0E1A14" strokeWidth={3} />;
        })}
        <Chip x={460} y={60} text="PART DES ÉCOUTES" bg="#7B3FC4" size={17} />
        <path d="M250 200 L330 200" stroke="#F4EFE6" strokeWidth={4} strokeDasharray="10 8" strokeDashoffset={-t * 2} />
      </g>
      <Chip x={320} y={365} text="VERSÉ AUX DÉTENTEURS DES DROITS" bg="#1C3226" size={15} o={ease(t, 10, 20)} />
    </Cam>
  );
};

// CONTRATS — l'argent descend une chaîne : distributeur, label, auteurs et compositeurs, chacun se sert
export const SChain: React.FC<{ t: number; k: number[] }> = ({ t, k }) => {
  const steps = [
    { l: "DISTRIBUTEUR", c: "#3A4A8C" },
    { l: "LABEL", c: "#2A2A30" },
    { l: "AUTEURS", c: "#E07A2E" },
    { l: "COMPOSITEURS", c: "#1F8A8A" },
  ];
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#161A2C" floor="#161A2C" />
      {steps.map((s, i) => {
        const a = pop(t, k[i] - 2, 12);
        const x = 90 + i * 150;
        return (
          <g key={s.l} opacity={a}>
            <rect x={x - 66} y={150} width={132} height={70} rx={10} fill={s.c} stroke="#F4EFE6" strokeWidth={2} />
            <text x={x} y={192} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={s.l.length > 9 ? 13 : 17} fill="#FFFFFF">{s.l}</text>
            <g transform={`translate(${x} ${110 - 20 * a})`}><Money x={0} y={0} w={54} label="€" rot={-8 + i * 5} /></g>
            {i < 3 && <path d={`M${x + 70} 185 L${x + 80} 185`} stroke="#F2C14E" strokeWidth={4} />}
          </g>
        );
      })}
      <g opacity={ease(t, k[3] + 10, k[3] + 20)}>
        <Person x={320} y={300} s={0.6} {...ART} t={t} />
        <Chip x={470} y={330} text="ET L'ARTISTE ?" bg="#7B3FC4" size={16} />
      </g>
      <Chip x={320} y={50} text="SELON LES CONTRATS" bg="#3A3A46" size={18} s={pop(t, 4)} />
    </Cam>
  );
};

// CALCUL — 3 000 € → 15 % → 450 €, puis « avant déductions »
export const SCalc450: React.FC<{ t: number; k3000: number; k15: number; k450: number; kDed: number }> = ({ t, k3000, k15, k450, kDed }) => {
  const a = pop(t, k3000 - 2);
  const s = ease(t, k15 - 2, k15 + 18);
  const r = pop(t, k450 - 2, 10);
  const d = ease(t, kDed - 2, kDed + 10);
  const ang = 0.15 * Math.PI * 2 * s;
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#101626" floor="#161E34" y={340} />
      <g transform={`translate(170 200) scale(${a})`}>
        <circle cx={0} cy={0} r={120} fill="#2E7D4F" />
        <path d={`M0 0 L0 -120 A120 120 0 0 1 ${120 * Math.sin(ang)} ${-120 * Math.cos(ang)} Z`} fill="#7B3FC4" transform={`translate(${12 * s} ${-12 * s})`} />
        <text x={0} y={30} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#FFFFFF">3 000 €</text>
      </g>
      <Chip x={170} y={46} text="L'ENREGISTREMENT GÉNÈRE" bg="#2E7D4F" size={15} o={a} />
      <g opacity={s}>
        <Chip x={430} y={90} text="ARTISTE : 15 %" bg="#7B3FC4" size={22} />
      </g>
      <g transform={`translate(450 200) scale(${r})`}>
        <text x={0} y={20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={72} fill="#C9A6FF">450 €</text>
      </g>
      {kDed < 9000 && <Chip x={450} y={300} text="AVANT AUTRES DÉDUCTIONS" bg="#E3121B" size={15} o={d} />}
    </Cam>
  );
};

// AVANCE — les 450 € partent rembourser l'avance ; l'artiste reste à 0 € pour l'instant
export const SAdvance0: React.FC<{ t: number; kAvance: number; kRien: number; amount?: string }> = ({ t, kAvance, kRien, amount }) => {
  const a = ease(t, kAvance - 4, kAvance + 10);
  const flow = t > kAvance ? ((t - kAvance) % 36) / 36 : -1;
  const z = pop(t, kRien - 2, 10);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#1A1A26" floor="#232334" y={330} />
      <Person x={110} y={180} s={1.0} {...ART} t={t} turn={1} />
      <g opacity={a}>
        <rect x={360} y={70} width={240} height={180} rx={12} fill="#2A2A30" stroke="#5A5A6C" strokeWidth={4} />
        <text x={480} y={140} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} fill="#F4EFE6">{amount ? `AVANCE ${amount}` : "AVANCE"}</text>
        <text x={480} y={170} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={15} fill="#B8B8C8">À RÉCUPÉRER</text>
        <text x={480} y={200} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={15} fill="#B8B8C8">PAR LE LABEL</text>
      </g>
      {flow >= 0 && <Money x={interpolate(flow, [0, 1], [170, 420])} y={200 - Math.sin(flow * Math.PI) * 70} w={70} label="450 €" color="#7B3FC4" />}
      <g transform={`translate(230 300) scale(${z})`}>
        <rect x={-70} y={-30} width={140} height={60} rx={10} fill="#E3121B" />
        <text x={0} y={12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#FFFFFF">0 €</text>
      </g>
      <Chip x={230} y={360} text="POUR L'INSTANT" bg="#3A3A46" size={14} o={z} />
    </Cam>
  );
};

// RETOURNEMENT — signé (1 M d'écoutes, 15 %) contre indépendant (moins d'écoutes, propriétaire du master)
export const SVersus: React.FC<{ t: number; kInde: number; kMoins: number }> = ({ t, kInde, kMoins }) => {
  const i = ease(t, kInde - 4, kInde + 10);
  const m = ease(t, kInde + 14, kInde + 44);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <rect x={-300} y={-300} width={620} height={1000} fill="#1A1430" />
      <rect x={320} y={-300} width={620} height={1000} fill="#14261C" />
      <line x1={320} y1={-300} x2={320} y2={700} stroke="#F2C14E" strokeWidth={3} />
      <Person x={90} y={170} s={0.85} {...ART} t={t} />
      <Chip x={160} y={40} text="SIGNÉ · 15 %" bg="#7B3FC4" size={17} />
      <text x={220} y={140} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} fill="#C9A6FF">1 M ▶</text>
      <rect x={185} y={330 - 50} width={70} height={50} rx={6} fill="#7B3FC4" />
      <g opacity={i}>
        <Person x={410} y={170} s={0.85} {...INDE} t={t} />
        <Chip x={480} y={40} text="INDÉPENDANT" bg="#2E7D4F" size={17} />
        <g transform="translate(410 270)"><rect x={-40} y={-18} width={80} height={36} rx={4} fill="#F4EFE6" /><circle cx={-18} cy={0} r={10} fill="#1E1B18" /><circle cx={18} cy={0} r={10} fill="#1E1B18" /><text x={0} y={-24} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={12} fill="#F2C14E">SON MASTER</text></g>
        <text x={540} y={140} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} fill="#9ED9B0">MOINS ▶</text>
        <rect x={505} y={330 - 140 * m} width={70} height={140 * m} rx={6} fill="#2E7D4F" />
      </g>
      <Chip x={320} y={368} text="DANS CERTAINES SITUATIONS · ILLUSTRATION" bg="#3A3A46" size={12} o={m} />
    </Cam>
  );
};

// CONCLUSION — les streams pèsent moins que « ce que tu possèdes » et « ce que tu as signé »
export const SWhatCounts: React.FC<{ t: number; kPossede: number; kSigne: number }> = ({ t, kPossede, kSigne }) => {
  const p = pop(t, kPossede - 2);
  const s = pop(t, kSigne - 2);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#141628" floor="#1C2038" y={330} />
      <Beams t={t} color="#FFD58A" />
      <g opacity={1 - 0.5 * Math.max(p, 0)}>
        <text x={320} y={90} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill="#9ED9B0">STREAMS</text>
      </g>
      <g transform={`translate(170 230) scale(${p})`}>
        <rect x={-130} y={-60} width={260} height={120} rx={12} fill="#F4EFE6" />
        <text x={0} y={-14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill="#1E1B18">CE QUE TU</text>
        <text x={0} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={28} fill="#2E7D4F">POSSÈDES</text>
      </g>
      <g transform={`translate(470 230) scale(${s})`}>
        <rect x={-130} y={-60} width={260} height={120} rx={12} fill="#F4EFE6" />
        <text x={0} y={-14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill="#1E1B18">CE QUE TU</text>
        <text x={0} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={28} fill="#E3121B">AS SIGNÉ</text>
      </g>
      <text x={320} y={240} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#F2C14E" opacity={s}>+</text>
    </Cam>
  );
};

// SIGNATURE — un rideau s'ouvre sur le coffre « ce qu'on ne t'explique pas »
export const SReveal: React.FC<{ t: number; text?: string }> = ({ t, text = "CE QU'ON NE T'EXPLIQUE PAS" }) => {
  const o = ease(t, 6, 40);
  return (
    <Cam s={interpolate(t, [0, 120], [1.0, 1.12], clamp)} cx={320} cy={200}>
      <Room wall="#0E1220" floor="#151B30" y={330} />
      <Beams t={t} color="#F2C14E" />
      <g transform="translate(320 200)">
        <rect x={-110} y={-100} width={220} height={190} rx={12} fill="#2A3352" stroke="#C9A04A" strokeWidth={5} />
        <circle cx={0} cy={-10} r={44} fill="#1C2236" stroke="#C9A04A" strokeWidth={5} />
        <path d={`M0 -10 L${Math.cos(t / 8) * 32} ${-10 + Math.sin(t / 8) * 32}`} stroke="#F2C14E" strokeWidth={5} strokeLinecap="round" />
        <text x={0} y={70} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={15} fill="#F4EFE6">INDUSTRIE MUSICALE</text>
      </g>
      <rect x={-300} y={-300} width={620 - 300 * o} height={1000} fill="#5A1A1E" />
      <rect x={320 + 300 * o} y={-300} width={620} height={1000} fill="#5A1A1E" />
      <Chip x={320} y={360} text={text} bg="#E3121B" size={18} o={o} />
    </Cam>
  );
};
