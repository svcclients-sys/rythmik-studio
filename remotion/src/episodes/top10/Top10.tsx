import React from "react";
import { AbsoluteFill, Html5Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";
import { Brand, Captions, Cue, EndCard, FONT, GOLD, RED, Scene, Sfx, Voice, WordsCtx, buildTimeline, keyFrame, totalFrames, useAt, useIn } from "../../studio/engine";
import { Camera, Pop, Shot, card, makeCuts } from "../../studio/kit";

// Rythmik Hits — « JB Mpiana et Ferré Gola dans le Top 10 Ticketmaster France » (≈ 85 s)
// Sources (description / 1er commentaire, PAS à l'écran, à la demande de l'utilisateur) :
//  - classement 9/12/2026 (Ferré Gola 1er, JB Mpiana 10e, « Musique du monde ») : Strong2kin Moov (post fourni) ;
//    Mbote : JB Mpiana déjà en tête de cette catégorie en novembre.
//  - Ferré Gola, sam. 27/03/2027, Plenitude Arena (ex-Paris La Défense Arena), billetterie mardi 8/12 10 h ;
//    concert d'avril 2025 dans la même salle annulé (raison non publiée) : Sortiraparis (maj 3/12/2026).
//  - JB Mpiana, sam. 4/12/2027, Plenitude Arena, 56,60 € à 201,70 € ; Accor Arena 14/11 à guichets fermés : Defense-92 (17/11/2026) ;
//    « plus de 20 000 spectateurs », « après 25 ans d'absence » : La Prospérité via AllAfrica (16/11/2026).
//  - Wenge Musica, séparation 1997, Wenge BCBG : Defense-92 ; Ferré Gola à Wenge Musica Maison Mère (Werrason) : Sortiraparis.
// Images : vignettes des clips officiels (oEmbed vérifié) — FerreGolaVEVO « Marathon » ; chaîne JB Mpiana « Je ne te calcule pas ».

const voice = VOICE as Voice;
export const TL: Scene[] = buildTimeline(SCRIPT, voice);
export const TOP10_FRAMES = totalFrames(TL);

const SHOTS: Record<string, Shot[]> = {
  hook: [{ zone: "screen", size: "medium", pos: "center", expr: "surprised", pose: "open" }],
  classement: [{ zone: "console", size: "medium", pos: "right", expr: "serious", pose: "explain", yaw: -0.35, look: -1, light: "cool" }],
  padre: [
    { zone: "screen", size: "medium", pos: "right", expr: "warm", pose: "point", yaw: -0.3, look: -1 },
    { key: "billetterie", zone: "screen", size: "medium", pos: "right", expr: "surprised", pose: "count", yaw: -0.2, look: -0.6 },
  ],
  revanche: [{ zone: "vinyl", size: "close", pos: "center", expr: "serious", pose: "lean" }],
  cheri: [{ zone: "vinyl", size: "medium", pos: "left", expr: "smile", pose: "point", yaw: 0.3, look: 1 }],
  bercy: [{ zone: "vinyl", size: "medium", pos: "left", expr: "warm", pose: "open", yaw: 0.25, look: 0.8 }],
  racines: [
    { zone: "console", size: "wide", pos: "center", expr: "thinking", pose: "explain", light: "cool" },
    { key: "bcbg", zone: "console", size: "wide", pos: "center", expr: "serious", pose: "explain", light: "cool" },
  ],
  duel: [{ zone: "screen", size: "medium", pos: "center", expr: "smile", pose: "open" }],
  cta: [{ zone: "screen", size: "close", pos: "center", expr: "smile", pose: "ask" }],
};
const CUTS = makeCuts(TL, SHOTS, TOP10_FRAMES);

const FERRE = staticFile("top10/ferre.jpg");
const JB = staticFile("top10/jb.jpg");

const Photo: React.FC<{ src: string; name: string; nick: string; w: number; tint?: string }> = ({ src, name, nick, w, tint = GOLD }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ ...card, width: w, padding: 10, borderColor: tint, borderWidth: 2.5, borderStyle: "solid" }}>
      <div style={{ width: w - 20, height: (w - 20) * 0.94, overflow: "hidden", borderRadius: 14 }}>
        <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.04 + 0.04 * Math.sin(f / 40)})` }} />
      </div>
      <div style={{ textAlign: "center", marginTop: 8, fontWeight: 900, fontSize: w > 380 ? 38 : 32 }}>{name}</div>
      <div style={{ textAlign: "center", fontWeight: 700, fontSize: 24, color: tint }}>« {nick} »</div>
    </div>
  );
};

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const t = useAt("top", 20);
  const n1 = useAt("numero", 70);
  const p = useIn(n1, 10);
  return (
    <>
      <Pop at={3} from="left" style={{ left: 40, top: 360 }}><Photo src={FERRE} name="Ferré Gola" nick="le Padre" w={330} /></Pop>
      <Pop at={8} from="right" style={{ right: 40, top: 360 }}><Photo src={JB} name="JB Mpiana" nick="Papa Chéri" w={330} tint="#E8D9C4" /></Pop>
      <Pop at={t} style={{ left: 0, right: 0, top: 480, display: "flex", justifyContent: "center" }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 64, color: "#0B0706", background: GOLD, borderRadius: 999, width: 150, height: 150, display: "flex", alignItems: "center", justifyContent: "center", lineHeight: 0.95, textAlign: "center", boxShadow: "0 0 50px rgba(242,193,78,0.6)", transform: `rotate(${Math.sin(f / 9) * 4}deg)` }}>
          <div>TOP<br />10</div>
        </div>
      </Pop>
      {f >= n1 && (
        <div style={{ position: "absolute", left: 40, top: 316, fontFamily: FONT, fontWeight: 900, fontSize: 40, color: "#0B0706", background: GOLD, padding: "4px 18px", borderRadius: 10, opacity: p, transform: `scale(${2 - p})` }}>N°1</div>
      )}
    </>
  );
};

// classement stylisé : seules les 2 positions vérifiées sont nommées
const Classement: React.FC = () => {
  const f = useCurrentFrame();
  const a1 = useAt("premier", 90);
  const a10 = useAt("dixieme", 160);
  const rows = Array.from({ length: 10 }, (_, i) => i + 1);
  return (
    <Pop at={4} from="left" style={{ left: 40, top: 360, width: 560 }}>
      <div style={{ ...card, padding: "16px 18px" }}>
        <div style={{ color: GOLD, fontWeight: 900, fontSize: 26, letterSpacing: 2 }}>TOP VENTES · MUSIQUE DU MONDE</div>
        <div style={{ fontSize: 22, color: "rgba(255,255,255,0.6)", marginBottom: 8 }}>Billetterie France · mercredi 9 décembre</div>
        {rows.map((r) => {
          const named = r === 1 ? "Ferré Gola" : r === 10 ? "JB Mpiana" : null;
          const on = (r === 1 && f >= a1) || (r === 10 && f >= a10);
          const k = r === 1 ? a1 : a10;
          const pulse = on ? 1 + 0.04 * Math.max(0, Math.sin((f - k) / 3)) * interpolate(f - k, [0, 30], [1, 0], { extrapolateRight: "clamp" }) : 1;
          return (
            <div key={r} style={{ display: "flex", alignItems: "center", gap: 12, height: named ? 50 : 30, marginTop: 4, borderRadius: 10, padding: "0 10px",
              background: on ? (r === 1 ? GOLD : "rgba(232,217,196,0.92)") : "rgba(255,255,255,0.06)", color: on ? "#0B0706" : "white", transform: `scale(${pulse})` }}>
              <div style={{ width: 44, fontWeight: 900, fontSize: named ? 30 : 20 }}>{r}</div>
              {named ? <div style={{ fontWeight: 900, fontSize: 30, opacity: on ? 1 : 0.35 }}>{named}</div> : <div style={{ height: 8, width: 160 + ((r * 53) % 140), borderRadius: 4, background: "rgba(255,255,255,0.14)" }} />}
            </div>
          );
        })}
      </div>
    </Pop>
  );
};

const DateCard: React.FC<{ day: string; date: string; sub: string; tint?: string }> = ({ day, date, sub, tint = GOLD }) => (
  <div style={{ ...card, padding: "12px 18px", textAlign: "center", borderColor: tint }}>
    <div style={{ fontWeight: 800, fontSize: 26, color: tint, letterSpacing: 2 }}>{day}</div>
    <div style={{ fontWeight: 900, fontSize: 48 }}>{date}</div>
    <div style={{ fontWeight: 700, fontSize: 24, color: "rgba(255,255,255,0.75)" }}>{sub}</div>
  </div>
);

const Padre: React.FC = () => {
  const f = useCurrentFrame();
  const d = useAt("samedi", 20);
  const ar = useAt("plenitude", 60);
  const eu = useAt("plus", 110);
  const b = useAt("billetterie", 170);
  const t = useAt("tete", 230);
  const showA = f < b - 4;
  return (
    <>
      <Pop at={2} from="left" style={{ left: 40, top: 360 }}><Photo src={FERRE} name="Ferré Gola" nick="le Padre" w={300} /></Pop>
      {showA && <Pop at={d} from="left" style={{ left: 360, top: 370, width: 300 }}><DateCard day="SAMEDI" date="27 MARS" sub="2027" /></Pop>}
      {showA && (
        <Pop at={ar} style={{ left: 40, top: 790, width: 520 }}>
          <div style={{ ...card, padding: "12px 18px" }}>
            <div style={{ fontWeight: 900, fontSize: 36 }}>PLENITUDE ARENA</div>
            <div style={{ fontSize: 22, color: "rgba(255,255,255,0.65)" }}>ex-Paris La Défense Arena · Nanterre</div>
            {f >= eu && <div style={{ marginTop: 6, fontWeight: 800, fontSize: 26, color: GOLD, opacity: useInLocal(f, eu) }}>🏟️ la plus grande salle couverte d'Europe</div>}
          </div>
        </Pop>
      )}
      {!showA && (
        <Pop at={b} from="left" style={{ left: 40, top: 790, width: 640 }}>
          <div style={{ ...card, padding: "14px 18px" }}>
            {[
              { k: b, l: "MAR. 8 DÉC. · 10 h", r: "ouverture billetterie", c: "white" },
              { k: t, l: "MER. 9 DÉC.", r: "N°1 des ventes", c: GOLD },
            ].map((x, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, marginTop: i ? 12 : 0, opacity: f >= x.k ? 1 : 0.15 }}>
                <div style={{ width: 22, height: 22, borderRadius: 11, background: x.c, boxShadow: f >= x.k ? `0 0 18px ${x.c}` : "none" }} />
                <div style={{ fontWeight: 900, fontSize: 27, width: 300, whiteSpace: "nowrap" }}>{x.l}</div>
                <div style={{ fontWeight: 700, fontSize: 25, color: x.c }}>{x.r}</div>
              </div>
            ))}
          </div>
        </Pop>
      )}
    </>
  );
};
const useInLocal = (f: number, at: number) => interpolate(f, [at, at + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

const Revanche: React.FC = () => {
  const f = useCurrentFrame();
  const a = useAt("avril", 30);
  const x = useAt("annule", 120);
  const s = useIn(x, 9);
  return (
    <Pop at={a} style={{ left: 0, right: 0, top: 380, display: "flex", justifyContent: "center" }}>
      <div style={{ ...card, padding: "16px 30px", textAlign: "center", position: "relative", width: 560 }}>
        <div style={{ fontWeight: 800, fontSize: 26, color: GOLD, letterSpacing: 2 }}>AVRIL 2025 · MÊME SALLE</div>
        <div style={{ fontWeight: 900, fontSize: 40, marginTop: 4, textDecoration: f >= x ? "line-through" : "none", textDecorationColor: RED }}>Ferré Gola en concert</div>
        <div style={{ position: "absolute", right: -20, top: 64, border: `6px solid ${RED}`, color: RED, fontWeight: 900, fontSize: 50, padding: "0 14px", borderRadius: 10, opacity: s, transform: `rotate(-12deg) scale(${2 - s})`, background: "rgba(0,0,0,0.45)" }}>ANNULÉ</div>
      </div>
    </Pop>
  );
};

const Cheri: React.FC = () => {
  const f = useCurrentFrame();
  const d = useAt("samedi", 30);
  const p = useAt("billets", 140);
  const k = interpolate(f, [p, p + 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Pop at={2} from="right" style={{ right: 40, top: 360 }}><Photo src={JB} name="JB Mpiana" nick="Papa Chéri" w={300} tint="#E8D9C4" /></Pop>
      <Pop at={d} from="right" style={{ right: 360, top: 370, width: 300 }}><DateCard day="SAMEDI" date="4 DÉC." sub="2027 · Plenitude Arena" tint="#E8D9C4" /></Pop>
      <Pop at={p} style={{ right: 40, top: 790, width: 560 }}>
        <div style={{ ...card, padding: "12px 18px", textAlign: "center" }}>
          <div style={{ fontWeight: 800, fontSize: 24, color: "rgba(255,255,255,0.7)", letterSpacing: 2 }}>PRIX DES BILLETS</div>
          <div style={{ fontWeight: 900, fontSize: 52, color: GOLD }}>
            56,60 € → {(56.6 + (201.7 - 56.6) * k).toFixed(2).replace(".", ",")} €
          </div>
        </div>
      </Pop>
    </>
  );
};

const Bercy: React.FC = () => {
  const f = useCurrentFrame();
  const a = useAt("accor", 15);
  const g = useAt("guichets", 50);
  const v = useAt("vingt", 110);
  const y = useAt("ans", 190);
  const s = useIn(g, 9);
  const n = Math.round(interpolate(f, [v, v + 20], [0, 20000], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })).toLocaleString("fr-FR").replace(/[  ]/g, " ");
  return (
    <>
      <Pop at={a} from="right" style={{ right: 40, top: 370, width: 520 }}>
        <div style={{ ...card, padding: "16px 20px", textAlign: "center", position: "relative" }}>
          <div style={{ color: GOLD, fontWeight: 800, fontSize: 26, letterSpacing: 2 }}>14 NOVEMBRE 2026</div>
          <div style={{ fontWeight: 900, fontSize: 46 }}>ACCOR ARENA</div>
          <div style={{ fontSize: 22, color: "rgba(255,255,255,0.65)" }}>ex-Bercy · Paris</div>
          <div style={{ fontWeight: 900, fontSize: 60, color: GOLD, marginTop: 8, opacity: f >= v ? 1 : 0 }}>+ {n}</div>
          <div style={{ fontSize: 24, opacity: f >= v ? 1 : 0 }}>spectateurs</div>
          <div style={{ position: "absolute", bottom: -74, left: -16, border: `6px solid ${RED}`, color: RED, fontWeight: 900, fontSize: 46, padding: "0 14px", borderRadius: 10, opacity: s, transform: `rotate(-10deg) scale(${2 - s})`, background: "rgba(0,0,0,0.45)" }}>COMPLET</div>
        </div>
      </Pop>
      <Pop at={y} style={{ right: 40, top: 900, width: 520 }}>
        <div style={{ ...card, padding: "10px 18px", textAlign: "center", borderColor: GOLD }}>
          <span style={{ fontWeight: 900, fontSize: 40, color: GOLD }}>25 ans</span>
          <span style={{ fontWeight: 700, fontSize: 28 }}> après son dernier passage</span>
        </div>
      </Pop>
    </>
  );
};

// arbre de la séparation de 1997
const Racines: React.FC = () => {
  const f = useCurrentFrame();
  const w = useAt("wenge", 15);
  const y = useAt("1997", 60);
  const l = useAt("bcbg", 110);
  const r = useAt("maison", 190);
  const split = interpolate(f, [y, y + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const branch = (at: number, left: boolean, title: string, who: string, img: string) => {
    const p = interpolate(f, [at, at + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return (
      <div style={{ position: "absolute", top: 640, [left ? "left" : "right"]: 40, width: 470, opacity: p, transform: `translateY(${(1 - p) * 30}px)` }}>
        <div style={{ ...card, padding: 12, display: "flex", gap: 14, alignItems: "center", borderColor: left ? "#E8D9C4" : GOLD }}>
          <Img src={img} style={{ width: 110, height: 110, objectFit: "cover", borderRadius: 12 }} />
          <div>
            <div style={{ fontWeight: 900, fontSize: 30, color: left ? "#E8D9C4" : GOLD }}>{title}</div>
            <div style={{ fontWeight: 700, fontSize: 24 }}>{who}</div>
          </div>
        </div>
      </div>
    );
  };
  return (
    <>
      <Pop at={w} style={{ left: 0, right: 0, top: 360, display: "flex", justifyContent: "center" }}>
        <div style={{ ...card, padding: "12px 34px", textAlign: "center" }}>
          <div style={{ fontWeight: 900, fontSize: 48, letterSpacing: 2 }}>WENGE MUSICA</div>
          <div style={{ fontWeight: 800, fontSize: 28, color: RED, opacity: split }}>1997 : la séparation</div>
        </div>
      </Pop>
      <svg style={{ position: "absolute", left: 0, top: 0 }} width={1080} height={1920}>
        <path d={`M540 500 L540 ${500 + 60 * split} L${540 - 265 * split} ${560} L${540 - 265 * split} ${560 + 70 * split}`} stroke="#E8D9C4" strokeWidth={6} fill="none" opacity={split} />
        <path d={`M540 ${500 + 60 * split} L${540 + 265 * split} 560 L${540 + 265 * split} ${560 + 70 * split}`} stroke={GOLD} strokeWidth={6} fill="none" opacity={split} />
      </svg>
      {branch(l, true, "WENGE BCBG", "JB Mpiana", JB)}
      {branch(r, false, "MAISON MÈRE", "Werrason · Ferré Gola", FERRE)}
    </>
  );
};

const Duel: React.FC = () => {
  const f = useCurrentFrame();
  const m = useAt("meme", 50);
  const p = useIn(m, 10);
  return (
    <>
      <Pop at={2} from="left" style={{ left: 40, top: 360 }}><Photo src={JB} name="JB Mpiana" nick="Papa Chéri" w={300} tint="#E8D9C4" /></Pop>
      <Pop at={6} from="right" style={{ right: 40, top: 360 }}><Photo src={FERRE} name="Ferré Gola" nick="le Padre" w={300} /></Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 520, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 90, color: RED, textShadow: "0 0 30px rgba(227,18,27,0.7)", transform: `scale(${1 + 0.08 * Math.sin(f / 4)})` }}>VS</div>
      {f >= m && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 790, display: "flex", justifyContent: "center", opacity: p, transform: `translateY(${(1 - p) * 30}px)` }}>
          <div style={{ ...card, padding: "10px 24px", fontWeight: 900, fontSize: 34, color: GOLD }}>MÊME SALLE · MÊME CLASSEMENT</div>
        </div>
      )}
    </>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt("remplira", 8);
  const a = useAt("ferre", 60);
  const b = useAt("jb", 90);
  const opt = (l: string, s: string, img: string, on: boolean, c: string) => (
    <div style={{ ...card, padding: "12px 16px", width: 440, textAlign: "center", borderColor: on ? c : "rgba(255,255,255,0.25)", borderWidth: 4, borderStyle: "solid", transform: `scale(${on ? 1.05 : 1})`, display: "flex", alignItems: "center", gap: 14 }}>
      <Img src={img} style={{ width: 130, height: 130, objectFit: "cover", borderRadius: 14 }} />
      <div style={{ textAlign: "left" }}>
        <div style={{ fontWeight: 900, fontSize: 64, color: c, lineHeight: 1 }}>{l}</div>
        <div style={{ fontWeight: 900, fontSize: 34 }}>{s}</div>
      </div>
    </div>
  );
  const pick = f >= b + 20 ? Math.floor((f - b) / 12) % 2 : f >= b ? 1 : 0;
  return (
    <Pop at={at} style={{ left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", gap: 20 }}>
      {opt("A", "Ferré Gola", FERRE, f >= a && pick === 0, GOLD)}
      {opt("B", "JB Mpiana", JB, f >= b && pick === 1, "#E8D9C4")}
    </Pop>
  );
};

const ILLUS: Record<string, React.FC> = { hook: Hook, classement: Classement, padre: Padre, revanche: Revanche, cheri: Cheri, bercy: Bercy, racines: Racines, duel: Duel, cta: Cta };

const CUES: Cue[] = (() => {
  const sc = (id: string) => TL.find((s) => s.id === id)!;
  const c: Cue[] = CUTS.slice(1).map((x) => ({ at: x.start - 6, name: "whoosh" as const }));
  c.push({ at: keyFrame(sc("hook"), "top"), name: "reveal" });
  c.push({ at: keyFrame(sc("hook"), "numero"), name: "impact" });
  c.push({ at: keyFrame(sc("classement"), "premier"), name: "impact" });
  c.push({ at: keyFrame(sc("classement"), "dixieme"), name: "pop" });
  c.push({ at: keyFrame(sc("padre"), "samedi"), name: "swipe" });
  c.push({ at: keyFrame(sc("padre"), "tete"), name: "reveal" });
  c.push({ at: keyFrame(sc("revanche"), "annule"), name: "impact" });
  c.push({ at: keyFrame(sc("cheri"), "billets"), name: "tick" });
  c.push({ at: keyFrame(sc("bercy"), "guichets"), name: "impact" });
  c.push({ at: keyFrame(sc("racines"), "1997"), name: "swipe" });
  c.push({ at: keyFrame(sc("duel"), "meme"), name: "reveal" });
  c.push({ at: keyFrame(sc("cta"), "jb"), name: "tick" });
  return c;
})();

export const Top10: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#0B0706" }}>
      <Camera cuts={CUTS} voice={voice} tl={TL} outfit="blazer" />
      {voice.audio && <Html5Audio src={staticFile(voice.audio)} />}
      <Sfx cues={CUES} />
      {TL.map((s) => {
        const Ill = ILLUS[s.id];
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
      <div style={{ position: "absolute", left: 420, top: 312, fontFamily: FONT, fontWeight: 800, fontSize: 26, color: "white", background: RED, padding: "6px 16px", borderRadius: 8, opacity: interpolate(f, [5, 12, 120, 135], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
        BILLETTERIE
      </div>
      <Brand />
      <EndCard total={TOP10_FRAMES} from={TL.find((x) => x.id === "outro")!.from} sources="" />
    </AbsoluteFill>
  );
};
