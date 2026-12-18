import { makeCinema } from "../../cinema/Cinema";
import { SReveal } from "../../cinema/ScenesStream";
import { S4Cassette, S4Flow, S4Heritage, S4Holders, S4Key, S4Timeline, S4TwoRights, S4Uses } from "../../cinema/ScenesCoulisses";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// « Comment un tube rapporte pendant 30 ans ? » — texte de l'utilisateur, format pellicule 3D (fond Nuit).
// Artiste fictif ; aucune marque ni logo de plateforme à l'écran.
const ep = makeCinema(SCRIPT, VOICE, {
  hook: {
    kicker: "INDUSTRIE MUSICALE",
    question: "Comment un tube rapporte pendant 30\u00a0ans\u00a0?",
    chapters: [
      { scene: "situation", kicker: "MISE EN SITUATION" },
      { scene: "explication", kicker: "LES DROITS" },
      { scene: "usages", kicker: "LES UTILISATIONS" },
      { scene: "retournement", kicker: "LE PATRIMOINE" },
      { scene: "condition", kicker: "LA CONDITION" },
      { scene: "signature", kicker: "RYTHMIK HITS" },
    ],
  },
  frames: [
    { from: "hook", render: (t) => <S4Cassette t={t} />, label: "01 · LE TUBE" },
    { from: "situation", render: (t, k) => <S4Timeline t={t} k={[k("radio"), k("films"), k("plateformes")]} />, label: "02 · 1990 → AUJOURD'HUI" },
    { from: "explication", render: (t, k) => <S4TwoRights t={t} kComp={k("composition")} kEnr={k("enregistrement")} />, label: "03 · DEUX DROITS" },
    { from: "ayants", render: (t, k) => <S4Holders t={t} k={[k("auteurs"), k("compositeurs"), k("interpretes"), k("producteurs")]} />, label: "04 · LES AYANTS DROIT" },
    { from: "usages", render: (t, k) => <S4Uses t={t} k={[k("film"), k("publicite"), k("tiktok")]} />, label: "05 · LES UTILISATIONS" },
    { from: "revenus", render: (t) => <S4Flow t={t} />, label: "06 · LES REVENUS" },
    { from: "retournement", render: (t, k) => <S4Heritage t={t} kPat={k("patrimoine")} />, label: "07 · LE PATRIMOINE" },
    { from: "condition", render: (t) => <S4Key t={t} />, label: "08 · LES BONS DROITS" },
    { from: "signature", render: (t) => <SReveal t={t} text="LES COULISSES" />, label: "09 · RYTHMIK HITS" },
  ],
  shots: [
    { scene: "hook", cam: { offset: 0, rotY: -18, rotX: 9, z: -30 }, host: { expr: "thinking", pose: "ask" } },
    { scene: "hook", at: "30", cam: { rotY: 0, rotX: 5, z: 110, focus: 0.7 }, host: { expr: "surprised", pose: "open" }, sfx: "reveal" },
    { scene: "situation", cam: { offset: 1, rotY: 12, rotX: 6, z: 50, focus: 0.4 }, host: { expr: "warm", pose: "explain" }, sfx: "whoosh" },
    { scene: "situation", at: "radio", cam: { rotY: 0, z: 110, focus: 0.8 }, host: { expr: "smile", pose: "count" }, sfx: "pop" },
    { scene: "explication", cam: { offset: 2, rotY: -12, rotX: 7, z: 50, focus: 0.4 }, host: { expr: "serious", pose: "explain" }, sfx: "swipe" },
    { scene: "ayants", cam: { offset: 3, rotY: 10, rotX: 6, z: 50, focus: 0.4 }, host: { expr: "warm", pose: "count" }, sfx: "whoosh" },
    { scene: "usages", cam: { offset: 4, rotY: -10, rotX: 7, z: 60, focus: 0.5 }, host: { expr: "smile", pose: "explain" }, sfx: "swipe" },
    { scene: "usages", at: "tiktok", cam: { rotY: 0, z: 130, focus: 0.9 }, host: { expr: "surprised", pose: "point" }, sfx: "pop" },
    { scene: "revenus", cam: { offset: 5, rotY: 12, rotX: 6, z: 70, focus: 0.6 }, host: { expr: "warm", pose: "open" }, sfx: "whoosh" },
    { scene: "retournement", cam: { offset: 6, rotY: -10, rotX: 7, z: 60, focus: 0.5 }, host: { expr: "smile", pose: "explain" }, sfx: "reveal" },
    { scene: "retournement", at: "patrimoine", cam: { rotY: 0, z: 130, focus: 0.9 }, host: { expr: "smile", pose: "open" }, sfx: "pop" },
    { scene: "condition", cam: { offset: 7, rotY: 0, rotX: 5, z: 150, focus: 1 }, host: { expr: "serious", pose: "point" }, sfx: "impact" },
    { scene: "signature", cam: { offset: 8, rotY: 0, rotX: 5, z: 90, focus: 0.6 }, host: { expr: "smile", pose: "open" }, sfx: "reveal" },
    { scene: "outro", cam: { offset: 8.6, z: -200, focus: 0 }, sfx: "whoosh" },
  ],
});
export const IndPatrimoineCine = ep.Component;
export const IND_PATRIMOINE_CINE_FRAMES = ep.FRAMES;
