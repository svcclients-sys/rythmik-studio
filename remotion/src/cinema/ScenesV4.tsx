import React from "react";
import { Img, spring, staticFile } from "remotion";
import { Cam, Chip, FONT, Person, ease } from "./Scenes";
import { FH, FW } from "./FilmStrip3D";

// Scènes de la structure V4 (Accroche · Problème · Solution · Surprise · Pub · CTA)
// + pilote « Sampler 2 secondes ».
const pop = (t: number, at: number, d = 12) => spring({ frame: t - at, fps: 30, config: { damping: d } });
const T: React.FC<{ x?: number; y: number; size: number; fill?: string; children: React.ReactNode; o?: number; anchor?: "middle" | "start" }> = ({ x = 0, y, size, fill = "#F4EFE6", children, o = 1, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={FONT} fontWeight={900} fontSize={size} fill={fill} opacity={o}>{children}</text>
);
const Room: React.FC<{ wall: string; floor: string; y?: number }> = ({ wall, floor, y = 320 }) => (
  <g><rect x={-300} y={-300} width={1240} height={1000} fill={wall} /><rect x={-300} y={y} width={1240} height={500} fill={floor} /></g>
);
const Vinyl: React.FC<{ x: number; y: number; r: number; t: number; c?: string }> = ({ x, y, r, t, c = "#E3121B" }) => (
  <g transform={`translate(${x} ${y}) rotate(${t * 3})`}>
    <circle r={r} fill="#101015" /><circle r={r * 0.78} fill="none" stroke="#2A2A34" strokeWidth={1.5} /><circle r={r * 0.56} fill="none" stroke="#2A2A34" strokeWidth={1.5} />
    <circle r={r * 0.3} fill={c} /><circle r={r * 0.05} fill="#0B0B10" />
  </g>
);
// forme d'onde stylisée (barres)
const Wave: React.FC<{ x: number; y: number; w: number; n: number; t: number; color: string; h?: number; o?: number }> = ({ x, y, w, n, t, color, h = 40, o = 1 }) => (
  <g opacity={o}>
    {Array.from({ length: n }).map((_, i) => {
      const a = h * (0.35 + 0.65 * Math.abs(Math.sin(i * 1.7 + t / 6)));
      return <rect key={i} x={x + (i * w) / n} y={y - a / 2} width={(w / n) * 0.62} height={a} rx={2} fill={color} />;
    })}
  </g>
);
const Lock: React.FC<{ x: number; y: number; s: number; color?: string }> = ({ x, y, s, color = "#C9A04A" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-30 -14 V-38 A30 30 0 0 1 30 -38 V-14" fill="none" stroke={color} strokeWidth={11} />
    <rect x={-46} y={-16} width={92} height={74} rx={12} fill={color} /><circle cy={14} r={9} fill="#1A1610" /><rect x={-3} y={16} width={6} height={20} fill="#1A1610" />
  </g>
);
const ART = { shirt: "#7B3FC4", skin: "#6B3E26" } as const;

// ACCROCHE — vinyle, une boucle de 2 secondes découpée dans l'onde
export const SLoop: React.FC<{ t: number; kDeux: number }> = ({ t, kDeux }) => {
  const s = pop(t, kDeux - 2);
  return (
    <Cam s={1 + 0.05 * ease(t, 0, 90)} cx={320} cy={200}>
      <Room wall="#14182A" floor="#1C2140" y={330} />
      <Vinyl x={140} y={190} r={110} t={t} />
      <rect x={250} y={118} width={360} height={150} rx={14} fill="#0F1222" stroke="#2D3560" strokeWidth={2} />
      <Wave x={262} y={193} w={336} n={36} t={t} color="#4A5A9A" h={90} />
      <rect x={262 + 120} y={124} width={90} height={138} rx={6} fill="rgba(242,193,78,0.22)" stroke="#F2C14E" strokeWidth={3} opacity={s} />
      <Chip x={427} y={300} text="2 SECONDES" bg="#F2C14E" color="#1A1610" size={24} s={s} />
      <T x={430} y={86} size={30} o={ease(t, 4, 14)}>SAMPLE ?</T>
    </Cam>
  );
};

// PROBLÈME 1 — l'artiste pose la boucle dans son beat et publie
export const SBeat: React.FC<{ t: number; kBeat: number; kSors: number }> = ({ t, kBeat, kSors }) => {
  const b = pop(t, kBeat - 2);
  const out = pop(t, kSors - 2);
  return (
    <Cam s={1.05} cx={320} cy={200}>
      <Room wall="#181B30" floor="#222848" y={300} />
      <rect x={70} y={250} width={300} height={16} rx={4} fill="#3A3F60" />
      <rect x={120} y={150} width={210} height={100} rx={10} fill="#0E1122" stroke="#3E4A80" strokeWidth={2} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={134 + i * 48} y={166} width={40} height={18} rx={3} fill={i === 1 ? "#F2C14E" : "#3A4570"} opacity={i === 1 ? b : 1} />
      ))}
      <Wave x={134} y={222} w={182} n={20} t={t} color="#5C6CB0" h={34} />
      <Person x={240} y={300} s={0.75} shirt={ART.shirt} skin={ART.skin} t={t} turn={0.3} />
      <g transform={`translate(480 170) scale(${out})`}>
        <rect x={-70} y={-110} width={140} height={230} rx={22} fill="#0B0D18" stroke="#4A5A9A" strokeWidth={3} />
        <circle cy={-10} r={40} fill="#E3121B" /><path d="M-12 -30 L22 -10 L-12 10 Z" fill="#fff" />
        <T y={70} size={22}>EN LIGNE</T>
      </g>
      <Chip x={225} y={110} text="BOUCLE" bg="#F2C14E" color="#1A1610" size={20} s={b} />
    </Cam>
  );
};

// PROBLÈME 2 — « pas à toi » : cadenas sur la boucle
export const SNotYours: React.FC<{ t: number; kPas: number }> = ({ t, kPas }) => {
  const s = pop(t, kPas - 2, 10);
  return (
    <Cam s={1} cx={320} cy={200}>
      <Room wall="#1E1428" floor="#2A1C38" y={320} />
      <rect x={120} y={120} width={400} height={130} rx={14} fill="#0F0C18" stroke="#4A3A60" strokeWidth={2} />
      <Wave x={136} y={185} w={368} n={40} t={t} color="#7A5A9A" h={80} />
      <Lock x={320} y={190} s={0.6 + 0.6 * s} />
      <Chip x={320} y={312} text="PAS À TOI" bg="#E3121B" size={30} s={s} />
    </Cam>
  );
};

// SOLUTION 1 — deux clés : le label (enregistrement) et les auteurs/éditeur (musique)
export const STwoKeys: React.FC<{ t: number; kLabel: number; kAuteurs: number }> = ({ t, kLabel, kAuteurs }) => {
  const a = pop(t, kLabel - 2);
  const b = pop(t, kAuteurs - 2);
  const Card: React.FC<{ x: number; s: number; n: string; who: string; what: string; c: string }> = ({ x, s, n, who, what, c }) => (
    <g transform={`translate(${x} 196) scale(${s})`}>
      <rect x={-130} y={-120} width={260} height={240} rx={20} fill="#F4EFE6" />
      <circle cy={-70} r={30} fill={c} /><T y={-58} size={34} fill="#fff">{n}</T>
      <T y={0} size={30} fill="#1A1610">{who}</T>
      <rect x={-100} y={30} width={200} height={2} fill="#D6CCB8" />
      <T y={76} size={22} fill="#5A5040">{what}</T>
    </g>
  );
  return (
    <Cam s={1} cx={320} cy={200}>
      <Room wall="#12202A" floor="#173040" y={330} />
      <Card x={170} s={a} n="1" who="LE LABEL" what="L'ENREGISTREMENT" c="#1F8A8A" />
      <Card x={470} s={b} n="2" who="LES AUTEURS" what="LA MUSIQUE" c="#C9A04A" />
      <T x={320} y={44} size={28} o={ease(t, 2, 10)}>2 ACCORDS</T>
    </Cam>
  );
};

// SOLUTION 2 — Cour de justice de l'UE, 2019 : même 2 secondes
export const SCourt: React.FC<{ t: number; kMeme: number; kSauf: number }> = ({ t, kMeme, kSauf }) => {
  const m = pop(t, kMeme - 2);
  const s = pop(t, kSauf - 2);
  const hit = Math.max(0, Math.sin(Math.min(1, ease(t, 6, 14)) * Math.PI));
  return (
    <Cam s={1} cx={320} cy={200}>
      <Room wall="#1A1A2C" floor="#26263E" y={320} />
      {/* fronton */}
      <path d="M90 120 L230 64 L370 120 Z" fill="#C9C2B0" />
      {[110, 160, 210, 260, 310].map((x) => <rect key={x} x={x} y={124} width={24} height={150} fill="#B8B09C" />)}
      <rect x={84} y={274} width={292} height={20} fill="#C9C2B0" />
      <T x={230} y={110} size={18} fill="#2A2A3A">CJUE · 2019</T>
      {/* marteau */}
      <g transform={`translate(480 210) rotate(${-30 + 30 * hit})`}>
        <rect x={-10} y={-20} width={20} height={130} rx={6} fill="#7A5230" transform="rotate(-60)" />
        <rect x={-50} y={-40} width={100} height={46} rx={8} fill="#5A3A20" />
      </g>
      <rect x={420} y={270} width={130} height={20} rx={4} fill="#5A3A20" />
      <Chip x={470} y={90} text="MÊME 2 S" bg="#E3121B" size={26} s={m} />
      <Chip x={320} y={352} text="SAUF SI MÉCONNAISSABLE" bg="#3A4570" size={20} s={s} />
    </Cam>
  );
};

// SURPRISE 1 — avril 2026 : le pastiche
export const SPastiche: React.FC<{ t: number; kAvril: number; kPastiche: number; kDialogue: number }> = ({ t, kAvril, kPastiche, kDialogue }) => {
  const a = pop(t, kAvril - 2);
  const p = pop(t, kPastiche - 2, 9);
  const d = pop(t, kDialogue - 2);
  return (
    <Cam s={1 + 0.04 * ease(t, 0, 120)} cx={320} cy={200}>
      <Room wall="#102418" floor="#163322" y={330} />
      <g transform={`translate(110 150) scale(${a})`}>
        <rect x={-70} y={-70} width={140} height={150} rx={14} fill="#F4EFE6" />
        <rect x={-70} y={-70} width={140} height={44} rx={14} fill="#E3121B" />
        <T y={-40} size={22} fill="#fff">AVRIL</T>
        <T y={45} size={56} fill="#1A1610">2026</T>
      </g>
      <g transform={`translate(380 170) scale(${p})`}>
        <rect x={-150} y={-46} width={300} height={92} rx={18} fill="#2E7D4F" />
        <T y={18} size={46} fill="#fff">PASTICHE ✓</T>
      </g>
      {/* deux ondes qui se répondent */}
      <g opacity={d}>
        <Wave x={240} y={270} w={130} n={14} t={t} color="#9AC9A8" h={40} />
        <path d="M380 270 h30" stroke="#F2C14E" strokeWidth={4} markerEnd="" />
        <path d="M410 262 l12 8 l-12 8" fill="none" stroke="#F2C14E" strokeWidth={4} />
        <Wave x={430} y={270} w={130} n={14} t={t + 40} color="#F2C14E" h={40} />
        <T x={400} y={330} size={22}>DIALOGUE AVEC L'ŒUVRE</T>
      </g>
    </Cam>
  );
};

// SURPRISE 2 — l'affaire d'origine : un morceau de 1977, plus de 20 ans de procès
export const SSaga: React.FC<{ t: number; kVingt: number }> = ({ t, kVingt }) => {
  const v = pop(t, kVingt - 2);
  return (
    <Cam s={1} cx={320} cy={200}>
      <Room wall="#201A12" floor="#2E2418" y={320} />
      <Vinyl x={150} y={180} r={100} t={t} c="#C9A04A" />
      <T x={150} y={318} size={22}>« METALL AUF METALL »</T>
      <T x={150} y={348} size={20} fill="#C9A04A">KRAFTWERK · 1977</T>
      <line x1={290} y1={180} x2={560} y2={180} stroke="#5A4A30" strokeWidth={4} />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} opacity={ease(t, 4 + i * 5, 10 + i * 5)}>
          <circle cx={300 + i * 62} cy={180} r={10} fill="#C9A04A" />
        </g>
      ))}
      <Chip x={430} y={120} text="+ DE 20 ANS" bg="#E3121B" size={28} s={v} />
      <T x={430} y={240} size={20} o={ease(t, 10, 20)}>DE PROCÈS</T>
    </Cam>
  );
};

// ───────── BLOC PUB (réutilisable) ─────────
// Carte du site partenaire : logo, promesse concrète, adresse du site, mention commerciale.
export type PubBrand = "rythmikhits" | "googjet";
const BRANDS: Record<PubBrand, { logo: string; site: string; bg: string; ink: string; accent: string }> = {
  rythmikhits: { logo: "logo.png", site: "www.rythmikhits.com", bg: "#0E1424", ink: "#F4EFE6", accent: "#F2C14E" },
  googjet: { logo: "brands/googjet.png", site: "www.googjet.com", bg: "#F7F5F0", ink: "#111111", accent: "#1F6FEB" },
};
export const PubFrame: React.FC<{ t: number; brand: PubBrand; items: string[]; kItems?: number[]; mention?: string }> = ({ t, brand, items, kItems, mention }) => {
  const B = BRANDS[brand];
  const l = pop(t, 2);
  const u = pop(t, 10);
  return (
    <div style={{ width: FW, height: FH, overflow: "hidden", background: B.bg, position: "relative" }}>
        <div style={{ position: "absolute", left: (FW - 640 * Math.max(FW / 640, FH / 400)) / 2, top: (FH - 400 * Math.max(FW / 640, FH / 400)) / 2, transform: `scale(${Math.max(FW / 640, FH / 400)})`, transformOrigin: "0 0", width: 640, height: 400, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, fontFamily: FONT }}>
          <Img src={staticFile(B.logo)} style={{ height: brand === "googjet" ? 110 : 120, transform: `scale(${0.8 + 0.2 * l})`, opacity: l, borderRadius: 12 }} />
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center", maxWidth: 600 }}>
            {items.map((it, i) => {
              const k = pop(t, (kItems?.[i] ?? 14 + i * 6) - 2);
              return (
                <span key={i} style={{ fontWeight: 900, fontSize: 22, color: B.bg, background: B.ink, padding: "6px 14px", borderRadius: 30, transform: `scale(${k})`, display: "inline-block" }}>{it}</span>
              );
            })}
          </div>
          <div style={{ fontWeight: 900, fontSize: 44, color: B.accent, transform: `scale(${0.85 + 0.15 * u})`, opacity: u, letterSpacing: -1 }}>{B.site}</div>
          {mention && <div style={{ fontWeight: 800, fontSize: 16, letterSpacing: 2, color: B.ink, opacity: 0.75, border: `2px solid ${B.ink}`, padding: "3px 10px", borderRadius: 6 }}>{mention}</div>}
        </div>
    </div>
  );
};

// CTA — partager à un beatmaker
export const SShare: React.FC<{ t: number; label: string }> = ({ t, label }) => {
  const s = pop(t, 2);
  const fly = ease(t, 8, 26);
  return (
    <Cam s={1} cx={320} cy={200}>
      <Room wall="#14182A" floor="#1C2140" y={330} />
      <Person x={130} y={320} s={0.7} shirt={ART.shirt} skin={ART.skin} t={t} />
      <Person x={510} y={320} s={0.7} shirt="#1F8A8A" skin="#5E3A24" t={t + 9} cap />
      <g transform={`translate(${200 + 230 * fly} ${150 - 60 * Math.sin(fly * Math.PI)})`}>
        <path d="M0 0 L40 -16 L28 24 L20 8 Z" fill="#F2C14E" />
      </g>
      <Chip x={320} y={60} text={label} bg="#F2C14E" color="#1A1610" size={24} s={s} />
    </Cam>
  );
};

// ───────── PUB CROISÉE : les deux partenaires sur la même case ─────────
// main = marque de la vidéo (grande moitié), l'autre en partenaire. Mention « liens affiliés » sur la moitié Googjet.
export const PubDuo: React.FC<{ t: number; main: PubBrand; kMain: number; kPartner: number; mainItems: string[]; partnerItems: string[] }> = ({ t, main, kMain, kPartner, mainItems, partnerItems }) => {
  const other: PubBrand = main === "googjet" ? "rythmikhits" : "googjet";
  const S = Math.max(FW / 640, FH / 400);
  const Half: React.FC<{ b: PubBrand; k: number; items: string[]; w: number }> = ({ b, k, items, w }) => {
    const B = BRANDS[b];
    const s = pop(t, k - 2);
    return (
      <div style={{ width: w, height: 400, background: B.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, opacity: 0.25 + 0.75 * s, transform: `scale(${0.92 + 0.08 * s})` }}>
        <Img src={staticFile(B.logo)} style={{ height: b === "googjet" ? 80 : 96, borderRadius: 10 }} />
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center", maxWidth: w - 30 }}>
          {items.map((it) => <span key={it} style={{ fontWeight: 900, fontSize: 18, color: B.bg, background: B.ink, padding: "4px 10px", borderRadius: 20 }}>{it}</span>)}
        </div>
        <div style={{ fontWeight: 900, fontSize: B.site.length > 16 ? 22 : B.site.length > 12 ? 25 : 30, color: B.accent, letterSpacing: -1, whiteSpace: "nowrap" }}>{B.site}</div>
        {b === "googjet" && <div style={{ fontWeight: 800, fontSize: 13, letterSpacing: 2, color: B.ink, border: `2px solid ${B.ink}`, padding: "2px 8px", borderRadius: 6 }}>PUBLICITÉ · LIENS AFFILIÉS</div>}
      </div>
    );
  };
  return (
    <div style={{ width: FW, height: FH, overflow: "hidden", position: "relative", background: "#111" }}>
      <div style={{ position: "absolute", left: (FW - 640 * S) / 2, top: (FH - 400 * S) / 2, width: 640, height: 400, transform: `scale(${S})`, transformOrigin: "0 0", display: "flex", fontFamily: FONT }}>
        <Half b={main} k={kMain} items={mainItems} w={330} />
        <div style={{ width: 4, background: "#C9A04A" }} />
        <Half b={other} k={kPartner} items={partnerItems} w={306} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 10, textAlign: "center", fontWeight: 900, fontSize: 16, letterSpacing: 3, color: "#C9A04A" }}>PARTENAIRES</div>
      </div>
    </div>
  );
};

// Liste en étapes (format « conseil pratique ») : chaque étape apparaît sur son mot
export const Checklist: React.FC<{ t: number; title: string; steps: { text: string; k: number }[]; bg?: string; ink?: string; accent?: string }> = ({ t, title, steps, bg = "#F3ECDF", ink = "#1E1B18", accent = "#2E7D4F" }) => (
  <Cam s={1} cx={320} cy={200}>
    <rect x={-300} y={-300} width={1240} height={1000} fill={bg} />
    <T x={320} y={62} size={30} fill={ink} o={ease(t, 2, 10)}>{title}</T>
    {steps.map((st, i) => {
      const s = pop(t, st.k - 2);
      return (
        <g key={i} transform={`translate(${80 + (1 - s) * -40} ${120 + i * 86})`} opacity={s}>
          <rect x={0} y={0} width={480} height={68} rx={14} fill="#FFFFFF" stroke={accent} strokeWidth={3} />
          <circle cx={36} cy={34} r={22} fill={accent} />
          <T x={36} y={44} size={26} fill="#fff">{i + 1}</T>
          <T x={70} y={44} size={st.text.length > 22 ? 22 : 26} fill={ink} anchor="start">{st.text}</T>
        </g>
      );
    })}
  </Cam>
);

// Panneau « ATTENTION » (accroche du format « erreur à éviter »)
export const Warning: React.FC<{ t: number; k: number; text: string; sub?: string }> = ({ t, k, text, sub }) => {
  const s = pop(t, k - 2, 9);
  const blink = 0.75 + 0.25 * Math.sin(t / 3);
  return (
    <Cam s={1 + 0.05 * ease(t, 0, 90)} cx={320} cy={200}>
      <rect x={-300} y={-300} width={1240} height={1000} fill="#F3ECDF" />
      {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={-40 + i * 60} y={340} width={30} height={60} fill="#E3121B" transform={`skewX(-30)`} opacity={0.9} />)}
      <g transform={`translate(320 170) scale(${0.6 + 0.4 * s})`}>
        <path d="M0 -120 L120 90 H-120 Z" fill="#F2C14E" stroke="#1E1B18" strokeWidth={10} strokeLinejoin="round" opacity={blink} />
        <T y={60} size={120} fill="#1E1B18">!</T>
      </g>
      <Chip x={320} y={322} text={text} bg="#1E1B18" size={28} s={s} />
      {sub && <T x={320} y={64} size={24} fill="#1E1B18" o={ease(t, 6, 16)}>{sub}</T>}
    </Cam>
  );
};

// Bulle « dis-le en commentaire »
export const CommentAsk: React.FC<{ t: number; text: string; bg?: string }> = ({ t, text, bg = "#F3ECDF" }) => {
  const s = pop(t, 3, 10);
  return (
    <Cam s={1} cx={320} cy={200}>
      <rect x={-300} y={-300} width={1240} height={1000} fill={bg} />
      <g transform={`translate(320 180) scale(${s})`}>
        <path d="M-200 -110 H200 Q230 -110 230 -80 V60 Q230 90 200 90 H-40 L-110 150 V90 H-200 Q-230 90 -230 60 V-80 Q-230 -110 -200 -110 Z" fill="#7B3FC4" />
        {[-70, 0, 70].map((x, i) => <circle key={x} cx={x} cy={-10} r={18} fill="#fff" opacity={0.4 + 0.6 * Math.max(0, Math.sin(t / 5 - i))} />)}
      </g>
      <Chip x={320} y={360} text={text} bg="#1E1B18" size={24} s={pop(t, 10)} />
    </Cam>
  );
};

// Deux propriétaires autour d'une boucle (30 s sample)
export const SOwners: React.FC<{ t: number; kLabel: number; kAuteurs: number }> = ({ t, kLabel, kAuteurs }) => {
  const a = pop(t, kLabel - 2);
  const b = pop(t, kAuteurs - 2);
  return (
    <Cam s={1} cx={320} cy={200}>
      <rect x={-300} y={-300} width={1240} height={1000} fill="#F3ECDF" />
      <rect x={200} y={150} width={240} height={100} rx={16} fill="#1E1B18" />
      <Wave x={214} y={200} w={212} n={22} t={t} color="#F2C14E" h={60} />
      <T x={320} y={290} size={22} fill="#1E1B18">2 SECONDES</T>
      <g opacity={a}>
        <path d="M150 120 Q190 140 205 170" stroke="#1F8A8A" strokeWidth={6} fill="none" />
        <Chip x={110} y={100} text="LABEL" bg="#1F8A8A" size={26} s={a} />
      </g>
      <g opacity={b}>
        <path d="M490 120 Q450 140 435 170" stroke="#C9A04A" strokeWidth={6} fill="none" />
        <Chip x={530} y={100} text="AUTEURS" bg="#C9A04A" color="#1E1B18" size={26} s={b} />
      </g>
    </Cam>
  );
};

// Tampon sur un document (décision de justice)
export const SStamp: React.FC<{ t: number; k: number; doc: string; stamp: string; note: string; kNote: number }> = ({ t, k, doc, stamp, note, kNote }) => {
  const s = pop(t, k - 2, 8);
  return (
    <Cam s={1} cx={320} cy={200}>
      <rect x={-300} y={-300} width={1240} height={1000} fill="#E4D8C3" />
      <g transform="rotate(-3 320 200)">
        <rect x={170} y={40} width={300} height={330} rx={8} fill="#FFFDF7" stroke="#CBBFA8" strokeWidth={2} />
        <T x={320} y={90} size={22} fill="#1E1B18">{doc}</T>
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={200} y={120 + i * 28} width={i % 2 ? 200 : 240} height={8} rx={4} fill="#D8CFBD" />)}
      </g>
      <g transform={`translate(330 230) rotate(-12) scale(${2.2 - 1.2 * s})`} opacity={s}>
        <rect x={-150} y={-44} width={300} height={88} rx={10} fill="none" stroke="#2E7D4F" strokeWidth={8} />
        <T y={18} size={48} fill="#2E7D4F">{stamp}</T>
      </g>
      <Chip x={320} y={380} text={note} bg="#1E1B18" size={22} s={pop(t, kNote - 2)} />
    </Cam>
  );
};
