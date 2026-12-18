import React from "react";
import { AbsoluteFill, Html5Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";
import { Brand, Captions, Cue, EndCard, FONT, GOLD, RED, Scene, Sfx, Voice, WordsCtx, buildTimeline, keyFrame, totalFrames, useAt, useIn } from "../../studio/engine";
import { Camera, Pop, Shot, card, makeCuts } from "../../studio/kit";

// Rythmik Hits — ANALYSE BILLETTERIE Ferré Gola, Plenitude Arena (≈ 77 s)
// Source primaire : billetterie officielle Plenitude Arena (captures fournies le 9/12/2026) :
//   sam. 27/03/2027 ; Diamant 146 € · Or 117 € · Cat 1 98 € · Cat 2 88 € · Cat 3 79 € · Fosse 50 € ; plan de salle.
// plenitudearena.com/evenement/ferre-gola/ : « Un événement Massai Productions » ;
//   /ferre-gola-offre-vip/ : offre sur demande (cocktail dînatoire, boissons à discrétion, vue panoramique, sièges premium…) ;
//   /jb-mpiana/ : « plus de 40 000 places en configuration concert ».
// Heure : 19:00 sur la billetterie, 20:00 sur la page événement → heure NON donnée dans la vidéo.
// JB Mpiana 56,60–201,70 € : Defense-92 (presse). N°1 Musique du monde : Top 10 des meilleures ventes Ticketmaster France (relevé du 9/12/2026).
// Plan : zones grises = places déjà vendues (lecture du plan confirmée par l'utilisateur, 9/12/2026).
// Aucune source affichée à l'écran (demande de l'utilisateur) → 1er commentaire.

const voice = VOICE as Voice;
export const TL: Scene[] = buildTimeline(SCRIPT, voice);
export const FERRE_BILLET_FRAMES = totalFrames(TL);

const SHOTS: Record<string, Shot[]> = {
  hook: [{ zone: "screen", size: "medium", pos: "right", expr: "thinking", pose: "ask", yaw: -0.3, look: -1 }],
  date: [{ zone: "screen", size: "medium", pos: "right", expr: "warm", pose: "explain", yaw: -0.25, look: -0.8 }],
  prix: [{ zone: "console", size: "medium", pos: "right", expr: "serious", pose: "count", yaw: -0.35, look: -1, light: "cool" }],
  vip: [{ zone: "vinyl", size: "medium", pos: "left", expr: "smile", pose: "open", yaw: 0.3, look: 1 }],
  plan: [{ zone: "console", size: "wide", pos: "right", expr: "thinking", pose: "point", yaw: -0.3, look: -1, light: "cool" }],
  bilan: [{ zone: "vinyl", size: "medium", pos: "right", expr: "smile", pose: "open", yaw: -0.3, look: -1 }],
  compare: [{ zone: "screen", size: "medium", pos: "center", expr: "surprised", pose: "explain" }],
  classement: [{ zone: "screen", size: "close", pos: "center", expr: "warm", pose: "lean" }],
  cta: [{ zone: "screen", size: "close", pos: "center", expr: "smile", pose: "ask" }],
};
const CUTS = makeCuts(TL, SHOTS, FERRE_BILLET_FRAMES);

const VISUEL = staticFile("ferre-billet/visuel.jpg");
const PLAN = staticFile("ferre-billet/plan.jpg");
const CATS = [
  { k: "fosse", name: "FOSSE", price: 50, c: "#4CC3C8" },
  { k: "3", name: "CATÉGORIE 3", price: 79, c: "#F4E04D" },
  { k: "2", name: "CATÉGORIE 2", price: 88, c: "#4CC44C" },
  { k: "1", name: "CATÉGORIE 1", price: 98, c: "#E2557A" },
  { k: "or", name: "CATÉGORIE OR", price: 117, c: "#F0A05A" },
  { k: "diamant", name: "DIAMANT", price: 146, c: "#9B4040" },
];
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const b = useAt("billetterie", 80);
  const p = useIn(b, 10);
  return (
    <>
      <Pop at={2} from="left" style={{ left: 40, top: 360, width: 470 }}>
        <div style={{ ...card, padding: 10, borderColor: GOLD }}>
          <div style={{ height: 600, overflow: "hidden", borderRadius: 14 }}>
            <Img src={VISUEL} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.05 + 0.04 * Math.sin(f / 50)})` }} />
          </div>
          <div style={{ textAlign: "center", fontWeight: 900, fontSize: 38, marginTop: 6 }}>FERRÉ GOLA</div>
        </div>
      </Pop>
      {f >= b && (
        <div style={{ position: "absolute", left: 60, top: 920, fontFamily: FONT, opacity: p, transform: `scale(${1.4 - 0.4 * p})`, transformOrigin: "left center" }}>
          <div style={{ background: GOLD, color: "#0B0706", fontWeight: 900, fontSize: 32, padding: "8px 18px", borderRadius: 10 }}>🎟️ BILLETTERIE OFFICIELLE</div>
        </div>
      )}
      <div style={{ position: "absolute", left: 560, top: 380, fontFamily: FONT, fontWeight: 900, fontSize: 120, color: GOLD, opacity: interpolate(f, [10, 20], [0, 1], clamp), transform: `rotate(${Math.sin(f / 8) * 6}deg)` }}>€ ?</div>
    </>
  );
};

const DateScene: React.FC = () => {
  const f = useCurrentFrame();
  const s = useAt("samedi", 15);
  const c = useAt("40", 80);
  const m = useAt("massai", 160);
  const n = Math.round(interpolate(f, [c, c + 22], [0, 40000], clamp)).toLocaleString("fr-FR").replace(/[  ]/g, " ");
  return (
    <>
      <Pop at={s} from="left" style={{ left: 40, top: 370, width: 480 }}>
        <div style={{ ...card, padding: "14px 18px", textAlign: "center" }}>
          <div style={{ fontWeight: 800, fontSize: 28, color: GOLD, letterSpacing: 3 }}>SAMEDI</div>
          <div style={{ fontWeight: 900, fontSize: 72, lineHeight: 1 }}>27 MARS</div>
          <div style={{ fontWeight: 800, fontSize: 34 }}>2027</div>
          <div style={{ fontWeight: 700, fontSize: 24, color: "rgba(255,255,255,0.7)", marginTop: 4 }}>Plenitude Arena · Nanterre</div>
        </div>
      </Pop>
      <Pop at={c} from="left" style={{ left: 40, top: 690, width: 480 }}>
        <div style={{ ...card, padding: "12px 18px", textAlign: "center", borderColor: GOLD }}>
          <div style={{ fontWeight: 900, fontSize: 60, color: GOLD }}>+ {n}</div>
          <div style={{ fontWeight: 700, fontSize: 24 }}>places en configuration concert</div>
        </div>
      </Pop>
      <Pop at={m} style={{ left: 40, top: 900, width: 480 }}>
        <div style={{ ...card, padding: "10px 18px", textAlign: "center", fontWeight: 800, fontSize: 28 }}>
          Production : <span style={{ color: GOLD }}>Massai Productions</span>
        </div>
      </Pop>
    </>
  );
};

// échelle des prix : chaque catégorie apparaît quand elle est prononcée
const Prix: React.FC = () => {
  const f = useCurrentFrame();
  const ats = CATS.map((c) => useAt(c.k, 30));
  return (
    <Pop at={2} from="left" style={{ left: 40, top: 360, width: 590 }}>
      <div style={{ ...card, padding: "16px 18px" }}>
        <div style={{ color: GOLD, fontWeight: 900, fontSize: 28, letterSpacing: 2, marginBottom: 8 }}>LES 6 CATÉGORIES</div>
        {[...CATS].reverse().map((c) => {
          const i = CATS.indexOf(c);
          const at = ats[i];
          const p = interpolate(f, [at, at + 12], [0, 1], clamp);
          const hot = f >= at && f < at + 20;
          return (
            <div key={c.name} style={{ display: "flex", alignItems: "center", gap: 10, height: 62, marginTop: 6, opacity: 0.25 + 0.75 * p }}>
              <div style={{ width: 190, fontWeight: 900, fontSize: 24 }}>{c.name}</div>
              <div style={{ flex: 1, height: 40, background: "rgba(255,255,255,0.06)", borderRadius: 8, overflow: "hidden" }}>
                <div style={{ width: `${(c.price / 146) * 100 * p}%`, height: "100%", background: c.c, borderRadius: 8, boxShadow: hot ? `0 0 24px ${c.c}` : "none" }} />
              </div>
              <div style={{ width: 110, textAlign: "right", fontWeight: 900, fontSize: 36, color: hot ? GOLD : "white", transform: `scale(${hot ? 1.12 : 1})` }}>{Math.round(c.price * p)} €</div>
            </div>
          );
        })}
      </div>
    </Pop>
  );
};

const Vip: React.FC = () => {
  const f = useCurrentFrame();
  const v = useAt("vip", 30);
  const c = useAt("cocktail", 70);
  const items = ["🥂 Cocktail dînatoire", "🍷 Boissons à discrétion", "🏟️ Vue panoramique", "💺 Sièges premium"];
  return (
    <Pop at={v} from="right" style={{ right: 40, top: 370, width: 520 }}>
      <div style={{ ...card, padding: "16px 20px", borderColor: GOLD, borderWidth: 2.5, borderStyle: "solid", background: "linear-gradient(160deg, rgba(60,45,10,0.92), rgba(18,12,9,0.92))" }}>
        <div style={{ fontWeight: 900, fontSize: 46, color: GOLD }}>OFFRE VIP</div>
        <div style={{ fontWeight: 700, fontSize: 26, color: "rgba(255,255,255,0.75)" }}>sur devis · espaces hospitalité</div>
        {items.map((t, i) => {
          const p = interpolate(f, [c + i * 18, c + i * 18 + 10], [0, 1], clamp);
          return <div key={t} style={{ fontWeight: 800, fontSize: 30, marginTop: 10, opacity: p, transform: `translateX(${(1 - p) * 40}px)` }}>{t}</div>;
        })}
      </div>
    </Pop>
  );
};

const Plan: React.FC = () => {
  const f = useCurrentFrame();
  const g = useAt("gris", 60);
  const v = useAt("vendues", 100);
  const gr = useAt("grande", 150);
  const z = interpolate(f, [gr, gr + 25], [1, 1.3], clamp);
  const pulse = f >= v ? 0.5 + 0.5 * Math.sin((f - v) / 4) : 0;
  return (
    <>
      <Pop at={2} from="left" style={{ left: 40, top: 360, width: 640 }}>
        <div style={{ ...card, padding: 10, background: "rgba(255,255,255,0.95)" }}>
          <div style={{ height: 560, overflow: "hidden", borderRadius: 12, position: "relative" }}>
            <Img src={PLAN} style={{ width: "100%", height: "100%", objectFit: "contain", transform: `scale(${z})`, transformOrigin: "30% 45%" }} />
            <div style={{ position: "absolute", inset: 0, boxShadow: `inset 0 0 0 ${6 * pulse}px ${RED}`, borderRadius: 12 }} />
          </div>
        </div>
      </Pop>
      <Pop at={g} style={{ left: 40, top: 960, width: 640 }}>
        <div style={{ ...card, padding: "12px 18px", display: "flex", gap: 14, alignItems: "center", fontWeight: 800, fontSize: 30 }}>
          <div style={{ width: 40, height: 26, background: "#9A9A9A", borderRadius: 4 }} /> en gris =
          {f >= v && <span style={{ color: RED, fontWeight: 900, fontSize: 40 }}>DÉJÀ VENDU</span>}
        </div>
      </Pop>
    </>
  );
};

const Bilan: React.FC = () => {
  const f = useCurrentFrame();
  const a = useAt("aucune", 10);
  const six = useAt("six", 50);
  const e = useAt("tres", 150);
  const pe = interpolate(f, [e, e + 30], [0, 1], clamp);
  const pts = [0, 0.5, 0.9, 1.6, 2.6, 4].map((y, i) => `${20 + i * 100},${230 - y * 45 * pe}`).join(" ");
  return (
    <>
      <Pop at={a} from="left" style={{ left: 40, top: 360, width: 560 }}>
        <div style={{ ...card, padding: "14px 18px" }}>
          <div style={{ fontWeight: 900, fontSize: 30, color: GOLD, letterSpacing: 1 }}>AUCUNE CATÉGORIE ÉPUISÉE</div>
          {CATS.map((c, i) => {
            const p = interpolate(f, [six + i * 6, six + i * 6 + 8], [0, 1], clamp);
            return (
              <div key={c.name} style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 8, opacity: 0.2 + 0.8 * p }}>
                <div style={{ width: 18, height: 18, borderRadius: 4, background: c.c }} />
                <div style={{ fontWeight: 800, fontSize: 26, width: 230 }}>{c.name}</div>
                <div style={{ fontWeight: 900, fontSize: 24, color: "#4CD964" }}>✔ EN VENTE</div>
              </div>
            );
          })}
        </div>
      </Pop>
      <Pop at={e} style={{ left: 40, top: 850, width: 500 }}>
        <div style={{ ...card, padding: "12px 18px", borderColor: "#4CD964" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <div style={{ fontWeight: 900, fontSize: 30, color: "#4CD964", whiteSpace: "nowrap" }}>ÉVOLUTION TRÈS BONNE</div>
          </div>
          <div style={{ fontWeight: 700, fontSize: 22, color: "rgba(255,255,255,0.7)" }}>billetterie ouverte le 8 décembre
          </div>
          <svg viewBox="0 0 540 250" width="100%" height={150}>
            <polyline points={pts} fill="none" stroke="#4CD964" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div style={{ fontSize: 18, color: "rgba(255,255,255,0.45)", textAlign: "right" }}>tendance illustrative</div>
        </div>
      </Pop>
    </>
  );
};

const Compare: React.FC = () => {
  const f = useCurrentFrame();
  const j = useAt("jb", 15);
  const m = useAt("moins", 200);
  const row = (name: string, lo: string, hi: string, c: string, at: number, win: boolean) => {
    const p = interpolate(f, [at, at + 12], [0, 1], clamp);
    return (
      <div style={{ ...card, flex: 1, padding: "14px 10px", textAlign: "center", opacity: p, borderColor: win && f >= m ? GOLD : "rgba(255,255,255,0.25)", borderWidth: 3, borderStyle: "solid", transform: `scale(${win && f >= m ? 1.05 : 1})` }}>
        <div style={{ fontWeight: 900, fontSize: 32, color: c }}>{name}</div>
        <div style={{ fontSize: 22, color: "rgba(255,255,255,0.6)", marginTop: 6 }}>place la moins chère</div>
        <div style={{ fontWeight: 900, fontSize: 48 }}>{lo}</div>
        <div style={{ fontSize: 22, color: "rgba(255,255,255,0.6)", marginTop: 6 }}>place la plus chère</div>
        <div style={{ fontWeight: 900, fontSize: 48 }}>{hi}</div>
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: 360, display: "flex", gap: 20, fontFamily: FONT }}>
      {row("FERRÉ GOLA", "50 €", "146 €", GOLD, 2, true)}
      {row("JB MPIANA", "56,60 €", "201,70 €", "#E8D9C4", j, false)}
    </div>
  );
};

const Classement: React.FC = () => {
  const f = useCurrentFrame();
  const n = useAt("numero", 60);
  const p = useIn(n, 9);
  return (
    <Pop at={4} style={{ left: 0, right: 0, top: 380, display: "flex", justifyContent: "center" }}>
      <div style={{ ...card, padding: "14px 28px", textAlign: "center" }}>
        <div style={{ fontWeight: 800, fontSize: 26, color: "rgba(255,255,255,0.75)" }}>MAR. 8 DÉC. ouverture → MER. 9 DÉC.</div>
        <div style={{ fontWeight: 900, fontSize: 96, color: GOLD, opacity: f >= n ? 1 : 0.15, transform: `scale(${f >= n ? 2 - p : 1})` }}>N°1</div>
        <div style={{ fontWeight: 800, fontSize: 28 }}>Top 10 des meilleures ventes « Musique du monde »</div>
        <div style={{ fontWeight: 900, fontSize: 30, color: GOLD, marginTop: 4 }}>Ticketmaster France</div>
      </div>
    </Pop>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const a = useAt("fosse", 40);
  const b = useAt("diamant", 80);
  const opt = (l: string, s: string, pr: string, c: string, on: boolean) => (
    <div style={{ ...card, width: 440, padding: "14px 16px", textAlign: "center", borderColor: on ? c : "rgba(255,255,255,0.25)", borderWidth: 4, borderStyle: "solid", transform: `scale(${on ? 1.05 : 1})` }}>
      <div style={{ fontWeight: 900, fontSize: 60, color: c, lineHeight: 1 }}>{l}</div>
      <div style={{ fontWeight: 900, fontSize: 34 }}>{s}</div>
      <div style={{ fontWeight: 900, fontSize: 44, color: c }}>{pr}</div>
    </div>
  );
  const pick = f >= b + 20 ? Math.floor((f - b) / 12) % 2 : f >= b ? 1 : 0;
  return (
    <Pop at={a - 6} style={{ left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", gap: 20 }}>
      {opt("A", "FOSSE", "50 €", "#4CC3C8", f >= a && pick === 0)}
      {opt("B", "DIAMANT", "146 €", GOLD, f >= b && pick === 1)}
    </Pop>
  );
};

const ILLUS: Record<string, React.FC> = { hook: Hook, date: DateScene, prix: Prix, vip: Vip, plan: Plan, bilan: Bilan, compare: Compare, classement: Classement, cta: Cta };

const CUES: Cue[] = (() => {
  const sc = (id: string) => TL.find((s) => s.id === id)!;
  const c: Cue[] = CUTS.slice(1).map((x) => ({ at: x.start - 6, name: "whoosh" as const }));
  c.push({ at: keyFrame(sc("hook"), "billetterie"), name: "reveal" });
  c.push({ at: keyFrame(sc("date"), "samedi"), name: "swipe" });
  c.push({ at: keyFrame(sc("date"), "40"), name: "impact" });
  for (const k of ["fosse", "3", "2", "1", "or"]) c.push({ at: keyFrame(sc("prix"), k), name: "tick" });
  c.push({ at: keyFrame(sc("prix"), "diamant"), name: "impact" });
  c.push({ at: keyFrame(sc("vip"), "vip"), name: "reveal" });
  c.push({ at: keyFrame(sc("plan"), "gris"), name: "swipe" });
  c.push({ at: keyFrame(sc("plan"), "vendues"), name: "impact" });
  c.push({ at: keyFrame(sc("bilan"), "six"), name: "tick" });
  c.push({ at: keyFrame(sc("bilan"), "tres"), name: "reveal" });
  c.push({ at: keyFrame(sc("compare"), "moins"), name: "impact" });
  c.push({ at: keyFrame(sc("classement"), "numero"), name: "impact" });
  c.push({ at: keyFrame(sc("cta"), "diamant"), name: "tick" });
  c.push({ at: sc("pub").from, name: "whoosh" });
  c.push({ at: keyFrame(sc("pub"), "googjet"), name: "reveal" });
  for (const k of ["vol", "hotel", "transfert"]) c.push({ at: keyFrame(sc("pub"), k), name: "pop" });
  c.push({ at: keyFrame(sc("pub"), "gratuit"), name: "impact" });
  return c;
})();

// ---------- PUB partenaire Googjet (fin de vidéo) ----------
// Vérifié sur googjet.com (9/12/2026) : comparateur vols (Kiwi.com), hôtels (Booking.com), transferts aéroport,
// location de voiture ; « Gratuit, sans frais cachés : vous réservez directement chez nos partenaires » ;
// compte gratuit 0 € (recherche, voyages sauvegardés, suivi des réservations et des dépenses).
// Googjet ne vend PAS de billets de concert → non affirmé. Mention « PUBLICITÉ » obligatoire.
const PubGoogjet: React.FC = () => {
  const f = useCurrentFrame();
  const g = useAt("googjet", 40);
  const v = useAt("vol", 90);
  const h = useAt("hotel", 130);
  const t = useAt("transfert", 170);
  const z = useAt("gratuit", 230);
  const l = useAt("lien", 290);
  const fade = interpolate(f, [0, 10], [0, 1], clamp);
  const item = (at: number, icon: string, label: string) => {
    const p = interpolate(f, [at, at + 10], [0, 1], clamp);
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 18, opacity: p, transform: `translateX(${(1 - p) * 60}px)` }}>
        <div style={{ width: 84, height: 84, borderRadius: 20, background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 50 }}>{icon}</div>
        <div style={{ fontWeight: 900, fontSize: 44 }}>{label}</div>
      </div>
    );
  };
  const gp = useIn(g, 11);
  const zp = useIn(z, 9);
  const lp = interpolate(f, [l, l + 10], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 35%, #12355E 0%, #081a30 55%, #050b14 100%)`, opacity: fade, fontFamily: FONT, color: "white" }}>
      <div style={{ position: "absolute", left: 60, top: 320, background: "#FFFFFF", color: "#081a30", fontWeight: 900, fontSize: 26, padding: "6px 16px", borderRadius: 8, letterSpacing: 2 }}>PUBLICITÉ · PARTENAIRE</div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 400, textAlign: "center" }}>
        <div style={{ fontWeight: 800, fontSize: 40, color: "rgba(255,255,255,0.85)" }}>Tu viens au concert ? ✈️</div>
        <div style={{ fontWeight: 900, fontSize: 130, letterSpacing: -2, marginTop: 6, opacity: gp, transform: `scale(${0.7 + 0.3 * gp})`, background: "linear-gradient(90deg,#5FB3FF,#FFFFFF)", WebkitBackgroundClip: "text", color: "transparent" }}>Googjet</div>
      </div>
      <div style={{ position: "absolute", left: 150, top: 700 }}>
        {item(v, "✈️", "Compare ton vol")}
        {item(h, "🏨", "Trouve ton hôtel")}
        {item(t, "🚖", "Réserve ton transfert")}
      </div>
      {f >= z && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1110, display: "flex", justifyContent: "center", opacity: zp, transform: `scale(${1.3 - 0.3 * zp})` }}>
          <div style={{ background: "#4CD964", color: "#04210c", fontWeight: 900, fontSize: 40, padding: "10px 26px", borderRadius: 999 }}>0 € · sans frais cachés</div>
        </div>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1240, textAlign: "center", opacity: lp }}>
        <div style={{ display: "inline-block", background: "#FFFFFF", color: "#081a30", fontWeight: 900, fontSize: 44, padding: "14px 34px", borderRadius: 16, transform: `scale(${1 + 0.05 * Math.sin((f - l) / 4)})` }}>googjet.com · lien en bio 👆</div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 1360, textAlign: "center", fontSize: 22, color: "rgba(255,255,255,0.55)" }}>Réservation chez les partenaires de Googjet · liens affiliés</div>
    </AbsoluteFill>
  );
};

export const FerreBillet: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#0B0706" }}>
      <Camera cuts={CUTS} voice={voice} tl={TL} outfit="blazer" />
      {voice.audio && <Html5Audio src={staticFile(voice.audio)} />}
      <Sfx cues={CUES} />
      {TL.map((s) => {
        const Ill = ILLUS[s.id];
        if (s.id === "pub") return null;
        return (
          <Sequence key={s.id} from={s.from} durationInFrames={s.frames} layout="none">
            <WordsCtx.Provider value={s.words}>
              <AbsoluteFill>
                {Ill && <Ill />}
                <Captions />
              </AbsoluteFill>
            </WordsCtx.Provider>
          </Sequence>
        );
      })}
      <div style={{ position: "absolute", left: 420, top: 312, fontFamily: FONT, fontWeight: 800, fontSize: 26, color: "white", background: RED, padding: "6px 16px", borderRadius: 8, opacity: interpolate(f, [5, 12, 120, 135], [0, 1, 1, 0], clamp) }}>
        ANALYSE BILLETTERIE
      </div>
      <Brand />
      <EndCard total={FERRE_BILLET_FRAMES} from={TL.find((x) => x.id === "outro")!.from} sources="" />
      {(() => {
        const p = TL.find((x) => x.id === "pub")!;
        return (
          <Sequence from={p.from} durationInFrames={p.frames} layout="none">
            <WordsCtx.Provider value={p.words}>
              <AbsoluteFill>
                <PubGoogjet />
                <Captions top={1460} />
              </AbsoluteFill>
            </WordsCtx.Provider>
          </Sequence>
        );
      })()}
    </AbsoluteFill>
  );
};
