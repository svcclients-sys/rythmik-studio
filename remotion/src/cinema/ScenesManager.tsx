import React from "react";
import { interpolate, spring } from "remotion";
import { Beams, Cam, Chip, Crowd, FONT, Money, Person, clamp, ease } from "./Scenes";

// Scènes du sujet « rôle d'un manager » : l'artiste (rouge), le manager (costume marine), le producteur (vert).
// Chaque scène reçoit t (images depuis son début) et des repères k* (images, calés sur la voix).
const ART = { shirt: "#D32A22", cap: true } as const;
const MAN = { shirt: "#1F2340", skin: "#8C5A3A", suit: true } as const;
const PRO = { shirt: "#2E7D4F", skin: "#5E3A24" } as const;
const pop = (t: number, at: number, d = 12) => spring({ frame: t - at, fps: 30, config: { damping: d } });

const Room: React.FC<{ wall: string; floor: string }> = ({ wall, floor }) => (
  <g>
    <rect x={-200} y={-200} width={1040} height={800} fill={wall} />
    <rect x={-200} y={290} width={1040} height={400} fill={floor} />
  </g>
);

const Paper: React.FC<{ x: number; y: number; r?: number; s?: number; title?: string; stamp?: string; stampColor?: string; o?: number }> = ({ x, y, r = 0, s = 1, title, stamp, stampColor = "#E3121B", o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-46} y={-60} width={92} height={120} rx={5} fill="#FBF8F1" stroke="#D9CBB4" strokeWidth={2} />
    {title && <text x={0} y={-38} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={12} fill="#1E1B18">{title}</text>}
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-32} y={-24 + i * 14} width={i === 4 ? 36 : 64} height={4} rx={2} fill="#CFC4B2" />)}
    {stamp && (
      <g transform="rotate(-14)">
        <rect x={-44} y={-16} width={88} height={32} rx={4} fill="none" stroke={stampColor} strokeWidth={4} />
        <text x={0} y={8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill={stampColor}>{stamp}</text>
      </g>
    )}
  </g>
);

// HOOK 1 — le manager jongle avec trois téléphones en coulisses
export const SManager: React.FC<{ t: number }> = ({ t }) => (
  <Cam s={interpolate(t, [0, 90], [1.05, 1.18], clamp)} cx={320} cy={205}>
    <Room wall="#2A2438" floor="#3A3048" />
    <rect x={60} y={70} width={170} height={110} rx={6} fill="#151320" stroke="#4A4060" strokeWidth={3} />
    <text x={145} y={133} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} fill="#F2C14E">BACKSTAGE</text>
    <rect x={180} y={262} width={300} height={16} rx={4} fill="#6E4B32" />
    <Person x={330} y={175} s={1.15} {...MAN} t={t} armUp={0.6} />
    {[0, 1, 2].map((i) => {
      const a = t / 6 + i * 2.1;
      return (
        <g key={i} transform={`translate(${330 + Math.cos(a) * 110} ${95 + Math.sin(a) * 26}) rotate(${Math.sin(a) * 20})`}>
          <rect x={-12} y={-20} width={24} height={40} rx={5} fill="#16171D" />
          <rect x={-9} y={-15} width={18} height={28} rx={2} fill={i === 1 ? "#4FC3F7" : "#FFE082"} />
        </g>
      );
    })}
  </Cam>
);

// HOOK 2 — « libérer l'artiste » : l'artiste seul en cabine, casque, ondes sonores
export const SStudio: React.FC<{ t: number }> = ({ t }) => (
  <Cam s={interpolate(t, [0, 80], [1.3, 1.05], clamp)} cx={320} cy={200}>
    <Room wall="#14202E" floor="#1B2A3A" />
    <rect x={120} y={40} width={400} height={250} rx={14} fill="#1E3346" stroke="#2F5272" strokeWidth={4} />
    {Array.from({ length: 14 }).map((_, i) => {
      const h = 18 + Math.abs(Math.sin(t / 4 + i * 0.8)) * 60;
      return <rect key={i} x={150 + i * 26} y={170 - h / 2} width={12} height={h} rx={6} fill="#F2C14E" opacity={0.35} />;
    })}
    <rect x={312} y={150} width={8} height={140} fill="#3A3A40" />
    <circle cx={316} cy={140} r={16} fill="#2A2A30" stroke="#8A8A94" strokeWidth={3} />
    <Person x={250} y={190} s={1.15} {...ART} t={t} turn={1} />
    <path d="M226 128 Q250 100 274 128" stroke="#16171D" strokeWidth={7} fill="none" />
    <Chip x={460} y={70} text="♪ 100 % MUSIQUE" bg="#E3121B" size={20} s={pop(t, 20)} />
  </Cam>
);

// BUZZ 1 — il commence à exploser : vues qui grimpent, notifications
export const SRise: React.FC<{ t: number }> = ({ t }) => {
  const views = Math.round(interpolate(t, [0, 70], [1200, 2_400_000], { ...clamp, easing: (x) => x * x }));
  const fmt = views > 1e6 ? `${(views / 1e6).toFixed(1).replace(".", ",")} M` : views > 1e3 ? `${Math.round(views / 1e3)} k` : `${views}`;
  return (
    <Cam s={1.05} cx={320} cy={200}>
      <Room wall="#1A1530" floor="#241E3E" />
      <path d={`M60 330 ${Array.from({ length: 12 }).map((_, i) => `L${60 + i * 46} ${330 - Math.pow(i / 11, 2.2) * 260 * ease(t, 0, 60)}`).join(" ")}`} stroke="#E3121B" strokeWidth={7} fill="none" strokeLinejoin="round" />
      <Person x={180} y={200} s={1.1} {...ART} t={t} armUp={0.9} />
      <Chip x={440} y={80} text={`${fmt} VUES`} bg="#FFFFFF" color="#1E1B18" size={30} />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${470} ${160 + i * 54})`} opacity={pop(t, 20 + i * 10)}>
          <rect x={-120} y={-20} width={240} height={40} rx={10} fill="#2C2648" />
          <text x={-104} y={7} fontFamily={FONT} fontWeight={800} fontSize={17} fill="#F4EFE6">{["🔔 +12 000 abonnés", "🔥 Top tendances", "📩 54 messages"][i]}</text>
        </g>
      ))}
    </Cam>
  );
};

// BUZZ 2 — les offres arrivent : une salle, une marque, un label
export const SOffers: React.FC<{ t: number; k1: number; k2: number; k3: number }> = ({ t, k1, k2, k3 }) => {
  const card = (k: number, x: number, color: string, label: string, icon: React.ReactNode) => {
    const a = pop(t, k, 11);
    return (
      <g transform={`translate(${x} ${130 + (1 - a) * -160}) rotate(${(1 - a) * 20})`} opacity={a}>
        <rect x={-78} y={-70} width={156} height={140} rx={12} fill={color} />
        <g transform="translate(0 -14)">{icon}</g>
        <text x={0} y={52} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill="#FFFFFF">{label}</text>
      </g>
    );
  };
  return (
    <Cam s={1.02} cx={320} cy={210}>
      <Room wall="#241A14" floor="#30241B" />
      <Person x={320} y={250} s={1.05} {...ART} t={t} />
      {card(k1, 120, "#5E3C1C", "UNE SALLE", <path d="M-36 20 L-36 -10 L0 -34 L36 -10 L36 20 Z M-12 20 L-12 0 L12 0 L12 20" fill="#F2C14E" />)}
      {card(k2, 320, "#4A4D55", "UNE MARQUE", <path d="M-30 -24 L-12 -32 Q0 -22 12 -32 L30 -24 L38 -4 L24 0 L24 30 L-24 30 L-24 0 L-38 -4 Z" fill="#F4EFE6" />)}
      {card(k3, 520, "#2B2B33", "UN LABEL", <g><circle r={30} fill="#16171D" stroke="#F2C14E" strokeWidth={3} /><circle r={9} fill="#E3121B" /></g>)}
    </Cam>
  );
};

// PIÈGE — il signe tout sans lire ; le manager arrive et l'arrête
export const SSign: React.FC<{ t: number; kMan: number }> = ({ t, kMan }) => {
  const m = ease(t, kMan, kMan + 20);
  return (
    <Cam s={interpolate(t, [0, kMan, kMan + 25], [1.15, 1.2, 1.0], clamp)} cx={interpolate(m, [0, 1], [260, 320])} cy={210}>
      <Room wall="#2B2230" floor="#3A2E3E" />
      <rect x={110} y={262} width={320} height={14} rx={4} fill="#8A6344" />
      <Person x={200} y={175} s={1.05} {...ART} t={t} turn={1} armUp={0.15} />
      {Array.from({ length: 6 }).map((_, i) => {
        const at = 6 + i * 9;
        return <Paper key={i} x={300 + (i % 3) * 30} y={225 - i * 7} r={-8 + i * 5} s={0.8} title="CONTRAT" stamp={t > at ? "OUI" : undefined} o={pop(t, at - 6)} />;
      })}
      <g transform={`translate(${interpolate(m, [0, 1], [720, 500])} 0)`}>
        <Person x={0} y={175} s={1.05} {...MAN} t={t} turn={-1} armUp={0.5 * m} />
      </g>
      <Chip x={330} y={60} text="SANS LIRE !" bg="#E3121B" size={26} s={pop(t, 14)} o={1 - m} />
      <Chip x={430} y={60} text="STOP ✋" bg="#1F2340" size={26} s={pop(t, kMan + 10)} o={m} />
    </Cam>
  );
};

// JOB — le bureau du manager : trier, refuser, négocier, programmer, recruter
export const SJob: React.FC<{ t: number; k: number[] }> = ({ t, k }) => {
  const cachet = Math.round(interpolate(t, [k[2], k[2] + 24], [2000, 3500], clamp) / 100) * 100;
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#1C2236" floor="#262E48" />
      <Person x={90} y={200} s={0.95} {...MAN} t={t} turn={1} />
      {/* 1 trier / 2 refuser */}
      <g opacity={pop(t, k[0])}>
        <Paper x={210} y={110} s={0.7} title="OFFRE" stamp={t > k[1] ? "NON" : undefined} />
        <Paper x={270} y={110} s={0.7} r={6} title="OFFRE" stamp={t > k[1] + 6 ? "OUI" : undefined} stampColor="#2E7D4F" />
      </g>
      {/* 3 cachet négocié */}
      <g transform="translate(450 80)" opacity={pop(t, k[2])}>
        <rect x={-100} y={-34} width={200} height={68} rx={10} fill="#FFFFFF" />
        <text x={0} y={-10} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={14} fill="#6B6358">CACHET NÉGOCIÉ</text>
        <text x={0} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#2E7D4F">{cachet.toLocaleString("fr-FR")} €</text>
      </g>
      {/* 4 agenda de concerts */}
      <g transform="translate(250 270)" opacity={pop(t, k[3])}>
        <rect x={-90} y={-60} width={180} height={120} rx={8} fill="#F4EFE6" />
        <rect x={-90} y={-60} width={180} height={26} rx={8} fill="#E3121B" />
        <text x={0} y={-41} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={14} fill="#FFF">CONCERTS</text>
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={-78 + (i % 6) * 27} y={-24 + Math.floor(i / 6) * 38} width={22} height={30} rx={3} fill={t > k[3] + 4 + i * 2 && i % 2 === 0 ? "#2E7D4F" : "#D9CFBF"} />
        ))}
      </g>
      {/* 5 équipe */}
      {["BOOKER", "PRESSE", "DA"].map((r, i) => (
        <g key={r} transform={`translate(${430 + i * 64} 260)`} opacity={pop(t, k[4] + i * 5)}>
          <circle cy={-18} r={20} fill={["#5E3C1C", "#4A4D55", "#2E7D4F"][i]} />
          <circle cy={-24} r={8} fill="#F4EFE6" />
          <path d="M-12 -4 Q0 -16 12 -4" fill="#F4EFE6" />
          <text y={22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={13} fill="#F4EFE6">{r}</text>
        </g>
      ))}
    </Cam>
  );
};

// PROD — le producteur paie le studio ; en échange, l'enregistrement (le master) est à lui
export const SProducer: React.FC<{ t: number; kOwn: number }> = ({ t, kOwn }) => {
  const own = ease(t, kOwn, kOwn + 18);
  return (
    <Cam s={interpolate(t, [0, kOwn, kOwn + 30], [1.0, 1.05, 1.15], clamp)} cx={interpolate(own, [0, 1], [300, 380])} cy={200}>
      <Room wall="#16261E" floor="#1F3428" />
      {/* console de studio */}
      <rect x={250} y={210} width={240} height={60} rx={8} fill="#2A2A30" />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={262 + i * 22} y={222 + (Math.sin(t / 5 + i) + 1) * 8} width={10} height={14} rx={2} fill="#F2C14E" />)}
      <Person x={130} y={180} s={1.05} {...PRO} t={t} turn={1} armUp={0.3} />
      {[0, 1, 2].map((i) => {
        const a = ease(t, 8 + i * 8, 26 + i * 8);
        return <Money key={i} x={interpolate(a, [0, 1], [170, 330 + i * 30])} y={interpolate(a, [0, 1], [150, 190]) - Math.sin(a * Math.PI) * 40} w={70} label="€" rot={a * 20} />;
      })}
      {/* disque d'or = l'enregistrement */}
      <g transform={`translate(${interpolate(own, [0, 1], [400, 470])} ${interpolate(own, [0, 1], [130, 110])}) scale(${0.8 + 0.3 * own})`} opacity={ease(t, kOwn - 10, kOwn)}>
        <circle r={56} fill="#F2C14E" />
        <circle r={40} fill="none" stroke="#C9A04A" strokeWidth={3} />
        <circle r={12} fill="#16171D" />
      </g>
      <Chip x={470} y={210} text="PROPRIÉTÉ DU PRODUCTEUR" bg="#2E7D4F" size={17} o={own} />
    </Cam>
  );
};

// COMMISSION — 0 € investi ; puis une part de chaque gain ; et zéro si l'artiste gagne zéro
export const SCommission: React.FC<{ t: number; kPct: number; kZero: number }> = ({ t, kPct, kZero }) => {
  const zero = ease(t, kZero, kZero + 14);
  const gain = Math.round(interpolate(t, [kPct, kPct + 30], [0, 1000], clamp) * (1 - zero));
  const part = Math.round(gain * 0.1);
  return (
    <Cam s={1.02} cx={320} cy={205}>
      <Room wall="#1E1B2C" floor="#2A2540" />
      <Person x={140} y={180} s={1.05} {...ART} t={t} turn={1} />
      <Person x={500} y={180} s={1.05} {...MAN} t={t} turn={-1} />
      {/* poches vides */}
      <g transform="translate(500 120)" opacity={1 - ease(t, kPct - 6, kPct)}>
        <Chip x={0} y={-60} text="0 € INVESTI" bg="#E3121B" size={22} s={pop(t, 4)} />
      </g>
      {/* compteurs */}
      <g opacity={ease(t, kPct - 4, kPct + 4)}>
        <Chip x={140} y={40} text={`GAGNE ${gain.toLocaleString("fr-FR")} €`} bg={zero > 0.5 ? "#6B6358" : "#2E7D4F"} size={20} />
        <Chip x={500} y={40} text={`TOUCHE ${part} €`} bg={zero > 0.5 ? "#6B6358" : "#1F2340"} size={20} />
        <path d="M230 40 L405 40" stroke="#F2C14E" strokeWidth={4} strokeDasharray="10 8" strokeDashoffset={-t * 2} />
        <text x={318} y={28} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={18} fill="#F2C14E">%</text>
      </g>
      {zero > 0 && <text x={320} y={300} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={64} fill="#E3121B" opacity={zero}>0 = 0</text>}
    </Cam>
  );
};

// LOI — le Code du travail plafonne : deux jauges 10 % / 15 %
export const SLaw: React.FC<{ t: number; k10: number; k15: number }> = ({ t, k10, k15 }) => {
  const g = (k: number, v: number, x: number, label: string, color: string) => {
    const a = ease(t, k, k + 20);
    return (
      <g transform={`translate(${x} 300)`}>
        <rect x={-50} y={-220} width={100} height={220} rx={10} fill="#22253A" />
        <rect x={-50} y={-220 * (v / 15) * a} width={100} height={220 * (v / 15) * a} rx={10} fill={color} />
        <text x={0} y={-230 - 220 * (v / 15) * a + 220} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#F4EFE6" opacity={a}>{Math.round(v * a)} %</text>
        <text x={0} y={30} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={15} fill="#F4EFE6" opacity={a}>{label}</text>
      </g>
    );
  };
  return (
    <Cam s={1.0} cx={320} cy={190}>
      <Room wall="#141626" floor="#1C1F34" />
      <g transform={`translate(130 150) rotate(${-6 + Math.sin(t / 20) * 2})`}>
        <rect x={-70} y={-90} width={140} height={180} rx={8} fill="#8C1D18" />
        <rect x={-60} y={-80} width={8} height={160} fill="#6A1410" />
        <text x={8} y={-20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={17} fill="#F2C14E">CODE DU</text>
        <text x={8} y={4} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={17} fill="#F2C14E">TRAVAIL</text>
        <text x={8} y={40} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={12} fill="#F4EFE6">AGENT ARTISTIQUE</text>
      </g>
      {g(k10, 10, 360, "MAXIMUM", "#2E7D4F")}
      {g(k15, 15, 520, "+ CARRIÈRE", "#C9A04A")}
      <line x1={290} y1={80} x2={590} y2={80} stroke="#E3121B" strokeWidth={3} strokeDasharray="8 6" opacity={ease(t, k15 + 16, k15 + 24)} />
      <text x={590} y={70} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={14} fill="#E3121B" opacity={ease(t, k15 + 16, k15 + 24)}>PLAFOND</text>
    </Cam>
  );
};

// EXEMPLE — une salle, un cachet, la part du manager (10 à 15 %) et ce qu'il reste à l'artiste
export const SVenue: React.FC<{ t: number; size: "bar" | "prive" | "arena"; fee: number }> = ({ t, size, fee }) => {
  const lo = fee * 0.1;
  const hi = fee * 0.15;
  const a = ease(t, 14, 40);
  const fmt = (n: number) => Math.round(n).toLocaleString("fr-FR");
  const wall = size === "arena" ? "#0B0B18" : size === "prive" ? "#1E1426" : "#2A1C14";
  const zoom = size === "arena" ? interpolate(t, [0, 80], [1.0, 0.86], clamp) : interpolate(t, [0, 80], [1.1, 1.0], clamp);
  return (
    <Cam s={zoom} cx={320} cy={200}>
      <rect x={-300} y={-300} width={1240} height={1000} fill={wall} />
      <Beams t={t} color={size === "arena" ? "#9CC2FF" : "#FFD58A"} />
      <rect x={size === "bar" ? 230 : 170} y={252} width={size === "bar" ? 180 : 300} height={16} rx={4} fill="#3A3A46" />
      <Person x={320} y={172} s={size === "bar" ? 0.8 : 0.75} {...ART} t={t} mic />
      {size === "bar" && <Crowd t={t} y={330} n={5} />}
      {size === "prive" && <Crowd t={t} y={330} n={8} />}
      {size === "arena" && (
        <>
          <Crowd t={t} y={260} n={16} scale={0.55} phones />
          <Crowd t={t + 7} y={320} n={13} scale={0.75} phones />
          <Crowd t={t + 3} y={390} n={10} scale={1} phones />
        </>
      )}
      <Chip x={320} y={52} text={`CACHET ${fmt(fee)} €`} bg="#F4EFE6" color="#1E1B18" size={28} s={pop(t, 2)} />
      <g opacity={a}>
        <Chip x={175} y={112} text={`MANAGER ${fmt(lo * a)} à ${fmt(hi * a)} €`} bg="#1F2340" size={19} />
        <Chip x={465} y={112} text={`ARTISTE ${fmt(fee - hi * a)} à ${fmt(fee - lo * a)} €`} bg="#2E7D4F" size={19} />
      </g>
    </Cam>
  );
};

// BILAN — le producteur pousse l'argent, le manager fait monter l'artiste marche après marche
export const SBilan: React.FC<{ t: number; kMan: number }> = ({ t, kMan }) => {
  const climb = ease(t, kMan, kMan + 40);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <rect x={-200} y={-200} width={520} height={800} fill="#16261E" />
      <rect x={320} y={-200} width={520} height={800} fill="#1C2236" />
      <line x1={320} y1={-200} x2={320} y2={600} stroke="#F2C14E" strokeWidth={3} />
      {/* gauche : producteur + chariot d'argent */}
      <Person x={90} y={200} s={0.95} {...PRO} t={t} turn={1} armUp={0.2} />
      <g transform={`translate(${170 + Math.sin(t / 10) * 6} 270)`}>
        <rect x={-50} y={-30} width={100} height={44} rx={6} fill="#6E4B32" />
        {[0, 1, 2].map((i) => <Money key={i} x={-26 + i * 26} y={-40 - i * 4} w={56} label="€" rot={-6 + i * 6} />)}
        <circle cx={-32} cy={18} r={9} fill="#16171D" />
        <circle cx={32} cy={18} r={9} fill="#16171D" />
      </g>
      <Chip x={160} y={40} text="AVANCE L'ARGENT" bg="#2E7D4F" size={18} />
      {/* droite : escalier de la carrière */}
      {[0, 1, 2, 3].map((i) => <rect key={i} x={380 + i * 56} y={300 - i * 50} width={56} height={100 + i * 50} fill="#2A3352" stroke="#3A4570" strokeWidth={2} />)}
      <Person x={interpolate(climb, [0, 1], [400, 548])} y={interpolate(climb, [0, 1], [210, 60])} s={0.75} {...ART} t={t} armUp={climb} />
      <Person x={360} y={210} s={0.8} {...MAN} t={t} turn={1} armUp={0.6} />
      <Chip x={480} y={40} text="FAIT AVANCER LA CARRIÈRE" bg="#1F2340" size={16} o={ease(t, kMan - 4, kMan + 6)} />
    </Cam>
  );
};

// CTA — manager ou producteur ? deux portraits face à face, compteur de votes
export const SVote: React.FC<{ t: number }> = ({ t }) => {
  const a = 50 + Math.sin(t / 12) * 12;
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <rect x={-200} y={-200} width={520} height={800} fill="#1C2236" />
      <rect x={320} y={-200} width={520} height={800} fill="#16261E" />
      <Person x={170} y={190} s={1.2} {...MAN} t={t} turn={1} />
      <Person x={470} y={190} s={1.2} {...PRO} t={t} turn={-1} />
      <Chip x={170} y={40} text="A · MANAGER" bg="#1F2340" size={22} />
      <Chip x={470} y={40} text="B · PRODUCTEUR" bg="#2E7D4F" size={22} />
      <circle cx={320} cy={200} r={44} fill="#E3121B" />
      <text x={320} y={214} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={38} fill="#FFF">VS</text>
      <rect x={60} y={350} width={520} height={18} rx={9} fill="#2E7D4F" />
      <rect x={60} y={350} width={520 * (a / 100)} height={18} rx={9} fill="#3A4A8C" />
    </Cam>
  );
};
