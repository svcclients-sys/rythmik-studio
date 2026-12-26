import React from "react";
import { AbsoluteFill, Html5Audio, Img, Sequence, continueRender, delayRender, interpolate, random, spring, staticFile, useCurrentFrame } from "remotion";
import { EndCard, FONT, FPS } from "../studio/engine";

// Moteur « Pro » (décembre 2026) : rendu 3D (perspective, profondeur, reflets, particules, sol en perspective),
// icônes 3D Microsoft Fluent (MIT), textes en relief, sound design professionnel (banque Mixkit, licence gratuite).
// Structure imposée :
//   1. TEASER : défilé très rapide de toutes les séquences de la vidéo (un flash par séquence)
//   2. QUESTION CHOC + CLOCHE (« active la cloche »)
//   3. SÉQUENCES (une idée par séquence, transitions en traversée de profondeur), dont une question d'interaction
//   4. QUESTION FINALE pour les commentaires, puis carte de fin de la marque
// Mode sans voix par défaut : le texte porte le récit, la musique et les sons portent l'ambiance.
// Aucun son « décoratif » : chaque son correspond à un événement visible (coupe, impact, cloche, sondage).

export type Sfx = "teaser_cut" | "whoosh_doux" | "whoosh_cine" | "riser" | "riser_long" | "impact" | "impact_grave" | "cloche" | "glitch" | "battement" | "flash_photo" | "frappe" | "notif" | "magie" | "tambour" | "foule";

export type ProBeat = {
  id: string;
  kicker?: string; // petit repère au-dessus du texte (date, lieu…)
  text: string; // texte principal ; les mots entre *étoiles* sont en couleur
  icons: string[]; // noms Fluent sans « _3d.png » ; le premier est l'icône principale
  dur?: number; // secondes (sinon calculé selon la longueur du texte)
  hit?: boolean; // impact + secousse au début
  sfx?: Sfx; // son à l'entrée (sinon transition douce)
  poll?: [string, string]; // question d'interaction à deux choix
  teaser?: string; // 1 à 2 mots pour le flash du teaser
  photos?: Photo[]; // 1 ou 2 vraies photos (remplacent les icônes de la séquence)
};

// Vraie photo LIBRE DE DROITS (outils/photo_libre.py : CC0, CC BY, CC BY-SA uniquement), dans public/photos.
// Le crédit s'affiche en petit sur la photo ET va en 1er commentaire. Jamais d'enfants, de paparazzi ni de vie privée.
export type Photo = { src: string; credit: string; focus?: string /* object-position, ex. "50% 25%" */; fit?: "contain"; ar?: number /* largeur/hauteur, pour fit contain */ };

// Habillage visuel (demande utilisateur 26/12 : « que les vidéos se ressemblent moins »).
// neon = 3D sombre néon (historique) · papier = magazine crème, titres serif · pop = aplat de couleur, typo affiche
// contour noir · cinema = noir cinéma, bandes, typo étroite. Faire tourner : jamais deux fois le même d'affilée.
export type Look = "neon" | "papier" | "pop" | "cinema";

export type VWord = { t: string; s: number; e: number }; // mot prononcé, secondes depuis le début du fichier voix

// Zone sûre (TikTok / Reels / Shorts) : rien d'important au-dessus de 220 px, sous 1480 px, ni à droite de 960 px.
export type ProCfg = {
  brand: "rythmikhits" | "googjet";
  palette: { bg: string; bg2: string; accent: string; glow: string; deep: string };
  music: string; // fichier dans public/sons/kit
  musicVol?: number;
  hook: { top: string; accent: string; icon: string; photos?: Photo[] };
  beats: ProBeat[];
  ending: { question: string; sub: string; icons: string[] };
  cta: { label: string; site: string };
  disclaimer?: string;
  look?: Look;
  fast?: boolean; // départ rapide (analyse 25/12 : 50 à 80 % des gens partent avant 2 s) : teaser 3 images par flash, voix dès la fin du teaser
  // voix off : fichiers public/<dir>/<id>.wav (id = hook, id de chaque séquence, ending, endcard) et leurs durées en secondes
  voice?: { dir: string; durs: Record<string, number>; words?: Record<string, VWord[]> };
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// polices libres (SIL OFL, Google Fonts) dans public/fonts
const FONTS: [string, string, string][] = [["Playfair Display", "PlayfairDisplay.ttf", "400 900"], ["Anton", "Anton.ttf", "400"], ["Bebas Neue", "BebasNeue.ttf", "400"], ["Archivo Black", "ArchivoBlack.ttf", "400"]];
if (typeof window !== "undefined" && typeof FontFace !== "undefined") {
  const h = delayRender("polices Pro");
  Promise.all(FONTS.map(([fam, file, w]) => new FontFace(fam, `url(${staticFile(`fonts/${file}`)})`, { weight: w }).load().then((ff) => (document.fonts as any).add(ff))))
    .then(() => continueRender(h))
    .catch(() => continueRender(h));
}

const INK = "#161412";
const CREAM = "#F3EBDC";
type Th = {
  font: string; weight: number; upper: boolean; scale: number; spacing: number;
  color: string; accentColor: (p: ProCfg["palette"]) => string;
  shadow: (on: boolean, p: ProCfg["palette"]) => string; stroke?: string; mark?: boolean;
  photo: "full" | "band"; flash: string; flashK: number; dark: boolean;
};
const theme = (l: Look): Th => {
  switch (l) {
    case "papier":
      return { font: "'Playfair Display', serif", weight: 900, upper: false, scale: 1.0, spacing: -1, color: INK, accentColor: () => INK, shadow: () => "none", mark: true, photo: "band", flash: CREAM, flashK: 0.5, dark: false };
    case "pop":
      return { font: "Anton, 'Archivo Black', sans-serif", weight: 400, upper: true, scale: 1.12, spacing: 1, color: "#FFFFFF", accentColor: () => "#FFD23F", shadow: () => `7px 8px 0 ${INK}`, stroke: `4px ${INK}`, photo: "band", flash: "#FFD23F", flashK: 0.7, dark: false };
    case "cinema":
      return { font: "'Bebas Neue', sans-serif", weight: 400, upper: true, scale: 1.3, spacing: 3, color: "#F4F1EA", accentColor: (p) => p.glow, shadow: () => "0 6px 34px rgba(0,0,0,0.9)", photo: "full", flash: "#000000", flashK: 0.9, dark: true };
    default:
      return { font: FONT, weight: 900, upper: true, scale: 1, spacing: -1, color: "#FFFFFF", accentColor: (p) => p.accent, shadow: (on, p) => `${Array.from({ length: 9 }, (_, i) => `${i * 0.7}px ${i + 1}px 0 ${on ? p.deep : "rgba(0,0,0,0.55)"}`).join(", ")}, 0 0 40px ${on ? p.accent + "88" : "rgba(0,0,0,0.5)"}`, photo: "full", flash: "#FFFFFF", flashK: 1, dark: true };
  }
};
// focus = position du CENTRE DU VISAGE dans la photo, « x% y% » (mesurée, pas devinée)
const focusX = (ph: Photo) => {
  const m = (ph.focus ?? "50% 30%").split(/\s+/)[0];
  return m ? parseFloat(m) / 100 : 0.5;
};
const focusY = (ph: Photo) => {
  const m = (ph.focus ?? "50% 30%").split(/\s+/)[1];
  return m ? parseFloat(m) / 100 : 0.3;
};
const ico = (n: string) => staticFile(`icons3d/${n}_3d.png`);
const snd = (n: string) => staticFile(`sons/kit/${n}`);
const TEASE_SLOW = 7; // images par flash du teaser (ancien)
const TEASE_FAST = 3;
const tease = (cfg: ProCfg) => (cfg.fast ? TEASE_FAST : TEASE_SLOW);
const HOOK = 96; // question choc + cloche
const BELL_AT = 40; // cloche, en images après le début de la question
const ENDQ = 105; // question finale
const ENDCARD = 105; // carte de fin

const words = (t: string) => t.replace(/\*/g, "").split(/\s+/).filter(Boolean).length;
const beatFrames = (b: ProBeat) => Math.round(FPS * (b.dur ?? (b.poll ? 3.6 : Math.min(5, Math.max(2.4, words(b.text) * 0.36 + 1.1)))));

// ---------- décor 3D commun ----------
const NeonBackdrop: React.FC<{ p: ProCfg["palette"] }> = ({ p }) => {
  const f = useCurrentFrame();
  const parts = Array.from({ length: 46 }, (_, i) => {
    const z = random(`z${i}`);
    const x = random(`x${i}`) * 1080;
    const speed = 0.4 + z * 1.6;
    const y = 1920 - ((random(`y${i}`) * 1920 + f * speed * 2) % 2100);
    const s = 2 + z * 7;
    return <div key={i} style={{ position: "absolute", left: x + Math.sin(f / 40 + i) * 20, top: y, width: s, height: s, borderRadius: "50%", background: p.glow, opacity: 0.12 + z * 0.4, filter: `blur(${(1 - z) * 2}px)` }} />;
  });
  const a = f / 90;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 35%, ${p.bg2} 0%, ${p.bg} 70%)`, overflow: "hidden" }}>
      {/* faisceaux de lumière qui tournent lentement */}
      <div style={{ position: "absolute", left: 540 + Math.cos(a) * 260 - 450, top: 520 + Math.sin(a) * 180 - 450, width: 900, height: 900, borderRadius: "50%", background: p.glow, opacity: 0.16, filter: "blur(140px)" }} />
      <div style={{ position: "absolute", left: 540 - Math.cos(a * 1.3) * 300 - 350, top: 1250 + Math.sin(a * 1.3) * 160 - 350, width: 700, height: 700, borderRadius: "50%", background: p.accent, opacity: 0.12, filter: "blur(150px)" }} />
      {/* sol en perspective qui défile vers la caméra */}
      <div style={{ position: "absolute", left: -1000, right: -1000, top: 1150, height: 1400, transform: "perspective(900px) rotateX(74deg)", transformOrigin: "50% 0%", backgroundImage: `linear-gradient(${p.glow}55 2px, transparent 2px), linear-gradient(90deg, ${p.glow}55 2px, transparent 2px)`, backgroundSize: "120px 120px", backgroundPosition: `0 ${(f * 4) % 120}px`, maskImage: "linear-gradient(180deg, transparent 0%, black 30%, black 60%, transparent 100%)", WebkitMaskImage: "linear-gradient(180deg, transparent 0%, black 30%, black 60%, transparent 100%)", opacity: 0.5 }} />
      {parts}
    </AbsoluteFill>
  );
};


const PaperBackdrop: React.FC<{ p: ProCfg["palette"] }> = ({ p }) => {
  const f = useCurrentFrame();
  const a = f / 120;
  return (
    <AbsoluteFill style={{ background: CREAM, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 620 + Math.cos(a) * 60, top: 1180 + Math.sin(a) * 50, width: 760, height: 760, borderRadius: "50%", background: p.accent, opacity: 0.22, filter: "blur(10px)" }} />
      <div style={{ position: "absolute", left: -260 + Math.sin(a) * 40, top: 420, width: 560, height: 560, borderRadius: "50%", border: `3px solid ${INK}22` }} />
      {/* fines lignes de magazine */}
      <div style={{ position: "absolute", left: 60, right: 60, top: 150, height: 3, background: INK, opacity: 0.85 }} />
      <div style={{ position: "absolute", left: 60, right: 60, top: 160, height: 1, background: INK, opacity: 0.6 }} />
      <div style={{ position: "absolute", left: 60, right: 60, top: 1760, height: 1, background: INK, opacity: 0.6 }} />
      <div style={{ position: "absolute", left: 60, right: 60, top: 1770, height: 3, background: INK, opacity: 0.85 }} />
    </AbsoluteFill>
  );
};

const PopBackdrop: React.FC<{ p: ProCfg["palette"]; v?: number }> = ({ p, v = 0 }) => {
  const f = useCurrentFrame();
  // une couleur de fond par séquence (rythme visuel)
  const pairs = [[p.accent, p.bg2], [p.glow, "#E8590C"], [p.bg2, p.deep]];
  const [c1, c2] = pairs[((v % 3) + 3) % 3];
  return (
    <AbsoluteFill style={{ background: `linear-gradient(165deg, ${c1} 0%, ${c2} 100%)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ backgroundImage: `repeating-linear-gradient(135deg, rgba(0,0,0,0.09) 0 38px, transparent 38px 92px)`, backgroundPosition: `${((f * 0.6) % 130).toFixed(1)}px 0` }} />
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(0,0,0,0.22) 2.2px, transparent 2.6px)", backgroundSize: "22px 22px", maskImage: "linear-gradient(180deg, transparent 45%, black 100%)", WebkitMaskImage: "linear-gradient(180deg, transparent 45%, black 100%)" }} />
    </AbsoluteFill>
  );
};

const CinemaBackdrop: React.FC<{ p: ProCfg["palette"] }> = ({ p }) => {
  const f = useCurrentFrame();
  const dust = Array.from({ length: 26 }, (_, i) => {
    const z = random(`cz${i}`);
    const x = (random(`cx${i}`) * 1080 + f * (0.2 + z * 0.6)) % 1080;
    const y = 300 + random(`cy${i}`) * 1300 + Math.sin(f / 50 + i) * 30;
    return <div key={i} style={{ position: "absolute", left: x, top: y, width: 2 + z * 3, height: 2 + z * 3, borderRadius: "50%", background: "#fff", opacity: 0.08 + z * 0.18 }} />;
  });
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 18%, ${p.bg2}66 0%, #060708 62%)`, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 140, top: -200, width: 800, height: 1500, background: `linear-gradient(180deg, ${p.glow}30, transparent 75%)`, clipPath: "polygon(40% 0, 60% 0, 100% 100%, 0 100%)", filter: "blur(30px)", opacity: 0.8 + 0.2 * Math.sin(f / 23) }} />
      <div style={{ position: "absolute", left: -400 + ((f * 3) % 1900), top: 0, width: 300, height: 1920, background: `linear-gradient(90deg, transparent, ${p.glow}14, transparent)`, transform: "skewX(-12deg)" }} />
      {dust}
    </AbsoluteFill>
  );
};

const Backdrop: React.FC<{ p: ProCfg["palette"]; look: Look; v?: number }> = ({ p, look, v }) =>
  look === "papier" ? <PaperBackdrop p={p} /> : look === "pop" ? <PopBackdrop p={p} v={v} /> : look === "cinema" ? <CinemaBackdrop p={p} /> : <NeonBackdrop p={p} />;

// transition entre séquences : balayage de couleur (pop), feuille qui glisse (papier), passage au noir (cinema)
const Wipe: React.FC<{ look: Look; dt: number; p: ProCfg["palette"] }> = ({ look, dt, p }) => {
  if (look === "neon" || dt <= -8 || dt >= 8) return null;
  const k = (dt + 8) / 16; // 0 → 1
  if (look === "cinema") return <AbsoluteFill style={{ background: "#000", opacity: Math.max(0, 1 - Math.abs(dt) / 7) * 0.9 }} />;
  const x = interpolate(k, [0, 1], [1500, -1500]);
  if (look === "papier")
    return <div style={{ position: "absolute", top: -100, bottom: -100, left: x - 200, width: 1500, background: CREAM, borderLeft: `6px solid ${INK}`, boxShadow: "-30px 0 50px rgba(60,40,20,0.3)", transform: "rotate(4deg)" }} />;
  return (
    <>
      <div style={{ position: "absolute", top: -300, bottom: -300, left: x - 260, width: 1400, background: "#FFD23F", transform: "skewX(-16deg)" }} />
      <div style={{ position: "absolute", top: -300, bottom: -300, left: x + 1140, width: 60, background: INK, transform: "skewX(-16deg)" }} />
      <div style={{ position: "absolute", top: -300, bottom: -300, left: x - 330, width: 70, background: p.accent, transform: "skewX(-16deg)" }} />
    </>
  );
};

const Finish: React.FC<{ look: Look }> = ({ look }) => {
  const f = useCurrentFrame();
  return (
    <>
      <AbsoluteFill style={{ backgroundImage: `url(${staticFile("fx/grain.png")})`, backgroundPosition: `${random(`g${f}`) * 512}px ${random(`h${f}`) * 512}px`, opacity: look === "papier" ? 0.18 : look === "pop" ? 0.12 : look === "cinema" ? 0.3 : 0.5, mixBlendMode: look === "papier" ? "multiply" : "overlay", pointerEvents: "none" }} />
      <AbsoluteFill style={{ boxShadow: look === "papier" ? "inset 0 0 220px rgba(90,60,20,0.22)" : look === "pop" ? "inset 0 0 200px rgba(0,0,0,0.3)" : "inset 0 0 260px rgba(0,0,0,0.75)", pointerEvents: "none" }} />
      {look === "cinema" && (
        <>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 120, background: "#000" }} />
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 120, background: "#000" }} />
        </>
      )}
    </>
  );
};

// texte en relief : extrusion par couches d'ombre + mots *en couleur* + entrée mot par mot en bascule 3D
const Text3D: React.FC<{ text: string; t: number; size: number; accent: string; deep: string; stagger?: number; look?: Look; p?: ProCfg["palette"] }> = ({ text, t, size: size0, accent, deep, stagger = 3, look = "neon", p: pal }) => {
  const th = theme(look);
  const size = size0 * th.scale;
  const pp = pal ?? { bg: "#000", bg2: "#000", accent, glow: accent, deep };
  const parts: { w: string; on: boolean }[] = [];
  let on = false;
  for (const raw of text.split(/\s+/)) {
    // ponctuation française isolée (« ? », « ! », « : »…) : reste collée au mot d'avant, jamais seule en début de ligne
    if (parts.length && /^\*?[?!:;»]+[,.]?\*?$/.test(raw)) {
      parts[parts.length - 1].w += "\u00A0" + raw.replace(/\*/g, "");
      if (raw.endsWith("*")) on = false;
      continue;
    }
    const starts = raw.startsWith("*");
    const ends = raw.endsWith("*") && raw.length > 1;
    if (starts) on = true;
    parts.push({ w: raw.replace(/\*/g, ""), on });
    if (ends) on = false;
  }
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: `0 ${size * 0.28}px`, perspective: 900 }}>
      {parts.map((w, i) => {
        const k = spring({ frame: t - i * stagger, fps: FPS, config: look === "pop" ? { damping: 9, mass: 0.5 } : { damping: 13, mass: 0.6 } });
        const enter =
          look === "papier" ? { transform: `translateY(${(1 - k) * 46}px)`, opacity: Math.min(1, k * 1.4) }
          : look === "pop" ? { transform: `scale(${0.2 + 0.8 * k}) rotate(${(1 - k) * -14}deg)`, opacity: Math.min(1, k * 2) }
          : look === "cinema" ? { transform: `translateY(${(1 - k) * 24}px)`, opacity: Math.min(1, k * 1.2), filter: `blur(${Math.max(0, (1 - k) * 12)}px)` }
          : { transform: `rotateX(${(1 - k) * 85}deg) translateY(${(1 - k) * 40}px)`, transformOrigin: "50% 100%", opacity: Math.min(1, k * 1.5) };
        const mark = th.mark && w.on;
        return (
          <span key={i} style={{ display: "inline-block", fontFamily: th.font, fontWeight: th.weight, fontSize: size, lineHeight: look === "papier" ? 1.12 : 1.06, letterSpacing: th.spacing, textTransform: th.upper ? "uppercase" : "none", color: w.on ? th.accentColor(pp) : th.color, textShadow: th.shadow(w.on, pp), WebkitTextStroke: th.stroke, paintOrder: "stroke fill", padding: mark ? "0 10px" : undefined, background: mark ? `linear-gradient(180deg, transparent 52%, ${pp.accent}CC 52%, ${pp.accent}CC 90%, transparent 90%)` : undefined, ...enter }}>
            {w.w}
          </span>
        );
      })}
    </div>
  );
};

// icône 3D posée dans l'espace, avec halo, flottement et reflet au sol
const Icon3D: React.FC<{ name: string; size: number; x: number; y: number; z: number; t: number; delay: number; glow: string; spin?: boolean; look?: Look }> = ({ name, size, x, y, z, t, delay, glow, spin, look = "neon" }) => {
  const k = spring({ frame: t - delay, fps: FPS, config: { damping: 12, mass: 0.8 } });
  const bob = Math.sin((t + delay * 7) / 14) * 14;
  const rot = spin ? Math.sin(t / 18) * 18 : Math.sin((t + delay * 5) / 30) * 8;
  return (
    <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, transform: `translateZ(${z - (1 - k) * 700}px) rotateY(${rot}deg) scale(${0.5 + 0.5 * k})`, opacity: Math.min(1, k * 1.4), transformStyle: "preserve-3d" }}>
      {(look === "neon" || look === "cinema") && <div style={{ position: "absolute", inset: -size * 0.15, borderRadius: "50%", background: glow, opacity: look === "cinema" ? 0.18 : 0.35, filter: `blur(${size * 0.18}px)` }} />}
      {look === "pop" && spin && <div style={{ position: "absolute", inset: -size * 0.1, borderRadius: "50%", background: "#fff", border: `8px solid ${INK}`, boxShadow: `14px 16px 0 ${INK}`, transform: `rotate(${-rot}deg)` }} />}
      {look === "papier" && <div style={{ position: "absolute", left: size * 0.12, right: size * 0.12, bottom: -size * 0.04, height: size * 0.1, borderRadius: "50%", background: "rgba(60,40,20,0.22)", filter: "blur(10px)" }} />}
      <Img src={ico(name)} style={{ position: "absolute", inset: 0, width: size, height: size, transform: `translateY(${bob}px)`, filter: look === "pop" ? `drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(12px 14px 0 ${INK})` : look === "papier" ? "drop-shadow(0 16px 18px rgba(60,40,20,0.28))" : "drop-shadow(0 24px 30px rgba(0,0,0,0.55))" }} />
      {look === "neon" && <Img src={ico(name)} style={{ position: "absolute", left: 0, top: size * 0.98, width: size, height: size, transform: `scaleY(-1) translateY(${bob}px)`, opacity: 0.18, maskImage: "linear-gradient(0deg, transparent 55%, black 100%)", WebkitMaskImage: "linear-gradient(0deg, transparent 55%, black 100%)", filter: "blur(2px)" }} />}
    </div>
  );
};

const ICON_SLOTS = [
  { x: 540, y: 640, z: 0, s: 400 },
  { x: 230, y: 580, z: -260, s: 220 },
  { x: 850, y: 580, z: -260, s: 220 },
  { x: 260, y: 850, z: -140, s: 160 },
  { x: 820, y: 850, z: -140, s: 160 },
];

// ---------- carte photo (vraie photo, cadre blanc, entrée 3D, zoom lent, reflet, crédit) ----------
const PhotoCard: React.FC<{ ph: Photo; cx: number; top: number; w: number; h: number; t: number; delay?: number; tilt?: number; accent: string }> = ({ ph, cx, top, w, h, t, delay = 0, tilt = 0, accent }) => {
  const tt = t - delay;
  const k = spring({ frame: tt, fps: FPS, config: { damping: 13, mass: 0.8 } });
  const zoom = Math.min(1.22, 1.06 + Math.max(0, tt) * 0.0016);
  const sweep = interpolate(tt, [6, 30], [-1.2, 1.6], clamp);
  return (
    <div style={{ position: "absolute", left: cx - w / 2, top, width: w, height: h, opacity: Math.min(1, k * 1.5), transform: `perspective(1400px) rotateY(${(1 - k) * 55}deg) rotate(${tilt + Math.sin(t / 32) * 1.2}deg) scale(${0.55 + 0.45 * k})`, borderRadius: 22, border: "9px solid white", overflow: "hidden", background: "#000", boxShadow: `0 34px 60px rgba(0,0,0,0.65), 0 0 55px ${accent}99` }}>
      <Img src={staticFile(ph.src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: ph.focus ?? "50% 30%", transform: `scale(${zoom})`, filter: "contrast(1.08) saturate(1.12)" }} />
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(105deg, transparent ${(sweep * 50 + 20).toFixed(1)}%, rgba(255,255,255,0.28) ${(sweep * 50 + 30).toFixed(1)}%, transparent ${(sweep * 50 + 40).toFixed(1)}%)` }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "26px 12px 7px", background: "linear-gradient(0deg, rgba(0,0,0,0.75), transparent)", fontFamily: FONT, fontWeight: 600, fontSize: 15, color: "rgba(255,255,255,0.88)", textAlign: "center" }}>{ph.credit}</div>
    </div>
  );
};

const PhotoGroup: React.FC<{ photos: Photo[]; t: number; accent: string; top: number; one: [number, number]; two: [number, number] }> = ({ photos, t, accent, top, one, two }) =>
  photos.length === 1 ? (
    <PhotoCard ph={photos[0]} cx={540} top={top} w={one[0]} h={one[1]} t={t} tilt={-2} accent={accent} />
  ) : (
    <>
      <PhotoCard ph={photos[0]} cx={540 - two[0] / 2 - 4} top={top + 10} w={two[0]} h={two[1]} t={t} tilt={-5} accent={accent} />
      <PhotoCard ph={photos[1]} cx={540 + two[0] / 2 + 4} top={top} w={two[0]} h={two[1]} t={t} delay={5} tilt={5} accent={accent} />
    </>
  );

// ---------- photo en GRAND format (demande 26/12 : « la photo est petite, il faut un cadrage professionnel ») ----------
// Le visage (point focus de la photo) est placé vers y = 560 : sous le logo, au-dessus du texte.
// full = plein cadre avec dégradé vers le texte (neon, cinema) · band = bandeau pleine largeur en haut (papier, pop).
const torn = (() => {
  const pts: string[] = ["0% 0%", "100% 0%"];
  for (let i = 0; i <= 40; i++) pts.push(`${100 - i * 2.5}% ${(95.5 + random(`torn${i}`) * 4.5).toFixed(2)}%`);
  return `polygon(${pts.join(", ")})`;
})();
// Plans successifs sur les photos (retour 26/12 : « change de plan et d'angle, mouvement fluide, action intense »).
// Chaque photo donne 2-3 plans : large qui avance, gros plan sur le point d'intérêt, panoramique.
// Mouvements continus et adoucis (pas de tremblement), changement de plan par balayage rapide + flou de mouvement.
type Shot = { ph: Photo; s0: number; s1: number; x0: number; x1: number; y0: number; y1: number };
const shotList = (photos: Photo[]): Shot[] => {
  const list: Shot[] = [];
  photos.forEach((ph, i) => {
    list.push({ ph, s0: 1.0, s1: 1.14, x0: 0, x1: 0, y0: 0, y1: 0 }); // large, avance
    list.push(ph.fit === "contain" ? { ph, s0: 1.9, s1: 1.75, x0: 0, x1: 0, y0: 0, y1: 0 } : { ph, s0: 1.48, s1: 1.36, x0: 0, x1: 0, y0: 0, y1: 0 }); // gros plan, recule
    if ((photos.length === 1 || i === photos.length - 1) && ph.fit !== "contain") list.push({ ph, s0: 1.28, s1: 1.28, x0: 70, x1: -70, y0: 0, y1: -20 }); // panoramique
  });
  return list;
};
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

const PhotoStage: React.FC<{ photos: Photo[]; t: number; len?: number; look: Look; p: ProCfg["palette"]; targetY?: number; bandH?: number; creditTop?: number }> = ({ photos, t, len = 90, look, p, bandH = 930, creditTop = 905 }) => {
  const mode = theme(look).photo;
  const k = spring({ frame: t, fps: FPS, config: { damping: 200, mass: 0.8 }, durationInFrames: 10 });
  const regionH = mode === "band" ? bandH : 1920;
  const shots = shotList(photos.slice(0, 3));
  const per = Math.max(22, len / shots.length);
  const idx = Math.min(shots.length - 1, Math.floor(t / per));
  const lt = t - idx * per;
  const W = 6; // images de transition
  const renderShot = (sh: Shot, u: number, dx: number, blur: number) => {
    const e = ease(Math.min(1, Math.max(0, u)));
    const sc = sh.s0 + (sh.s1 - sh.s0) * e;
    const tx = sh.x0 + (sh.x1 - sh.x0) * e + dx;
    const ty = sh.y0 + (sh.y1 - sh.y0) * e;
    if (sh.ph.fit === "contain") {
      // photo entière (objet reconnaissable), fond flou de la même photo sur les côtés
      const [fxs, fys] = (sh.ph.focus ?? "50% 50%").split(" ").map((v) => parseFloat(v) / 100);
      const dh = regionH, dw = Math.min(1080, dh * (sh.ph.ar ?? 0.667));
      const ox = 540 + (fxs - 0.5) * dw, oy = fys * dh;
      return (
        <AbsoluteFill style={{ transform: `translate3d(${dx.toFixed(2)}px,0,0)`, filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined }}>
          <Img src={staticFile(sh.ph.src)} style={{ position: "absolute", inset: -80, width: 1240, height: regionH + 160, objectFit: "cover", filter: "blur(40px) brightness(0.5)" }} />
          <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: dh, transformOrigin: `${ox}px ${oy}px`, transform: `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${sc.toFixed(4)})` }}>
            <Img src={staticFile(sh.ph.src)} style={{ position: "absolute", left: 540 - dw / 2, top: 0, width: dw, height: dh, objectFit: "cover", boxShadow: "0 0 60px rgba(0,0,0,0.7)" }} />
          </div>
        </AbsoluteFill>
      );
    }
    return (
      <Img src={staticFile(sh.ph.src)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: regionH, objectFit: "cover", objectPosition: sh.ph.focus ?? "50% 40%", transformOrigin: sh.ph.focus ?? "50% 40%", transform: `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${sc.toFixed(4)})`, filter: `${look === "cinema" ? "contrast(1.12) saturate(0.85)" : "contrast(1.06) saturate(1.1)"}${blur > 0.3 ? ` blur(${blur.toFixed(1)}px)` : ""}`, willChange: "transform" }} />
    );
  };
  // balayage : le plan sortant file à gauche, le suivant arrive de la droite
  const inT = idx > 0 && lt < W ? lt / W : 1;
  const layers: React.ReactNode[] = [];
  if (inT < 1) {
    const prev = shots[idx - 1];
    const q = ease(inT);
    layers.push(<React.Fragment key="o">{renderShot(prev, 1, -q * 1080, 14 * Math.sin(Math.PI * q))}</React.Fragment>);
    layers.push(<React.Fragment key="i">{renderShot(shots[idx], lt / per, (1 - q) * 1080, 14 * Math.sin(Math.PI * q))}</React.Fragment>);
  } else layers.push(<React.Fragment key="c">{renderShot(shots[idx], lt / per, 0, 0)}</React.Fragment>);
  const flash = idx > 0 ? Math.max(0, 1 - Math.abs(lt - W) / 4) * 0.35 : 0;
  const credit = Array.from(new Set(photos.slice(0, 3).map((ph) => ph.credit))).join("  ·  ");
  const frame = (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: regionH, overflow: "hidden", background: "#000" }}>
      {layers}
      {flash > 0 && <AbsoluteFill style={{ background: "#fff", opacity: flash }} />}
    </div>
  );
  if (mode === "full") {
    const fade = look === "cinema" ? "#060708" : p.bg;
    return (
      <AbsoluteFill style={{ opacity: Math.min(1, k * 1.3) }}>
        {frame}
        <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(0,0,0,0.6) 0px, transparent 330px, transparent 760px, ${fade}E6 1060px, ${fade}F2 1920px)` }} />
        {look === "neon" && <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, transparent 45%, ${p.accent}33 100%)` }} />}
        <div style={{ position: "absolute", left: 130, right: 130, top: creditTop, textAlign: "center", fontFamily: FONT, fontWeight: 600, fontSize: 17, color: "rgba(255,255,255,0.75)", textShadow: "0 1px 4px #000" }}>{credit}</div>
      </AbsoluteFill>
    );
  }
  const drop = interpolate(k, [0, 1], [look === "papier" ? -140 : -60, 0]);
  const clip = look === "papier" ? torn : "polygon(0 0, 100% 0, 100% 90%, 0 100%)";
  return (
    <AbsoluteFill style={{ opacity: Math.min(1, k * 1.4), transform: `translateY(${Math.round(drop)}px)` }}>
      {look === "pop" && <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: regionH + 22, background: INK, clipPath: "polygon(0 0, 100% 0, 100% 91%, 0 100%)" }} />}
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: regionH, clipPath: clip, filter: look === "papier" ? "drop-shadow(0 14px 18px rgba(60,40,20,0.35))" : undefined }}>
        {frame}
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0px, transparent 330px)" }} />
        <div style={{ position: "absolute", left: 130, right: 130, bottom: look === "papier" ? 52 : 110, textAlign: "center", fontFamily: FONT, fontWeight: 600, fontSize: 17, color: "rgba(255,255,255,0.85)", textShadow: "0 1px 4px #000" }}>{credit}</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- séquence ----------
const kickerStyle = (look: Look, p: ProCfg["palette"], k: number): React.CSSProperties =>
  look === "papier" ? { display: "inline-block", marginBottom: 22, fontFamily: FONT, fontWeight: 800, fontSize: 32, letterSpacing: 6, color: INK, padding: "6px 4px", borderTop: `3px solid ${INK}`, borderBottom: `3px solid ${INK}`, opacity: k }
  : look === "pop" ? { display: "inline-block", marginBottom: 26, fontFamily: "Anton, sans-serif", fontSize: 44, letterSpacing: 2, color: "#fff", background: INK, padding: "6px 24px", transform: `rotate(-3deg) scale(${k})`, boxShadow: `6px 6px 0 #FFD23F` }
  : look === "cinema" ? { display: "inline-block", marginBottom: 18, fontFamily: FONT, fontWeight: 700, fontSize: 30, letterSpacing: 12, color: p.glow, opacity: k, borderBottom: `2px solid ${p.glow}88`, paddingBottom: 6 }
  : { display: "inline-block", marginBottom: 22, fontFamily: FONT, fontWeight: 900, fontSize: 38, letterSpacing: 4, color: "#111", background: p.accent, padding: "8px 26px", borderRadius: 10, transform: `scale(${k})`, boxShadow: `0 0 30px ${p.accent}88` };

const pollStyle = (look: Look, p: ProCfg["palette"], i: number): React.CSSProperties =>
  look === "papier" ? { fontFamily: FONT, fontWeight: 900, fontSize: 46, color: i === 0 ? CREAM : INK, background: i === 0 ? INK : "transparent", border: `4px solid ${INK}`, borderRadius: 6, padding: "18px 30px" }
  : look === "pop" ? { fontFamily: "Anton, sans-serif", fontSize: 50, color: INK, background: i === 0 ? "#FFD23F" : "#fff", border: `5px solid ${INK}`, borderRadius: 0, padding: "14px 30px", boxShadow: `9px 9px 0 ${INK}` }
  : look === "cinema" ? { fontFamily: "'Bebas Neue', sans-serif", fontSize: 62, letterSpacing: 3, color: "#fff", background: i === 0 ? p.glow + "33" : "transparent", border: `2px solid ${i === 0 ? p.glow : "rgba(255,255,255,0.5)"}`, borderRadius: 4, padding: "10px 34px" }
  : { fontFamily: FONT, fontWeight: 900, fontSize: 46, color: "white", background: i === 0 ? p.accent + "dd" : "rgba(255,255,255,0.14)", border: `4px solid ${i === 0 ? p.accent : "rgba(255,255,255,0.6)"}`, borderRadius: 26, padding: "20px 30px", boxShadow: `0 12px 0 rgba(0,0,0,0.45), 0 0 34px ${i === 0 ? p.accent + "88" : "rgba(255,255,255,0.15)"}` };

const outStyle = (look: Look, out: number, sx = 0, sy = 0, still = false): React.CSSProperties =>
  still ? { transform: `translate(${sx}px, ${sy}px)`, opacity: 1 - out * 0.3 } :
  look === "papier" ? { transform: `translate(${sx - out * 1150}px, ${sy}px) rotate(${-out * 4}deg)` }
  : look === "pop" ? { transform: `translate(${sx}px, ${sy}px) scale(${1 - out * 0.9}) rotate(${out * 20}deg)`, opacity: 1 - out * 0.6 }
  : look === "cinema" ? { transform: `translate(${sx}px, ${sy}px) scale(${1 + out * 0.06})`, opacity: 1 - out }
  : { transform: `translate(${sx}px, ${sy}px) scale(${1 + out * 0.35})`, opacity: 1 - out, filter: out > 0 ? `blur(${out * 14}px)` : undefined };

const BeatView: React.FC<{ b: ProBeat; t: number; len: number; cfg: ProCfg }> = ({ b, t, len, cfg }) => {
  const p = cfg.palette;
  const look = cfg.look ?? "neon";
  const th = theme(look);
  const out = interpolate(t, [len - 9, len], [0, 1], clamp); // traversée vers la caméra en sortie
  const shake = b.hit && !(b.photos && cfg.brand === "googjet") ? Math.exp(-t / 5) * 18 : 0;
  const sx = shake * Math.sin(t * 2.3);
  const sy = shake * Math.cos(t * 2.9);
  const camY = Math.sin(t / 50) * 6;
  const camX = 4 + Math.cos(t / 60) * 3;
  return (
    <AbsoluteFill style={outStyle(look, out, sx, sy, !!b.photos && cfg.brand === "googjet" && look !== "neon")}>
      {b.photos && cfg.brand === "googjet" && <PhotoStage photos={b.photos} t={t} len={len} look={look} p={p} />}
      <AbsoluteFill style={{ perspective: 1500, perspectiveOrigin: "50% 40%" }}>
        <AbsoluteFill style={{ transformStyle: "preserve-3d", transform: `rotateX(${camX}deg) rotateY(${camY}deg)` }}>
          {!b.photos && b.icons.slice(0, ICON_SLOTS.length).map((n, i) => {
            const s0 = ICON_SLOTS[b.icons.length === 1 ? 0 : i];
            // pop : icône principale sur disque, descendue pour laisser respirer le logo et la mention
            const s = look === "pop" && s0 === ICON_SLOTS[0] ? { x: 540, y: 700, z: 0, s: 360 } : s0;
            return <Icon3D key={n + i} name={n} size={s.s} x={s.x} y={s.y} z={s.z} t={t} delay={2 + i * 4} glow={i === 0 ? p.accent : p.glow} spin={i === 0} look={look} />;
          })}
        </AbsoluteFill>
      </AbsoluteFill>
      {/* Rythmik Hits : photo en carte (style validé) ; grand format et habillages variés réservés à Googjet (demande 26/12) */}
      {b.photos && cfg.brand !== "googjet" && (cfg.disclaimer
        ? <PhotoGroup photos={b.photos} t={t} accent={p.accent} top={468} one={[400, 468]} two={[320, 410]} />
        : <PhotoGroup photos={b.photos} t={t} accent={p.accent} top={430} one={[430, 500]} two={[340, 440]} />)}
      <div style={{ position: "absolute", left: 130, right: 130, top: 960, textAlign: "center" }}>
        {b.kicker && (
          <div style={kickerStyle(look, p, spring({ frame: t, fps: FPS, config: { damping: 14 } }))}>{b.kicker}</div>
        )}
        <Text3D text={b.text} t={t - 4} size={words(b.text) > 9 ? 62 : words(b.text) > 5 ? 72 : 82} accent={p.accent} deep={p.deep} look={look} p={p} />
        {b.poll && (
          <div style={{ display: "flex", gap: 30, justifyContent: "center", marginTop: 46 }}>
            {b.poll.map((c, i) => {
              const k = spring({ frame: t - 14 - i * 6, fps: FPS, config: { damping: 11 } });
              const pulse = 1 + 0.05 * Math.max(0, Math.sin((t - i * 10) / 5));
              return (
                <div key={i} style={{ transform: `scale(${k * pulse}) rotateX(${(1 - k) * 60}deg)`, ...pollStyle(look, p, i) }}>
                  <span style={{ fontSize: 60, marginRight: 14 }}>{i + 1}</span>{c}
                </div>
              );
            })}
          </div>
        )}
      </div>
      {/* flash lumineux à l'entrée */}
      <AbsoluteFill style={{ background: th.flash, opacity: Math.max(0, ((b.hit ? 0.55 : 0.18) - t * 0.08) * th.flashK) }} />
    </AbsoluteFill>
  );
};

// ---------- teaser : un flash par séquence ----------
const Teaser: React.FC<{ cfg: ProCfg; t: number }> = ({ cfg, t }) => {
  const TEASE = tease(cfg);
  const i = Math.min(cfg.beats.length - 1, Math.floor(t / TEASE));
  const b = cfg.beats[i];
  const k = t - i * TEASE;
  const tilt = (random(`tilt${i}`) - 0.5) * 24;
  const zoom = 1.25 - k * 0.04;
  const split = Math.max(0, 10 - k * 3);
  const word = b.teaser ?? b.text.replace(/\*/g, "").split(/\s+/).slice(0, 2).join(" ");
  const look = cfg.look ?? "neon";
  const th = theme(look);
  return (
    <AbsoluteFill style={{ transform: `scale(${zoom}) rotate(${tilt * 0.3}deg)` }}>
      {b.photos && cfg.brand !== "googjet" ? (
        <Img src={staticFile(b.photos[0].src)} style={{ position: "absolute", left: 250, top: 420, width: 580, height: 600, objectFit: "cover", objectPosition: `${Math.round(focusX(b.photos[0]) * 100)}% ${Math.round(focusY(b.photos[0]) * 100)}%`, borderRadius: 20, border: "8px solid white", transform: `rotate(${tilt * 0.5}deg)`, filter: `drop-shadow(${split}px 0 0 rgba(255,0,60,0.8)) drop-shadow(-${split}px 0 0 rgba(0,200,255,0.8))` }} />
      ) : b.photos ? (
        <>
          <Img src={staticFile(b.photos[0].src)} style={{ position: "absolute", left: -60, top: -60, width: 1200, height: 2040, objectFit: "cover", objectPosition: `${Math.round(focusX(b.photos[0]) * 100)}% ${Math.round(focusY(b.photos[0]) * 100)}%`, transform: `rotate(${-tilt * 0.3}deg)`, filter: `drop-shadow(${split}px 0 0 rgba(255,0,60,0.8)) drop-shadow(-${split}px 0 0 rgba(0,200,255,0.8))` }} />
          <AbsoluteFill style={{ background: "linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.75) 75%)" }} />
        </>
      ) : (
        <Img src={ico(b.icons[0])} style={{ position: "absolute", left: 240, top: 430, width: 600, height: 600, transform: `rotate(${tilt}deg)`, filter: `drop-shadow(${split}px 0 0 rgba(255,0,60,0.8)) drop-shadow(-${split}px 0 0 rgba(0,200,255,0.8))` }} />
      )}
      <div style={{ position: "absolute", left: 130, right: 130, top: 1040, textAlign: "center", fontFamily: th.font, fontWeight: th.weight, fontSize: 108 * th.scale, lineHeight: 1, color: !b.photos && look === "papier" ? INK : "white", textTransform: th.upper ? "uppercase" : "none", letterSpacing: th.spacing, WebkitTextStroke: th.stroke, paintOrder: "stroke fill", textShadow: `${split}px 0 0 rgba(255,0,60,0.85), -${split}px 0 0 rgba(0,200,255,0.85), ${look === "pop" ? `8px 8px 0 ${INK}` : look === "papier" && !b.photos ? "none" : "0 10px 30px rgba(0,0,0,0.8)"}` }}>{word}</div>
      <AbsoluteFill style={{ background: th.flash, opacity: Math.max(0, 0.6 - k * 0.25) * th.flashK }} />
    </AbsoluteFill>
  );
};

// ---------- question choc + cloche ----------
const Hook: React.FC<{ cfg: ProCfg; t: number; len?: number }> = ({ cfg, t, len = HOOK }) => {
  const p = cfg.palette;
  const look = cfg.look ?? "neon";
  const th = theme(look);
  const big = cfg.brand === "googjet";
  const ph = !!cfg.hook.photos && big;
  const slam = spring({ frame: t, fps: FPS, config: { damping: 9, mass: 0.7 } });
  const slam2 = spring({ frame: t - 8, fps: FPS, config: { damping: 9, mass: 0.7 } });
  const shake = cfg.hook.photos && cfg.brand === "googjet" ? 0 : Math.exp(-t / 6) * 22;
  const bt = t - BELL_AT;
  const bell = spring({ frame: bt, fps: FPS, config: { damping: 10, mass: 0.5 } });
  const swing = bt > 0 ? 26 * Math.sin(bt / 2.2) * Math.exp(-bt / 16) : 0;
  const out = interpolate(t, [len - 8, len], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ transform: `translate(${shake * Math.sin(t * 2.7)}px, ${shake * Math.cos(t * 3.1)}px) scale(${1 + out * 0.3})`, opacity: 1 - out }}>
      {cfg.hook.photos && big && <PhotoStage photos={cfg.hook.photos} t={t} len={len} look={look} p={p} targetY={640} bandH={880} creditTop={838} />}
      <AbsoluteFill style={{ perspective: 1400 }}>
        {cfg.hook.photos ? (big ? null : <PhotoGroup photos={cfg.hook.photos} t={t} accent={p.accent} top={428} one={[300, 320]} two={[262, 318]} />) : (
          <Img src={ico(cfg.hook.icon)} style={{ position: "absolute", left: 380, top: 440, width: 320, height: 320, transform: `rotateY(${Math.sin(t / 10) * 25}deg) scale(${slam})`, filter: `drop-shadow(0 0 60px ${p.accent})` }} />
        )}
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 130, right: 130, top: ph ? 880 : 760, textAlign: "center" }}>
        <div style={{ transform: `scale(${2.2 - 1.2 * slam})`, opacity: Math.min(1, slam * 2) }}>
          <Text3D text={cfg.hook.top} t={99} size={ph ? 64 : 74} accent={p.accent} deep={p.deep} look={look} p={p} />
        </div>
        <div style={{ marginTop: 10, transform: `scale(${2.4 - 1.4 * slam2})`, opacity: Math.min(1, slam2 * 2) }}>
          <Text3D text={`*${cfg.hook.accent}*`} t={99} size={ph ? 82 : 96} accent={p.accent} deep={p.deep} look={look} p={p} />
        </div>
      </div>
      {bt > -2 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: ph ? 1290 : 1210, display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${bell})` }}>
          <Img src={ico("bell")} style={{ width: ph ? 120 : 170, height: ph ? 120 : 170, transform: `rotate(${swing}deg)`, transformOrigin: "50% 8%", filter: `drop-shadow(0 0 40px ${p.accent})` }} />
          <div style={{ marginTop: 6, fontFamily: FONT, fontWeight: 900, fontSize: 36, color: "#111", background: "#FFD23F", padding: "6px 22px", borderRadius: 10, letterSpacing: 2 }}>🔔 ACTIVE LA CLOCHE</div>
        </div>
      )}
      <AbsoluteFill style={{ background: th.flash, opacity: Math.max(0, 0.7 - t * 0.12) * th.flashK }} />
    </AbsoluteFill>
  );
};


// ---------- sous-titres mot à mot (2 à 3 mots, mot-clé en jaune), calés sur la voix ----------
const Captions: React.FC<{ ws: VWord[]; t: number; keys: string[]; accent: string }> = ({ ws, t, keys, accent }) => {
  const sec = t / FPS;
  const groups: VWord[][] = [];
  for (const w of ws) {
    const g = groups[groups.length - 1];
    if (!g || g.length >= 3 || /[.,!?:;…]$/.test(g[g.length - 1].t) || g.map((x) => x.t).join(" ").length + w.t.length > 20) groups.push([w]);
    else g.push(w);
  }
  const gi = groups.findIndex((g, i) => sec >= g[0].s - 0.05 && (i === groups.length - 1 ? sec <= g[g.length - 1].e + 0.4 : sec < groups[i + 1][0].s - 0.05));
  if (gi < 0) return null;
  const g = groups[gi];
  const k = spring({ frame: t - Math.round(g[0].s * FPS), fps: FPS, config: { damping: 14, mass: 0.5 } });
  const norm = (x: string) => x.toLowerCase().replace(/[^a-z0-9à-ÿ%€$]/g, "");
  return (
    <div style={{ position: "absolute", left: 130, right: 130, top: 1372, display: "flex", justifyContent: "center", zIndex: 5 }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0 16px", padding: "10px 26px", borderRadius: 18, background: "rgba(0,0,0,0.55)", transform: `scale(${0.85 + 0.15 * k})` }}>
        {g.map((w, i) => {
          const on = sec >= w.s - 0.03;
          const key = /\d/.test(w.t) || keys.includes(norm(w.t));
          return (
            <span key={i} style={{ fontFamily: FONT, fontWeight: 900, fontSize: 52, whiteSpace: "nowrap", textTransform: "uppercase", color: key ? "#FFD23F" : "white", opacity: on ? 1 : 0.45, WebkitTextStroke: "2px #000", textShadow: "0 4px 0 #000" }}>
              {w.t.replace(/[.,!?:;…]+$/, "")}
            </span>
          );
        })}
      </div>
    </div>
  );
};

const Ending: React.FC<{ cfg: ProCfg; t: number }> = ({ cfg, t }) => {
  const p = cfg.palette;
  const look = cfg.look ?? "neon";
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ perspective: 1400 }}>
        {cfg.ending.icons.slice(0, 2).map((n, i) => (
          <Icon3D key={n} name={n} size={look === "pop" ? 300 : 330} x={i === 0 ? 330 : 750} y={look === "pop" ? 700 : 600} z={0} t={t} delay={i * 5} glow={i === 0 ? p.accent : p.glow} spin look={look} />
        ))}
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 130, right: 130, top: 960, textAlign: "center" }}>
        <Text3D text={cfg.ending.question} t={t - 4} size={74} accent={p.accent} deep={p.deep} look={look} p={p} />
        <div style={{ marginTop: 34, display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 44, color: look === "papier" ? CREAM : "#111", background: look === "papier" ? INK : look === "pop" ? "#FFD23F" : "white", border: look === "pop" ? `4px solid ${INK}` : undefined, padding: "12px 30px", borderRadius: 40, transform: `scale(${spring({ frame: t - 18, fps: FPS, config: { damping: 12 } }) * (1 + 0.04 * Math.sin(t / 4))})` }}>{cfg.ending.sub}</div>
      </div>
    </AbsoluteFill>
  );
};

export function makePro(cfg: ProCfg) {
  const TEASE = tease(cfg);
  const teaserLen = cfg.beats.length * TEASE + 4;
  const vd = (id: string) => cfg.voice?.durs[id];
  const fit = (id: string, base: number, pad = 0.45) => (vd(id) ? Math.max(base, Math.round(FPS * (vd(id)! + pad))) : base);
  const hookLen = fit("hook", HOOK, 0.35);
  let at = teaserLen + hookLen;
  const placed = cfg.beats.map((b) => {
    const len = fit(b.id, beatFrames(b), 0.4);
    const r = { b, from: at, len };
    at += len;
    return r;
  });
  const endQ = at;
  const endCard = endQ + fit("ending", ENDQ);
  const FRAMES = endCard + fit("endcard", ENDCARD, 0.8);

  // sons : uniquement sur des événements visibles
  const cues: { at: number; s: Sfx; v?: number }[] = [{ at: 0, s: "riser", v: 0.9 }];
  cfg.beats.forEach((_, i) => cues.push({ at: i * TEASE, s: "teaser_cut", v: 0.55 }));
  cues.push({ at: teaserLen, s: "impact", v: 1 }, { at: teaserLen + BELL_AT, s: "cloche", v: 0.9 });
  placed.forEach(({ b, from }) => {
    cues.push({ at: from, s: b.hit ? "impact_grave" : b.sfx ?? "whoosh_doux", v: b.hit ? 0.9 : 0.6 });
    if (b.poll) cues.push({ at: from + 14, s: "notif", v: 0.7 });
  });
  cues.push({ at: endQ, s: "whoosh_cine", v: 0.7 }, { at: endQ + 18, s: "magie", v: 0.6 }, { at: endCard, s: "impact_grave", v: 0.6 });

  const musicVol = (cfg.musicVol ?? 0.55) * (cfg.voice ? 0.45 : 1);
  const voiceAt: { id: string; at: number }[] = cfg.voice
    ? [{ id: "hook", at: teaserLen + (cfg.fast ? 0 : 10) }, ...placed.map((x) => ({ id: x.b.id, at: x.from + 4 })), { id: "ending", at: endQ + 6 }, { id: "endcard", at: endCard + 8 }].filter((v) => vd(v.id))
    : [];
  if (cfg.brand !== "googjet") cfg = { ...cfg, look: "neon" }; // Rythmik Hits garde son style néon
  const look: Look = cfg.look ?? "neon";
  const Component: React.FC = () => {
    const f = useCurrentFrame();
    const cur = placed.find((x) => f >= x.from && f < x.from + x.len);
    // logo et mention lisibles : sombres sur le papier crème, blancs sur une photo ou un fond sombre
    const onPhoto = (f >= teaserLen && f < teaserLen + hookLen && !!cfg.hook.photos) || !!cur?.b.photos;
    const darkUi = look === "papier" && !onPhoto;
    return (
      <AbsoluteFill style={{ background: cfg.palette.bg }}>
        <Backdrop p={cfg.palette} look={look} v={cur ? placed.indexOf(cur) : -1} />
        {f < teaserLen && <Teaser cfg={cfg} t={f} />}
        {f >= teaserLen && f < teaserLen + hookLen && <Hook cfg={cfg} t={f - teaserLen} len={hookLen} />}
        {cur && <BeatView b={cur.b} t={f - cur.from} len={cur.len} cfg={cfg} />}
        {cur && !cur.b.poll && cfg.voice?.words?.[cur.b.id] && (
          <Captions ws={cfg.voice.words[cur.b.id]} t={f - cur.from - 4} accent={cfg.palette.accent} keys={(cur.b.text.match(/\*[^*]+\*/g) ?? []).join(" ").replace(/\*/g, "").split(/\s+/).map((x) => x.toLowerCase().replace(/[^a-z0-9à-ÿ%€$]/g, ""))} />
        )}
        {f >= endQ && f < endCard + 10 && <Ending cfg={cfg} t={f - endQ} />}
        {/* logo centré en haut (demande utilisateur 25/12) */}
        <Img src={staticFile(cfg.brand === "googjet" ? "brands/googjet-white.png" : "logo-cut.png")} style={{ position: "absolute", left: "50%", top: 206, transform: "translateX(-50%)", height: cfg.brand === "googjet" ? 100 : 200, opacity: 1, filter: darkUi ? (cfg.brand === "googjet" ? "brightness(0)" : "drop-shadow(0 6px 10px rgba(60,40,20,0.35))") : "drop-shadow(0 0 18px rgba(255,200,80,0.45)) drop-shadow(0 6px 12px rgba(0,0,0,0.8))" }} />
        {cfg.disclaimer && f >= teaserLen + hookLen && f < endCard && (
          <div style={{ position: "absolute", left: 130, right: 130, top: 412, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 26, color: darkUi ? "rgba(22,20,18,0.75)" : "rgba(255,255,255,0.85)", textShadow: darkUi ? "none" : "0 2px 8px #000" }}>{cfg.disclaimer}</div>
        )}
        {(() => {
          const near = placed.reduce((m, x) => (Math.abs(f - x.from) < Math.abs(m) ? f - x.from : m), 999);
          return <Wipe look={look} dt={near} p={cfg.palette} />;
        })()}
        <Finish look={look} />
        <AbsoluteFill style={{ zIndex: 10 }}>
          <EndCard total={FRAMES} from={endCard} sources="" brand={cfg.brand} headline={cfg.cta.label} site={cfg.cta.site} />
        </AbsoluteFill>
        <Html5Audio src={snd(cfg.music)} loop volume={(fr: number) => musicVol * interpolate(fr, [0, Math.min(20, teaserLen - 2), teaserLen, teaserLen + 6, teaserLen + 50, FRAMES - 40, FRAMES], [0.3, 0.6, 0.6, 0.25, 1, 1, 0], clamp)} />
        {voiceAt.map((v) => (
          <Sequence key={v.id} from={v.at} durationInFrames={Math.ceil(FPS * (vd(v.id)! + 0.3))} layout="none">
            <Html5Audio src={staticFile(`${cfg.voice!.dir}/${v.id}.wav`)} volume={1} />
          </Sequence>
        ))}
        {cues.map((c, i) => (
          <Sequence key={i} from={Math.max(0, c.at)} durationInFrames={200} layout="none">
            <Html5Audio src={snd(`${c.s}.wav`)} volume={(c.v ?? 0.7) * (cfg.voice ? 0.45 : 1)} />
          </Sequence>
        ))}
      </AbsoluteFill>
    );
  };
  return { Component, FRAMES };
}
