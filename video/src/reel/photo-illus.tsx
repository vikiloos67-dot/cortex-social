import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "./collage";
import { body, display, EASE_OUT, Theme } from "./theme";
import { PhotoIllus } from "./types";

// Illustrations animées construites avec de vraies photos : trajet, orbite,
// lever d'astre, tirage qui passe en couleur, proportion.
type Props<K extends PhotoIllus["kind"]> = { il: Extract<PhotoIllus, { kind: K }>; theme: Theme; ink: string };

const ease = Easing.bezier(...EASE_OUT);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const GRIS = "grayscale(1) contrast(1.15)";
const texte = (size: number, color: string): React.CSSProperties => ({
  fontFamily: display,
  fontWeight: 600,
  fontSize: size,
  letterSpacing: -size * 0.025,
  color,
  whiteSpace: "nowrap",
});

// Photo ronde, sans bord : un astre vu de loin.
const Disque: React.FC<{ src: string; x: number; y: number; size: number; p?: number; zoom?: number; turn?: number }> = ({ src, x, y, size, p = 1, zoom = 1, turn = 0 }) => (
  <div
    style={{
      position: "absolute",
      left: x - size / 2,
      top: y - size / 2,
      width: size,
      height: size,
      borderRadius: "50%",
      overflow: "hidden",
      transform: `scale(${p})`,
      boxShadow: "0 24px 60px rgba(0,0,0,.45)",
    }}
  >
    <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: GRIS, transform: `scale(${zoom}) rotate(${turn}deg)` }} />
    <div style={{ position: "absolute", inset: 0, borderRadius: "50%", boxShadow: `inset ${-size * 0.12}px ${-size * 0.08}px ${size * 0.2}px rgba(0,0,0,.65)` }} />
  </div>
);

const Voyage: React.FC<Props<"voyage">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = [230, 1130];
  const b = [810, 480];
  const fin = [b[0] - (il.to.size ?? 260) * 0.56, b[1] + 10]; // le trajet s'arrête au bord de l'arrivée
  const c = [250, 520]; // point de contrôle de la courbe
  const p = interpolate(frame, [22, 128], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const at = (t: number) => [0, 1].map((k) => (1 - t) ** 2 * a[k] + 2 * (1 - t) * t * c[k] + t ** 2 * fin[k]);
  const [x, y] = at(p);
  const pas = Array.from({ length: 61 }, (_, i) => at((i / 60) * p));
  const pop = (d: number) => spring({ frame: frame - d, fps, config: { damping: 15, mass: 0.7 } });
  const jours = il.days ?? [];
  return (
    <AbsoluteFill>
      <Sfx at={22} name="whoosh" volume={0.45} />
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <path d={`M ${pas.map((q) => q.join(" ")).join(" L ")}`} fill="none" stroke={theme.accent} strokeWidth={9} strokeDasharray="24 16" strokeLinecap="round" />
      </svg>
      <Disque src={il.from.src} x={a[0]} y={a[1]} size={il.from.size ?? 380} p={pop(2)} turn={frame * 0.12} zoom={1.02} />
      <Disque src={il.to.src} x={b[0]} y={b[1]} size={il.to.size ?? 260} p={pop(12)} turn={frame * -0.08} zoom={1.5} />
      <div style={{ position: "absolute", left: a[0] - 150, width: 300, top: a[1] + 200, textAlign: "center", ...texte(46, ink), opacity: pop(8) }}>{il.from.label}</div>
      <div style={{ position: "absolute", left: b[0] - 150, width: 300, top: b[1] + 150, textAlign: "center", ...texte(46, ink), opacity: pop(18) }}>{il.to.label}</div>
      {jours.map((j, i) => {
        const t = jours.length === 1 ? 0.5 : 0.22 + (i / (jours.length - 1)) * 0.4;
        const [jx, jy] = at(t);
        const s = p >= t ? spring({ frame: frame - 22 - 106 * t, fps, config: { damping: 12 } }) : 0;
        return (
          <React.Fragment key={j}>
            <div style={{ position: "absolute", left: jx - 13, top: jy - 13, width: 26, height: 26, borderRadius: 13, backgroundColor: ink, transform: `scale(${s})` }} />
            <div style={{ position: "absolute", left: jx + 34, top: jy, ...texte(38, ink), opacity: s }}>{j}</div>
          </React.Fragment>
        );
      })}
      {frame > 22 ? <div style={{ position: "absolute", left: x - 20, top: y - 20, width: 40, height: 40, borderRadius: 20, backgroundColor: theme.accent, boxShadow: `0 0 0 14px ${theme.accent}44` }} /> : null}
      <div style={{ position: "absolute", right: 80, top: 1090, textAlign: "right", ...texte(130, ink), opacity: interpolate(frame, [22, 28], [0, 1], clamp) }}>
        {(Math.round((il.km * p) / 1000) * 1000).toLocaleString("fr-FR").replace(/\s/g, "\u00A0")}
        <div style={{ ...texte(60, ink), opacity: 0.7 }}>km</div>
      </div>
    </AbsoluteFill>
  );
};

const Orbite: React.FC<Props<"orbite">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cx = 540;
  const R = il.r * 1.36;
  const tour = interpolate(frame, [14, 14 + il.tours * il.every], [0, il.tours], clamp);
  // départ à gauche ; la moitié haute de l'orbite passe derrière l'astre
  const ang = Math.PI + tour * Math.PI * 2;
  const x = cx + Math.cos(ang) * R;
  const y = il.cy + Math.sin(ang) * R * 0.34;
  const derriere = Math.sin(ang) < 0;
  const entree = spring({ frame, fps, config: { damping: 15, mass: 0.8 } });
  // l'astre lointain monte puis redescend derrière le limbe, une fois par tour
  const lever = Math.sin((tour % 1) * Math.PI);
  const incline = "rotate(-14deg)";
  const trace = (avant: boolean) => (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
      <path
        d={`M ${cx - R} ${il.cy} A ${R} ${R * 0.34} 0 0 ${avant ? 0 : 1} ${cx + R} ${il.cy}`}
        fill="none"
        stroke={avant ? theme.accent : ink}
        strokeOpacity={avant ? 1 : 0.35}
        strokeWidth={avant ? 7 : 4}
        strokeDasharray="20 14"
      />
    </svg>
  );
  const point = <div style={{ position: "absolute", left: x - 22, top: y - 22, width: 44, height: 44, borderRadius: 22, backgroundColor: ink, border: `9px solid ${theme.accent}`, boxShadow: `0 0 0 12px ${theme.accent}44` }} />;
  const couche: React.CSSProperties = { transform: incline, transformOrigin: `${cx}px ${il.cy}px`, opacity: entree };
  return (
    <AbsoluteFill>
      <AbsoluteFill style={couche}>
        {trace(false)}
        {derriere ? point : null}
      </AbsoluteFill>
      {il.lointain ? (
        <Img
          src={staticFile(il.lointain)}
          style={{ position: "absolute", left: cx + il.r * 0.42 + lever * 95, top: il.cy - il.r * 0.72 - lever * 150, width: 170, filter: GRIS, opacity: interpolate(lever, [0, 0.15], [0, 1], clamp) }}
        />
      ) : null}
      <Disque src={il.src} x={cx} y={il.cy} size={il.r * 2} p={entree} zoom={1.15 + frame * 0.0006} turn={frame * 0.1} />
      <AbsoluteFill style={couche}>
        {trace(true)}
        {derriere ? null : point}
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: il.cy + il.r + 70, display: "flex", justifyContent: "center", gap: 26 }}>
        {Array.from({ length: il.tours }, (_, i) => {
          const at = 14 + (i + 1) * il.every - 8;
          const s = spring({ frame: frame - at, fps, config: { damping: 12, mass: 0.5, stiffness: 190 } });
          return (
            <div key={i} style={{ width: 210, padding: "14px 0 18px", textAlign: "center", borderRadius: 14, border: `5px solid ${ink}`, ...texte(46, ink), opacity: frame < at ? 0 : 1, transform: `scale(${1.4 - 0.4 * s}) rotate(${[-3, 2, -2, 3][i % 4]}deg)` }}>
              {il.label} {i + 1}
              <Sfx at={at} name="switch" volume={0.5} />
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Lever: React.FC<Props<"lever">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = interpolate(frame, [il.at, il.at + il.dur], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const y = il.depart + (il.y - il.depart) * p;
  const filtre = il.couleur ? "none" : GRIS;
  const paysage = (
    <>
      <div style={{ position: "absolute", left: il.x - il.size, top: y - il.size, width: il.size * 2, height: il.size * 2, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,252,225,.22), transparent 62%)" }} />
      <Img src={staticFile(il.astre)} style={{ position: "absolute", left: il.x - il.size / 2, top: y - il.size * 0.375, width: il.size, filter: filtre }} />
      <Img src={staticFile(il.sol)} style={{ position: "absolute", left: -240 - frame * 0.35, top: il.horizon, width: 1700, filter: `${filtre} brightness(1.15)` }} />
    </>
  );
  const h = il.hublot;
  if (!h) return <AbsoluteFill style={{ maskImage: "linear-gradient(180deg, #000 74%, transparent 88%)", WebkitMaskImage: "linear-gradient(180deg, #000 74%, transparent 88%)" }}>{paysage}</AbsoluteFill>;
  const s = spring({ frame, fps, config: { damping: 15, mass: 0.7 } });
  const D = h.r * 2;
  return (
    <AbsoluteFill style={{ transform: `scale(${0.6 + 0.4 * s})`, transformOrigin: `${h.cx}px ${h.cy}px`, opacity: Math.min(1, s * 2) }}>
      <Sfx at={2} name="switch" volume={0.5} />
      <div style={{ position: "absolute", left: h.cx - h.r - 46, top: h.cy - h.r - 46, width: D + 92, height: D + 92, borderRadius: "50%", background: "linear-gradient(140deg, #f4f1dc, #8c8a80 55%, #d8d5c4)", boxShadow: "0 30px 60px rgba(0,0,0,.5)" }} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <div key={i} style={{ position: "absolute", left: h.cx + Math.cos(a) * (h.r + 24) - 8, top: h.cy + Math.sin(a) * (h.r + 24) - 8, width: 16, height: 16, borderRadius: 8, backgroundColor: "#4b4a45" }} />;
      })}
      <div style={{ position: "absolute", left: h.cx - h.r, top: h.cy - h.r, width: D, height: D, borderRadius: "50%", overflow: "hidden", backgroundColor: "#050505", border: `6px solid ${theme.accent}` }}>
        <div style={{ position: "absolute", left: -(h.cx - h.r), top: -(h.cy - h.r), width: 1080, height: 1920 }}>{paysage}</div>
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", boxShadow: "inset 0 0 70px rgba(0,0,0,.8)" }} />
      </div>
    </AbsoluteFill>
  );
};

const Tirage: React.FC<Props<"tirage">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 2, fps, config: { damping: 15, mass: 0.7 } });
  const turnAt = il.turnAt ?? 1e6;
  const colorAt = il.colorAt ?? 1e6;
  const turn = (il.angle ?? 0) * (1 - interpolate(frame, [turnAt, turnAt + 30], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) }));
  const couleur = interpolate(frame, [colorAt, colorAt + 24], [0, 1], { ...clamp, easing: ease });
  const zoom = 1.03 + frame * 0.0006;
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 540 - il.size / 2,
          top: il.top,
          width: il.size,
          height: il.size,
          padding: 24,
          boxSizing: "border-box",
          backgroundColor: "#fff",
          boxShadow: "0 26px 60px rgba(0,0,0,.5)",
          transform: `translateY(${(1 - s) * -1400}px) rotate(${turn - 2 + (1 - s) * 14}deg)`,
        }}
      >
        <div style={{ width: "100%", height: "100%", overflow: "hidden" }}>
          <Img src={staticFile(il.src)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: `grayscale(${1 - couleur}) contrast(${1.12 - 0.07 * couleur}) saturate(${1 + 0.25 * couleur})`, transform: `scale(${zoom})` }} />
        </div>
      </div>
      <Sfx at={5} name="shutter-old" volume={0.6} />
      {il.turnAt ? <Sfx at={il.turnAt + 4} name="page-turn" volume={0.5} /> : null}
      {il.colorAt ? <Sfx at={il.colorAt} name="ding" volume={0.35} /> : null}
      {il.legende ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: il.top + il.size + 34, textAlign: "center", fontFamily: body, fontWeight: 500, fontSize: 34, color: theme.soft, opacity: interpolate(frame, [colorAt + 8, colorAt + 20], [0, 0.9], clamp) }}>{il.legende}</div>
      ) : null}
    </AbsoluteFill>
  );
};

const Proportion: React.FC<Props<"proportion">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const pas = 920 / il.cols;
  return (
    <AbsoluteFill>
      <Sfx at={34} name="whoosh" volume={0.35} />
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        {Array.from({ length: il.total }, (_, i) => {
          const x = 80 + pas * ((i % il.cols) + 0.5);
          const y = il.top + pas * (Math.floor(i / il.cols) + 0.5);
          const arrive = interpolate(frame, [2 + random(`a${i}`) * 26, 8 + random(`a${i}`) * 26], [0, 1], clamp);
          const allume = i < il.lit ? interpolate(frame, [34 + (i / il.lit) * 74, 40 + (i / il.lit) * 74], [0, 1], clamp) : 0;
          return (
            <React.Fragment key={i}>
              <circle cx={x} cy={y} r={pas * 0.3 * arrive} fill={ink} fillOpacity={0.2} />
              <circle cx={x} cy={y} r={pas * 0.38 * allume} fill={theme.accent} />
            </React.Fragment>
          );
        })}
      </svg>
      <div style={{ position: "absolute", left: 80, top: il.top + pas * Math.ceil(il.total / il.cols) + 16, fontFamily: body, fontWeight: 500, fontSize: 32, color: ink, opacity: interpolate(frame, [30, 42], [0, 0.7], clamp) }}>{il.legende}</div>
    </AbsoluteFill>
  );
};

export const PhotoIllusView: React.FC<{ il: PhotoIllus; theme: Theme; ink: string }> = ({ il, theme, ink }) => {
  switch (il.kind) {
    case "voyage":
      return <Voyage il={il} theme={theme} ink={ink} />;
    case "orbite":
      return <Orbite il={il} theme={theme} ink={ink} />;
    case "lever":
      return <Lever il={il} theme={theme} ink={ink} />;
    case "tirage":
      return <Tirage il={il} theme={theme} ink={ink} />;
    case "proportion":
      return <Proportion il={il} theme={theme} ink={ink} />;
  }
};
