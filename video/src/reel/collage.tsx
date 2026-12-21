import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Arrow, draw, roughPath, Waves } from "./hand";
import { BandIn, CollageScene, CutIn, Doodle, TitleIn } from "./types";
import { body, display, EASE_OUT, Theme } from "./theme";
import { Grain } from "./ui";

const ease = Easing.bezier(...EASE_OUT);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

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
  return -speed * interpolate(frame, [0, frames], [0, 1], clamp);
};

// Rythme : un léger à-coup de cadre à chaque nouvelle légende.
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
const LEAD = 8;
const captionTiming = (text: string, frames: number) => {
  const chunks = chunk(text);
  const per = (frames - LEAD - 4) / chunks.length;
  return { chunks, per, beats: chunks.map((_, i) => LEAD + i * per) };
};

const PaperBg: React.FC<{ src: string; mode: "dark" | "light"; frames: number; seed: string }> = ({ src, mode, frames, seed }) => {
  const y = useDrift(frames, 50);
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

// Gros titre, quatre apparitions possibles ; en compteur si `count`.
const BigTitle: React.FC<{ scene: CollageScene; color: string; accent: string }> = ({ scene, color, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const mode: TitleIn = scene.enter?.title ?? "letters";
  let text = scene.big;
  if (scene.count) {
    const v = Math.round(scene.count.to * interpolate(frame, [4, 34], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }));
    text = v.toLocaleString("fr-FR").replace(/[\u202F\u00A0,]/g, "\u00A0") + (scene.count.suffix ?? "");
  }
  const lines = scene.big.split("\n");
  const longest = Math.max(...lines.map((l) => l.length));
  const size = Math.min(330, Math.floor(1720 / Math.max(longest, 4)));
  const y = useDrift(scene.frames, 80);
  const base: React.CSSProperties = {
    fontFamily: display,
    fontWeight: 600,
    fontSize: size,
    letterSpacing: -size * 0.045,
    color,
    lineHeight: `${size * 0.92}px`,
    whiteSpace: "pre",
  };
  const shown = text.split("\n");
  let body: React.ReactNode;
  if (mode === "stamp") {
    // Tampon : arrive trop gros, s'écrase avec un léger dépassement.
    const s = spring({ frame: frame - 2, fps, config: { damping: 11, mass: 0.6, stiffness: 180 } });
    body = (
      <div style={{ ...base, transform: `scale(${2.4 - 1.4 * s}) rotate(${(1 - s) * -9}deg)`, opacity: interpolate(frame, [2, 6], [0, 1], clamp) }}>
        {shown.join("\n")}
      </div>
    );
  } else if (mode === "type") {
    // Machine à écrire : une lettre toutes les 2 images, curseur rouge.
    const n = Math.floor(interpolate(frame, [2, 2 + text.length * 2], [0, text.length], clamp));
    let left = n;
    body = shown.map((line, li) => {
      const part = line.slice(0, Math.max(0, left));
      left -= line.length;
      return (
        <div key={li} style={base}>
          {part}
          {li === shown.length - 1 && frame % 16 < 9 ? (
            <span style={{ display: "inline-block", width: size * 0.08, height: size * 0.72, backgroundColor: accent, marginLeft: size * 0.04, verticalAlign: "-0.06em" }} />
          ) : null}
        </div>
      );
    });
  } else if (mode === "wipe") {
    // Volet : un feutre de couleur balaie, le mot apparaît derrière lui.
    const p = interpolate(frame, [2, 18], [0, 1], { ...clamp, easing: ease });
    const bar = interpolate(frame, [2, 18, 26], [0, 1, 1], clamp);
    const barOut = interpolate(frame, [18, 28], [0, 1], { ...clamp, easing: ease });
    body = (
      <div style={{ position: "relative", display: "inline-block" }}>
        <div style={{ ...base, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` }}>{shown.join("\n")}</div>
        <div
          style={{
            position: "absolute",
            top: "8%",
            bottom: "8%",
            left: `${barOut * 100}%`,
            width: `${Math.max(0, bar - barOut) * 100}%`,
            backgroundColor: accent,
          }}
        />
      </div>
    );
  } else {
    // Lettres qui montent derrière un cache.
    let k = 0;
    body = shown.map((line, li) => (
      <div key={li} style={{ overflow: "hidden", height: size * 0.92 }}>
        {[...line].map((ch) => {
          const s = spring({ frame: frame - 2 - k++ * 1.6, fps, config: { damping: 200, mass: 0.7 } });
          return (
            <span key={k} style={{ ...base, display: "inline-block", transform: `translateY(${(1 - s) * 105}%)` }}>
              {ch}
            </span>
          );
        })}
      </div>
    ));
  }
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: scene.bigTop ?? 250, transform: `translateY(${y}px)`, textAlign: "center" }}>
      {body}
    </div>
  );
};

// Photo posée en bande de papier déchiré.
const TornBand: React.FC<{ scene: CollageScene; edge: string }> = ({ scene, edge }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const band = scene.band!;
  const mode: BandIn = scene.enter?.band ?? "drop";
  const y = useDrift(scene.frames, 120);
  const zoom = interpolate(frame, [0, scene.frames], [1.06, 1.18]);
  const rot = band.rotate ?? -2;
  let transform = `translateY(${y}px) rotate(${rot}deg)`;
  let clip: string | undefined;
  let opacity = 1;
  if (mode === "slap") {
    // Plaquée : arrive de biais, plus grande, et se colle d'un coup.
    const s = spring({ frame, fps, config: { damping: 13, mass: 0.6, stiffness: 200 } });
    transform = `translateY(${y}px) rotate(${rot + (1 - s) * 14}deg) scale(${1.35 - 0.35 * s})`;
    opacity = interpolate(frame, [0, 4], [0, 1], clamp);
  } else if (mode === "unroll") {
    // Déroulée de gauche à droite.
    const p = interpolate(frame, [0, 18], [0, 1], { ...clamp, easing: ease });
    clip = `inset(-40px ${(1 - p) * 100}% -40px -40px)`;
  } else {
    const s = spring({ frame, fps, config: { damping: 16, mass: 0.8 } });
    transform = `translateY(${y + (1 - s) * -1200}px) rotate(${rot + (1 - s) * -6}deg)`;
  }
  const seed = band.src;
  return (
    <div style={{ position: "absolute", left: -40, right: -40, top: band.top, height: band.height, transform, clipPath: clip, opacity }}>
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
  const mode: CutIn = scene.enter?.cut ?? "rise";
  const y = useDrift(scene.frames, 190);
  const scale = interpolate(frame, [0, scene.frames], [1, 1.07]);
  const x0 = cut.x ?? 0;
  let tx = x0;
  let ty = y;
  let sc = scale;
  let rot = 0;
  let opacity = 1;
  let clip: string | undefined;
  if (mode === "drop") {
    const s = spring({ frame: frame - 4, fps, config: { damping: 9, mass: 0.7, stiffness: 160 } });
    ty += (1 - s) * -1500;
    rot = (1 - s) * 6;
  } else if (mode === "pop") {
    const s = spring({ frame: frame - 4, fps, config: { damping: 9, mass: 0.5, stiffness: 170 } });
    sc *= 0.35 + 0.65 * s;
    rot = (1 - s) * -12;
    opacity = interpolate(frame, [4, 8], [0, 1], clamp);
  } else if (mode === "slide") {
    const s = spring({ frame: frame - 4, fps, config: { damping: 15, mass: 0.7 } });
    tx += (1 - s) * 1100;
    rot = (1 - s) * 10;
  } else if (mode === "reveal") {
    const p = interpolate(frame, [4, 24], [0, 1], { ...clamp, easing: ease });
    clip = `circle(${p * 80}% at 50% 85%)`;
  } else {
    const s = spring({ frame: frame - 6, fps, config: { damping: 18, mass: 0.9 } });
    ty += (1 - s) * 300;
    opacity = Math.min(1, s * 1.6);
  }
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
        transform: `translate(${tx}px, ${ty}px) scale(${sc}) rotate(${rot}deg)`,
        transformOrigin: "50% 100%",
        opacity,
        clipPath: clip,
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

const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>{children}</svg>
);
const Line: React.FC<{ d: string; p: number; color: string; w: number }> = ({ d, p, color, w }) => (
  <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
);

const DoodleView: React.FC<{ d: Doodle; theme: Theme; ink: string; i: number }> = ({ d, theme, ink, i }) => {
  const frame = useCurrentFrame();
  const start = d.at ?? 16 + i * 10;
  if (d.kind === "arrow") return <Arrow from={d.from} to={d.to} color={theme.accent} start={start} />;
  if (d.kind === "waves") return <Waves x={d.x} y={d.y} color={theme.accent} start={start} />;
  if (d.kind === "underline") {
    const pts: [number, number][] = [];
    for (let k = 0; k <= 6; k++) pts.push([d.x0 + ((d.x1 - d.x0) * k) / 6, d.y + (k % 2 ? 8 : -6)]);
    return (
      <Svg>
        <Line d={roughPath(pts, `u${i}`, 4)} p={draw(frame, start, 12)} color={theme.accent} w={20} />
      </Svg>
    );
  }
  if (d.kind === "circle") {
    const pts: [number, number][] = [];
    for (let k = 0; k <= 28; k++) {
      const a = -Math.PI * 0.6 + (k / 28) * Math.PI * 2.15;
      pts.push([d.cx + Math.cos(a) * d.rx, d.cy + Math.sin(a) * d.ry]);
    }
    return (
      <Svg>
        <Line d={roughPath(pts, `c${i}`, 6)} p={draw(frame, start, 16)} color={theme.accent} w={14} />
      </Svg>
    );
  }
  // Frise : de A à B, croix rouge sur l'échéance.
  const y = d.y;
  const x0 = 150;
  const x1 = 930;
  const ticks = [0, 0.25, 0.5, 0.75, 1];
  const label = (txt: string, x: number, from: number, color = ink, size = 64) => {
    const s = interpolate(frame, [from, from + 8], [0, 1], { ...clamp, easing: ease });
    return (
      <div style={{ position: "absolute", left: x - 160, width: 320, top: y + 44, textAlign: "center", fontFamily: display, fontWeight: 600, fontSize: size, letterSpacing: -size * 0.03, color, opacity: s, transform: `scale(${1.6 - 0.6 * s})` }}>
        {txt}
      </div>
    );
  };
  return (
    <AbsoluteFill>
      <Svg>
        <Line d={roughPath([[x0, y], [x0 + 200, y - 6], [x0 + 400, y + 5], [x0 + 600, y - 4], [x1, y]], "tl", 3)} p={draw(frame, start, 28)} color={ink} w={12} />
        {ticks.map((t, k) => {
          const x = x0 + (x1 - x0) * t;
          return <Line key={k} d={roughPath([[x, y - 28], [x, y + 28]], `t${k}`, 2)} p={draw(frame, start + t * 28, 5)} color={ink} w={10} />;
        })}
        <Line d={roughPath([[x1 - 52, y - 52], [x1 + 52, y + 52]], "x0", 3)} p={draw(frame, start + 32, 7)} color={theme.accent} w={18} />
        <Line d={roughPath([[x1 + 52, y - 52], [x1 - 52, y + 52]], "x1", 3)} p={draw(frame, start + 38, 7)} color={theme.accent} w={18} />
      </Svg>
      {label(d.from, x0, start)}
      {label(d.to, x1, start + 28, theme.accent)}
      <div style={{ position: "absolute", left: 0, right: 0, top: y - 100, textAlign: "center", fontFamily: display, fontWeight: 600, fontSize: 44, color: ink, opacity: draw(frame, start + 14, 8) * 0.7 }}>
        {d.mid}
      </div>
    </AbsoluteFill>
  );
};

// Légende en pastilles noires, 2 à 4 mots à la fois ; chaque pastille entre
// d'un côté différent pour ne pas répéter le même geste.
const Captions: React.FC<{ text: string; frames: number; theme: Theme; top: number }> = ({ text, frames, theme, top }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { chunks, per } = captionTiming(text, frames);
  if (frame < LEAD) return null;
  const idx = Math.min(chunks.length - 1, Math.floor((frame - LEAD) / per));
  const local = frame - LEAD - idx * per;
  const pop = spring({ frame: local, fps, config: { damping: 13, mass: 0.45 } });
  const side = idx % 3;
  const enter =
    side === 0
      ? `scale(${0.8 + pop * 0.2})`
      : side === 1
        ? `translateX(${(1 - pop) * -120}px) rotate(${(1 - pop) * -4}deg)`
        : `translateY(${(1 - pop) * 60}px) rotate(${(1 - pop) * 3}deg)`;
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
          fontSize: 60,
          lineHeight: 1.18,
          letterSpacing: -1,
          padding: "14px 30px 18px",
          borderRadius: 22,
          boxShadow: "0 12px 28px rgba(0,0,0,.28)",
          transform: `${enter} rotate(${idx % 2 ? 1 : -1}deg)`,
          opacity: Math.min(1, pop * 2.5),
        }}
      >
        {chunks[idx].map((w, k) => {
          const hot = w.startsWith("*");
          const clean = w.replace(/\*/g, "");
          // les mots apparaissent l'un après l'autre dans la pastille
          const wk = interpolate(local, [k * 2, k * 2 + 4], [0, 1], clamp);
          return (
            <span key={k} style={{ opacity: wk, color: hot ? (theme.accent === "#DC2626" ? "#FF5A5A" : theme.accent) : undefined }}>
              {clean}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// Tampon Cortex en fin de vidéo, posé sur le collage.
const Signoff: React.FC<{ frames: number; ink: string }> = ({ frames, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - (frames - 34), fps, config: { damping: 10, mass: 0.5, stiffness: 200 } });
  if (frame < frames - 34) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 1580, display: "flex", justifyContent: "center" }}>
      <div
        style={{
          border: `5px solid ${ink}`,
          borderRadius: 18,
          padding: "6px 26px 10px",
          fontFamily: display,
          fontWeight: 600,
          fontSize: 64,
          letterSpacing: -2,
          color: ink,
          transform: `scale(${2.2 - 1.2 * s}) rotate(${-6 + (1 - s) * -10}deg)`,
          opacity: Math.min(1, s * 3),
        }}
      >
        Cortex
      </div>
    </div>
  );
};

export const Collage: React.FC<{ scene: CollageScene; theme: Theme; paper: string; index: number }> = ({ scene, theme, paper, index }) => {
  const frame = useCurrentFrame();
  const m = MODES[scene.mode];
  // À-coup de cadre à chaque légende, et secousse quand un tampon tombe.
  const { beats } = captionTiming(scene.caption, scene.frames);
  let punch = 0;
  beats.forEach((b) => {
    if (frame >= b) punch += 0.016 * Math.exp(-(frame - b) / 4);
  });
  const stampHit = scene.enter?.title === "stamp" ? interpolate(frame, [7, 9, 15], [0, 1, 0], clamp) : 0;
  const shakeX = stampHit * (random(`sx${frame}`) - 0.5) * 26;
  const shakeY = stampHit * (random(`sy${frame}`) - 0.5) * 26;
  const dateIn = spring({ frame: frame - 6, fps: 30, config: { damping: 12, mass: 0.5 } });
  return (
    <AbsoluteFill>
      <PaperBg src={paper} mode={scene.mode} frames={scene.frames} seed={`p${index}`} />
      <AbsoluteFill style={{ transform: `translate(${shakeX}px, ${shakeY}px) scale(${1 + punch})` }}>
        {scene.band ? <TornBand scene={scene} edge={m.edge} /> : null}
        <BigTitle scene={scene} color={m.ink} accent={theme.accent} />
        {scene.cut ? <Cut scene={scene} /> : null}
        {(scene.doodles ?? []).map((d, i) => (
          <DoodleView key={i} d={d} theme={theme} ink={m.ink} i={i} />
        ))}
      </AbsoluteFill>
      {scene.date ? (
        <div style={{ position: "absolute", left: 80, top: 170 }}>
          <span
            style={{
              display: "inline-block",
              backgroundColor: theme.accent,
              color: "#fff",
              fontFamily: display,
              fontWeight: 600,
              fontSize: 42,
              letterSpacing: -0.6,
              padding: "8px 22px",
              borderRadius: 12,
              transform: `rotate(${-2 - (1 - dateIn) * 20}deg) scale(${dateIn})`,
            }}
          >
            {scene.date}
          </span>
        </div>
      ) : null}
      <Captions text={scene.caption} frames={scene.frames} theme={theme} top={scene.captionTop ?? 1430} />
      {scene.signoff ? <Signoff frames={scene.frames} ink={m.ink} /> : null}
      {scene.credit ? (
        <div style={{ position: "absolute", right: 60, top: 104, fontFamily: body, fontSize: 22, color: m.ink, opacity: 0.55 }}>{scene.credit}</div>
      ) : null}
    </AbsoluteFill>
  );
};
