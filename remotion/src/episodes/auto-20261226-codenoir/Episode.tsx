import { makePro } from "../../pro/Pro";
import durs from "./durs11.json"; // voix ElevenLabs (clone de l'utilisateur, ×1,25)
import words from "./words11.json";

// Rythmik Hits · Sujet du moment (pilote auto, 26/12/2026) : « CODE NOIR » de Gazo et Freeze Corleone a fuité avant sa sortie.
// Faits : sortie annoncée le 25/12/2026 (Culturap, Radio Fuego, Homie Seeds) ; fuite de morceaux sur X le lundi 21/12 (selon Rap2France, source unique → attribuée).
// Aucune photo des artistes. Aucun avis sur le contenu des textes. Conseils généraux aux artistes.
export const { Component: AutoCodeNoir, FRAMES: AUTO_CODENOIR_FRAMES } = makePro({
  brand: "rythmikhits",
  palette: { bg: "#050608", bg2: "#1A1F2B", accent: "#FF4D4D", glow: "#FFC94D", deep: "#2A0A0A" },
  music: "musique_trap.mp3",
  musicVol: 0.45,
  hook: { top: "L'album de Gazo et Freeze Corleone", accent: "a fuité avant sa sortie !", icon: "warning" },
  beats: [
    { id: "annonce", kicker: "LA SORTIE", text: "*CODE NOIR*, leur album commun, annoncé pour le *25 décembre*", icons: ["optical_disk", "calendar", "studio_microphone"], teaser: "CODE NOIR" },
    { id: "fuite", kicker: "SELON RAP2FRANCE", text: "Des morceaux circulent sur X dès le *lundi 21*", icons: ["mobile_phone", "police_car_light", "broken_chain"], teaser: "LA FUITE", hit: true },
    { id: "poll", text: "Et toi, tu fais quoi ?", icons: ["headphone"], poll: ["J'ÉCOUTE LA FUITE", "J'ATTENDS LA SORTIE"], teaser: "1 OU 2 ?" },
    { id: "perte", kicker: "CE QUE ÇA COÛTE", text: "Des *écoutes perdues* et une sortie *gâchée*", icons: ["chart_decreasing", "money_with_wings", "broken_heart"], teaser: "LA PERTE" },
    { id: "lien", kicker: "CONSEIL 1", text: "Jamais de fichier : un *lien d'écoute privé*", icons: ["locked", "link", "shield"], teaser: "PROTÈGE-TOI" },
    { id: "signale", kicker: "CONSEIL 2", text: "Ça fuit ? *Signale chaque lien* à la plateforme", icons: ["stop_sign", "prohibited", "envelope"], teaser: "SIGNALE", hit: true },
  ],
  ending: { question: "Fuite ou vraie sortie ? *Ton avis* en commentaire", sub: "💬 Je réponds aux meilleurs", icons: ["speech_balloon", "fire"] },
  cta: { label: "Toute l'actu rap et afro sur la playlist", site: "www.rythmikhits.com" },
  voice: { dir: "voix/auto-codenoir", durs, words },
});
