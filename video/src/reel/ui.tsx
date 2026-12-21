import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Circled, Marker } from "./hand";
import { display, EASE_OUT, Theme, ui } from "./theme";

const ease = Easing.bezier(...EASE_OUT);

// Papier : fond neutre et trame de points de la direction « à la main ».
export const Paper: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      backgroundColor: ui.background,
      backgroundImage: `radial-gradient(${ui.paperDot} 2.2px, transparent 2.6px)`,
      backgroundSize: "40px 40px",
    }}
  >
    {children}
  </AbsoluteFill>
);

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

// Entrée d'un bloc : montée + fondu, courbe de la charte.
export const useRise = (delay: number, dist = 36) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [delay, delay + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  return { opacity: p, transform: `translateY(${(1 - p) * dist}px)` };
};

// Titre animé mot à mot. *mot* = souligné au feutre, [mot] = entouré.
type Seg = { text: string; mark?: "u" | "c"; tail?: string };
const parse = (s: string): Seg[] => {
  const out: Seg[] = [];
  const re = /\*([^*]+)\*|\[([^\]]+)\]/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push({ text: s.slice(last, m.index) });
    // La ponctuation collée au mot marqué reste sur la même ligne, sans espace.
    const after = s.slice(m.index + m[0].length).match(/^[^\s*[]+/);
    const tail = after ? after[0] : "";
    out.push(m[1] ? { text: m[1], mark: "u", tail } : { text: m[2], mark: "c", tail });
    last = m.index + m[0].length + tail.length;
  }
  if (last < s.length) out.push({ text: s.slice(last) });
  return out;
};

export const Headline: React.FC<{
  text: string;
  theme: Theme;
  start?: number;
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({ text, theme, start = 6, size = 88, color = ui.ink, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const units: { node: React.ReactNode; key: string }[] = [];
  let i = 0;
  parse(text).forEach((seg, si) => {
    const words = seg.mark ? [seg.text.replace(/ /g, "\u00A0")] : seg.text.split(" ").filter(Boolean);
    words.forEach((w) => {
      const d = start + i * 3;
      const sp = spring({ frame: frame - d, fps, config: { damping: 200, mass: 0.6 } });
      const inner =
        seg.mark === "u" ? (
          <Marker color={theme.accent} start={d + 8} seed={`${si}${w}`}>{w}</Marker>
        ) : seg.mark === "c" ? (
          <Circled color={theme.accent} start={d + 8} seed={`${si}${w}`}>{w}</Circled>
        ) : (
          w
        );
      const withTail = seg.tail ? (
        <>
          {inner}
          {seg.tail}
        </>
      ) : (
        inner
      );
      units.push({
        key: `${si}-${i}`,
        node: (
          <span
            style={{
              display: "inline-block",
              opacity: sp,
              transform: `translateY(${(1 - sp) * 0.45}em)`,
              marginRight: "0.24em",
            }}
          >
            {withTail}
          </span>
        ),
      });
      i++;
    });
  });
  return (
    <div
      style={{
        fontFamily: display,
        fontWeight: 600,
        fontSize: size,
        lineHeight: 1.06,
        letterSpacing: -size * 0.025,
        color,
        ...style,
      }}
    >
      {units.map((u) => (
        <React.Fragment key={u.key}>{u.node}</React.Fragment>
      ))}
    </div>
  );
};

// Pastille date / thématique, tons pastel de la thématique.
export const Chip: React.FC<{ text: string; theme: Theme; style?: React.CSSProperties }> = ({ text, theme, style }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 12,
      backgroundColor: theme.soft,
      color: theme.accent,
      fontFamily: display,
      fontWeight: 600,
      fontSize: 34,
      letterSpacing: -0.4,
      padding: "10px 24px",
      borderRadius: 999,
      ...style,
    }}
  >
    <span style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: theme.accent }} />
    {text}
  </div>
);

// Mot-symbole : Inter Tight demi-gras, interlettrage −3 %, jamais en couleur de thème.
export const Wordmark: React.FC<{ size?: number; color?: string }> = ({ size = 44, color = ui.ink }) => (
  <div style={{ fontFamily: display, fontWeight: 600, fontSize: size, letterSpacing: -size * 0.03, color }}>Cortex</div>
);
