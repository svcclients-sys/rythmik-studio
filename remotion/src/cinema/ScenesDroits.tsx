import React from "react";
import { interpolate, spring } from "remotion";
import { Beams, Cam, Chip, FONT, Money, Person, clamp, ease } from "./Scenes";

// Scènes du sujet « Derrière un son, qui touche quoi ? » (les ayants droit d'un morceau).
// Code couleur constant : auteur orange, compositeur bleu-vert, beatmaker rouge, éditeur marine,
// producteur vert, artiste-interprète violet. Tous les personnages sont fictifs.
const AUT = { shirt: "#E07A2E", skin: "#7A4A2E" } as const;
const COMP = { shirt: "#1F8A8A", skin: "#5E3A24" } as const;
const BEAT = { shirt: "#D32A22", cap: true } as const;
const EDIT = { shirt: "#1F2340", skin: "#8C5A3A", suit: true } as const;
const PROD = { shirt: "#2E7D4F", skin: "#6B3E26" } as const;
const VOIX = { shirt: "#7B3FC4", skin: "#6B3E26" } as const;
const C = { aut: "#E07A2E", comp: "#1F8A8A", beat: "#D32A22", edit: "#3A4A8C", prod: "#2E7D4F", voix: "#7B3FC4" };
const pop = (t: number, at: number, d = 12) => spring({ frame: t - at, fps: 30, config: { damping: d } });

const Room: React.FC<{ wall: string; floor: string; y?: number }> = ({ wall, floor, y = 290 }) => (
  <g>
    <rect x={-300} y={-300} width={1240} height={1000} fill={wall} />
    <rect x={-300} y={y} width={1240} height={500} fill={floor} />
  </g>
);

// Feuille de paroles / partition
const Sheet: React.FC<{ x: number; y: number; s?: number; r?: number; notes?: boolean }> = ({ x, y, s = 1, r = 0, notes }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-50} y={-64} width={100} height={128} rx={5} fill="#FBF8F1" stroke="#D9CBB4" strokeWidth={2} />
    {notes
      ? [0, 1, 2, 3].map((i) => (
          <g key={i}>
            {[0, 1, 2, 3, 4].map((l) => <line key={l} x1={-38} x2={38} y1={-46 + i * 28 + l * 4} y2={-46 + i * 28 + l * 4} stroke="#B8AC98" strokeWidth={1} />)}
            <circle cx={-20 + i * 9} cy={-40 + i * 28} r={4} fill="#1E1B18" />
            <circle cx={10 - i * 6} cy={-36 + i * 28} r={4} fill="#1E1B18" />
          </g>
        ))
      : [0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-36} y={-46 + i * 17} width={i % 3 === 2 ? 44 : 72} height={5} rx={2} fill="#CFC4B2" />)}
  </g>
);

// Onde sonore (l'enregistrement)
const Wave: React.FC<{ x: number; y: number; w: number; t: number; color: string; h?: number }> = ({ x, y, w, t, color, h = 50 }) => (
  <g>
    {Array.from({ length: 28 }).map((_, i) => {
      const a = (Math.sin(i * 0.9 + t / 4) * 0.5 + 0.5) * (0.4 + 0.6 * Math.abs(Math.sin(i * 0.37)));
      return <rect key={i} x={x - w / 2 + (i * w) / 28} y={y - h * a} width={w / 28 - 3} height={2 * h * a} rx={2} fill={color} />;
    })}
  </g>
);

// Camembert multi-parts
const Pie: React.FC<{ x: number; y: number; r: number; parts: { v: number; c: string }[]; grow?: number }> = ({ x, y, r, parts, grow = 1 }) => {
  let a0 = 0;
  const tot = parts.reduce((s, p) => s + p.v, 0);
  return (
    <g>
      {parts.map((p, i) => {
        const a1 = a0 + (p.v / tot) * Math.PI * 2 * grow;
        const d = `M${x} ${y} L${x + r * Math.sin(a0)} ${y - r * Math.cos(a0)} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x + r * Math.sin(a1)} ${y - r * Math.cos(a1)} Z`;
        a0 = a1;
        return <path key={i} d={d} fill={p.c} stroke="#0E1220" strokeWidth={3} />;
      })}
    </g>
  );
};

// HOOK — un son, un gâteau découpé entre plusieurs ayants droit, et des « ? »
export const SOwners: React.FC<{ t: number }> = ({ t }) => {
  const g = ease(t, 6, 40);
  const parts = [C.aut, C.comp, C.edit, C.prod, C.voix].map((c) => ({ v: 1, c }));
  return (
    <Cam s={interpolate(t, [0, 120], [1.0, 1.15], clamp)} cx={320} cy={200}>
      <Room wall="#121628" floor="#1A2038" y={330} />
      <Beams t={t} color="#FFD58A" />
      <Pie x={320} y={200} r={130} parts={parts} grow={g} />
      <circle cx={320} cy={200} r={42} fill="#0E1220" />
      <path d="M306 180 L340 200 L306 220 Z" fill="#F4EFE6" />
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2 + Math.PI / 5;
        const p = pop(t, 30 + i * 6, 10);
        return <text key={i} x={320 + Math.sin(a) * 185} y={210 - Math.cos(a) * 165} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40 * p} fill="#F2C14E">?</text>;
      })}
    </Cam>
  );
};

// DEUX CHOSES — à gauche l'œuvre (paroles + partition), à droite l'enregistrement (onde, bande master)
export const STwoThings: React.FC<{ t: number; kOeuvre: number; kEnr: number }> = ({ t, kOeuvre, kEnr }) => {
  const a = ease(t, kOeuvre - 4, kOeuvre + 10);
  const b = ease(t, kEnr - 4, kEnr + 10);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <rect x={-300} y={-300} width={620} height={1000} fill="#2A1E14" />
      <rect x={320} y={-300} width={620} height={1000} fill="#14202A" />
      <line x1={320} y1={-300} x2={320} y2={700} stroke="#F2C14E" strokeWidth={3} />
      <g opacity={a} transform={`translate(0 ${20 * (1 - a)})`}>
        <Sheet x={110} y={200} r={-8} />
        <Sheet x={210} y={210} r={6} notes />
        <Chip x={160} y={48} text="1 · L'ŒUVRE" bg={C.aut} size={22} />
        <Chip x={160} y={350} text="PAROLES + MÉLODIE" bg="#3A2A1C" size={15} />
      </g>
      <g opacity={b} transform={`translate(0 ${20 * (1 - b)})`}>
        <Wave x={480} y={190} w={240} t={t} color="#9CC2FF" />
        <Chip x={480} y={48} text="2 · L'ENREGISTREMENT" bg={C.prod} size={18} />
        <Chip x={480} y={350} text="LE SON QUE TU ÉCOUTES" bg="#1C2A36" size={15} />
      </g>
    </Cam>
  );
};

// CRÉATEURS — l'auteur écrit, le compositeur joue, le beatmaker arrive
export const SCreators: React.FC<{ t: number; kComp: number; kBeat: number }> = ({ t, kComp, kBeat }) => {
  const comp = pop(t, kComp - 4);
  const beat = pop(t, kBeat - 4);
  return (
    <Cam s={interpolate(t, [0, 200], [1.05, 0.95], clamp)} cx={320} cy={205}>
      <Room wall="#1E1A2A" floor="#2A2438" />
      {/* auteur */}
      <Person x={110} y={170} s={0.95} {...AUT} t={t} turn={1} />
      <Sheet x={175} y={250} s={0.55} r={-10} />
      <rect x={176} y={198} width={6} height={44} rx={3} fill="#1E1B18" transform={`rotate(${20 + Math.sin(t / 3) * 10} 179 240)`} />
      <Chip x={110} y={44} text="AUTEUR · LE TEXTE" bg={C.aut} size={16} s={pop(t, 4)} />
      {/* compositeur au clavier */}
      <g opacity={comp} transform={`translate(0 ${30 * (1 - comp)})`}>
        <Person x={320} y={170} s={0.95} {...COMP} t={t} />
        <rect x={250} y={232} width={140} height={34} rx={4} fill="#16161C" />
        {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={256 + i * 13} y={238} width={11} height={24} fill={Math.floor(t / 6) % 10 === i ? "#F2C14E" : "#F4EFE6"} />)}
        <Chip x={320} y={44} text="COMPOSITEUR · LA MUSIQUE" bg={C.comp} size={14} />
      </g>
      {/* beatmaker */}
      <g opacity={beat} transform={`translate(${60 * (1 - beat)} 0)`}>
        <Person x={530} y={170} s={0.95} {...BEAT} t={t} turn={-1} />
        <rect x={480} y={236} width={100} height={36} rx={4} fill="#16161C" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={488 + i * 23} y={244} width={18} height={18} rx={3} fill={Math.floor(t / 5) % 4 === i ? "#E3121B" : "#3A3A46"} />)}
        <Chip x={530} y={44} text="BEATMAKER" bg={C.beat} size={16} />
      </g>
    </Cam>
  );
};

// ÉDITEUR — il place l'œuvre (film, pub) et reverse une part aux créateurs
export const SPublisher: React.FC<{ t: number; kPlace: number; kShare: number }> = ({ t, kPlace, kShare }) => {
  const pl = ease(t, kPlace - 4, kPlace + 14);
  const sh = t > kShare ? t - kShare : -1;
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#161A2C" floor="#1E2440" y={320} />
      <Person x={320} y={180} s={1.0} {...EDIT} t={t} armUp={0.5 * pl} />
      <Chip x={320} y={44} text="ÉDITEUR" bg={C.edit} size={22} s={pop(t, 4)} />
      {/* écrans : film et pub */}
      {[{ x: 110, l: "FILM" }, { x: 530, l: "PUB" }].map((s, i) => {
        const a = pop(t, kPlace + i * 8, 12);
        return (
          <g key={s.l} transform={`translate(${s.x} 150) scale(${a})`}>
            <rect x={-80} y={-55} width={160} height={110} rx={8} fill="#0B0B10" stroke="#3A3A46" strokeWidth={4} />
            <rect x={-68} y={-43} width={136} height={86} fill={i ? "#2A3352" : "#3A2430"} />
            <Wave x={0} y={0} w={110} t={t + i * 9} color={C.aut} h={22} />
            <text x={0} y={80} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={18} fill="#F4EFE6">{s.l}</text>
          </g>
        );
      })}
      {/* billets qui reviennent vers les créateurs */}
      {sh >= 0 && [C.aut, C.comp].map((c, i) => {
        const p = Math.min(1, ((sh + i * 6) % 40) / 40);
        return <Money key={i} x={interpolate(p, [0, 1], [320, i ? 560 : 80])} y={280 + Math.sin(p * Math.PI) * -40} w={56} label="€" color={c} />;
      })}
      <Chip x={110} y={360} text="AUTEUR" bg={C.aut} size={14} o={ease(t, kShare, kShare + 8)} />
      <Chip x={530} y={360} text="COMPOSITEUR" bg={C.comp} size={14} o={ease(t, kShare, kShare + 8)} />
    </Cam>
  );
};

// SACEM — quatre sources (radio, streaming, concert, magasin) remplissent la caisse
export const SCollect: React.FC<{ t: number; k: number[] }> = ({ t, k }) => {
  const src = [
    { x: 90, y: 90, l: "RADIO" },
    { x: 550, y: 90, l: "STREAMING" },
    { x: 90, y: 310, l: "CONCERTS" },
    { x: 550, y: 310, l: "MAGASINS" },
  ];
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#1C1626" floor="#1C1626" />
      <g transform="translate(320 200)">
        <rect x={-90} y={-70} width={180} height={140} rx={12} fill="#E3121B" />
        <rect x={-50} y={-62} width={100} height={10} rx={5} fill="#7A0A0E" />
        <text x={0} y={12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#FFFFFF">SACEM</text>
        <text x={0} y={44} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={13} fill="#FFE0E0">DROITS D'AUTEUR</text>
      </g>
      {src.map((s, i) => {
        const a = pop(t, k[i] - 2, 12);
        const p = t > k[i] ? ((t - k[i]) % 30) / 30 : -1;
        return (
          <g key={s.l}>
            <g transform={`translate(${s.x} ${s.y}) scale(${a})`}>
              <rect x={-74} y={-34} width={148} height={68} rx={10} fill="#F4EFE6" />
              <text x={0} y={8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={s.l.length > 8 ? 17 : 20} fill="#1E1B18">{s.l}</text>
            </g>
            {p >= 0 && <circle cx={interpolate(p, [0, 1], [s.x, 320])} cy={interpolate(p, [0, 1], [s.y, 200])} r={12} fill="#F2C14E" stroke="#B88A2A" strokeWidth={2} opacity={1 - p * 0.6} />}
          </g>
        );
      })}
    </Cam>
  );
};

// MASTER — le producteur paie le studio et repart avec la bande « MASTER »
export const SMaster: React.FC<{ t: number; kPay: number; kLabel: number }> = ({ t, kPay, kLabel }) => {
  const pay = ease(t, kPay - 4, kPay + 16);
  const lab = pop(t, kLabel - 2);
  return (
    <Cam s={interpolate(t, [0, 180], [1.08, 1.0], clamp)} cx={320} cy={205}>
      <Room wall="#14202A" floor="#1C2C36" />
      {/* console */}
      <rect x={300} y={220} width={300} height={70} rx={8} fill="#22252E" />
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={314 + i * 23} y={234 + Math.abs(Math.sin(t / 7 + i)) * 20} width={10} height={8} rx={2} fill="#F2C14E" />)}
      <rect x={340} y={60} width={220} height={120} rx={6} fill="#0B0B10" stroke="#3A3A46" strokeWidth={3} />
      <Wave x={450} y={120} w={180} t={t} color="#9CC2FF" h={36} />
      <Person x={150} y={170} s={1.0} {...PROD} t={t} turn={1} armUp={0.4} />
      <Money x={interpolate(pay, [0, 1], [190, 380])} y={interpolate(pay, [0, 1], [230, 250])} w={70} label="€" rot={-8} />
      <g transform={`translate(150 70) scale(${pop(t, 6)})`}>
        <rect x={-62} y={-30} width={124} height={60} rx={6} fill="#F4EFE6" />
        <circle cx={-28} cy={0} r={16} fill="#1E1B18" /><circle cx={28} cy={0} r={16} fill="#1E1B18" />
        <text x={0} y={-36} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={16} fill="#F2C14E">MASTER</text>
      </g>
      <Chip x={150} y={360} text="PRODUCTEUR = PROPRIÉTAIRE" bg={C.prod} size={15} o={ease(t, 10, 20)} />
      <Chip x={460} y={350} text="SOUVENT LE LABEL" bg={C.edit} size={18} s={lab} o={lab} />
    </Cam>
  );
};

// INTERPRÈTE — la voix au micro, badge « droits voisins », Adami / Spedidam
export const SPerformer: React.FC<{ t: number; kVoisins: number; kGeres: number }> = ({ t, kVoisins, kGeres }) => {
  const v = pop(t, kVoisins - 2);
  const g = ease(t, kGeres - 2, kGeres + 10);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#1A1430" floor="#241C40" y={320} />
      <Beams t={t} color="#C9A6FF" />
      <Person x={200} y={170} s={1.15} {...VOIX} t={t} mic />
      {[0, 1, 2].map((i) => {
        const p = ((t + i * 12) % 36) / 36;
        return <circle key={i} cx={240} cy={110} r={20 + p * 90} fill="none" stroke="#C9A6FF" strokeWidth={3} opacity={1 - p} />;
      })}
      <Chip x={200} y={40} text="ARTISTE-INTERPRÈTE" bg={C.voix} size={18} s={pop(t, 4)} />
      <Chip x={470} y={130} text="DROITS VOISINS" bg="#F4EFE6" color="#1E1B18" size={22} s={v} o={v} />
      <g opacity={g}>
        <Chip x={420} y={250} text="ADAMI" bg="#3A2A5C" size={20} />
        <Chip x={540} y={250} text="SPEDIDAM" bg="#3A2A5C" size={20} />
      </g>
    </Cam>
  );
};

// RADIO — la rémunération partagée 50 / 50 producteurs / artistes-interprètes
export const SRadioSplit: React.FC<{ t: number; kHalf: number }> = ({ t, kHalf }) => {
  const g = ease(t, kHalf - 6, kHalf + 16);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#101626" floor="#161E34" y={330} />
      {/* poste de radio */}
      <g transform={`translate(130 200) rotate(${Math.sin(t / 8) * 2})`}>
        <rect x={-90} y={-60} width={180} height={120} rx={14} fill="#C9A04A" />
        <circle cx={-34} cy={6} r={34} fill="#3A2A1C" />
        {[0, 1, 2].map((i) => <circle key={i} cx={-34} cy={6} r={10 + i * 8} fill="none" stroke="#5A4630" strokeWidth={2} />)}
        <rect x={16} y={-30} width={56} height={24} rx={4} fill="#1E1B18" />
        <rect x={20 + ((t * 2) % 46)} y={-28} width={3} height={20} fill="#E3121B" />
        <line x1={60} y1={-60} x2={90} y2={-120} stroke="#8A7040" strokeWidth={5} />
      </g>
      {[0, 1, 2].map((i) => {
        const p = ((t + i * 10) % 30) / 30;
        return <path key={i} d={`M${230 + p * 40} ${160 - p * 30} q14 40 0 80`} stroke="#F2C14E" strokeWidth={4} fill="none" opacity={1 - p} />;
      })}
      <Pie x={460} y={200} r={110} parts={[{ v: 1, c: C.prod }, { v: 1, c: C.voix }]} grow={g} />
      <g opacity={g}>
        <text x={410} y={210} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#FFFFFF">50 %</text>
        <text x={510} y={210} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#FFFFFF">50 %</text>
        <Chip x={400} y={355} text="PRODUCTEURS" bg={C.prod} size={15} />
        <Chip x={540} y={355} text="ARTISTES" bg={C.voix} size={15} />
      </g>
    </Cam>
  );
};

// DURÉE — deux frises : vie de l'auteur + 70 ans ; publication + 70 ans
export const SDuration: React.FC<{ t: number; kA: number; kB: number }> = ({ t, kA, kB }) => {
  const a = ease(t, kA - 4, kA + 30);
  const b = ease(t, kB - 4, kB + 30);
  const bar = (y: number, k: number, startL: string, color: string, label: string) => (
    <g>
      <rect x={60} y={y} width={520} height={34} rx={17} fill="#22253A" />
      <rect x={60} y={y} width={520 * k} height={34} rx={17} fill={color} />
      <text x={70} y={y - 12} fontFamily={FONT} fontWeight={900} fontSize={17} fill="#F4EFE6">{label}</text>
      <text x={60} y={y + 62} fontFamily={FONT} fontWeight={800} fontSize={14} fill="#B8C0D8">{startL}</text>
      <text x={580} y={y + 62} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={22} fill={color} opacity={k}>+ {Math.round(70 * k)} ANS</text>
    </g>
  );
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#141626" floor="#141626" />
      {bar(90, a, "MORT DE L'AUTEUR", C.aut, "DROITS D'AUTEUR")}
      <g opacity={ease(t, kB - 10, kB)}>{bar(250, b, "PUBLICATION DE L'ENREGISTREMENT", C.prod, "ENREGISTREMENT (EN GÉNÉRAL)")}</g>
    </Cam>
  );
};

// CUMUL — un seul rappeur empile les trois casquettes
export const SAllHats: React.FC<{ t: number; k: number[] }> = ({ t, k }) => {
  const hats = [
    { l: "ÉCRIT", c: C.aut },
    { l: "COMPOSE", c: C.comp },
    { l: "PRODUIT", c: C.prod },
  ];
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#1A1A26" floor="#232334" y={320} />
      <Person x={200} y={190} s={1.15} {...VOIX} t={t} armUp={ease(t, k[2], k[2] + 14)} />
      {hats.map((h, i) => {
        const a = pop(t, k[i] - 2, 11);
        return (
          <g key={h.l}>
            <Chip x={460} y={100 + i * 80} text={`✓ ${h.l}`} bg={h.c} size={26} s={a} o={a} />
          </g>
        );
      })}
      {[0, 1, 2].map((i) => {
        const p = ((t + i * 11) % 33) / 33;
        return t > k[2] ? <Money key={i} x={200 + (i - 1) * 60} y={-30 + p * 140} w={50} label="€" rot={i * 20 - 20} /> : null;
      })}
    </Cam>
  );
};

// BILAN — toute l'équipe réunie autour du son
export const STeam: React.FC<{ t: number; kTeam: number }> = ({ t, kTeam }) => {
  const team = [AUT, COMP, BEAT, EDIT, PROD, VOIX];
  const g = ease(t, kTeam - 6, kTeam + 8);
  return (
    <Cam s={1.0} cx={320} cy={210}>
      <Room wall="#121628" floor="#1A2038" y={320} />
      <Beams t={t} color="#FFD58A" />
      <g transform="translate(320 70)">
        <circle cx={0} cy={0} r={40} fill="#F2C14E" />
        <path d="M-12 -18 L20 0 L-12 18 Z" fill="#1E1B18" />
      </g>
      {team.map((p, i) => <Person key={i} x={70 + i * 100} y={230 - Math.abs(2.5 - i) * 8} s={0.72} {...p} t={t + i * 4} armUp={g * 0.8} />)}
      <Chip x={320} y={370} text="UNE ÉQUIPE" bg="#E3121B" size={26} s={g} o={g} />
    </Cam>
  );
};

// CTA — écrire, composer ou produire ?
export const SAskRole: React.FC<{ t: number }> = ({ t }) => {
  const opts = [
    { l: "A · ÉCRIRE", c: C.aut, p: AUT },
    { l: "B · COMPOSER", c: C.comp, p: COMP },
    { l: "C · PRODUIRE", c: C.prod, p: PROD },
  ];
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#141A2A" floor="#1C2438" y={320} />
      {opts.map((o, i) => {
        const a = pop(t, 4 + i * 8, 11);
        return (
          <g key={o.l} transform={`translate(${110 + i * 210} 0)`} opacity={a}>
            <Person x={0} y={190 - 10 * Math.max(0, Math.sin(t / 8 - i * 2))} s={0.9} {...o.p} t={t + i * 5} />
            <Chip x={0} y={50} text={o.l} bg={o.c} size={18} s={a} />
          </g>
        );
      })}
    </Cam>
  );
};
