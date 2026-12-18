import { makeCinema } from "../../cinema/Cinema";
import { SReveal } from "../../cinema/ScenesStream";
import { S2Facade, S2Gift, S2Recoup, S2Signing, S2Years } from "../../cinema/ScenesCoulisses";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// FORMAT COURT (30-40 s) de « 500 000 € d'avance : un cadeau ? ». Montants hypothétiques, artiste fictif.
const ep = makeCinema(SCRIPT, VOICE, {
  hook: {
    kicker: "INDUSTRIE MUSICALE",
    question: "500 000 € d'avance : un cadeau ?",
    choc: { lines: ["500 000 €", "CADEAU ?"] },
    chapters: [
      { scene: "explication", kicker: "RÉCUPÉRABLE" },
      { scene: "calcul", kicker: "LE CALCUL" },
      { scene: "question", kicker: "ET TOI ?" },
      { scene: "signature", kicker: "RYTHMIK HITS" },
    ],
  },
  frames: [
    { from: "hook", render: (t, k) => <S2Gift t={t} kCadeau={k("cadeau")} kPas={k("pas")} />, label: "01 · L'AVANCE" },
    { from: "explication", render: (t, k) => <S2Recoup t={t} kRecup={k("recuperable")} />, label: "02 · RÉCUPÉRABLE" },
    { from: "calcul", render: (t, k) => <S2Years t={t} kRoy={k("100", "calcul")} kCinq={k("cinq", "attente")} span={0} />, label: "03 · 5 ANS" },
    { from: "retournement", render: (t, k) => <S2Facade t={t} kSans={k("sans")} />, label: "04 · LA FAÇADE" },
    { from: "question", render: (t, k) => <S2Signing t={t} kAvance={k("avance")} />, label: "05 · ET TOI ?" },
    { from: "signature", render: (t) => <SReveal t={t} text="LES COULISSES" />, label: "06 · RYTHMIK HITS" },
  ],
  shots: [
    { scene: "hook", cam: { offset: 0, rotY: 0, rotX: 5, z: 90, focus: 0.6 }, host: { expr: "surprised", pose: "open" } },
    { scene: "hook", at: "pas", cam: { z: 140, focus: 0.9 }, host: { expr: "serious", pose: "point" }, sfx: "impact" },
    { scene: "explication", cam: { offset: 1, rotY: 12, rotX: 6, z: 60, focus: 0.5 }, host: { expr: "serious", pose: "explain" }, sfx: "whoosh" },
    { scene: "explication", at: "recuperable", cam: { rotY: 0, z: 140, focus: 1 }, host: { expr: "serious", pose: "point" }, sfx: "impact" },
    { scene: "calcul", cam: { offset: 2, rotY: -10, rotX: 7, z: 60, focus: 0.5 }, host: { expr: "warm", pose: "count" }, sfx: "swipe" },
    { scene: "attente", at: "cinq", cam: { rotY: 0, z: 150, focus: 1 }, host: { expr: "surprised", pose: "open" }, sfx: "impact" },
    { scene: "retournement", cam: { offset: 3, rotY: 10, rotX: 6, z: 70, focus: 0.6 }, host: { expr: "serious", pose: "point" }, sfx: "reveal" },
    { scene: "question", cam: { offset: 4, rotY: -8, rotX: 6, z: 70, focus: 0.6 }, host: { expr: "smile", pose: "ask" }, sfx: "pop" },
    { scene: "signature", cam: { offset: 5, rotY: 0, rotX: 5, z: 90, focus: 0.6 }, host: { expr: "smile", pose: "open" }, sfx: "reveal" },
    { scene: "outro", cam: { offset: 5.6, z: -200, focus: 0 }, sfx: "whoosh" },
  ],
});
export const CourtAvance = ep.Component;
export const COURT_AVANCE_FRAMES = ep.FRAMES;
