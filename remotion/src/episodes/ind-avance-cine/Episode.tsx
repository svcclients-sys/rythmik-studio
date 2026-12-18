import { makeCinema } from "../../cinema/Cinema";
import { SReveal } from "../../cinema/ScenesStream";
import { S2Conditions, S2Facade, S2Gift, S2Lifestyle, S2Recoup, S2Signing, S2Years } from "../../cinema/ScenesCoulisses";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// « 500 000 € d'avance : un cadeau ? » — texte de l'utilisateur, format pellicule 3D (fond Nuit).
// Artiste et label fictifs ; montants hypothétiques ; « généralement récupérable » / « certains frais » gardés tels quels.
const ep = makeCinema(SCRIPT, VOICE, {
  hook: {
    kicker: "INDUSTRIE MUSICALE",
    question: "500 000 € d'avance : un cadeau ?",
    chapters: [
      { scene: "situation", kicker: "LA SIGNATURE" },
      { scene: "explication", kicker: "RÉCUPÉRABLE" },
      { scene: "calcul", kicker: "LE CALCUL" },
      { scene: "retournement", kicker: "RETOURNEMENT" },
      { scene: "conclusion", kicker: "CE QUI COMPTE" },
      { scene: "signature", kicker: "RYTHMIK HITS" },
    ],
  },
  frames: [
    { from: "hook", render: (t, k) => <S2Gift t={t} kCadeau={k("cadeau")} kPas={k("pas")} />, label: "01 · L'AVANCE" },
    { from: "situation", render: (t, k) => <S2Signing t={t} kAvance={k("avance")} />, label: "02 · LE CONTRAT" },
    { from: "train", render: (t, k) => <S2Lifestyle t={t} k={[k("voiture"), k("demenage"), k("change")]} />, label: "03 · TRAIN DE VIE" },
    { from: "explication", render: (t, k) => <S2Recoup t={t} kRecup={k("recuperable")} />, label: "04 · RÉCUPÉRABLE" },
    { from: "frais", render: (t, k) => <S2Recoup t={t} kRecup={0} kFrais={[k("production"), k("clips"), k("promotion"), k("recuperables")]} />, label: "05 · LES FRAIS" },
    { from: "calcul", render: (t, k) => <S2Years t={t} kRoy={k("100", "calcul")} kCinq={k("cinq", "attente")} span={0} />, label: "06 · 5 ANS" },
    { from: "retournement", render: (t, k) => <S2Facade t={t} kSans={k("sans")} />, label: "07 · LA FAÇADE" },
    { from: "conclusion", render: (t, k) => <S2Conditions t={t} kCond={k("conditions")} />, label: "08 · LES CONDITIONS" },
    { from: "signature", render: (t) => <SReveal t={t} text="LES COULISSES" />, label: "09 · RYTHMIK HITS" },
  ],
  shots: [
    { scene: "hook", cam: { offset: 0, rotY: -18, rotX: 9, z: -30 }, host: { expr: "thinking", pose: "ask" } },
    { scene: "hook", at: "cadeau", cam: { rotY: 0, rotX: 5, z: 90, focus: 0.6 }, host: { expr: "surprised", pose: "open" }, sfx: "reveal" },
    { scene: "hook", at: "pas", cam: { z: 140, focus: 0.9 }, host: { expr: "serious", pose: "point" }, sfx: "impact" },
    { scene: "situation", cam: { offset: 1, rotY: 12, rotX: 6, z: 50, focus: 0.4 }, host: { expr: "warm", pose: "explain" }, sfx: "whoosh" },
    { scene: "situation", at: "avance", cam: { rotY: 0, z: 120, focus: 0.8 }, host: { expr: "smile", pose: "open" }, sfx: "pop" },
    { scene: "train", cam: { offset: 2, rotY: -12, rotX: 7, z: 50, focus: 0.4 }, host: { expr: "smile", pose: "count" }, sfx: "swipe" },
    { scene: "explication", cam: { offset: 3, rotY: 10, rotX: 6, z: 60, focus: 0.5 }, host: { expr: "serious", pose: "explain" }, sfx: "whoosh" },
    { scene: "explication", at: "recuperable", cam: { rotY: 0, z: 140, focus: 1 }, host: { expr: "serious", pose: "point" }, sfx: "impact" },
    { scene: "frais", cam: { offset: 4, rotY: -10, rotX: 7, z: 60, focus: 0.5 }, host: { expr: "warm", pose: "count" }, sfx: "swipe" },
    { scene: "calcul", cam: { offset: 5, rotY: 12, rotX: 6, z: 60, focus: 0.5 }, host: { expr: "warm", pose: "explain" }, sfx: "whoosh" },
    { scene: "attente", at: "cinq", cam: { rotY: 0, z: 150, focus: 1 }, host: { expr: "surprised", pose: "open" }, sfx: "impact" },
    { scene: "retournement", cam: { offset: 6, rotY: -10, rotX: 7, z: 60, focus: 0.5 }, host: { expr: "serious", pose: "point" }, sfx: "reveal" },
    { scene: "conclusion", cam: { offset: 7, rotY: 8, rotX: 6, z: 60, focus: 0.5 }, host: { expr: "warm", pose: "explain" }, sfx: "whoosh" },
    { scene: "conclusion", at: "conditions", cam: { rotY: 0, z: 130, focus: 0.9 }, host: { expr: "serious", pose: "point" }, sfx: "pop" },
    { scene: "signature", cam: { offset: 8, rotY: 0, rotX: 5, z: 90, focus: 0.6 }, host: { expr: "smile", pose: "open" }, sfx: "reveal" },
    { scene: "outro", cam: { offset: 8.6, z: -200, focus: 0 }, sfx: "whoosh" },
  ],
});
export const IndAvanceCine = ep.Component;
export const IND_AVANCE_CINE_FRAMES = ep.FRAMES;
