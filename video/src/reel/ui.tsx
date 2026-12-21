import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { display, ui } from "./theme";

// Grain argentique.
export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.16 }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundImage: `url(${staticFile("grain.png")})`,
                mixBlendMode: "overlay",
        opacity,
        pointerEvents: "none",
      }}
    />
  );
};

// Mot-symbole : Inter Tight demi-gras, interlettrage −3 %, jamais en couleur de thème.
export const Wordmark: React.FC<{ size?: number; color?: string }> = ({ size = 44, color = ui.ink }) => (
  <div style={{ fontFamily: display, fontWeight: 600, fontSize: size, letterSpacing: -size * 0.03, color }}>Cortex</div>
);
