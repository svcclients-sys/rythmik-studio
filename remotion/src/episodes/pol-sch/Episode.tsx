import { makePolemique, EpisodeCfg } from "../polemiques/Polemique";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// SCH « Romanée-Conti » (clip 10/12/2026 18 h, chaîne YouTube officielle SCH, 319 065 vues à 22 h) ; album « Souviens-toi demain » 19/03/2027, réactions Booska-P / internautes : Rap2France 10/12/2026.

const CFG: EpisodeCfg = {
  folder: "polemiques",
  tag: "POLÉMIQUE · RAP FR",
  scenes: [
    { id: "hook", shot: { zone: "screen", size: "medium", pos: "right", expr: "surprised", pose: "explain", yaw: -0.3, look: -1 }, visuals: [
      { t: "photo", box: { left: 40, top: 350, width: 560 }, img: "sch_romanee.jpg", h: 620, pos: "50% center", tag: "clip officiel · Romanée-Conti" },
      { t: "badge", box: { left: 40, top: 1080, width: 600 }, at: "mort", text: "« LE RAP EST MORT »", size: 40 },
    ] },
    { id: "sortie", shot: { zone: "screen", size: "medium", pos: "right", expr: "warm", pose: "count", yaw: -0.3, look: -1 }, visuals: [
      { t: "timeline", box: { left: 40, top: 350, width: 580 }, title: "SCH · ROMANÉE-CONTI", items: [ { k: "jeudi", date: "JEU. 10 DÉC. · 18 H", text: "le clip sort, en noir et blanc" }, { k: "premier", date: "1er EXTRAIT", text: "de l'album « Souviens-toi demain »" }, { k: "prevu", date: "19 MARS 2027", text: "sortie de l'album" } ] },
    ] },
    { id: "punchline", shot: { zone: "screen", size: "wide", pos: "center", expr: "serious", pose: "lean" }, visuals: [
      { t: "quote", box: { left: 60, top: 380, width: 960 }, who: "SCH", via: "« Romanée-Conti »", text: "Le rap est mort, j'mets son corps dans un sac mortuaire.", at: "phrase", size: 50 },
    ] },
    { id: "camps", shot: { zone: "screen", size: "wide", pos: "center", expr: "thinking", pose: "open" }, visuals: [
      { t: "split", top: 370, a: { k: "cote", title: "👍 POUR", text: "« Le SCH d'A7 est bel et bien de retour » — Booska-P", color: "#4CD964" }, b: { k: "lautre", title: "👎 CONTRE", text: "« C'est le même flow depuis 2 ans » — un internaute", color: "#E3121B" } },
    ] },
    { id: "chiffres", shot: { zone: "screen", size: "medium", pos: "right", expr: "smile", pose: "open", yaw: -0.3, look: -1 }, visuals: [
      { t: "photo", box: { left: 40, top: 350, width: 560 }, img: "sch_romanee.jpg", h: 420, pos: "50% center" },
      { t: "stat", box: { left: 40, top: 860, width: 560 }, at: "300", value: 300000, prefix: "+ ", suffix: "", label: "vues YouTube en moins de 24 h" },
    ] },
    { id: "cta", shot: { zone: "screen", size: "close", pos: "center", expr: "smile", pose: "ask" }, visuals: [
      { t: "ab", aAt: "oui", bAt: "non", a: { label: "OUI, SCH A RAISON", icon: "⚰️", color: "#E3121B" }, b: { label: "NON, IL EST VIVANT", icon: "🔥", color: "#F2C14E" } },
    ] },
  ],
  cues: [
    { scene: "hook", key: "mort", name: "impact" },
    { scene: "punchline", key: "phrase", name: "impact" },
    { scene: "camps", key: "cote", name: "swipe" },
    { scene: "camps", key: "lautre", name: "swipe" },
    { scene: "chiffres", key: "300", name: "reveal" },
    { scene: "cta", key: "non", name: "tick" },
  ],
};

const ep = makePolemique(SCRIPT, VOICE, CFG);
export const PolSch = ep.Component;
export const POL_SCH_FRAMES = ep.FRAMES;
