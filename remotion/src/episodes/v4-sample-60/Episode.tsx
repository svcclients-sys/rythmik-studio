import { makeCinema } from "../../cinema/Cinema";
import { PubFrame, SBeat, SCourt, SLoop, SNotYours, SPastiche, SSaga, SShare, STwoKeys } from "../../cinema/ScenesV4";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// STRUCTURE V4 · 60 s — Accroche · Problème · Solution · Surprise · Pub · CTA
// Sources : CJUE 29/07/2019 Pelham (C-476/17) ; CJUE 14/04/2026 Pelham II (C-590/23) ; CPI L.213-1 (producteur), droits d'auteur.
const ep = makeCinema(SCRIPT, VOICE, {
  hook: {
    kicker: "MÉTIER",
    question: "Sampler 2 secondes, c'est permis\u00a0?",
    choc: { lines: ["2 SECONDES", "DE SAMPLE ?"] },
  },
  frames: [
    { from: "hook", render: (t, k) => <SLoop t={t} kDeux={k("deux")} />, label: "01 · LA BOUCLE" },
    { from: "boucle", render: (t, k) => <SBeat t={t} kBeat={k("instru")} kSors={k("sors")} />, label: "02 · LE BEAT" },
    { from: "piege", render: (t, k) => <SNotYours t={t} kPas={k("pas")} />, label: "03 · LE PIÈGE" },
    { from: "deux", render: (t, k) => <STwoKeys t={t} kLabel={k("label")} kAuteurs={k("auteurs")} />, label: "04 · 2 ACCORDS" },
    { from: "cjue", render: (t, k) => <SCourt t={t} kMeme={k("meme")} kSauf={k("sauf")} />, label: "05 · CJUE 2019" },
    { from: "pastiche", render: (t, k) => <SPastiche t={t} kAvril={k("avril")} kPastiche={k("pastiche")} kDialogue={k("dialogue")} />, label: "06 · AVRIL 2026" },
    { from: "kraftwerk", render: (t, k) => <SSaga t={t} kVingt={k("vingt")} />, label: "07 · L'AFFAIRE" },
    { from: "pub", render: (t, k) => <PubFrame t={t} brand="rythmikhits" items={["RAP FR", "AFRO", "RUMBA"]} kItems={[k("rap"), k("afro"), k("rumba")]} />, label: "08 · BON PLAN" },
    { from: "pub2", render: (t, k) => <PubFrame t={t} brand="googjet" items={["VOLS", "HÔTELS", "ACTIVITÉS"]} kItems={[k("vol"), k("hotel"), k("wwwgoogjet")]} />, label: "09 · PARTENAIRE" },
    { from: "outro", render: (t) => <SShare t={t} label="ENVOIE À UN BEATMAKER" />, label: "10 · À TOI" },
  ],
  shots: [
    { scene: "hook", cam: { offset: 0, rotY: 0, rotX: 5, z: 90, focus: 0.6 }, host: { expr: "thinking", pose: "ask" } },
    { scene: "hook", at: "deux", cam: { z: 150, focus: 1 }, host: { expr: "surprised", pose: "point" }, sfx: "impact" },
    { scene: "boucle", cam: { offset: 1, rotY: 12, rotX: 6, z: 60, focus: 0.5 }, host: { expr: "warm", pose: "explain" }, sfx: "whoosh" },
    { scene: "boucle", at: "sors", cam: { rotY: 4, z: 110, focus: 0.8 }, host: { expr: "smile", pose: "open" }, sfx: "pop" },
    { scene: "piege", cam: { offset: 2, rotY: -10, rotX: 7, z: 120, focus: 0.9 }, host: { expr: "serious", pose: "point" }, sfx: "impact" },
    { scene: "deux", cam: { offset: 3, rotY: 10, rotX: 6, z: 70, focus: 0.6 }, host: { expr: "warm", pose: "count" }, sfx: "swipe" },
    { scene: "cjue", cam: { offset: 4, rotY: -12, rotX: 6, z: 80, focus: 0.7 }, host: { expr: "serious", pose: "explain" }, sfx: "whoosh" },
    { scene: "cjue", at: "meme", cam: { rotY: 0, z: 140, focus: 1 }, host: { expr: "serious", pose: "point" }, sfx: "tick" },
    { scene: "pastiche", cam: { offset: 5, rotY: 14, rotX: 5, z: 70, focus: 0.6 }, host: { expr: "surprised", pose: "open" }, sfx: "reveal" },
    { scene: "pastiche", at: "pastiche", cam: { rotY: 2, z: 140, focus: 1 }, host: { expr: "smile", pose: "point" }, sfx: "impact" },
    { scene: "kraftwerk", cam: { offset: 6, rotY: -8, rotX: 6, z: 80, focus: 0.7 }, host: { expr: "thinking", pose: "explain" }, sfx: "disc" },
    { scene: "pub", cam: { offset: 7, rotY: 0, rotX: 4, z: 110, focus: 0.9 }, host: { expr: "smile", pose: "open" }, sfx: "reveal" },
    { scene: "pub2", cam: { offset: 8, rotY: -6, rotX: 4, z: 110, focus: 0.9 }, host: { expr: "warm", pose: "point" }, sfx: "swipe" },
    { scene: "outro", cam: { offset: 9, z: -200, focus: 0 }, host: { expr: "smile", pose: "ask" }, sfx: "whoosh" },
  ],
  pub: { mention: "PUBLICITÉ · LIENS AFFILIÉS", from: "pub2" },
  cta: { label: "ENVOIE CETTE VIDÉO À UN BEATMAKER", site: "www.rythmikhits.com" },
});
export const V4Sample60 = ep.Component;
export const V4_SAMPLE_60_FRAMES = ep.FRAMES;
