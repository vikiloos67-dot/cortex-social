import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Scene } from "./types";
import { body, display, Theme, ui } from "./theme";
import { Chip, Headline, Paper, useRise, Wordmark } from "./ui";

type P<K extends Scene["kind"]> = { scene: Extract<Scene, { kind: K }>; theme: Theme };

// 5. Fin : la carte de révision de l'app, retournement 3D, puis le mot-symbole.
export const FlashcardScene: React.FC<P<"flashcard">> = ({ scene, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 200 } });
  const flip = interpolate(frame, [62, 84], [0, 180], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.65, 0, 0.35, 1) });
  const answers = ["Non", "De justesse", "Oui"];
  const brand = useRise(112);
  const face: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    backfaceVisibility: "hidden",
    borderRadius: 40,
    backgroundColor: ui.card,
    boxShadow: ui.shadowSoft,
    padding: 64,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  };
  const label = (t: string) => (
    <div style={{ fontFamily: body, fontWeight: 600, fontSize: 28, letterSpacing: 1.4, textTransform: "uppercase", color: ui.subtleFg }}>{t}</div>
  );
  return (
    <Paper>
      <div style={{ position: "absolute", left: 80, right: 80, top: 230, ...useRise(0) }}>
        <Chip text={theme.label} theme={theme} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 380,
          width: 920,
          height: 800,
          perspective: 2400,
          transform: `translateY(${(1 - enter) * 160}px)`,
          opacity: enter,
        }}
      >
        <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `rotateY(${flip}deg)` }}>
          <div style={face}>
            {label("Question")}
            <div style={{ fontFamily: display, fontWeight: 600, fontSize: 80, lineHeight: 1.08, letterSpacing: -2, color: ui.ink }}>{scene.question}</div>
            <div style={{ fontFamily: body, fontSize: 32, color: ui.mutedFg }}>Touchez pour retourner</div>
          </div>
          <div style={{ ...face, transform: "rotateY(180deg)", background: `linear-gradient(180deg, ${theme.soft} 0%, ${ui.card} 46%)` }}>
            {label("Réponse")}
            <Headline text={scene.answer} theme={theme} size={92} start={86} />
            <div style={{ fontFamily: body, fontSize: 32, color: ui.mutedFg }}>Vous l'aviez ?</div>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 80, right: 80, top: 1230, display: "flex", gap: 20 }}>
        {answers.map((a, i) => {
          const r = spring({ frame: frame - 92 - i * 4, fps, config: { damping: 200 } });
          return (
            <div key={a} style={{ flex: 1, height: 104, borderRadius: 999, backgroundColor: ui.card, boxShadow: ui.shadowSoft, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: display, fontWeight: 600, fontSize: 38, color: ui.ink, opacity: r, transform: `translateY(${(1 - r) * 30}px)` }}>
              {a}
            </div>
          );
        })}
      </div>
      <div style={{ ...brand, position: "absolute", left: 80, right: 80, bottom: 190, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
        <Wordmark size={96} />
        <div style={{ fontFamily: body, fontSize: 40, color: ui.mutedFg }}>Retenez ce que vous apprenez.</div>
      </div>
    </Paper>
  );
};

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

