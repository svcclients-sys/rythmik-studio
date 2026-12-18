import { makePro } from "../../pro/Pro";

// Rythmik Hits · série « Rumeur ou réalité ? » — Lil Nas X, « Montero » et les « Satan Shoes » (2021).
// Mode sans voix (noms propres anglais à risque de mauvaise prononciation) : texte + musique + sons.
// Faits vérifiés : TIME, Variety, NBC News, Billboard, Axios, Bloomberg Law, Al Jazeera (sources en 1er commentaire).
export const { Component: ProMontero, FRAMES: PRO_MONTERO_FRAMES } = makePro({
  brand: "rythmikhits",
  palette: { bg: "#07020A", bg2: "#3A0712", accent: "#FF2D3F", glow: "#FF6A3D", deep: "#5A0010" },
  music: "musique_mystere2.mp3",
  musicVol: 0.5,
  hook: { top: "Un rappeur a-t-il vendu", accent: "des baskets au sang humain ?", icon: "drop_of_blood" },
  beats: [
    { id: "clip", kicker: "MARS 2021", text: "Clip *Montero* : Lil Nas X descend *en enfer*", icons: ["smiling_face_with_horns", "fire", "clapper_board"], teaser: "L'ENFER", hit: true },
    { id: "satan", text: "Il séduit *Satan*… puis lui prend *ses cornes*", icons: ["smiling_face_with_horns", "crown", "crossed_swords"], teaser: "SATAN" },
    { id: "shoes", kicker: "MÊME SEMAINE", text: "*666 paires* de Nike modifiées par le collectif *MSCHF*", icons: ["running_shoe", "money_bag", "fire"], teaser: "666", sfx: "whoosh_cine" },
    { id: "sang", text: "Dans la semelle : encre rouge et *une goutte de sang humain*", icons: ["drop_of_blood", "running_shoe", "warning"], teaser: "DU SANG", hit: true },
    { id: "poll", text: "Toi, tu les aurais *portées* ?", icons: ["red_question_mark"], poll: ["OUI 🔥", "JAMAIS 😱"], teaser: "ET TOI ?" },
    { id: "nike", kicker: "29 MARS 2021", text: "*Nike* attaque MSCHF en justice : *ce n'est pas nous*", icons: ["balance_scale", "locked", "warning"], teaser: "PROCÈS", hit: true },
    { id: "accord", kicker: "8 AVRIL 2021", text: "Accord : les paires sont *rappelées et remboursées*", icons: ["handshake", "euro_banknote", "running_shoe"], teaser: "RAPPEL" },
    { id: "verite", text: "Le vrai message ? Un monde *sans honte*, selon l'artiste", icons: ["love_letter", "red_question_mark", "eye"], teaser: "LA VÉRITÉ" },
  ],
  ending: { question: "Provocation marketing ou *vrai message* ?", sub: "💬 Réponds en commentaire", icons: ["fire", "love_letter"] },
  cta: { label: "Rumeur ou réalité ? La suite sur la playlist", site: "www.rythmikhits.com" },
});
