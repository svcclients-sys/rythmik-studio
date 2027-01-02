import { makePro } from "../../pro/Pro";
import durs from "./durs11.json"; // voix ElevenLabs (clone de l'utilisateur, ×1,25)
import words from "./words11.json";

// Rythmik Hits · Polémique musique (pilote auto, mercredi 30/12/2026) : « Booba défie Oli (Bigflo & Oli) ».
// Sources gardées en privé (journal_auto.md), jamais publiées (règle utilisateur 30/12).
// Faits repris : proposition de Booba « un 16 mesures chacun livré avec le clip… et le peuple décidera » ; Oli dit en story
// accepter le défi et demande une prod. Aucune date ni morceau annoncés. Neutre : aucune insulte ni pronostic repris.
// Sans photo : aucun crédit à l'écran (règle utilisateur 30/12).
export const { Component: AutoBooba, FRAMES: AUTO_BOOBA_FRAMES } = makePro({
  brand: "rythmikhits",
  fast: true,
  palette: { bg: "#08060A", bg2: "#2B1A05", accent: "#F59E0B", glow: "#EF4444", deep: "#1F1204" },
  music: "musique_trap.mp3",
  musicVol: 0.45,
  hook: { top: "Booba défie Oli !", accent: "Le clash de la fin d'année ?", icon: "boxing_glove" },
  beats: [
    { id: "defi", kicker: "LE DÉFI", text: "*16 mesures* chacun, avec un *clip*, et le *public* tranche", icons: ["studio_microphone", "clapper_board", "balance_scale"], teaser: "16 MESURES", hit: true },
    { id: "reponse", kicker: "LA RÉPONSE", text: "Oli dit *accepter le défi* et demande une prod", icons: ["mobile_phone", "headphone"], teaser: "OLI RÉPOND" },
    { id: "poll", text: "Et toi ?", icons: ["thinking_face"], poll: ["BOOBA GAGNE", "OLI GAGNE"], teaser: "1 OU 2 ?" },
    { id: "contexte", kicker: "POUR L'INSTANT", text: "*Aucune date* et *aucun son* annoncés", icons: ["spiral_calendar", "hourglass_not_done"], teaser: "ET MAINTENANT ?" },
  ],
  ending: { question: "Tu veux ce face-à-face ? *Ton avis* en commentaire", sub: "🔥 Team Booba ou Team Oli ?", icons: ["speech_balloon", "crossed_swords"] },
  cta: { label: "L'actu rap sur la playlist", site: "www.rythmikhits.com" },
  voice: { dir: "voix/auto-booba", durs, words },
});
