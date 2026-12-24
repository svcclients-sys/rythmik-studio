import { makePro } from "../../pro/Pro";
import durs from "./durs11.json"; // voix ElevenLabs (clone de l'utilisateur, ×1,25)
import words from "./words11.json"; // horodatage mot à mot pour les sous-titres

// Rythmik Hits · « Il chantait dans la rue… 1 an plus tard » — histoire FICTIVE (affichée comme telle), puis 3 étapes concrètes.
// Faits : SACEM (France) et BURIDA (Côte d'Ivoire) gèrent les droits d'auteur ; la déclaration des œuvres se fait auprès d'eux
// (buridaciv.com/aide/declarer-une-oeuvre ; sacem.fr). Aucun montant inventé.
export const { Component: ProDroits, FRAMES: PRO_DROITS_FRAMES } = makePro({
  brand: "rythmikhits",
  palette: { bg: "#050A1A", bg2: "#1B2350", accent: "#FF8A3D", glow: "#FFD34D", deep: "#5A2200" },
  music: "musique_hiphop.mp3",
  musicVol: 0.5,
  hook: { top: "1 million de vues…", accent: "et 0 € ?", icon: "studio_microphone" },
  beats: [
    { id: "rue", kicker: "HISTOIRE INSPIRÉE DE FAITS COURANTS", text: "Il chante dans la rue. *Quelqu'un le filme.*", icons: ["microphone", "mobile_phone", "musical_notes"], teaser: "LA RUE" },
    { id: "vues", text: "*1 million* de vues en une semaine", icons: ["chart_increasing", "fire", "eyes"], teaser: "1 MILLION", hit: true },
    { id: "nulle", text: "Sa chanson n'est *déclarée nulle part* : droits d'auteur = *0 €*", icons: ["unlocked", "red_question_mark", "money_with_wings"], teaser: "0 €", hit: true },
    { id: "poll", text: "À sa place, tu fais quoi ?", icons: ["thinking_face"], poll: ["SIGNER UN LABEL", "RESTER INDÉ"], teaser: "1 OU 2 ?" },
    { id: "an", text: "*1 AN PLUS TARD*", icons: ["hourglass_done"], teaser: "1 AN", sfx: "whoosh_cine", dur: 1.8 },
    { id: "e1", kicker: "ÉTAPE 1", text: "*Déclarer* ses chansons : SACEM 🇫🇷 · BURIDA 🇨🇮", icons: ["scroll", "memo", "check_mark_button"], teaser: "DÉCLARER" },
    { id: "e2", kicker: "ÉTAPE 2", text: "Un *distributeur* pour être payé sur le streaming", icons: ["optical_disk", "headphone", "dollar_banknote"], teaser: "DISTRIBUER" },
    { id: "e3", kicker: "ÉTAPE 3", text: "*Garder ses droits* : lire avant de signer", icons: ["page_facing_up", "fountain_pen", "shield"], teaser: "DROITS" },
  ],
  ending: { question: "Écris *DROITS* en commentaire", sub: "💬 Je t'envoie la liste complète", icons: ["speech_balloon", "musical_note"] },
  cta: { label: "Les secrets d'argent de la musique sur la playlist", site: "www.rythmikhits.com" },
  voice: { dir: "voix/pro-b-11", durs, words },
});
