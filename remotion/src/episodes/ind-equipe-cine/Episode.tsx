import { makeCinema } from "../../cinema/Cinema";
import { SAdvance, SAskTeam, SBeatSale, SBooker, SCalc, SCrew, SEngineer, SFixed, SLabelDeal, SLeftover, SLinked, SNovaMomo, SPress, STwoWays } from "../../cinema/ScenesEquipe";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// « Qui travaille autour d'un rappeur ? » au format pellicule 3D (fond Nuit). Nova et Momo sont fictifs.
// Faits : commission du manager agent artistique 10 % (15 % avec développement de carrière, Code du travail
// D7121-7) ; agent / booker : souvent ~10 %, rarement plus de 15 % (Ditto Music) ; avance récupérable sur les
// redevances, non remboursable si les ventes sont insuffisantes ; taux de redevance libre, négocié.
// Montants : ordres de grandeur (≈ 0,3-0,4 c€ par écoute pour le producteur), exemple à 10 %.
const ep = makeCinema(SCRIPT, VOICE, {
  hook: {
    kicker: "INDUSTRIE MUSICALE",
    question: "Qui travaille autour d'un rappeur ?",
    chapters: [
      { scene: "intro", kicker: "EXEMPLE FICTIF" },
      { scene: "facons", kicker: "DEUX FAÇONS D'ÊTRE PAYÉ" },
      { scene: "beat", kicker: "PAYÉS POUR LEUR TRAVAIL" },
      { scene: "label", kicker: "PAYÉS AU POURCENTAGE" },
      { scene: "calcul", kicker: "LE CALCUL" },
      { scene: "avance", kicker: "L'AVANCE" },
      { scene: "booker", kicker: "LES CONCERTS" },
      { scene: "manager", kicker: "LE MANAGER" },
      { scene: "bilan", kicker: "EN BREF" },
      { scene: "cta", kicker: "ET TOI ?" },
    ],
  },
  frames: [
    { from: "hook", render: (t) => <SCrew t={t} />, label: "01 · L'ÉQUIPE" },
    { from: "intro", render: (t, k) => <SNovaMomo t={t} kMomo={k("son")} kTeam={k("monte")} />, label: "02 · NOVA & MOMO" },
    { from: "facons", render: (t, k) => <STwoWays t={t} kWork={k("travail")} kPct={k("pourcentage")} />, label: "03 · DEUX FAÇONS" },
    { from: "beat", render: (t, k) => <SBeatSale t={t} kLoc={k("location")} kExclu={k("exclusivite")} />, label: "04 · BEATMAKER" },
    { from: "inge", render: (t, k) => <SEngineer t={t} kTitre={k("titre")} kJour={k("journee")} />, label: "05 · INGÉ SON" },
    { from: "presse", render: (t, k) => <SPress t={t} kForfait={k("forfait")} />, label: "06 · ATTACHÉ DE PRESSE" },
    { from: "fixe", render: (t, k) => <SFixed t={t} kOuPas={k("pas")} />, label: "07 · QUOI QU'IL ARRIVE" },
    { from: "label", render: (t, k) => <SLabelDeal t={t} kGarde={k("garde")} kPct={k("pourcentage")} />, label: "08 · LE LABEL" },
    { from: "calcul", render: (t, k) => <SCalc t={t} kMillion={k("million")} kNova={k("pour")} />, label: "09 · 1 MILLION D'ÉCOUTES" },
    { from: "avance", render: (t, k) => <SAdvance t={t} kTant={k("tant")} kMais={k("mais")} />, label: "10 · L'AVANCE" },
    { from: "booker", render: (t, k) => <SBooker t={t} kSouvent={k("souvent")} />, label: "11 · LE BOOKER" },
    { from: "manager", render: (t, k) => <SLinked t={t} kPct={k("prend")} kLink={k("ces")} />, label: "12 · SI NOVA GAGNE" },
    { from: "bilan", render: (t, k) => <SLeftover t={t} kReste={k("reste")} />, label: "13 · CE QUI RESTE" },
    { from: "cta", render: (t) => <SAskTeam t={t} />, label: "14 · À TOI" },
  ],
  shots: [
    { scene: "hook", cam: { offset: 0, rotY: -18, rotX: 9, z: -30 }, host: { expr: "thinking", pose: "ask" } },
    { scene: "hook", at: "toute", cam: { rotY: 0, rotX: 5, z: 100, focus: 0.7 }, host: { expr: "smile", pose: "open" }, sfx: "reveal" },
    { scene: "intro", cam: { offset: 1, rotY: 12, rotX: 6, z: 50, focus: 0.4 }, host: { expr: "warm", pose: "explain" }, sfx: "whoosh" },
    { scene: "facons", cam: { offset: 2, rotY: -10, rotX: 7, z: 70, focus: 0.6 }, host: { expr: "warm", pose: "count" }, sfx: "swipe" },
    { scene: "facons", at: "pourcentage", cam: { rotY: 0, z: 120, focus: 0.9 }, sfx: "pop" },
    { scene: "beat", cam: { offset: 3, rotY: 10, rotX: 6, z: 60, focus: 0.5 }, host: { expr: "warm", pose: "explain" }, sfx: "whoosh" },
    { scene: "beat", at: "exclusivite", cam: { rotY: 0, z: 120, focus: 0.8 }, host: { expr: "surprised", pose: "open" }, sfx: "tick" },
    { scene: "inge", cam: { offset: 4, rotY: -12, rotX: 7, z: 60, focus: 0.5 }, host: { expr: "warm", pose: "explain" }, sfx: "swipe" },
    { scene: "presse", cam: { offset: 5, rotY: 12, rotX: 6, z: 60, focus: 0.5 }, host: { expr: "smile", pose: "open" }, sfx: "swipe" },
    { scene: "fixe", cam: { offset: 6, rotY: 0, rotX: 5, z: 110, focus: 0.8 }, host: { expr: "serious", pose: "point" }, sfx: "impact" },
    { scene: "label", cam: { offset: 7, rotY: -12, rotX: 8, z: 50, focus: 0.4 }, host: { expr: "serious", pose: "explain" }, sfx: "whoosh" },
    { scene: "label", at: "garde", cam: { rotY: 0, z: 120, focus: 0.8 }, host: { expr: "serious", pose: "point" }, sfx: "reveal" },
    { scene: "calcul", cam: { offset: 8, rotY: 10, rotX: 6, z: 70, focus: 0.6 }, host: { expr: "warm", pose: "count" }, sfx: "tick" },
    { scene: "calcul", at: "pour", cam: { rotY: 0, z: 140, focus: 1 }, host: { expr: "surprised", pose: "open" }, sfx: "impact" },
    { scene: "avance", cam: { offset: 9, rotY: -10, rotX: 7, z: 60, focus: 0.5 }, host: { expr: "serious", pose: "explain" }, sfx: "swipe" },
    { scene: "avance", at: "mais", cam: { rotY: 0, z: 120, focus: 0.8 }, host: { expr: "smile", pose: "open" }, sfx: "pop" },
    { scene: "booker", cam: { offset: 10, rotY: 12, rotX: 6, z: 60, focus: 0.5 }, host: { expr: "warm", pose: "explain" }, sfx: "whoosh" },
    { scene: "manager", cam: { offset: 11, rotY: -8, rotX: 6, z: 60, focus: 0.5 }, host: { expr: "warm", pose: "point" }, sfx: "swipe" },
    { scene: "manager", at: "ces", cam: { rotY: 0, z: 130, focus: 0.9 }, host: { expr: "serious", pose: "explain" }, sfx: "reveal" },
    { scene: "bilan", cam: { offset: 12, rotY: 6, rotX: 6, z: 70, focus: 0.5 }, host: { expr: "serious", pose: "explain" }, sfx: "whoosh" },
    { scene: "bilan", at: "reste", cam: { z: 130, focus: 0.9 }, host: { expr: "smile", pose: "point" }, sfx: "impact" },
    { scene: "cta", cam: { offset: 13, rotY: 0, rotX: 5, z: 90, focus: 0.6 }, host: { expr: "smile", pose: "ask" }, sfx: "pop" },
    { scene: "outro", cam: { offset: 13.6, z: -200, focus: 0 }, sfx: "whoosh" },
  ],
});
export const IndEquipeCine = ep.Component;
export const IND_EQUIPE_CINE_FRAMES = ep.FRAMES;
