import { makePro } from "../../pro/Pro";
import durs from "./durs11.json"; // voix ElevenLabs (clone de l'utilisateur, ×1,25)
import words from "./words11.json";

// Googjet · « Vol en retard de 3 h ? Jusqu'à 600 € » — règlement (CE) n° 261/2004, art. 7 (UE).
// Montants 250 / 400 / 600 € et seuil de 3 h à l'arrivée (CJUE, Sturgeon 2009) ; la réforme (UE) 2026/2202,
// applicable au 23/10/2027, maintient seuil et montants. Publicité · liens affiliés.
export const { Component: ProRetard, FRAMES: PRO_RETARD_FRAMES } = makePro({
  brand: "googjet",
  palette: { bg: "#041226", bg2: "#0B3A78", accent: "#2E8BFF", glow: "#FFD34D", deep: "#001A44" },
  music: "musique_voyage.mp3",
  musicVol: 0.5,
  hook: { top: "Ton vol a 3 h de retard ?", accent: "Jusqu'à 600 € pour toi", icon: "airplane_arrival" },
  beats: [
    { id: "regle", kicker: "🇪🇺 RÈGLEMENT CE 261/2004", text: "*3 h de retard* ou plus, à l'arrivée", icons: ["balance_scale", "airplane", "alarm_clock"], teaser: "3 H", hit: true },
    { id: "p250", kicker: "MOINS DE 1 500 KM", text: "*250 €*", icons: ["euro_banknote", "airplane_departure"], teaser: "250 €" },
    { id: "p400", kicker: "1 500 À 3 500 KM", text: "*400 €*", icons: ["euro_banknote", "globe_showing_europe-africa"], teaser: "400 €" },
    { id: "p600", kicker: "PLUS DE 3 500 KM", text: "jusqu'à *600 €*", icons: ["money_bag", "globe_showing_americas"], teaser: "600 €", hit: true },
    { id: "poll", text: "Tu as déjà réclamé ?", icons: ["thinking_face"], poll: ["OUI", "JAMAIS"], teaser: "1 OU 2 ?" },
    { id: "zone", kicker: "QUELS VOLS ?", text: "Départ de l'*UE*, ou arrivée dans l'UE avec une *compagnie européenne*", icons: ["world_map", "airplane", "check_mark_button"], teaser: "UE" },
    { id: "sauf", kicker: "SAUF SI…", text: "*Circonstances extraordinaires* (ex. tempête)", icons: ["cloud_with_lightning_and_rain", "warning"], teaser: "SAUF SI…" },
    { id: "carte", kicker: "LE BON RÉFLEXE", text: "Garde ta *carte d'embarquement* et réclame à la compagnie", icons: ["ticket", "envelope_with_arrow", "luggage"], teaser: "RÉCLAMER" },
  ],
  ending: { question: "Écris *RETARD* en commentaire", sub: "🦊 Ça t'est déjà arrivé ?", icons: ["fox", "speech_balloon"] },
  cta: { label: "Compare tes vols", site: "www.googjet.com" },
  voice: { dir: "voix/pro-c-11", durs, words },
  disclaimer: "Publicité · liens affiliés",
});
