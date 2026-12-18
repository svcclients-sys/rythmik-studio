import { makeCinema } from "../../cinema/Cinema";
import { SAllHats, SAskRole, SCollect, SCreators, SDuration, SMaster, SOwners, SPerformer, SPublisher, SRadioSplit, STeam, STwoThings } from "../../cinema/ScenesDroits";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// « Derrière un son, qui touche quoi ? » : les ayants droit d'un morceau, au format pellicule 3D (fond Nuit).
// Faits : CPI L123-1 (droit d'auteur : 70 ans après la mort de l'auteur), CPI L211-4 (phonogramme publié :
// 70 ans, loi du 20 février 2015) ; rémunération équitable perçue par la SPRE, partagée 50/50 entre
// producteurs (SCPP, SPPF) et artistes-interprètes (Adami, Spedidam). Personnages fictifs.
const ep = makeCinema(SCRIPT, VOICE, {
  hook: {
    kicker: "INDUSTRIE MUSICALE",
    question: "Derrière un son, qui touche quoi ?",
    chapters: [
      { scene: "deux", kicker: "DEUX DROITS" },
      { scene: "oeuvre", kicker: "L'ŒUVRE" },
      { scene: "editeur", kicker: "L'ÉDITEUR" },
      { scene: "sacem", kicker: "LA COLLECTE" },
      { scene: "master", kicker: "L'ENREGISTREMENT" },
      { scene: "interprete", kicker: "L'INTERPRÈTE" },
      { scene: "radio", kicker: "EXEMPLE" },
      { scene: "duree", kicker: "COMBIEN DE TEMPS" },
      { scene: "cumul", kicker: "TOUTES LES CASQUETTES" },
      { scene: "bilan", kicker: "EN BREF" },
      { scene: "cta", kicker: "ET TOI ?" },
    ],
  },
  frames: [
    { from: "hook", render: (t) => <SOwners t={t} />, label: "01 · UN SON" },
    { from: "deux", render: (t, k) => <STwoThings t={t} kOeuvre={k("luvre")} kEnr={k("lenregistrement")} />, label: "02 · ŒUVRE / ENREGISTREMENT" },
    { from: "oeuvre", render: (t, k) => <SCreators t={t} kComp={k("compositeur")} kBeat={k("beatmaker")} />, label: "03 · LES CRÉATEURS" },
    { from: "editeur", render: (t, k) => <SPublisher t={t} kPlace={k("place")} kShare={k("partage")} />, label: "04 · L'ÉDITEUR" },
    { from: "sacem", render: (t, k) => <SCollect t={t} k={[k("radio"), k("streaming"), k("concerts"), k("magasins")]} />, label: "05 · SACEM" },
    { from: "master", render: (t, k) => <SMaster t={t} kPay={k("paye")} kLabel={k("souvent")} />, label: "06 · LE MASTER" },
    { from: "interprete", render: (t, k) => <SPerformer t={t} kVoisins={k("voisins")} kGeres={k("geres")} />, label: "07 · LA VOIX" },
    { from: "radio", render: (t, k) => <SRadioSplit t={t} kHalf={k("moitie")} />, label: "08 · À LA RADIO" },
    { from: "duree", render: (t, k) => <SDuration t={t} kA={k("courent")} kB={k("ceux")} />, label: "09 · 70 ANS" },
    { from: "cumul", render: (t, k) => <SAllHats t={t} k={[k("ecrit"), k("compose"), k("produit")]} />, label: "10 · TOUT EN UN" },
    { from: "bilan", render: (t, k) => <STeam t={t} kTeam={k("equipe")} />, label: "11 · L'ÉQUIPE" },
    { from: "cta", render: (t) => <SAskRole t={t} />, label: "12 · À TOI" },
  ],
  shots: [
    { scene: "hook", cam: { offset: 0, rotY: -18, rotX: 9, z: -30 }, host: { expr: "thinking", pose: "ask" } },
    { scene: "hook", at: "tu", cam: { rotY: 0, rotX: 5, z: 100, focus: 0.7 }, host: { expr: "smile", pose: "ask" }, sfx: "reveal" },
    { scene: "deux", cam: { offset: 1, rotY: 12, rotX: 6, z: 40, focus: 0.3 }, host: { expr: "warm", pose: "count" }, sfx: "whoosh" },
    { scene: "deux", at: "lenregistrement", cam: { rotY: 0, z: 120, focus: 0.8 }, host: { expr: "warm", pose: "explain" }, sfx: "swipe" },
    { scene: "oeuvre", cam: { offset: 2, rotY: -12, rotX: 7, z: 50, focus: 0.4 }, host: { expr: "warm", pose: "explain" }, sfx: "swipe" },
    { scene: "oeuvre", at: "beatmaker", cam: { rotY: 4, z: 120, focus: 0.8 }, host: { expr: "smile", pose: "point" }, sfx: "pop" },
    { scene: "editeur", cam: { offset: 3, rotY: 10, rotX: 6, z: 50, focus: 0.4 }, host: { expr: "warm", pose: "open" }, sfx: "whoosh" },
    { scene: "editeur", at: "partage", cam: { rotY: 0, z: 120, focus: 0.8 }, host: { expr: "smile", pose: "explain" }, sfx: "tick" },
    { scene: "sacem", cam: { offset: 4, rotY: -10, rotX: 8, z: 70, focus: 0.6 }, host: { expr: "warm", pose: "count" }, sfx: "swipe" },
    { scene: "sacem", at: "magasins", cam: { rotY: 0, z: 130, focus: 0.9 }, host: { expr: "surprised", pose: "open" }, sfx: "reveal" },
    { scene: "master", cam: { offset: 5, rotY: 12, rotX: 6, z: 60, focus: 0.5 }, host: { expr: "serious", pose: "explain" }, sfx: "whoosh" },
    { scene: "master", at: "souvent", cam: { rotY: 0, z: 130, focus: 0.9 }, host: { expr: "serious", pose: "point" }, sfx: "impact" },
    { scene: "interprete", cam: { offset: 6, rotY: -14, rotX: 8, z: 50, focus: 0.4 }, host: { expr: "warm", pose: "open" }, sfx: "swipe" },
    { scene: "interprete", at: "voisins", cam: { rotY: 0, z: 120, focus: 0.8 }, host: { expr: "smile", pose: "point" }, sfx: "pop" },
    { scene: "radio", cam: { offset: 7, rotY: 10, rotX: 6, z: 60, focus: 0.5 }, host: { expr: "warm", pose: "explain" }, sfx: "whoosh" },
    { scene: "radio", at: "moitie", cam: { rotY: 0, z: 140, focus: 0.9 }, host: { expr: "smile", pose: "count" }, sfx: "reveal" },
    { scene: "duree", cam: { offset: 8, rotY: -8, rotX: 6, z: 50, focus: 0.4 }, host: { expr: "serious", pose: "explain" }, sfx: "tick" },
    { scene: "duree", at: "ceux", cam: { rotY: 0, z: 120, focus: 0.8 }, host: { expr: "serious", pose: "point" }, sfx: "swipe" },
    { scene: "cumul", cam: { offset: 9, rotY: 10, rotX: 6, z: 80, focus: 0.7 }, host: { expr: "smile", pose: "count" }, sfx: "pop" },
    { scene: "cumul", at: "tous", cam: { rotY: 0, z: 140, focus: 1 }, host: { expr: "surprised", pose: "open" }, sfx: "impact" },
    { scene: "bilan", cam: { offset: 10, rotY: -6, rotX: 6, z: 70, focus: 0.5 }, host: { expr: "serious", pose: "explain" }, sfx: "whoosh" },
    { scene: "bilan", at: "equipe", cam: { z: 130, focus: 0.9 }, host: { expr: "smile", pose: "open" }, sfx: "reveal" },
    { scene: "cta", cam: { offset: 11, rotY: 0, rotX: 5, z: 90, focus: 0.6 }, host: { expr: "smile", pose: "ask" }, sfx: "pop" },
    { scene: "outro", cam: { offset: 11.6, z: -200, focus: 0 }, sfx: "whoosh" },
  ],
});
export const IndDroitsCine = ep.Component;
export const IND_DROITS_CINE_FRAMES = ep.FRAMES;
