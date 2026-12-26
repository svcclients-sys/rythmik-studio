import { makePro } from "../../pro/Pro";
import durs from "./durs11.json"; // voix ElevenLabs (clone de l'utilisateur, ×1,25)
import words from "./words11.json";

// Googjet · « Valise abîmée ? 7 jours pour réclamer » — convention de Montréal (1999), art. 31 :
// avarie = réclamation écrite sous 7 jours ; retard = 21 jours après la mise à disposition ; art. 22 : responsabilité plafonnée
// (montant en DTS, révisé ; non chiffré à l'écran). Sources : service-public.gouv.fr (F11370), ecologie.gouv.fr. Publicité · liens affiliés.
export const { Component: AutoBagage, FRAMES: AUTO_BAGAGE_FRAMES } = makePro({
  brand: "googjet",
  fast: true,
  look: "pop",
  palette: { bg: "#06141F", bg2: "#0E4A5C", accent: "#20C4B8", glow: "#FFB547", deep: "#002A33" },
  music: "musique_voyage.mp3",
  musicVol: 0.5,
  hook: { top: "Ta valise arrive abîmée ?", accent: "7 jours, pas un de plus !", icon: "luggage", photos: [{ src: "photos/valise-dechiree-2013.jpg", credit: "Photo : formulanone · CC BY-SA 2.0", focus: "54% 62%", fit: "contain", ar: 0.667 }, { src: "photos/tapis-madrid-2026.jpg", credit: "Photo : Draceane · CC BY-SA 4.0" }] },
  beats: [
    { id: "regle", kicker: "🌍 CONVENTION DE MONTRÉAL", text: "Des *délais* pour réclamer à la compagnie", icons: ["balance_scale", "airplane", "scroll"], teaser: "LA RÈGLE" },
    { id: "abime", kicker: "BAGAGE ABÎMÉ", text: "Réclamation *écrite* sous *7 jours*", icons: ["luggage", "memo", "spiral_calendar"], teaser: "7 JOURS", hit: true },
    { id: "retard", kicker: "BAGAGE EN RETARD", text: "*21 jours* après l'avoir récupéré", icons: ["hourglass_not_done", "airplane_arrival", "spiral_calendar"], teaser: "21 JOURS", photos: [{ src: "photos/tapis-helsinki-2023.jpg", credit: "Photo : AleWi · CC BY-SA 4.0" }] },
    { id: "poll", text: "Tu as déjà réclamé ?", icons: ["thinking_face"], poll: ["OUI", "JAMAIS"], teaser: "1 OU 2 ?" },
    { id: "perdu", kicker: "BAGAGE PERDU", text: "Ton *préjudice* remboursé, jusqu'à un *plafond*", icons: ["magnifying_glass_tilted_left", "money_bag", "receipt"], teaser: "PERDU" },
    { id: "reflexe", kicker: "LE BON RÉFLEXE", text: "Déclare-le *à l'aéroport*, avant de sortir", icons: ["page_facing_up", "ticket", "envelope_with_arrow"], teaser: "RÉFLEXE", hit: true },
  ],
  ending: { question: "Écris *VALISE* en commentaire", sub: "🦊 Ça t'est déjà arrivé ?", icons: ["fox", "speech_balloon"] },
  cta: { label: "Compare tes vols", site: "www.googjet.com" },
  voice: { dir: "voix/auto-bagage", durs, words },
  disclaimer: "Publicité · liens affiliés",
});
