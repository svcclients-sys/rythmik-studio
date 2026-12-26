import { makePro } from "../../pro/Pro";
import durs from "./durs11.json"; // voix ElevenLabs (clone de l'utilisateur, ×1,25)
import words from "./words11.json"; // horodatage mot à mot pour les sous-titres

// Rythmik Hits · « Jay-Z dans les Illuminati ? Rumeur ou réalité ? » — niche mystique.
// RÈGLE : présenté comme une RUMEUR, jamais comme un fait. Aucune affirmation d'appartenance ni de pacte. Photo libre récente de l'artiste (Sénat de New York, 19/05/2025, CC BY 2.0, détourée), crédit affiché + 1er commentaire (demande utilisateur 26/12).
// Faits sourcés (sources en 1er commentaire, jamais à l'écran) :
// - Losange = logo de Roc-A-Fella Records, label fondé par Jay-Z, Damon Dash et Kareem Burke (Wikipedia : 1994 ; Complex : 1995 → « milieu des années 90 »).
// - Sweat « Do what thou wilt », maxime d'Aleister Crowley : NPR, 19/09/2009 (making-of « Run This Town »).
// - Clip « On to the Next One » (2009) : crânes, cornes… (Vulture, 16/12/2014, extrait de « Season of the Witch », P. Bebergal).
// - Illuminati de Bavière : fondés en 1776 par Adam Weishaupt, dissous en 1787 (même source).
// - Jay-Z, livre « Decoded » (2010) : qualifie la rumeur d'adoration du diable de « stupid ».
// - Mitch Horowitz (« Occult America ») : « a master at using subversive imagery » ; il ne le dit membre d'aucune société secrète (NPR).
export const { Component: ProJayZ, FRAMES: PRO_JAYZ_FRAMES } = makePro({
  brand: "rythmikhits",
  fast: true,
  palette: { bg: "#08030F", bg2: "#2A0F45", accent: "#C084FC", glow: "#FFC94D", deep: "#2B0A44" },
  music: "musique_mystere.mp3",
  musicVol: 0.5,
  hook: { top: "Jay-Z dans les Illuminati ?", accent: "Rumeur ou réalité ?", icon: "eye", photos: [{ src: "photos/jayz-2025.jpg", credit: "Photo : NY Senate · CC BY 2.0 (modifiée)", focus: "40% 37%" }] },
  beats: [
    { id: "losange", kicker: "INDICE 1", text: "Le losange avec les doigts = *logo de Roc-A-Fella*, son label", icons: ["diamond_suit", "studio_microphone", "crown"], teaser: "LOSANGE" },
    { id: "crowley", kicker: "INDICE 2 · NPR, 2009", text: "Un sweat *« Do what thou wilt »* : la devise de l'occultiste Crowley", icons: ["t-shirt", "crystal_ball", "candle"], teaser: "LE SWEAT", hit: true },
    { id: "clip", kicker: "INDICE 3", text: "Clip *On to the Next One* : crânes et cornes", icons: ["clapper_board", "skull", "film_frames"], teaser: "LE CLIP" },
    { id: "poll", text: "Et toi, tu en penses quoi ?", icons: ["thinking_face"], poll: ["RUMEUR", "RÉALITÉ"], teaser: "1 OU 2 ?" },
    { id: "decoded", kicker: "SA RÉPONSE", text: "Dans son livre *Decoded*, Jay-Z juge la rumeur *stupide*", icons: ["closed_book", "speech_balloon", "cross_mark"], teaser: "DECODED", photos: [{ src: "photos/jayz-2025.jpg", credit: "Photo : NY Senate · CC BY 2.0 (modifiée)", focus: "40% 37%" }] },
    { id: "verdict", kicker: "VERDICT", text: "*Zéro preuve.* Des symboles, du mystère… et du *buzz*", icons: ["balance_scale", "check_mark_button", "fire"], teaser: "VERDICT", hit: true },
  ],
  ending: { question: "Rumeur ou réalité ? *Ton avis* en commentaire", sub: "💬 Je réponds aux meilleurs", icons: ["speech_balloon", "eye"] },
  cta: { label: "Rumeurs et secrets de la musique sur la playlist", site: "www.rythmikhits.com" },
  disclaimer: "Rumeur non prouvée",
  voice: { dir: "voix/pro-jayz-11", durs, words },
});
