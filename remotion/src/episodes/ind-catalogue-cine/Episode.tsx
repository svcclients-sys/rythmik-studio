import { makeCinema } from "../../cinema/Cinema";
import { SReveal } from "../../cinema/ScenesStream";
import { S5Asset, S5Deal, S5Future, S5Offer, S5Risk, S5Shelf, S5Treasure } from "../../cinema/ScenesCoulisses";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// « Pourquoi vendre ses plus grands succès ? » — texte de l'utilisateur, format pellicule 3D (fond Nuit).
// Artiste et entreprise fictifs ; 1 M€/an et 20 M€ sont des hypothèses (« Imaginons »).
const ep = makeCinema(SCRIPT, VOICE, {
  hook: {
    kicker: "INDUSTRIE MUSICALE",
    question: "Pourquoi vendre ses plus grands succès ?",
    chapters: [
      { scene: "situation", kicker: "MISE EN SITUATION" },
      { scene: "explication", kicker: "CE QUI EST ACHETÉ" },
      { scene: "revelation", kicker: "LE DEAL" },
      { scene: "risque", kicker: "LE RISQUE" },
      { scene: "retournement", kicker: "RETOURNEMENT" },
      { scene: "signature", kicker: "RYTHMIK HITS" },
    ],
  },
  frames: [
    { from: "hook", render: (t, k) => <S5Shelf t={t} kVendre={k("vendre")} />, label: "01 · LE CATALOGUE" },
    { from: "situation", render: (t) => <S5Shelf t={t} income />, label: "02 · 1 M€ PAR AN" },
    { from: "offre", render: (t, k) => <S5Offer t={t} k20={k("20")} />, label: "03 · L'OFFRE" },
    { from: "explication", render: (t, k) => <S5Future t={t} kFutur={k("futurs")} />, label: "04 · REVENUS FUTURS" },
    { from: "sources", render: (t, k) => <S5Future t={t} kFutur={0} k={[k("streaming"), k("radio"), k("publicites"), k("films")]} />, label: "05 · LES SOURCES" },
    { from: "revelation", render: (t, k) => <S5Deal t={t} kInv={k("linvestisseur")} />, label: "06 · LE DEAL" },
    { from: "risque", render: (t, k) => <S5Risk t={t} kPerdre={k("perdre")} />, label: "07 · LE RISQUE" },
    { from: "retournement", render: (t, k) => <S5Asset t={t} kActif={k("actif")} />, label: "08 · UN ACTIF" },
    { from: "tresor", render: (t, k) => <S5Treasure t={t} kCat={k("catalogue")} />, label: "09 · LE TRÉSOR" },
    { from: "signature", render: (t) => <SReveal t={t} text="LES COULISSES" />, label: "10 · RYTHMIK HITS" },
  ],
  shots: [
    { scene: "hook", cam: { offset: 0, rotY: -18, rotX: 9, z: -30 }, host: { expr: "thinking", pose: "ask" } },
    { scene: "hook", at: "vendre", cam: { rotY: 0, rotX: 5, z: 110, focus: 0.7 }, host: { expr: "surprised", pose: "open" }, sfx: "reveal" },
    { scene: "situation", cam: { offset: 1, rotY: 12, rotX: 6, z: 50, focus: 0.4 }, host: { expr: "warm", pose: "explain" }, sfx: "whoosh" },
    { scene: "offre", cam: { offset: 2, rotY: -12, rotX: 7, z: 60, focus: 0.5 }, host: { expr: "surprised", pose: "open" }, sfx: "swipe" },
    { scene: "offre", at: "20", cam: { rotY: 0, z: 150, focus: 1 }, host: { expr: "surprised", pose: "point" }, sfx: "impact" },
    { scene: "explication", cam: { offset: 3, rotY: 10, rotX: 6, z: 50, focus: 0.4 }, host: { expr: "serious", pose: "explain" }, sfx: "whoosh" },
    { scene: "sources", cam: { offset: 4, rotY: -10, rotX: 7, z: 60, focus: 0.5 }, host: { expr: "warm", pose: "count" }, sfx: "swipe" },
    { scene: "revelation", cam: { offset: 5, rotY: 12, rotX: 6, z: 60, focus: 0.5 }, host: { expr: "warm", pose: "explain" }, sfx: "whoosh" },
    { scene: "risque", cam: { offset: 6, rotY: -10, rotX: 7, z: 60, focus: 0.5 }, host: { expr: "serious", pose: "explain" }, sfx: "swipe" },
    { scene: "risque", at: "perdre", cam: { rotY: 0, z: 140, focus: 1 }, host: { expr: "serious", pose: "point" }, sfx: "impact" },
    { scene: "retournement", cam: { offset: 7, rotY: 10, rotX: 6, z: 60, focus: 0.5 }, host: { expr: "warm", pose: "explain" }, sfx: "reveal" },
    { scene: "tresor", cam: { offset: 8, rotY: -8, rotX: 6, z: 60, focus: 0.5 }, host: { expr: "smile", pose: "explain" }, sfx: "whoosh" },
    { scene: "tresor", at: "catalogue", cam: { rotY: 0, z: 140, focus: 1 }, host: { expr: "smile", pose: "open" }, sfx: "pop" },
    { scene: "signature", cam: { offset: 9, rotY: 0, rotX: 5, z: 90, focus: 0.6 }, host: { expr: "smile", pose: "open" }, sfx: "reveal" },
    { scene: "outro", cam: { offset: 9.6, z: -200, focus: 0 }, sfx: "whoosh" },
  ],
});
export const IndCatalogueCine = ep.Component;
export const IND_CATALOGUE_CINE_FRAMES = ep.FRAMES;
