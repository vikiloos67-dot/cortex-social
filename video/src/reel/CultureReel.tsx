import React from "react";
import { AbsoluteFill, Easing, interpolate, random, Sequence, useCurrentFrame } from "remotion";
import { Collage } from "./collage";
import { Chrome, FlashcardScene } from "./scenes";
import { EASE_OUT, THEMES } from "./theme";
import { Episode, Scene } from "./types";

// Changement de plan : la feuille suivante monte par-dessus, bord haut déchiré.
export const TEAR = 14;

export const episodeFrames = (ep: Episode) => ep.scenes.reduce((a, s) => a + s.frames, 0);

const tornTop = (seed: string) => {
  const pts: string[] = [];
  const steps = 40;
  for (let i = 0; i <= steps; i++) pts.push(`${(i / steps) * 100}% ${0.6 + random(`${seed}${i}`) * 1.4}%`);
  return `polygon(${pts.join(",")}, 100% 100%, 0% 100%)`;
};

const Sheet: React.FC<{ children: React.ReactNode; first: boolean; seed: string }> = ({ children, first, seed }) => {
  const frame = useCurrentFrame();
  if (first) return <AbsoluteFill>{children}</AbsoluteFill>;
  const p = interpolate(frame, [0, TEAR], [0, 1], { extrapolateRight: "clamp", easing: Easing.bezier(...EASE_OUT) });
  return (
    <AbsoluteFill
      style={{
        transform: `translateY(${(1 - p) * 2000}px) rotate(${(1 - p) * 4}deg)`,
        clipPath: p < 1 ? tornTop(seed) : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

const SceneView: React.FC<{ scene: Scene; ep: Episode; index: number }> = ({ scene, ep, index }) => {
  const theme = THEMES[ep.theme];
  if (scene.kind === "flashcard") return <FlashcardScene scene={scene} theme={theme} />;
  return <Collage scene={scene} theme={theme} paper={ep.paper} index={index} />;
};

export const CultureReel: React.FC<{ episode: Episode }> = ({ episode }) => {
  const frame = useCurrentFrame();
  const starts: number[] = [];
  episode.scenes.reduce((a, s) => (starts.push(a), a + s.frames), 0);
  const total = episodeFrames(episode);
  const current = starts.reduce((acc, s, i) => (frame >= s ? i : acc), 0);
  const cur = episode.scenes[current];
  const dark = cur.kind === "collage" && cur.mode === "dark";
  return (
    <AbsoluteFill style={{ backgroundColor: "#0E100F" }}>
      {episode.scenes.map((s, i) => {
        const from = i === 0 ? 0 : starts[i] - TEAR;
        return (
          <Sequence key={i} from={from} durationInFrames={starts[i] + s.frames - from}>
            <Sheet first={i === 0} seed={`sheet${i}`}>
              <SceneView scene={s} ep={episode} index={i} />
            </Sheet>
          </Sequence>
        );
      })}
      <Chrome theme={THEMES[episode.theme]} starts={starts} total={total} dark={dark} />
    </AbsoluteFill>
  );
};
