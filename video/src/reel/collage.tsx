import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Arrow, draw, roughPath, Waves } from "./hand";
import { CollageScene, Doodle } from "./types";
import { body, display, EASE_OUT, Theme } from "./theme";
import { Grain } from "./ui";

const ease = Easing.bezier(...EASE_OUT);

// Palette des deux modes : le sombre reprend la charte (#0E100F, crème #FFFCE1).
export const MODES = {
  dark: { bg: "#0E100F", ink: "#FFFCE1", paperOpacity: 0.1, paperFilter: "invert(1)", edge: "#FFFCE1" },
  light: { bg: "#F5F5F5", ink: "#171717", paperOpacity: 0.09, paperFilter: "none", edge: "#FFFFFF" },
} as const;

// Bord déchiré : polygone en zigzag irrégulier sur le haut et le bas.
const torn = (seed: string, amp = 2.2, steps = 34) => {
  const top: string[] = [];
  const bottom: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * 100;
    top.push(`${x}% ${amp + (random(`${seed}t${i}`) - 0.5) * amp * 2}%`);
    bottom.push(`${100 - x}% ${100 - amp + (random(`${seed}b${i}`) - 0.5) * amp * 2}%`);
  }
  return `polygon(${[...top, ...bottom].join(",")})`;
};

// Parallaxe : chaque couche dérive à sa vitesse pendant toute la scène.
const useDrift = (frames: number, speed: number) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, frames], [0, 1], { extrapolateRight: "clamp" });
  return -speed * t;
};

const PaperBg: React.FC<{ src: string; mode: "dark" | "light"; frames: number; seed: string }> = ({ src, mode, frames, seed }) => {
  const y = useDrift(frames, 40);
  const rot = (random(seed) - 0.5) * 10;
  return (
    <AbsoluteFill style={{ backgroundColor: MODES[mode].bg, overflow: "hidden" }}>
      <Img
        src={staticFile(src)}
        style={{
          position: "absolute",
          left: -260,
          top: -200,
          width: 1600,
          opacity: MODES[mode].paperOpacity,
          filter: MODES[mode].paperFilter,
          transform: `translateY(${y}px) rotate(${rot}deg)`,
        }}
      />
      <Grain opacity={mode === "dark" ? 0.1 : 0.07} />
    </AbsoluteFill>
  );
};

// Gros titre : lettres qui montent derrière un cache, puis légère dérive.
const BigTitle: React.FC<{ text: string; color: string; top: number; frames: number }> = ({ text, color, top, frames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lines = text.split("\n");
  const longest = Math.max(...lines.map((l) => l.length));
  const size = Math.min(330, Math.floor(1720 / Math.max(longest, 4)));
  const y = useDrift(frames, 70);
  let k = 0;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, transform: `translateY(${y}px)`, textAlign: "center" }}>
      {lines.map((line, li) => (
        <div key={li} style={{ overflow: "hidden", height: size * 0.92, lineHeight: `${size * 0.92}px` }}>
          {[...line].map((ch) => {
            const s = spring({ frame: frame - 2 - k++ * 1.6, fps, config: { damping: 200, mass: 0.7 } });
            return (
              <span
                key={k}
                style={{
                  display: "inline-block",
                  fontFamily: display,
                  fontWeight: 600,
                  fontSize: size,
                  letterSpacing: -size * 0.045,
                  color,
                  transform: `translateY(${(1 - s) * 105}%)`,
                  whiteSpace: "pre",
                }}
              >
                {ch}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

// Photo posée en bande de papier déchiré.
const TornBand: React.FC<{ scene: CollageScene; edge: string }> = ({ scene, edge }) => {
  const frame = useCurrentFrame();
  const band = scene.band!;
  const y = useDrift(scene.frames, 110);
  const enter = interpolate(frame, [0, 16], [0, 1], { extrapolateRight: "clamp", easing: ease });
  const zoom = interpolate(frame, [0, scene.frames], [1.06, 1.16]);
  const seed = band.src;
  return (
    <div
      style={{
        position: "absolute",
        left: -40,
        right: -40,
        top: band.top,
        height: band.height,
        transform: `translateY(${y + (1 - enter) * 160}px) rotate(${band.rotate ?? -2}deg)`,
        opacity: enter,
      }}
    >
      {/* liseré de papier sous la photo */}
      <div style={{ position: "absolute", inset: -22, backgroundColor: edge, clipPath: torn(`${seed}e`, 2.6), filter: "drop-shadow(0 18px 30px rgba(0,0,0,.35))" }} />
      <div style={{ position: "absolute", inset: 0, clipPath: torn(seed, 2.2), overflow: "hidden", backgroundColor: "#111" }}>
        <Img
          src={staticFile(band.src)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: band.focus ? `${band.focus[0]}% ${band.focus[1]}%` : "50% 50%",
            filter: "grayscale(1) contrast(1.12)",
            transform: `scale(${zoom})`,
          }}
        />
        <Grain opacity={0.18} />
      </div>
    </div>
  );
};

// Sujet détouré, au premier plan : il passe devant le gros titre.
const Cut: React.FC<{ scene: CollageScene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cut = scene.cut!;
  const s = spring({ frame: frame - 6, fps, config: { damping: 18, mass: 0.9 } });
  const y = useDrift(scene.frames, 170);
  const scale = interpolate(frame, [0, scene.frames], [1, 1.06]);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: cut.bottom - cut.height,
        height: cut.height,
        display: "flex",
        justifyContent: "center",
        transform: `translate(${cut.x ?? 0}px, ${y + (1 - s) * 260}px) scale(${scale})`,
        transformOrigin: "50% 100%",
        opacity: Math.min(1, s * 1.6),
      }}
    >
      <Img
        src={staticFile(cut.src)}
        style={{
          height: "100%",
          filter: "grayscale(1) contrast(1.1) drop-shadow(0 26px 34px rgba(0,0,0,.45))",
          // le bas du détourage se fond dans le fond : pas d'arête de recadrage
          maskImage: "linear-gradient(180deg, #000 82%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(180deg, #000 82%, transparent 100%)",
        }}
      />
    </div>
  );
};

const DoodleView: React.FC<{ d: Doodle; theme: Theme; ink: string; i: number }> = ({ d, theme, ink, i }) => {
  const frame = useCurrentFrame();
  const start = 18 + i * 10;
  if (d.kind === "arrow") return <Arrow from={d.from} to={d.to} color={theme.accent} start={start} />;
  if (d.kind === "waves") return <Waves x={d.x} y={d.y} color={theme.accent} start={start} />;
  if (d.kind === "circle") {
    const pts: [number, number][] = [];
    for (let k = 0; k <= 28; k++) {
      const a = -Math.PI * 0.6 + (k / 28) * Math.PI * 2.15;
      pts.push([d.cx + Math.cos(a) * d.rx, d.cy + Math.sin(a) * d.ry]);
    }
    return (
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
        <path d={roughPath(pts, `c${i}`, 6)} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw(frame, start, 18)}
          stroke={theme.accent} strokeWidth={14} strokeLinecap="round" fill="none" />
      </svg>
    );
  }
  // Frise : de A à B, croix rouge sur l'échéance.
  const y = d.y;
  const x0 = 150;
  const x1 = 930;
  const line = draw(frame, start, 36);
  const ticks = [0, 0.25, 0.5, 0.75, 1];
  const label = (txt: string, x: number, from: number, color = ink, size = 64) => (
    <div style={{ position: "absolute", left: x - 160, width: 320, top: y + 44, textAlign: "center", fontFamily: display, fontWeight: 600, fontSize: size, letterSpacing: -size * 0.03, color, opacity: draw(frame, from, 10) }}>
      {txt}
    </div>
  );
  return (
    <AbsoluteFill>
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
        <path d={roughPath([[x0, y], [x0 + 200, y - 6], [x0 + 400, y + 5], [x0 + 600, y - 4], [x1, y]], "tl", 3)} pathLength={1}
          strokeDasharray="1 1" strokeDashoffset={1 - line} stroke={ink} strokeWidth={12} strokeLinecap="round" fill="none" />
        {ticks.map((t, k) => {
          const x = x0 + (x1 - x0) * t;
          return (
            <path key={k} d={roughPath([[x, y - 28], [x, y + 28]], `t${k}`, 2)} pathLength={1} strokeDasharray="1 1"
              strokeDashoffset={1 - draw(frame, start + t * 36, 6)} stroke={ink} strokeWidth={10} strokeLinecap="round" fill="none" />
          );
        })}
        {[[[x1 - 52, y - 52], [x1 + 52, y + 52]], [[x1 + 52, y - 52], [x1 - 52, y + 52]]].map((seg, k) => (
          <path key={`x${k}`} d={roughPath(seg as [number, number][], `x${k}`, 3)} pathLength={1} strokeDasharray="1 1"
            strokeDashoffset={1 - draw(frame, start + 40 + k * 8, 10)} stroke={theme.accent} strokeWidth={18} strokeLinecap="round" fill="none" />
        ))}
      </svg>
      {label(d.from, x0, start)}
      {label(d.to, x1, start + 36, theme.accent)}
      <div style={{ position: "absolute", left: 0, right: 0, top: y - 100, textAlign: "center", fontFamily: display, fontWeight: 600, fontSize: 44, color: ink, opacity: draw(frame, start + 20, 10) * 0.7 }}>
        {d.mid}
      </div>
    </AbsoluteFill>
  );
};

// Légende en pastilles noires, 2 à 4 mots à la fois.
export const chunk = (text: string) => {
  const words = text.split(" ").filter(Boolean);
  const out: string[][] = [];
  let cur: string[] = [];
  words.forEach((w) => {
    cur.push(w);
    const plain = w.replace(/\*/g, "");
    const ends = /[.:,!?»]$/.test(plain) || /^\u00A0?[:?!]$/.test(plain);
    if (cur.length >= 4 || (ends && cur.length >= 2)) {
      out.push(cur);
      cur = [];
    }
  });
  if (cur.length) out.push(cur);
  return out;
};

const Captions: React.FC<{ text: string; frames: number; theme: Theme; top: number }> = ({ text, frames, theme, top }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const chunks = chunk(text);
  const lead = 10;
  const per = (frames - lead - 6) / chunks.length;
  const idx = Math.min(chunks.length - 1, Math.max(0, Math.floor((frame - lead) / per)));
  if (frame < lead) return null;
  const local = frame - lead - idx * per;
  const pop = spring({ frame: local, fps, config: { damping: 14, mass: 0.5 } });
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top, display: "flex", justifyContent: "center" }}>
      <div
        style={{
          display: "inline-flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "0 0.28em",
          maxWidth: 940,
          backgroundColor: "#0B0B0B",
          color: "#FFFFFF",
          fontFamily: display,
          fontWeight: 600,
          fontSize: 58,
          lineHeight: 1.18,
          letterSpacing: -1,
          padding: "14px 30px 18px",
          borderRadius: 22,
          boxShadow: "0 12px 28px rgba(0,0,0,.28)",
          transform: `scale(${0.86 + pop * 0.14})`,
          opacity: Math.min(1, pop * 2),
        }}
      >
        {chunks[idx].map((w, k) => {
          const hot = w.startsWith("*");
          const clean = w.replace(/\*/g, "");
          return (
            <span key={k} style={hot ? { color: theme.accent === "#DC2626" ? "#FF5A5A" : theme.accent } : undefined}>
              {clean}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const Collage: React.FC<{ scene: CollageScene; theme: Theme; paper: string; index: number }> = ({ scene, theme, paper, index }) => {
  const m = MODES[scene.mode];
  const dateRise = interpolate(useCurrentFrame(), [4, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  return (
    <AbsoluteFill>
      <PaperBg src={paper} mode={scene.mode} frames={scene.frames} seed={`p${index}`} />
      {scene.band ? <TornBand scene={scene} edge={m.edge} /> : null}
      <BigTitle text={scene.big} color={m.ink} top={scene.bigTop ?? 250} frames={scene.frames} />
      {scene.cut ? <Cut scene={scene} /> : null}
      {(scene.doodles ?? []).map((d, i) => (
        <DoodleView key={i} d={d} theme={theme} ink={m.ink} i={i} />
      ))}
      {scene.date ? (
        <div style={{ position: "absolute", left: 80, top: 170, opacity: dateRise, transform: `translateY(${(1 - dateRise) * 20}px)` }}>
          <span style={{ display: "inline-block", backgroundColor: theme.accent, color: "#fff", fontFamily: display, fontWeight: 600, fontSize: 40, letterSpacing: -0.6, padding: "8px 22px", borderRadius: 12, transform: "rotate(-2deg)" }}>
            {scene.date}
          </span>
        </div>
      ) : null}
      <Captions text={scene.caption} frames={scene.frames} theme={theme} top={scene.captionTop ?? 1430} />
      {scene.credit ? (
        <div style={{ position: "absolute", right: 60, top: 104, fontFamily: body, fontSize: 22, color: m.ink, opacity: 0.55 }}>{scene.credit}</div>
      ) : null}
    </AbsoluteFill>
  );
};

