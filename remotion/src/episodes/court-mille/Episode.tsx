import { makeCinema } from "../../cinema/Cinema";
import { SReveal } from "../../cinema/ScenesStream";
import { KFair, KPercent, KRedistrib, KRule, KSecret, KThreshold } from "../../cinema/ScenesCourt";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// FORMAT COURT — règle Spotify des 1 000 écoutes (en vigueur depuis avril 2024, page officielle
// « Track monetization eligibility ») ; 99,5 % attribué à Spotify.
const ep = makeCinema(SCRIPT, VOICE, {
  hook: {
    kicker: "STREAMING",
    question: "Moins de 1 000 écoutes = 0 € ?",
    choc: { lines: ["999 ▶", "= 0 € ?"] },
    chapters: [
      { scene: "regle", kicker: "LA RÈGLE" },
      { scene: "argent", kicker: "OÙ VA L'ARGENT" },
      { scene: "question", kicker: "ET TOI ?" },
      { scene: "signature", kicker: "RYTHMIK HITS" },
    ],
  },
  frames: [
    { from: "hook", render: (t, k) => <KThreshold t={t} kRien={k("rien")} />, label: "01 · 999 ÉCOUTES" },
    { from: "regle", render: (t, k) => <KRule t={t} kAvril={k("avril")} kMille={k("1")} kRoy={k("royalties")} />, label: "02 · LA RÈGLE" },
    { from: "auditeurs", render: (t, k) => <KSecret t={t} kSecret={k("secret")} />, label: "03 · LES AUDITEURS" },
    { from: "argent", render: (t, k) => <KRedistrib t={t} kRedis={k("redistribue")} />, label: "04 · REDISTRIBUÉ" },
    { from: "chiffre", render: (t) => <KPercent t={t} />, label: "05 · 99,5 %" },
    { from: "question", render: (t) => <KFair t={t} />, label: "06 · ET TOI ?" },
    { from: "signature", render: (t) => <SReveal t={t} text="LES COULISSES" />, label: "07 · RYTHMIK HITS" },
  ],
  shots: [
    { scene: "hook", cam: { offset: 0, rotY: 0, rotX: 5, z: 90, focus: 0.6 }, host: { expr: "surprised", pose: "open" } },
    { scene: "hook", at: "rien", cam: { z: 150, focus: 1 }, host: { expr: "serious", pose: "point" }, sfx: "impact" },
    { scene: "regle", cam: { offset: 1, rotY: 12, rotX: 6, z: 60, focus: 0.5 }, host: { expr: "serious", pose: "explain" }, sfx: "whoosh" },
    { scene: "regle", at: "1", cam: { rotY: 0, z: 130, focus: 0.9 }, host: { expr: "warm", pose: "count" }, sfx: "tick" },
    { scene: "auditeurs", cam: { offset: 2, rotY: -10, rotX: 7, z: 70, focus: 0.6 }, host: { expr: "thinking", pose: "explain" }, sfx: "swipe" },
    { scene: "auditeurs", at: "secret", cam: { rotY: 0, z: 140, focus: 1 }, host: { expr: "surprised", pose: "point" }, sfx: "impact" },
    { scene: "argent", cam: { offset: 3, rotY: 10, rotX: 6, z: 70, focus: 0.6 }, host: { expr: "warm", pose: "explain" }, sfx: "whoosh" },
    { scene: "chiffre", cam: { offset: 4, rotY: -8, rotX: 6, z: 90, focus: 0.8 }, host: { expr: "smile", pose: "count" }, sfx: "reveal" },
    { scene: "question", cam: { offset: 5, rotY: 8, rotX: 6, z: 70, focus: 0.6 }, host: { expr: "smile", pose: "ask" }, sfx: "pop" },
    { scene: "signature", cam: { offset: 6, rotY: 0, rotX: 5, z: 90, focus: 0.6 }, host: { expr: "smile", pose: "open" }, sfx: "reveal" },
    { scene: "outro", cam: { offset: 6.6, z: -200, focus: 0 }, sfx: "whoosh" },
  ],
});
export const CourtMille = ep.Component;
export const COURT_MILLE_FRAMES = ep.FRAMES;
