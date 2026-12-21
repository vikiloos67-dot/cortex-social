import React from "react";
import { Easing, interpolate, random, useCurrentFrame } from "remotion";
import { EASE_OUT, ui } from "./theme";

// Série « à la main » : un trait plein, épais, bords tremblés, extrémités rondes.
const ease = Easing.bezier(...EASE_OUT);

export const draw = (frame: number, start: number, dur: number) =>
  interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });

// Polyligne tremblée lissée en courbes quadratiques.
export const roughPath = (pts: [number, number][], seed: string, jitter = 3) => {
  const p = pts.map(([x, y], i) => [
    x + (random(`${seed}x${i}`) - 0.5) * jitter * 2,
    y + (random(`${seed}y${i}`) - 0.5) * jitter * 2,
  ]);
  let d = `M ${p[0][0]} ${p[0][1]}`;
  for (let i = 1; i < p.length - 1; i++) {
    const mx = (p[i][0] + p[i + 1][0]) / 2;
    const my = (p[i][1] + p[i + 1][1]) / 2;
    d += ` Q ${p[i][0]} ${p[i][1]} ${mx} ${my}`;
  }
  const l = p[p.length - 1];
  return d + ` L ${l[0]} ${l[1]}`;
};

const Stroke: React.FC<{ d: string; progress: number; color: string; width: number }> = ({ d, progress, color, width }) => (
  <path
    d={d}
    pathLength={1}
    strokeDasharray="1 1"
    strokeDashoffset={1 - progress}
    stroke={color}
    strokeWidth={width}
    strokeLinecap="round"
    strokeLinejoin="round"
    fill="none"
  />
);

// Soulignement au feutre sous un mot (comme le h2 de la charte « à la main »).
export const Marker: React.FC<{ children: React.ReactNode; color: string; start: number; seed: string }> = ({
  children,
  color,
  start,
  seed,
}) => {
  const frame = useCurrentFrame();
  const pts: [number, number][] = [
    [2, 12], [40, 8], [80, 13], [120, 9], [160, 12], [198, 9],
  ];
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      <svg
        viewBox="0 0 200 20"
        preserveAspectRatio="none"
        style={{ position: "absolute", left: "-3%", width: "106%", bottom: "-0.12em", height: "0.32em", overflow: "visible" }}
      >
        <Stroke d={roughPath(pts, seed, 2)} progress={draw(frame, start, 14)} color={color} width={9} />
      </svg>
      <span style={{ position: "relative" }}>{children}</span>
    </span>
  );
};

// Cercle tracé à la main autour d'un mot.
export const Circled: React.FC<{ children: React.ReactNode; color: string; start: number; seed: string }> = ({
  children,
  color,
  start,
  seed,
}) => {
  const frame = useCurrentFrame();
  const pts: [number, number][] = [];
  for (let i = 0; i <= 26; i++) {
    const a = -Math.PI * 0.7 + (i / 26) * Math.PI * 2.15;
    pts.push([100 + Math.cos(a) * 96, 50 + Math.sin(a) * 44]);
  }
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      <svg
        viewBox="0 0 200 100"
        preserveAspectRatio="none"
        style={{ position: "absolute", left: "-9%", top: "-24%", width: "118%", height: "148%", overflow: "visible" }}
      >
        <Stroke d={roughPath(pts, seed, 2.5)} progress={draw(frame, start, 18)} color={color} width={5} />
      </svg>
      <span style={{ position: "relative" }}>{children}</span>
    </span>
  );
};

// Ondes radio dessinées, qui partent d'un point.
export const Waves: React.FC<{ x: number; y: number; color: string; start: number }> = ({ x, y, color, start }) => {
  const frame = useCurrentFrame();
  return (
    <svg style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", overflow: "visible" }}>
      {[0, 1, 2].map((i) => {
        const r = 70 + i * 62;
        const pts: [number, number][] = [];
        for (let k = 0; k <= 8; k++) {
          const a = -Math.PI * 0.82 + (k / 8) * Math.PI * 0.64;
          pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]);
        }
        const cycle = (frame - start - i * 6) % 45;
        const p = frame - start - i * 6 < 0 ? 0 : draw(cycle, 0, 14);
        const fade = interpolate(cycle, [24, 44], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <g key={i} opacity={fade}>
            <Stroke d={roughPath(pts, `w${i}`, 2)} progress={p} color={color} width={12} />
          </g>
        );
      })}
    </svg>
  );
};

// Flèche à la main.
export const Arrow: React.FC<{ from: [number, number]; to: [number, number]; color?: string; start: number }> = ({
  from,
  to,
  color = ui.ink,
  start,
}) => {
  const frame = useCurrentFrame();
  const mx = (from[0] + to[0]) / 2 + (to[1] - from[1]) * 0.25;
  const my = (from[1] + to[1]) / 2 - (to[0] - from[0]) * 0.25;
  const body = roughPath([from, [mx, my], to], "arr", 3);
  const ang = Math.atan2(to[1] - my, to[0] - mx);
  const head = (s: number) => [to[0] - Math.cos(ang + s) * 46, to[1] - Math.sin(ang + s) * 46] as [number, number];
  return (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
      <Stroke d={body} progress={draw(frame, start, 16)} color={color} width={12} />
      <Stroke d={roughPath([head(0.5), to, head(-0.5)], "arh", 2)} progress={draw(frame, start + 14, 8)} color={color} width={12} />
    </svg>
  );
};

// Transition : un gros feutre noir balaie l'écran en zigzag, puis se retire.
export const InkWipe: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const pts: [number, number][] = [];
  const rows = 9;
  for (let i = 0; i <= rows; i++) {
    const y = -120 + (i / rows) * 2160;
    pts.push(i % 2 === 0 ? [-200, y] : [1280, y + 60]);
  }
  const d = roughPath(pts, "wipe", 30);
  const half = dur / 2;
  const head = draw(frame, 0, half);
  const tail = draw(frame, half, half);
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
      <path
        d={d}
        pathLength={1}
        strokeDasharray={`${Math.max(head - tail, 0.0001)} 2`}
        strokeDashoffset={-tail}
        stroke={ui.ink}
        strokeWidth={330}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
};
