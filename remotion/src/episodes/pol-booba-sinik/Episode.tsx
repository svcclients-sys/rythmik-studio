import { makePolemique, EpisodeCfg } from "../polemiques/Polemique";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// Booba vs Sinik : clip « Carton Rouge » (chaîne Sinik Officiel, ≈ 2 m, 2 319 471 vues le 11/12/2026) ; « Carton Jaune » (Sinik Officiel). Historique 2007 / podcast 2021 / provocation fin sept. 2026 : festival-art-de-rien.fr (oct. 2026, MAJ 7/12), newpubmarketing (8/10/2026). Vidéos « réponses » non officielles : recherche YouTube 11/12 (dont « Carton Noir … AI 2026 »).

const CFG: EpisodeCfg = {
  folder: "polemiques",
  tag: "CLASH · RAP FR",
  scenes: [
    { id: "hook", shot: { zone: "screen", size: "wide", pos: "center", expr: "surprised", pose: "explain" }, visuals: [
      { t: "duo", top: 360, h: 460, vsAt: "contre", a: { img: "sinik_cartonrouge.jpg", name: "SINIK", pos: "50% 35%" }, b: { img: "booba_valentine.jpg", name: "BOOBA", pos: "72% 40%" } },
    ] },
    { id: "histoire", shot: { zone: "screen", size: "medium", pos: "right", expr: "thinking", pose: "count", yaw: -0.3, look: -1 }, visuals: [
      { t: "photo", box: { left: 40, top: 350, width: 580 }, img: "sinik_cartonjaune.jpg", h: 260, pos: "60% center" },
      { t: "timeline", box: { left: 40, top: 650, width: 580 }, items: [ { k: "2007", date: "2007 · BOOBA", text: "« Le D.U.C. » cite Sinik" }, { k: "repond", date: "SINIK RÉPOND", text: "🟨 « Carton Jaune »" }, { k: "replique", date: "BOOBA RÉPLIQUE", text: "🩷 « Carton Rose »" } ] },
    ] },
    { id: "jamais", shot: { zone: "console", size: "medium", pos: "right", expr: "serious", pose: "explain", yaw: -0.35, look: -1, light: "cool" }, visuals: [
      { t: "badge", box: { left: 40, top: 380, width: 600 }, at: "annonce", text: "🟥 « CARTON ROUGE » ?", size: 44 },
      { t: "stamp", box: { left: 40, top: 560, width: 580 }, at: "jamais", text: "JAMAIS SORTI" },
      { t: "chips", box: { left: 40, top: 800, width: 600 }, items: [ { k: "2021", text: "🎙️ 2021 : jugé trop violent pour l'époque" } ] },
    ] },
    { id: "retour", shot: { zone: "screen", size: "medium", pos: "right", expr: "warm", pose: "point", yaw: -0.3, look: -1 }, visuals: [
      { t: "badge", box: { left: 40, top: 360, width: 600 }, at: "fin", text: "FIN SEPT. 2026", size: 30 },
      { t: "photo", box: { left: 40, top: 450, width: 580 }, img: "sinik_cartonrouge.jpg", h: 400, pos: "50% 35%", tag: "clip officiel · Sinik Officiel" },
      { t: "chips", box: { left: 40, top: 960, width: 600 }, items: [ { k: "28", text: "🎤 28 mesures", color: "#E3121B" } ] },
    ] },
    { id: "vues", shot: { zone: "screen", size: "medium", pos: "right", expr: "serious", pose: "explain", yaw: -0.3, look: -1 }, visuals: [
      { t: "stat", box: { left: 40, top: 370, width: 580 }, at: "plus", value: 2.3, decimals: 1, prefix: "+ ", suffix: " M", label: "vues · « Carton Rouge »" },
      { t: "badge", box: { left: 40, top: 640, width: 600 }, at: "attention", text: "⚠️ « RÉPONSES » NON OFFICIELLES", size: 30, bg: "#5A2DA8" },
      { t: "chips", box: { left: 40, top: 760, width: 600 }, items: [ { k: "sans", text: "✖️ pas sur la chaîne de Booba" }, { k: "lune", text: "🤖 l'une se dit faite avec l'IA", color: "#9B7BFF" } ] },
    ] },
    { id: "cta", shot: { zone: "screen", size: "close", pos: "center", expr: "smile", pose: "ask" }, visuals: [
      { t: "ab", aAt: "booba", bAt: "sinik", a: { label: "BOOBA", icon: "🩷", color: "#FF5A9A" }, b: { label: "SINIK", icon: "🟥", color: "#E3121B" } },
    ] },
  ],
  cues: [
    { scene: "hook", key: "contre", name: "impact" },
    { scene: "histoire", key: "2007", name: "swipe" },
    { scene: "histoire", key: "repond", name: "tick" },
    { scene: "histoire", key: "replique", name: "tick" },
    { scene: "jamais", key: "jamais", name: "impact" },
    { scene: "retour", key: "28", name: "reveal" },
    { scene: "vues", key: "attention", name: "pop" },
  ],
};

const ep = makePolemique(SCRIPT, VOICE, CFG);
export const PolBoobaSinik = ep.Component;
export const POL_BOOBA_SINIK_FRAMES = ep.FRAMES;
