import { makeCinema } from "../../cinema/Cinema";
import { SceneConcert, SceneCrowd, SceneRest, SceneSplit, SceneTeaser } from "../../cinema/Scenes";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// Prototype 10-15 s du format « pellicule » : un concert à 500 €, la part du manager, ce qu'il reste.
// Personnages fictifs (Nayo, Momo). Montants : exemple de calcul (15 % = plafond légal agent + carrière).
const ep = makeCinema(SCRIPT, VOICE, {
  hook: { kicker: "CONCERT PAYÉ 500 €", question: "Combien reste-t-il vraiment à l'artiste ?" },
  frames: [
    { from: "hook", render: (t) => <SceneConcert t={t} />, label: "01 · LE CACHET" },
    { from: "scene", render: (t) => <SceneCrowd t={t} />, label: "02 · LA SALLE" },
    { from: "split", render: (t) => <SceneSplit t={t} take={26} />, label: "03 · LA PART DU MANAGER" },
    { from: "reste", render: (t) => <SceneRest t={t} bills={36} />, label: "04 · CE QU'IL RESTE" },
    { from: "reste", at: "rien", render: (t) => <SceneTeaser t={t} />, label: "05 · LA SUITE" },
  ],
  shots: [
    { scene: "hook", cam: { offset: 0, rotY: -18, rotX: 9, z: -40 }, host: { expr: "thinking", pose: "ask" } },
    { scene: "hook", at: "combien", cam: { rotY: -8, z: 60 }, host: { expr: "surprised", pose: "open" }, sfx: "reveal" },
    { scene: "scene", cam: { offset: 1, rotY: 14, rotX: 5, z: 20 }, host: { expr: "smile", pose: "explain" }, sfx: "swipe" },
    { scene: "split", cam: { offset: 2, rotY: 0, rotX: 4, z: 90, focus: 0.6 }, host: { expr: "serious", pose: "point" }, sfx: "swipe" },
    { scene: "split", at: "15", cam: { focus: 1, z: 140 }, host: { expr: "surprised", pose: "point" }, sfx: "pop" },
    { scene: "reste", cam: { offset: 3, rotY: -10, rotX: 6, z: 40, focus: 0.4 }, host: { expr: "warm", pose: "open" }, sfx: "impact" },
    { scene: "reste", at: "rien", cam: { offset: 3.35, rotY: -16, z: 0, focus: 0 }, host: { expr: "serious", pose: "point" }, sfx: "tick" },
  ],
});
export const ProtoCinema = ep.Component;
export const PROTO_CINEMA_FRAMES = ep.FRAMES;
