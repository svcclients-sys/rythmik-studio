import { makeIllustre, IllustreCfg, Item } from "../../illustre/Illustre";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// « Comment ça marche » : le rôle d'un manager (style illustré validé).
// Personnages fictifs (Nayo l'artiste, Momo son manager ; aucun artiste réel) : cartes de rôle à pictogramme.
// Fait juridique : art. D7121-7 du Code du travail (agent artistique) — commission plafonnée à 10 % du brut,
// portée à 15 % pour des missions d'organisation et de développement de carrière (décret n° 2011-517).
// Montants des exemples : purement illustratifs (annoncés comme « Exemple »).

const RED = "#E3121B";
const NAVY = "#1F2340";
const GREEN = "#2E7D4F";
const L = 290;
const R = 790;

const ARTISTE = { icon: "artist" as const, bg: "#C8261E", accent: RED, name: "NAYO · ARTISTE" };
const MANAGER = { icon: "manager" as const, bg: NAVY, accent: NAVY, name: "MOMO · MANAGER" };
const PROD = { icon: "producer" as const, bg: GREEN, accent: GREEN, name: "LE PRODUCTEUR" };
const duo = { w: 300, h: 330 };

const role = (id: string, x: number, who: typeof ARTISTE | typeof MANAGER | typeof PROD, extra: Partial<Extract<Item, { t: "role" }>> = {}): Item => ({ id, t: "role", x, ...who, ...duo, ...extra });
const tick = (id: string, y: number, text: string): Item => ({ id, t: "tag", x: 330, y, text: `✔ ${text}`, size: 36 });

const CFG: IllustreCfg = {
  folder: "polemiques",
  tag: "COMMENT ÇA MARCHE",
  beats: [
    // hook
    { scene: "hook", host: { expr: "thinking", pose: "point" }, items: [
      { id: "q", t: "sticker", x: 540, y: 460, text: "Le rôle d'un\nmanager ?" },
      role("man", 540, MANAGER, { w: 340, h: 360 }),
    ] },
    { scene: "hook", at: "seule", sfx: "reveal", host: { expr: "smile", pose: "open" }, items: [
      { id: "lib", t: "sticker", x: 540, y: 460, text: "Que l'artiste ne pense\nqu'à sa musique", color: RED },
      role("art", L, ARTISTE, { talk: true, rot: -3 }),
      { id: "vinyl", t: "prop", x: R, y: 820, w: 260, prop: { p: "vinyl", label: "SA MUSIQUE" } },
    ] },
    // buzz
    { scene: "buzz", host: { expr: "warm", pose: "explain" }, items: [
      { id: "voici", t: "sticker", x: 540, y: 430, text: "Voici Nayo" },
      role("art", 540, ARTISTE, { w: 340, h: 360 }),
    ] },
    { scene: "buzz", at: "dexploser", sfx: "impact", keep: true, items: [
      { id: "boom", t: "sticker", x: 540, y: 430, text: "Son son explose !", color: RED },
      { id: "chart", t: "prop", x: 860, y: 640, w: 200, prop: { p: "chart" } },
    ] },
    { scene: "buzz", at: "telephone", sfx: "pop", host: { expr: "surprised", pose: "open" }, items: [
      { id: "off", t: "sticker", x: 540, y: 420, text: "Ça sonne jour et nuit" },
      role("art", L, ARTISTE, { w: 260, h: 290, rot: -3 }),
      { id: "tel", t: "prop", x: 800, y: 780, w: 220, prop: { p: "phone", text: "📞 14 appels manqués" } },
    ] },
    { scene: "buzz", at: "salle", items: [
      { id: "off2", t: "sticker", x: 540, y: 420, text: "Les offres tombent" },
      role("art", 540, ARTISTE, { w: 240, h: 260 }),
    ] },
    { scene: "buzz", at: "booker", keep: true, items: [{ id: "o1", t: "role", x: 200, y: 800, w: 170, h: 170, icon: "venue", bg: "#5E3C1C", name: "SALLE" }] },
    { scene: "buzz", at: "marque", keep: true, items: [{ id: "o2", t: "role", x: 540, y: 800, w: 170, h: 170, icon: "brand", bg: "#4A4D55", name: "MARQUE" }] },
    { scene: "buzz", at: "label", keep: true, items: [{ id: "o3", t: "role", x: 880, y: 800, w: 170, h: 170, icon: "label", bg: "#2B2B33", name: "LABEL" }] },
    // piège
    { scene: "piege", host: { expr: "serious", pose: "explain" }, items: [
      { id: "pb", t: "sticker", x: 540, y: 440, text: "Et Nayo…" },
      role("art", 540, ARTISTE, { w: 300, h: 330 }),
    ] },
    { scene: "piege", at: "oui", sfx: "pop", keep: true, items: [{ id: "oui", t: "bubble", x: 540, y: 600, text: "Oui à tout !", w: 340, size: 44 }] },
    { scene: "piege", at: "sans", sfx: "impact", keep: ["pb", "art"], items: [
      role("art", L, ARTISTE, { rot: -3 }),
      { id: "ctr", t: "prop", x: R, y: 800, w: 230, prop: { p: "contract", label: "CONTRAT" } },
      { id: "paslu", t: "stamp", x: R, y: 780, text: "PAS LU", size: 64 },
    ] },
    { scene: "piege", at: "momo", sfx: "swipe", host: { expr: "smile", pose: "point" }, items: [
      { id: "entre", t: "sticker", x: 540, y: 440, text: "Voici Momo, son manager", color: NAVY },
      role("art", L, ARTISTE, { rot: -3 }),
      role("man", R, MANAGER, { rot: 3, talk: true }),
    ] },
    // job
    { scene: "job", host: { expr: "warm", pose: "count" }, items: [
      { id: "boulot", t: "sticker", x: 540, y: 420, text: "Son taf" },
      role("man", 850, MANAGER, { w: 220, h: 250 }),
    ] },
    { scene: "job", at: "dire", keep: true, items: [tick("t1", 580, "Dire non aux mauvais deals")] },
    { scene: "job", at: "faire", keep: true, items: [tick("t2", 700, "Faire monter les cachets")] },
    { scene: "job", at: "remplir", keep: true, items: [tick("t3", 820, "Remplir l'agenda de concerts")] },
    { scene: "job", at: "equipe", keep: true, items: [tick("t4", 940, "Monter une équipe")] },
    // manager ≠ producteur
    { scene: "prod", host: { expr: "serious", pose: "point" }, items: [
      { id: "att", t: "sticker", x: 540, y: 440, text: "Attention", color: RED },
      role("man", L, MANAGER, { rot: -3 }),
    ] },
    { scene: "prod", at: "producteur", sfx: "impact", keep: true, items: [
      role("prod", R, PROD, { rot: 3 }),
      { id: "neq", t: "tag", x: 540, y: 880, text: "≠", size: 90, color: RED },
    ] },
    { scene: "prod", at: "paie", host: { expr: "warm", pose: "explain" }, items: [
      role("prod", L, PROD, { rot: -3, talk: true }),
      { id: "paye", t: "tag", x: 700, y: 560, text: "IL PAIE\nL'ENREGISTREMENT", color: GREEN, size: 38 },
      { id: "cash", t: "prop", x: 760, y: 860, w: 300, prop: { p: "money", stacks: 3 } },
    ] },
    { scene: "prod", at: "echange", sfx: "reveal", keep: ["prod"], items: [
      { id: "master", t: "prop", x: 760, y: 760, w: 230, prop: { p: "record", metal: "gold", label: "L'ENREGISTREMENT" } },
      { id: "lui", t: "tag", x: 760, y: 470, text: "IL EN EST PROPRIÉTAIRE", color: GREEN, size: 36 },
    ] },
    // commission
    { scene: "commission", host: { expr: "warm", pose: "explain" }, items: [
      role("man", L, MANAGER, { rot: -3, talk: true }),
      { id: "zero", t: "stamp", x: R, y: 760, text: "0 € INVESTI", size: 60 },
    ] },
    { scene: "commission", at: "pourcentage", sfx: "reveal", keep: ["man"], items: [
      { id: "com", t: "sticker", x: 540, y: 440, text: "Un pourcentage" },
      role("art", R, ARTISTE, { rot: 3 }),
      { id: "pct", t: "tag", x: 540, y: 620, text: "DE CE QUE\nGAGNE NAYO", size: 36 },
    ] },
    { scene: "commission", at: "si", sfx: "impact", host: { expr: "serious", pose: "open" }, keep: ["com"], items: [
      role("man", L, MANAGER, { rot: -3, dim: true }),
      role("art", R, ARTISTE, { rot: 3, dim: true }),
      { id: "z1", t: "tag", x: R, y: 620, text: "0 €", size: 60, color: RED },
      { id: "z2", t: "tag", x: L, y: 620, text: "0 €", size: 60, color: RED },
    ] },
    // la loi
    { scene: "loi", host: { expr: "serious", pose: "point" }, items: [
      { id: "loi", t: "sticker", x: 540, y: 440, text: "Ce que dit la loi" },
      { id: "code", t: "prop", x: 540, y: 800, w: 230, prop: { p: "contract", label: "CODE DU TRAVAIL" } },
    ] },
    { scene: "loi", at: "10", sfx: "reveal", keep: ["loi"], items: [{ id: "c10", t: "count", x: 300, y: 680, to: 10, suffix: " %", label: "MAXIMUM" }] },
    { scene: "loi", at: "15", sfx: "reveal", keep: true, items: [{ id: "c15", t: "count", x: 770, y: 680, to: 15, suffix: " %", label: "AVEC LA CARRIÈRE" }] },
    // exemples
    { scene: "exemples", host: { expr: "warm", pose: "count" }, items: [
      { id: "ex", t: "sticker", x: 540, y: 410, text: "Exemple", color: NAVY, size: 50 },
    ] },
    { scene: "exemples", at: "concert", keep: true, items: [{ id: "r1a", t: "tag", x: 320, y: 570, text: "CONCERT · 500 €", size: 34 }] },
    { scene: "exemples", at: "momo", sfx: "pop", keep: true, items: [{ id: "r1b", t: "tag", x: 800, y: 570, text: "50 à 75 €", size: 40, color: GREEN }] },
    { scene: "exemples", at: "taxi", sfx: "pop", keep: true, items: [{ id: "taxi", t: "bubble", x: 800, y: 660, text: "🚕 le taxi du retour", w: 330, size: 30 }] },
    { scene: "exemples", at: "prive", sfx: "pop", keep: true, drop: ["taxi"], items: [
      { id: "r2a", t: "tag", x: 320, y: 730, text: "CONCERT PRIVÉ · 10 000 €", size: 34 },
      { id: "r2b", t: "tag", x: 800, y: 730, text: "1 000 à 1 500 €", size: 40, color: GREEN },
    ] },
    { scene: "exemples", at: "grande", keep: true, items: [{ id: "r3a", t: "tag", x: 320, y: 890, text: "GRANDE SALLE · 100 000 €", size: 32 }] },
    { scene: "exemples", at: "salle", sfx: "pop", keep: true, items: [{ id: "r3b", t: "tag", x: 800, y: 890, text: "10 000 à 15 000 €", size: 40, color: GREEN }] },
    // bilan
    { scene: "bilan", host: { expr: "smile", pose: "open" }, items: [
      { id: "bref", t: "sticker", x: 540, y: 430, text: "Retiens ça" },
      role("prod", L, PROD, { rot: -3 }),
      { id: "b1", t: "tag", x: L, y: 600, text: "AVANCE\nL'ARGENT", color: GREEN, size: 34 },
    ] },
    { scene: "bilan", at: "manager", sfx: "reveal", keep: true, items: [
      role("man", R, MANAGER, { rot: 3 }),
      { id: "b2", t: "tag", x: R, y: 600, text: "FAIT AVANCER\nLA CARRIÈRE", color: NAVY, size: 34 },
    ] },
    // cta
    { scene: "cta", host: { expr: "smile", pose: "ask" }, items: [
      { id: "toi", t: "sticker", x: 540, y: 430, text: "Et toi ?", color: RED },
      role("man", L, MANAGER, { rot: -3 }),
      role("prod", R, PROD, { rot: 3 }),
      { id: "a", t: "tag", x: L, y: 600, text: "A", size: 64 },
      { id: "b", t: "tag", x: R, y: 600, text: "B", size: 64, color: GREEN },
    ] },
    { scene: "cta", at: "manager", sfx: "tick", keep: true, items: [role("man", L, MANAGER, { rot: -3, talk: true })] },
    { scene: "cta", at: "producteur", sfx: "tick", keep: true, items: [role("prod", R, PROD, { rot: 3, talk: true })] },
  ],
};

const ep = makeIllustre(SCRIPT, VOICE, CFG);
export const IndManager = ep.Component;
export const IND_MANAGER_FRAMES = ep.FRAMES;
