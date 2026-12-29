import { makePro } from "../../pro/Pro";
import durs from "./durs11.json"; // voix ElevenLabs (clone de l'utilisateur, ×1,25)
import words from "./words11.json";

// Googjet · « Roaming : en Europe, ton forfait comme chez toi » (pilote auto, mardi 29/12/2026). Publicité · liens affiliés.
// Sources : Commission européenne, digital-strategy.ec.europa.eu/en/policies/roaming (« As of 15 June 2017… », 27 pays UE +
// Islande, Liechtenstein, Norvège, Ukraine, Moldavie ; Royaume-Uni non couvert sauf choix de l'opérateur) ; Your Europe (europa.eu) ;
// prolongation jusqu'en 2032 (communiqué du 1/07/2022). Look « papier » (la vidéo Googjet précédente était en « pop »).
export const { Component: AutoRoaming, FRAMES: AUTO_ROAMING_FRAMES } = makePro({
  brand: "googjet",
  fast: true,
  look: "papier",
  palette: { bg: "#F6EBD9", bg2: "#E8D2AE", accent: "#0E7C86", glow: "#F08A24", deep: "#1E2A3A" },
  music: "musique_voyage.mp3",
  musicVol: 0.5,
  hook: { top: "En Europe, ton forfait", accent: "comme chez toi !", icon: "mobile_phone", photos: [{ src: "photos/tapis-madrid-2026.jpg", credit: "Photo : Draceane · CC BY-SA 4.0" }] },
  beats: [
    { id: "date", kicker: "🇪🇺 DEPUIS LE 15 JUIN 2017", text: "Appels, SMS et internet *au prix de chez toi* dans les *27 pays* de l'UE", icons: ["mobile_phone", "globe_showing_europe-africa", "antenna_bars"], teaser: "0 € EN PLUS", hit: true },
    { id: "pays", kicker: "ET AUSSI", text: "*Islande*, *Norvège*, Liechtenstein, *Ukraine* et Moldavie", icons: ["world_map", "airplane", "compass"], teaser: "+5 PAYS", photos: [{ src: "photos/tapis-helsinki-2023.jpg", credit: "Photo : AleWi · CC BY-SA 4.0" }] },
    { id: "poll", text: "Et toi, à l'étranger ?", icons: ["thinking_face"], poll: ["JE COUPE LES DATA", "JE GARDE TOUT"], teaser: "1 OU 2 ?" },
    { id: "piege", kicker: "⚠️ ATTENTION", text: "Ailleurs, comme au *Royaume-Uni*, ce n'est *pas garanti*", icons: ["warning", "telephone_receiver", "magnifying_glass_tilted_left"], teaser: "LE PIÈGE" },
  ],
  ending: { question: "Tu pars où cet hiver ? *Dis-le* en commentaire", sub: "🦊 Vérifie ton forfait", icons: ["fox", "luggage"] },
  cta: { label: "Compare tes vols", site: "www.googjet.com" },
  voice: { dir: "voix/auto-roaming", durs, words },
  disclaimer: "Publicité · liens affiliés",
});
