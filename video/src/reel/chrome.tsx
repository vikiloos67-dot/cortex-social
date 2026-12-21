import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { body, Theme, ui } from "./theme";
import { Wordmark } from "./ui";

// Habillage commun : mot-symbole, thématique et barre de progression par scène.
export const Chrome: React.FC<{ theme: Theme; starts: number[]; total: number; dark: boolean }> = ({ theme, starts, total, dark }) => {
  const frame = useCurrentFrame();
  const ink = dark ? "#fff" : ui.ink;
  const track = dark ? "rgba(255,255,255,.28)" : "rgba(0,0,0,.1)";
  const ends = [...starts.slice(1), total];
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 56, right: 56, top: 64, display: "flex", gap: 8 }}>
        {starts.map((s, i) => {
          const p = interpolate(frame, [s, ends[i]], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <div key={i} style={{ flex: 1, height: 6, borderRadius: 3, backgroundColor: track, overflow: "hidden" }}>
              <div style={{ width: `${p * 100}%`, height: "100%", backgroundColor: dark ? "#fff" : theme.accent }} />
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 80, top: 100, display: "flex", alignItems: "center", gap: 18 }}>
        <Wordmark size={40} color={ink} />
        <span style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: dark ? "rgba(255,255,255,.6)" : ui.subtleFg }} />
        <span style={{ fontFamily: body, fontSize: 30, color: dark ? "rgba(255,255,255,.8)" : ui.mutedFg }}>Le saviez-vous ?</span>
      </div>
    </AbsoluteFill>
  );
};

