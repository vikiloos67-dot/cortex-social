import React, { createContext, useContext } from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, random, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Arrow, draw, roughPath, Waves } from "./hand";
import { BandIn, CollageScene, CutIn, Doodle, TitleIn } from "./types";
import { accentOnDark, body, display, EASE_OUT, Theme } from "./theme";
import { IllusView } from "./illus";
import { Grain } from "./ui";
import { DEPART_VOIX, reperesVoix, VoixScene } from "./voix";

const ease = Easing.bezier(...EASE_OUT);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Bruitage ponctuel, calé sur l'image où l'élément arrive.
// Sous une voix off, les bruitages passent à l'arrière-plan.
export const SOUS_VOIX = 0.35;
const NiveauSfx = createContext(1);
export const Sfx: React.FC<{ at: number; name: string; volume?: number }> = ({ at, name, volume = 0.5 }) => {
  const niveau = useContext(NiveauSfx);
  return (
    <Sequence from={Math.max(0, Math.round(at))} layout="none">
      <Audio src={staticFile(`sfx/${name}.wav`)} volume={volume * niveau} />
    </Sequence>
  );
};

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
// Parallaxe à l'entrée seulement : chaque couche arrive à sa vitesse, puis tout s'arrête.
const useSettle = (dist: number, dur: number, delay = 0) => {
  const frame = useCurrentFrame();
  return dist * (1 - interpolate(frame, [delay, delay + dur], [0, 1], { ...clamp, easing: ease }));
};

// Une pastille ne finit jamais sur un petit mot (« la », « de », « et »…) :
// il passe au début de la suivante.
const LIAISON = /^(le|la|les|l'|un|une|de|du|des|d'|à|au|aux|en|et|ou|que|qui|ne|n'est|se|sa|son|ses|lui|leur|leurs|par|pour|sur|dans|est|ils|elle|il|on|plus)$/i;
export const chunk = (text: string) => {
  // *plusieurs mots* : chaque mot garde sa marque de couleur une fois séparé
  const words = text
    .replace(/\*([^*]+)\*/g, (_, g: string) => g.split(" ").map((w) => `*${w}*`).join(" "))
    .split(" ")
    .filter(Boolean);
  const out: string[][] = [];
  let cur: string[] = [];
  words.forEach((w, i) => {
    cur.push(w);
    // le dernier mot d'une phrase reste avec elle, jamais au début de la suivante
    if (cur.length === 4 && /[.!?]$/.test((words[i + 1] ?? "").replace(/\*/g, "")) && !/[.:,!?»]$/.test(w)) return;
    const plain = w.replace(/\*/g, "");
    const ends = /[.:,!?»]$/.test(plain) || /^\u00A0?[:?!]$/.test(plain);
    if (cur.length >= 4 || (ends && cur.length >= 2)) {
      const report: string[] = [];
      while (!ends && cur.length > 2 && LIAISON.test(cur[cur.length - 1].replace(/\*/g, ""))) report.unshift(cur.pop()!);
      out.push(cur);
      cur = report;
    }
  });
  // pas de dernier mot tout seul dans sa pastille
  if (cur.length === 1 && out.length && out[out.length - 1].length <= 4) out[out.length - 1].push(cur[0]);
  else if (cur.length) out.push(cur);
  return out;
};
const LEAD = 8;
const captionTiming = (text: string, frames: number, voix?: VoixScene) => {
  const chunks = chunk(text);
  if (voix) return { chunks, beats: reperesVoix(chunks, text, voix) };
  const per = (frames - LEAD - 4) / chunks.length;
  return { chunks, beats: chunks.map((_, i) => LEAD + i * per) };
};

const PaperBg: React.FC<{ src: string; mode: "dark" | "light"; seed: string }> = ({ src, mode, seed }) => {
  const y = useSettle(40, 26);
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
          height: 2400,
          objectFit: "cover",
          opacity: MODES[mode].paperOpacity,
          filter: MODES[mode].paperFilter,
          transform: `translateY(${y}px) rotate(${rot}deg)`,
        }}
      />
      <Grain opacity={mode === "dark" ? 0.1 : 0.07} />
    </AbsoluteFill>
  );
};

// Largeur approchée d'un titre en Inter Tight 600, en em : évite les mots coupés au bord.
const largeurTitre = (ligne: string) => [...ligne].reduce((a, c) => a + (/[MW%]/.test(c) ? 0.88 : /[CDGNOQHU]/.test(c) ? 0.73 : /[I.,!'’:]/.test(c) ? 0.28 : /\s/.test(c) ? 0.25 : 0.62) - 0.045, 0);

// Gros titre, quatre apparitions possibles ; en compteur si `count`.
const BigTitle: React.FC<{ scene: CollageScene; color: string; accent: string }> = ({ scene, color, accent }) => {
  const frame = useCurrentFrame() - (scene.bigDelay ?? 0);
  const { fps } = useVideoConfig();
  const mode: TitleIn = scene.enter?.title ?? "letters";
  let text = scene.big ?? "";
  if (scene.count) {
    const v = Math.round(scene.count.to * interpolate(frame, [4, 34], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }));
    text = v.toLocaleString("fr-FR").replace(/[\u202F\u00A0,]/g, "\u00A0") + (scene.count.suffix ?? "");
  }
  const lines = (scene.big ?? "").split("\n");
  const longest = Math.max(...lines.map((l) => l.length));
  const largeur = Math.max(...lines.map(largeurTitre), 1);
  const size = Math.min(330, Math.floor(1720 / Math.max(longest, 4)), Math.floor(980 / largeur));
  const y = useSettle(70, 22, scene.bigDelay ?? 0);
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
          {li === shown.length - 1 && frame >= 0 && n < text.length ? (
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
        <div style={{ ...base, clipPath: `inset(-25% ${(1 - p) * 106 - 6}% -25% -6%)` }}>{shown.join("\n")}</div>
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
      <div key={li} style={{ overflow: "hidden", height: size * 1.1, paddingTop: size * 0.18, marginTop: -size * 0.18, boxSizing: "border-box", whiteSpace: "nowrap" }}>
        {[...line].map((ch) => {
          const s = spring({ frame: frame - 2 - k++ * 1.6, fps, config: { damping: 200, mass: 0.7 } });
          return (
            <span key={k} style={{ ...base, display: "inline-block", transform: `translateY(${(1 - s) * 105}%)`, opacity: s > 0.001 ? 1 : 0 }}>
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
      {mode === "stamp" ? <Sfx at={(scene.bigDelay ?? 0) + 6} name="mouse-click" volume={0.7} /> : null}
      {mode === "wipe" ? <Sfx at={(scene.bigDelay ?? 0) + 2} name="whoosh" volume={0.35} /> : null}
    </div>
  );
};

// Photo posée en bande de papier déchiré.
const TornBand: React.FC<{ scene: CollageScene; edge: string }> = ({ scene, edge }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const band = scene.band!;
  const mode: BandIn = scene.enter?.band ?? "drop";
  const y = useSettle(120, 24);
  const zoom = 1.06;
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
      <Sfx at={mode === "slap" ? 3 : 0} name="page-turn" volume={0.55} />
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
  const y = useSettle(190, 26, 4);
  const scale = 1;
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
      {mode === "reveal" ? null : <Sfx at={4} name="whoosh" volume={0.4} />}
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
const Line: React.FC<{ d: string; p: number; color: string; w: number }> = ({ d, p, color, w }) =>
  // un trait pas encore commencé laisserait un point : son extrémité ronde
  p > 0 ? <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" /> : null;

// Un point qui parcourt la frise ; s'il y a des nombres aux extrémités, il les compte.
const Traveller: React.FC<{ d: Extract<Doodle, { kind: "timeline" }>; x0: number; x1: number; y: number; color: string }> = ({ d, x0, x1, y, color }) => {
  const frame = useCurrentFrame();
  const [a, b] = d.travel!;
  const p = interpolate(frame, [a, b], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  if (frame < a) return null;
  const x = x0 + (x1 - x0) * p;
  const from = parseInt(d.from, 10);
  const to = parseInt(d.to, 10);
  const label = Number.isNaN(from) || Number.isNaN(to) ? null : String(Math.round(from + (to - from) * p));
  return (
    <>
      <div style={{ position: "absolute", left: x - 20, top: y - 20, width: 40, height: 40, borderRadius: 20, backgroundColor: color, boxShadow: `0 0 0 10px ${color}33` }} />
      {label ? (
        <div style={{ position: "absolute", left: x - 120, width: 240, top: y + 120, textAlign: "center", fontFamily: display, fontWeight: 600, fontSize: 64, color }}>{label}</div>
      ) : null}
    </>
  );
};

// Étiquette collée par-dessus le collage.
const Sticker: React.FC<{ d: Extract<Doodle, { kind: "sticker" }>; theme: Theme; start: number }> = ({ d, theme, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - start, fps, config: { damping: 12, mass: 0.5, stiffness: 190 } });
  const sortie = d.out === undefined ? 1 : interpolate(frame, [d.out, d.out + 8], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (frame < start || sortie <= 0) return null;
  const style = d.style ?? "paper";
  const size = d.size ?? 44;
  const look: React.CSSProperties =
    style === "stamp"
      ? { border: `6px solid ${theme.accent}`, color: theme.accent, backgroundColor: "rgba(255,255,255,.06)", textTransform: "uppercase", letterSpacing: 1 }
      : style === "red"
        ? { backgroundColor: theme.accent, color: "#fff" }
        : { backgroundColor: "#FFFCE1", color: "#171717", boxShadow: "0 10px 24px rgba(0,0,0,.3)", clipPath: torn(`st${d.text}`, 4, 10) };
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: d.x,
          top: d.y,
          padding: style === "paper" ? "18px 30px 22px" : "8px 22px 12px",
          borderRadius: style === "paper" ? 0 : 14,
          fontFamily: display,
          fontWeight: 600,
          fontSize: size,
          letterSpacing: -size * 0.02,
          whiteSpace: "pre",
          transform: `rotate(${(d.rotate ?? -3) + (1 - s) * 12}deg) scale(${(1.5 - 0.5 * s) * (0.7 + 0.3 * sortie)})`,
          opacity: Math.min(1, s * 3) * sortie,
          ...look,
        }}
      >
        {d.text}
      </div>
      <Sfx at={start} name={style === "stamp" ? "mouse-click" : "page-turn"} volume={style === "stamp" ? 0.7 : 0.45} />
    </>
  );
};

const DoodleView: React.FC<{ d: Doodle; theme: Theme; ink: string; i: number }> = ({ d, theme, ink, i }) => {
  const frame = useCurrentFrame();
  const start = d.at ?? 16 + i * 10;
  if (d.kind === "arrow") return <Arrow from={d.from} to={d.to} color={theme.accent} start={start} />;
  if (d.kind === "waves") return <Waves x={d.x} y={d.y} color={theme.accent} start={start} />;
  if (d.kind === "sticker") return <Sticker d={d} theme={theme} start={start} />;
  if (d.kind === "cutline") {
    // pointillés rouges qui traversent le sujet, avec une paire de ciseaux qui suit
    const p = draw(frame, start, 24);
    const x = d.x0 + (d.x1 - d.x0) * p;
    return (
      <AbsoluteFill>
        <Svg>
          {p > 0 ? <line x1={d.x0} x2={x} y1={d.y} y2={d.y} stroke={theme.accent} strokeWidth={8} strokeDasharray="26 16" strokeLinecap="round" /> : null}
        </Svg>
        {p > 0 && p < 1.01 ? (
          <div style={{ position: "absolute", left: x - 34, top: d.y - 44, fontSize: 64, color: theme.accent, transform: "rotate(-90deg)", opacity: p >= 1 ? 0 : 1 }}>✂</div>
        ) : null}
        <Sfx at={start} name="whip" volume={0.3} />
      </AbsoluteFill>
    );
  }
  if (d.kind === "obelisk") {
    // obélisque à l'encre, tracé de bas en haut
    const w = d.height * 0.14;
    const top = d.bottom - d.height;
    const pts: [number, number][] = [
      [d.x - w / 2, d.bottom], [d.x - w / 2.6, top + w * 1.2], [d.x, top], [d.x + w / 2.6, top + w * 1.2], [d.x + w / 2, d.bottom], [d.x - w / 2, d.bottom],
    ];
    return (
      <Svg>
        <Line d={roughPath(pts, `ob${i}`, 2)} p={draw(frame, start, 22)} color={ink} w={8} />
      </Svg>
    );
  }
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
  const x0 = 200;
  const x1 = 880;
  const ticks = d.cross === false ? [0, 1] : [0, 0.25, 0.5, 0.75, 1];
  const label = (txt: string, x: number, from: number, color = ink, size = txt.length > 6 ? 50 : 64) => {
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
        {d.cross === false ? null : (
          <>
            <Line d={roughPath([[x1 - 52, y - 52], [x1 + 52, y + 52]], "x0", 3)} p={draw(frame, start + 32, 7)} color={theme.accent} w={18} />
            <Line d={roughPath([[x1 + 52, y - 52], [x1 - 52, y + 52]], "x1", 3)} p={draw(frame, start + 38, 7)} color={theme.accent} w={18} />
          </>
        )}
      </Svg>
      {label(d.from, x0, start)}
      {label(d.to, x1, start + 28, theme.accent)}
      <div style={{ position: "absolute", left: 0, right: 0, top: y - 100, textAlign: "center", fontFamily: display, fontWeight: 600, fontSize: 44, color: ink, opacity: draw(frame, start + 14, 8) * 0.7 }}>
        {d.mid}
      </div>
      {d.travel ? <Traveller d={d} x0={x0} x1={x1} y={y} color={theme.accent} /> : null}
    </AbsoluteFill>
  );
};

// Légende en pastilles noires, 2 à 4 mots à la fois ; chaque pastille entre
// d'un côté différent pour ne pas répéter le même geste.
const Captions: React.FC<{ text: string; frames: number; theme: Theme; top: number; voix?: VoixScene }> = ({ text, frames, theme, top, voix }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { chunks, beats } = captionTiming(text, frames, voix);
  if (frame < beats[0]) return null;
  const idx = beats.reduce((acc, b, i) => (frame >= b ? i : acc), 0);
  const local = frame - beats[idx];
  const pop = spring({ frame: local, fps, config: { damping: 200, mass: 0.4 } });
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
          transform: `scale(${0.94 + pop * 0.06})`,
          opacity: Math.min(1, pop * 2),
        }}
      >
        {chunks[idx].map((w, k) => {
          const hot = w.startsWith("*");
          const clean = w.replace(/\*/g, "");
          // les mots apparaissent l'un après l'autre dans la pastille
          const wk = interpolate(local, [k * 2, k * 2 + 4], [0, 1], clamp);
          return (
            <span key={k} style={{ opacity: wk, color: hot ? accentOnDark(theme.accent) : undefined }}>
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
  const sound = <Sfx at={frames - 32} name="mouse-click" volume={0.7} />;
  if (frame < frames - 34) return sound;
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
      {sound}
    </div>
  );
};

type CollageProps = { scene: CollageScene; theme: Theme; paper: string; index: number };

export const Collage: React.FC<CollageProps> = (props) => (
  <NiveauSfx.Provider value={props.scene.voix ? SOUS_VOIX : 1}>
    <Feuille {...props} />
    {props.scene.voix ? (
      <Sequence from={DEPART_VOIX} layout="none">
        <Audio src={staticFile(props.scene.voix.src)} />
      </Sequence>
    ) : null}
  </NiveauSfx.Provider>
);

const Feuille: React.FC<CollageProps> = ({ scene, theme, paper, index }) => {
  const frame = useCurrentFrame();
  const m = MODES[scene.mode];
  const dateIn = spring({ frame: frame - 6, fps: 30, config: { damping: 12, mass: 0.5 } });
  // Caméra lente et continue sur toute la scène (sans à-coup) : les couches
  // glissent à des vitesses différentes, donc la parallaxe reste vivante.
  const c = interpolate(frame, [0, scene.frames], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const layer = (dy: number, ds = 0): React.CSSProperties => ({ transform: `translateY(${-dy * 1.5 * c}px) scale(${1 + ds * c})` });
  const illus = scene.illus ? (Array.isArray(scene.illus) ? scene.illus : [scene.illus]) : [];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={layer(14, 0.03)}>
        <PaperBg src={paper} mode={scene.mode} seed={`p${index}`} />
      </AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${1 + 0.05 * c})` }}>
        {scene.band ? (
          <AbsoluteFill style={layer(30, 0.02)}>
            <TornBand scene={scene} edge={m.edge} />
          </AbsoluteFill>
        ) : null}
        {scene.big ? (
          <AbsoluteFill style={layer(18)}>
            {scene.bigAvant && frame < (scene.bigDelay ?? 0) + 4 ? <BigTitle scene={{ ...scene, big: scene.bigAvant, bigDelay: 0 }} color={theme.accent} accent={theme.accent} /> : null}
            <BigTitle scene={scene} color={m.ink} accent={theme.accent} />
          </AbsoluteFill>
        ) : null}
        {scene.cut ? (
          <AbsoluteFill style={layer(46, 0.03)}>
            <Cut scene={scene} />
          </AbsoluteFill>
        ) : null}
        {illus.map((il, i) => (
          <IllusView key={i} il={il} theme={theme} ink={m.ink} />
        ))}
        <AbsoluteFill style={layer(46, 0.03)}>
          {(scene.doodles ?? []).map((d, i) => (
            <DoodleView key={i} d={d} theme={theme} ink={m.ink} i={i} />
          ))}
        </AbsoluteFill>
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
      <Captions text={scene.caption} frames={scene.frames} theme={theme} top={scene.captionTop ?? 1430} voix={scene.voix} />
      {scene.signoff ? <Signoff frames={scene.frames} ink={m.ink} /> : null}
      {scene.credit ? (
        <div style={{ position: "absolute", right: 60, top: 104, fontFamily: body, fontSize: 22, color: m.ink, opacity: 0.55 }}>{scene.credit}</div>
      ) : null}
    </AbsoluteFill>
  );
};
