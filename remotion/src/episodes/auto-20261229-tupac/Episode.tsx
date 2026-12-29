import { makePro } from "../../pro/Pro";
import durs from "./durs11.json"; // voix ElevenLabs (clone de l'utilisateur, ×1,25)
import words from "./words11.json";

// Rythmik Hits · Rumeur ou réalité ? Ép. 2 (pilote auto, mardi 29/12/2026) : « Tupac est-il encore vivant ? »
// Faits (2 sources) : touché par balles le 7/09/1996 à Las Vegas (Paradise, Nevada), mort le 13/09/1996, « six days later »
// (Wikipédia EN « Tupac Shakur » ; Booska-P 13/09/2016). Album « The Don Killuminati: The 7 Day Theory » signé Makaveli,
// sorti le 5/11/1996, « almost two months after his death », 1er album posthume (Wikipédia EN). Aucune preuve qu'il soit vivant.
// Pas de photo : aucune photo libre et nette de Tupac sur Commons (seule une photo de permis 213 px, écartée).
export const { Component: AutoTupac, FRAMES: AUTO_TUPAC_FRAMES } = makePro({
  brand: "rythmikhits",
  fast: true,
  palette: { bg: "#0A0505", bg2: "#3A0D12", accent: "#F43F5E", glow: "#FFC94D", deep: "#2A060B" },
  music: "musique_mystere2.mp3",
  musicVol: 0.45,
  hook: { top: "Tupac serait encore vivant ?", accent: "Rumeur ou réalité ?", icon: "ghost" },
  beats: [
    { id: "makaveli", kicker: "LA RUMEUR", text: "Un album signé *Makaveli*, sorti *2 mois après* sa mort", icons: ["optical_disk", "crystal_ball", "eyes"], teaser: "MAKAVELI" },
    { id: "poll", text: "Et toi ?", icons: ["thinking_face"], poll: ["IL EST VIVANT", "UNE LÉGENDE"], teaser: "1 OU 2 ?" },
    { id: "realite", kicker: "LES FAITS", text: "Touché le *7 septembre 1996* à Las Vegas, mort *6 jours* plus tard", icons: ["spiral_calendar", "headstone", "dove"], teaser: "LES FAITS", hit: true },
    { id: "verdict", kicker: "VERDICT : RUMEUR", text: "Ses albums posthumes étaient *enregistrés avant* sa mort", icons: ["cross_mark", "studio_microphone", "optical_disk"], teaser: "VERDICT" },
  ],
  ending: { question: "Tu y crois encore ? *Ton avis* en commentaire", sub: "💬 Ta rumeur pour l'ép. 3 ?", icons: ["speech_balloon", "ghost"] },
  cta: { label: "Rumeur ou réalité · épisode 3 bientôt", site: "www.rythmikhits.com" },
  voice: { dir: "voix/auto-tupac", durs, words },
});
