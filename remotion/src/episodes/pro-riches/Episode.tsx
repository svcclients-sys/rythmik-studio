import { makePro } from "../../pro/Pro";
import durs from "./durs11.json"; // voix ElevenLabs (clone « Homem africain », ×1,25)

// Rythmik Hits · « Montages légaux des riches » — Buy, Borrow, Die (États-Unis).
// Voix clonée de l'utilisateur (locale, ×1,25, contrôlée par Whisper) : script.json + say.json. Optimisation LÉGALE uniquement, pays nommé, règle nommée.
// Faits : IRS (exemption succession 2026 = 15 000 000 $), IRC §1014 (step-up in basis),
// ProPublica « The Secret IRS Files » (2021, 3,4 % — attribué), barème succession France (CGI art. 777).
export const { Component: ProRiches, FRAMES: PRO_RICHES_FRAMES } = makePro({
  brand: "rythmikhits",
  palette: { bg: "#020A06", bg2: "#06341F", accent: "#2BFF88", glow: "#FFD34D", deep: "#003D1E" },
  music: "musique_trap.mp3",
  musicVol: 0.5,
  hook: { top: "Pourquoi les milliardaires", accent: "ne vendent JAMAIS leurs actions ?", icon: "money_bag" },
  beats: [
    { id: "propub", kicker: "SELON PROPUBLICA · 2021", text: "Les 25 plus riches Américains : un « vrai » taux d'impôt de *3,4 %*", icons: ["money_bag", "chart_increasing", "receipt"], teaser: "3,4 %", hit: true },
    { id: "buy", kicker: "ÉTAPE 1 · BUY", text: "Acheter des actions et *les garder*", icons: ["chart_increasing", "gem_stone", "locked"], teaser: "BUY" },
    { id: "buy2", kicker: "🇺🇸 ÉTATS-UNIS", text: "La plus-value n'est imposée *qu'à la vente*", icons: ["receipt", "hourglass_done", "balance_scale"], teaser: "0 VENTE" },
    { id: "borrow", kicker: "ÉTAPE 2 · BORROW", text: "Ils *empruntent* en mettant leurs actions *en garantie*", icons: ["bank", "key", "dollar_banknote"], teaser: "BORROW", sfx: "whoosh_cine" },
    { id: "borrow2", text: "Un prêt n'est *pas un revenu* : pas d'impôt sur le revenu", icons: ["money_with_wings", "shield", "check_mark_button"], teaser: "0 REVENU", hit: true },
    { id: "poll", text: "Toi, tu ferais quoi ?", icons: ["thinking_face"], poll: ["VENDRE", "EMPRUNTER"], teaser: "1 OU 2 ?" },
    { id: "die", kicker: "ÉTAPE 3 · DIE", text: "Au décès, la valeur est *remise à zéro* pour les héritiers", icons: ["scroll", "classical_building", "handshake"], teaser: "DIE", hit: true },
    { id: "step", kicker: "RÈGLE · STEP-UP IN BASIS", text: "La plus-value accumulée n'est *jamais imposée*", icons: ["balance_scale", "page_facing_up", "check_mark_button"], teaser: "STEP-UP" },
    { id: "mais", kicker: "MAIS…", text: "Droits de succession au-delà de *15 M$* par personne (2026)", icons: ["classical_building", "receipt", "warning"], teaser: "MAIS" },
    { id: "risque", kicker: "LE RISQUE", text: "Intérêts à payer et *appel de marge* si l'action chute", icons: ["chart_decreasing", "warning", "bomb"], teaser: "RISQUE", hit: true },
    { id: "france", kicker: "🇫🇷 ET EN FRANCE ?", text: "Droits de succession jusqu'à *45 %* en ligne directe", icons: ["euro_banknote", "classical_building", "balance_scale"], teaser: "FRANCE" },
  ],
  ending: { question: "Légal… mais *juste* ? Ton avis ?", sub: "💬 Réponds en commentaire", icons: ["balance_scale", "money_bag"] },
  cta: { label: "Les secrets d'argent de la musique sur la playlist", site: "www.rythmikhits.com" },
  voice: { dir: "voix/pro-riches-11", durs },
  disclaimer: "Ceci n'est pas un conseil fiscal, parle à un expert‑comptable.",
});
