import { makeCinema } from "../../cinema/Cinema";
import { SAdvance0, SCalc450, SMillion, SReveal, SVersus } from "../../cinema/ScenesStream";
import { S1Route, S1Zero } from "../../cinema/ScenesCoulisses";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// FORMAT COURT (30-40 s) de « 1 million d'écoutes = 0 € ? » : écran choc dès l'image 0,
// question en commentaire à la fin. Chiffres hypothétiques, rappeur fictif.
const ep = makeCinema(SCRIPT, VOICE, {
  hook: {
    kicker: "INDUSTRIE MUSICALE",
    question: "1 M d'écoutes = 0\u00a0€\u00a0?",
    choc: { lines: ["1 000 000 ▶", "= 0 € ?"] },
    chapters: [
      { scene: "quinze", kicker: "LE CALCUL" },
      { scene: "avance", kicker: "L'AVANCE" },
      { scene: "question", kicker: "ET TOI ?" },
      { scene: "signature", kicker: "RYTHMIK HITS" },
    ],
  },
  frames: [
    { from: "hook", render: (t, k) => <SMillion t={t} kRiche={k("riche")} kPas={k("pas")} />, label: "01 · 1 MILLION" },
    { from: "situation", render: (t, k) => <S1Route t={t} kPasse={k("passe")} />, label: "02 · LE CIRCUIT" },
    { from: "quinze", render: (t, k) => <SCalc450 t={t} k3000={2} k15={k("15")} k450={k("450")} kDed={9999} />, label: "03 · 15 %" },
    { from: "avance", render: (t, k) => <SAdvance0 t={t} kAvance={k("avance")} kRien={k("rembourser")} />, label: "04 · L'AVANCE" },
    { from: "resultat", render: (t, k) => <S1Zero t={t} kZero={k("zero")} />, label: "05 · + 0 €" },
    { from: "question", render: (t, k) => <SVersus t={t} kInde={k("independant")} kMoins={k("commentaire")} />, label: "06 · ET TOI ?" },
    { from: "signature", render: (t) => <SReveal t={t} text="LES COULISSES" />, label: "07 · RYTHMIK HITS" },
  ],
  shots: [
    { scene: "hook", cam: { offset: 0, rotY: 0, rotX: 5, z: 90, focus: 0.6 }, host: { expr: "surprised", pose: "open" } },
    { scene: "hook", at: "pas", cam: { z: 140, focus: 0.9 }, host: { expr: "serious", pose: "point" }, sfx: "impact" },
    { scene: "situation", cam: { offset: 1, rotY: 12, rotX: 6, z: 60, focus: 0.5 }, host: { expr: "serious", pose: "explain" }, sfx: "whoosh" },
    { scene: "quinze", cam: { offset: 2, rotY: -10, rotX: 7, z: 70, focus: 0.6 }, host: { expr: "warm", pose: "count" }, sfx: "swipe" },
    { scene: "quinze", at: "450", cam: { rotY: 0, z: 150, focus: 1 }, host: { expr: "surprised", pose: "open" }, sfx: "impact" },
    { scene: "avance", cam: { offset: 3, rotY: 10, rotX: 6, z: 70, focus: 0.6 }, host: { expr: "serious", pose: "explain" }, sfx: "whoosh" },
    { scene: "resultat", cam: { offset: 4, rotY: -8, rotX: 6, z: 80, focus: 0.7 }, host: { expr: "serious", pose: "open" }, sfx: "swipe" },
    { scene: "resultat", at: "zero", cam: { rotY: 0, z: 160, focus: 1 }, host: { expr: "surprised", pose: "open" }, sfx: "impact" },
    { scene: "question", cam: { offset: 5, rotY: 8, rotX: 6, z: 70, focus: 0.6 }, host: { expr: "smile", pose: "ask" }, sfx: "pop" },
    { scene: "signature", cam: { offset: 6, rotY: 0, rotX: 5, z: 90, focus: 0.6 }, host: { expr: "smile", pose: "open" }, sfx: "reveal" },
    { scene: "outro", cam: { offset: 6.6, z: -200, focus: 0 }, sfx: "whoosh" },
  ],
});
export const CourtZero = ep.Component;
export const COURT_ZERO_FRAMES = ep.FRAMES;
