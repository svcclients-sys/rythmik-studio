import { makePro } from "../../pro/Pro";
import durs from "./durs11.json"; // voix ElevenLabs (clone de l'utilisateur, ×1,25)
import words from "./words11.json";

// Rythmik Hits · Polémique musique (pilote auto, mercredi 30/12/2026) : « Booba défie Oli (Bigflo & Oli) ».
// Source unique, attribuée : Rap2France, 29/12/2026 22:34 et 30/12/2026 01:35 (stories Instagram de Booba et d'Oli relayées).
// Faits repris : proposition de Booba « un 16 mesures chacun livré avec le clip… et le peuple décidera » ; Oli dit en story
// accepter le défi et demande une prod. Aucune date ni morceau annoncés. Neutre : aucune insulte ni pronostic repris.
// Photos libres : Booba (Arnaud.scherer, CC BY-SA 4.0, Rockhal 2014) ; Bigflo et Oli (Alexianebreton, CC BY-SA 4.0, Montréal 2023).
export const { Component: AutoBooba, FRAMES: AUTO_BOOBA_FRAMES } = makePro({
  brand: "rythmikhits",
  fast: true,
  palette: { bg: "#08060A", bg2: "#2B1A05", accent: "#F59E0B", glow: "#EF4444", deep: "#1F1204" },
  music: "musique_trap.mp3",
  musicVol: 0.45,
  hook: { top: "Booba défie Oli !", accent: "Le clash de la fin d'année ?", icon: "boxing_glove", photos: [{ src: "photos/booba-2014.jpg", credit: "Photo : Arnaud.scherer · CC BY-SA 4.0", focus: "42% 30%" }] },
  beats: [
    { id: "defi", kicker: "LE DÉFI", text: "*16 mesures* chacun, avec un *clip*, et le *public* tranche", icons: ["studio_microphone", "clapper_board", "balance_scale"], teaser: "16 MESURES", hit: true },
    { id: "reponse", kicker: "LA RÉPONSE", text: "Oli dit *accepter le défi* et demande une prod", icons: ["mobile_phone", "headphone"], teaser: "OLI RÉPOND", photos: [{ src: "photos/bigflo-oli-2023.jpg", credit: "Photo : Alexianebreton · CC BY-SA 4.0", focus: "60% 22%" }] },
    { id: "poll", text: "Et toi ?", icons: ["thinking_face"], poll: ["BOOBA GAGNE", "OLI GAGNE"], teaser: "1 OU 2 ?" },
    { id: "contexte", kicker: "POUR L'INSTANT", text: "*Aucune date* et *aucun son* annoncés", icons: ["spiral_calendar", "hourglass_not_done"], teaser: "ET MAINTENANT ?" },
  ],
  ending: { question: "Tu veux ce face-à-face ? *Ton avis* en commentaire", sub: "🔥 Team Booba ou Team Oli ?", icons: ["speech_balloon", "crossed_swords"] },
  cta: { label: "L'actu rap sur la playlist", site: "www.rythmikhits.com" },
  voice: { dir: "voix/auto-booba", durs, words },
});
