import { makePolemique, EpisodeCfg } from "../polemiques/Polemique";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// Koffi Olomide vs « Afro-Congo » d'Innoss'B : Strong2kin Moov 25/08/2026 (plateau B-One Music ; « Ils sont en train de signer l'arrêt de mort de la rumba », « Innoss'B a créé l'Afro-Congo et ça a contaminé tout le monde ») ; Talents2kin 23/08/2026 (« Il y a du talent », featurings) ; Mbote. UNESCO 14/12/2021. Afrocongo Planet : live officiel Innoss'B (YouTube). Images : KOFFIOLOMIDIEU GOAT ✔, Innoss'B ✔.

const CFG: EpisodeCfg = {
  folder: "polemiques",
  tag: "POLÉMIQUE · RUMBA",
  scenes: [
    { id: "hook", shot: { zone: "screen", size: "medium", pos: "right", expr: "surprised", pose: "explain", yaw: -0.3, look: -1 }, visuals: [
      { t: "photo", box: { left: 40, top: 350, width: 560 }, img: "koffi_gabriel.jpg", h: 560, pos: "62% 30%", name: "KOFFI OLOMIDE" },
      { t: "badge", box: { left: 40, top: 1080, width: 600 }, at: "larret", text: "⚰️ « ARRÊT DE MORT DE LA RUMBA »", size: 26 },
    ] },
    { id: "cible", shot: { zone: "vinyl", size: "medium", pos: "left", expr: "serious", pose: "point", yaw: 0.3, look: 1 }, visuals: [
      { t: "photo", box: { right: 40, top: 350, width: 520 }, img: "innossb_afrocongo.jpg", h: 400, pos: "75% 30%", name: "INNOSS'B" },
      { t: "quote", box: { right: 40, top: 880, width: 540 }, who: "Koffi Olomide", via: "fin août 2026", text: "Innoss'B a créé l'Afro-Congo et ça a contaminé tout le monde.", at: "selon", size: 32 },
    ] },
    { id: "afro", shot: { zone: "screen", size: "medium", pos: "right", expr: "warm", pose: "open", yaw: -0.3, look: -1 }, visuals: [
      { t: "photo", box: { left: 40, top: 350, width: 580 }, img: "innossb_afrocongo.jpg", h: 420, pos: "50% center", tag: "Innoss'B · Afrocongo Planet Live" },
      { t: "chips", box: { left: 40, top: 880, width: 600 }, items: [ { k: "melange", text: "🥁 rumba + sons urbains" }, { k: "concert", text: "🎤 concept « Afrocongo Planet »" } ] },
    ] },
    { id: "unesco", shot: { zone: "console", size: "medium", pos: "right", expr: "serious", pose: "count", yaw: -0.35, look: -1, light: "cool" }, visuals: [
      { t: "chips", box: { left: 40, top: 380, width: 600 }, items: [ { k: "14", text: "📅 14 DÉCEMBRE 2021" }, { k: "patrimoine", text: "🏛️ patrimoine culturel immatériel" }, { k: "lunesco", text: "🌍 UNESCO", color: "#5FB3FF" } ] },
    ] },
    { id: "nuance", shot: { zone: "screen", size: "medium", pos: "right", expr: "smile", pose: "open", yaw: -0.3, look: -1 }, visuals: [
      { t: "quote", box: { left: 40, top: 370, width: 580 }, who: "Koffi Olomide", text: "Il y a du talent.", at: "nuance", size: 46 },
      { t: "chips", box: { left: 40, top: 720, width: 600 }, items: [ { k: "featurings", text: "🤝 des featurings pour soutenir les jeunes" }, { k: "aucune", text: "🤐 Innoss'B : aucune réponse rapportée", color: "#9A9A9A" } ] },
    ] },
    { id: "cta", shot: { zone: "screen", size: "close", pos: "center", expr: "smile", pose: "ask" }, visuals: [
      { t: "ab", aAt: "koffi", bAt: "evoluer", a: { label: "PROTÉGER LA RUMBA", icon: "🛡️", color: "#F2C14E" }, b: { label: "LA RUMBA DOIT ÉVOLUER", icon: "🚀", color: "#5FB3FF" } },
    ] },
  ],
  cues: [
    { scene: "hook", key: "larret", name: "impact" },
    { scene: "cible", key: "innossb", name: "swipe" },
    { scene: "cible", key: "selon", name: "impact" },
    { scene: "unesco", key: "lunesco", name: "reveal" },
    { scene: "nuance", key: "nuance", name: "pop" },
    { scene: "cta", key: "evoluer", name: "tick" },
  ],
};

const ep = makePolemique(SCRIPT, VOICE, CFG);
export const PolKoffi = ep.Component;
export const POL_KOFFI_FRAMES = ep.FRAMES;
