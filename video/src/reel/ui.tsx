import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { display, ui } from "./theme";

// Grain argentique, déplacé à chaque image (12 i/s pour rester « pellicule »).
export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.16 }) => {
  const frame = useCurrentFrame();
  const step = Math.floor(frame / 2.5);
  const x = (step * 137) % 512;
  const y = (step * 271) % 512;
  return (
    <AbsoluteFill
      style={{
        backgroundImage: `url(${staticFile("grain.png")})`,
        backgroundPosition: `${x}px ${y}px`,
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
