import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "./collage";
import { body, Theme } from "./theme";
import { JupiterIllus } from "./types";

// Galilée : vue dans la lunette nuit après nuit, système du monde, ronde des lunes,
// barreaux, vue aux jumelles.
type Props<K extends JupiterIllus["kind"]> = { il: Extract<JupiterIllus, { kind: K }>; theme: Theme; ink: string };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PAPIER = "#FFFCE1";
const NOIR = "#171717";
const NUIT = "#0B1024";
const LUEUR = "#FFE9A8";
const D = "galilee-jupiter/cut";
const LUNES = ["io", "europe", "ganymede", "callisto"];
const plein: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" };
const monte = (frame: number, at: number, dur: number) => interpolate(frame, [at, at + dur], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
const glisse = (frame: number, at: number, dur: number) => interpolate(frame, [at, at + dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });

const Rond: React.FC<{ src: string; x: number; y: number; d: number; nb?: boolean; tourne?: number; z?: number }> = ({ src, x, y, d, nb, tourne = 0, z }) => (
  <Img src={staticFile(src)} style={{ position: "absolute", left: x - d / 2, top: y - d / 2, width: d, height: d, objectFit: "contain", transform: `rotate(${tourne}deg)`, filter: nb ? "grayscale(1)" : undefined, zIndex: z }} />
);

const Etoiles: React.FC<{ n: number; w: number; h: number; graine: string }> = ({ n, w, h, graine }) => (
  <>
    {Array.from({ length: n }, (_, i) => (
      <circle key={i} cx={random(`${graine}x${i}`) * w} cy={random(`${graine}y${i}`) * h} r={1 + random(`${graine}r${i}`) * 2.2} fill="#fff" opacity={0.15 + random(`${graine}o${i}`) * 0.4} />
    ))}
  </>
);

// Un point brillant.
const Point: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={34} fill={LUEUR} opacity={0.18} />
    <circle r={20} fill={LUEUR} opacity={0.35} />
    <circle r={11} fill="#fff" />
  </g>
);

// La lunette : Jupiter au centre, les points qui changent de place chaque nuit, et les notes de Galilée dessous.
const Nuits: React.FC<Props<"nuits">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pose = spring({ frame, fps, config: { damping: 16, mass: 0.8 } });
  const part = il.fin === undefined ? 0 : glisse(frame, il.fin, 16);
  if (part >= 1) return null;
  const { r, cy } = il;
  const derive = Math.sin(frame / 40) * 9;
  const place = (i: number): { x: number; s: number } => {
    let x = 0;
    let s = 0;
    il.nuits.forEach((n, k) => {
      const v = n.lunes[i];
      const p = k === 0 ? 1 : glisse(frame, n.at, 26);
      const cible = v ?? null;
      const vu = k === 0 ? monte(frame, n.at + i * 11, 7) : p;
      if (k === 0) {
        x = cible ?? 0;
        s = cible === null ? 0 : vu;
      } else {
        x = x + ((cible ?? 0) - x) * p;
        s = s + ((cible === null ? 0 : 1) - s) * p;
      }
    });
    return { x, s };
  };
  return (
    <AbsoluteFill style={{ transform: `scale(${(0.5 + 0.5 * pose) * (1 - part * 0.7)})`, transformOrigin: `540px ${cy}px`, opacity: 1 - part }}>
      <div style={{ position: "absolute", left: 540 - r, top: cy - r, width: 2 * r, height: 2 * r, borderRadius: "50%", backgroundColor: NUIT, overflow: "hidden", boxShadow: `0 0 0 16px ${NOIR}, 0 0 0 24px ${ink === NOIR ? theme.accent : theme.soft}, 0 30px 70px rgba(0,0,0,.45)` }}>
        <svg width={2 * r} height={2 * r} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform={`translate(${derive} ${derive * 0.5})`}>
            <Etoiles n={46} w={2 * r} h={2 * r} graine="lunette" />
          </g>
          {il.fil === undefined ? null : <line x1={r - r * 0.86 + derive} x2={r - r * 0.86 + r * 1.72 * monte(frame, il.fil, 18) + derive} y1={r} y2={r} stroke={theme.soft} strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round" />}
          <circle cx={r + derive} cy={r} r={r * 0.27} fill={LUEUR} opacity={0.12} />
          {[0, 1, 2, 3].map((i) => {
            const q = place(i);
            return <Point key={i} x={r + derive + q.x * r} y={r} s={q.s * (r / 340) * (1 + 0.07 * Math.sin(frame / 5 + i * 2))} />;
          })}
          {il.manque === undefined ? null : (
            <circle cx={r + 0.52 * r + derive} cy={r} r={(40 + 7 * Math.sin(frame / 4)) * monte(frame, il.manque, 10)} fill="none" stroke={theme.soft} strokeWidth={7} strokeDasharray="22 16" strokeDashoffset={-frame * 1.6} strokeLinecap="round" />
          )}
        </svg>
        <Rond src={`${D}/jupiter2.png`} x={r + derive} y={r} d={r * 0.36} />
      </div>
      {il.notes === undefined
        ? null
        : il.nuits.map((n, k) => {
            const at = k === 0 ? 4 : n.at + 14;
            const s = spring({ frame: frame - at, fps, config: { damping: 14, mass: 0.6 } });
            if (frame < at) return null;
            return (
              <div key={k} style={{ position: "absolute", left: 130, width: 820, top: (il.notes ?? 0) + k * 118, height: 102, backgroundColor: PAPIER, boxShadow: "0 12px 26px rgba(0,0,0,.28)", transform: `translateX(${(1 - s) * -1000}px) rotate(${k % 2 ? 0.8 : -0.8}deg)`, display: "flex", alignItems: "center" }}>
                <div style={{ width: 270, paddingLeft: 34, fontFamily: body, fontWeight: 700, fontSize: 42, color: NOIR, whiteSpace: "nowrap" }}>{n.date}</div>
                <svg width={500} height={102}>
                  <circle cx={250} cy={51} r={22} fill="none" stroke={NOIR} strokeWidth={6} />
                  {n.lunes.map((v, i) =>
                    v === null ? null : (
                      <g key={i} transform={`translate(${250 + v * 265} 51)`} stroke={theme.accent} strokeWidth={6} strokeLinecap="round">
                        <path d="M0 -15 V15 M-13 -8 L13 8 M-13 8 L13 -8" />
                      </g>
                    ),
                  )}
                </svg>
              </div>
            );
          })}
      <Sfx at={2} name="shutter-old" volume={0.5} />
      {il.nuits.slice(1).map((n, k) => (
        <Sfx key={k} at={n.at} name="whoosh" volume={0.45} />
      ))}
    </AbsoluteFill>
  );
};

// Système du monde : la Terre au centre et tout qui tourne ; à `bascule`, le Soleil prend sa place.
const ASTRES = [
  { r: 0.44, d: 0.07, v: 1.5, a: 1.1, c: "#B9B4A5" },
  { r: 0.62, d: 0.09, v: 0.95, a: 3.6, c: "#E8D9A6" },
  { r: 1, d: 0.1, v: 0.45, a: 5.2, c: "#C96F4A" },
];
const Systeme: React.FC<Props<"systeme">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pose = spring({ frame, fps, config: { damping: 16, mass: 0.8 } });
  const { cy, r } = il;
  const p = il.bascule === undefined ? 0 : interpolate(frame, [il.bascule, il.bascule + 26], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const w = frame * 0.03;
  const orbite = r * 0.8;
  const a = -0.7 + w * 0.7;
  const [ox, oy] = [540 + Math.cos(a) * orbite, cy + Math.sin(a) * orbite];
  // la Terre s'écarte par un côté, le Soleil arrive par l'autre
  const arc = Math.sin(p * Math.PI) * r * 0.34;
  const terre = { x: 540 + (ox - 540) * p - Math.sin(a) * arc, y: cy + (oy - cy) * p + Math.cos(a) * arc };
  const soleil = { x: ox + (540 - ox) * p + Math.sin(a) * arc, y: oy + (cy - oy) * p - Math.cos(a) * arc };
  return (
    <AbsoluteFill style={{ transform: `scale(${0.4 + 0.6 * pose})`, transformOrigin: `540px ${cy}px` }}>
      {il.fond === undefined ? null : (
        <Img src={staticFile(il.fond)} style={{ position: "absolute", left: 540 - r * 1.12, top: cy - r * 1.12, width: r * 2.24, height: r * 2.24, borderRadius: "50%", transform: `rotate(${frame * 0.16}deg)`, opacity: 0.5, border: `8px solid ${NOIR}`, boxSizing: "border-box" }} />
      )}
      <svg style={plein}>
        {[...ASTRES.map((q) => q.r), 0.8].map((q, i) => (
          <circle key={i} cx={540} cy={cy} r={q * r} fill="none" stroke={q === 0.8 ? theme.accent : ink} strokeWidth={q === 0.8 ? 9 : 5} opacity={q === 0.8 ? 1 : 0.5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - monte(frame, 2 + i * 4, 18)} transform={`rotate(-90 540 ${cy})`} />
        ))}
        {ASTRES.map((q, i) => {
          const b = q.a + w * q.v;
          return <circle key={i} cx={540 + Math.cos(b) * q.r * r} cy={cy + Math.sin(b) * q.r * r} r={q.d * r * 0.62} fill={q.c} stroke={NOIR} strokeWidth={4} />;
        })}
      </svg>
      <Rond src={`${D}/soleil.png`} x={soleil.x} y={soleil.y} d={r * (0.36 + 0.16 * p)} tourne={frame * 0.1} />
      <Rond src={`${D}/terre.png`} x={terre.x} y={terre.y} d={r * (0.52 - 0.22 * p)} />
      <Sfx at={2} name="whoosh" volume={0.4} />
      {il.bascule === undefined ? null : <Sfx at={il.bascule} name="whip" volume={0.6} />}
    </AbsoluteFill>
  );
};

// Les quatre lunes, en vraies photos, tournent autour de Jupiter.
const Ronde: React.FC<Props<"ronde">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < il.at) return null;
  const s = spring({ frame: frame - il.at, fps, config: { damping: 15, mass: 0.8 } });
  const f = frame - il.at;
  const { cy, r } = il;
  const rayons = [1.45, 1.8, 2.2, 2.6];
  return (
    <AbsoluteFill style={{ transform: `rotate(-9deg) scale(${s})`, transformOrigin: `540px ${cy}px` }}>
      <svg style={plein}>
        {rayons.map((q, i) => (
          <ellipse key={i} cx={540} cy={cy} rx={q * r} ry={q * r * 0.36} fill="none" stroke={theme.soft} strokeWidth={5} opacity={0.55} />
        ))}
      </svg>
      <Rond src={`${D}/jupiter2.png`} x={540} y={cy} d={r * 2} z={5} />
      {rayons.map((q, i) => {
        const a = 0.8 + i * 1.7 + f * (0.075 - i * 0.015);
        const devant = Math.sin(a) > 0;
        return <Rond key={i} src={`${D}/${LUNES[i]}.png`} x={540 + Math.cos(a) * q * r} y={cy + Math.sin(a) * q * r * 0.36} d={r * (0.4 + 0.07 * Math.sin(a))} z={devant ? 8 : 2} />;
      })}
      <Sfx at={il.at} name="whip" volume={0.6} />
    </AbsoluteFill>
  );
};

// Barreaux qui tombent un à un devant une image.
const Barreaux: React.FC<Props<"barreaux">> = ({ il }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n = 7;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: il.top, height: il.hauteur, overflow: "hidden" }}>
        {Array.from({ length: n }, (_, i) => {
          const s = spring({ frame: frame - il.at - i * 3, fps, config: { damping: 17, mass: 0.7 } });
          return <div key={i} style={{ position: "absolute", left: 60 + i * 152, top: 0, width: 34, height: "100%", borderRadius: 8, background: "linear-gradient(90deg,#111,#5a5f66 45%,#1b1d20)", transform: `translateY(${(1 - s) * -110}%)`, boxShadow: "8px 0 16px rgba(0,0,0,.4)" }} />;
        })}
      </div>
      <Sfx at={il.at} name="shutter-old" volume={0.7} />
      <Sfx at={il.at + 10} name="shutter-old" volume={0.6} />
    </AbsoluteFill>
  );
};

// Vue aux jumelles : on cherche, puis Jupiter et ses quatre points.
const Jumelles: React.FC<Props<"jumelles">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < il.at) return null;
  const s = spring({ frame: frame - il.at, fps, config: { damping: 15, mass: 0.8 } });
  const f = frame - il.at;
  const { cy, r } = il;
  const cherche = 1 - glisse(f, 6, 30);
  const [dx, dy] = [cherche * -520 + Math.sin(f / 21) * 9, cherche * 210 + Math.cos(f / 17) * 7];
  const e = r * 0.66;
  return (
    <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: `540px ${cy}px` }}>
      <svg style={plein}>
        <defs>
          <clipPath id="jumelles">
            <circle cx={540 - e} cy={cy} r={r} />
            <circle cx={540 + e} cy={cy} r={r} />
          </clipPath>
        </defs>
        {[-e, e].map((q) => (
          <circle key={q} cx={540 + q} cy={cy} r={r + 12} fill={NOIR} stroke={theme.soft} strokeWidth={8} />
        ))}
        <g clipPath="url(#jumelles)">
          <rect x={0} y={cy - r} width={1080} height={2 * r} fill="#131B3D" />
          <g transform={`translate(${dx - 300} ${cy - r - 200 + dy})`}>
            <Etoiles n={120} w={1700} h={2 * r + 400} graine="ciel" />
          </g>
          <g transform={`translate(${540 + dx} ${cy + dy}) rotate(-14)`}>
            <circle r={76} fill={LUEUR} opacity={0.16} />
            <circle r={44} fill="#FFF3CF" />
            {[-250, -140, 118, 215].map((x, i) => (
              <Point key={i} x={x} y={0} s={0.85 * monte(f, 26 + i * 6, 8) * (1 + 0.1 * Math.sin(frame / 5 + i))} />
            ))}
          </g>
        </g>
      </svg>
      <Sfx at={il.at} name="whoosh" volume={0.45} />
      <Sfx at={il.at + 34} name="ding" volume={0.35} />
    </AbsoluteFill>
  );
};

export const JupiterIllusView: React.FC<{ il: JupiterIllus; theme: Theme; ink: string }> = ({ il, theme, ink }) => {
  switch (il.kind) {
    case "nuits":
      return <Nuits il={il} theme={theme} ink={ink} />;
    case "systeme":
      return <Systeme il={il} theme={theme} ink={ink} />;
    case "ronde":
      return <Ronde il={il} theme={theme} ink={ink} />;
    case "barreaux":
      return <Barreaux il={il} theme={theme} ink={ink} />;
    case "jumelles":
      return <Jumelles il={il} theme={theme} ink={ink} />;
  }
};
