import { makeCinema } from "../../cinema/Cinema";
import { PubFrame } from "../../cinema/ScenesV4";
import { RBudget, RCalendar, RHook, RLandmarks, RSave, RSites, RVatican, RZero } from "../../cinema/ScenesRome";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// GOOGJET · STRUCTURE V4 · 60 s — « Le Colisée gratuit un dimanche par mois »
// Sources : ministère italien de la Culture (Domenica al museo), Parco archeologico del Colosseo (colosseo.it),
// Musei Vaticani (dernier dimanche gratuit, 9 h–14 h). Offre Googjet vérifiée le 17/12/2026 (vols, hôtels Booking, visites GetYourGuide).
const ep = makeCinema(SCRIPT, VOICE, {
  brand: "googjet",
  hook: { kicker: "VOYAGE", question: "Le Colisée gratuit\u00a0?", choc: { lines: ["COLISÉE", "0 € ?"] } },
  frames: [
    { from: "hook", render: (t, k) => <RHook t={t} kGratuit={k("gratuit")} kDimanche={k("dimanche")} />, label: "01 · ROME" },
    { from: "reve", render: (t, k) => <RLandmarks t={t} kColisee={k("colisee")} kVatican={k("vatican")} kTrevi={k("trevi")} />, label: "02 · LE RÊVE" },
    { from: "reve", at: "mais", render: (t, k) => <RBudget t={t} kVol={k("vol")} kHotel={k("lhotel")} kEntrees={k("entrees")} />, label: "03 · LE BUDGET" },
    { from: "visites", render: (t, k) => <RZero t={t} kCentime={k("centime")} />, label: "04 · 0 €" },
    { from: "domenica", render: (t, k) => <RCalendar t={t} kFirst={k("premier")} title="1ER DIMANCHE DU MOIS" note="MUSÉES ET SITES DE L'ÉTAT" kNote={k("musees")} />, label: "05 · DOMENICA AL MUSEO" },
    { from: "colisee", render: (t, k) => <RSites t={t} kForum={k("forum")} kLimit={k("limitees")} kSite={k("officiel")} />, label: "06 · COLISÉE" },
    { from: "vatican", render: (t, k) => <RVatican t={t} kSixtine={k("sixtine")} kDernier={k("dernier")} kHeure={k("9")} />, label: "07 · VATICAN" },
    { from: "deuxdim", render: (t, k) => <RCalendar t={t} kFirst={k("deux")} kLast={k("gratuits")} title="2 DIMANCHES GRATUITS" note="SAUF EXCEPTIONS" kNote={k("dates")} />, label: "08 · 2 DIMANCHES" },
    { from: "pub", render: (t, k) => <PubFrame t={t} brand="googjet" items={["VOLS", "HÔTELS", "VISITES"]} kItems={[k("vol"), k("hotel"), k("visites")]} />, label: "09 · GOOGJET" },
    { from: "pub2", render: (t, k) => <PubFrame t={t} brand="rythmikhits" items={["PLAYLISTS", "RAP FR", "AFRO"]} kItems={[k("playlists"), k("partenaire"), k("wwwrythmik")]} />, label: "10 · PARTENAIRE" },
    { from: "outro", render: (t) => <RSave t={t} />, label: "11 · À TOI" },
  ],
  shots: [
    { scene: "hook", cam: { offset: 0, rotY: 0, rotX: 5, z: 90, focus: 0.6 }, host: { expr: "surprised", pose: "ask" } },
    { scene: "hook", at: "dimanche", cam: { z: 150, focus: 1 }, host: { expr: "smile", pose: "point" }, sfx: "impact" },
    { scene: "reve", cam: { offset: 1, rotY: 12, rotX: 6, z: 60, focus: 0.5 }, host: { expr: "warm", pose: "open" }, sfx: "whoosh" },
    { scene: "reve", at: "mais", cam: { offset: 2, rotY: -8, z: 90, focus: 0.7 }, host: { expr: "serious", pose: "count" }, sfx: "swipe" },
    { scene: "visites", cam: { offset: 3, rotY: 10, rotX: 6, z: 80, focus: 0.7 }, host: { expr: "thinking", pose: "explain" }, sfx: "whoosh" },
    { scene: "visites", at: "centime", cam: { rotY: 0, z: 150, focus: 1 }, host: { expr: "surprised", pose: "point" }, sfx: "impact" },
    { scene: "domenica", cam: { offset: 4, rotY: -12, rotX: 6, z: 80, focus: 0.7 }, host: { expr: "warm", pose: "explain" }, sfx: "swipe" },
    { scene: "domenica", at: "premier", cam: { rotY: -2, z: 130, focus: 1 }, host: { expr: "smile", pose: "count" }, sfx: "tick" },
    { scene: "colisee", cam: { offset: 5, rotY: 12, rotX: 5, z: 70, focus: 0.6 }, host: { expr: "warm", pose: "explain" }, sfx: "whoosh" },
    { scene: "colisee", at: "limitees", cam: { rotY: 2, z: 120, focus: 0.9 }, host: { expr: "serious", pose: "point" }, sfx: "pop" },
    { scene: "vatican", cam: { offset: 6, rotY: -10, rotX: 6, z: 70, focus: 0.6 }, host: { expr: "surprised", pose: "open" }, sfx: "reveal" },
    { scene: "vatican", at: "9", cam: { rotY: 0, z: 140, focus: 1 }, host: { expr: "smile", pose: "count" }, sfx: "tick" },
    { scene: "deuxdim", cam: { offset: 7, rotY: 8, rotX: 6, z: 110, focus: 0.9 }, host: { expr: "smile", pose: "point" }, sfx: "impact" },
    { scene: "pub", cam: { offset: 8, rotY: 0, rotX: 4, z: 110, focus: 0.9 }, host: { expr: "smile", pose: "open" }, sfx: "reveal" },
    { scene: "pub2", cam: { offset: 9, rotY: 6, rotX: 4, z: 110, focus: 0.9 }, host: { expr: "warm", pose: "point" }, sfx: "disc" },
    { scene: "outro", cam: { offset: 10, z: -200, focus: 0 }, host: { expr: "smile", pose: "ask" }, sfx: "whoosh" },
  ],
  pub: { mention: "PUBLICITÉ · LIENS AFFILIÉS" },
  cta: { label: "ENREGISTRE CETTE VIDÉO AVANT TON VOYAGE À ROME", site: "www.googjet.com" },
});
export const GjRome60 = ep.Component;
export const GJ_ROME_60_FRAMES = ep.FRAMES;
