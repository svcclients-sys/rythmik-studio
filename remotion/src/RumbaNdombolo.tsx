import React, { createContext, useContext } from "react";
import {
  AbsoluteFill,
  Easing,
  Html5Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fakeMouth } from "./Mascot";
import { Host, Expr, Pose } from "./Host";
import { GameLayer, ItemCard, DIRECTION } from "./Game";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";

// Rythmik Hits — « Rumba vs Ndombolo : quelle différence ? »
// 9:16, 1080x1920, 30 fps. Contenu utile entre y=300 et y=1520 (zone sûre).
// Sans voix : durées de script.json. Avec voix (tools/sync_voice.py) : tout se cale sur voice.json.

export const FPS = 30;
const RED = "#E3121B";
const DARK = "#0B0B0D";
const YELLOW = "#FFE03A";
const GOLD = "#F2C14E";
const FONT = "'Inter Display', Inter, 'DejaVu Sans', sans-serif";

type Voice = {
  audio: string | null;
  duration?: number;
  scenes?: { id: string; start: number; end: number }[];
  words?: { text: string; start: number; end: number; scene: number }[];
  amp?: number[];
  round?: number[];
  mix?: string;
};
const voice = VOICE as Voice;
const HAS_VOICE = Boolean(voice.audio && voice.scenes && voice.words);

type Word = { text: string; f: number };
type TimedScene = { id: string; text: string; from: number; frames: number; words: Word[] };

const fakeWords = (text: string, frames: number): Word[] => {
  const w = text.split(" ");
  const total = w.reduce((a, x) => a + x.length + 1, 0);
  let acc = 0;
  return w.map((t) => {
    const f = Math.round((acc / total) * (frames - 10)) + 4;
    acc += t.length + 1;
    return { text: t, f };
  });
};

const TIMELINE: TimedScene[] = (() => {
  if (HAS_VOICE) {
    return voice.scenes!.map((s, i) => {
      const from = Math.round(s.start * FPS);
      const frames = Math.max(1, Math.round(s.end * FPS) - from);
      const words = voice.words!
        .filter((w) => w.scene === i)
        .map((w) => ({ text: w.text, f: Math.round(w.start * FPS) - from }));
      return { id: s.id, text: SCRIPT[i].text, from, frames, words };
    });
  }
  let from = 0;
  return SCRIPT.map((s) => {
    const frames = Math.round(s.sec * FPS);
    const t = { id: s.id, text: s.text, from, frames, words: fakeWords(s.text, frames) };
    from += frames;
    return t;
  });
})();

export const TOTAL_FRAMES = TIMELINE[TIMELINE.length - 1].from + TIMELINE[TIMELINE.length - 1].frames;

// ---------- synchronisation sur les mots ----------
const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
const WordsCtx = createContext<Word[]>([]);

// Image (locale à la scène) où le mot commençant par `key` est prononcé
const useAt = (key: string, fallback: number) => {
  const words = useContext(WordsCtx);
  const k = norm(key);
  const w = words.find((x) => norm(x.text).startsWith(k));
  return w ? Math.max(0, w.f - 3) : fallback;
};

// ---------- petits outils ----------
const useSpring = (delay = 0, damping = 14) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping } });
};

const Title: React.FC<{
  children: React.ReactNode;
  size?: number;
  color?: string;
  delay?: number;
  from?: "left" | "right" | "up" | "pop";
  style?: React.CSSProperties;
}> = ({ children, size = 120, color = "white", delay = 0, from = "up", style }) => {
  const p = useSpring(delay);
  const t =
    from === "left"
      ? `translateX(${(1 - p) * -700}px)`
      : from === "right"
        ? `translateX(${(1 - p) * 700}px)`
        : from === "pop"
          ? `scale(${0.3 + 0.7 * p})`
          : `translateY(${(1 - p) * 80}px)`;
  return (
    <div
      style={{
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: size,
        color,
        lineHeight: 1.02,
        letterSpacing: -2,
        textAlign: "center",
        textTransform: "uppercase",
        opacity: Math.min(1, p * 1.5),
        transform: t,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const Chip: React.FC<{ children: React.ReactNode; delay: number; filled?: boolean }> = ({
  children,
  delay,
  filled,
}) => {
  const p = useSpring(delay, 12);
  return (
    <div
      style={{
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: 46,
        color: "white",
        padding: "18px 34px",
        borderRadius: 999,
        border: `4px solid ${RED}`,
        background: filled ? RED : "rgba(227,18,27,0.12)",
        textTransform: "uppercase",
        opacity: Math.min(1, p * 1.5),
        transform: `scale(${0.6 + 0.4 * p})`,
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </div>
  );
};

// Fond futuriste : halo, sol quadrillé en perspective, particules, balayage lumineux
const Background: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: DARK, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% ${38 + 6 * Math.sin(frame / 60)}%, rgba(227,18,27,0.42), rgba(11,11,13,0) 58%)`,
        }}
      />
      {/* sol quadrillé en perspective qui défile vers la caméra */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.55 }}>
        <defs>
          <linearGradient id="floorFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="black" stopOpacity={1} />
            <stop offset="100%" stopColor="black" stopOpacity={0} />
          </linearGradient>
        </defs>
        {Array.from({ length: 21 }).map((_, i) => {
          const x = -1600 + i * 214;
          return <line key={`v${i}`} x1={540} y1={1260} x2={x} y2={1920} stroke={RED} strokeWidth={2} opacity={0.5} />;
        })}
        {Array.from({ length: 12 }).map((_, i) => {
          const t = ((i + ((frame / 20) % 1)) / 12) ** 2.2;
          const y = 1260 + t * 660;
          return <line key={`h${i}`} x1={0} y1={y} x2={1080} y2={y} stroke={RED} strokeWidth={1 + 3 * t} opacity={0.15 + 0.6 * t} />;
        })}
        <rect x={0} y={1250} width={1080} height={120} fill="url(#floorFade)" />
      </svg>
      {/* particules dorées */}
      {Array.from({ length: 26 }).map((_, i) => {
        const x = (i * 397) % 1080;
        const speed = 0.6 + ((i * 7) % 10) / 10;
        const y = 1920 - ((frame * speed * 3 + i * 211) % 2100);
        const o = 0.15 + 0.35 * Math.abs(Math.sin(frame / 20 + i));
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: 6, height: 6, borderRadius: 3, background: GOLD, opacity: o, boxShadow: `0 0 12px ${GOLD}` }} />;
      })}
      {/* balayage lumineux diagonal */}
      <div
        style={{
          position: "absolute",
          top: -400,
          left: ((frame * 9) % 2600) - 900,
          width: 220,
          height: 2800,
          transform: "rotate(18deg)",
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)",
        }}
      />
      {/* lignes de balayage écran */}
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0 2px, transparent 2px 5px)" }} />
      {/* cadre HUD */}
      {[
        { left: 40, top: 400, r: "0deg" },
        { right: 40, top: 400, r: "90deg" },
        { right: 40, top: 1080, r: "180deg" },
        { left: 40, top: 1080, r: "270deg" },
      ].map((c, i) => (
        <div key={i} style={{ position: "absolute", ...c, width: 60, height: 60, borderTop: `4px solid ${RED}`, borderLeft: `4px solid ${RED}`, transform: `rotate(${c.r})`, opacity: 0.7 }} />
      ))}
    </AbsoluteFill>
  );
};

// Logo Rythmik Hits : ouverture animée (grand au centre, éclat lumineux),
// puis il se range en médaillon en haut pour toute la vidéo.
const Brand: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = spring({ frame, fps: FPS, config: { damping: 11 } });
  const fly = spring({ frame: frame - 16, fps: FPS, config: { damping: 16 } });
  const size = interpolate(fly, [0, 1], [420, 130]);
  const top = interpolate(fly, [0, 1], [620, 300]);
  const glow = 0.5 + 0.5 * Math.sin(frame / 12);
  const sweep = interpolate(frame, [2, 18], [-1.2, 1.2], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ring = interpolate(frame, [0, 14], [0, 1], { extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ position: "relative", width: size, height: size, transform: `scale(${pop})` }}>
        {/* onde de choc à l'apparition */}
        <div style={{ position: "absolute", inset: -40 * ring, borderRadius: "50%", border: `6px solid ${GOLD}`, opacity: 1 - ring }} />
        <Img
          src={staticFile("logo.png")}
          style={{
            width: size,
            height: size,
            borderRadius: size / 2,
            objectFit: "cover",
            border: `${Math.max(5, size / 26)}px solid ${RED}`,
            boxShadow: `0 0 ${20 + 30 * glow}px rgba(242,193,78,0.6)`,
          }}
        />
        {/* reflet lumineux qui traverse le logo */}
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: 0, bottom: 0, width: "40%", left: `${30 + sweep * 60}%`, transform: "skewX(-20deg)", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.65), transparent)" }} />
        </div>
      </div>
    </div>
  );
};

// Étalonnage cinéma : vignettage, grain de film animé, éclat de lumière à chaque changement de scène
const CinemaFX: React.FC = () => {
  const frame = useCurrentFrame();
  const sinceCut = Math.min(...TIMELINE.map((t) => (frame >= t.from ? frame - t.from : 999)));
  const leak = sinceCut < 14 ? Math.sin((sinceCut / 14) * Math.PI) : 0;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,0.55) 100%)" }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.05, mixBlendMode: "overlay" }}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={frame % 60} />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
      <AbsoluteFill
        style={{
          opacity: leak * 0.55,
          background: "linear-gradient(115deg, rgba(242,193,78,0.0) 20%, rgba(242,193,78,0.55) 45%, rgba(227,18,27,0.35) 60%, rgba(0,0,0,0) 80%)",
          mixBlendMode: "screen",
        }}
      />
    </AbsoluteFill>
  );
};

// Carte de fin, dans le style des visuels Rythmik Hits
const END_FRAMES = 60;
const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const start = TOTAL_FRAMES - END_FRAMES;
  if (frame < start) return null;
  const f = frame - start;
  const bg = interpolate(f, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  const logo = spring({ frame: f - 4, fps: FPS, config: { damping: 12 } });
  const btn = spring({ frame: f - 16, fps: FPS, config: { damping: 14 } });
  return (
    <AbsoluteFill style={{ background: `rgba(11,11,13,${0.92 * bg})`, alignItems: "center", justifyContent: "center", gap: 50, display: "flex", flexDirection: "column" }}>
      <Img src={staticFile("logo.png")} style={{ width: 520, height: 520, borderRadius: 40, objectFit: "cover", border: `6px solid ${GOLD}`, boxShadow: "0 0 80px rgba(242,193,78,0.55)", transform: `scale(${logo}) rotate(${(1 - logo) * 8}deg)` }} />
      <div style={{ background: RED, color: "white", fontFamily: FONT, fontWeight: 900, fontSize: 46, padding: "22px 50px", borderRadius: 999, letterSpacing: 1, transform: `scale(${btn})` }}>
        À LIRE SUR RYTHMIKHITS.COM
      </div>
    </AbsoluteFill>
  );
};

// ---------- caméra virtuelle : un angle et un mouvement différents par scène ----------
const SceneCtx = createContext<{ id: string; frames: number }>({ id: "", frames: 1 });

type Cam = { x: number; y: number; z: number; rx: number; ry: number; rz: number; s: number };
const CAMERAS: Record<string, [Cam, Cam]> = {
  // [départ, arrivée]
  hook: [{ x: 0, y: 40, z: -500, rx: 18, ry: 0, rz: 0, s: 1 }, { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1 }], // travelling avant
  intro: [{ x: 120, y: 0, z: 0, rx: 0, ry: -14, rz: 0, s: 1 }, { x: -60, y: 0, z: 0, rx: 0, ry: 10, rz: 0, s: 1 }], // travelling latéral
  rumba1: [{ x: 0, y: -60, z: -200, rx: 42, ry: 0, rz: 0, s: 1 }, { x: 0, y: 0, z: 0, rx: 10, ry: 0, rz: 0, s: 1 }], // plongée type carte
  rumba2: [{ x: 0, y: 0, z: -120, rx: 0, ry: 22, rz: 0, s: 1 }, { x: 0, y: 0, z: 0, rx: 0, ry: -16, rz: 0, s: 1 }], // orbite
  unesco: [{ x: 0, y: 120, z: -300, rx: -24, ry: 0, rz: 0, s: 1 }, { x: 0, y: 0, z: 60, rx: -4, ry: 0, rz: 0, s: 1 }], // contre-plongée
  ndo1: [{ x: 0, y: -110, z: 0, rx: 22, ry: 0, rz: 0, s: 1 }, { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1 }], // grue qui descend
  ndo2: [{ x: -40, y: 0, z: 0, rx: 0, ry: -6, rz: -2, s: 1.04 }, { x: 40, y: 0, z: 0, rx: 0, ry: 6, rz: 2, s: 1.04 }], // caméra épaule
  debat: [{ x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: -7, s: 1.08 }, { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 5, s: 1 }], // angle hollandais
  resume: [{ x: 0, y: 0, z: 200, rx: 0, ry: 0, rz: 0, s: 1 }, { x: 0, y: 0, z: -160, rx: 6, ry: 0, rz: 0, s: 1 }], // recul large
  cta: [{ x: 0, y: 60, z: -400, rx: 12, ry: 0, rz: 0, s: 1 }, { x: 0, y: 0, z: 40, rx: 0, ry: 0, rz: 0, s: 1 }], // poussée finale
};

const Camera: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { id, frames } = useContext(SceneCtx);
  const words = useContext(WordsCtx);
  const [a, b] = CAMERAS[id] ?? CAMERAS.hook;
  const k = interpolate(frame, [0, frames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const L = (u: number, v: number) => u + (v - u) * k;
  // petit « zoom punch » sur chaque mot clé prononcé
  let punch = 0;
  for (const w of words) {
    const d = frame - w.f;
    if (d >= 0 && d < 10 && /^[A-ZÀ-Ü0-9]/.test(w.text)) punch = Math.max(punch, Math.sin((d / 10) * Math.PI) * 0.035);
  }
  const shake = id === "ndo2" ? Math.sin(frame / 2.3) * 3 : 0;
  return (
    <div style={{ position: "absolute", inset: 0, perspective: 1400, perspectiveOrigin: "50% 45%" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transformStyle: "preserve-3d",
          transform: `translate3d(${L(a.x, b.x) + shake}px, ${L(a.y, b.y)}px, ${L(a.z, b.z)}px) rotateX(${L(a.rx, b.rx)}deg) rotateY(${L(a.ry, b.ry)}deg) rotateZ(${L(a.rz, b.rz)}deg) scale(${L(a.s, b.s) + punch})`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

const Stage: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 40 }) => (
  <Camera>
    <div
      style={{
        position: "absolute",
        top: 430,
        height: 690,
        left: 60,
        right: 60,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap,
      }}
    >
      {children}
    </div>
  </Camera>
);

// ---------- sous-titres : le mot prononcé s'allume en jaune ----------
const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const words = useContext(WordsCtx);
  if (!words.length) return null;
  const chunks: Word[][] = [];
  let cur: Word[] = [];
  for (const w of words) {
    cur.push(w);
    if (cur.length >= 4 || /[.,;:?!…]$/.test(w.text)) {
      chunks.push(cur);
      cur = [];
    }
  }
  if (cur.length) chunks.push(cur);
  const current = [...chunks].reverse().find((c) => c[0].f - 2 <= frame) ?? chunks[0];
  const active = [...current].reverse().find((w) => w.f - 1 <= frame);
  return (
    <div
      style={{
        position: "absolute",
        top: 1135,
        left: 60,
        right: 60,
        textAlign: "center",
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: 62,
        lineHeight: 1.18,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        columnGap: 30,
      }}
    >
      {current.map((w, i) => {
        const on = w === active;
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              color: on ? YELLOW : "white",
              transform: `scale(${on ? 1.12 : 1})`,
              WebkitTextStroke: "10px black",
              paintOrder: "stroke fill",
              textShadow: on ? "0 0 24px rgba(255,224,58,0.55)" : "0 6px 18px rgba(0,0,0,0.7)",
            }}
          >
            {w.text}
          </span>
        );
      })}
    </div>
  );
};

// ---------- scènes ----------
const Hook = () => (
  <Stage gap={10}>
    <Title from="left" size={170}>Rumba</Title>
    <Title from="pop" delay={useAt("ou", 8)} size={110} color={RED}>vs</Title>
    <Title from="right" delay={useAt("ndombolo", 14)} size={150}>Ndombolo</Title>
    <Title delay={useAt("difference", 30)} size={56} color={YELLOW} style={{ marginTop: 40 }}>
      quelle différence ?
    </Title>
  </Stage>
);

const Intro = () => {
  const frame = useCurrentFrame();
  const neq = useAt("pourtant", 12);
  return (
    <Stage>
      <div style={{ display: "flex", gap: 50, alignItems: "center" }}>
        <Chip delay={0} filled>Rumba</Chip>
        <Title delay={neq} from="pop" size={140} color={YELLOW} style={{ transform: `rotate(${Math.sin(frame / 3) * 4}deg)` }}>
          ≠
        </Title>
        <Chip delay={6} filled>Ndombolo</Chip>
      </div>
      <Title delay={useAt("deux", 24)} size={64}>2 univers</Title>
      <Title delay={useAt("musique", 32)} size={64} color={RED}>de la musique congolaise</Title>
    </Stage>
  );
};

const Rumba1 = () => {
  const frame = useCurrentFrame();
  const kin = useAt("kinshasa", 20);
  const brz = useAt("brazzaville", 28);
  const yr = useAt("annees", 40);
  const draw = interpolate(frame, [kin, brz + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const year = Math.round(interpolate(frame, [yr, yr + 40], [1900, 1940], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  return (
    <Stage>
      <Title size={90} color={RED}>Rumba congolaise</Title>
      <div style={{ position: "relative", width: 900, height: 330 }}>
        <svg width={900} height={330} style={{ position: "absolute" }}>
          <path
            d="M450 0 C 380 80, 520 160, 450 240 S 420 320, 450 330"
            stroke="#4DA3FF"
            strokeWidth={14}
            fill="none"
            strokeDasharray={600}
            strokeDashoffset={600 * (1 - draw)}
            strokeLinecap="round"
          />
        </svg>
        <div style={{ position: "absolute", left: 0, top: 110, width: 360 }}>
          <Chip delay={kin}>Kinshasa</Chip>
        </div>
        <div style={{ position: "absolute", right: 0, top: 110, width: 360, display: "flex", justifyContent: "flex-end" }}>
          <Chip delay={brz}>Brazzaville</Chip>
        </div>
        <div style={{ position: "absolute", top: 290, left: 500, fontFamily: FONT, color: "#9CCBFF", fontSize: 30, fontWeight: 700, opacity: draw }}>
          fleuve Congo
        </div>
      </div>
      <Title delay={yr} size={72}>fin des années {year}</Title>
    </Stage>
  );
};

const Rumba2 = () => {
  const frame = useCurrentFrame();
  const seben = useAt("seben", 105);
  const fast = useAt("accelere", seben + 20);
  const speed = frame > fast ? 2.6 : 9;
  return (
    <Stage gap={30}>
      <Chip delay={0}>Guitares mélodieuses</Chip>
      <Chip delay={useAt("chant", 25)}>Chant posé</Chip>
      <Chip delay={useAt("histoires", 50)}>Histoires d'amour</Chip>
      <Title delay={seben} from="pop" size={150} color={YELLOW}>Seben</Title>
      <div style={{ display: "flex", gap: 12, height: 120, alignItems: "flex-end", opacity: frame > seben ? 1 : 0 }}>
        {Array.from({ length: 14 }).map((_, i) => (
          <div key={i} style={{ width: 34, borderRadius: 6, background: RED, height: 20 + 100 * Math.abs(Math.sin(frame / speed + i)) }} />
        ))}
      </div>
    </Stage>
  );
};

const Unesco = () => {
  const frame = useCurrentFrame();
  const glow = 0.5 + 0.5 * Math.sin(frame / 8);
  return (
    <Stage>
      <Title from="pop" size={260} color={RED} style={{ textShadow: `0 0 ${40 * glow}px rgba(227,18,27,0.8)` }}>2021</Title>
      <Title delay={useAt("unesco", 15)} size={80}>UNESCO</Title>
      <Title delay={useAt("patrimoine", 25)} size={52} color={YELLOW}>patrimoine culturel immatériel de l'humanité</Title>
    </Stage>
  );
};

const Ndo1 = () => {
  const frame = useCurrentFrame();
  const sk = useAt("soukous", 20);
  const arrow = interpolate(frame, [sk, sk + 25], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Stage>
      <Title size={90} color="#BBBBBB">Soukous</Title>
      <div style={{ fontFamily: FONT, fontSize: 120, color: RED, transform: `translateY(${(1 - arrow) * -40}px)`, opacity: arrow }}>↓</div>
      <Title delay={sk + 20} from="pop" size={130} color={RED}>Ndombolo</Title>
      <div style={{ display: "flex", gap: 24 }}>
        <Chip delay={useAt("annees", 60)}>Années 1990</Chip>
        <Chip delay={useAt("rdc", 68)}>RDC</Chip>
      </div>
    </Stage>
  );
};

const Meter: React.FC<{ label: string; period: number; delay: number }> = ({ label, period, delay }) => {
  const frame = useCurrentFrame();
  const angle = 35 * Math.sin((frame / period) * Math.PI * 2);
  const p = useSpring(delay);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", opacity: p }}>
      <div style={{ position: "relative", width: 260, height: 260 }}>
        <div
          style={{
            position: "absolute",
            left: 125,
            top: 20,
            width: 10,
            height: 220,
            background: RED,
            borderRadius: 5,
            transformOrigin: "bottom center",
            transform: `rotate(${angle}deg)`,
          }}
        />
        <div style={{ position: "absolute", left: 100, top: 220, width: 60, height: 40, background: "white", borderRadius: 10 }} />
      </div>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 44, color: "white", marginTop: 10 }}>{label}</div>
    </div>
  );
};

const Ndo2 = () => (
  <Stage gap={36}>
    <div style={{ display: "flex", gap: 80 }}>
      <Meter label="Rumba : posé" period={45} delay={0} />
      <Meter label="Ndombolo : rapide" period={14} delay={8} />
    </div>
    <div style={{ display: "flex", gap: 24 }}>
      <Chip delay={useAt("atalaku", 45)} filled>Atalaku</Chip>
      <Chip delay={useAt("hanches", 85)} filled>Hanches</Chip>
    </div>
  </Stage>
);

const Debat = () => {
  const frame = useCurrentFrame();
  return (
    <Stage>
      <Title from="pop" size={300} color={RED} style={{ transform: `rotate(${Math.sin(frame / 10) * 6}deg)` }}>?</Title>
      <div style={{ display: "flex", gap: 24 }}>
        <Chip delay={useAt("radja", 30)}>Radja Kula</Chip>
        <Chip delay={useAt("wenge", 45)}>Wenge Musica</Chip>
      </div>
      <Title delay={useAt("divise", 70)} size={54} color={YELLOW}>origine encore débattue</Title>
    </Stage>
  );
};

const Card: React.FC<{ top: string; bottom: string; bg: string; delay: number; split: number }> = ({ top, bottom, bg, delay, split }) => (
  <div
    style={{
      flex: 1,
      height: 560,
      background: bg,
      borderRadius: 30,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: 20,
      transform: `scaleY(${split})`,
    }}
  >
    <Title delay={delay} size={70}>{top}</Title>
    <Title delay={delay + 10} size={50} color={YELLOW} style={{ marginTop: 30 }}>{bottom}</Title>
  </div>
);

const Resume = () => {
  const frame = useCurrentFrame();
  const split = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  return (
    <Stage>
      <div style={{ display: "flex", gap: 30, width: "100%" }}>
        <Card top="Rumba" bottom="la racine" bg="#1E1E22" delay={useAt("rumba", 45)} split={split} />
        <Card top="Ndombolo" bottom="l'énergie de la piste" bg={RED} delay={useAt("ndombolo", 95)} split={split} />
      </div>
    </Stage>
  );
};

const Cta = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + 0.04 * Math.sin(frame / 5);
  const sub = useAt("abonne", 95);
  return (
    <Stage gap={34}>
      <div style={{ display: "flex", gap: 24 }}>
        <div style={{ outline: Math.floor(frame / 12) % 2 === 0 ? `6px solid ${YELLOW}` : "none", borderRadius: 999, outlineOffset: 6 }}>
          <Chip delay={0} filled>A ▸ Team rumba</Chip>
        </div>
        <div style={{ outline: Math.floor(frame / 12) % 2 === 1 ? `6px solid ${YELLOW}` : "none", borderRadius: 999, outlineOffset: 6 }}>
          <Chip delay={useAt("ndombolo", 12)} filled>B ▸ Team ndombolo</Chip>
        </div>
      </div>
      <Title delay={useAt("commentaire", 50)} size={70}>Dis-le en commentaire 👇</Title>
      <div style={{ display: "flex", alignItems: "center", gap: 24, transform: `scale(${pulse})` }}>
        <Img
          src={staticFile("logo.png")}
          style={{ width: 150, height: 150, borderRadius: 30, objectFit: "cover", border: `4px solid ${GOLD}`, boxShadow: "0 0 40px rgba(242,193,78,0.6)", opacity: Math.min(1, Math.max(0, (frame - sub) / 8)) }}
        />
        <Title delay={sub} from="pop" size={76} color={YELLOW}>@rythmikhits</Title>
      </div>
      <Title delay={sub + 10} size={44} color="#DDDDDD">abonne-toi pour plus de musique</Title>
    </Stage>
  );
};

const VISUALS: Record<string, React.FC> = {
  hook: Hook,
  intro: Intro,
  rumba1: Rumba1,
  rumba2: Rumba2,
  unesco: Unesco,
  ndo1: Ndo1,
  ndo2: Ndo2,
  debat: Debat,
  resume: Resume,
  cta: Cta,
};

// Transition « whip » : la scène arrive et repart avec un flou de mouvement
const SceneFade: React.FC<{ frames: number; children: React.ReactNode }> = ({ frames, children }) => {
  const frame = useCurrentFrame();
  const inK = interpolate(frame, [0, 8], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const outK = interpolate(frame, [frames - 7, frames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.cubic) });
  const x = inK * 260 - outK * 260;
  const blur = (inK + outK) * 18;
  const o = 1 - Math.max(inK, outK) * 0.9;
  return <AbsoluteFill style={{ opacity: o, transform: `translateX(${x}px)`, filter: `blur(${blur}px)` }}>{children}</AbsoluteFill>;
};

// ---------- présentateur : position, cadrage, expression et gestes selon la narration ----------
const SIZES = { wide: 300, medium: 370, close: 470 };
const placement = (i: number) => {
  const d = DIRECTION[TIMELINE[i].id];
  const w = SIZES[d.size];
  const left = d.pos === "left" ? 10 : d.pos === "right" ? 1080 - w - 10 : (1080 - w) / 2;
  const top = d.size === "close" ? 1150 : d.size === "medium" ? 1200 : 1250;
  return { w, left, top };
};

const Presenter: React.FC = () => {
  const frame = useCurrentFrame();
  const idx = Math.max(0, TIMELINE.findIndex((t) => frame >= t.from && frame < t.from + t.frames));
  const sc = TIMELINE[idx];
  const prev = placement(Math.max(0, idx - 1));
  const next = placement(idx);
  // déplacement fluide vers la nouvelle place au début de chaque scène
  const k = idx === 0 ? 1 : spring({ frame: frame - sc.from, fps: FPS, config: { damping: 18 } });
  const w = prev.w + (next.w - prev.w) * k;
  const left = prev.left + (next.left - prev.left) * k;
  const top = prev.top + (next.top - prev.top) * k;
  const d = DIRECTION[sc.id];

  let open: number;
  let round = 0.5;
  let intensity = 0;
  if (HAS_VOICE && voice.amp) {
    const a = voice.amp[frame] ?? 0;
    open = a < 0.07 ? 0 : Math.min(1, a * 1.3);
    round = voice.round?.[frame] ?? 0.5;
    // intensité = énergie moyenne de la voix sur ~0,5 s : il se rapproche quand ça s'anime
    let sum = 0;
    for (let i = frame - 15; i <= frame; i++) sum += voice.amp[Math.max(0, i)] ?? 0;
    intensity = sum / 16;
  } else {
    open = fakeMouth(frame, frame - sc.from > 4);
  }
  // petit zoom sur les mots clés (mots en majuscule : noms propres, dates)
  let punch = 0;
  for (const wd of sc.words) {
    const dd = frame - sc.from - wd.f;
    if (dd >= 0 && dd < 12 && /^[A-ZÀ-Ü0-9]/.test(wd.text)) punch = Math.max(punch, Math.sin((dd / 12) * Math.PI) * 0.06);
  }
  const zoom = 0.94 + 0.16 * intensity + punch;
  const local = frame - sc.from;
  const pose: Pose = idx === 0 && local < 45 ? "wave" : idx === TIMELINE.length - 1 && local > sc.frames - 90 ? "wave" : (d.pose as Pose);
  const expr: Expr = sc.text.includes("?") && local < 25 ? "surprised" : (d.expr as Expr);
  const enter = spring({ frame, fps: FPS, config: { damping: 13 } });
  return (
    <div style={{ position: "absolute", left, top: top + (1 - enter) * 500, width: w, transform: `scale(${zoom})`, transformOrigin: "50% 100%" }}>
      <Host open={open} round={round} expr={expr} pose={pose} width={w} />
    </div>
  );
};

// Bandeau du chroniqueur, comme à la télé (pendant l'introduction)
const LowerThird: React.FC = () => {
  const frame = useCurrentFrame();
  const inP = spring({ frame: frame - 15, fps: FPS, config: { damping: 15 } });
  const out = interpolate(frame, [TIMELINE[0].frames - 15, TIMELINE[0].frames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const x = (1 - inP) * -600 - out * 600;
  return (
    <div style={{ position: "absolute", left: 50, top: 1280, transform: `translateX(${x}px)`, display: "flex", flexDirection: "column", gap: 6 }}>
      <div style={{ background: RED, color: "white", fontFamily: FONT, fontWeight: 900, fontSize: 40, padding: "8px 20px", letterSpacing: 2 }}>GUILLAUME</div>
      <div style={{ background: "rgba(255,255,255,0.92)", color: DARK, fontFamily: FONT, fontWeight: 700, fontSize: 28, padding: "6px 20px" }}>Chroniqueur · Rythmik Hits</div>
    </div>
  );
};

export const RumbaNdombolo: React.FC = () => (
  <AbsoluteFill>
    <Background />
    {HAS_VOICE ? <Html5Audio src={staticFile(voice.mix ?? voice.audio!)} /> : null}
    {TIMELINE.map((s) => {
      const V = VISUALS[s.id];
      return (
        <Sequence key={s.id} from={s.from} durationInFrames={s.frames} name={s.id}>
          <SceneCtx.Provider value={{ id: s.id, frames: s.frames }}>
            <WordsCtx.Provider value={s.words}>
              <SceneFade frames={s.frames}>
                <V />
              </SceneFade>
              <ItemCard id={s.id} at={(key) => s.words.find((w) => norm(w.text).startsWith(norm(key)))?.f ?? 20} />
              <Captions />
            </WordsCtx.Provider>
          </SceneCtx.Provider>
        </Sequence>
      );
    })}
    <Presenter />
    <GameLayer timeline={TIMELINE} norm={norm} />
    <LowerThird />
    <Brand />
    <CinemaFX />
    <EndCard />
  </AbsoluteFill>
);
