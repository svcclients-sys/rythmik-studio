import { makePro } from "../../pro/Pro";
import durs from "./durs11.json"; // voix ElevenLabs (clone de l'utilisateur, ×1,25)
import words from "./words11.json";

// Rythmik Hits · Débat « 1 ou 2 » (pilote auto, samedi 02/01/2027) : albums rap FR attendus en 2027, Ziak ou SCH.
// Sources gardées en privé (journal_auto.md), jamais publiées. Dates vérifiées sur 2 sources.
export const { Component: AutoAlbums, FRAMES: AUTO_ALBUMS_FRAMES } = makePro({
  brand: "rythmikhits",
  fast: true,
  palette: { bg: "#05060D", bg2: "#13183A", accent: "#38BDF8", glow: "#A78BFA", deep: "#0B1030" },
  music: "musique_hiphop.mp3",
  musicVol: 0.45,
  hook: { top: "Ziak ou SCH ?", accent: "Le choc du rap FR en 2027", icon: "crossed_swords" },
  beats: [
    { id: "janvier", kicker: "JANVIER", text: "*Lagui* et *Stavo* le *8*, puis *Doria* le *22*", icons: ["spiral_calendar", "fire"], teaser: "JANVIER EN FEU", hit: true },
    { id: "ziak", kicker: "29 JANVIER", text: "*Ziak* revient avec son album *Hard*", icons: ["optical_disk", "studio_microphone"], teaser: "ZIAK · HARD" },
    { id: "poll", text: "Tu attends lequel ?", icons: ["thinking_face"], poll: ["ZIAK", "SCH"], teaser: "1 OU 2 ?" },
    { id: "sch", kicker: "19 MARS", text: "*SCH* sort *Souviens-toi demain*, avant le *Stade de France*", icons: ["optical_disk", "stadium"], teaser: "SCH AU STADE" },
  ],
  ending: { question: "L'album que tu attends *le plus* ? Dis-le en commentaire", sub: "🎧 Team Ziak ou Team SCH ?", icons: ["speech_balloon", "musical_notes"] },
  cta: { label: "Les sorties rap sur la playlist", site: "www.rythmikhits.com" },
  voice: { dir: "voix/auto-albums", durs, words },
});
