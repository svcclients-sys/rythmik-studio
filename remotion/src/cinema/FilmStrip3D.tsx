import React from "react";

// Bande de pellicule en 3D (CSS 3D, rendu déterministe) : les cases sont posées sur un cylindre
// très large, ce qui donne une courbure naturelle ; toute la bande peut tourner, avancer, reculer,
// glisser dans les deux sens, s'arrêter sur une case et « plonger » dedans (focus).
export const FW = 700; // largeur d'une image
export const FH = 440; // hauteur d'une image
const GAP = 46;
const BAND = FH + 128; // hauteur totale avec les perforations
const R = 1700; // rayon du cylindre (courbure)

export type StripCam = {
  offset: number; // index (fractionnaire) de la case au centre
  rotX: number; // inclinaison (degrés)
  rotY: number; // rotation de la bande (degrés)
  rotZ?: number;
  z: number; // rapprochement (+) / éloignement (-) en px
  y?: number; // décalage vertical
  focus: number; // 0..1 : agrandissement de la case centrale, les autres s'effacent
  enter?: number; // 0..1 : entrée de la bande depuis la droite
  vertical?: boolean; // défilement vertical (la bande est tournée de 90°)
};

const Sprockets: React.FC<{ y: number; light: string }> = ({ y, light }) => (
  <div style={{ position: "absolute", left: 0, top: y, width: FW + GAP, height: 30, display: "flex", justifyContent: "space-around", alignItems: "center" }}>
    {Array.from({ length: 10 }).map((_, i) => (
      <div key={i} style={{ width: 34, height: 22, borderRadius: 5, background: light, boxShadow: "inset 0 2px 3px rgba(0,0,0,0.45)" }} />
    ))}
  </div>
);

export const FilmStrip3D: React.FC<{
  frames: React.ReactNode[];
  cam: StripCam;
  film: string;
  hole: string;
  center?: { x: number; y: number };
  labels?: string[];
}> = ({ frames, cam, film, hole, center = { x: 540, y: 835 }, labels }) => {
  const theta = (FW + GAP) / R; // radians par case
  const enterX = (1 - (cam.enter ?? 1)) * 1400;
  return (
    <div style={{ position: "absolute", left: center.x, top: center.y + (cam.y ?? 0), width: 0, height: 0, perspective: 1500, perspectiveOrigin: "0 0" }}>
      {/* ombre portée douce sous la bande */}
      <div
        style={{
          position: "absolute",
          left: -620 + enterX * 0.6,
          top: BAND / 2 + 40,
          width: 1240,
          height: 90,
          borderRadius: "50%",
          background: "radial-gradient(closest-side, rgba(0,0,0,0.32), rgba(0,0,0,0))",
          opacity: (cam.enter ?? 1) * (1 - cam.focus * 0.5),
        }}
      />
      <div
        style={{
          position: "absolute",
          transformStyle: "preserve-3d",
          transform: `translateX(${enterX}px) translateZ(${cam.z}px) rotateX(${cam.rotX}deg) rotateY(${cam.rotY}deg) rotateZ(${(cam.rotZ ?? 0) + (cam.vertical ? 90 : 0)}deg)`,
        }}
      >
        {frames.map((node, i) => {
          const d = i - cam.offset;
          if (Math.abs(d) > 3.2) return null;
          const a = d * theta;
          const isC = Math.abs(d) < 0.5;
          const sc = 1 + (isC ? cam.focus * 0.32 * (1 - Math.abs(d) * 2) : 0);
          const dim = Math.min(1, Math.abs(d)) * (0.25 + 0.5 * cam.focus);
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: -(FW + GAP) / 2,
                top: -BAND / 2,
                width: FW + GAP,
                height: BAND,
                background: film,
                transform: `translateZ(${-R}px) rotateY(${a}rad) translateZ(${R}px) scale(${sc}) rotateZ(${cam.vertical ? -90 : 0}deg)`,
                backfaceVisibility: "hidden",
                boxShadow: isC ? "0 30px 60px rgba(0,0,0,0.35)" : "none",
                zIndex: isC ? 2 : 1,
              }}
            >
              <Sprockets y={14} light={hole} />
              <Sprockets y={BAND - 44} light={hole} />
              <div style={{ position: "absolute", left: GAP / 2, top: 64, width: FW, height: FH, overflow: "hidden", borderRadius: 6, background: "#000" }}>
                {node}
                {/* reflet de la pellicule */}
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(115deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 32%, rgba(255,255,255,0) 70%, rgba(255,255,255,0.07) 100%)" }} />
                {/* cases voisines légèrement assombries */}
                <div style={{ position: "absolute", inset: 0, background: "#000", opacity: dim }} />
              </div>
              {labels?.[i] && (
                <div style={{ position: "absolute", left: GAP / 2 + 8, top: BAND - 60, fontFamily: "monospace", fontSize: 15, color: hole, opacity: 0.7, letterSpacing: 2 }}>{labels[i]}</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
