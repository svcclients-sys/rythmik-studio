import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";
import { Brand, Captions, Cue, EndCard, FONT, GOLD, RED, Scene, Sfx, Voice, WordsCtx, buildTimeline, keyFrame, totalFrames, useAt, useIn } from "../../studio/engine";
import { Camera, Pop, Shot, card, makeCuts } from "../../studio/kit";

// Rythmik Hits — COULISSES « Fally Ipupa va-t-il remplir l'ING Arena ? » (30 s)
// Sources : ing.arena.brussels (11 et 12/12/2026, le 12 = 20 ans de carrière, Greenhouse Talent) ;
// mbote.cd 151060 / 151191 + opinion-info.cd 16/12/2023 (sold-out 2023, plus de 15 000 spectateurs) ;
// mbote.cd 209390 (Black Friday −25 % du 23 au 29/11) ; mbote.cd 210006 (« à 7 jours… les billets peinent à partir »).
// NON affirmé : venue de l'artiste à Bruxelles pour la promo (aucune source trouvée).

const voice = VOICE as Voice;
export const TL: Scene[] = buildTimeline(SCRIPT, voice);
export const FALLY_ING_FRAMES = totalFrames(TL);

const SHOTS: Record<string, Shot[]> = {
  hook: [{ zone: "screen", size: "close", pos: "center", expr: "thinking", pose: "ask" }],
  y2023: [{ zone: "vinyl", size: "medium", pos: "left", expr: "smile", pose: "open", yaw: 0.25, look: 0.6 }],
  y2026: [
    { zone: "console", size: "wide", pos: "right", expr: "serious", pose: "explain", yaw: -0.4, look: -1, light: "cool" },
    { key: "mbote", zone: "console", size: "medium", pos: "right", expr: "surprised", pose: "lean", light: "cool" },
  ],
  promo: [
    { zone: "screen", size: "medium", pos: "left", expr: "surprised", pose: "point", yaw: 0.35, look: 1 },
    { key: "fete", zone: "screen", size: "medium", pos: "left", expr: "warm", pose: "explain", yaw: 0.2, look: 0.5 },
  ],
  cta: [{ zone: "screen", size: "close", pos: "center", expr: "smile", pose: "ask" }],
};
const CUTS = makeCuts(TL, SHOTS, FALLY_ING_FRAMES);

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt("ing", 30);
  const p = useIn(at, 11);
  return (
    <div style={{ position: "absolute", top: 390, left: 0, right: 0, display: "flex", justifyContent: "center", fontFamily: FONT }}>
      <div style={{ ...card, padding: "16px 30px", textAlign: "center", opacity: p, transform: `scale(${0.8 + 0.2 * p})` }}>
        <div style={{ fontWeight: 900, fontSize: 60, letterSpacing: 2 }}>ING ARENA</div>
        <div style={{ fontWeight: 700, fontSize: 26, color: "rgba(255,255,255,0.7)" }}>Bruxelles · 11 & 12 déc.</div>
        <div style={{ fontWeight: 900, fontSize: 70, color: GOLD, transform: `scale(${1 + 0.1 * Math.sin(f / 4)})` }}>?</div>
      </div>
    </div>
  );
};

const Y2023: React.FC = () => {
  const f = useCurrentFrame();
  const so = useAt("sold", 25);
  const sp = useAt("quinze", 60);
  const st = useIn(so, 9);
  const n = Math.round(interpolate(f, [sp, sp + 16], [0, 15000], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })).toLocaleString("fr-FR").replace(/ | /g, " ");
  return (
    <Pop at={2} from="right" style={{ left: 560, top: 410, width: 470 }}>
      <div style={{ ...card, padding: "18px 22px", textAlign: "center", position: "relative" }}>
        <div style={{ color: GOLD, fontWeight: 800, fontSize: 26, letterSpacing: 3 }}>DÉCEMBRE 2023</div>
        <div style={{ fontWeight: 900, fontSize: 44, marginTop: 6 }}>ING Arena</div>
        <div style={{ fontWeight: 900, fontSize: 64, color: GOLD, marginTop: 10, opacity: f >= sp ? 1 : 0 }}>+ {n}</div>
        <div style={{ fontSize: 26, opacity: f >= sp ? 1 : 0 }}>spectateurs</div>
        <div style={{ position: "absolute", bottom: -58, right: -18, border: `6px solid ${RED}`, color: RED, fontWeight: 900, fontSize: 56, padding: "2px 16px", borderRadius: 10,
          opacity: st, transform: `rotate(-14deg) scale(${2 - st})`, background: "rgba(0,0,0,0.35)" }}>SOLD-OUT</div>
      </div>
    </Pop>
  );
};

// plan de salle illustratif : sièges qui clignotent, pas de donnée chiffrée
const Y2026: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt("dates", 15);
  const mb = useAt("mbote", 90);
  const seats = [];
  for (let r = 0; r < 6; r++) for (let c = 0; c < 14; c++) {
    const k = (r * 31 + c * 17) % 7;
    const on = (Math.sin(f / 10 + k) + 1) / 2 > 0.45;
    seats.push(<rect key={`${r}-${c}`} x={10 + c * 21} y={10 + r * 18} width={16} height={12} rx={3} fill={on ? GOLD : "rgba(255,255,255,0.14)"} />);
  }
  return (
    <>
      <Pop at={at} from="left" style={{ left: 50, top: 400, width: 560 }}>
        <div style={{ ...card, padding: "16px 20px" }}>
          <div style={{ display: "flex", gap: 12 }}>
            {["VEN. 11", "SAM. 12"].map((d) => (
              <div key={d} style={{ flex: 1, textAlign: "center", padding: "8px 0", borderRadius: 10, background: "rgba(242,193,78,0.14)", border: `1.5px solid ${GOLD}`, fontWeight: 900, fontSize: 34 }}>{d} DÉC.</div>
            ))}
          </div>
          <svg viewBox="0 0 310 125" width="100%" height={170} style={{ marginTop: 10 }}>{seats}</svg>
          <div style={{ fontSize: 18, color: "rgba(255,255,255,0.45)", textAlign: "right" }}>illustration</div>
        </div>
      </Pop>
      <Pop at={mb} style={{ left: 50, top: 800, width: 480 }}>
        <div style={{ ...card, padding: "12px 18px", borderColor: RED, fontSize: 28, fontWeight: 700 }}>
          <span style={{ color: GOLD, fontWeight: 900 }}>Mbote :</span> « à 7 jours, les billets peinent à partir »
        </div>
      </Pop>
    </>
  );
};

const Promo: React.FC = () => {
  const f = useCurrentFrame();
  const bf = useAt("black", 10);
  const pr = useAt("25", 50);
  const fe = useAt("fete", 110);
  const cut = interpolate(f, [pr, pr + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const g = useIn(fe, 12);
  return (
    <>
      <Pop at={bf} from="right" style={{ left: 560, top: 400, width: 470 }}>
        <div style={{ ...card, padding: "18px 22px", textAlign: "center", background: "rgba(10,10,10,0.9)" }}>
          <div style={{ fontWeight: 900, fontSize: 40, letterSpacing: 2 }}>BLACK FRIDAY</div>
          <div style={{ fontSize: 24, color: "rgba(255,255,255,0.7)" }}>23 – 29 novembre</div>
          <div style={{ position: "relative", display: "inline-block", marginTop: 10, fontSize: 40, fontWeight: 800, color: "rgba(255,255,255,0.75)" }}>
            tous les billets
          </div>
          <div style={{ fontWeight: 900, fontSize: 96, color: RED, lineHeight: 1.05, opacity: cut, transform: `scale(${1.6 - 0.6 * cut})` }}>−25 %</div>
        </div>
      </Pop>
      <div style={{ position: "absolute", left: 560, top: 800, width: 470, fontFamily: FONT, opacity: g, transform: `translateY(${(1 - g) * 40}px)` }}>
        <div style={{ ...card, padding: "12px 18px", textAlign: "center", borderColor: GOLD }}>
          <div style={{ fontWeight: 900, fontSize: 34, color: GOLD }}>SAM. 12 DÉC.</div>
          <div style={{ fontWeight: 800, fontSize: 30 }}>20 ans de carrière</div>
        </div>
      </div>
    </>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt("salle", 6);
  const pr = useAt("pronostic", 40);
  const pick = Math.floor(Math.max(0, f - pr) / 12) % 2;
  const opt = (l: string, s: string, on: boolean, c: string) => (
    <div style={{ ...card, padding: "16px 22px", width: 420, textAlign: "center", borderColor: on ? c : "rgba(255,255,255,0.25)", borderWidth: 4, borderStyle: "solid", transform: `scale(${on ? 1.05 : 1})` }}>
      <div style={{ fontWeight: 900, fontSize: 52, color: c }}>{l}</div>
      <div style={{ fontWeight: 800, fontSize: 32 }}>{s}</div>
    </div>
  );
  return (
    <Pop at={at} style={{ left: 0, right: 0, top: 400, display: "flex", justifyContent: "center", gap: 24 }}>
      {opt("A", "COMPLET", f >= pr && pick === 0, GOLD)}
      {opt("B", "PLACES VIDES", f >= pr && pick === 1, RED)}
    </Pop>
  );
};

const ILLUS: Record<string, React.FC> = { hook: Hook, y2023: Y2023, y2026: Y2026, promo: Promo, cta: Cta };

const CUES: Cue[] = (() => {
  const sc = (id: string) => TL.find((s) => s.id === id)!;
  const c: Cue[] = CUTS.slice(1).map((x) => ({ at: x.start - 6, name: "whoosh" as const }));
  c.push({ at: keyFrame(sc("hook"), "ing"), name: "reveal" });
  c.push({ at: keyFrame(sc("y2023"), "sold"), name: "impact" });
  c.push({ at: keyFrame(sc("y2026"), "dates"), name: "swipe" });
  c.push({ at: keyFrame(sc("y2026"), "mbote"), name: "pop" });
  c.push({ at: keyFrame(sc("promo"), "black"), name: "swipe" });
  c.push({ at: keyFrame(sc("promo"), "25"), name: "impact" });
  c.push({ at: keyFrame(sc("promo"), "fete"), name: "reveal" });
  c.push({ at: keyFrame(sc("cta"), "pronostic"), name: "tick" });
  return c;
})();

export const FallyIng: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#0B0706" }}>
      <Camera cuts={CUTS} voice={voice} tl={TL} outfit="shirt" />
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
      <div style={{ position: "absolute", left: 46, top: 312, fontFamily: FONT, fontWeight: 800, fontSize: 26, color: "white", background: RED, padding: "6px 16px", borderRadius: 8, opacity: interpolate(f, [5, 12, 95, 110], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
        COULISSES
      </div>
      <Brand />
      <EndCard total={FALLY_ING_FRAMES} from={TL.find((x) => x.id === "outro")!.from} sources="Sources : ING Arena · Mbote · Opinion-info" />
    </AbsoluteFill>
  );
};
