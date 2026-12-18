import { makeCinema } from "../../cinema/Cinema";
import { Checklist, CommentAsk, PubDuo, SOwners, SStamp, Warning } from "../../cinema/ScenesV4";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// STRUCTURE V4 · 30 s — format « ERREUR À ÉVITER », différent de la version 60 s :
// autre accroche, autres scènes (panneau, 3 étapes, tampon), fond ivoire, CTA commentaire, pub croisée Rythmik Hits + Googjet.
const ep = makeCinema(SCRIPT, VOICE, {
  hook: { kicker: "ERREUR À ÉVITER", question: "Sampler sans demander, c'est risqué\u00a0?", choc: { lines: ["SAMPLE ?", "ATTENTION"] } },
  frames: [
    { from: "hook", render: (t, k) => <Warning t={t} k={k("attention")} text="SANS AUTORISATION" sub="VIEUX SON + TON INSTRU" />, label: "01 · ATTENTION" },
    { from: "piege", render: (t, k) => <SOwners t={t} kLabel={k("label")} kAuteurs={k("auteurs")} />, label: "02 · À QUI ?" },
    { from: "etapes", render: (t, k) => <Checklist t={t} title="AVANT DE SORTIR TON SON" steps={[{ text: "ACCORD DU LABEL", k: k("un") }, { text: "ACCORD DES AUTEURS", k: k("deux") }, { text: "TOUT PAR ÉCRIT", k: k("trois") }]} />, label: "03 · 3 ÉTAPES" },
    { from: "pastiche", render: (t, k) => <SStamp t={t} k={k("pastiche")} doc="CJUE · AVRIL 2026" stamp="PASTICHE" note="S'IL DIALOGUE AVEC L'ŒUVRE" kNote={k("dialogue")} />, label: "04 · 2026" },
    { from: "pub", render: (t, k) => <PubDuo t={t} main="rythmikhits" kMain={k("playlists")} kPartner={k("voyage")} mainItems={["RAP", "AFRO"]} partnerItems={["VOLS", "HÔTELS"]} />, label: "05 · PARTENAIRES" },
    { from: "outro", render: (t) => <CommentAsk t={t} text="DÉJÀ SAMPLÉ ? DIS-LE !" />, label: "06 · À TOI" },
  ],
  shots: [
    { scene: "hook", cam: { offset: 0, rotY: -14, rotX: 8, z: 60, focus: 0.5 }, host: { expr: "serious", pose: "point" } },
    { scene: "hook", at: "attention", cam: { rotY: 0, z: 150, focus: 1 }, host: { expr: "surprised", pose: "open" }, sfx: "impact" },
    { scene: "piege", cam: { offset: 1, rotY: 14, rotX: 6, z: 90, focus: 0.7 }, host: { expr: "thinking", pose: "explain" }, sfx: "swipe" },
    { scene: "etapes", cam: { offset: 2, rotY: -6, rotX: 5, z: 120, focus: 0.9 }, host: { expr: "warm", pose: "count" }, sfx: "whoosh" },
    { scene: "etapes", at: "trois", cam: { rotY: 0, z: 150, focus: 1 }, host: { expr: "serious", pose: "count" }, sfx: "tick" },
    { scene: "pastiche", cam: { offset: 3, rotY: 12, rotX: 6, z: 100, focus: 0.8 }, host: { expr: "surprised", pose: "open" }, sfx: "impact" },
    { scene: "pub", cam: { offset: 4, rotY: 0, rotX: 4, z: 110, focus: 0.9 }, host: { expr: "smile", pose: "open" }, sfx: "reveal" },
    { scene: "outro", cam: { offset: 5, z: -200, focus: 0 }, host: { expr: "smile", pose: "ask" }, sfx: "pop" },
  ],
  pub: { mention: "PARTENARIAT · LIENS AFFILIÉS" },
  cta: { label: "DÉJÀ SAMPLÉ SANS DEMANDER ? DIS-LE EN COMMENTAIRE", site: "www.rythmikhits.com" },
});
export const V4Sample30 = ep.Component;
export const V4_SAMPLE_30_FRAMES = ep.FRAMES;
