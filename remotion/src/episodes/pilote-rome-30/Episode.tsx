import { makeReel } from "../../reel/Reel";
import script from "./script.json";
import voice from "./voice.json";

// Pilote « nouveau style » : vraies photos plein écran, coupes rapides, gros sous-titres,
// renard Googjet en incrustation à l'accroche et au CTA. Même texte que gj-rome-30.
const P = (n: string) => `pilote-rome-30/${n}.jpg`;
const R = makeReel(script, voice, {
  brand: "googjet",
  shots: [
    { scene: "hook", img: P("colisee"), move: "in", big: "0 €", small: "MUSÉES DE ROME", tone: "green", credit: "Anil Öztas · CC BY 4.0 · Wikimedia Commons" },
    { scene: "hook", at: "dimanches", img: P("colisee2"), move: "out", big: "2 DIMANCHES", tone: "gold", credit: "Andreas Tille · CC BY-SA 4.0 · Wikimedia Commons" },
    { scene: "payant", img: P("colisee3"), move: "left", credit: "Paul Zangaro · CC BY-SA 3.0 · Wikimedia Commons" },
    { scene: "payant", at: "vatican", img: P("vatican"), move: "in", credit: "Colin · CC BY-SA 3.0 · Wikimedia Commons" },
    { scene: "payant", at: "forum", img: P("forum"), move: "right", credit: "Ville Miettinen · CC BY 2.0 · Wikimedia Commons" },
    { scene: "payant", at: "sauf", img: P("foule"), move: "in", big: "SAUF…", tone: "gold", credit: "Thomas Wolf, foto-tw.de · CC BY-SA 3.0 DE · Wikimedia Commons" },
    { scene: "premier", img: P("colisee"), move: "in", big: "1ER DIMANCHE", small: "DU MOIS", tone: "gold", credit: "Anil Öztas · CC BY 4.0 · Wikimedia Commons" },
    { scene: "premier", at: "gratuits", img: P("forum"), move: "up", big: "GRATUIT", small: "SITES DE L'ÉTAT ITALIEN", tone: "green", credit: "Ville Miettinen · CC BY 2.0 · Wikimedia Commons" },
    { scene: "premier", at: "places", img: P("foule"), move: "out", big: "PLACES LIMITÉES", tone: "red", credit: "Thomas Wolf, foto-tw.de · CC BY-SA 3.0 DE · Wikimedia Commons" },
    { scene: "vatican", img: P("vatican"), move: "in", big: "VATICAN", small: "DERNIER DIMANCHE", tone: "gold", credit: "Colin · CC BY-SA 3.0 · Wikimedia Commons" },
    { scene: "vatican", at: "pourquoi", img: P("stpierre2"), move: "in", credit: "Burkhard Mücke · CC BY-SA 4.0 · Wikimedia Commons" },
    { scene: "vatican", at: "pays", img: P("vatican"), move: "out", big: "UN AUTRE PAYS", tone: "white", credit: "Colin · CC BY-SA 3.0 · Wikimedia Commons" },
    { scene: "pub", img: P("trevi"), move: "in", credit: "NikonZ7II · CC BY-SA 4.0 · Wikimedia Commons" },
    { scene: "outro", img: P("nuit"), move: "out", credit: "Marco Rimoldi · CC BY-SA 3.0 · Wikimedia Commons" },
  ],
  pub: { scene: "pub", main: "googjet", partner: "rythmikhits", items: ["VOLS", "HÔTELS"] },
  cta: { label: "ENVOIE ÇA À TON BINÔME DE VOYAGE", site: "www.googjet.com" },
  mention: "PUBLICITÉ · LIENS AFFILIÉS",
});
export const PiloteRome30 = R.Component;
export const PILOTE_ROME_30_FRAMES = R.FRAMES;
