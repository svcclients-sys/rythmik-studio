import React from "react";
import { interpolate, spring } from "remotion";
import { Beams, Cam, Chip, FONT, Person, clamp, ease } from "./Scenes";
import { Phone } from "./ScenesStream";

// Scènes des vidéos courtes inédites : « 1 000 écoutes sur Spotify » et « pourquoi le vendredi ».
const pop = (t: number, at: number, d = 12) => spring({ frame: t - at, fps: 30, config: { damping: d } });
const T: React.FC<{ x?: number; y: number; size: number; fill?: string; children: React.ReactNode; o?: number }> = ({ x = 0, y, size, fill = "#F4EFE6", children, o = 1 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={size} fill={fill} opacity={o}>{children}</text>
);
const Room: React.FC<{ wall: string; floor: string; y?: number }> = ({ wall, floor, y = 320 }) => (
  <g><rect x={-300} y={-300} width={1240} height={1000} fill={wall} /><rect x={-300} y={y} width={1240} height={500} fill={floor} /></g>
);
const Disc: React.FC<{ x: number; y: number; r: number; t: number; c: string }> = ({ x, y, r, t, c }) => (
  <g transform={`translate(${x} ${y}) rotate(${t * 2})`}>
    <circle r={r} fill="#111116" /><circle r={r * 0.7} fill="none" stroke="#2A2A32" strokeWidth={1.5} /><circle r={r * 0.32} fill={c} /><circle r={r * 0.07} fill="#0B0B10" />
  </g>
);
const Coin: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 11, o = 1 }) => (
  <g opacity={o}><circle cx={x} cy={y} r={r} fill="#F2C14E" stroke="#B88A2A" strokeWidth={2} /><T x={x} y={y + r * 0.38} size={r * 1.05} fill="#8A6420">€</T></g>
);
const ART = { shirt: "#7B3FC4", skin: "#6B3E26" } as const;

// ───────── 1 000 écoutes ─────────

// HOOK — compteur bloqué à 999, jauge à un cheveu de 1 000, « 0 € »
export const KThreshold: React.FC<{ t: number; kRien: number }> = ({ t, kRien }) => {
  const n = Math.round(interpolate(t, [4, 40], [0, 999], clamp));
  const z = pop(t, kRien - 2, 9);
  return (
    <Cam s={interpolate(t, [0, 120], [1.0, 1.1], clamp)} cx={320} cy={200}>
      <Room wall="#13261C" floor="#13261C" />
      <Phone x={150} y={200} s={0.85} t={t} r={-4} count={String(n)} />
      <rect x={290} y={180} width={300} height={36} rx={18} fill="#22253A" />
      <rect x={290} y={180} width={300 * (n / 1000)} height={36} rx={18} fill="#2E7D4F" />
      <line x1={590} y1={160} x2={590} y2={236} stroke="#F2C14E" strokeWidth={5} />
      <T x={565} y={150} size={20} fill="#F2C14E">1 000</T>
      <g transform={`translate(440 300) rotate(-6) scale(${z})`}>
        <rect x={-90} y={-36} width={180} height={72} rx={12} fill="#E3121B" />
        <T y={14} size={42} fill="#FFFFFF">0 €</T>
      </g>
    </Cam>
  );
};

// RÈGLE — 12 mois qui se remplissent, seuil 1 000 ▶, « royalties d'enregistrement »
export const KRule: React.FC<{ t: number; kAvril: number; kMille: number; kRoy: number }> = ({ t, kAvril, kMille, kRoy }) => {
  const fill = ease(t, kMille - 4, kMille + 30);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#141628" floor="#141628" />
      <Chip x={150} y={44} text="DEPUIS AVRIL 2024" bg="#1DB954" color="#0B0B10" size={18} s={pop(t, kAvril - 2)} />
      {Array.from({ length: 12 }).map((_, i) => {
        const on = fill * 12 > i;
        return (
          <g key={i} transform={`translate(${70 + (i % 6) * 60} ${110 + Math.floor(i / 6) * 70})`}>
            <rect x={-24} y={-26} width={48} height={52} rx={6} fill={on ? "#2E7D4F" : "#2A2A36"} />
            <rect x={-24} y={-26} width={48} height={12} rx={4} fill={on ? "#1F5C3A" : "#3A3A46"} />
            <T y={18} size={16} fill="#FFFFFF">{i + 1}</T>
          </g>
        );
      })}
      <T x={225} y={268} size={16} fill="#B8C0D8">12 DERNIERS MOIS</T>
      <g transform={`translate(520 150) scale(${pop(t, kMille - 2)})`}>
        <rect x={-95} y={-50} width={190} height={100} rx={14} fill="#F4EFE6" />
        <T y={-4} size={34} fill="#1E1B18">≥ 1 000 ▶</T>
        <T y={28} size={14} fill="#5A5248">ÉCOUTES</T>
      </g>
      <Chip x={520} y={260} text="= ROYALTIES" bg="#2E7D4F" size={18} s={pop(t, kRoy - 2)} o={ease(t, kRoy - 4, kRoy + 4)} />
      <Chip x={320} y={340} text="ENREGISTREMENT" bg="#3A3A46" size={14} o={ease(t, kRoy, kRoy + 8)} />
    </Cam>
  );
};

// AUDITEURS — une file d'auditeurs, un cadenas : minimum secret
export const KSecret: React.FC<{ t: number; kSecret: number }> = ({ t, kSecret }) => {
  const s = pop(t, kSecret - 2, 10);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#1A1430" floor="#241C40" y={300} />
      {Array.from({ length: 6 }).map((_, i) => (
        <g key={i} opacity={ease(t, 4 + i * 4, 10 + i * 4)}>
          <Person x={60 + i * 62} y={210} s={0.55} shirt={["#E07A2E", "#1F8A8A", "#7B3FC4", "#2E7D4F", "#C9A04A", "#E3121B"][i]} skin={["#7A4A2E", "#5E3A24", "#6B3E26", "#8C5A3A", "#6B3E26", "#C08A64"][i]} t={t + i * 5} />
        </g>
      ))}
      <Chip x={220} y={44} text="AUDITEURS DIFFÉRENTS" bg="#3A4570" size={17} s={pop(t, 4)} />
      <g transform={`translate(520 180) scale(${0.8 + 0.2 * s})`}>
        <path d="M-40 -20 V-50 A40 40 0 0 1 40 -50 V-20" fill="none" stroke="#C9A04A" strokeWidth={14} />
        <rect x={-62} y={-22} width={124} height={100} rx={14} fill="#C9A04A" />
        <T y={46} size={56} fill="#1A1610">?</T>
      </g>
      <Chip x={500} y={330} text="MINIMUM SECRET" bg="#E3121B" size={18} o={s} />
    </Cam>
  );
};

// ARGENT — les pièces des petits titres partent vers les titres qui passent la barre
export const KRedistrib: React.FC<{ t: number; kRedis: number }> = ({ t, kRedis }) => {
  const r = ease(t, kRedis - 6, kRedis + 6);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#13261C" floor="#1A3226" y={320} />
      {[0, 1, 2].map((i) => <Disc key={i} x={90} y={90 + i * 90} r={26} t={t} c="#5A5A6A" />)}
      <Chip x={100} y={350} text="MOINS DE 1 000 ▶" bg="#3A3A46" size={13} />
      <Disc x={500} y={170} r={90} t={t} c="#2E7D4F" />
      <Chip x={500} y={300} text="TITRES ÉLIGIBLES" bg="#2E7D4F" size={15} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const p = ((t + i * 7) % 42) / 42;
        return <Coin key={i} x={interpolate(p, [0, 1], [120, 440])} y={interpolate(p, [0, 1], [90 + (i % 3) * 90, 170]) - Math.sin(p * Math.PI) * 40} o={r * (1 - ease(p, 0.85, 1))} />;
      })}
      <Chip x={300} y={44} text="REDISTRIBUÉ" bg="#C9A04A" color="#1A1610" size={20} o={r} s={0.9 + 0.1 * r} />
    </Cam>
  );
};

// CHIFFRE — anneau 99,5 % « selon Spotify »
export const KPercent: React.FC<{ t: number }> = ({ t }) => {
  const p = ease(t, 4, 40);
  const R = 110;
  const C = 2 * Math.PI * R;
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#141628" floor="#141628" />
      <Beams t={t} color="#9ED9B0" />
      <g transform="translate(320 190) rotate(-90)">
        <circle r={R} fill="none" stroke="#2A2A36" strokeWidth={34} />
        <circle r={R} fill="none" stroke="#1DB954" strokeWidth={34} strokeDasharray={`${C * 0.995 * p} ${C}`} />
      </g>
      <T x={320} y={205} size={52} fill="#FFFFFF">{(99.5 * p).toFixed(1).replace(".", ",")} %</T>
      <T x={320} y={235} size={14} fill="#B8C0D8">DES ÉCOUTES</T>
      <Chip x={320} y={30} text="SELON SPOTIFY" bg="#3A3A46" size={16} s={pop(t, 4)} />
      <Chip x={320} y={355} text="DÉJÀ AU-DESSUS DU SEUIL" bg="#2E7D4F" size={15} o={ease(t, 30, 40)} />
    </Cam>
  );
};

// QUESTION — petit artiste face au seuil
export const KFair: React.FC<{ t: number }> = ({ t }) => (
  <Cam s={1.0} cx={320} cy={200}>
    <Room wall="#1A1430" floor="#241C40" y={310} />
    <Person x={150} y={200} s={0.9} {...ART} t={t} />
    <Chip x={150} y={44} text="PETIT ARTISTE" bg="#7B3FC4" size={16} />
    <rect x={300} y={80} width={20} height={230} rx={6} fill="#F2C14E" />
    <T x={310} y={66} size={20} fill="#F2C14E">1 000 ▶</T>
    <g transform={`translate(480 190) scale(${pop(t, 8, 10)})`}>
      <circle r={70} fill="#E3121B" />
      <T y={-4} size={30} fill="#FFFFFF">JUSTE</T>
      <T y={30} size={30} fill="#FFFFFF">?</T>
    </g>
  </Cam>
);

// ───────── Le vendredi ─────────

const DAYS = ["LUN", "MAR", "MER", "JEU", "VEN", "SAM", "DIM"];

// HOOK / QUESTION — la semaine, le vendredi s'allume, un disque tombe dessus
export const VWeek: React.FC<{ t: number; kVen: number; weekend?: boolean }> = ({ t, kVen, weekend }) => {
  const v = ease(t, kVen - 4, kVen + 8);
  const drop = interpolate(t, [kVen, kVen + 16], [-120, 120], clamp);
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#141628" floor="#1C2038" y={320} />
      {DAYS.map((d, i) => {
        const fri = i === 4;
        const we = weekend && i > 4;
        const hot = (fri && v > 0.5) || (we && v > 0.5);
        return (
          <g key={d} transform={`translate(${62 + i * 86} 210) scale(${fri ? 1 + 0.18 * v : 1})`}>
            <rect x={-38} y={-50} width={76} height={100} rx={10} fill={hot ? (fri ? "#F2C14E" : "#7B3FC4") : "#2A2A36"} />
            <T y={10} size={22} fill={hot ? "#0E1424" : "#B8C0D8"}>{d}</T>
          </g>
        );
      })}
      {!weekend && <Disc x={406} y={drop} r={34} t={t} c="#E3121B" />}
      {weekend && <Chip x={520} y={330} text="WEEK-END" bg="#7B3FC4" size={20} o={v} />}
      <Chip x={406} y={340} text="NOUVEAUTÉS" bg="#E3121B" size={18} o={weekend ? 0 : ease(t, kVen + 14, kVen + 22)} />
    </Cam>
  );
};

// AVANT 2015 — chaque pays son jour
export const VBefore: React.FC<{ t: number; kFr: number; kUs: number }> = ({ t, kFr, kUs }) => {
  const card = (x: number, y: number, pays: string, jour: string, k: number, c: string) => (
    <g transform={`translate(${x} ${y}) scale(${pop(t, k - 2)})`}>
      <rect x={-130} y={-50} width={260} height={100} rx={14} fill="#F4EFE6" />
      <rect x={-130} y={-50} width={16} height={100} rx={6} fill={c} />
      <T x={8} y={-8} size={22} fill="#1E1B18">{pays}</T>
      <T x={8} y={30} size={30} fill={c}>{jour}</T>
    </g>
  );
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#241C10" floor="#241C10" />
      <Chip x={320} y={44} text="AVANT 2015" bg="#C9A04A" color="#1A1610" size={22} s={pop(t, 2)} />
      {card(320, 150, "FRANCE", "LUNDI", kFr, "#2E5BBA")}
      {card(320, 280, "ÉTATS-UNIS", "MARDI", kUs, "#E3121B")}
    </Cam>
  );
};

// LA DATE — 10 juillet 2015, un seul jour pour la planète
export const VDate: React.FC<{ t: number; kUnique: number }> = ({ t, kUnique }) => {
  const u = ease(t, kUnique - 4, kUnique + 12);
  return (
    <Cam s={interpolate(t, [0, 150], [1.0, 1.1], clamp)} cx={320} cy={200}>
      <Room wall="#0E1220" floor="#0E1220" />
      <Beams t={t} color="#F2C14E" />
      <g transform={`translate(190 190) rotate(-4) scale(${pop(t, 4)})`}>
        <rect x={-120} y={-110} width={240} height={220} rx={16} fill="#F4EFE6" />
        <rect x={-120} y={-110} width={240} height={54} rx={14} fill="#E3121B" />
        <T y={-74} size={24} fill="#FFFFFF">JUILLET 2015</T>
        <T y={50} size={110} fill="#1E1B18">10</T>
      </g>
      <g transform="translate(480 190)" opacity={u}>
        <circle r={95} fill="#1F3A6E" stroke="#9CC2FF" strokeWidth={4} />
        <ellipse rx={95} ry={36} fill="none" stroke="#9CC2FF" strokeWidth={2} opacity={0.6} />
        <ellipse rx={40} ry={95} fill="none" stroke="#9CC2FF" strokeWidth={2} opacity={0.6} />
        <line x1={-95} y1={0} x2={95} y2={0} stroke="#9CC2FF" strokeWidth={2} opacity={0.6} />
      </g>
      <Chip x={480} y={330} text="VENDREDI PARTOUT" bg="#F2C14E" color="#1A1610" size={18} o={u} />
    </Cam>
  );
};

// OBJECTIF — les fans du monde entier en même temps, piratage barré
export const VWorld: React.FC<{ t: number; kPirat: number }> = ({ t, kPirat }) => {
  const p = ease(t, kPirat - 4, kPirat + 8);
  const pts = [[-60, -40], [30, -60], [70, 10], [-20, 30], [-75, 20], [10, 70], [55, -30]];
  return (
    <Cam s={1.0} cx={320} cy={200}>
      <Room wall="#0E1220" floor="#0E1220" />
      <g transform="translate(220 190)">
        <circle r={110} fill="#1F3A6E" stroke="#9CC2FF" strokeWidth={4} />
        {pts.map(([x, y], i) => {
          const on = ease(t, 8, 14);
          return <circle key={i} cx={x} cy={y} r={8 + 4 * Math.abs(Math.sin(t / 6 + i))} fill="#F2C14E" opacity={on} />;
        })}
      </g>
      <Chip x={220} y={44} text="AU MÊME MOMENT" bg="#2E7D4F" size={18} s={pop(t, 6)} />
      <g transform={`translate(500 190) scale(${pop(t, kPirat - 2)})`}>
        <rect x={-90} y={-34} width={180} height={68} rx={12} fill="#2A2A36" />
        <T y={10} size={26} fill="#F4EFE6">PIRATAGE</T>
        <line x1={-96} y1={30} x2={96} y2={-30} stroke="#E3121B" strokeWidth={10} opacity={p} />
      </g>
    </Cam>
  );
};
