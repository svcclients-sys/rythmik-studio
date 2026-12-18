import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";
import { Brand, Captions, Cue, EndCard, FONT, GOLD, RED, Scene, Sfx, Voice, WordsCtx, buildTimeline, keyFrame, totalFrames, useAt, useIn } from "../../studio/engine";
import { Camera, Pop, Shot, card, makeCuts } from "../../studio/kit";

// Rythmik Hits — JUSTICE « Fally Ipupa contre ses propres filles » (30 s)
// Sources (2 médias) : mediacongo.net (procédure en indignité depuis le 27/11, Tripaix Ngaliema, motif selon des sources
// judiciaires, renvoi au 18/12 à la demande de l'avocat des filles) ; mbote.cd 209571 et 209983 (saisine, audience du 18/12).
// Ton neutre : aucun jugement sur les filles, aucune photo, rien sur l'affaire Gauthier Sey (sans lien établi).

const voice = VOICE as Voice;
export const TL: Scene[] = buildTimeline(SCRIPT, voice);
export const FALLY_FILLES_FRAMES = totalFrames(TL);

const SHOTS: Record<string, Shot[]> = {
  hook: [{ zone: "screen", size: "close", pos: "center", expr: "serious", pose: "lean" }],
  faits: [
    { zone: "console", size: "medium", pos: "left", expr: "serious", pose: "explain", yaw: 0.3, look: 0.8, light: "cool" },
    { key: "indignite", zone: "console", size: "medium", pos: "left", expr: "thinking", pose: "point", yaw: 0.4, look: 1, light: "cool" },
  ],
  motif: [{ zone: "vinyl", size: "wide", pos: "right", expr: "thinking", pose: "open", yaw: -0.4, look: -1, light: "soft" }],
  date: [{ zone: "screen", size: "medium", pos: "left", expr: "neutral", pose: "count", yaw: 0.3, look: 0.8 }],
  cta: [{ zone: "screen", size: "close", pos: "center", expr: "warm", pose: "ask" }],
};
const CUTS = makeCuts(TL, SHOTS, FALLY_FILLES_FRAMES);

// marteau de juge qui frappe
const Gavel: React.FC<{ at: number; size?: number }> = ({ at, size = 160 }) => {
  const f = useCurrentFrame();
  const t = f - at;
  const hit = t >= 0 && t < 30 ? Math.abs(Math.sin((t / 30) * Math.PI * 2)) : 0;
  const rot = -38 * (1 - hit);
  return (
    <svg viewBox="0 0 120 100" width={size} height={size * 0.83}>
      <rect x={20} y={84} width={80} height={10} rx={3} fill="#6B3E1E" />
      <g transform={`rotate(${rot} 92 70)`}>
        <rect x={46} y={46} width={50} height={8} rx={3} fill="#8B5A2B" transform="rotate(-35 70 50)" />
        <rect x={24} y={22} width={34} height={22} rx={5} fill="#A0682F" transform="rotate(-35 41 33)" />
      </g>
    </svg>
  );
};

const Hook: React.FC = () => {
  const at = useAt("filles", 25);
  const p = useIn(2, 11);
  const q = useIn(at, 10);
  return (
    <div style={{ position: "absolute", top: 380, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: FONT }}>
      <div style={{ ...card, padding: "14px 30px", textAlign: "center", opacity: p }}>
        <div style={{ fontWeight: 900, fontSize: 58 }}>FALLY IPUPA</div>
        <div style={{ fontWeight: 900, fontSize: 40, color: RED, opacity: q, transform: `scale(${0.6 + 0.4 * q})` }}>vs SES DEUX FILLES</div>
      </div>
    </div>
  );
};

const Faits: React.FC = () => {
  const f = useCurrentFrame();
  const d = useAt("27", 10);
  const ind = useAt("indignite", 70);
  const tp = useAt("tribunal", 120);
  return (
    <Pop at={d} from="right" style={{ left: 540, top: 400, width: 500 }}>
      <div style={{ ...card, padding: "18px 22px", background: "rgba(250,246,236,0.96)", color: "#1b1b1b", border: "none" }}>
        <div style={{ fontWeight: 800, fontSize: 20, letterSpacing: 2, color: "#555" }}>PROCÉDURE JUDICIAIRE</div>
        <div style={{ fontWeight: 900, fontSize: 36, marginTop: 6 }}>Fally Ipupa</div>
        <div style={{ fontSize: 24, color: "#444" }}>contre Keyna et Kelyah Ipupa</div>
        <div style={{ height: 2, background: "#ccc", margin: "12px 0" }} />
        <div style={{ fontSize: 26 }}>Depuis le <b>27 novembre</b></div>
        <div style={{ fontSize: 30, fontWeight: 900, color: RED, opacity: f >= ind ? 1 : 0.15 }}>Procédure en indignité</div>
        <div style={{ fontSize: 24, marginTop: 4, opacity: f >= tp ? 1 : 0.15 }}>Tribunal de paix · Kinshasa-Ngaliema</div>
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 4 }}><Gavel at={tp} size={110} /></div>
      </div>
    </Pop>
  );
};

// bulle « réseaux sociaux » générique (paraphrase, pas une capture réelle)
const Motif: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt("selon", 6);
  const pe = useAt("pension", 110);
  const cross = interpolate(f, [pe + 4, pe + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Pop at={at} from="left" style={{ left: 50, top: 410, width: 540 }}>
        <div style={{ ...card, padding: "10px 18px", fontSize: 24, fontWeight: 700, color: "rgba(255,255,255,0.8)" }}>
          Selon des sources judiciaires · <span style={{ color: GOLD }}>Mediacongo</span>
        </div>
      </Pop>
      <Pop at={at + 20} from="left" style={{ left: 50, top: 500, width: 540 }}>
        <div style={{ ...card, padding: "18px 22px", borderRadius: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 54, height: 54, borderRadius: 27, background: "linear-gradient(135deg,#E1306C,#F77737)" }} />
            <div><div style={{ fontWeight: 900, fontSize: 28 }}>Kelyah</div><div style={{ fontSize: 20, color: "rgba(255,255,255,0.6)" }}>publication · réseaux sociaux</div></div>
          </div>
          <div style={{ marginTop: 14, fontSize: 34, fontWeight: 800 }}>« plus besoin de la pension alimentaire »</div>
          <div style={{ fontSize: 20, color: "rgba(255,255,255,0.5)", marginTop: 6 }}>propos rapportés · illustration</div>
        </div>
      </Pop>
      <Pop at={pe} style={{ left: 50, top: 830, width: 540, display: "flex", justifyContent: "center" }}>
        <svg viewBox="0 0 120 120" width={150} height={150}>
          <circle cx={60} cy={60} r={44} fill={GOLD} /><text x={60} y={78} fontSize={50} fontWeight={900} textAnchor="middle" fill="#5a4310">$</text>
          <line x1={20} y1={20} x2={20 + 80 * cross} y2={20 + 80 * cross} stroke={RED} strokeWidth={12} strokeLinecap="round" />
        </svg>
      </Pop>
    </>
  );
};

const DateCard: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt("audience", 30);
  const flip = interpolate(f, [at, at + 12], [90, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Pop at={at - 25} from="right" style={{ left: 600, top: 420, width: 400 }}>
      <div style={{ ...card, overflow: "hidden", textAlign: "center" }}>
        <div style={{ background: RED, fontWeight: 900, fontSize: 30, padding: "8px 0" }}>AUDIENCE RENVOYÉE</div>
        <div style={{ transform: `perspective(600px) rotateX(${flip}deg)`, padding: "10px 0 16px" }}>
          <div style={{ fontWeight: 900, fontSize: 130, color: GOLD, lineHeight: 1 }}>18</div>
          <div style={{ fontWeight: 900, fontSize: 40 }}>DÉCEMBRE</div>
          <div style={{ fontSize: 22, color: "rgba(255,255,255,0.65)", marginTop: 6 }}>à la demande de l'avocat des filles</div>
        </div>
      </div>
    </Pop>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt("justice", 4);
  const av = useAt("avis", 40);
  const pick = Math.floor(Math.max(0, f - av) / 12) % 2;
  const opt = (l: string, s: string, on: boolean, c: string) => (
    <div style={{ ...card, padding: "16px 18px", width: 440, textAlign: "center", borderColor: on ? c : "rgba(255,255,255,0.25)", borderWidth: 4, borderStyle: "solid", transform: `scale(${on ? 1.05 : 1})` }}>
      <div style={{ fontWeight: 900, fontSize: 52, color: c }}>{l}</div>
      <div style={{ fontWeight: 800, fontSize: 28, whiteSpace: "nowrap" }}>{s}</div>
    </div>
  );
  return (
    <Pop at={at} style={{ left: 0, right: 0, top: 400, display: "flex", justifyContent: "center", gap: 20 }}>
      {opt("A", "LA JUSTICE", f >= av && pick === 0, GOLD)}
      {opt("B", "EN FAMILLE", f >= av && pick === 1, RED)}
    </Pop>
  );
};

const ILLUS: Record<string, React.FC> = { hook: Hook, faits: Faits, motif: Motif, date: DateCard, cta: Cta };

const CUES: Cue[] = (() => {
  const sc = (id: string) => TL.find((s) => s.id === id)!;
  const c: Cue[] = CUTS.slice(1).map((x) => ({ at: x.start - 6, name: "whoosh" as const }));
  c.push({ at: keyFrame(sc("hook"), "filles"), name: "impact" });
  c.push({ at: keyFrame(sc("faits"), "27"), name: "swipe" });
  c.push({ at: keyFrame(sc("faits"), "tribunal") + 8, name: "impact", vol: 0.16 });
  c.push({ at: keyFrame(sc("motif"), "selon"), name: "pop" });
  c.push({ at: keyFrame(sc("motif"), "pension") + 6, name: "tick" });
  c.push({ at: keyFrame(sc("date"), "audience"), name: "reveal" });
  c.push({ at: keyFrame(sc("cta"), "avis"), name: "tick" });
  return c;
})();

export const FallyFilles: React.FC = () => {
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
      <div style={{ position: "absolute", left: 46, top: 312, fontFamily: FONT, fontWeight: 800, fontSize: 26, color: "white", background: RED, padding: "6px 16px", borderRadius: 8, opacity: interpolate(f, [5, 12, 85, 100], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
        JUSTICE
      </div>
      <Brand />
      <EndCard total={FALLY_FILLES_FRAMES} from={TL.find((x) => x.id === "outro")!.from} sources="Sources : Mediacongo · Mbote" />
    </AbsoluteFill>
  );
};
