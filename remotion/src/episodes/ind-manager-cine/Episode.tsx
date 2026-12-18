import { makeCinema } from "../../cinema/Cinema";
import { SBilan, SCommission, SJob, SLaw, SManager, SOffers, SProducer, SRise, SSign, SStudio, SVenue, SVote } from "../../cinema/ScenesManager";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// « Le vrai rôle d'un manager » au format pellicule 3D (fond Nuit), texte validé par l'utilisateur.
// Faits : Code du travail, art. D7121-7 (agent artistique : 10 %, 15 % avec développement de carrière).
// Montants des exemples : calculs illustratifs. Personnages fictifs.
const ep = makeCinema(SCRIPT, VOICE, {
  hook: {
    kicker: "INDUSTRIE MUSICALE",
    question: "C'est quoi, le vrai rôle d'un manager ?",
    chapters: [
      { scene: "buzz", kicker: "L'HISTOIRE" },
      { scene: "piege", kicker: "LE PIÈGE" },
      { scene: "job", kicker: "SON BOULOT" },
      { scene: "prod", kicker: "MANAGER ≠ PRODUCTEUR" },
      { scene: "commission", kicker: "COMMENT IL EST PAYÉ" },
      { scene: "loi", kicker: "CE QUE DIT LA LOI" },
      { scene: "exemples", kicker: "EXEMPLES CONCRETS" },
      { scene: "bilan", kicker: "EN BREF" },
      { scene: "cta", kicker: "ET TOI ?" },
    ],
  },
  frames: [
    { from: "hook", render: (t) => <SManager t={t} />, label: "01 · BACKSTAGE" },
    { from: "hook", at: "liberer", render: (t) => <SStudio t={t} />, label: "02 · LIBÉRER L'ARTISTE" },
    { from: "buzz", render: (t) => <SRise t={t} />, label: "03 · ÇA EXPLOSE" },
    { from: "buzz", at: "propositions", render: (t, k) => <SOffers t={t} k1={k("salle")} k2={k("marque")} k3={k("label")} />, label: "04 · LES OFFRES" },
    { from: "piege", render: (t, k) => <SSign t={t} kMan={k("manager")} />, label: "05 · OUI À TOUT" },
    { from: "job", render: (t, k) => <SJob t={t} k={[k("trier"), k("dire"), k("negocier"), k("trouver"), k("monter")]} />, label: "06 · LE BUREAU" },
    { from: "prod", render: (t, k) => <SProducer t={t} kOwn={k("echange")} />, label: "07 · LE STUDIO" },
    { from: "commission", render: (t, k) => <SCommission t={t} kPct={k("pourcentage")} kZero={k("si")} />, label: "08 · LA COMMISSION" },
    { from: "loi", render: (t, k) => <SLaw t={t} k10={k("10")} k15={k("15")} />, label: "09 · LA LOI" },
    { from: "exemples", render: (t) => <SVenue t={t} size="bar" fee={500} />, label: "10 · PETITE SALLE" },
    { from: "exemples", at: "showcase", render: (t) => <SVenue t={t} size="prive" fee={10000} />, label: "11 · SHOWCASE" },
    { from: "exemples", at: "grande", render: (t) => <SVenue t={t} size="arena" fee={100000} />, label: "12 · GRANDE SALLE" },
    { from: "bilan", render: (t, k) => <SBilan t={t} kMan={k("manager")} />, label: "13 · EN BREF" },
    { from: "cta", render: (t) => <SVote t={t} />, label: "14 · À TOI" },
  ],
  shots: [
    { scene: "hook", cam: { offset: 0, rotY: -18, rotX: 9, z: -30 }, host: { expr: "thinking", pose: "ask" } },
    { scene: "hook", at: "liberer", cam: { offset: 1, rotY: 10, rotX: 5, z: 60 }, host: { expr: "smile", pose: "open" }, sfx: "swipe" },
    { scene: "buzz", cam: { offset: 2, rotY: -12, rotX: 7, z: 20 }, host: { expr: "warm", pose: "explain" }, sfx: "whoosh" },
    { scene: "buzz", at: "exploser", cam: { z: 110, focus: 0.5 }, host: { expr: "surprised", pose: "open" }, sfx: "reveal" },
    { scene: "buzz", at: "propositions", cam: { offset: 3, rotY: 6, rotX: 4, z: 50, focus: 0.2 }, host: { expr: "warm", pose: "count" }, sfx: "swipe" },
    { scene: "piege", cam: { offset: 4, rotY: -8, rotX: 8, z: 90, focus: 0.6 }, host: { expr: "serious", pose: "point" }, sfx: "impact" },
    { scene: "piege", at: "manager", cam: { z: 30, focus: 0.3, rotY: 4 }, host: { expr: "smile", pose: "point" }, sfx: "whoosh" },
    { scene: "job", cam: { offset: 5, rotY: 14, rotX: 5, z: 60, focus: 0.4 }, host: { expr: "warm", pose: "count" }, sfx: "swipe" },
    { scene: "job", at: "negocier", cam: { rotY: 0, z: 130, focus: 0.8 }, sfx: "tick" },
    { scene: "job", at: "monter", cam: { rotY: -6, z: 60, focus: 0.4 }, sfx: "pop" },
    { scene: "prod", cam: { offset: 6, rotY: -16, rotX: 10, z: 20, focus: 0.2 }, host: { expr: "serious", pose: "point" }, sfx: "impact" },
    { scene: "prod", at: "echange", cam: { rotY: 0, z: 120, focus: 0.8 }, host: { expr: "serious", pose: "explain" }, sfx: "reveal" },
    { scene: "commission", cam: { offset: 7, rotY: 10, rotX: 6, z: 50, focus: 0.4 }, host: { expr: "warm", pose: "open" }, sfx: "swipe" },
    { scene: "commission", at: "si", cam: { z: 120, focus: 0.9, rotY: 0 }, host: { expr: "serious", pose: "point" }, sfx: "impact" },
    { scene: "loi", cam: { offset: 8, rotY: -10, rotX: 12, z: 40, focus: 0.3 }, host: { expr: "serious", pose: "explain" }, sfx: "whoosh" },
    { scene: "loi", at: "10", cam: { rotY: 0, rotX: 4, z: 120, focus: 0.9 }, host: { expr: "serious", pose: "point" }, sfx: "reveal" },
    { scene: "loi", at: "15", sfx: "pop" },
    { scene: "exemples", cam: { offset: 9, rotY: 12, rotX: 6, z: 70, focus: 0.6 }, host: { expr: "warm", pose: "count" }, sfx: "swipe" },
    { scene: "exemples", at: "showcase", cam: { offset: 10, rotY: -4, z: 90, focus: 0.7 }, sfx: "swipe" },
    { scene: "exemples", at: "grande", cam: { offset: 11, rotY: 0, rotX: 3, z: 150, focus: 1 }, host: { expr: "surprised", pose: "open" }, sfx: "impact" },
    { scene: "bilan", cam: { offset: 12, rotY: -6, rotX: 6, z: 70, focus: 0.5 }, host: { expr: "smile", pose: "explain" }, sfx: "whoosh" },
    { scene: "bilan", at: "manager", host: { expr: "smile", pose: "point" }, sfx: "reveal" },
    { scene: "cta", cam: { offset: 13, rotY: 0, rotX: 5, z: 90, focus: 0.6 }, host: { expr: "smile", pose: "ask" }, sfx: "pop" },
    { scene: "outro", cam: { offset: 13.6, z: -200, focus: 0 }, sfx: "whoosh" },
  ],
});
export const IndManagerCine = ep.Component;
export const IND_MANAGER_CINE_FRAMES = ep.FRAMES;
