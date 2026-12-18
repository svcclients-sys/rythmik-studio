import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";
import { Brand, Captions, Cue, EndCard, FONT, GOLD, RED, Scene, Sfx, Voice, WordsCtx, buildTimeline, keyFrame, totalFrames, useAt, useIn } from "../../studio/engine";
import { Camera, Pop, Shot, card, makeCuts } from "../../studio/kit";

// Rythmik Hits — « Sokola : copie ou héritage ? » (ACTU / polémique, 30 s, format vote A/B)
// Sources : mbote.cd (clip « Sokola », EP « Arena Way » ; polémique de la danse ; archive de Suzuki à Bercy ; Engondza).

const voice = VOICE as Voice;
export const TL: Scene[] = buildTimeline(SCRIPT, voice);
export const SOKOLA_FRAMES = totalFrames(TL);

const SHOTS: Record<string, Shot[]> = {
  hook: [{ zone: "screen", size: "close", pos: "center", expr: "surprised", pose: "lean" }],
  clip: [
    { zone: "screen", size: "medium", pos: "left", expr: "neutral", pose: "explain", yaw: 0.25, look: 0.6 },
    { key: "stade", zone: "screen", size: "medium", pos: "left", expr: "thinking", pose: "point", yaw: 0.4, look: 1 },
  ],
  archive: [
    { zone: "console", size: "wide", pos: "right", expr: "serious", pose: "open", yaw: -0.45, look: -1, light: "cool" },
    { key: "suzuki", zone: "console", size: "medium", pos: "right", expr: "surprised", pose: "explain", light: "cool" },
  ],
  racines: [{ zone: "vinyl", size: "medium", pos: "left", expr: "warm", pose: "open", light: "soft" }],
  cta: [{ zone: "screen", size: "close", pos: "center", expr: "smile", pose: "ask" }],
};
const CUTS = makeCuts(TL, SHOTS, SOKOLA_FRAMES);

// danseur stylisé (silhouette), mouvement de hanches façon ndombolo
const Dancer: React.FC<{ color: string; phase?: number; size?: number }> = ({ color, phase = 0, size = 150 }) => {
  const f = useCurrentFrame() + phase;
  const hip = Math.sin(f / 4) * 14;
  const arm = Math.sin(f / 4 + 1) * 30;
  return (
    <svg viewBox="0 0 100 160" width={size} height={size * 1.6}>
      <circle cx={50 + hip * 0.3} cy={20} r={13} fill={color} />
      <path d={`M${50 + hip * 0.3} 34 Q ${50 + hip} 70 ${50 + hip * 1.2} 92`} stroke={color} strokeWidth={14} strokeLinecap="round" fill="none" />
      <path d={`M${50 + hip * 0.4} 44 L ${22} ${60 + arm * 0.4} L ${14} ${40 - arm * 0.3}`} stroke={color} strokeWidth={9} strokeLinecap="round" fill="none" />
      <path d={`M${50 + hip * 0.4} 44 L ${78} ${60 - arm * 0.4} L ${86} ${40 + arm * 0.3}`} stroke={color} strokeWidth={9} strokeLinecap="round" fill="none" />
      <path d={`M${50 + hip * 1.2} 92 L ${36 + hip * 0.5} 125 L 34 155`} stroke={color} strokeWidth={11} strokeLinecap="round" fill="none" />
      <path d={`M${50 + hip * 1.2} 92 L ${64 + hip * 0.5} 125 L 66 155`} stroke={color} strokeWidth={11} strokeLinecap="round" fill="none" />
    </svg>
  );
};

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const p = useIn(0, 11);
  const fally = useAt("fally", 40);
  const q = useIn(fally, 10);
  return (
    <div style={{ position: "absolute", top: 400, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 26, fontFamily: FONT }}>
      <div style={{ ...card, padding: "16px 26px", fontWeight: 900, fontSize: 58, transform: `translateX(${(1 - p) * -300}px)` }}>INNOSS'B</div>
      <div style={{ fontWeight: 900, fontSize: 64, color: RED, transform: `scale(${q * (1 + 0.08 * Math.sin(f / 3))})`, textShadow: "0 0 20px rgba(227,18,27,0.7)" }}>VS</div>
      <div style={{ ...card, padding: "16px 26px", fontWeight: 900, fontSize: 58, opacity: q, transform: `translateX(${(1 - q) * 300}px)`, borderColor: GOLD }}>FALLY</div>
    </div>
  );
};

const Clip: React.FC = () => {
  const at = useAt("clip", 6);
  const stade = useAt("stade", 90);
  return (
    <>
      <Pop at={at} from="right" style={{ left: 560, top: 420, width: 470 }}>
        <div style={{ ...card, overflow: "hidden" }}>
          <div style={{ background: "#0B0B10", height: 260, display: "flex", justifyContent: "center", alignItems: "flex-end", position: "relative" }}>
            <Dancer color={GOLD} />
            <div style={{ position: "absolute", top: 12, left: 14, fontSize: 20, fontWeight: 800, color: "white", background: RED, padding: "2px 10px", borderRadius: 6 }}>▶ CLIP</div>
          </div>
          <div style={{ padding: "14px 20px" }}>
            <div style={{ fontWeight: 900, fontSize: 44 }}>« Sokola »</div>
            <div style={{ fontSize: 24, color: "rgba(255,255,255,0.65)" }}>Innoss'B · EP « Arena Way »</div>
          </div>
        </div>
      </Pop>
      <Pop at={stade} style={{ left: 560, top: 860 }}>
        <div style={{ ...card, padding: "10px 20px", fontSize: 30, fontWeight: 800, borderColor: RED }}>
          Comme Fally au <span style={{ color: GOLD }}>Stade de France</span> ?
        </div>
      </Pop>
    </>
  );
};

const Archive: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt("archive", 20);
  const suz = useAt("suzuki", 90);
  const bercy = useAt("bercy", 150);
  const rec = Math.floor(f / 15) % 2 === 0;
  return (
    <Pop at={at} from="left" style={{ left: 50, top: 420, width: 560 }}>
      <div style={{ ...card, overflow: "hidden", borderColor: "rgba(255,255,255,0.4)" }}>
        <div style={{ position: "relative", height: 300, background: "#101418", filter: "sepia(0.35) contrast(1.1)", display: "flex", justifyContent: "center", alignItems: "flex-end" }}>
          {f >= suz && <Dancer color="#D9D2C3" phase={7} />}
          {/* lignes de bande VHS */}
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ position: "absolute", left: 0, right: 0, top: ((f * 7 + i * 110) % 300), height: 6, background: "rgba(255,255,255,0.08)" }} />
          ))}
          <div style={{ position: "absolute", top: 12, left: 16, fontFamily: "DejaVu Sans Mono, monospace", fontSize: 24, color: "white" }}>
            <span style={{ color: RED, opacity: rec ? 1 : 0 }}>●</span> REC · ANNÉES 2000
          </div>
        </div>
        <div style={{ padding: "14px 20px" }}>
          <div style={{ fontWeight: 900, fontSize: 40, opacity: f >= suz ? 1 : 0 }}>Suzuki · Quartier Latin</div>
          <div style={{ fontSize: 28, color: GOLD, fontWeight: 800, opacity: f >= bercy ? 1 : 0 }}>Sur scène à Bercy</div>
        </div>
      </div>
    </Pop>
  );
};

const Racines: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt("engondza", 40);
  const cg = useAt("congo", 110);
  const drum = Math.abs(Math.sin(f / 3.5));
  return (
    <Pop at={at} from="right" style={{ left: 540, top: 430, width: 490 }}>
      <div style={{ ...card, padding: "20px 24px", textAlign: "center" }}>
        <div style={{ color: GOLD, fontWeight: 800, fontSize: 24, letterSpacing: 3 }}>AUX RACINES</div>
        <svg viewBox="0 0 120 120" width={150} height={150}>
          <ellipse cx={60} cy={34} rx={36} ry={11} fill="#E8D8B8" transform={`translate(0 ${drum * 3})`} />
          <path d="M24 34 V96 C 24 110, 96 110, 96 96 V34" fill="#8B3A1A" />
          {[34, 52, 70, 88].map((x) => <line key={x} x1={x} y1={40} x2={x - 6} y2={100} stroke="#E8D8B8" strokeWidth={3} />)}
        </svg>
        <div style={{ fontWeight: 900, fontSize: 56 }}>Engondza</div>
        <div style={{ fontSize: 26, color: "rgba(255,255,255,0.75)", marginTop: 4 }}>danse traditionnelle</div>
        <div style={{ marginTop: 12, display: "inline-flex", alignItems: "center", gap: 10, padding: "8px 18px", borderRadius: 30, background: "rgba(242,193,78,0.15)", border: `1.5px solid ${GOLD}`, fontWeight: 800, fontSize: 28, opacity: f >= cg ? 1 : 0.15 }}>
          Congo-Brazzaville
        </div>
      </div>
    </Pop>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt("copie", 10);
  const vote = useAt("vote", 40);
  const pick = Math.floor((f - vote) / 12) % 2;
  const opt = (label: string, sub: string, on: boolean, color: string) => (
    <div style={{ ...card, padding: "16px 22px", width: 400, textAlign: "center", borderColor: on ? color : "rgba(255,255,255,0.25)", borderWidth: 4, borderStyle: "solid", transform: `scale(${on ? 1.05 : 1})` }}>
      <div style={{ fontWeight: 900, fontSize: 52, color }}>{label}</div>
      <div style={{ fontWeight: 800, fontSize: 34 }}>{sub}</div>
    </div>
  );
  return (
    <Pop at={at} style={{ left: 0, right: 0, top: 400, display: "flex", justifyContent: "center", gap: 24 }}>
      {opt("A", "COPIE", f >= vote && pick === 0, RED)}
      {opt("B", "HÉRITAGE", f >= vote && pick === 1, GOLD)}
    </Pop>
  );
};

const ILLUS: Record<string, React.FC> = { hook: Hook, clip: Clip, archive: Archive, racines: Racines, cta: Cta };

const CUES: Cue[] = (() => {
  const sc = (id: string) => TL.find((s) => s.id === id)!;
  const c: Cue[] = CUTS.slice(1).map((x) => ({ at: x.start - 6, name: "whoosh" as const }));
  c.push({ at: keyFrame(sc("hook"), "fally") - 2, name: "impact" });
  c.push({ at: keyFrame(sc("clip"), "clip"), name: "swipe" });
  c.push({ at: keyFrame(sc("clip"), "stade"), name: "pop" });
  c.push({ at: keyFrame(sc("archive"), "archive"), name: "reveal" });
  c.push({ at: keyFrame(sc("archive"), "suzuki"), name: "pop" });
  c.push({ at: keyFrame(sc("racines"), "engondza"), name: "reveal" });
  c.push({ at: keyFrame(sc("cta"), "copie"), name: "pop" });
  c.push({ at: keyFrame(sc("cta"), "vote"), name: "tick" });
  return c;
})();

export const Sokola: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#0B0706" }}>
      <Camera cuts={CUTS} voice={voice} tl={TL} outfit="hoodie" />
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
      {/* bandeau « polémique » discret pendant l'accroche */}
      <div style={{ position: "absolute", left: 46, top: 312, fontFamily: FONT, fontWeight: 800, fontSize: 26, color: "white", background: RED, padding: "6px 16px", borderRadius: 8, opacity: interpolate(f, [5, 12, 80, 95], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
        POLÉMIQUE
      </div>
      <Brand />
      <EndCard total={SOKOLA_FRAMES} from={TL.find((x) => x.id === "outro")!.from} sources="Sources : mbote.cd" />
    </AbsoluteFill>
  );
};
