import React from "react";
import { AbsoluteFill, Html5Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";
import { Brand, Captions, Cue, EndCard, FONT, GOLD, RED, Scene, Sfx, Voice, WordsCtx, buildTimeline, keyFrame, totalFrames, useAt, useIn } from "../../studio/engine";
import { Camera, Pop, Shot, card, makeCuts } from "../../studio/kit";

// Rythmik Hits — PROMO « Je n'aime que toi », Fally Ipupa (≈ 70 s)
// Sources (vérifiées le 10/12/2026, non affichées à l'écran) :
// - Instagram @fallyipupa01 (certifié, 6,8 M) : teaser posté le 10/12/2026, « JE N'AIME QUE TOI vidéo clip disponible demain vendredi à 12h »
//   → vendredi 11/12/2026, 12 h (fuseau non précisé). Images = teaser officiel fourni par l'utilisateur (son coupé : pas de musique).
// - Titre : album « XX : Délirium », 18/09/2026 (Deezer, Discogs) ; 2e partie de « XX » (Wikipédia) ;
//   crédits YouTube « Provided to YouTube by Elektra France » : Lead Vocals / Composer, Writer : Fally Ipupa ; ℗ Warner Music France, Label Elektra France.
// - Faux clips : sur YouTube, plusieurs vidéos titrées « Clip Officiel » / « Official Video » avant la sortie ;
//   l'une se décrit « fan-made AI-inspired musical project ». Aucune chaîne nommée.
// - Comptes officiels = liens de sa bio (fally-ipupa.offcall.me) : Instagram @fallyipupa01 (6,8 M), TikTok @fally_ipupa01
//   (certifié, 6,49 M), YouTube @fallyipupa (6,54 M), Facebook FallyIpupaOfficial, X @fallyipupa01.
// - ING Arena Bruxelles 11 + 12/12/2026 : visuel officiel (photo de profil Instagram). Abidjan 24 + 25/12/2026 : légende de son reel du 26/11.

const voice = VOICE as Voice;
export const TL: Scene[] = buildTimeline(SCRIPT, voice);
export const FALLY_JNQT_FRAMES = totalFrames(TL);

const SHOTS: Record<string, Shot[]> = {
  hook: [{ zone: "screen", size: "medium", pos: "right", expr: "surprised", pose: "explain", yaw: -0.3, look: -1 }],
  annonce: [{ zone: "screen", size: "medium", pos: "right", expr: "warm", pose: "point", yaw: -0.3, look: -1 }],
  titre: [{ zone: "vinyl", size: "medium", pos: "left", expr: "smile", pose: "open", yaw: 0.3, look: 1 }],
  faux: [{ zone: "console", size: "medium", pos: "right", expr: "serious", pose: "explain", yaw: -0.35, look: -1, light: "cool" }],
  comptes: [{ zone: "screen", size: "medium", pos: "right", expr: "warm", pose: "count", yaw: -0.3, look: -1 }],
  timing: [{ zone: "vinyl", size: "medium", pos: "right", expr: "smile", pose: "open", yaw: -0.3, look: -1 }],
  cta: [{ zone: "screen", size: "close", pos: "center", expr: "smile", pose: "ask" }],
};
const CUTS = makeCuts(TL, SHOTS, FALLY_JNQT_FRAMES);

const TEASER = staticFile("fally-jnqt/teaser.mp4");
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const FPS = 30;

// Enchaîne des plans du teaser officiel [début, fin] en secondes, en boucle sur la durée de la scène.
const Teaser: React.FC<{ segs: [number, number][]; height: number; label?: boolean }> = ({ segs, height, label = true }) => {
  const f = useCurrentFrame();
  const lens = segs.map(([a, b]) => Math.round((b - a) * FPS));
  const total = lens.reduce((x, y) => x + y, 0);
  const t = f % total;
  let acc = 0;
  let idx = 0;
  for (let i = 0; i < lens.length; i++) {
    if (t < acc + lens[i]) { idx = i; break; }
    acc += lens[i];
  }
  const loop = Math.floor(f / total);
  const from = loop * total + acc;
  const segStart = Math.round(segs[idx][0] * FPS);
  return (
    <div style={{ ...card, padding: 8, borderColor: GOLD }}>
      <div style={{ height, overflow: "hidden", borderRadius: 14, position: "relative", background: "#000" }}>
        <Sequence from={from} durationInFrames={lens[idx]} layout="none" key={`${idx}-${loop}`}>
          <OffthreadVideo src={TEASER} trimBefore={segStart} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </Sequence>
        {label && (
          <div style={{ position: "absolute", left: 12, bottom: 12, background: "rgba(0,0,0,0.6)", color: "white", fontFamily: FONT, fontWeight: 800, fontSize: 20, padding: "4px 10px", borderRadius: 8 }}>
            teaser officiel
          </div>
        )}
      </div>
    </div>
  );
};

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const m = useAt("midi", 50);
  const p = useIn(m, 10);
  return (
    <>
      <Pop at={1} from="left" style={{ left: 40, top: 350, width: 520 }}>
        <Teaser segs={[[20.6, 24.3]]} height={860} />
      </Pop>
      {f >= m && (
        <div style={{ position: "absolute", left: 590, top: 420, fontFamily: FONT, opacity: p, transform: `scale(${1.5 - 0.5 * p})`, transformOrigin: "left center" }}>
          <div style={{ ...card, padding: "14px 20px", textAlign: "center", borderColor: GOLD, borderWidth: 3, borderStyle: "solid" }}>
            <div style={{ fontWeight: 800, fontSize: 30, color: GOLD, letterSpacing: 3 }}>VENDREDI</div>
            <div style={{ fontWeight: 900, fontSize: 70, lineHeight: 1 }}>11 DÉC.</div>
            <div style={{ fontWeight: 900, fontSize: 64, color: GOLD, lineHeight: 1.1 }}>12 H</div>
          </div>
        </div>
      )}
    </>
  );
};

const Annonce: React.FC = () => {
  const f = useCurrentFrame();
  const ig = useAt("instagram", 30);
  const tags = [
    { k: "desert", t: "🏜️ désert" },
    { k: "cactus", t: "🌵 cactus" },
    { k: "voiture", t: "🚗 voiture ancienne" },
    { k: "moto", t: "🏍️ moto chromée" },
  ].map((x, i) => ({ ...x, at: useAt(x.k, 90 + i * 20) }));
  return (
    <>
      <Pop at={1} from="left" style={{ left: 40, top: 350, width: 520 }}>
        <Teaser segs={[[3.8, 5.7], [5.8, 7.25], [7.3, 8.6], [0.1, 1.85]]} height={860} />
      </Pop>
      <Pop at={ig} from="right" style={{ left: 590, top: 380, width: 450 }}>
        <div style={{ ...card, padding: "12px 16px", display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 64, height: 64, borderRadius: 18, background: "linear-gradient(45deg,#F9CE34,#EE2A7B,#6228D7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36 }}>📸</div>
          <div>
            <div style={{ fontWeight: 900, fontSize: 30 }}>@fallyipupa01 <span style={{ color: "#3897F0" }}>✔</span></div>
            <div style={{ fontWeight: 700, fontSize: 22, color: "rgba(255,255,255,0.7)" }}>compte officiel · 10 déc.</div>
          </div>
        </div>
      </Pop>
      {tags.map((x, i) => {
        const p = interpolate(f, [x.at, x.at + 8], [0, 1], clamp);
        return (
          <div key={x.k} style={{ position: "absolute", left: 600 + (i % 2) * 20, top: 540 + i * 82, fontFamily: FONT, fontWeight: 900, fontSize: 34, color: "white", background: "rgba(20,14,10,0.85)", border: `2px solid ${GOLD}`, padding: "8px 18px", borderRadius: 999, opacity: p, transform: `translateX(${(1 - p) * 50}px)` }}>
            {x.t}
          </div>
        );
      })}
    </>
  );
};

const Titre: React.FC = () => {
  const f = useCurrentFrame();
  const d = useAt("delirium", 60);
  const s = useAt("18", 130);
  const e = useAt("ecrite", 200);
  const row = (at: number, children: React.ReactNode) => {
    const p = interpolate(f, [at, at + 10], [0, 1], clamp);
    return <div style={{ opacity: p, transform: `translateY(${(1 - p) * 20}px)`, marginTop: 12 }}>{children}</div>;
  };
  return (
    <>
      <Pop at={2} from="right" style={{ right: 40, top: 350, width: 540 }}>
        <Teaser segs={[[18.5, 20.6]]} height={420} />
      </Pop>
      <Pop at={d} from="right" style={{ right: 40, top: 820, width: 540 }}>
        <div style={{ ...card, padding: "16px 20px", background: "linear-gradient(160deg, rgba(70,45,20,0.94), rgba(18,12,9,0.94))" }}>
          <div style={{ fontWeight: 800, fontSize: 24, color: "rgba(255,255,255,0.7)", letterSpacing: 2 }}>ALBUM</div>
          <div style={{ fontWeight: 900, fontSize: 58, color: GOLD, lineHeight: 1.05 }}>XX : DÉLIRIUM</div>
          <div style={{ fontWeight: 700, fontSize: 24, color: "rgba(255,255,255,0.75)" }}>2e partie de l'album « XX »</div>
          {row(s, <div style={{ fontWeight: 900, fontSize: 34 }}>📅 sorti le 18 sept. 2026</div>)}
          {row(e, <div style={{ fontWeight: 800, fontSize: 28 }}>✍️ écrit & composé par <span style={{ color: GOLD }}>Fally Ipupa</span></div>)}
        </div>
      </Pop>
    </>
  );
};

const Faux: React.FC = () => {
  const f = useCurrentFrame();
  const y = useAt("youtube", 20);
  const m = useAt("montages", 110);
  const ia = useAt("lia", 170);
  const v = useAt("vrai", 260);
  const stamp = useIn(m, 9);
  const vp = useIn(v, 10);
  const fake = (t: string, at: number, tilt: number) => {
    const p = interpolate(f, [at, at + 10], [0, 1], clamp);
    return (
      <div style={{ ...card, padding: 10, display: "flex", gap: 12, alignItems: "center", opacity: p, transform: `rotate(${tilt}deg) translateX(${(1 - p) * -40}px)`, marginTop: 14 }}>
        <div style={{ width: 150, height: 84, borderRadius: 8, background: "linear-gradient(135deg,#3a3a3a,#1a1a1a)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 44, height: 30, background: "#FF0000", borderRadius: 8, color: "white", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>▶</div>
        </div>
        <div style={{ fontWeight: 800, fontSize: 24, lineHeight: 1.2 }}>{t}</div>
      </div>
    );
  };
  return (
    <>
      <div style={{ position: "absolute", left: 40, top: 360, width: 560, fontFamily: FONT, color: "white" }}>
        {f >= y && <div style={{ fontWeight: 900, fontSize: 36, color: GOLD }}>⚠️ SUR YOUTUBE…</div>}
        <div style={{ position: "relative" }}>
          {fake("Je n'aime que toi (Clip Officiel)", y + 8, -1.5)}
          {fake("Je n'aime que toi | Official Video", y + 26, 1)}
          {fake("… (Clip Officiel) ❤️", y + 44, -0.8)}
          {f >= m && (
            <div style={{ position: "absolute", left: 120, top: 120, fontWeight: 900, fontSize: 64, color: RED, border: `6px solid ${RED}`, padding: "2px 18px", borderRadius: 12, transform: `rotate(-12deg) scale(${1.8 - 0.8 * stamp})`, opacity: stamp, background: "rgba(0,0,0,0.55)" }}>
              PAS LE VRAI
            </div>
          )}
        </div>
        {f >= ia && <div style={{ marginTop: 22, display: "inline-block", background: "#2A1A50", border: "2px solid #9B7BFF", fontWeight: 900, fontSize: 30, padding: "8px 18px", borderRadius: 999 }}>🤖 l'une est faite avec l'IA</div>}
      </div>
      {f >= v && (
        <div style={{ position: "absolute", left: 40, top: 1110, width: 560, fontFamily: FONT, opacity: vp, transform: `scale(${1.3 - 0.3 * vp})`, transformOrigin: "left center" }}>
          <div style={{ background: "#4CD964", color: "#04210c", fontWeight: 900, fontSize: 38, padding: "12px 22px", borderRadius: 14, textAlign: "center" }}>✅ LE VRAI : DEMAIN 12 H</div>
        </div>
      )}
    </>
  );
};

const PLATFORMS = [
  { k: "instagram", name: "INSTAGRAM", handle: "@fallyipupa01", n: 6.8, bg: "linear-gradient(45deg,#F9CE34,#EE2A7B,#6228D7)", icon: "📸", pre: "" },
  { k: "tiktok", name: "TIKTOK", handle: "@fally_ipupa01", n: 6.5, bg: "linear-gradient(45deg,#25F4EE,#000000 50%,#FE2C55)", icon: "🎵", pre: "≈ " },
  { k: "youtube", name: "YOUTUBE", handle: "@fallyipupa", n: 6.5, bg: "#FF0000", icon: "▶️", pre: "" },
];

const Comptes: React.FC = () => {
  const f = useCurrentFrame();
  const o = useAt("officiels", 40);
  const ats = PLATFORMS.map((p, i) => useAt(p.k, 100 + i * 60));
  return (
    <div style={{ position: "absolute", left: 40, top: 360, width: 580, fontFamily: FONT, color: "white" }}>
      {f >= o && <div style={{ fontWeight: 900, fontSize: 36, color: GOLD }}>✔ LES COMPTES OFFICIELS</div>}
      {f >= o && <div style={{ fontWeight: 700, fontSize: 22, color: "rgba(255,255,255,0.65)" }}>ceux qui sont dans le lien de sa bio</div>}
      {PLATFORMS.map((p, i) => {
        const at = ats[i];
        const a = interpolate(f, [at, at + 10], [0, 1], clamp);
        const n = interpolate(f, [at, at + 24], [0, p.n], clamp);
        const hot = f >= at && f < at + 30;
        return (
          <div key={p.k} style={{ ...card, marginTop: 16, padding: "12px 14px", display: "flex", alignItems: "center", gap: 14, opacity: 0.15 + 0.85 * a, borderColor: hot ? GOLD : "rgba(255,255,255,0.2)", borderWidth: 3, borderStyle: "solid", transform: `scale(${hot ? 1.04 : 1})` }}>
            <div style={{ width: 76, height: 76, borderRadius: 20, background: p.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, flexShrink: 0 }}>{p.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 800, fontSize: 20, color: "rgba(255,255,255,0.6)", letterSpacing: 2 }}>{p.name}</div>
              <div style={{ fontWeight: 900, fontSize: 32 }}>{p.handle}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontWeight: 900, fontSize: 40, color: GOLD }}>{p.pre}{n.toFixed(1).replace(".", ",")} M</div>
              <div style={{ fontWeight: 700, fontSize: 18, color: "rgba(255,255,255,0.6)" }}>abonnés</div>
            </div>
          </div>
        );
      })}
      {f >= ats[1] && <div style={{ marginTop: 14, fontWeight: 800, fontSize: 24, color: "#25F4EE" }}>TikTok : vérifie le tiret bas « _ » et le badge ✔</div>}
    </div>
  );
};

const Timing: React.FC = () => {
  const f = useCurrentFrame();
  const v = useAt("vendredi", 30);
  const b = useAt("bruxelles", 90);
  const a = useAt("abidjan", 220);
  const ticket = (at: number, top: number, color: string, flag: string, dates: string, place: string, sub: string) => {
    const p = interpolate(f, [at, at + 10], [0, 1], clamp);
    return (
      <div style={{ position: "absolute", left: 40, top, width: 580, opacity: p, transform: `translateX(${(1 - p) * -60}px)`, fontFamily: FONT, color: "white" }}>
        <div style={{ display: "flex", borderRadius: 16, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,0.5)" }}>
          <div style={{ width: 130, background: color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64 }}>{flag}</div>
          <div style={{ flex: 1, background: "rgba(18,12,9,0.94)", padding: "12px 18px", borderLeft: "4px dashed rgba(255,255,255,0.3)" }}>
            <div style={{ fontWeight: 900, fontSize: 44, color: GOLD, lineHeight: 1.05 }}>{dates}</div>
            <div style={{ fontWeight: 900, fontSize: 32 }}>{place}</div>
            <div style={{ fontWeight: 700, fontSize: 22, color: "rgba(255,255,255,0.65)" }}>{sub}</div>
          </div>
        </div>
      </div>
    );
  };
  const vp = useIn(v, 9);
  return (
    <>
      {f >= v && (
        <div style={{ position: "absolute", left: 40, top: 370, fontFamily: FONT, opacity: vp }}>
          <div style={{ background: RED, color: "white", fontWeight: 900, fontSize: 34, padding: "10px 20px", borderRadius: 12 }}>🎬 CLIP : VEN. 11 DÉC. · 12 H</div>
        </div>
      )}
      {ticket(b, 490, "#1B1B1B", "🇧🇪", "11 + 12 DÉC.", "ING ARENA · BRUXELLES", "le jour même de la sortie du clip")}
      {ticket(a, 760, "#F77F00", "🇨🇮", "24 + 25 DÉC.", "ABIDJAN", "rendez-vous annoncé par Fally")}
    </>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const a = useAt("belle", 50);
  const b = useAt("vrai", 90);
  const opt = (l: string, s: string, icon: string, c: string, on: boolean) => (
    <div style={{ ...card, width: 440, padding: "14px 16px", textAlign: "center", borderColor: on ? c : "rgba(255,255,255,0.25)", borderWidth: 4, borderStyle: "solid", transform: `scale(${on ? 1.05 : 1})` }}>
      <div style={{ fontWeight: 900, fontSize: 60, color: c, lineHeight: 1 }}>{l}</div>
      <div style={{ fontSize: 56 }}>{icon}</div>
      <div style={{ fontWeight: 900, fontSize: 32 }}>{s}</div>
    </div>
  );
  const pick = f >= b + 20 ? Math.floor((f - b) / 12) % 2 : f >= b ? 1 : 0;
  return (
    <Pop at={3} style={{ left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", gap: 20 }}>
      {opt("A", "UNE BELLE HISTOIRE D'AMOUR", "❤️", "#FF5A7A", f >= a && pick === 0)}
      {opt("B", "UN VRAI FILM DE CINÉMA", "🎬", GOLD, f >= b && pick === 1)}
    </Pop>
  );
};

const ILLUS: Record<string, React.FC> = { hook: Hook, annonce: Annonce, titre: Titre, faux: Faux, comptes: Comptes, timing: Timing, cta: Cta };

const CUES: Cue[] = (() => {
  const sc = (id: string) => TL.find((s) => s.id === id)!;
  const c: Cue[] = CUTS.slice(1).map((x) => ({ at: x.start - 6, name: "whoosh" as const }));
  c.push({ at: 2, name: "reveal" });
  c.push({ at: keyFrame(sc("hook"), "midi"), name: "impact" });
  c.push({ at: keyFrame(sc("annonce"), "instagram"), name: "swipe" });
  for (const k of ["desert", "cactus", "voiture", "moto"]) c.push({ at: keyFrame(sc("annonce"), k), name: "pop" });
  c.push({ at: keyFrame(sc("titre"), "delirium"), name: "disc" });
  c.push({ at: keyFrame(sc("titre"), "18"), name: "tick" });
  c.push({ at: keyFrame(sc("faux"), "montages"), name: "impact" });
  c.push({ at: keyFrame(sc("faux"), "lia"), name: "pop" });
  c.push({ at: keyFrame(sc("faux"), "vrai"), name: "reveal" });
  for (const k of ["instagram", "tiktok", "youtube"]) c.push({ at: keyFrame(sc("comptes"), k), name: "tick" });
  c.push({ at: keyFrame(sc("timing"), "bruxelles"), name: "swipe" });
  c.push({ at: keyFrame(sc("timing"), "abidjan"), name: "swipe" });
  c.push({ at: keyFrame(sc("cta"), "vrai"), name: "tick" });
  return c;
})();

export const FallyJnqt: React.FC = () => {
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
      <div style={{ position: "absolute", left: 420, top: 312, fontFamily: FONT, fontWeight: 800, fontSize: 26, color: "white", background: RED, padding: "6px 16px", borderRadius: 8, opacity: interpolate(f, [5, 12, 120, 135], [0, 1, 1, 0], clamp) }}>
        NOUVEAU CLIP
      </div>
      <Brand />
      <EndCard total={FALLY_JNQT_FRAMES} from={TL.find((x) => x.id === "outro")!.from} sources="" />
    </AbsoluteFill>
  );
};
