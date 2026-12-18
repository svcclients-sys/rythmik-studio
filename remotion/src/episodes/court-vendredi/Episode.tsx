import { makeCinema } from "../../cinema/Cinema";
import { SReveal } from "../../cinema/ScenesStream";
import { VBefore, VDate, VWeek, VWorld } from "../../cinema/ScenesCourt";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// FORMAT COURT — Global Release Day (IFPI, 10 juillet 2015). Avant : lundi en France,
// mardi aux États-Unis (SNEP). Objectifs : sortie mondiale simultanée, lutte contre le piratage, week-end.
const ep = makeCinema(SCRIPT, VOICE, {
  hook: {
    kicker: "INDUSTRIE MUSICALE",
    question: "Pourquoi les sons sortent le vendredi ?",
    choc: { lines: ["POURQUOI", "LE VENDREDI ?"] },
    chapters: [
      { scene: "avant", kicker: "AVANT 2015" },
      { scene: "date", kicker: "LE CHANGEMENT" },
      { scene: "monde", kicker: "POURQUOI" },
      { scene: "question", kicker: "ET TOI ?" },
      { scene: "signature", kicker: "RYTHMIK HITS" },
    ],
  },
  frames: [
    { from: "hook", render: (t, k) => <VWeek t={t} kVen={k("vendredi")} />, label: "01 · LA SEMAINE" },
    { from: "avant", render: (t, k) => <VBefore t={t} kFr={k("lundi")} kUs={k("mardi")} />, label: "02 · AVANT 2015" },
    { from: "date", render: (t, k) => <VDate t={t} kUnique={k("unique")} />, label: "03 · 10 JUILLET 2015" },
    { from: "monde", render: (t, k) => <VWorld t={t} kPirat={k("piratage")} />, label: "04 · LE MONDE ENTIER" },
    { from: "weekend", render: (t, k) => <VWeek t={t} kVen={k("debut")} weekend />, label: "05 · LE WEEK-END" },
    { from: "question", render: (t, k) => <VWeek t={t} kVen={k("vendredi")} />, label: "06 · ET TOI ?" },
    { from: "signature", render: (t) => <SReveal t={t} text="LES COULISSES" />, label: "07 · RYTHMIK HITS" },
  ],
  shots: [
    { scene: "hook", cam: { offset: 0, rotY: 0, rotX: 5, z: 90, focus: 0.6 }, host: { expr: "thinking", pose: "ask" } },
    { scene: "hook", at: "vendredi", cam: { z: 140, focus: 0.9 }, host: { expr: "surprised", pose: "point" }, sfx: "impact" },
    { scene: "avant", cam: { offset: 1, rotY: 12, rotX: 6, z: 60, focus: 0.5 }, host: { expr: "warm", pose: "count" }, sfx: "whoosh" },
    { scene: "date", cam: { offset: 2, rotY: -10, rotX: 7, z: 70, focus: 0.6 }, host: { expr: "serious", pose: "explain" }, sfx: "swipe" },
    { scene: "date", at: "vendredi", cam: { rotY: 0, z: 150, focus: 1 }, host: { expr: "surprised", pose: "open" }, sfx: "impact" },
    { scene: "monde", cam: { offset: 3, rotY: 10, rotX: 6, z: 70, focus: 0.6 }, host: { expr: "warm", pose: "explain" }, sfx: "whoosh" },
    { scene: "weekend", cam: { offset: 4, rotY: -8, rotX: 6, z: 80, focus: 0.7 }, host: { expr: "smile", pose: "open" }, sfx: "swipe" },
    { scene: "question", cam: { offset: 5, rotY: 8, rotX: 6, z: 70, focus: 0.6 }, host: { expr: "smile", pose: "ask" }, sfx: "pop" },
    { scene: "signature", cam: { offset: 6, rotY: 0, rotX: 5, z: 90, focus: 0.6 }, host: { expr: "smile", pose: "open" }, sfx: "reveal" },
    { scene: "outro", cam: { offset: 6.6, z: -200, focus: 0 }, sfx: "whoosh" },
  ],
});
export const CourtVendredi = ep.Component;
export const COURT_VENDREDI_FRAMES = ep.FRAMES;
