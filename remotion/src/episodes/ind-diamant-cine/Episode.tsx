import { makeCinema } from "../../cinema/Cinema";
import { SArtistShare, SAskAlbum, SDiamondWall, SDrip, SGoldToDiamond, SIndie, SLabelVault, SPnl, SRente, SRights, SStreams } from "../../cinema/ScenesDiamant";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// « Un disque de diamant, ça rapporte combien ? » au format pellicule 3D (fond Nuit).
// Faits : seuil diamant album 500 000, 1 500 streams = 1 vente (SNEP / CNM).
// PNL « Dans la légende » (2016) triple diamant, plus de 1,5 M (Purebreak, Orange).
// Nova est un artiste imaginaire ; les montants sont des ordres de grandeur estimés.
const ep = makeCinema(SCRIPT, VOICE, {
  hook: {
    kicker: "INDUSTRIE MUSICALE",
    question: "Un disque de diamant, ça rapporte combien ?",
    chapters: [
      { scene: "seuil", kicker: "LE SEUIL" },
      { scene: "streaming", kicker: "EN ÉCOUTES" },
      { scene: "label", kicker: "EXEMPLE FICTIF" },
      { scene: "artiste", kicker: "LA PART DE L'ARTISTE" },
      { scene: "inde", kicker: "EN INDÉPENDANT" },
      { scene: "sacem", kicker: "DROITS D'AUTEUR" },
      { scene: "temps", kicker: "QUAND ÇA TOMBE" },
      { scene: "pnl", kicker: "EXEMPLE RÉEL" },
      { scene: "bilan", kicker: "EN BREF" },
      { scene: "cta", kicker: "ET TOI ?" },
    ],
  },
  frames: [
    { from: "hook", render: (t, k) => <SDiamondWall t={t} kZero={k("rien")} />, label: "01 · LE TROPHÉE" },
    { from: "seuil", render: (t, k) => <SGoldToDiamond t={t} kTen={k("dix")} />, label: "02 · 10 × OR" },
    { from: "streaming", render: (t, k) => <SStreams t={t} kRule={k("1")} kTotal={k("soit")} />, label: "03 · LES ÉCOUTES" },
    { from: "label", render: (t, k) => <SLabelVault t={t} kMoney={k("rapportent")} kOwn={k("possede")} />, label: "04 · LE LABEL" },
    { from: "artiste", render: (t, k) => <SArtistShare t={t} kHalf={k("moitie")} />, label: "05 · CONTRAT D'ARTISTE" },
    { from: "inde", render: (t, k) => <SIndie t={t} kUp={k("depasser")} kPay={k("studio")} />, label: "06 · INDÉPENDANT" },
    { from: "sacem", render: (t, k) => <SRights t={t} kSplit={k("auteurs")} />, label: "07 · SACEM" },
    { from: "temps", render: (t) => <SDrip t={t} />, label: "08 · AU FIL DES MOIS" },
    { from: "pnl", render: (t, k) => <SPnl t={t} kTriple={k("triple")} kMillion={k("plus")} />, label: "09 · TRIPLE DIAMANT" },
    { from: "bilan", render: (t, k) => <SRente t={t} kRente={k("rente")} />, label: "10 · UNE RENTE" },
    { from: "cta", render: (t) => <SAskAlbum t={t} />, label: "11 · À TOI" },
  ],
  shots: [
    { scene: "hook", cam: { offset: 0, rotY: -18, rotX: 9, z: -30 }, host: { expr: "thinking", pose: "ask" } },
    { scene: "hook", at: "premiere", cam: { rotY: 0, rotX: 5, z: 110, focus: 0.7 }, host: { expr: "surprised", pose: "open" }, sfx: "reveal" },
    { scene: "seuil", cam: { offset: 1, rotY: 12, rotX: 6, z: 40, focus: 0.3 }, host: { expr: "warm", pose: "explain" }, sfx: "whoosh" },
    { scene: "seuil", at: "dix", cam: { rotY: 0, z: 120, focus: 0.8 }, host: { expr: "smile", pose: "count" }, sfx: "disc" },
    { scene: "streaming", cam: { offset: 2, rotY: -12, rotX: 7, z: 50, focus: 0.4 }, host: { expr: "warm", pose: "explain" }, sfx: "swipe" },
    { scene: "streaming", at: "soit", cam: { rotY: 0, z: 140, focus: 0.9 }, host: { expr: "surprised", pose: "open" }, sfx: "impact" },
    { scene: "label", cam: { offset: 3, rotY: 10, rotX: 6, z: 50, focus: 0.4 }, host: { expr: "warm", pose: "open" }, sfx: "whoosh" },
    { scene: "label", at: "rapportent", cam: { rotY: -4, z: 110, focus: 0.7 }, host: { expr: "serious", pose: "explain" }, sfx: "tick" },
    { scene: "label", at: "possede", cam: { rotY: 0, z: 140, focus: 0.9 }, host: { expr: "serious", pose: "point" }, sfx: "reveal" },
    { scene: "artiste", cam: { offset: 4, rotY: -10, rotX: 8, z: 60, focus: 0.5 }, host: { expr: "serious", pose: "explain" }, sfx: "swipe" },
    { scene: "artiste", at: "moitie", cam: { rotY: 0, z: 130, focus: 0.9 }, host: { expr: "serious", pose: "point" }, sfx: "impact" },
    { scene: "inde", cam: { offset: 5, rotY: 12, rotX: 6, z: 60, focus: 0.5 }, host: { expr: "smile", pose: "open" }, sfx: "whoosh" },
    { scene: "inde", at: "mais", cam: { rotY: 0, z: 120, focus: 0.8 }, host: { expr: "serious", pose: "count" }, sfx: "pop" },
    { scene: "sacem", cam: { offset: 6, rotY: -14, rotX: 8, z: 40, focus: 0.3 }, host: { expr: "warm", pose: "explain" }, sfx: "swipe" },
    { scene: "sacem", at: "plusieurs", cam: { rotY: 0, z: 120, focus: 0.8 }, host: { expr: "smile", pose: "open" }, sfx: "reveal" },
    { scene: "temps", cam: { offset: 7, rotY: 10, rotX: 6, z: 70, focus: 0.6 }, host: { expr: "warm", pose: "explain" }, sfx: "tick" },
    { scene: "pnl", cam: { offset: 8, rotY: -8, rotX: 6, z: 50, focus: 0.4 }, host: { expr: "smile", pose: "point" }, sfx: "whoosh" },
    { scene: "pnl", at: "triple", cam: { rotY: 0, rotX: 3, z: 150, focus: 1 }, host: { expr: "surprised", pose: "open" }, sfx: "impact" },
    { scene: "bilan", cam: { offset: 9, rotY: -6, rotX: 6, z: 70, focus: 0.5 }, host: { expr: "serious", pose: "explain" }, sfx: "whoosh" },
    { scene: "bilan", at: "rente", cam: { z: 130, focus: 0.9 }, host: { expr: "smile", pose: "point" }, sfx: "reveal" },
    { scene: "cta", cam: { offset: 10, rotY: 0, rotX: 5, z: 90, focus: 0.6 }, host: { expr: "smile", pose: "ask" }, sfx: "pop" },
    { scene: "outro", cam: { offset: 10.6, z: -200, focus: 0 }, sfx: "whoosh" },
  ],
});
export const IndDiamantCine = ep.Component;
export const IND_DIAMANT_CINE_FRAMES = ep.FRAMES;
