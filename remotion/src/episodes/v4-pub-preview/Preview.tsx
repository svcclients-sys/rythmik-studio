import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { PubFrame } from "../../cinema/ScenesV4";
import { FH, FW } from "../../cinema/FilmStrip3D";

// Aperçu fixe du bloc pub Googjet (format V4), sans voix : sert à valider la carte avant un vrai sujet voyage.
export const PubPreview: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#0E1424", alignItems: "center", justifyContent: "center", gap: 40 }}>
      <div style={{ width: FW, height: FH, borderRadius: 18, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
        <PubFrame t={f} brand="googjet" items={["VOLS", "HÔTELS", "ACTIVITÉS"]} mention="LIEN AFFILIÉ" />
      </div>
      <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 900, fontSize: 30, letterSpacing: 3, color: "#0E1424", background: "rgba(244,239,230,0.95)", padding: "8px 22px", borderRadius: 8 }}>PUBLICITÉ · LIEN AFFILIÉ</div>
    </AbsoluteFill>
  );
};
