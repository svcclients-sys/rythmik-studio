import { makeCinema } from "../../cinema/Cinema";
import { Checklist, PubDuo, SShare } from "../../cinema/ScenesV4";
import { RCalendar, RTickets, RTwoStates } from "../../cinema/ScenesRome";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// GOOGJET · STRUCTURE V4 · 30 s — angle « 2 dimanches, 2 pays », différent de la version 60 s :
// autre accroche, autres scènes (carnet, billets, drapeaux), fond nuit, CTA partage, pub croisée Googjet + Rythmik Hits.
const ep = makeCinema(SCRIPT, VOICE, {
  brand: "googjet",
  hook: { kicker: "BON PLAN ROME", question: "Rome sans payer les musées\u00a0?", choc: { lines: ["2 DIMANCHES", "GRATUITS"] } },
  frames: [
    { from: "hook", render: (t, k) => <Checklist t={t} title="À NOTER POUR ROME" bg="#141B33" ink="#F4EFE6" accent="#C9A04A" steps={[{ text: "1ER DIMANCHE DU MOIS", k: k("note") }, { text: "DERNIER DIMANCHE", k: k("dimanches") }]} />, label: "01 · À NOTER" },
    { from: "payant", render: (t, k) => <RTickets t={t} kSauf={k("sauf")} />, label: "02 · PAYANT" },
    { from: "premier", render: (t, k) => <RCalendar t={t} dark kFirst={k("premier")} title="ITALIE · 1ER DIMANCHE" note="PLACES LIMITÉES" kNote={k("places")} />, label: "03 · ITALIE" },
    { from: "vatican", render: (t, k) => <RTwoStates t={t} kPays={k("pays")} />, label: "04 · VATICAN" },
    { from: "pub", render: (t, k) => <PubDuo t={t} main="googjet" kMain={k("vol")} kPartner={k("playlist")} mainItems={["VOLS", "HÔTELS"]} partnerItems={["PLAYLISTS"]} />, label: "05 · PARTENAIRES" },
    { from: "outro", render: (t) => <SShare t={t} label="À TON BINÔME DE VOYAGE" />, label: "06 · À TOI" },
  ],
  shots: [
    { scene: "hook", cam: { offset: 0, rotY: 14, rotX: 8, z: 70, focus: 0.6 }, host: { expr: "smile", pose: "count" } },
    { scene: "payant", cam: { offset: 1, rotY: -12, rotX: 6, z: 90, focus: 0.7 }, host: { expr: "serious", pose: "explain" }, sfx: "swipe" },
    { scene: "payant", at: "sauf", cam: { rotY: 0, z: 140, focus: 1 }, host: { expr: "surprised", pose: "point" }, sfx: "impact" },
    { scene: "premier", cam: { offset: 2, rotY: 10, rotX: 6, z: 110, focus: 0.9 }, host: { expr: "warm", pose: "count" }, sfx: "tick" },
    { scene: "vatican", cam: { offset: 3, rotY: -10, rotX: 6, z: 90, focus: 0.7 }, host: { expr: "thinking", pose: "ask" }, sfx: "whoosh" },
    { scene: "vatican", at: "pays", cam: { rotY: 0, z: 150, focus: 1 }, host: { expr: "surprised", pose: "open" }, sfx: "impact" },
    { scene: "pub", cam: { offset: 4, rotY: 0, rotX: 4, z: 110, focus: 0.9 }, host: { expr: "smile", pose: "open" }, sfx: "reveal" },
    { scene: "outro", cam: { offset: 5, z: -200, focus: 0 }, host: { expr: "smile", pose: "point" }, sfx: "whoosh" },
  ],
  pub: { mention: "PUBLICITÉ · LIENS AFFILIÉS" },
  cta: { label: "ENVOIE ÇA À TON BINÔME DE VOYAGE", site: "www.googjet.com" },
});
export const GjRome30 = ep.Component;
export const GJ_ROME_30_FRAMES = ep.FRAMES;
