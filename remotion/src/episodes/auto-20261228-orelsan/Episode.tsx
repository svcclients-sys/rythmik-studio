import { makePro } from "../../pro/Pro";
import durs from "./durs11.json"; // voix ElevenLabs (clone de l'utilisateur, ×1,25)
import words from "./words11.json";

// Rythmik Hits · Sujet du moment (pilote auto, lundi 28/12/2026) : Orelsan termine ses 15 concerts à l'Accor Arena, un record.
// Faits (2 sources : Radioactu 09/12/2026, Vibration 03/12/2026 ; dates : page officielle Accor Arena) :
// - 15 concerts à l'Accor Arena (Bercy) du 9 au 28 décembre 2026 ;
// - « le premier rappeur français à enchaîner autant de dates dans cette salle » (Radioactu) / « jamais un artiste de la scène rap n'avait donné autant de concerts dans cette enceinte » (Vibration) ;
// - les 15 dernières dates de sa tournée ; le spectacle « ne sera plus rejoué » (Radioactu).
// Photos libres : Selbymay, Papillons de nuit 2023, CC BY-SA 4.0 (recadrées) ; crédit à l'écran + 1er commentaire.
export const { Component: AutoOrelsan, FRAMES: AUTO_ORELSAN_FRAMES } = makePro({
  brand: "rythmikhits",
  fast: true,
  palette: { bg: "#06070D", bg2: "#14213D", accent: "#38BDF8", glow: "#FFC94D", deep: "#0B1B3A" },
  music: "musique_epique.mp3",
  musicVol: 0.45,
  hook: { top: "Orelsan bat un record", accent: "jamais vu dans le rap français !", icon: "trophy", photos: [{ src: "photos/orelsan-2023.jpg", credit: "Photo : Selbymay · CC BY-SA 4.0 (recadrée)", focus: "47% 24%" }] },
  beats: [
    { id: "bercy", kicker: "ACCOR ARENA · PARIS", text: "*15 concerts* du 9 au *28 décembre*", icons: ["stadium", "admission_tickets", "spiral_calendar"], teaser: "15 CONCERTS" },
    { id: "record", kicker: "LE RECORD", text: "*Aucun rappeur français* n'avait fait autant de dates dans cette salle", icons: ["trophy", "1st_place_medal", "studio_microphone"], teaser: "LE RECORD", hit: true, photos: [{ src: "photos/orelsan-scene-2023.jpg", credit: "Photo : Selbymay · CC BY-SA 4.0 (recadrée)", focus: "35% 42%" }] },
    { id: "poll", text: "Et toi ?", icons: ["admission_tickets"], poll: ["J'Y ÉTAIS", "JE L'AI RATÉ"], teaser: "1 OU 2 ?" },
    { id: "derniere", kicker: "28 DÉCEMBRE", text: "*Dernière date* : ce spectacle ne sera *plus rejoué*", icons: ["chequered_flag", "stop_button", "party_popper"], teaser: "LA DERNIÈRE" },
  ],
  ending: { question: "Record mérité ? *Ton avis* en commentaire", sub: "💬 Je réponds aux meilleurs", icons: ["speech_balloon", "trophy"] },
  cta: { label: "L'actu musique sur la playlist", site: "www.rythmikhits.com" },
  voice: { dir: "voix/auto-orelsan", durs, words },
});
