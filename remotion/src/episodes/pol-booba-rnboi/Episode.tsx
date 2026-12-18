import { makePolemique, EpisodeCfg } from "../polemiques/Polemique";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// Booba vs RnBoi : Rap2France 07/12/2026 (messages X de Booba et RnBoi, ventes 3 878 ex. selon DéRap, single d'or « 18 Carats » selon SNEP). « Faux pas » : 2 060 066 vues (chaîne officielle RnBoi, 11/12). Images : B20baOfficiel « Valentine », RnBoiVEVO.

const CFG: EpisodeCfg = {
  folder: "polemiques",
  tag: "CLASH · RAP FR",
  scenes: [
    { id: "hook", shot: { zone: "screen", size: "wide", pos: "center", expr: "surprised", pose: "explain" }, visuals: [
      { t: "duo", top: 360, h: 460, vsAt: "contre", a: { img: "booba_valentine.jpg", name: "BOOBA", pos: "72% 40%" }, b: { img: "rnboi_fauxpas.jpg", name: "RNBOI", pos: "45% 40%" } },
    ] },
    { id: "projet", shot: { zone: "screen", size: "medium", pos: "right", expr: "warm", pose: "explain", yaw: -0.3, look: -1 }, visuals: [
      { t: "photo", box: { left: 40, top: 350, width: 560 }, img: "rnboi_jassume.jpg", h: 470, pos: "40% 40%", name: "RNBOI · 20 ANS" },
      { t: "chips", box: { left: 40, top: 950, width: 600 }, items: [ { k: "label", text: "🏷️ 1er signé du label d'Aya Nakamura" }, { k: "27", text: "💿 « Après Minuit » · 27 nov. · 12 titres" } ] },
    ] },
    { id: "chiffre", shot: { zone: "screen", size: "medium", pos: "right", expr: "serious", pose: "count", yaw: -0.3, look: -1 }, visuals: [
      { t: "stat", box: { left: 40, top: 420, width: 580 }, at: "ecoule", value: 3878, suffix: "", label: "ventes en 1re semaine · selon DéRap" },
    ] },
    { id: "attaque", shot: { zone: "console", size: "medium", pos: "right", expr: "serious", pose: "point", yaw: -0.35, look: -1, light: "cool" }, visuals: [
      { t: "photo", box: { left: 40, top: 350, width: 560 }, img: "booba_valentine.jpg", h: 330, pos: "75% 35%" },
      { t: "quote", box: { left: 40, top: 740, width: 580 }, who: "Booba", via: "sur X · 7 déc.", text: "Y en a une qui a oublié d'appuyer sur le bouton.", at: "message", size: 36 },
      { t: "badge", box: { left: 40, top: 1180, width: 580 }, at: "sans", text: "SANS CITER DE NOM", bg: "#333", size: 28 },
    ] },
    { id: "reponse", shot: { zone: "vinyl", size: "medium", pos: "left", expr: "smile", pose: "open", yaw: 0.3, look: 1 }, visuals: [
      { t: "photo", box: { right: 40, top: 350, width: 520 }, img: "rnboi_fauxpas.jpg", h: 330, pos: "45% 40%" },
      { t: "quote", box: { right: 40, top: 740, width: 540 }, who: "RnBoi", via: "sur X", text: "J'ai toute une carrière devant moi, toi tu stresses pour ma première semaine.", at: "jai", size: 34, color: "#5FB3FF" },
    ] },
    { id: "or", shot: { zone: "screen", size: "medium", pos: "right", expr: "smile", pose: "count", yaw: -0.3, look: -1 }, visuals: [
      { t: "badge", box: { left: 40, top: 370, width: 600 }, at: "certifie", text: "🥇 « 18 CARATS » feat. Alonzo · SINGLE D'OR", bg: "#F2C14E", color: "#0B0706", size: 30 },
      { t: "stat", box: { left: 40, top: 520, width: 560 }, at: "depasse", value: 2, suffix: " M", prefix: "+ ", label: "vues pour le clip « Faux pas »", color: "#5FB3FF" },
    ] },
    { id: "cta", shot: { zone: "screen", size: "close", pos: "center", expr: "smile", pose: "ask" }, visuals: [
      { t: "ab", aAt: "booba", bAt: "rnboi", a: { label: "BOOBA", icon: "🦍", color: "#E3121B" }, b: { label: "RNBOI", icon: "🎤", color: "#5FB3FF" } },
    ] },
  ],
  cues: [
    { scene: "hook", key: "contre", name: "impact" },
    { scene: "chiffre", key: "ecoule", name: "reveal" },
    { scene: "attaque", key: "message", name: "impact" },
    { scene: "reponse", key: "jai", name: "swipe" },
    { scene: "or", key: "certifie", name: "reveal" },
    { scene: "cta", key: "rnboi", name: "tick" },
  ],
};

const ep = makePolemique(SCRIPT, VOICE, CFG);
export const PolBoobaRnboi = ep.Component;
export const POL_BOOBA_RNBOI_FRAMES = ep.FRAMES;
