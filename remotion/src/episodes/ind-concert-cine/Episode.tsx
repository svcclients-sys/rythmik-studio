import { makeCinema } from "../../cinema/Cinema";
import { SReveal } from "../../cinema/ScenesStream";
import { S3Arena, S3Costs, S3FullNotProfit, S3Partners, S3Ticket, S3Waterfall } from "../../cinema/ScenesCoulisses";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// « Une salle pleine, ça rapporte combien ? » — texte de l'utilisateur, format pellicule 3D (fond Nuit).
// Artiste fictif ; 10 000 places, 100 €, 700 000 € de dépenses : hypothèses annoncées comme telles.
const COSTS = ["SALLE", "SÉCURITÉ", "TECHNICIENS", "MUSICIENS", "ÉCLAIRAGES", "ÉCRANS", "TRANSPORT", "COMMUNICATION", "TAXES", "BILLETTERIE"];
const ep = makeCinema(SCRIPT, VOICE, {
  hook: {
    kicker: "INDUSTRIE MUSICALE",
    question: "Une salle pleine, ça rapporte combien ?",
    chapters: [
      { scene: "situation", kicker: "MISE EN SITUATION" },
      { scene: "depenses", kicker: "LES DÉPENSES" },
      { scene: "calcul", kicker: "LE CALCUL" },
      { scene: "cachet", kicker: "LE CACHET" },
      { scene: "retournement", kicker: "RETOURNEMENT" },
      { scene: "signature", kicker: "RYTHMIK HITS" },
    ],
  },
  frames: [
    { from: "hook", render: (t, k) => <S3Ticket t={t} kCombien={k("combien")} />, label: "01 · LA PLACE" },
    { from: "situation", render: (t, k) => <S3Arena t={t} kBrut={k("recettes", "brut")} />, label: "02 · 1 000 000 €" },
    {
      from: "depenses",
      render: (t, k) => (
        <S3Costs t={t} items={COSTS} k={[k("salle"), k("securite"), k("techniciens"), k("musiciens"), k("eclairages"), k("ecrans"), k("transport"), k("communication"), k("taxes", "taxes"), k("billetterie", "taxes")]} />
      ),
      label: "03 · LES DÉPENSES",
    },
    { from: "calcul", render: (t, k) => <S3Waterfall t={t} k700={k("700", "calcul")} k300={k("300", "reste")} />, label: "04 · CE QUI RESTE" },
    { from: "cachet", render: (t, k) => <S3Partners t={t} kCachet={k("cachet")} />, label: "05 · LE PARTAGE" },
    { from: "retournement", render: (t, k) => <S3FullNotProfit t={t} kRent={k("rentable", "retournement")} />, label: "06 · COMPLET ≠ RENTABLE" },
    { from: "signature", render: (t) => <SReveal t={t} text="LES COULISSES" />, label: "07 · RYTHMIK HITS" },
  ],
  shots: [
    { scene: "hook", cam: { offset: 0, rotY: -18, rotX: 9, z: -30 }, host: { expr: "thinking", pose: "ask" } },
    { scene: "hook", at: "combien", cam: { rotY: 0, rotX: 5, z: 110, focus: 0.7 }, host: { expr: "surprised", pose: "open" }, sfx: "reveal" },
    { scene: "situation", cam: { offset: 1, rotY: 12, rotX: 6, z: 50, focus: 0.4 }, host: { expr: "warm", pose: "explain" }, sfx: "whoosh" },
    { scene: "brut", at: "recettes", cam: { rotY: 0, z: 140, focus: 1 }, host: { expr: "smile", pose: "open" }, sfx: "impact" },
    { scene: "depenses", cam: { offset: 2, rotY: -12, rotX: 7, z: 50, focus: 0.4 }, host: { expr: "serious", pose: "count" }, sfx: "swipe" },
    { scene: "taxes", cam: { rotY: 0, z: 110, focus: 0.8 }, host: { expr: "serious", pose: "point" }, sfx: "tick" },
    { scene: "calcul", cam: { offset: 3, rotY: 10, rotX: 6, z: 60, focus: 0.5 }, host: { expr: "warm", pose: "explain" }, sfx: "whoosh" },
    { scene: "reste", at: "300", cam: { rotY: 0, z: 150, focus: 1 }, host: { expr: "surprised", pose: "open" }, sfx: "impact" },
    { scene: "cachet", cam: { offset: 4, rotY: -10, rotX: 7, z: 60, focus: 0.5 }, host: { expr: "serious", pose: "point" }, sfx: "swipe" },
    { scene: "retournement", cam: { offset: 5, rotY: 12, rotX: 6, z: 70, focus: 0.6 }, host: { expr: "serious", pose: "open" }, sfx: "reveal" },
    { scene: "conclusion", cam: { rotY: 0, z: 130, focus: 0.9 }, host: { expr: "warm", pose: "explain" }, sfx: "pop" },
    { scene: "signature", cam: { offset: 6, rotY: 0, rotX: 5, z: 90, focus: 0.6 }, host: { expr: "smile", pose: "open" }, sfx: "reveal" },
    { scene: "outro", cam: { offset: 6.6, z: -200, focus: 0 }, sfx: "whoosh" },
  ],
});
export const IndConcertCine = ep.Component;
export const IND_CONCERT_CINE_FRAMES = ep.FRAMES;
