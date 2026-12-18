import React from "react";
import { AbsoluteFill, Html5Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Brand, Captions, Cue, EndCard, FONT, GOLD, RED, Scene, Sfx, Voice, WordsCtx, buildTimeline, keyFrame, totalFrames, useAt, useIn } from "../../studio/engine";
import { Camera, Pop, Shot, card, makeCuts } from "../../studio/kit";

// Moteur commun « Polémique » (Rythmik Hits) : chaque épisode décrit ses scènes en données.
// Images : uniquement des miniatures de chaînes YouTube officielles (vérifiées via oEmbed), dans public/polemiques/.

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
type Box = { left?: number; right?: number; top: number; width: number };

export type Visual =
  | { t: "photo"; box: Box; img: string; h: number; name?: string; pos?: string; at?: string; tag?: string }
  | { t: "duo"; top: number; a: { img: string; name: string; pos?: string }; b: { img: string; name: string; pos?: string }; vsAt?: string; h?: number }
  | { t: "quote"; box: Box; who: string; text: string; at?: string; via?: string; color?: string; size?: number }
  | { t: "timeline"; box: Box; title?: string; items: { k: string; date: string; text: string; hot?: boolean }[] }
  | { t: "stat"; box: Box; at: string; value: number; decimals?: number; prefix?: string; suffix: string; label: string; color?: string }
  | { t: "chips"; box: Box; items: { k: string; text: string; color?: string }[] }
  | { t: "badge"; box: Box; at?: string; text: string; bg?: string; color?: string; size?: number }
  | { t: "split"; top: number; a: { k: string; title: string; text: string; color: string }; b: { k: string; title: string; text: string; color: string } }
  | { t: "ab"; a: { label: string; icon: string; color: string }; b: { label: string; icon: string; color: string }; aAt: string; bAt: string }
  | { t: "stamp"; box: Box; at: string; text: string; color?: string };

export type SceneCfg = { id: string; shot?: Shot; visuals?: Visual[] };
export type EpisodeCfg = { folder: string; tag: string; scenes: SceneCfg[]; cues?: { scene: string; key: string; name: Cue["name"] }[] };

const boxStyle = (b: Box): React.CSSProperties => ({ position: "absolute", top: b.top, width: b.width, ...(b.right !== undefined ? { right: b.right } : { left: b.left ?? 40 }), fontFamily: FONT, color: "white" });

const PhotoV: React.FC<{ v: Extract<Visual, { t: "photo" }>; folder: string }> = ({ v, folder }) => {
  const f = useCurrentFrame();
  const at = useAt(v.at ?? "", 2);
  return (
    <Pop at={v.at ? at : 2} from={v.box.right !== undefined ? "right" : "left"} style={{ ...boxStyle(v.box) }}>
      <div style={{ ...card, padding: 8, borderColor: GOLD }}>
        <div style={{ height: v.h, overflow: "hidden", borderRadius: 14, position: "relative" }}>
          <Img src={staticFile(`${folder}/${v.img}`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: v.pos ?? "center", transform: `scale(${1.04 + 0.03 * Math.sin(f / 45)})` }} />
          {v.tag && <div style={{ position: "absolute", left: 10, bottom: 10, background: "rgba(0,0,0,0.65)", fontWeight: 800, fontSize: 20, padding: "4px 10px", borderRadius: 8 }}>{v.tag}</div>}
        </div>
        {v.name && <div style={{ textAlign: "center", fontWeight: 900, fontSize: 36, marginTop: 6 }}>{v.name}</div>}
      </div>
    </Pop>
  );
};

const DuoV: React.FC<{ v: Extract<Visual, { t: "duo" }>; folder: string }> = ({ v, folder }) => {
  const f = useCurrentFrame();
  const vs = useAt(v.vsAt ?? "", 20);
  const p = useIn(vs, 9);
  const h = v.h ?? 460;
  const one = (x: { img: string; name: string; pos?: string }, side: "left" | "right") => (
    <Pop at={side === "left" ? 2 : 8} from={side} style={{ position: "absolute", top: v.top, width: 480, [side]: 40 } as React.CSSProperties}>
      <div style={{ ...card, padding: 8 }}>
        <div style={{ height: h, overflow: "hidden", borderRadius: 14 }}>
          <Img src={staticFile(`${folder}/${x.img}`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: x.pos ?? "center", transform: `scale(${1.05 + 0.03 * Math.sin(f / 40)})` }} />
        </div>
        <div style={{ textAlign: "center", fontWeight: 900, fontSize: 38, marginTop: 6, fontFamily: FONT, color: "white" }}>{x.name}</div>
      </div>
    </Pop>
  );
  return (
    <>
      {one(v.a, "left")}
      {one(v.b, "right")}
      {v.vsAt && f >= vs && (
        <div style={{ position: "absolute", left: 0, right: 0, top: v.top + h / 2 - 20, display: "flex", justifyContent: "center", opacity: p }}>
          <div style={{ width: 130, height: 130, borderRadius: 999, background: RED, color: "white", fontFamily: FONT, fontWeight: 900, fontSize: 60, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1.8 - 0.8 * p}) rotate(${(1 - p) * -30}deg)`, boxShadow: "0 0 40px rgba(227,18,27,0.7)", border: "5px solid white" }}>VS</div>
        </div>
      )}
    </>
  );
};

const QuoteV: React.FC<{ v: Extract<Visual, { t: "quote" }> }> = ({ v }) => {
  const f = useCurrentFrame();
  const at = useAt(v.at ?? "", 2);
  const start = v.at ? at : 2;
  const p = interpolate(f, [start, start + 12], [0, 1], clamp);
  const c = v.color ?? GOLD;
  return (
    <div style={{ ...boxStyle(v.box), opacity: p, transform: `translateY(${(1 - p) * 30}px) scale(${0.95 + 0.05 * p})` }}>
      <div style={{ ...card, padding: "18px 22px", borderLeft: `8px solid ${c}`, background: "linear-gradient(160deg, rgba(40,28,18,0.95), rgba(12,8,6,0.95))" }}>
        <div style={{ fontSize: 80, lineHeight: 0.6, color: c, fontWeight: 900 }}>“</div>
        <div style={{ fontWeight: 900, fontSize: v.size ?? 40, lineHeight: 1.18 }}>{v.text}</div>
        <div style={{ marginTop: 12, fontWeight: 800, fontSize: 26, color: c }}>— {v.who}{v.via && <span style={{ color: "rgba(255,255,255,0.6)", fontWeight: 700 }}> · {v.via}</span>}</div>
      </div>
    </div>
  );
};

const TimelineV: React.FC<{ v: Extract<Visual, { t: "timeline" }> }> = ({ v }) => {
  const f = useCurrentFrame();
  const ats = v.items.map((it, i) => useAt(it.k, 10 + i * 40));
  return (
    <div style={boxStyle(v.box)}>
      {v.title && <div style={{ fontWeight: 900, fontSize: 32, color: GOLD, marginBottom: 8, letterSpacing: 1 }}>{v.title}</div>}
      <div style={{ position: "relative", paddingLeft: 34 }}>
        <div style={{ position: "absolute", left: 10, top: 10, bottom: 10, width: 4, background: "rgba(255,255,255,0.2)", borderRadius: 2 }} />
        {v.items.map((it, i) => {
          const p = interpolate(f, [ats[i], ats[i] + 10], [0, 1], clamp);
          const live = f >= ats[i] && (i === v.items.length - 1 || f < ats[i + 1]);
          return (
            <div key={i} style={{ position: "relative", marginTop: 14, opacity: 0.12 + 0.88 * p, transform: `translateX(${(1 - p) * 30}px)` }}>
              <div style={{ position: "absolute", left: -32, top: 14, width: 20, height: 20, borderRadius: 999, background: live || it.hot ? RED : GOLD, boxShadow: live ? `0 0 18px ${RED}` : "none" }} />
              <div style={{ ...card, padding: "10px 16px", borderColor: live ? GOLD : "rgba(255,255,255,0.15)", borderWidth: 2, borderStyle: "solid" }}>
                <div style={{ fontWeight: 900, fontSize: 30, color: GOLD }}>{it.date}</div>
                <div style={{ fontWeight: 800, fontSize: 27, lineHeight: 1.2 }}>{it.text}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const StatV: React.FC<{ v: Extract<Visual, { t: "stat" }> }> = ({ v }) => {
  const f = useCurrentFrame();
  const at = useAt(v.at, 10);
  const n = interpolate(f, [at, at + 26], [0, v.value], clamp);
  const txt = n.toFixed(v.decimals ?? 0).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const p = useIn(at, 10);
  return (
    <div style={{ ...boxStyle(v.box), opacity: f >= at ? p : 0 }}>
      <div style={{ ...card, padding: "14px 20px", textAlign: "center", borderColor: v.color ?? GOLD, borderWidth: 3, borderStyle: "solid" }}>
        <div style={{ fontWeight: 900, fontSize: 84, color: v.color ?? GOLD, lineHeight: 1 }}>{v.prefix ?? ""}{txt}{v.suffix}</div>
        <div style={{ fontWeight: 800, fontSize: 28, marginTop: 6 }}>{v.label}</div>
      </div>
    </div>
  );
};

const ChipsV: React.FC<{ v: Extract<Visual, { t: "chips" }> }> = ({ v }) => {
  const f = useCurrentFrame();
  const ats = v.items.map((it, i) => useAt(it.k, 20 + i * 25));
  return (
    <div style={{ ...boxStyle(v.box), display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
      {v.items.map((it, i) => {
        const p = interpolate(f, [ats[i], ats[i] + 8], [0, 1], clamp);
        return (
          <div key={i} style={{ fontWeight: 900, fontSize: 32, background: "rgba(20,14,10,0.9)", border: `3px solid ${it.color ?? GOLD}`, padding: "8px 18px", borderRadius: 999, opacity: p, transform: `translateX(${(1 - p) * 50}px)` }}>{it.text}</div>
        );
      })}
    </div>
  );
};

const BadgeV: React.FC<{ v: Extract<Visual, { t: "badge" }> }> = ({ v }) => {
  const f = useCurrentFrame();
  const at = useAt(v.at ?? "", 2);
  const s = v.at ? at : 2;
  const p = useIn(s, 9);
  if (f < s) return null;
  return (
    <div style={{ ...boxStyle(v.box), opacity: p, transform: `scale(${1.3 - 0.3 * p})`, transformOrigin: "left center" }}>
      <div style={{ display: "inline-block", background: v.bg ?? RED, color: v.color ?? "white", fontWeight: 900, fontSize: v.size ?? 34, padding: "10px 20px", borderRadius: 12 }}>{v.text}</div>
    </div>
  );
};

const SplitV: React.FC<{ v: Extract<Visual, { t: "split" }> }> = ({ v }) => {
  const f = useCurrentFrame();
  const a = useAt(v.a.k, 5);
  const b = useAt(v.b.k, 80);
  const col = (x: typeof v.a, at: number) => {
    const p = interpolate(f, [at, at + 10], [0, 1], clamp);
    return (
      <div style={{ ...card, flex: 1, padding: "16px 16px", opacity: 0.15 + 0.85 * p, borderTop: `8px solid ${x.color}`, transform: `translateY(${(1 - p) * 20}px)` }}>
        <div style={{ fontWeight: 900, fontSize: 38, color: x.color }}>{x.title}</div>
        <div style={{ fontWeight: 800, fontSize: 28, lineHeight: 1.25, marginTop: 8 }}>{x.text}</div>
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: v.top, display: "flex", gap: 20, fontFamily: FONT, color: "white" }}>
      {col(v.a, a)}
      {col(v.b, b)}
    </div>
  );
};

const AbV: React.FC<{ v: Extract<Visual, { t: "ab" }> }> = ({ v }) => {
  const f = useCurrentFrame();
  const a = useAt(v.aAt, 40);
  const b = useAt(v.bAt, 80);
  const pick = f >= b + 20 ? Math.floor((f - b) / 12) % 2 : f >= b ? 1 : 0;
  const opt = (l: string, x: typeof v.a, on: boolean) => (
    <div style={{ ...card, width: 440, padding: "14px 16px", textAlign: "center", borderColor: on ? x.color : "rgba(255,255,255,0.25)", borderWidth: 4, borderStyle: "solid", transform: `scale(${on ? 1.05 : 1})` }}>
      <div style={{ fontWeight: 900, fontSize: 60, color: x.color, lineHeight: 1 }}>{l}</div>
      <div style={{ fontSize: 56 }}>{x.icon}</div>
      <div style={{ fontWeight: 900, fontSize: 30 }}>{x.label}</div>
    </div>
  );
  return (
    <Pop at={3} style={{ left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", gap: 20, fontFamily: FONT, color: "white" }}>
      {opt("A", v.a, f >= a && pick === 0)}
      {opt("B", v.b, f >= b && pick === 1)}
    </Pop>
  );
};

const StampV: React.FC<{ v: Extract<Visual, { t: "stamp" }> }> = ({ v }) => {
  const f = useCurrentFrame();
  const at = useAt(v.at, 30);
  const p = useIn(at, 8);
  if (f < at) return null;
  const c = v.color ?? RED;
  return (
    <div style={{ ...boxStyle(v.box), display: "flex", justifyContent: "center" }}>
      <div style={{ fontWeight: 900, fontSize: 60, color: c, border: `6px solid ${c}`, padding: "2px 20px", borderRadius: 12, background: "rgba(0,0,0,0.6)", transform: `rotate(-10deg) scale(${1.8 - 0.8 * p})`, opacity: p }}>{v.text}</div>
    </div>
  );
};

const VisualV: React.FC<{ v: Visual; folder: string }> = ({ v, folder }) => {
  switch (v.t) {
    case "photo": return <PhotoV v={v} folder={folder} />;
    case "duo": return <DuoV v={v} folder={folder} />;
    case "quote": return <QuoteV v={v} />;
    case "timeline": return <TimelineV v={v} />;
    case "stat": return <StatV v={v} />;
    case "chips": return <ChipsV v={v} />;
    case "badge": return <BadgeV v={v} />;
    case "split": return <SplitV v={v} />;
    case "ab": return <AbV v={v} />;
    case "stamp": return <StampV v={v} />;
  }
};

export function makePolemique(script: { id: string; sec: number; text: string }[], voiceJson: unknown, cfg: EpisodeCfg) {
  const voice = voiceJson as Voice;
  const TL: Scene[] = buildTimeline(script, voice);
  const FRAMES = totalFrames(TL);
  const SHOTS: Record<string, Shot[]> = {};
  for (const s of cfg.scenes) if (s.shot) SHOTS[s.id] = [s.shot];
  const CUTS = makeCuts(TL, SHOTS, FRAMES);
  const byId: Record<string, SceneCfg> = Object.fromEntries(cfg.scenes.map((s) => [s.id, s]));
  const CUES: Cue[] = (() => {
    const sc = (id: string) => TL.find((s) => s.id === id)!;
    const c: Cue[] = CUTS.slice(1).map((x) => ({ at: x.start - 6, name: "whoosh" as const }));
    c.push({ at: 2, name: "reveal" });
    for (const q of cfg.cues ?? []) {
      const s = sc(q.scene);
      if (s) c.push({ at: keyFrame(s, q.key), name: q.name });
    }
    return c;
  })();

  const Component: React.FC = () => {
    const f = useCurrentFrame();
    return (
      <AbsoluteFill style={{ background: "#0B0706" }}>
        <Camera cuts={CUTS} voice={voice} tl={TL} outfit="blazer" />
        {voice.audio && <Html5Audio src={staticFile(voice.audio)} />}
        <Sfx cues={CUES} />
        {TL.map((s) => (
          <Sequence key={s.id} from={s.from} durationInFrames={s.frames} layout="none">
            <WordsCtx.Provider value={s.words}>
              <AbsoluteFill>
                {(byId[s.id]?.visuals ?? []).map((v, i) => <VisualV key={i} v={v} folder={cfg.folder} />)}
                <Captions />
              </AbsoluteFill>
            </WordsCtx.Provider>
          </Sequence>
        ))}
        <div style={{ position: "absolute", left: 420, top: 312, fontFamily: FONT, fontWeight: 800, fontSize: 26, color: "white", background: RED, padding: "6px 16px", borderRadius: 8, opacity: interpolate(f, [5, 12, 120, 135], [0, 1, 1, 0], clamp) }}>
          {cfg.tag}
        </div>
        <Brand />
        <EndCard total={FRAMES} from={TL.find((x) => x.id === "outro")!.from} sources="" />
      </AbsoluteFill>
    );
  };
  return { Component, FRAMES };
}
