import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "./collage";
import { display, Theme } from "./theme";
import { MuseeIllus } from "./types";

// Musée : tableau décroché d'un vrai mur, malle à double fond.
type Props<K extends MuseeIllus["kind"]> = { il: Extract<MuseeIllus, { kind: K }>; theme: Theme; ink: string };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PAPIER = "#FFFCE1";
const NOIR = "#171717";
const plein: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" };

// Bords déchirés en haut et en bas d'une bande de 1080 px.
const bande = (h: number, marge: number, graine: number) => {
  const dents = (y: number, sens: number) =>
    Array.from({ length: 28 }, (_, i) => `${(i / 27) * 1080}px ${y + sens * (marge + ((i * 53 + graine * 17) % 23))}px`);
  return `polygon(${[...dents(0, 1), ...dents(h, -1).reverse()].join(",")})`;
};

// Le tableau dans son cadre doré, en noir et blanc comme le reste de la photo.
const Tableau: React.FC<{ src: string; l: number; h: number }> = ({ src, l, h }) => (
  <div style={{ width: l, height: h, boxSizing: "border-box", padding: 26, background: "linear-gradient(135deg,#efefef,#8d8d8d 30%,#d9d9d9 55%,#6f6f6f)", boxShadow: "0 18px 34px rgba(0,0,0,.6), inset 0 0 0 5px #4a4a4a, inset 0 0 0 22px rgba(255,255,255,.18)" }}>
    <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1) contrast(1.1)", boxShadow: "0 0 0 4px #2b2b2b" }} />
  </div>
);

// Silhouettes de visiteurs en chapeau melon, vus de dos.
const TETES = [90, 990, 300, 780, 540, 190, 890, 420, 660];

const Decroche: React.FC<Props<"decroche">> = ({ il }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = 1080 / il.mur.largeur;
  const [cx, cy] = [il.place[0] * e, (il.place[1] - il.mur.haut) * e];
  const [l, h] = [il.place[2] * e, il.place[3] * e];
  const part = il.at === undefined ? 0 : frame - il.at;
  // décroché : un sursaut, une bascule, puis il sort du cadre par le côté
  const leve = interpolate(part, [0, 8, 14], [0, -34, -26], clamp);
  const sort = interpolate(part, [14, 34], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const zoom = 1 + frame * 0.00035;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, top: il.top, width: 1080, height: il.hauteur, transform: `rotate(${il.angle ?? -1}deg) scale(1.03)`, filter: "drop-shadow(0 20px 30px rgba(0,0,0,.4))" }}>
        <div style={{ position: "absolute", inset: 0, backgroundColor: PAPIER, clipPath: bande(il.hauteur, 0, 3) }} />
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", clipPath: bande(il.hauteur, 14, 8) }}>
          <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom})`, transformOrigin: `${cx}px ${cy}px` }}>
            <Img src={staticFile(il.mur.src)} style={{ position: "absolute", left: 0, top: -il.mur.haut * e, width: 1080, filter: "grayscale(1) contrast(1.08)" }} />
            {il.tableau === undefined || sort >= 1 ? null : (
              <div style={{ position: "absolute", left: cx - l / 2 + sort * 900, top: cy - h / 2 + leve + sort * 160, transform: `rotate(${interpolate(part, [0, 8, 34], [0, -5, 26], clamp)}deg)` }}>
                <Tableau src={il.tableau} l={l} h={h} />
              </div>
            )}
          </div>
          {il.foule === undefined ? null : (
            <svg style={plein}>
              {TETES.map((x, i) => {
                const s = spring({ frame: frame - (il.foule ?? 0) - i * 7, fps, config: { damping: 14, mass: 0.7 } });
                const y = il.hauteur + 330 - s * (560 + (i % 3) * 36) + Math.sin(frame / 16 + i) * 4;
                return (
                  <g key={i} transform={`translate(${x} ${y})`}>
                    <path d="M-120 330 C-120 170 -70 130 -34 122 V84 H34 V122 C70 130 120 170 120 330 Z" fill={i % 2 ? "#0c0c0c" : "#1d1d1d"} stroke="#5a5a5a" strokeWidth={3} />
                    <ellipse cy={54} rx={50} ry={60} fill={i % 2 ? "#0c0c0c" : "#1d1d1d"} />
                    <path d="M-54 22 C-54 -46 54 -46 54 22 Z" fill="#0a0a0a" stroke="#5a5a5a" strokeWidth={3} />
                    <ellipse cy={24} rx={82} ry={13} fill="#0a0a0a" stroke="#5a5a5a" strokeWidth={3} />
                  </g>
                );
              })}
            </svg>
          )}
        </div>
      </div>
      {il.at === undefined ? null : <Sfx at={il.at} name="switch" volume={0.6} />}
      {il.at === undefined ? null : <Sfx at={il.at + 14} name="whoosh" volume={0.6} />}
      {il.foule === undefined ? null : <Sfx at={il.foule} name="whoosh" volume={0.35} />}
    </AbsoluteFill>
  );
};

// Malle vue de dessus : le tableau au fond, une planche le cache, des affaires par-dessus.
const Malle: React.FC<Props<"malle">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [L, H] = [860, 600];
  const entree = spring({ frame, fps, config: { damping: 15, mass: 0.7 } });
  const pose = spring({ frame: frame - il.at, fps, config: { damping: 15, mass: 0.7 } });
  const planche = interpolate(frame, [il.planche, il.planche + 18], [-1, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const chute = (i: number) => spring({ frame: frame - il.affaires - i * 9, fps, config: { damping: 13, mass: 0.6 } });
  const mois = Math.round(interpolate(frame, [il.compteur.at, il.compteur.at + il.compteur.dur], [0, il.compteur.mois], { ...clamp, easing: Easing.out(Easing.quad) }));
  const objet = (i: number, x: number, y: number, angle: number, dessin: React.ReactNode) =>
    frame < il.affaires + i * 9 ? null : (
      <g key={i} transform={`translate(${x} ${y - (1 - chute(i)) * 700}) rotate(${angle})`} stroke={NOIR} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">{dessin}</g>
    );
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 540 - L / 2, top: il.top, width: L, height: H, transform: `translateY(${(1 - entree) * 900}px) rotate(-2deg)`, borderRadius: 26, backgroundColor: "#6E5B45", boxShadow: "0 26px 50px rgba(0,0,0,.5)", border: `8px solid ${NOIR}`, boxSizing: "border-box" }}>
        <div style={{ position: "absolute", inset: 34, backgroundColor: "#26201A", overflow: "hidden", borderRadius: 8, boxShadow: "inset 0 14px 40px rgba(0,0,0,.8)" }}>
          <div style={{ position: "absolute", left: 376, top: 248, width: 340, height: 470, opacity: Math.min(1, pose * 2), transform: `translate(-50%,-50%) rotate(90deg) scale(${1.35 - 0.35 * pose})` }}>
            <Img src={staticFile(il.src)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1) contrast(1.1)", boxShadow: "0 8px 22px rgba(0,0,0,.7)" }} />
          </div>
          <svg style={{ ...plein, transform: `translateX(${planche * 830}px)` }}>
            <rect x={0} y={0} width={780} height={520} fill="#B99A6E" />
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <path d={`M0 ${i * 130} H780`} stroke="#7C6340" strokeWidth={6} />
                <path d={`M40 ${i * 130 + 52} C240 ${i * 130 + 34} 420 ${i * 130 + 84} 740 ${i * 130 + 58}`} stroke="#A08256" strokeWidth={5} fill="none" />
              </g>
            ))}
          </svg>
          <svg style={plein}>
            {objet(0, 200, 170, -14, <path d="M-120 -80 L-50 -100 Q0 -62 50 -100 L120 -80 L150 0 L98 18 L92 110 H-92 L-98 18 L-150 0 Z" fill={PAPIER} />)}
            {objet(1, 560, 150, 28, <><rect x={-14} y={-60} width={28} height={190} fill="#8A6A3C" /><path d="M-78 -96 H62 Q80 -78 62 -56 H-78 Z" fill="#8f8f8f" /></>)}
            {objet(2, 420, 380, -8, <><path d="M-150 -34 H60 L150 20 V56 H-150 Z" fill="#3b3b3b" /><path d="M-150 56 H150 V76 H-150 Z" fill="#111" /></>)}
          </svg>
        </div>
        {[0, 1].map((i) => (
          <div key={i} style={{ position: "absolute", left: i ? undefined : -14, right: i ? -14 : undefined, top: 220, width: 28, height: 130, borderRadius: 14, backgroundColor: NOIR }} />
        ))}
      </div>
      {frame < il.compteur.at ? null : (
        <div style={{ position: "absolute", left: 0, right: 0, top: il.compteur.top, textAlign: "center", fontFamily: display, fontWeight: 800, fontSize: 200, letterSpacing: -7, lineHeight: 1, color: ink, fontVariantNumeric: "tabular-nums" }}>
          <span style={{ color: theme.accent }}>{mois}</span> MOIS
        </div>
      )}
      <Sfx at={il.at} name="page-turn" volume={0.55} />
      <Sfx at={il.planche} name="whoosh" volume={0.5} />
      {[0, 1, 2].map((i) => (
        <Sfx key={i} at={il.affaires + i * 9 + 6} name="mouse-click" volume={0.55} />
      ))}
    </AbsoluteFill>
  );
};

export const MuseeIllusView: React.FC<{ il: MuseeIllus; theme: Theme; ink: string }> = ({ il, theme, ink }) =>
  il.kind === "decroche" ? <Decroche il={il} theme={theme} ink={ink} /> : <Malle il={il} theme={theme} ink={ink} />;
