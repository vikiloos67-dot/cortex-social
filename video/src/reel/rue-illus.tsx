import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "./collage";
import { display, Theme } from "./theme";
import { RueIllus } from "./types";

// Vieille photo explorée à la loupe : la caméra va d'un point à l'autre, s'arrête, puis repart.
// Des passants fantômes peuvent traverser la rue, et une horloge compter le temps de pose.
type Props = { il: RueIllus; theme: Theme; ink: string };
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PAPIER = "#FFFCE1";
const NOIR = "#171717";

// Silhouettes dessinées, base en (0, 0), environ 100 px de haut pour un piéton.
const Silhouette: React.FC<{ type: number; pas: number }> = ({ type, pas }) => {
  const j = Math.sin(pas) * 13;
  if (type === 2)
    return (
      <g>
        <path d="M-150 -60 h120 v-62 h-104 q-16 0 -16 20 Z M-20 -40 C10 -74 70 -78 100 -66 L122 -108 L148 -96 L132 -52 L112 -40 Z" />
        <path d={`M10 -44 L${2 + j} 0 M30 -44 L${34 - j} 0 M90 -44 L${84 + j} 0 M106 -46 L${112 - j} 0`} stroke="currentColor" strokeWidth={9} strokeLinecap="round" />
        <path d="M-34 -62 L30 -54" stroke="currentColor" strokeWidth={6} />
        {[-124, -58].map((x) => (
          <g key={x} transform={`translate(${x} -30) rotate(${pas * 30})`}>
            <circle r={29} fill="none" stroke="currentColor" strokeWidth={8} />
            <path d="M-28 0 H28 M0 -28 V28" stroke="currentColor" strokeWidth={4} />
          </g>
        ))}
      </g>
    );
  return (
    <g>
      <circle cy={-92} r={11} />
      {type === 0 ? <path d="M-10 -101 h20 v-22 h-20 Z M-17 -101 h34 v5 h-34 Z" /> : <path d="M-15 -94 a15 15 0 0 1 30 0 Z" />}
      {type === 0 ? <path d="M-15 -80 h30 l5 46 h-40 Z" /> : <path d="M-10 -80 h20 l22 78 h-64 Z" />}
      <path d={`M-4 -36 L${-j} 0 M4 -36 L${j} 0`} stroke="currentColor" strokeWidth={9} strokeLinecap="round" />
    </g>
  );
};

export const RueIllusView: React.FC<Props> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { top, hauteur: H } = il;
  const W = il.largeur ?? 1000;
  const pose = il.deja ? 1 : spring({ frame, fps, config: { damping: 16, mass: 0.8 } });
  // étape 0 = cadrage de départ ; z = agrandissement, (x, y) = point visé en part de la photo
  let [x, y, z] = [il.etapes[0].x, il.etapes[0].y, il.etapes[0].z];
  il.etapes.slice(1).forEach((e) => {
    const p = interpolate(frame, [e.at, e.at + (e.dur ?? 24)], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
    x += (e.x - x) * p;
    y += (e.y - y) * p;
    z *= Math.pow(e.z / z, p);
  });
  z *= 1 + frame * 0.00035;
  const ratio = il.ratio;
  const base = Math.max(W, H * ratio); // la photo couvre la fenêtre à z = 1
  const [iw, ih] = [base * z, (base / ratio) * z];
  const gauche = Math.min(0, Math.max(W - iw, W / 2 - x * iw));
  const haut = Math.min(0, Math.max(H - ih, H / 2 - y * ih));
  const f = il.fantomes;
  const vis = f ? 1 - interpolate(frame, [f.efface, f.efface + (f.dur ?? 34)], [0, 1], clamp) : 0;
  const crue = il.crue ? interpolate(frame, [il.crue.at, il.crue.at + il.crue.dur], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) }) : 0;
  const c = il.chrono;
  const t = c ? interpolate(frame, [c.at, c.at + c.dur], [0, 1], clamp) : 0;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 540 - W / 2, top, width: W, height: H, overflow: "hidden", border: `12px solid ${PAPIER}`, boxSizing: "border-box", boxShadow: "0 24px 60px rgba(0,0,0,.45)", transform: `translateY(${(1 - pose) * -1500}px) rotate(${(1 - pose) * 7}deg)` }}>
        <Img src={staticFile(il.src)} style={{ position: "absolute", left: gauche - 12, top: haut - 12, width: iw, height: ih, filter: "grayscale(1)" }} />
        {f && vis > 0 ? (
          <svg width={W} height={H} style={{ position: "absolute", left: -12, top: -12, color: "#0c0c0c", filter: `blur(${(1 - vis) * 9}px)` }}>
            {Array.from({ length: f.n }, (_, i) => {
              const voie = ((i * 5) % f.n) / f.n;
              const sens = i % 2 ? 1 : -1;
              const vit = 2.4 + random(`s${i}`) * 2.6;
              const l = W + 420;
              const px = ((((random(`d${i}`) * l + sens * vit * frame) % l) + l) % l) - 210;
              const type = i % 5 === 0 ? 2 : i % 2;
              const s = 0.62 + voie * 0.75;
              return (
                <g key={i} transform={`translate(${px} ${H * (0.62 + voie * 0.34)}) scale(${s * (type === 2 ? sens : 1)} ${s})`} fill="currentColor" stroke={PAPIER} strokeWidth={2.5} opacity={vis * 0.92}>
                  <Silhouette type={type} pas={frame * 0.35 + i} />
                </g>
              );
            })}
          </svg>
        ) : null}
        {crue > 0 ? (
          <svg width={W} height={H} style={{ position: "absolute", left: -12, top: -12 }}>
            {[0, 1, 2].map((i) => {
              const y = H - crue * H * (il.crue?.haut ?? 0.5) + i * 30;
              return <path key={i} d={`M${-240 + ((frame * (3 + i)) % 240)} ${y} ${Array.from({ length: 24 }, (_, k) => `q60 ${k % 2 ? 26 : -26} 120 0`).join(" ")} V${H + 60} H-240 Z`} fill={["#A9CBD8", "#3E7C9A", "#28566D"][i]} opacity={[0.55, 0.6, 0.6][i]} />;
            })}
          </svg>
        ) : null}
      </div>
      {c ? (
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible", opacity: interpolate(frame, [c.at - 8, c.at], [0, 1], clamp) }}>
          <g transform={`translate(${c.x} ${c.y})`}>
            <circle r={122} fill={PAPIER} stroke={NOIR} strokeWidth={9} />
            <circle r={92} fill="none" stroke={theme.accent} strokeWidth={24} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - t * 0.999} transform="rotate(-90)" />
            <text textAnchor="middle" y={24} fontFamily={display} fontWeight={800} fontSize={72} fill={NOIR}>{Math.max(1, Math.round(t * 5))}</text>
            <text textAnchor="middle" y={58} fontFamily={display} fontWeight={700} fontSize={28} fill={NOIR}>min</text>
          </g>
        </svg>
      ) : null}
      {il.repere && frame >= il.repere.at ? (
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
          <g transform={`translate(545 ${top + H / 2 + 20 - (1 - spring({ frame: frame - il.repere.at, fps, config: { damping: 10, mass: 0.6 } })) * 500})`}>
            <path d="M0 0 C-20 -50 -62 -74 -62 -124 A62 62 0 0 1 62 -124 C62 -74 20 -50 0 0 Z" fill={theme.accent} stroke={PAPIER} strokeWidth={9} />
            <circle cy={-124} r={24} fill={PAPIER} />
          </g>
        </svg>
      ) : null}
      {il.deja ? null : <Sfx at={0} name="page-turn" volume={0.5} />}
      {il.etapes.slice(1).map((e, i) => (
        <Sfx key={i} at={e.at} name="whoosh" volume={0.4} />
      ))}
    </AbsoluteFill>
  );
};
