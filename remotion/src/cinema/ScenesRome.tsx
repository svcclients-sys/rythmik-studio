import React from "react";
import { spring } from "remotion";
import { Cam, Chip, FONT, ease } from "./Scenes";

// Scènes Googjet · « Le Colisée gratuit un dimanche par mois » (Rome). Palette chaude, ciel romain.
const pop = (t: number, at: number, d = 12) => spring({ frame: t - at, fps: 30, config: { damping: d } });
const T: React.FC<{ x?: number; y: number; size: number; fill?: string; children: React.ReactNode; o?: number }> = ({ x = 0, y, size, fill = "#2A1A12", children, o = 1 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={size} fill={fill} opacity={o}>{children}</text>
);
const GREEN = "#2E7D4F";
const GOLD = "#C9A04A";
const RED = "#B4532F";
const Sky: React.FC<{ t: number; top?: string; bottom?: string }> = ({ t, top = "#F6C98B", bottom = "#F3E3C8" }) => (
  <g>
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bottom} /></linearGradient>
    </defs>
    <rect x={-300} y={-300} width={1240} height={1000} fill="url(#sky)" />
    <circle cx={540 - t * 0.2} cy={70} r={34} fill="#FFF2D6" opacity={0.9} />
    <rect x={-300} y={320} width={1240} height={400} fill="#D9B48A" />
  </g>
);
// Colisée stylisé (anneau d'arches)
const Colosseum: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-150 0 V-110 Q0 -150 150 -110 V0 Z" fill="#D8B98E" />
    <path d="M60 -128 Q110 -122 150 -110 V0 H60 Z" fill="#B99366" />
    {[0, 1, 2].map((r) =>
      Array.from({ length: 9 }).map((_, i) => (
        <rect key={`${r}-${i}`} x={-138 + i * 31} y={-100 + r * 33} width={18} height={24} rx={9} fill="#7A5A3A" opacity={0.85} />
      )),
    )}
    <rect x={-155} y={-4} width={310} height={8} fill="#A88560" />
  </g>
);
const Dome: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-40} width={180} height={40} fill="#E8D9BE" />
    {[-70, -40, -10, 20, 50].map((cx) => <rect key={cx} x={cx} y={-36} width={14} height={36} fill="#CDBB98" />)}
    <rect x={-60} y={-70} width={120} height={30} fill="#E0CFAF" />
    <path d="M-55 -70 Q0 -170 55 -70 Z" fill="#9FB3B0" />
    <rect x={-6} y={-178} width={12} height={22} fill="#E0CFAF" /><circle cy={-184} r={6} fill={GOLD} />
  </g>
);
const Trevi: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-80} y={-110} width={160} height={110} fill="#EFE3CC" />
    {[-60, -25, 10, 45].map((cx) => <rect key={cx} x={cx} y={-104} width={14} height={80} fill="#D9C9A8" />)}
    <path d="M-90 0 Q0 -24 90 0 V20 H-90 Z" fill="#5FA8C8" />
    {[0, 1, 2].map((i) => <path key={i} d={`M${-40 + i * 40} -20 q 6 ${-10 - 4 * Math.sin(t / 4 + i)} 12 0`} stroke="#BFE3F2" strokeWidth={3} fill="none" />)}
  </g>
);
const Ticket: React.FC<{ x: number; y: number; s: number; label: string; price: React.ReactNode }> = ({ x, y, s, label, price }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(-6)`}>
    <rect x={-110} y={-62} width={220} height={124} rx={14} fill="#FFF8EA" stroke="#2A1A12" strokeWidth={3} />
    <line x1={50} y1={-58} x2={50} y2={58} stroke="#2A1A12" strokeWidth={2} strokeDasharray="6 6" />
    <T x={-30} y={-18} size={20}>{label}</T>
    <g>{price}</g>
  </g>
);

// ACCROCHE — le Colisée, un billet qui passe à 0 €
export const RHook: React.FC<{ t: number; kGratuit: number; kDimanche: number }> = ({ t, kGratuit, kDimanche }) => {
  const g = pop(t, kGratuit - 2, 9);
  const d = pop(t, kDimanche - 2);
  return (
    <Cam s={1 + 0.06 * ease(t, 0, 90)} cx={320} cy={200}>
      <Sky t={t} />
      <Colosseum x={200} y={320} s={1.1} />
      <Ticket x={470} y={160} s={0.6 + 0.4 * g} label="COLISÉE" price={<T x={-30} y={34} size={46} fill={GREEN}>0 €</T>} />
      <Chip x={470} y={300} text="1 DIMANCHE PAR MOIS" bg={GREEN} size={22} s={d} />
    </Cam>
  );
};

// PROBLÈME 1 — les monuments font rêver… puis le budget grimpe
export const RLandmarks: React.FC<{ t: number; kColisee: number; kVatican: number; kTrevi: number }> = ({ t, kColisee, kVatican, kTrevi }) => (
  <Cam s={1} cx={320} cy={200}>
    <Sky t={t} />
    <g opacity={pop(t, kColisee - 2)}><Colosseum x={130} y={320} s={0.75} /></g>
    <g opacity={pop(t, kVatican - 2)}><Dome x={330} y={320} s={1} /></g>
    <g opacity={pop(t, kTrevi - 2)}><Trevi x={520} y={320} s={0.9} t={t} /></g>
    <T x={320} y={60} size={34} fill="#5A3A20" o={ease(t, 2, 12)}>ROMA</T>
  </Cam>
);
export const RBudget: React.FC<{ t: number; kVol: number; kHotel: number; kEntrees: number }> = ({ t, kVol, kHotel, kEntrees }) => {
  const rows = [
    { k: kVol, l: "VOL", c: "#3A6EA5" },
    { k: kHotel, l: "HÔTEL", c: "#7B3FC4" },
    { k: kEntrees, l: "ENTRÉES", c: RED },
  ];
  return (
    <Cam s={1} cx={320} cy={200}>
      <rect x={-300} y={-300} width={1240} height={1000} fill="#F3E3C8" />
      {rows.map((r, i) => {
        const s = pop(t, r.k - 2);
        return (
          <g key={i} transform={`translate(230 ${300 - i * 78}) scale(${s})`}>
            <rect x={-120} y={-34} width={240} height={68} rx={12} fill={r.c} />
            <T y={12} size={30} fill="#fff">{r.l}</T>
          </g>
        );
      })}
      <g opacity={pop(t, kEntrees + 4)}>
        <path d="M470 320 V110" stroke={RED} strokeWidth={14} />
        <path d="M440 130 L470 80 L500 130 Z" fill={RED} />
        <T x={470} y={360} size={28} fill={RED}>BUDGET</T>
      </g>
    </Cam>
  );
};

// PROBLÈME 2 — « l'entrée ne coûte pas un centime »
export const RZero: React.FC<{ t: number; kCentime: number }> = ({ t, kCentime }) => {
  const z = pop(t, kCentime - 2, 9);
  return (
    <Cam s={1.05} cx={320} cy={200}>
      <rect x={-300} y={-300} width={1240} height={1000} fill="#F3E3C8" />
      <Ticket x={320} y={190} s={1.3} label="ENTRÉE" price={
        <g>
          <T x={-30} y={34} size={40} fill="#8A7A6A" o={1 - z}>€€€</T>
          <T x={-30} y={34} size={52} fill={GREEN} o={z}>0 €</T>
        </g>
      } />
      <Chip x={320} y={60} text="CERTAINS JOURS" bg={GREEN} size={24} s={pop(t, 4)} />
    </Cam>
  );
};

// Calendrier : 1er dimanche (vert) et/ou dernier dimanche (or)
export const RCalendar: React.FC<{ t: number; kFirst?: number; kLast?: number; title: string; note?: string; kNote?: number; dark?: boolean }> = ({ t, kFirst, kLast, title, note, kNote, dark }) => {
  const days = ["L", "M", "M", "J", "V", "S", "D"];
  const W = 56;
  const x0 = 320 - 3.5 * W;
  const f = kFirst !== undefined ? pop(t, kFirst - 2, 10) : 0;
  const l = kLast !== undefined ? pop(t, kLast - 2, 10) : 0;
  return (
    <Cam s={1} cx={320} cy={200}>
      <rect x={-300} y={-300} width={1240} height={1000} fill={dark ? "#141B33" : "#F3E3C8"} />
      <rect x={x0 - 14} y={54} width={7 * W + 28} height={300} rx={18} fill="#FFF8EA" stroke="#D9C5A6" strokeWidth={3} />
      <rect x={x0 - 14} y={54} width={7 * W + 28} height={44} rx={18} fill={RED} />
      <T x={320} y={84} size={24} fill="#fff">{title}</T>
      {days.map((d, i) => <T key={i} x={x0 + W / 2 + i * W} y={124} size={18} fill="#8A6A4A">{d}</T>)}
      {Array.from({ length: 5 }).map((_, r) =>
        days.map((_, c) => {
          const sun = c === 6;
          const hiF = sun && r === 0;
          const hiL = sun && r === 4;
          const k = hiF ? f : hiL ? l : 0;
          return (
            <g key={`${r}-${c}`} transform={`translate(${x0 + W / 2 + c * W} ${150 + r * 42})`}>
              <rect x={-22} y={-17} width={44} height={34} rx={8} fill={hiF ? GREEN : hiL ? GOLD : sun ? "#EAD9BE" : "#F6EDDC"} opacity={hiF || hiL ? 0.25 + 0.75 * k : 1} transform={`scale(${hiF || hiL ? 1 + 0.25 * k : 1})`} />
              {(hiF || hiL) && <T y={7} size={16} fill="#fff" o={k}>0 €</T>}
            </g>
          );
        }),
      )}
      {note && <Chip x={320} y={372} text={note} bg="#2A1A12" size={18} s={pop(t, (kNote ?? 30) - 2)} />}
    </Cam>
  );
};

// SOLUTION 2 — Colisée + Forum, places limitées
export const RSites: React.FC<{ t: number; kForum: number; kLimit: number; kSite: number }> = ({ t, kForum, kLimit, kSite }) => (
  <Cam s={1} cx={320} cy={200}>
    <Sky t={t} top="#F2B97A" />
    <Colosseum x={190} y={320} s={0.95} />
    {[400, 440, 480].map((x, i) => (
      <g key={x} opacity={pop(t, kForum - 2 + i * 3)}>
        <rect x={x} y={200} width={22} height={120} fill="#E8D9BE" /><rect x={x - 6} y={192} width={34} height={10} fill="#D9C5A6" />
      </g>
    ))}
    <Chip x={190} y={60} text="COLISÉE ✓" bg={GREEN} size={22} s={pop(t, 4)} />
    <Chip x={450} y={150} text="FORUM ✓" bg={GREEN} size={22} s={pop(t, kForum)} />
    <Chip x={320} y={356} text="PLACES LIMITÉES" bg={RED} size={22} s={pop(t, kLimit - 2)} />
    <Chip x={460} y={60} text="SITE OFFICIEL" bg="#2A1A12" size={20} s={pop(t, kSite - 2)} />
  </Cam>
);

// SURPRISE — Musées du Vatican, dernier dimanche, 9 h – 14 h
export const RVatican: React.FC<{ t: number; kSixtine: number; kDernier: number; kHeure: number }> = ({ t, kSixtine, kDernier, kHeure }) => {
  const h = pop(t, kHeure - 2);
  const ang = ease(t, kHeure, kHeure + 40) * 150;
  return (
    <Cam s={1 + 0.04 * ease(t, 0, 120)} cx={320} cy={200}>
      <Sky t={t} top="#E9B98A" />
      <Dome x={190} y={320} s={1.5} />
      <Chip x={190} y={60} text="CHAPELLE SIXTINE" bg="#3A4570" size={20} s={pop(t, kSixtine - 2)} />
      <Chip x={470} y={110} text="DERNIER DIMANCHE" bg={GOLD} color="#2A1A12" size={20} s={pop(t, kDernier - 2)} />
      <g transform={`translate(470 230) scale(${h})`}>
        <circle r={62} fill="#FFF8EA" stroke="#2A1A12" strokeWidth={4} />
        <path d={`M0 0 L${50 * Math.sin((ang * Math.PI) / 180)} ${-50 * Math.cos((ang * Math.PI) / 180)}`} stroke={RED} strokeWidth={6} strokeLinecap="round" />
        <path d="M0 0 L0 -36" stroke="#2A1A12" strokeWidth={6} strokeLinecap="round" />
        <T y={96} size={26}>9 H – 14 H</T>
      </g>
    </Cam>
  );
};

// CTA — enregistrer la vidéo
export const RSave: React.FC<{ t: number }> = ({ t }) => {
  const s = pop(t, 4);
  const fill = ease(t, 10, 22);
  return (
    <Cam s={1} cx={320} cy={200}>
      <rect x={-300} y={-300} width={1240} height={1000} fill="#F3E3C8" />
      <g transform={`translate(320 200) scale(${s})`}>
        <rect x={-80} y={-140} width={160} height={280} rx={24} fill="#1A1412" />
        <rect x={-68} y={-124} width={136} height={248} rx={14} fill="#F6C98B" />
        <path d="M-26 -40 H26 V50 L0 30 L-26 50 Z" fill={fill > 0.5 ? "#FFFFFF" : "none"} stroke="#FFFFFF" strokeWidth={6} />
      </g>
      <Chip x={320} y={370} text="ENREGISTRE" bg={RED} size={24} s={pop(t, 12)} />
    </Cam>
  );
};

// SURPRISE (30 s) — Italie / Vatican : deux pays, deux règles
export const RTwoStates: React.FC<{ t: number; kPays: number }> = ({ t, kPays }) => {
  const p = pop(t, kPays - 2, 9);
  return (
    <Cam s={1} cx={320} cy={200}>
      <rect x={-300} y={-300} width={1240} height={1000} fill="#0E1424" />
      <g transform="translate(170 170)">
        <rect x={-90} y={-60} width={60} height={120} fill="#2E8B57" /><rect x={-30} y={-60} width={60} height={120} fill="#F4EFE6" /><rect x={30} y={-60} width={60} height={120} fill="#CE2B37" />
        <T y={100} size={26} fill="#F4EFE6">ITALIE</T>
        <T y={-80} size={20} fill="#2E8B57">1ER DIMANCHE</T>
      </g>
      <g transform="translate(470 170)">
        <rect x={-90} y={-60} width={90} height={120} fill="#F2C14E" /><rect x={0} y={-60} width={90} height={120} fill="#F4EFE6" />
        <T y={100} size={26} fill="#F4EFE6">VATICAN</T>
        <T y={-80} size={20} fill="#F2C14E">DERNIER DIMANCHE</T>
      </g>
      <line x1={320} y1={70} x2={320} y2={300} stroke="#F4EFE6" strokeWidth={4} strokeDasharray="12 10" opacity={p} />
      <Chip x={320} y={350} text="2 PAYS = 2 RÈGLES" bg="#E3121B" size={24} s={p} />
    </Cam>
  );
};

// PROBLÈME (30 s) — trois billets payants
export const RTickets: React.FC<{ t: number; kSauf: number }> = ({ t, kSauf }) => (
  <Cam s={1} cx={320} cy={200}>
    <rect x={-300} y={-300} width={1240} height={1000} fill="#141B33" />
    {["COLISÉE", "VATICAN", "FORUM"].map((l, i) => (
      <g key={l} opacity={pop(t, 2 + i * 6)}>
        <Ticket x={130 + i * 190} y={170 + (i % 2) * 30} s={0.72} label={l} price={<T x={-30} y={34} size={40} fill={RED}>€€</T>} />
      </g>
    ))}
    <Chip x={320} y={340} text="SAUF CERTAINS DIMANCHES" bg={GREEN} size={24} s={pop(t, kSauf - 2)} />
  </Cam>
);
