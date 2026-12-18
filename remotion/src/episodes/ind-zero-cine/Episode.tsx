import { makeCinema } from "../../cinema/Cinema";
import { SAdvance0, SCalc450, SMillion, SReveal, SVersus } from "../../cinema/ScenesStream";
import { S1Route, S1Scale, S1Single, S1Zero } from "../../cinema/ScenesCoulisses";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// « 1 million d'écoutes… et 0 € ? » — texte de l'utilisateur, format pellicule 3D (fond Nuit).
// Rappeur fictif ; 3 000 €, 15 % et 20 000 € sont des hypothèses annoncées comme telles.
const ep = makeCinema(SCRIPT, VOICE, {
  hook: {
    kicker: "INDUSTRIE MUSICALE",
    question: "1 million d'écoutes = 0\u00a0€ ?",
    chapters: [
      { scene: "situation", kicker: "MISE EN SITUATION" },
      { scene: "explication", kicker: "OÙ VA L'ARGENT" },
      { scene: "quinze", kicker: "LE CALCUL" },
      { scene: "avance", kicker: "L'AVANCE" },
      { scene: "retournement", kicker: "RETOURNEMENT" },
      { scene: "signature", kicker: "RYTHMIK HITS" },
    ],
  },
  frames: [
    { from: "hook", render: (t, k) => <SMillion t={t} kRiche={k("riche")} kPas={k("pas")} />, label: "01 · 1 MILLION" },
    { from: "situation", render: (t, k) => <S1Single t={t} kImag={k("imaginons")} />, label: "02 · LE SINGLE" },
    { from: "explication", render: (t, k) => <S1Route t={t} kPasse={k("passe")} />, label: "03 · LE CIRCUIT" },
    { from: "quinze", render: (t, k) => <SCalc450 t={t} k3000={2} k15={k("15")} k450={k("450")} kDed={9999} />, label: "04 · 15 %" },
    { from: "avance", render: (t, k) => <SAdvance0 t={t} kAvance={k("avance")} kRien={k("rembourser")} amount="20 000 €" />, label: "05 · L'AVANCE" },
    { from: "resultat", render: (t, k) => <S1Zero t={t} kZero={k("zero")} />, label: "06 · + 0 €" },
    { from: "retournement", render: (t, k) => <SVersus t={t} kInde={k("independant")} kMoins={k("moins")} />, label: "07 · INDÉPENDANT" },
    { from: "conclusion", render: (t, k) => <S1Scale t={t} kDroits={k("droits")} />, label: "08 · LA PROPRIÉTÉ" },
    { from: "signature", render: (t) => <SReveal t={t} text="LES COULISSES" />, label: "09 · RYTHMIK HITS" },
  ],
  shots: [
    { scene: "hook", cam: { offset: 0, rotY: -18, rotX: 9, z: -30 }, host: { expr: "thinking", pose: "ask" } },
    { scene: "hook", at: "riche", cam: { rotY: 0, rotX: 5, z: 90, focus: 0.6 }, host: { expr: "surprised", pose: "open" }, sfx: "reveal" },
    { scene: "hook", at: "pas", cam: { z: 140, focus: 0.9 }, host: { expr: "serious", pose: "point" }, sfx: "impact" },
    { scene: "situation", cam: { offset: 1, rotY: 12, rotX: 6, z: 50, focus: 0.4 }, host: { expr: "warm", pose: "explain" }, sfx: "whoosh" },
    { scene: "situation", at: "imaginons", cam: { rotY: 0, z: 120, focus: 0.8 }, host: { expr: "smile", pose: "count" }, sfx: "pop" },
    { scene: "explication", cam: { offset: 2, rotY: -12, rotX: 7, z: 50, focus: 0.4 }, host: { expr: "serious", pose: "explain" }, sfx: "swipe" },
    { scene: "explication", at: "passe", cam: { rotY: 0, z: 120, focus: 0.8 }, host: { expr: "serious", pose: "point" }, sfx: "tick" },
    { scene: "quinze", cam: { offset: 3, rotY: 10, rotX: 6, z: 60, focus: 0.5 }, host: { expr: "warm", pose: "count" }, sfx: "whoosh" },
    { scene: "quinze", at: "450", cam: { rotY: 0, z: 150, focus: 1 }, host: { expr: "surprised", pose: "open" }, sfx: "impact" },
    { scene: "avance", cam: { offset: 4, rotY: -10, rotX: 7, z: 60, focus: 0.5 }, host: { expr: "serious", pose: "explain" }, sfx: "swipe" },
    { scene: "avance", at: "rembourser", cam: { rotY: 0, z: 130, focus: 0.9 }, host: { expr: "serious", pose: "point" }, sfx: "tick" },
    { scene: "resultat", cam: { offset: 5, rotY: 12, rotX: 6, z: 70, focus: 0.6 }, host: { expr: "serious", pose: "open" }, sfx: "whoosh" },
    { scene: "resultat", at: "zero", cam: { rotY: 0, z: 160, focus: 1 }, host: { expr: "surprised", pose: "open" }, sfx: "impact" },
    { scene: "retournement", cam: { offset: 6, rotY: -10, rotX: 7, z: 60, focus: 0.5 }, host: { expr: "smile", pose: "point" }, sfx: "reveal" },
    { scene: "conclusion", cam: { offset: 7, rotY: 8, rotX: 6, z: 60, focus: 0.5 }, host: { expr: "warm", pose: "explain" }, sfx: "whoosh" },
    { scene: "conclusion", at: "droits", cam: { rotY: 0, z: 130, focus: 0.9 }, host: { expr: "smile", pose: "count" }, sfx: "pop" },
    { scene: "signature", cam: { offset: 8, rotY: 0, rotX: 5, z: 90, focus: 0.6 }, host: { expr: "smile", pose: "open" }, sfx: "reveal" },
    { scene: "outro", cam: { offset: 8.6, z: -200, focus: 0 }, sfx: "whoosh" },
  ],
});
export const IndZeroCine = ep.Component;
export const IND_ZERO_CINE_FRAMES = ep.FRAMES;
