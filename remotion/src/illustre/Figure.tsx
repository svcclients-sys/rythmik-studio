import React from "react";

// Figurine Rythmik Hits (SVG, dessinée en code) : petit personnage plat, à plat sur le sol, avec
// tenue, coiffure, accessoires et poses. Sert à « jouer » l'histoire au-dessus de Guillaume.
// Ce sont des illustrations génériques : le nom affiché sous la figurine dit qui elle représente.

export type FigSpec = {
  skin: string;
  hair?: "bald" | "buzz" | "short" | "waves" | "locs" | "curly" | "blond" | "long";
  hairColor?: string;
  beard?: "none" | "short" | "full" | "goatee" | "grey";
  top: string;
  topStyle?: "hoodie" | "jacket" | "tee" | "suit" | "track";
  accent?: string;
  pants?: string;
  shoes?: string;
  hat?: "none" | "cap" | "fedora" | "beanie" | "captain";
  hatColor?: string;
  glasses?: "none" | "sun" | "clear";
  chain?: boolean;
};

export type FigPose = "stand" | "cross" | "point" | "up" | "hold" | "phone" | "shrug" | "mic";

const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v * k)));
  return `rgb(${c(n >> 16)},${c((n >> 8) & 255)},${c(n & 255)})`;
};

// angles (épaule, coude) par côté ; 0 = bras le long du corps, positif = vers l'extérieur / vers le haut
const POSES: Record<FigPose, { L: [number, number]; R: [number, number] }> = {
  stand: { L: [7, 4], R: [7, 4] },
  cross: { L: [-12, -112], R: [-12, -100] },
  point: { L: [7, 4], R: [128, 12] },
  up: { L: [7, 4], R: [168, 4] },
  hold: { L: [12, -88], R: [12, -88] },
  phone: { L: [7, 4], R: [28, -180] },
  shrug: { L: [42, 78], R: [42, 78] },
  mic: { L: [7, 4], R: [28, -180] },
};

const Arm: React.FC<{ side: -1 | 1; a: number; b: number; color: string; skin: string; stripe?: string }> = ({ side, a, b, color, skin, stripe }) => (
  <g transform={`translate(${100 + side * 41} 150) rotate(${-side * a})`}>
    <rect x={-12} y={-6} width={24} height={70} rx={12} fill={color} />
    {stripe && <rect x={side === 1 ? 6 : -10} y={0} width={4} height={62} fill={stripe} />}
    <g transform={`translate(0 60) rotate(${-side * b})`}>
      <rect x={-11} y={-6} width={22} height={62} rx={11} fill={color} />
      {stripe && <rect x={side === 1 ? 5 : -9} y={-4} width={4} height={50} fill={stripe} />}
      <circle cx={0} cy={60} r={12} fill={skin} />
    </g>
  </g>
);

export const Figure: React.FC<{ spec: FigSpec; pose?: FigPose; talk?: boolean; frame: number; height: number; flip?: boolean; item?: "mic" | "phone" | "card"; itemColor?: string }> = ({
  spec,
  pose = "stand",
  talk = false,
  frame: f,
  height,
  flip = false,
  item,
  itemColor = "#E3121B",
}) => {
  const s = spec;
  const hairC = s.hairColor ?? "#1A1412";
  const pants = s.pants ?? "#22242B";
  const shoes = s.shoes ?? "#F3F3F3";
  const topD = shade(s.top, 0.78);
  const skinD = shade(s.skin, 0.82);
  const P = POSES[pose];
  const mouthOpen = talk ? Math.abs(Math.sin(f * 0.55)) * Math.abs(Math.sin(f * 0.23 + 1)) : 0;
  const bob = talk ? Math.abs(Math.sin(f / 4)) * -3 : Math.sin(f / 26) * 1.2;
  const blink = (f + (s.top.length * 7)) % 97 < 3;
  const stripe = s.topStyle === "track" ? s.accent ?? "#FFFFFF" : undefined;
  return (
    <svg width={(height * 200) / 440} height={height} viewBox="0 0 200 440" style={{ overflow: "visible", transform: flip ? "scaleX(-1)" : undefined }}>
      {/* ombre au sol */}
      <ellipse cx={100} cy={424} rx={74} ry={14} fill="rgba(60,40,20,0.16)" />
      <g transform={`translate(0 ${bob})`}>
        {/* jambes + chaussures */}
        <rect x={70} y={262} width={29} height={150} rx={10} fill={pants} />
        <rect x={101} y={262} width={29} height={150} rx={10} fill={pants} />
        {s.topStyle === "track" && <rect x={70} y={268} width={5} height={136} fill={stripe} />}
        {s.topStyle === "track" && <rect x={125} y={268} width={5} height={136} fill={stripe} />}
        <rect x={62} y={404} width={40} height={16} rx={7} fill={shoes} stroke="rgba(0,0,0,0.25)" strokeWidth={2} />
        <rect x={98} y={404} width={40} height={16} rx={7} fill={shoes} stroke="rgba(0,0,0,0.25)" strokeWidth={2} />
        {/* bras arrière (gauche) */}
        <Arm side={-1} a={P.L[0]} b={P.L[1]} color={s.top} skin={s.skin} stripe={stripe} />
        {/* buste */}
        <rect x={58} y={136} width={84} height={146} rx={22} fill={s.top} />
        {s.topStyle === "hoodie" && (
          <>
            <path d="M70 140 Q100 170 130 140 L130 132 Q100 150 70 132 Z" fill={topD} />
            <line x1={92} y1={152} x2={90} y2={196} stroke={s.accent ?? "#EEE"} strokeWidth={3} />
            <line x1={108} y1={152} x2={110} y2={196} stroke={s.accent ?? "#EEE"} strokeWidth={3} />
            <rect x={72} y={226} width={56} height={30} rx={8} fill={topD} />
          </>
        )}
        {(s.topStyle === "jacket" || s.topStyle === "track") && <line x1={100} y1={142} x2={100} y2={280} stroke={topD} strokeWidth={4} />}
        {s.topStyle === "suit" && (
          <>
            <path d="M84 138 L100 196 L116 138 Z" fill={s.accent ?? "#F4F4F4"} />
            <path d="M80 138 L100 214 L88 150 Z M120 138 L100 214 L112 150 Z" fill={topD} />
            <rect x={97} y={150} width={6} height={44} fill={shade(s.top, 0.55)} />
          </>
        )}
        {s.topStyle === "tee" && <path d="M86 138 Q100 152 114 138" stroke={topD} strokeWidth={4} fill="none" />}
        {s.chain && <path d="M82 142 Q100 190 118 142" stroke="#E7B93E" strokeWidth={4} fill="none" />}
        {/* cou + tête */}
        <rect x={89} y={108} width={22} height={34} rx={8} fill={skinD} />
        <circle cx={69} cy={86} r={8} fill={skinD} />
        <circle cx={131} cy={86} r={8} fill={skinD} />
        {s.hair === "long" && <path d="M64 80 Q60 34 100 32 Q140 34 136 80 L140 168 Q120 176 112 150 L88 150 Q80 176 60 168 Z" fill={hairC} />}
        <ellipse cx={100} cy={80} rx={31} ry={37} fill={s.skin} />
        {/* cheveux */}
        {s.hair === "buzz" && <path d="M70 72 Q72 40 100 40 Q128 40 130 72 Q120 56 100 56 Q80 56 70 72 Z" fill={hairC} opacity={0.85} />}
        {(s.hair === "short" || s.hair === "waves" || s.hair === "blond" || s.hair === "long") && (
          <path d="M68 78 Q66 38 100 36 Q134 38 132 78 Q126 58 112 56 Q100 62 86 56 Q74 60 68 78 Z" fill={s.hair === "blond" ? "#E8D27A" : hairC} />
        )}
        {s.hair === "waves" && <path d="M78 50 Q88 46 98 50 Q108 54 118 50" stroke="rgba(255,255,255,0.25)" strokeWidth={2} fill="none" />}
        {s.hair === "curly" && [72, 84, 96, 108, 120, 128, 70].map((x, i) => <circle key={i} cx={x} cy={i === 6 ? 62 : 46 + (i % 2) * 4} r={11} fill={hairC} />)}
        {s.hair === "locs" && (
          <>
            <path d="M68 78 Q66 36 100 34 Q134 36 132 78 Q120 54 100 54 Q80 54 68 78 Z" fill={hairC} />
            {[66, 74, 126, 134].map((x, i) => <rect key={i} x={x - 4} y={60} width={9} height={60 + (i % 2) * 10} rx={4} fill={hairC} />)}
          </>
        )}
        {s.hair === "bald" && <ellipse cx={88} cy={56} rx={9} ry={5} fill="rgba(255,255,255,0.22)" />}
        {/* barbe */}
        {s.beard && s.beard !== "none" && (
          <path
            d={s.beard === "goatee" ? "M90 104 Q100 122 110 104 Q100 110 90 104 Z" : "M70 84 Q72 120 100 122 Q128 120 130 84 Q124 104 112 104 Q100 98 88 104 Q76 104 70 84 Z"}
            fill={s.beard === "grey" ? "#B9B4AC" : hairC}
            opacity={s.beard === "short" ? 0.7 : 1}
          />
        )}
        {/* visage */}
        {blink ? (
          <>
            <line x1={86} y1={80} x2={94} y2={80} stroke="#1B1B1B" strokeWidth={2.5} />
            <line x1={106} y1={80} x2={114} y2={80} stroke="#1B1B1B" strokeWidth={2.5} />
          </>
        ) : (
          <>
            <ellipse cx={90} cy={80} rx={3.6} ry={4.4} fill="#1B1B1B" />
            <ellipse cx={110} cy={80} rx={3.6} ry={4.4} fill="#1B1B1B" />
          </>
        )}
        <path d="M84 70 L95 68 M105 68 L116 70" stroke={s.hair === "blond" ? "#9A8A50" : hairC} strokeWidth={3} strokeLinecap="round" />
        <path d="M100 84 Q97 94 101 96" stroke={skinD} strokeWidth={2.5} fill="none" />
        {mouthOpen > 0.15 ? <ellipse cx={100} cy={106} rx={6} ry={2 + 4 * mouthOpen} fill="#5A2420" /> : <path d="M93 105 Q100 109 107 105" stroke="#5A2420" strokeWidth={2.5} fill="none" strokeLinecap="round" />}
        {/* lunettes */}
        {s.glasses === "sun" && (
          <g>
            <rect x={80} y={73} width={18} height={12} rx={4} fill="#111" />
            <rect x={102} y={73} width={18} height={12} rx={4} fill="#111" />
            <line x1={98} y1={77} x2={102} y2={77} stroke="#111" strokeWidth={2} />
          </g>
        )}
        {s.glasses === "clear" && (
          <g fill="none" stroke="#222" strokeWidth={2}>
            <rect x={81} y={73} width={17} height={13} rx={4} />
            <rect x={102} y={73} width={17} height={13} rx={4} />
          </g>
        )}
        {/* couvre-chefs */}
        {s.hat === "cap" && (
          <g fill={s.hatColor ?? "#1E1E24"}>
            <path d="M68 66 Q68 34 100 34 Q132 34 132 66 Z" />
            <path d="M120 64 Q146 62 150 70 L118 70 Z" />
          </g>
        )}
        {s.hat === "beanie" && (
          <g>
            <path d="M68 70 Q66 30 100 30 Q134 30 132 70 Z" fill={s.hatColor ?? "#2B2B33"} />
            <rect x={66} y={60} width={68} height={14} rx={6} fill={shade(s.hatColor ?? "#2B2B33", 0.8)} />
          </g>
        )}
        {s.hat === "fedora" && (
          <g fill={s.hatColor ?? "#18181C"}>
            <ellipse cx={100} cy={58} rx={50} ry={9} />
            <path d="M74 58 Q72 24 100 22 Q128 24 126 58 Z" />
            <rect x={74} y={46} width={52} height={6} fill="#5A3A2A" />
          </g>
        )}
        {s.hat === "captain" && (
          <g>
            <path d="M66 62 Q66 30 100 28 Q134 30 134 62 Z" fill="#F4F4F4" />
            <rect x={66} y={54} width={68} height={10} fill="#1A1A1A" />
            <path d="M74 64 Q100 74 126 64 L122 70 Q100 78 78 70 Z" fill="#111" />
            <circle cx={100} cy={44} r={6} fill="#E7B93E" />
          </g>
        )}
        {/* bras avant (droit) */}
        <Arm side={1} a={P.R[0]} b={P.R[1]} color={s.top} skin={s.skin} stripe={stripe} />
        {item === "mic" && (
          <g transform="translate(122 112) rotate(-20)">
            <rect x={-5} y={0} width={10} height={34} rx={4} fill="#2B2B2B" />
            <circle cx={0} cy={-4} r={10} fill="#6B6B6B" />
          </g>
        )}
        {item === "phone" && (
          <g transform="translate(124 98) rotate(-8)">
            <rect x={-12} y={-20} width={24} height={42} rx={5} fill="#1A1A1A" />
            <rect x={-9} y={-16} width={18} height={32} rx={2} fill="#4AA3FF" />
          </g>
        )}
        {item === "card" && pose === "up" && (
          <g transform="translate(154 -4) rotate(10)">
            <rect x={-20} y={-30} width={40} height={56} rx={5} fill={itemColor} stroke="rgba(0,0,0,0.25)" strokeWidth={2} />
            <rect x={-14} y={-24} width={8} height={30} rx={3} fill="rgba(255,255,255,0.35)" />
          </g>
        )}
      </g>
    </svg>
  );
};
