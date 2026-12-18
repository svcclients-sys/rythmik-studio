import React from "react";
import { AbsoluteFill, Html5Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import SCRIPT from "./script.json";
import VOICE from "./voice.json";
import { Brand, Captions, Cue, EndCard, FONT, GOLD, RED, Scene, Sfx, Voice, WordsCtx, buildTimeline, keyFrame, totalFrames, useAt, useIn } from "../../studio/engine";
import { Camera, Pop, Shot, card, makeCuts } from "../../studio/kit";

// Rythmik Hits — RÉCIT « Fally Ipupa : deux fronts judiciaires, une convocation, un concert » (~75 s)
// Sources : mediacongo.net 170312 (indignité, 27/11, Ngaliema, motif selon sources judiciaires, renvoi 18/12) ; mbote.cd 209571, 209983 ;
// afrique-sur7.fr (Keyna, fin août 2026, Abidjan) ; digitalcongo.org 8435, arts.cd, strong2kinmoov.com 06/09/2023, mediacongo.net 127193
// (procès diffamation 2023, Vivendi, disque d'or, affaire suspendue) ; CPJ via radiofree.org 07/10/2026 (3 octobre, 4 hommes en civil,
// évacuation en France) ; document de convocation du 04/12/2026 fourni par l'utilisateur (diffusé en ligne, non authentifié) ;
// ing.arena.brussels + mbote.cd 209390 (11-12/12, Black Friday −25 %).
// Images : miniature officielle « Sans limite » (chaîne YouTube @fallyipupa, vérifiée par oEmbed) ; document recadré (sans visages).

const voice = VOICE as Voice;
export const TL: Scene[] = buildTimeline(SCRIPT, voice);
export const FALLY_SAGA_FRAMES = totalFrames(TL);

const SHOTS: Record<string, Shot[]> = {
  hook: [{ zone: "screen", size: "medium", pos: "right", expr: "serious", pose: "lean", yaw: -0.3, look: -0.8 }],
  filles: [
    { zone: "console", size: "medium", pos: "left", expr: "serious", pose: "explain", yaw: 0.3, look: 0.8, light: "cool" },
    { key: "indignite", zone: "console", size: "medium", pos: "left", expr: "thinking", pose: "point", yaw: 0.4, look: 1, light: "cool" },
  ],
  pension: [{ zone: "vinyl", size: "wide", pos: "right", expr: "thinking", pose: "open", yaw: -0.4, look: -1, light: "soft" }],
  keyna: [{ zone: "vinyl", size: "medium", pos: "right", expr: "serious", pose: "explain", yaw: -0.3, look: -0.8, light: "soft" }],
  audience: [{ zone: "screen", size: "medium", pos: "left", expr: "neutral", pose: "count", yaw: 0.3, look: 0.8 }],
  sey2023: [
    { zone: "console", size: "close", pos: "center", expr: "surprised", pose: "lean", light: "cool" },
    { key: "2023", zone: "console", size: "medium", pos: "right", expr: "serious", pose: "explain", yaw: -0.3, look: -0.8, light: "cool" },
  ],
  sey2026: [{ zone: "console", size: "wide", pos: "right", expr: "serious", pose: "open", yaw: -0.4, look: -1, light: "cool" }],
  convoc: [
    { zone: "screen", size: "medium", pos: "right", expr: "thinking", pose: "point", yaw: -0.4, look: -1 },
    { key: "motif", zone: "screen", size: "medium", pos: "right", expr: "serious", pose: "explain", yaw: -0.2, look: -0.4 },
  ],
  ing: [{ zone: "screen", size: "medium", pos: "left", expr: "warm", pose: "explain", yaw: 0.3, look: 0.8 }],
  cta: [{ zone: "screen", size: "close", pos: "center", expr: "smile", pose: "ask" }],
};
const CUTS = makeCuts(TL, SHOTS, FALLY_SAGA_FRAMES);

const Credit: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ fontSize: 18, color: "rgba(255,255,255,0.6)", marginTop: 6, fontFamily: FONT }}>{children}</div>
);
const Chip: React.FC<{ at: number; children: React.ReactNode; color?: string }> = ({ at, children, color = GOLD }) => {
  const p = useIn(at, 11);
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{ ...card, padding: "8px 18px", fontWeight: 900, fontSize: 30, borderColor: color, opacity: p, transform: `translateX(${(1 - p) * 80}px)`, whiteSpace: "nowrap" }}>{children}</div>
  );
};

// ---------- scènes ----------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const a = useAt("deux", 8);
  const b = useAt("convocation", 40);
  const c = useAt("concert", 70);
  const z = 1 + f * 0.0015;
  return (
    <>
      <Pop at={1} style={{ left: 60, top: 370, width: 460 }}>
        <div style={{ ...card, overflow: "hidden", padding: 0 }}>
          <div style={{ height: 380, overflow: "hidden" }}>
            <Img src={staticFile("fally-saga/fally_sanslimite.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${z})` }} />
          </div>
          <div style={{ padding: "6px 14px 10px" }}><Credit>Image : clip officiel « Sans limite » · YouTube Fally Ipupa</Credit></div>
        </div>
      </Pop>
      <div style={{ position: "absolute", left: 60, top: 850, display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-start" }}>
        <Chip at={a} color={RED}>2 FRONTS JUDICIAIRES</Chip>
        <Chip at={b}>1 CONVOCATION</Chip>
        <Chip at={c}>1 CONCERT SOUS PRESSION</Chip>
      </div>
    </>
  );
};

const Filles: React.FC = () => {
  const f = useCurrentFrame();
  const d = useAt("27", 40);
  const ind = useAt("indignite", 110);
  const tp = useAt("tribunal", 160);
  return (
    <>
      <Pop at={4} style={{ left: 540, top: 360 }}>
        <div style={{ ...card, padding: "6px 16px", fontWeight: 900, fontSize: 26, color: RED, borderColor: RED }}>FRONT 1 · SES FILLES</div>
      </Pop>
      <Pop at={d} from="right" style={{ left: 540, top: 430, width: 500 }}>
        <div style={{ ...card, padding: "18px 22px", background: "rgba(250,246,236,0.96)", color: "#1b1b1b", border: "none" }}>
          <div style={{ fontWeight: 800, fontSize: 20, letterSpacing: 2, color: "#555" }}>PROCÉDURE JUDICIAIRE</div>
          <div style={{ fontWeight: 900, fontSize: 36, marginTop: 6 }}>Fally Ipupa</div>
          <div style={{ fontSize: 24, color: "#444" }}>contre Keyna et Kelyah Ipupa</div>
          <div style={{ height: 2, background: "#ccc", margin: "12px 0" }} />
          <div style={{ fontSize: 26 }}>Depuis le <b>27 novembre 2026</b></div>
          <div style={{ fontSize: 30, fontWeight: 900, color: RED, opacity: f >= ind ? 1 : 0.15 }}>Procédure en indignité</div>
          <div style={{ fontSize: 24, marginTop: 4, opacity: f >= tp ? 1 : 0.15 }}>Tribunal de paix · Kinshasa-Ngaliema</div>
        </div>
      </Pop>
    </>
  );
};

const Pension: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt("selon", 6);
  const ar = useAt("arrete", 170);
  const cross = interpolate(f, [ar, ar + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Pop at={at} from="left" style={{ left: 50, top: 400, width: 540 }}>
        <div style={{ ...card, padding: "10px 18px", fontSize: 24, fontWeight: 700, color: "rgba(255,255,255,0.8)" }}>
          Selon des sources judiciaires · <span style={{ color: GOLD }}>Mediacongo</span>
        </div>
      </Pop>
      <Pop at={at + 25} from="left" style={{ left: 50, top: 490, width: 540 }}>
        <div style={{ ...card, padding: "18px 22px", borderRadius: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 54, height: 54, borderRadius: 27, background: "linear-gradient(135deg,#E1306C,#F77737)" }} />
            <div><div style={{ fontWeight: 900, fontSize: 28 }}>Kelyah</div><div style={{ fontSize: 20, color: "rgba(255,255,255,0.6)" }}>publication · réseaux sociaux</div></div>
          </div>
          <div style={{ marginTop: 14, fontSize: 32, fontWeight: 800 }}>« plus besoin de la pension, j'ai un travail »</div>
          <div style={{ fontSize: 20, color: "rgba(255,255,255,0.5)", marginTop: 6 }}>propos rapportés · illustration</div>
        </div>
      </Pop>
      <Pop at={ar - 10} style={{ left: 50, top: 820, width: 540, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
        <svg viewBox="0 0 120 120" width={120} height={120}>
          <circle cx={60} cy={60} r={44} fill={GOLD} /><text x={60} y={78} fontSize={50} fontWeight={900} textAnchor="middle" fill="#5a4310">$</text>
          <line x1={20} y1={20} x2={20 + 80 * cross} y2={20 + 80 * cross} stroke={RED} strokeWidth={12} strokeLinecap="round" />
        </svg>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 32, opacity: cross }}>Pension stoppée<br /><span style={{ fontSize: 24, color: GOLD }}>pour les deux filles</span></div>
      </Pop>
    </>
  );
};

const Keyna: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt("aout", 30);
  const ab = useAt("abidjan", 90);
  const plane = interpolate(f, [ab - 10, ab + 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Pop at={at} from="left" style={{ left: 50, top: 410, width: 560 }}>
      <div style={{ ...card, padding: "18px 22px" }}>
        <div style={{ color: GOLD, fontWeight: 800, fontSize: 24, letterSpacing: 3 }}>FIN AOÛT 2026</div>
        <svg viewBox="0 0 300 70" width="100%" height={90}>
          <line x1={20} y1={40} x2={280} y2={40} stroke="rgba(255,255,255,0.3)" strokeWidth={3} strokeDasharray="6 6" />
          <circle cx={280} cy={40} r={10} fill={RED} />
          <text x={280} y={20} fill="white" fontSize={16} fontWeight={800} textAnchor="end">Abidjan</text>
          <g transform={`translate(${20 + 250 * plane} 40) rotate(0)`}><path d="M-14 -4 L10 0 L-14 4 L-10 0 Z M-6 -12 L2 0 L-6 12 Z" fill={GOLD} /></g>
        </svg>
        <div style={{ fontSize: 30, fontWeight: 800 }}>Keyna : « je suis allée le voir… il ne m'a pas parlé »</div>
        <div style={{ fontSize: 20, color: "rgba(255,255,255,0.5)", marginTop: 6 }}>selon ses déclarations · Afrique Sur 7</div>
      </div>
    </Pop>
  );
};

const Audience: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt("audience", 4);
  const flip = interpolate(f, [at + 10, at + 22], [90, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Pop at={at} from="right" style={{ left: 600, top: 420, width: 400 }}>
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

const Sey2023: React.FC = () => {
  const f = useCurrentFrame();
  const y = useAt("2023", 60);
  const vi = useAt("vivendi", 150);
  const di = useAt("disque", 175);
  const su = useAt("suspendue", 220);
  const st = useIn(su, 9);
  return (
    <>
      <Pop at={4} style={{ left: 50, top: 360 }}>
        <div style={{ ...card, padding: "6px 16px", fontWeight: 900, fontSize: 26, color: RED, borderColor: RED }}>FRONT 2 · GAUTHIER SEY</div>
      </Pop>
      <Pop at={14} from="left" style={{ left: 50, top: 420, width: 520 }}>
        <div style={{ ...card, padding: "16px 20px", display: "flex", gap: 16, alignItems: "center" }}>
          <svg viewBox="0 0 80 80" width={90} height={90}><circle cx={40} cy={40} r={40} fill="#2a2f3a" /><circle cx={40} cy={32} r={14} fill="#556" /><path d="M14 70 Q40 44 66 70" fill="#556" /></svg>
          <div><div style={{ fontWeight: 900, fontSize: 36 }}>Gauthier Sey</div><div style={{ fontSize: 24, color: GOLD }}>patron de Netic News</div></div>
        </div>
      </Pop>
      <Pop at={y} from="left" style={{ left: 50, top: 590, width: 520 }}>
        <div style={{ ...card, padding: "16px 20px", position: "relative" }}>
          <div style={{ color: GOLD, fontWeight: 800, fontSize: 24, letterSpacing: 3 }}>2023 · PLAINTE POUR DIFFAMATION</div>
          <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
            <div style={{ padding: "6px 14px", borderRadius: 20, border: `2px solid ${GOLD}`, fontWeight: 800, fontSize: 26, opacity: f >= vi ? 1 : 0.15 }}>Contrat Vivendi ?</div>
            <div style={{ padding: "6px 14px", borderRadius: 20, border: `2px solid ${GOLD}`, fontWeight: 800, fontSize: 26, opacity: f >= di ? 1 : 0.15 }}>Disque d'or ?</div>
          </div>
          <div style={{ position: "absolute", right: -16, bottom: -40, border: `5px solid ${RED}`, color: RED, fontWeight: 900, fontSize: 34, padding: "2px 12px", borderRadius: 8, background: "rgba(0,0,0,0.5)", opacity: st, transform: `rotate(-10deg) scale(${2 - st})` }}>AFFAIRE SUSPENDUE</div>
        </div>
      </Pop>
    </>
  );
};

const Sey2026: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt("octobre", 6);
  const ci = useAt("civil", 80);
  const fr = useAt("france", 160);
  const step = (on: boolean, icon: React.ReactNode, t: string) => (
    <div style={{ display: "flex", alignItems: "center", gap: 14, opacity: on ? 1 : 0.15 }}>
      <div style={{ width: 64, height: 64, borderRadius: 32, background: "rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center" }}>{icon}</div>
      <div style={{ fontWeight: 800, fontSize: 30 }}>{t}</div>
    </div>
  );
  return (
    <Pop at={at} from="left" style={{ left: 50, top: 410, width: 560 }}>
      <div style={{ ...card, padding: "18px 22px", display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ color: GOLD, fontWeight: 800, fontSize: 24, letterSpacing: 3 }}>3 OCTOBRE 2026 · SELON LE CPJ</div>
        {step(f >= ci, <svg width={44} height={30} viewBox="0 0 44 30">{[0, 1, 2, 3].map((i) => <g key={i}><circle cx={6 + i * 11} cy={7} r={5} fill="#aab" /><rect x={1 + i * 11} y={13} width={10} height={16} rx={4} fill="#aab" /></g>)}</svg>, "Intercepté par 4 hommes en civil")}
        {step(f >= ci + 25, <svg width={34} height={34} viewBox="0 0 34 34"><rect x={12} y={2} width={10} height={30} fill={RED} /><rect x={2} y={12} width={30} height={10} fill={RED} /></svg>, "Frappé, puis hospitalisé")}
        {step(f >= fr, <svg width={40} height={30} viewBox="0 0 40 30"><path d="M2 14 L34 12 L38 15 L34 18 L2 16 Z M14 15 L22 2 L26 2 L22 15 Z M14 15 L22 28 L26 28 L22 15 Z" fill={GOLD} /></svg>, "Évacué en France")}
        <div style={{ fontSize: 20, color: "rgba(255,255,255,0.5)" }}>récit du journaliste rapporté par le CPJ</div>
      </div>
    </Pop>
  );
};

// le document fourni : zoom sur la date puis sur le service
const Convoc: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt("document", 30);
  const br = useAt("brigade", 110);
  const mo = useAt("motif", 170);
  const p = useIn(at, 12);
  // caméra sur le document : vue entière -> date (droite) -> service (bas gauche)
  const zx = interpolate(f, [at + 30, at + 55, br, br + 20], [0, -120, -120, 60], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const zy = interpolate(f, [at + 30, at + 55, br, br + 20], [0, 10, 10, -60], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const zs = interpolate(f, [at + 30, at + 55, mo, mo + 15], [1, 1.45, 1.45, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const hlDate = f >= at + 50 && f < br;
  const hlBrig = f >= br + 15 && f < mo;
  return (
    <>
      <div style={{ position: "absolute", left: 50, top: 380, width: 600, opacity: p, transform: `rotate(${-3 + 3 * p}deg) translateY(${(1 - p) * 60}px)`, fontFamily: FONT }}>
        <div style={{ ...card, padding: 10, background: "white", border: "none" }}>
          <div style={{ width: 580, height: 280, overflow: "hidden", position: "relative", borderRadius: 6 }}>
            <div style={{ position: "absolute", inset: 0, transform: `translate(${zx}px, ${zy}px) scale(${zs})`, transformOrigin: "center" }}>
              <Img src={staticFile("fally-saga/convocation.jpg")} style={{ width: 580, height: 280, objectFit: "cover" }} />
              <div style={{ position: "absolute", left: 325, top: 105, width: 175, height: 40, border: `4px solid ${RED}`, borderRadius: 8, opacity: hlDate ? 1 : 0 }} />
              <div style={{ position: "absolute", left: 60, top: 175, width: 230, height: 42, border: `4px solid ${RED}`, borderRadius: 8, opacity: hlBrig ? 1 : 0 }} />
            </div>
          </div>
        </div>
        <div style={{ ...card, marginTop: 10, padding: "8px 16px", fontSize: 22, fontWeight: 700, borderColor: RED }}>
          Document diffusé sur les réseaux sociaux · <span style={{ color: GOLD }}>non authentifié</span>
        </div>
      </div>
      <Pop at={mo} from="right" style={{ left: 50, top: 770, width: 570 }}>
        <div style={{ display: "flex", gap: 12 }}>
          <div style={{ ...card, padding: "10px 16px", fontWeight: 900, fontSize: 28 }}>MOTIF : <span style={{ color: GOLD }}>?</span></div>
          <div style={{ ...card, padding: "10px 16px", fontWeight: 900, fontSize: 26 }}>LIEN AVEC FALLY : <span style={{ color: RED }}>NON ÉTABLI</span></div>
        </div>
      </Pop>
      <Pop at={8} style={{ left: 700, top: 360 }}>
        <div style={{ ...card, padding: "10px 18px", textAlign: "center", borderColor: RED }}>
          <div style={{ fontWeight: 900, fontSize: 44, color: GOLD }}>9 DÉC.</div>
          <div style={{ fontWeight: 800, fontSize: 24 }}>13 h · Gombe</div>
        </div>
      </Pop>
    </>
  );
};

const Ing: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt("ing", 40);
  const bf = useAt("25", 140);
  const cut = interpolate(f, [bf, bf + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Pop at={at} from="right" style={{ left: 560, top: 410, width: 470 }}>
      <div style={{ ...card, padding: "18px 22px", textAlign: "center" }}>
        <div style={{ fontWeight: 900, fontSize: 50 }}>ING ARENA</div>
        <div style={{ fontSize: 26, color: "rgba(255,255,255,0.7)" }}>Bruxelles · ven. 11 et sam. 12 déc.</div>
        <div style={{ marginTop: 10, fontWeight: 800, fontSize: 26 }}>Black Friday · tous les billets</div>
        <div style={{ fontWeight: 900, fontSize: 92, color: RED, lineHeight: 1.05, opacity: cut, transform: `scale(${1.6 - 0.6 * cut})` }}>−25 %</div>
      </div>
    </Pop>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt("toi", 4);
  const r = useAt("reponds", 80);
  const pick = Math.floor(Math.max(0, f - r) / 12) % 2;
  const opt = (l: string, s: string, on: boolean, c: string) => (
    <div style={{ ...card, padding: "16px 18px", width: 420, textAlign: "center", borderColor: on ? c : "rgba(255,255,255,0.25)", borderWidth: 4, borderStyle: "solid", transform: `scale(${on ? 1.05 : 1})` }}>
      <div style={{ fontWeight: 900, fontSize: 52, color: c }}>{l}</div>
      <div style={{ fontWeight: 800, fontSize: 28, whiteSpace: "nowrap" }}>{s}</div>
    </div>
  );
  return (
    <Pop at={at} style={{ left: 0, right: 0, top: 400, display: "flex", justifyContent: "center", gap: 20 }}>
      {opt("A", "PLUS FORT", f >= r && pick === 0, GOLD)}
      {opt("B", "AFFAIBLI", f >= r && pick === 1, RED)}
    </Pop>
  );
};

const ILLUS: Record<string, React.FC> = { hook: Hook, filles: Filles, pension: Pension, keyna: Keyna, audience: Audience, sey2023: Sey2023, sey2026: Sey2026, convoc: Convoc, ing: Ing, cta: Cta };

const CUES: Cue[] = (() => {
  const sc = (id: string) => TL.find((s) => s.id === id)!;
  const c: Cue[] = CUTS.slice(1).map((x) => ({ at: x.start - 6, name: "whoosh" as const }));
  c.push({ at: keyFrame(sc("hook"), "deux"), name: "impact" });
  c.push({ at: keyFrame(sc("hook"), "convocation"), name: "tick" });
  c.push({ at: keyFrame(sc("hook"), "concert"), name: "tick" });
  c.push({ at: keyFrame(sc("filles"), "27"), name: "swipe" });
  c.push({ at: keyFrame(sc("pension"), "selon"), name: "pop" });
  c.push({ at: keyFrame(sc("pension"), "arrete"), name: "impact", vol: 0.15 });
  c.push({ at: keyFrame(sc("keyna"), "abidjan"), name: "whoosh" });
  c.push({ at: keyFrame(sc("audience"), "audience") + 10, name: "reveal" });
  c.push({ at: keyFrame(sc("sey2023"), "2023"), name: "swipe" });
  c.push({ at: keyFrame(sc("sey2023"), "suspendue"), name: "impact" });
  c.push({ at: keyFrame(sc("sey2026"), "civil"), name: "tick" });
  c.push({ at: keyFrame(sc("convoc"), "document"), name: "reveal" });
  c.push({ at: keyFrame(sc("convoc"), "motif"), name: "pop" });
  c.push({ at: keyFrame(sc("ing"), "25"), name: "impact" });
  c.push({ at: keyFrame(sc("cta"), "reponds"), name: "tick" });
  return c;
})();

export const FallySaga: React.FC = () => {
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
      <div style={{ position: "absolute", left: 46, top: 312, fontFamily: FONT, fontWeight: 800, fontSize: 26, color: "white", background: RED, padding: "6px 16px", borderRadius: 8, opacity: interpolate(f, [5, 12, 120, 135], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
        L'HISTOIRE COMPLÈTE
      </div>
      <Brand />
      <EndCard total={FALLY_SAGA_FRAMES} from={TL.find((x) => x.id === "outro")!.from} sources="Sources : Mediacongo · Mbote · CPJ · Digital Congo · Afrique Sur 7 · ING Arena" />
    </AbsoluteFill>
  );
};
