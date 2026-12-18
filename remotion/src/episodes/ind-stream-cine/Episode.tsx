import { makeCinema } from "../../cinema/Cinema";
import { SAdvance0, SCalc450, SChain, SMillion, SPool, SReveal, SSingle, SVersus, SWhatCounts } from "../../cinema/ScenesStream";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// « Un million d'écoutes, l'artiste est-il riche ? » — texte de l'utilisateur, format pellicule 3D (fond Nuit).
// Faits : Spotify reverse aux ayants droit selon les revenus et la part des écoutes (modèle « streamshare »).
// 3 000 € et 15 % : hypothèse de calcul annoncée comme telle (« Imaginons »). Artistes fictifs.
const ep = makeCinema(SCRIPT, VOICE, {
  hook: {
    kicker: "INDUSTRIE MUSICALE",
    question: "1 million d'écoutes : l'artiste est-il riche ?",
    chapters: [
      { scene: "situation", kicker: "MISE EN SITUATION" },
      { scene: "explication", kicker: "COMMENT ÇA PAIE" },
      { scene: "calcul", kicker: "LE CALCUL" },
      { scene: "avance", kicker: "L'AVANCE" },
      { scene: "retournement", kicker: "RETOURNEMENT" },
      { scene: "conclusion", kicker: "CE QUI COMPTE" },
      { scene: "signature", kicker: "RYTHMIK HITS" },
    ],
  },
  frames: [
    { from: "hook", render: (t, k) => <SMillion t={t} kRiche={k("riche")} kPas={k("pas")} />, label: "01 · 1 MILLION" },
    { from: "situation", render: (t, k) => <SSingle t={t} kArgent={k("largent", "argent")} kAttention={k("attention", "argent")} />, label: "02 · LE SINGLE" },
    { from: "explication", render: (t, k) => <SPool t={t} kRevenus={k("revenus")} kPart={k("part")} />, label: "03 · LA PLATEFORME" },
    { from: "contrats", render: (t, k) => <SChain t={t} k={[k("distributeur"), k("label"), k("auteurs"), k("compositeurs")]} />, label: "04 · LA CHAÎNE" },
    { from: "calcul", render: (t, k) => <SCalc450 t={t} k3000={k("3")} k15={k("15")} k450={k("450")} kDed={k("deductions")} />, label: "05 · 3 000 → 450" },
    { from: "avance", render: (t, k) => <SAdvance0 t={t} kAvance={k("avance")} kRien={k("rien")} />, label: "06 · L'AVANCE" },
    { from: "retournement", render: (t, k) => <SVersus t={t} kInde={k("independant")} kMoins={k("moins")} />, label: "07 · INDÉPENDANT" },
    { from: "conclusion", render: (t, k) => <SWhatCounts t={t} kPossede={k("possedes")} kSigne={k("signe")} />, label: "08 · CE QUI COMPTE" },
    { from: "signature", render: (t) => <SReveal t={t} />, label: "09 · RYTHMIK HITS" },
  ],
  shots: [
    { scene: "hook", cam: { offset: 0, rotY: -18, rotX: 9, z: -30 }, host: { expr: "thinking", pose: "ask" } },
    { scene: "hook", at: "riche", cam: { rotY: 0, rotX: 5, z: 90, focus: 0.6 }, host: { expr: "surprised", pose: "open" }, sfx: "reveal" },
    { scene: "hook", at: "pas", cam: { z: 140, focus: 0.9 }, host: { expr: "serious", pose: "point" }, sfx: "impact" },
    { scene: "situation", cam: { offset: 1, rotY: 12, rotX: 6, z: 50, focus: 0.4 }, host: { expr: "warm", pose: "explain" }, sfx: "whoosh" },
    { scene: "argent", at: "attention", cam: { rotY: 0, z: 120, focus: 0.8 }, host: { expr: "serious", pose: "point" }, sfx: "impact" },
    { scene: "explication", cam: { offset: 2, rotY: -12, rotX: 7, z: 50, focus: 0.4 }, host: { expr: "warm", pose: "explain" }, sfx: "swipe" },
    { scene: "explication", at: "part", cam: { rotY: 0, z: 120, focus: 0.8 }, host: { expr: "warm", pose: "count" }, sfx: "tick" },
    { scene: "contrats", cam: { offset: 3, rotY: 10, rotX: 6, z: 40, focus: 0.3 }, host: { expr: "serious", pose: "count" }, sfx: "whoosh" },
    { scene: "calcul", cam: { offset: 4, rotY: -10, rotX: 7, z: 60, focus: 0.5 }, host: { expr: "warm", pose: "explain" }, sfx: "swipe" },
    { scene: "calcul", at: "450", cam: { rotY: 0, z: 150, focus: 1 }, host: { expr: "surprised", pose: "open" }, sfx: "impact" },
    { scene: "calcul", at: "deductions", cam: { z: 110, focus: 0.8 }, host: { expr: "serious", pose: "point" }, sfx: "tick" },
    { scene: "avance", cam: { offset: 5, rotY: 12, rotX: 6, z: 60, focus: 0.5 }, host: { expr: "serious", pose: "explain" }, sfx: "whoosh" },
    { scene: "avance", at: "rien", cam: { rotY: 0, z: 140, focus: 1 }, host: { expr: "serious", pose: "open" }, sfx: "impact" },
    { scene: "retournement", cam: { offset: 6, rotY: -10, rotX: 7, z: 60, focus: 0.5 }, host: { expr: "smile", pose: "point" }, sfx: "reveal" },
    { scene: "conclusion", cam: { offset: 7, rotY: 8, rotX: 6, z: 60, focus: 0.5 }, host: { expr: "warm", pose: "explain" }, sfx: "whoosh" },
    { scene: "conclusion", at: "possedes", cam: { rotY: 0, z: 130, focus: 0.9 }, host: { expr: "smile", pose: "count" }, sfx: "pop" },
    { scene: "signature", cam: { offset: 8, rotY: 0, rotX: 5, z: 90, focus: 0.6 }, host: { expr: "smile", pose: "open" }, sfx: "reveal" },
    { scene: "outro", cam: { offset: 8.6, z: -200, focus: 0 }, sfx: "whoosh" },
  ],
});
export const IndStreamCine = ep.Component;
export const IND_STREAM_CINE_FRAMES = ep.FRAMES;
