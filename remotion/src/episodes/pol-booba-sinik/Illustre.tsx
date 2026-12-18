import { makeIllustre, IllustreCfg } from "../../illustre/Illustre";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// Pilote du style « illustré » : Booba vs Sinik « Carton Rouge » (mêmes faits et même voix que la version studio).
// Guillaume est le seul personnage dessiné ; les artistes apparaissent par leurs photos officielles
// (miniatures des chaînes YouTube officielles : Sinik Officiel « Carton Rouge » / « Carton Jaune », B20baOfficiel « Valentine »).

const RED = "#E3121B";
const L = 290;
const R = 790;
const SINIK = { img: "sinik_cartonrouge.jpg", pos: "50% 30%", name: "SINIK", accent: RED };
const SINIK07 = { img: "sinik_cartonjaune.jpg", pos: "12% 40%", name: "SINIK", accent: RED };
const BOOBA = { img: "booba_valentine.jpg", pos: "74% 40%", name: "BOOBA", accent: "#1E1B18" };
const duo = { w: 330, h: 390 };

const CFG: IllustreCfg = {
  folder: "polemiques",
  tag: "CLASH · RAP FR",
  beats: [
    // hook
    { scene: "hook", host: { expr: "surprised", pose: "explain" }, items: [
      { id: "st", t: "sticker", x: 540, y: 470, text: "19 ans plus tard…" },
      { id: "sablier", t: "prop", x: 540, y: 820, w: 170, prop: { p: "hourglass" } },
    ] },
    { scene: "hook", at: "sinik", keep: ["st"], items: [{ id: "sinik", t: "portrait", x: 540, ...SINIK, w: 400, h: 440, talk: true, rot: -2 }] },
    { scene: "hook", at: "carton", sfx: "impact", keep: ["sinik"], items: [
      { id: "cr", t: "sticker", x: 540, y: 470, text: "« Carton Rouge »", color: RED },
      { id: "carte", t: "prop", x: 800, y: 760, w: 170, prop: { p: "card", color: RED }, rot: 12 },
    ] },
    { scene: "hook", at: "booba", sfx: "swipe", keep: ["cr"], items: [
      { id: "sinik", t: "portrait", x: L, ...SINIK, ...duo, rot: -3 },
      { id: "booba", t: "portrait", x: R, ...BOOBA, ...duo, rot: 3 },
      { id: "vs", t: "tag", x: 540, y: 900, text: "VS", color: RED, size: 60 },
    ] },
    // histoire
    { scene: "histoire", host: { expr: "warm", pose: "count" }, items: [
      { id: "st2", t: "sticker", x: 540, y: 440, text: "Retour en 2007" },
      { id: "cal", t: "prop", x: 540, y: 700, w: 240, prop: { p: "calendar", top: "ANNÉE", big: "2007" } },
    ] },
    { scene: "histoire", at: "cite", items: [
      { id: "booba", t: "portrait", x: L, ...BOOBA, ...duo, rot: -3, talk: true },
      { id: "sinik07", t: "portrait", x: R, ...SINIK07, ...duo, rot: 3, dim: true },
      { id: "duc", t: "bubble", x: 330, y: 520, text: "« Le D.U.C. »", tail: "left", w: 340, size: 38 },
    ] },
    { scene: "histoire", at: "repond", sfx: "impact", keep: ["booba"], items: [
      { id: "booba", t: "portrait", x: L, ...BOOBA, ...duo, rot: -3 },
      { id: "sinik07", t: "portrait", x: R, ...SINIK07, ...duo, rot: 3, talk: true },
      { id: "cj", t: "prop", x: R, y: 520, w: 150, prop: { p: "card", color: "#F2C81E", label: "CARTON JAUNE" } },
    ] },
    { scene: "histoire", at: "replique", sfx: "impact", keep: ["booba", "sinik07", "cj"], items: [
      { id: "booba", t: "portrait", x: L, ...BOOBA, ...duo, rot: -3, talk: true },
      { id: "cro", t: "prop", x: L, y: 520, w: 150, prop: { p: "card", color: "#FF6FB1", label: "CARTON ROSE" } },
    ] },
    // jamais
    { scene: "jamais", host: { expr: "thinking", pose: "lean" }, items: [
      { id: "pense", t: "bubble", x: 540, y: 520, text: "Et le « Carton Rouge » ?", think: true, w: 560, size: 40 },
      { id: "carte", t: "prop", x: 540, y: 860, w: 220, prop: { p: "card", color: RED } },
    ] },
    { scene: "jamais", at: "jamais", sfx: "impact", keep: ["carte"], items: [
      { id: "tampon", t: "stamp", x: 540, y: 880, text: "JAMAIS SORTI", size: 70 },
    ] },
    { scene: "jamais", at: "2021", items: [
      { id: "cal21", t: "prop", x: 250, y: 620, w: 210, prop: { p: "calendar", top: "PODCAST", big: "2021" } },
      { id: "mic", t: "prop", x: 250, y: 960, w: 90, prop: { p: "mic" } },
      { id: "sinik", t: "portrait", x: 720, ...SINIK, ...duo, rot: 2, talk: true },
      { id: "violent", t: "bubble", x: 690, y: 470, text: "Trop violent pour l'époque", tail: "right", w: 420, size: 34 },
    ] },
    // retour
    { scene: "retour", host: { expr: "serious", pose: "point" }, items: [
      { id: "st3", t: "sticker", x: 540, y: 440, text: "Fin septembre 2026" },
      { id: "booba", t: "portrait", x: L, ...BOOBA, ...duo, rot: -3 },
      { id: "provoc", t: "prop", x: 590, y: 800, w: 160, prop: { p: "phone", user: "Booba", text: "Provocation sur les réseaux" } },
      { id: "sinik", t: "portrait", x: 880, ...SINIK, w: 230, h: 290, rot: 4, dim: true },
    ] },
    { scene: "retour", at: "repond", sfx: "reveal", items: [
      { id: "tv", t: "prop", x: 540, y: 640, w: 680, prop: { p: "tv", img: "sinik_cartonrouge.jpg", label: "Sinik Officiel", views: "CLIP OFFICIEL" } },
    ] },
    { scene: "retour", at: "28", keep: true, items: [{ id: "m28", t: "tag", x: 540, y: 1010, text: "28 MESURES", color: RED, size: 46 }] },
    // vues
    { scene: "vues", host: { expr: "smile", pose: "open" }, items: [
      { id: "vues", t: "count", x: 540, y: 500, to: 2.3, decimals: 1, prefix: "+ ", suffix: " M", label: "VUES SUR YOUTUBE" },
      { id: "tv", t: "prop", x: 330, y: 880, w: 420, prop: { p: "tv", img: "sinik_cartonrouge.jpg", label: "Carton Rouge" } },
      { id: "chart", t: "prop", x: 810, y: 900, w: 260, prop: { p: "chart" } },
    ] },
    { scene: "vues", at: "attention", sfx: "impact", host: { expr: "serious", pose: "point" }, items: [
      { id: "warn", t: "prop", x: 540, y: 470, w: 170, prop: { p: "warning" } },
      { id: "f1", t: "prop", x: 260, y: 820, w: 160, prop: { p: "phone", user: "Booba ?", text: "« Réponse » à Carton Rouge", fake: true } },
      { id: "f2", t: "prop", x: 540, y: 820, w: 160, prop: { p: "phone", user: "Booba ?", text: "« Réponse » à Carton Rouge", fake: true } },
      { id: "f3", t: "prop", x: 820, y: 820, w: 160, prop: { p: "phone", user: "Booba ?", text: "« Réponse » à Carton Rouge", fake: true } },
    ] },
    { scene: "vues", at: "sans", keep: true, items: [{ id: "pasoff", t: "tag", x: 540, y: 1100, text: "PAS SUR LA CHAÎNE DE BOOBA", color: RED, size: 34 }] },
    { scene: "vues", at: "lune", sfx: "pop", keep: ["f1", "f2", "f3", "pasoff"], items: [
      { id: "robot", t: "prop", x: 540, y: 500, w: 190, prop: { p: "robot" } },
    ] },
    // cta
    { scene: "cta", host: { expr: "smile", pose: "ask" }, items: [
      { id: "qg", t: "sticker", x: 540, y: 450, text: "Qui gagne ?", color: RED },
      { id: "booba", t: "portrait", x: L, ...BOOBA, ...duo, rot: -3 },
      { id: "sinik", t: "portrait", x: R, ...SINIK, ...duo, rot: 3 },
      { id: "a", t: "tag", x: L, y: 600, text: "A", size: 64 },
      { id: "b", t: "tag", x: R, y: 600, text: "B", size: 64, color: RED },
    ] },
    { scene: "cta", at: "booba", sfx: "tick", keep: true, items: [{ id: "booba", t: "portrait", x: L, ...BOOBA, ...duo, rot: -3, talk: true }] },
    { scene: "cta", at: "sinik", sfx: "tick", keep: true, items: [{ id: "sinik", t: "portrait", x: R, ...SINIK, ...duo, rot: 3, talk: true }] },
  ],
};

const ep = makeIllustre(SCRIPT, VOICE, CFG);
export const PolBoobaSinikIllu = ep.Component;
export const POL_BOOBA_SINIK_ILLU_FRAMES = ep.FRAMES;
