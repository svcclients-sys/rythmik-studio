import { makePolemique, EpisodeCfg } from "../polemiques/Polemique";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// Rappeurs et présidentielle 2027 : enquête AFP du 05/12/2026 relayée par Rap2France (Tiakola à la Philharmonie le 19/11 ; SDM « On a tous un rôle à jouer » ; Theodora, Ino Casablanca ; Médine annoncé au meeting LFI du Havre le 5/12 ; Christian Le Bart). Origines congolaises : NRJ (Tiakola), La Libre (SDM). Ton neutre : aucune prise de position. Images : chaînes officielles TIAKOLA ✔ et SDM Officiel ✔.

const CFG: EpisodeCfg = {
  folder: "polemiques",
  tag: "DÉBAT · RAP & POLITIQUE",
  scenes: [
    { id: "hook", shot: { zone: "screen", size: "wide", pos: "center", expr: "thinking", pose: "ask" }, visuals: [
      { t: "duo", top: 360, h: 460, a: { img: "tiakola_melo.jpg", name: "TIAKOLA", pos: "70% 40%" }, b: { img: "sdm_cachauffe.jpg", name: "SDM", pos: "55% 40%" } },
    ] },
    { id: "tiakola", shot: { zone: "screen", size: "medium", pos: "right", expr: "serious", pose: "explain", yaw: -0.3, look: -1 }, visuals: [
      { t: "photo", box: { left: 40, top: 350, width: 560 }, img: "tiakola_melo.jpg", h: 400, pos: "70% 40%", name: "TIAKOLA" },
      { t: "quote", box: { left: 40, top: 880, width: 580 }, who: "Tiakola", via: "Philharmonie de Paris, 19 nov.", text: "Je vous conseille tous l'année prochaine de voter LFI.", at: "lance", size: 32 },
    ] },
    { id: "sdm", shot: { zone: "vinyl", size: "medium", pos: "left", expr: "warm", pose: "explain", yaw: 0.3, look: 1 }, visuals: [
      { t: "photo", box: { right: 40, top: 350, width: 520 }, img: "sdm_cachauffe.jpg", h: 380, pos: "55% 40%", name: "SDM" },
      { t: "quote", box: { right: 40, top: 860, width: 540 }, who: "SDM", via: "à l'AFP", text: "On a tous un rôle à jouer.", at: "declare", size: 40 },
      { t: "badge", box: { right: 40, top: 1150, width: 540 }, at: "dorigine", text: "🇨🇩 TOUS LES DEUX D'ORIGINE CONGOLAISE", size: 26, bg: "#0E5BB5" },
    ] },
    { id: "autres", shot: { zone: "screen", size: "medium", pos: "right", expr: "thinking", pose: "count", yaw: -0.3, look: -1 }, visuals: [
      { t: "badge", box: { left: 40, top: 370, width: 600 }, at: "selon", text: "SELON L'AFP", size: 30, bg: "#333" },
      { t: "chips", box: { left: 40, top: 480, width: 600 }, items: [ { k: "theodora", text: "🎤 Theodora" }, { k: "ino", text: "🎤 Ino Casablanca" }, { k: "medine", text: "🎤 Médine · meeting du Havre, 5 déc." } ] },
    ] },
    { id: "critique", shot: { zone: "console", size: "medium", pos: "right", expr: "serious", pose: "explain", yaw: -0.35, look: -1, light: "cool" }, visuals: [
      { t: "badge", box: { left: 40, top: 370, width: 600 }, at: "critiquent", text: "💬 CONSIGNE DE VOTE À UN PUBLIC JEUNE ?", size: 28 },
      { t: "quote", box: { left: 40, top: 520, width: 580 }, who: "Christian Le Bart, politologue", via: "AFP", text: "… ne prennent pas trop de risques.", at: "politologue", size: 38 },
    ] },
    { id: "cta", shot: { zone: "screen", size: "close", pos: "center", expr: "smile", pose: "ask" }, visuals: [
      { t: "ab", aAt: "rappeurs", bAt: "rester", a: { label: "ILS ONT LE DROIT D'EN PARLER", icon: "🗳️", color: "#F2C14E" }, b: { label: "ILS DOIVENT RESTER EN DEHORS", icon: "🤐", color: "#5FB3FF" } },
    ] },
  ],
  cues: [
    { scene: "tiakola", key: "lance", name: "impact" },
    { scene: "sdm", key: "declare", name: "swipe" },
    { scene: "sdm", key: "dorigine", name: "reveal" },
    { scene: "autres", key: "theodora", name: "pop" },
    { scene: "autres", key: "ino", name: "pop" },
    { scene: "autres", key: "medine", name: "pop" },
    { scene: "critique", key: "politologue", name: "impact" },
  ],
};

const ep = makePolemique(SCRIPT, VOICE, CFG);
export const PolRapVote = ep.Component;
export const POL_RAP_VOTE_FRAMES = ep.FRAMES;
