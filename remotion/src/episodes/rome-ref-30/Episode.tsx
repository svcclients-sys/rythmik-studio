import { makeIllustre } from "../../illustre/Illustre";
import type { FigSpec } from "../../illustre/Figure";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// GOOGJET · Rome 30 s · style des vidéos de référence : fond crème uni, renard présentateur en bas,
// titre-question à l'accroche, puis un dessin simple par phrase (Léa, billets, calendrier, Colisée, drapeaux).
const LEA: FigSpec = { skin: "#E8B48C", hair: "long", hairColor: "#5A3420", top: "#E3121B", topStyle: "tee", pants: "#2F4A7A", shoes: "#F3F3F3" };

const ep = makeIllustre(SCRIPT, VOICE, {
  folder: "rome-ref-30",
  host: "fox",
  brand: "googjet",
  title: { scene: "hook", top: "LE COLISÉE,", accent: "GRATUIT ?" },
  end: "pub",
  cta: { label: "Vol + hôtel pour Rome", site: "www.googjet.com" },
  beats: [
    { scene: "hook", items: [], host: { expr: "surprised", pose: "ask" } },
    { scene: "hook", at: "oui", items: [{ id: "cal1", t: "prop", x: 540, y: 860, w: 300, prop: { p: "calendar", top: "PAR MOIS", big: "1 JOUR" } }], host: { expr: "smile", pose: "count" }, sfx: "pop" },
    // Léa prépare Rome
    { scene: "lea", items: [{ id: "lea", t: "fig", x: 540, h: 600, fig: LEA, name: "LÉA", pose: "stand" }, { id: "plane", t: "prop", x: 830, y: 420, w: 260, prop: { p: "plane" } }], host: { expr: "warm", pose: "explain" }, sfx: "whoosh" },
    { scene: "lea", at: "prix", keep: ["lea"], items: [
      { id: "lea", t: "fig", x: 230, h: 600, fig: LEA, name: "LÉA", pose: "phone", item: "phone" },
      { id: "tk1", t: "prop", x: 720, y: 420, w: 300, prop: { p: "ticket", price: "€", label: "COLISÉE" } },
      { id: "tk2", t: "prop", x: 720, y: 640, w: 300, prop: { p: "ticket", price: "€", label: "VATICAN" } },
      { id: "tk3", t: "prop", x: 720, y: 860, w: 300, prop: { p: "ticket", price: "€", label: "FORUM" } },
    ], sfx: "tick" },
    { scene: "lea", at: "payant", keep: true, items: [{ id: "st1", t: "stamp", x: 720, y: 640, text: "PAYANT", size: 80 }], host: { expr: "serious", pose: "explain" }, sfx: "impact" },
    // sauf le premier dimanche
    { scene: "sauf", items: [{ id: "cal", t: "prop", x: 540, y: 640, w: 420, prop: { p: "calendar", top: "DIMANCHE", big: "1er" } }, { id: "tg1", t: "tag", x: 540, y: 930, text: "DE CHAQUE MOIS", size: 44 }], host: { expr: "surprised", pose: "point" }, sfx: "reveal" },
    // sites de l'État gratuits, Colisée compris
    { scene: "gratuit", items: [{ id: "col", t: "prop", x: 540, y: 600, w: 640, prop: { p: "colosseum" } }, { id: "fit", t: "prop", x: 170, y: 420, w: 170, prop: { p: "flag", country: "it" } }], host: { expr: "warm", pose: "explain" }, sfx: "whoosh" },
    { scene: "gratuit", at: "gratuits", keep: true, items: [{ id: "free", t: "prop", x: 860, y: 900, w: 280, prop: { p: "ticket", price: "0 €", free: true } }], sfx: "pop" },
    { scene: "gratuit", at: "colisée", keep: true, items: [{ id: "st2", t: "stamp", x: 540, y: 400, text: "COLISÉE COMPRIS", color: "#3DAA5C", size: 62 }], host: { expr: "smile", pose: "count" }, sfx: "impact" },
    // places limitées
    { scene: "places", items: [{ id: "queue", t: "prop", x: 540, y: 760, w: 820, prop: { p: "people", n: 8 } }, { id: "hg", t: "prop", x: 540, y: 470, w: 170, prop: { p: "hourglass" } }, { id: "tg2", t: "tag", x: 540, y: 1000, text: "PLACES LIMITÉES · RÉSERVE TÔT", size: 42, color: "#E3121B" }], host: { expr: "serious", pose: "point" }, sfx: "tick" },
    // le Vatican : pas le même jour
    { scene: "vatican", items: [{ id: "fva", t: "prop", x: 540, y: 600, w: 330, prop: { p: "flag", country: "va", label: "VATICAN" } }, { id: "bq", t: "bubble", x: 760, y: 400, text: "Et lui ?", w: 230, size: 40 }], host: { expr: "thinking", pose: "ask" }, sfx: "whoosh" },
    { scene: "vatican", at: "même", keep: ["fva"], items: [{ id: "st3", t: "stamp", x: 540, y: 900, text: "PAS LE MÊME JOUR", size: 58 }], sfx: "impact" },
    // dernier dimanche, autre pays
    { scene: "dernier", items: [{ id: "cal2", t: "prop", x: 540, y: 620, w: 440, prop: { p: "calendar", top: "DERNIER", big: "DIM." } }], host: { expr: "warm", pose: "explain" }, sfx: "reveal" },
    { scene: "dernier", at: "pays", items: [
      { id: "f1", t: "prop", x: 300, y: 600, w: 300, prop: { p: "flag", country: "it", label: "ITALIE" } },
      { id: "f2", t: "prop", x: 780, y: 600, w: 300, prop: { p: "flag", country: "va", label: "VATICAN" } },
      { id: "tg3", t: "sticker", x: 540, y: 960, text: "2 PAYS", size: 70 },
    ], host: { expr: "surprised", pose: "open" }, sfx: "impact" },
    // Léa cale son voyage
    { scene: "deux", items: [
      { id: "lea", t: "fig", x: 540, h: 500, fig: LEA, name: "LÉA", pose: "up" },
      { id: "c1", t: "prop", x: 200, y: 520, w: 250, prop: { p: "calendar", top: "ITALIE", big: "1er" } },
      { id: "c2", t: "prop", x: 880, y: 520, w: 250, prop: { p: "calendar", top: "VATICAN", big: "DER." } },
    ], host: { expr: "smile", pose: "open" }, sfx: "whoosh" },
    { scene: "deux", at: "zéro", keep: true, items: [{ id: "z", t: "prop", x: 540, y: 330, w: 300, prop: { p: "ticket", price: "0 €", free: true, label: "ZÉRO BILLET" } }], sfx: "pop" },
    { scene: "pub", items: [], host: { expr: "smile", pose: "point" } },
  ],
});
export const RomeRef30 = ep.Component;
export const ROME_REF_30_FRAMES = ep.FRAMES;
