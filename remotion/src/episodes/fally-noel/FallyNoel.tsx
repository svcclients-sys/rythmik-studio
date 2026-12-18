import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";
import { Brand, Captions, Cue, EndCard, FONT, GOLD, RED, Scene, Sfx, Voice, WordsCtx, buildTimeline, keyFrame, totalFrames, useAt, useIn } from "../../studio/engine";
import { Camera, Pop, Shot, card, makeCuts } from "../../studio/kit";

// Rythmik Hits — « Le marathon de Noël de Fally Ipupa » (AGENDA, 30 s)
// Sources recoupées : africaradio.com, liferadio.ci, rozelab.com (Abidjan 24-25/12, ~60 000 places, 20 ans de carrière solo) ;
// camerounweb.com, strong2kinmoov.com (Douala 17/12 au Majestic, Yaoundé 20/12 au Palais des Congrès) ;
// gabonmediatime.com (Libreville 30/12, Palais des Congrès) ; ing.arena.brussels (Bruxelles 11 et 12/12). Conakry 26/12 : une seule source, écarté.

const voice = VOICE as Voice;
export const TL: Scene[] = buildTimeline(SCRIPT, voice);
export const FALLY_NOEL_FRAMES = totalFrames(TL);

const SHOTS: Record<string, Shot[]> = {
  hook: [{ zone: "screen", size: "close", pos: "center", expr: "surprised", pose: "count" }],
  bruxelles: [{ zone: "console", size: "medium", pos: "left", expr: "warm", pose: "point", yaw: 0.35, look: 1, light: "cool" }],
  cameroun: [
    { zone: "vinyl", size: "medium", pos: "left", expr: "warm", pose: "explain", yaw: 0.25, look: 0.6 },
    { key: "yaounde", zone: "vinyl", size: "medium", pos: "left", expr: "smile", pose: "point", yaw: 0.4, look: 1 },
  ],
  abidjan: [
    { zone: "screen", size: "wide", pos: "right", expr: "surprised", pose: "open", yaw: -0.4, look: -1 },
    { key: "places", zone: "screen", size: "medium", pos: "right", expr: "smile", pose: "explain", yaw: -0.25, look: -0.6 },
  ],
  libreville: [{ zone: "console", size: "medium", pos: "left", expr: "warm", pose: "point", yaw: 0.35, look: 1, light: "soft" }],
  cta: [{ zone: "screen", size: "close", pos: "center", expr: "smile", pose: "ask" }],
};
const CUTS = makeCuts(TL, SHOTS, FALLY_NOEL_FRAMES);

const Flag: React.FC<{ c: string[]; vertical?: boolean }> = ({ c, vertical }) => (
  <div style={{ display: "flex", flexDirection: vertical ? "row" : "column", width: vertical ? 60 : "100%", height: vertical ? 40 : 10, borderRadius: 4, overflow: "hidden" }}>
    {c.map((x, i) => <div key={i} style={{ flex: 1, background: x }} />)}
  </div>
);
const BEL = ["#000000", "#FDDA24", "#EF3340"];
const CMR = ["#007A5E", "#CE1126", "#FCD116"];
const CIV = ["#F77F00", "#FFFFFF", "#009E60"];
const GAB = ["#009E60", "#FCD116", "#3A75C4"];

// carte « billet » : date + ville + salle
const Ticket: React.FC<{ day: string; city: string; venue: string; flag: string[]; on?: number }> = ({ day, city, venue, flag, on = 1 }) => (
  <div style={{ ...card, display: "flex", overflow: "hidden", opacity: 0.35 + 0.65 * on }}>
    <div style={{ width: 130, background: "rgba(242,193,78,0.14)", borderRight: "2px dashed rgba(255,255,255,0.3)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "14px 0" }}>
      <div style={{ fontWeight: 900, fontSize: day.length > 2 ? 40 : 60, color: GOLD, lineHeight: 1 }}>{day}</div>
      <div style={{ fontWeight: 800, fontSize: 22, letterSpacing: 2 }}>DÉC.</div>
    </div>
    <div style={{ padding: "14px 20px", flex: 1 }}>
      <div style={{ width: 60, marginBottom: 8 }}><Flag c={flag} vertical /></div>
      <div style={{ fontWeight: 900, fontSize: 42, whiteSpace: "nowrap" }}>{city}</div>
      <div style={{ fontSize: 24, color: "rgba(255,255,255,0.7)", whiteSpace: "nowrap" }}>{venue}</div>
    </div>
  </div>
);

const Counter: React.FC<{ n: number; label: string; at: number }> = ({ n, label, at }) => {
  const f = useCurrentFrame();
  const p = useIn(at, 12);
  const v = Math.round(interpolate(f, [at, at + 14], [0, n], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  return (
    <div style={{ ...card, width: 280, padding: "14px 0", textAlign: "center", opacity: p, transform: `translateY(${(1 - p) * 60}px)` }}>
      <div style={{ fontWeight: 900, fontSize: 92, color: GOLD, lineHeight: 1 }}>{v}</div>
      <div style={{ fontWeight: 800, fontSize: 28, letterSpacing: 2 }}>{label}</div>
    </div>
  );
};

const Hook: React.FC = () => {
  const a = useAt("sept", 2);
  const b = useAt("pays", 25);
  const c = useAt("vingt", 45);
  return (
    <div style={{ position: "absolute", top: 380, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 20, fontFamily: FONT }}>
      <Counter n={7} label="CONCERTS" at={a} />
      <Counter n={4} label="PAYS" at={b} />
      <Counter n={20} label="JOURS" at={c} />
    </div>
  );
};

const Bruxelles: React.FC = () => {
  const at = useAt("bruxelles", 10);
  return (
    <Pop at={at} from="right" style={{ left: 560, top: 430, width: 480 }}>
      <Ticket day="11-12" city="Bruxelles" venue="ING Arena" flag={BEL} />
    </Pop>
  );
};

const Cameroun: React.FC = () => {
  const d = useAt("douala", 15);
  const y = useAt("yaounde", 80);
  const f = useCurrentFrame();
  return (
    <>
      <Pop at={d} from="right" style={{ left: 560, top: 400, width: 480 }}>
        <Ticket day="17" city="Douala" venue="Le Majestic" flag={CMR} on={f >= y ? 0.5 : 1} />
      </Pop>
      <Pop at={y} from="right" style={{ left: 560, top: 620, width: 480 }}>
        <Ticket day="20" city="Yaoundé" venue="Palais des Congrès" flag={CMR} />
      </Pop>
    </>
  );
};

// stade stylisé qui se remplit + compteur de places
const Abidjan: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt("abidjan", 15);
  const pl = useAt("places", 90);
  const fill = interpolate(f, [pl, pl + 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const n = Math.round(fill * 60000).toLocaleString("fr-FR").replace(/ | /g, " ");
  return (
    <Pop at={at} from="left" style={{ left: 50, top: 400, width: 560 }}>
      <div style={{ ...card, padding: "16px 22px" }}>
        <div style={{ width: 120, marginBottom: 6 }}><Flag c={CIV} /></div>
        <div style={{ fontWeight: 900, fontSize: 46 }}>Abidjan · 24 & 25 déc.</div>
        <div style={{ fontSize: 24, color: "rgba(255,255,255,0.75)" }}>Stade Félix-Houphouët-Boigny</div>
        <svg viewBox="0 0 300 120" width="100%" height={170} style={{ marginTop: 6 }}>
          {[0, 1, 2, 3, 4].map((r) => (
            <path key={r} d={`M ${20 + r * 12} ${110 - r * 4} A ${130 - r * 12} ${90 - r * 14} 0 0 1 ${280 - r * 12} ${110 - r * 4}`} fill="none"
              stroke={(5 - r) / 5 <= fill ? GOLD : "rgba(255,255,255,0.15)"} strokeWidth={9} strokeDasharray="5 4" />
          ))}
          <rect x={110} y={96} width={80} height={16} rx={3} fill={RED} opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 6))} />
        </svg>
        <div style={{ fontWeight: 900, fontSize: 54, color: GOLD, textAlign: "center" }}>≈ {n} places</div>
      </div>
    </Pop>
  );
};

const Libreville: React.FC = () => {
  const at = useAt("libreville", 20);
  return (
    <Pop at={at} from="right" style={{ left: 560, top: 430, width: 480 }}>
      <Ticket day="30" city="Libreville" venue="Palais des Congrès" flag={GAB} />
    </Pop>
  );
};

const DATES = [
  { d: "11", c: "Bruxelles" }, { d: "12", c: "Bruxelles" }, { d: "17", c: "Douala" }, { d: "20", c: "Yaoundé" }, { d: "24", c: "Abidjan" }, { d: "25", c: "Abidjan" }, { d: "30", c: "Libreville" },
];
const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt("tu", 4);
  const hl = Math.floor(Math.max(0, f - at) / 9) % DATES.length;
  return (
    <Pop at={at} style={{ left: 30, right: 30, top: 390, display: "flex", justifyContent: "center", gap: 8 }}>
      {DATES.map((x, i) => (
        <div key={i} style={{ ...card, width: 132, padding: "10px 0", textAlign: "center", borderColor: i === hl ? GOLD : "rgba(255,255,255,0.2)", borderWidth: 3, borderStyle: "solid", transform: `scale(${i === hl ? 1.08 : 1})` }}>
          <div style={{ fontWeight: 900, fontSize: 40, color: i === hl ? GOLD : "white" }}>{x.d}</div>
          <div style={{ fontWeight: 700, fontSize: 17 }}>{x.c}</div>
        </div>
      ))}
    </Pop>
  );
};

const ILLUS: Record<string, React.FC> = { hook: Hook, bruxelles: Bruxelles, cameroun: Cameroun, abidjan: Abidjan, libreville: Libreville, cta: Cta };

const CUES: Cue[] = (() => {
  const sc = (id: string) => TL.find((s) => s.id === id)!;
  const c: Cue[] = CUTS.slice(1).map((x) => ({ at: x.start - 6, name: "whoosh" as const }));
  c.push({ at: keyFrame(sc("hook"), "sept"), name: "tick" });
  c.push({ at: keyFrame(sc("hook"), "pays"), name: "tick" });
  c.push({ at: keyFrame(sc("hook"), "vingt"), name: "impact" });
  c.push({ at: keyFrame(sc("bruxelles"), "bruxelles"), name: "swipe" });
  c.push({ at: keyFrame(sc("cameroun"), "douala"), name: "swipe" });
  c.push({ at: keyFrame(sc("cameroun"), "yaounde"), name: "swipe" });
  c.push({ at: keyFrame(sc("abidjan"), "abidjan"), name: "reveal" });
  c.push({ at: keyFrame(sc("abidjan"), "places"), name: "disc" });
  c.push({ at: keyFrame(sc("libreville"), "libreville"), name: "swipe" });
  c.push({ at: keyFrame(sc("cta"), "tu"), name: "pop" });
  return c;
})();

export const FallyNoel: React.FC = () => {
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
      <div style={{ position: "absolute", left: 46, top: 312, fontFamily: FONT, fontWeight: 800, fontSize: 26, color: "#111", background: GOLD, padding: "6px 16px", borderRadius: 8, opacity: interpolate(f, [5, 12, 100, 115], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
        AGENDA DES FÊTES
      </div>
      <Brand />
      <EndCard total={FALLY_NOEL_FRAMES} from={TL.find((x) => x.id === "outro")!.from} sources="Sources : ING Arena · Africa Radio · CamerounWeb · Gabon Media Time" />
    </AbsoluteFill>
  );
};
