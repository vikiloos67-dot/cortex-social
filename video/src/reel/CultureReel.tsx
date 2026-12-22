import React from "react";
import { AbsoluteFill, Easing, interpolate, random, Sequence, useCurrentFrame } from "remotion";
import { Collage, Sfx, SOUS_VOIX } from "./collage";
import { Chrome } from "./chrome";
import { EASE_OUT, THEMES } from "./theme";
import { Episode, Transition } from "./types";
import { AVANCE } from "./voix";

// Durée d'une transition (images). La scène suivante démarre TR images avant
// la fin de la précédente ; chaque type règle l'entrée ET la sortie.
export const TR = 16;

export const episodeFrames = (ep: Episode) => ep.scenes.reduce((a, s) => a + s.frames, 0);

const ease = Easing.bezier(...EASE_OUT);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const jagged = (seed: string, axis: "x" | "y", at: number, amp: number) => {
  const pts: string[] = [];
  for (let i = 0; i <= 30; i++) {
    const t = (i / 30) * 100;
    const v = at + (random(`${seed}${i}`) - 0.5) * amp;
    pts.push(axis === "y" ? `${t}% ${v}%` : `${v}% ${t}%`);
  }
  return pts;
};
const tornTop = (seed: string) => `polygon(${jagged(seed, "y", 1.2, 2.4).join(",")}, 100% 100%, 0% 100%)`;
const leftHalf = (seed: string) => `polygon(0% 0%, ${jagged(seed, "x", 50, 5).join(",")}, 0% 100%)`;
const rightHalf = (seed: string) => `polygon(100% 0%, ${jagged(seed, "x", 50, 5).join(",")}, 100% 100%)`;

const enterStyle = (t: Transition, p: number, seed: string): React.CSSProperties => {
  const e = ease(p);
  switch (t) {
    case "push":
      return { transform: `translateX(${(1 - e) * 1080}px) rotate(${(1 - e) * 5}deg)` };
    case "zoom":
      return { transform: `scale(${1.25 - 0.25 * e})`, opacity: Math.min(1, p * 2) };
    case "split":
      return { transform: `scale(${1.12 - 0.12 * e})` };
    case "flash":
      return { opacity: p >= 1 ? 1 : 0 };
    default:
      return {
        transform: `translateY(${(1 - e) * 2000}px) rotate(${(1 - e) * 4}deg)`,
        clipPath: p < 1 ? tornTop(seed) : undefined,
      };
  }
};

const exitStyle = (t: Transition, p: number): React.CSSProperties => {
  const e = ease(p);
  switch (t) {
    case "push":
      return { transform: `translateX(${-e * 700}px) rotate(${-e * 6}deg) scale(${1 - e * 0.1})` };
    case "zoom":
      return { transform: `scale(${1 + e * 0.25})`, opacity: 1 - p };
    case "flash":
      return {};
    case "tear":
      return { transform: `scale(${1 - e * 0.08})`, filter: `brightness(${1 - e * 0.45})` };
    default:
      return {};
  }
};

export const CultureReel: React.FC<{ episode: Episode }> = ({ episode }) => {
  const frame = useCurrentFrame();
  const theme = THEMES[episode.theme];
  const starts: number[] = [];
  episode.scenes.reduce((a, s) => (starts.push(a), a + s.frames), 0);
  const total = episodeFrames(episode);
  const current = starts.reduce((acc, s, i) => (frame >= s ? i : acc), 0);
  const dark = episode.scenes[current].mode === "dark";
  // Flash blanc sur les coupes franches.
  const flashAt = episode.scenes.map((s, i) => (i > 0 && s.transition === "flash" ? starts[i] : -1)).filter((x) => x >= 0);
  const flash = flashAt.reduce((a, s) => Math.max(a, interpolate(frame, [s, s + 7], [0.85, 0], clamp) * (frame >= s ? 1 : 0)), 0);
  return (
    <AbsoluteFill style={{ backgroundColor: "#0E100F" }}>
      {episode.scenes.map((s, i) => {
        const from = i === 0 ? 0 : starts[i] - TR;
        const inT: Transition = s.transition ?? "tear";
        const next = episode.scenes[i + 1];
        const outT: Transition = next?.transition ?? "tear";
        const pIn = i === 0 ? 1 : interpolate(frame, [starts[i] - TR, starts[i]], [0, 1], clamp);
        const nextStart = starts[i] + s.frames;
        const pOut = next ? interpolate(frame, [nextStart - TR, nextStart], [0, 1], clamp) : 0;
        // L'ouverture démarre AVANCE images plus loin, tout est déjà posé à la première image.
        const view =
          i === 0 && s.voix ? (
            <Sequence from={-AVANCE}>
              <Collage scene={{ ...s, frames: s.frames + AVANCE }} theme={theme} paper={episode.paper} index={i} />
            </Sequence>
          ) : (
            <Collage scene={s} theme={theme} paper={episode.paper} index={i} />
          );
        const style: React.CSSProperties = { ...(pIn < 1 ? enterStyle(inT, pIn, `s${i}`) : {}), ...(pOut > 0 ? exitStyle(outT, pOut) : {}) };
        // Sortie « coupée en deux » : la feuille se déchire au milieu et s'écarte.
        const splitting = pOut > 0 && outT === "split";
        const e = ease(pOut);
        return (
          <Sequence key={i} from={from} durationInFrames={starts[i] + s.frames - from}>
            {splitting ? (
              <>
                <AbsoluteFill style={{ ...style, zIndex: 3, clipPath: leftHalf(`k${i}`), transform: `translateX(${-e * 760}px) rotate(${-e * 9}deg)` }}>{view}</AbsoluteFill>
                <AbsoluteFill style={{ ...style, zIndex: 3, clipPath: rightHalf(`k${i}`), transform: `translateX(${e * 760}px) rotate(${e * 9}deg)` }}>{view}</AbsoluteFill>
              </>
            ) : (
              <AbsoluteFill style={style}>{view}</AbsoluteFill>
            )}
          </Sequence>
        );
      })}
      {episode.scenes.map((s, i) => {
        if (i === 0) return null;
        const t = s.transition ?? "tear";
        const name = t === "flash" ? "shutter-modern" : t === "push" || t === "zoom" ? "whoosh" : "page-turn";
        return <Sfx key={`t${i}`} at={t === "flash" ? starts[i] : starts[i] - TR} name={name} volume={0.5 * (s.voix ? SOUS_VOIX : 1)} />;
      })}
      {flash > 0 ? <AbsoluteFill style={{ backgroundColor: "#FFFCE1", opacity: flash }} /> : null}
      <Chrome theme={theme} starts={starts} total={total} dark={dark} />
    </AbsoluteFill>
  );
};
