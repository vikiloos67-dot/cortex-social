import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "./collage";
import { display, Theme } from "./theme";
import { LumiereIllus } from "./types";

// Lumière électrique : ampoule qui s'allume, filaments essayés, cours qui chute,
// train sous la tempête, rue et ville qui s'éclairent.
type Props<K extends LumiereIllus["kind"]> = { il: Extract<LumiereIllus, { kind: K }>; theme: Theme; ink: string };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PAPIER = "#FFFCE1";
const NOIR = "#171717";
const LAMPE = "#FFC857";
const plein: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" };
const monte = (frame: number, at: number, dur: number) => interpolate(frame, [at, at + dur], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });

const Halo: React.FC<{ id: string }> = ({ id }) => (
  <radialGradient id={id}>
    <stop offset="0%" stopColor={LAMPE} stopOpacity={0.95} />
    <stop offset="35%" stopColor={LAMPE} stopOpacity={0.34} />
    <stop offset="100%" stopColor={LAMPE} stopOpacity={0} />
  </radialGradient>
);

// Lueur posée sur une photo d'ampoule : un halo qui s'allume et respire à peine.
const Halos: React.FC<Props<"halo">> = ({ il }) => {
  const frame = useCurrentFrame();
  const p = monte(frame, il.at, 10);
  const vie = 0.92 + 0.08 * Math.sin(frame / 7);
  return (
    <AbsoluteFill>
      <svg style={plein}>
        <defs>
          <Halo id="halo-photo" />
        </defs>
        <circle cx={il.x} cy={il.y} r={il.r * (0.7 + 0.3 * p)} fill="url(#halo-photo)" opacity={p * vie} style={{ mixBlendMode: "screen" }} />
      </svg>
      <Sfx at={il.at} name="switch" volume={0.8} />
    </AbsoluteFill>
  );
};

const VERRE = "M-60 210 C-60 120 -190 70 -190 -70 C-190 -190 -100 -270 0 -270 C100 -270 190 -190 190 -70 C190 70 60 120 60 210 Z";
const FILS = { droit: "M-34 -20 C-34 -110 34 -110 34 -20", fer: "M-46 0 C-92 -170 92 -170 46 0" };

// Ampoule dessinée : le filament s'allume, tient (compteur d'heures), ou casse ; elle peut finir sous l'eau.
const Ampoule: React.FC<Props<"ampoule">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = il.h / 560;
  const entre = spring({ frame: frame - 2, fps, config: { damping: 16, mass: 0.8 } });
  const casse = il.casse !== undefined && frame >= il.casse;
  const depuis = il.casse === undefined ? 0 : frame - il.casse;
  const vif = casse ? interpolate(depuis, [0, 3, 8], [1.6, 0.5, 0], clamp) : monte(frame, il.at, 14) * (0.93 + 0.07 * Math.sin(frame / 5));
  const fil = monte(frame, 8, Math.max(8, il.at - 12));
  const eau = il.eau === undefined ? 0 : interpolate(frame, [il.eau, il.eau + 34], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const cuve = { x: -330, w: 660, bas: 400, haut: -330 };
  const niveau = cuve.bas - 20 - eau * 640;
  const heures = il.heures ? interpolate(frame, [il.at, il.at + il.heures.dur], [0, il.heures.total], clamp) : 0;
  const h = Math.floor(heures);
  const m = Math.floor((heures - h) * 60);
  return (
    <AbsoluteFill>
      <svg style={plein}>
        <defs>
          <Halo id="halo-ampoule" />
          <clipPath id="cuve">
            <rect x={cuve.x} y={niveau} width={cuve.w} height={cuve.bas - niveau} />
          </clipPath>
        </defs>
        <g transform={`translate(${il.x} ${il.y - (1 - entre) * 900}) scale(${s})`}>
          <circle cy={-70} r={520} fill="url(#halo-ampoule)" opacity={Math.min(1, vif)} />
          <path d={VERRE} fill={PAPIER} fillOpacity={0.1 + 0.12 * Math.min(1, vif)} stroke={ink} strokeWidth={9} strokeLinejoin="round" />
          <path d="M-128 -80 C-128 -150 -92 -200 -50 -218" fill="none" stroke={PAPIER} strokeOpacity={0.75} strokeWidth={13} strokeLinecap="round" />
          <path d="M-34 210 L-34 -20 M34 210 L34 -20" transform={il.forme === "fer" ? "translate(0 0) scale(1.35 1)" : undefined} stroke={ink} strokeWidth={7} strokeLinecap="round" />
          <path d={FILS[il.forme]} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - fil} fill="none" stroke={casse && depuis > 5 ? "#5b4a3a" : vif > 0.05 ? "#FFF3C9" : theme.accent} strokeWidth={il.forme === "fer" ? 17 : 9} strokeLinecap="round" opacity={casse && depuis > 5 ? 0 : 1} />
          {casse && depuis > 5 ? (
            <g stroke="#7A6A58" strokeWidth={9} strokeLinecap="round" fill="none">
              <path d="M-34 -20 C-34 -52 -28 -70 -18 -80" />
              <path d="M34 -20 C34 -48 30 -58 27 -66" />
              {[0, 1, 2, 3].map((i) => {
                const t = Math.min(1, (depuis - 5) / (16 + i * 4));
                return <path key={i} d="M0 0 l10 5" transform={`translate(${-24 + i * 16} ${-88 + t * t * 270}) rotate(${i * 50 + t * 120})`} />;
              })}
            </g>
          ) : null}
          <rect x={-74} y={206} width={148} height={34} rx={8} fill={ink} />
          <rect x={-62} y={246} width={124} height={28} rx={8} fill={ink} opacity={0.85} />
          <rect x={-50} y={280} width={100} height={28} rx={10} fill={ink} opacity={0.7} />
          {il.eau === undefined ? null : (
            <g>
              <g clipPath="url(#cuve)">
                <rect x={cuve.x} y={cuve.haut} width={cuve.w} height={cuve.bas - cuve.haut} fill={theme.accent} opacity={0.42} />
                {Array.from({ length: 9 }, (_, i) => {
                  const t = ((frame + i * 17) % 60) / 60;
                  return <circle key={i} cx={-270 + i * 68} cy={cuve.bas - 20 - t * 660} r={7 + (i % 3) * 4} fill="none" stroke={PAPIER} strokeWidth={4} opacity={0.75} />;
                })}
              </g>
              <circle cy={-70} r={300} fill="url(#halo-ampoule)" opacity={Math.min(1, vif) * eau} />
              <path d={FILS[il.forme]} fill="none" stroke="#FFF3C9" strokeWidth={17} strokeLinecap="round" opacity={eau} />
              <path d={`M${cuve.x} ${niveau} ${Array.from({ length: 11 }, (_, i) => `L${cuve.x + i * 66} ${niveau + Math.sin(frame / 5 + i * 1.3) * 9 * (eau > 0.02 ? 1 : 0)}`).join(" ")}`} fill="none" stroke={PAPIER} strokeWidth={7} strokeLinejoin="round" />
              <path d={`M${cuve.x} ${cuve.haut} V${cuve.bas} H${cuve.x + cuve.w} V${cuve.haut}`} fill="none" stroke={ink} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" />
            </g>
          )}
        </g>
      </svg>
      {il.heures && frame >= il.at - 4 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: il.heures.top, textAlign: "center", fontFamily: display, fontWeight: 800, fontSize: 210, letterSpacing: -6, color: ink, fontVariantNumeric: "tabular-nums" }}>
          {h} h {String(m).padStart(2, "0")}
        </div>
      ) : null}
      <Sfx at={il.at} name="switch" volume={0.7} />
      {il.casse === undefined ? null : <Sfx at={il.casse} name="whip" volume={0.5} />}
      {il.eau === undefined ? null : <Sfx at={il.eau} name="whoosh" volume={0.4} />}
    </AbsoluteFill>
  );
};

// Matières essayées comme filament : chacune se pose, s'allume un instant, puis noircit.
const MATIERES: Record<string, React.ReactNode> = {
  soie: [0, 1, 2, 3].map((i) => <path key={i} d={`M-100 ${-54 + i * 36} C-60 ${-104 + i * 36} -20 ${-4 + i * 36} 20 ${-54 + i * 36} S80 ${-94 + i * 36} 100 ${-54 + i * 36}`} fill="none" strokeWidth={9} strokeLinecap="round" />),
  liege: (
    <g strokeWidth={9} strokeLinejoin="round">
      <path d="M-62 -84 L-78 84 Q0 112 78 84 L62 -84 Z" fill="#C69C6D" />
      <ellipse cy={-84} rx={62} ry={20} fill="#D9B48A" />
      {[[-30, -30], [22, -10], [-12, 36], [36, 52], [-44, 60]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={6} fill="#7b5836" stroke="none" />
      ))}
    </g>
  ),
  barbe: Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${-84 + i * 14} -80 q${(i % 3) * 14 - 14} 70 ${(i - 6) * -7} ${130 + (i % 4) * 16}`} fill="none" strokeWidth={7} strokeLinecap="round" />),
};

const Essais: React.FC<Props<"essais">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pas = 322;
  return (
    <AbsoluteFill>
      <svg style={plein}>
        <defs>
          <Halo id="halo-essai" />
        </defs>
        {il.essais.map((e, i) => {
          if (frame < e.at) return null;
          const p = spring({ frame: frame - e.at, fps, config: { damping: 14, mass: 0.7 } });
          const t = frame - e.at - 14;
          const feu = interpolate(t, [0, 4, 12, 18], [0, 1, 0.8, 0], clamp);
          const noir = interpolate(t, [8, 18], [0, 1], clamp);
          const croix = monte(frame, e.at + 32, 8);
          return (
            <g key={e.nom} transform={`translate(${540 + (i - 1) * pas} ${il.top + 200 - (1 - p) * 700}) rotate(${(i - 1) * 2.5})`}>
              <rect x={-148} y={-200} width={296} height={430} rx={14} fill={PAPIER} stroke={NOIR} strokeWidth={6} />
              <g transform="translate(0 -40)" stroke={NOIR} opacity={1 - noir * 0.6}>
                {MATIERES[e.matiere]}
              </g>
              <circle cy={-40} r={230} fill="url(#halo-essai)" opacity={feu} />
              <text y={176} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={64} fill={NOIR}>
                {e.nom}
              </text>
              <path d="M-100 -140 L100 60 M100 -140 L-100 60" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - croix} stroke={theme.accent} strokeWidth={croix > 0 ? 22 : 0} strokeLinecap="round" />
            </g>
          );
        })}
      </svg>
      {il.essais.map((e) => (
        <React.Fragment key={e.nom}>
          <Sfx at={e.at} name="page-turn" volume={0.45} />
          <Sfx at={e.at + 32} name="mouse-click" volume={0.5} />
        </React.Fragment>
      ))}
    </AbsoluteFill>
  );
};

// Cours de bourse : la courbe avance, puis plonge.
const Chute: React.FC<Props<"chute">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const W = 860;
  const H = 520;
  const ys = Array.from({ length: 25 }, (_, i) => (i < 9 ? 90 + (random(`c${i}`) - 0.5) * 44 : 90 + ((i - 9) / 15) ** 0.9 * 330 + (random(`c${i}`) - 0.5) * 56));
  ys[24] = 430;
  const p = interpolate(frame, [il.at, il.at + il.dur], [0, 24], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const n = Math.floor(p);
  const pts = ys.slice(0, n + 1).map((y, i) => [(i / 24) * W, y]);
  if (n < 24) pts.push([(p / 24) * W, ys[n] + (ys[n + 1] - ys[n]) * (p - n)]);
  const [tx, ty] = pts[pts.length - 1];
  const pied = monte(frame, 2, 14);
  return (
    <AbsoluteFill>
      <svg style={plein}>
        <g transform={`translate(110 ${il.top})`}>
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1={0} x2={W * pied} y1={(i * H) / 4} y2={(i * H) / 4} stroke={ink} strokeOpacity={0.22} strokeWidth={4} strokeDasharray="4 18" strokeLinecap="round" />
          ))}
          <path d={`M0 0 V${H} H${W * pied}`} fill="none" stroke={ink} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M${pts.map((q) => q.join(" ")).join(" L")} L${tx} ${H} L0 ${H} Z`} fill={theme.accent} opacity={0.22} />
          <path d={`M${pts.map((q) => q.join(" ")).join(" L")}`} fill="none" stroke={theme.accent} strokeWidth={18} strokeLinejoin="round" strokeLinecap="round" />
          <circle cx={tx} cy={ty} r={22} fill={PAPIER} stroke={theme.accent} strokeWidth={11} />
        </g>
      </svg>
      <Sfx at={il.at + il.dur * 0.35} name="whoosh" volume={0.5} />
    </AbsoluteFill>
  );
};

// Locomotive qui entre dans l'image sous la pluie battante.
const Train: React.FC<Props<"train">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [0, il.dur], [-1150, il.x], { ...clamp, easing: Easing.out(Easing.cubic) });
  const lent = x + interpolate(frame, [il.dur, il.dur + 120], [0, 34], clamp);
  const pluie = monte(frame, il.at, 16);
  const h = il.largeur * (497 / 1267);
  return (
    <AbsoluteFill>
      <svg style={plein}>
        <rect x={-60} y={il.bas - 4} width={1200} height={12} fill={ink} />
        {Array.from({ length: 15 }, (_, i) => (
          <rect key={i} x={-40 + i * 82} y={il.bas + 10} width={44} height={18} fill={ink} opacity={0.7} />
        ))}
        {Array.from({ length: 9 }, (_, i) => {
          const t = ((frame + i * 9) % 81) / 81;
          return <circle key={i} cx={lent + il.largeur * 0.7 - t * 330} cy={il.bas - h - 10 - t * 230} r={36 + t * 95} fill={PAPIER} opacity={0.5 * (1 - t)} />;
        })}
      </svg>
      <Img src={staticFile(il.src)} style={{ position: "absolute", left: lent, top: il.bas - h, width: il.largeur }} />
      <svg style={plein} opacity={pluie}>
        {Array.from({ length: 70 }, (_, i) => {
          const v = 34 + random(`v${i}`) * 16;
          const y = ((random(`y${i}`) * 1200 + frame * v) % 1200) + 180;
          const px = random(`x${i}`) * 1300 - (y - 180) * 0.22;
          return <line key={i} x1={px} y1={y} x2={px - 15} y2={y + 70} stroke={i % 5 ? ink : theme.accent} strokeOpacity={0.5} strokeWidth={5} strokeLinecap="round" />;
        })}
      </svg>
      <Sfx at={2} name="whoosh" volume={0.5} />
    </AbsoluteFill>
  );
};

// Rue la nuit : les fenêtres du laboratoire, puis les lampadaires s'allument un à un.
const Rue: React.FC<Props<"rue">> = ({ il, ink }) => {
  const frame = useCurrentFrame();
  const sol = il.sol;
  const fenetres = Array.from({ length: 14 }, (_, i) => ({ x: 210 + (i % 7) * 98, y: sol - 560 + Math.floor(i / 7) * 190 }));
  const lampes = [70, 290, 540, 790, 1010];
  return (
    <AbsoluteFill>
      <svg style={plein}>
        <defs>
          <Halo id="halo-rue" />
        </defs>
        <path d={`M140 ${sol} V${sol - 610} L540 ${sol - 790} L940 ${sol - 610} V${sol} Z`} fill="#23262A" stroke={ink} strokeWidth={8} strokeLinejoin="round" />
        {Array.from({ length: 11 }, (_, i) => (
          <line key={i} x1={150} x2={930} y1={sol - 560 + i * 50} y2={sol - 560 + i * 50} stroke={ink} strokeOpacity={0.12} strokeWidth={3} />
        ))}
        <rect x={478} y={sol - 170} width={124} height={170} fill="#15171A" stroke={ink} strokeWidth={7} />
        {fenetres.map((f, i) => {
          const p = monte(frame, il.at + i * il.every, 6);
          return (
            <g key={i} transform={`translate(${f.x} ${f.y})`}>
              <circle cx={36} cy={55} r={130} fill="url(#halo-rue)" opacity={p * 0.55} />
              <rect width={72} height={112} fill={p > 0 ? LAMPE : "#0E1013"} fillOpacity={p > 0 ? 0.35 + 0.65 * p : 1} stroke={ink} strokeWidth={6} />
              <path d="M36 0 V112 M0 56 H72" stroke={ink} strokeWidth={5} />
            </g>
          );
        })}
        <rect x={-40} y={sol} width={1160} height={14} fill={ink} />
        {lampes.map((x, i) => {
          const ordre = [2, 1, 3, 0, 4].indexOf(i);
          const p = monte(frame, il.rue + ordre * 9, 8);
          return (
            <g key={x} transform={`translate(${x} ${sol + 120})`}>
              <ellipse cy={6} rx={210} ry={40} fill={LAMPE} opacity={p * 0.3} />
              <circle cy={-420} r={235} fill="url(#halo-rue)" opacity={p} />
              <rect x={-9} y={-370} width={18} height={376} fill={PAPIER} />
              <rect x={-26} y={-384} width={52} height={18} rx={5} fill={PAPIER} />
              <circle cy={-420} r={36} fill={p > 0.1 ? "#FFF3C9" : "#3A3D42"} stroke={PAPIER} strokeWidth={7} />
            </g>
          );
        })}
      </svg>
      <Sfx at={il.at} name="switch" volume={0.7} />
      {lampes.map((x, i) => (
        <Sfx key={x} at={il.rue + i * 9} name="switch" volume={0.55} />
      ))}
    </AbsoluteFill>
  );
};

// Ville la nuit : immeubles qui s'illuminent de gauche à droite, puis feux d'artifice.
const Ville: React.FC<Props<"ville">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const tours = [[-30, 170, 300], [140, 130, 400], [270, 190, 330], [460, 130, 470], [590, 200, 360], [790, 120, 430], [910, 210, 310]];
  const feux: [number, number, number][] = [[250, 660, 0], [830, 700, 12], [540, 600, 26], [190, 700, 46], [860, 660, 58], [500, 640, 74]];
  return (
    <AbsoluteFill>
      <svg style={plein}>
        <defs>
          <Halo id="halo-ville" />
        </defs>
        {feux.map(([x, y, d], k) => {
          const t = (frame - il.feux - d) / 34;
          if (t < 0 || t > 1.6) return null;
          const r = 190 * (1 - (1 - Math.min(1, t)) ** 3);
          return (
            <g key={k} transform={`translate(${x} ${y + t * t * 20})`} opacity={interpolate(t, [0, 0.1, 0.9, 1.6], [0, 1, 0.9, 0], clamp)}>
              {Array.from({ length: 14 }, (_, i) => {
                const a = (i / 14) * Math.PI * 2;
                return <line key={i} x1={Math.cos(a) * r * 0.55} y1={Math.sin(a) * r * 0.55} x2={Math.cos(a) * r} y2={Math.sin(a) * r} stroke={k % 2 ? LAMPE : theme.soft} strokeWidth={10} strokeLinecap="round" />;
              })}
            </g>
          );
        })}
        {tours.map(([x, w, h], k) => {
          const cols = Math.floor((w - 20) / 38);
          const rangs = Math.floor((h - 50) / 54);
          const part = monte(frame, il.at + k * (il.dur / 9), 12);
          return (
            <g key={k} transform={`translate(${x} ${il.sol - h})`}>
              <circle cx={w / 2} cy={h / 2} r={h * 0.6} fill="url(#halo-ville)" opacity={part * 0.4} />
              <rect width={w} height={h} fill="#1D2024" stroke={ink} strokeWidth={7} />
              {Array.from({ length: cols * rangs }, (_, i) => {
                const on = monte(frame, il.at + k * (il.dur / 9) + random(`o${k}${i}`) * 26, 4);
                const libre = random(`l${k}${i}`) > 0.2;
                return <rect key={i} x={(w - cols * 38) / 2 + (i % cols) * 38 + 7} y={34 + Math.floor(i / cols) * 54} width={24} height={34} fill={on > 0 && libre ? LAMPE : "#0E1013"} />;
              })}
            </g>
          );
        })}
        <rect x={-40} y={il.sol} width={1160} height={14} fill={ink} />
      </svg>
      <Sfx at={il.at} name="switch" volume={0.7} />
      {feux.map(([, , d], i) => (
        <Sfx key={i} at={il.feux + d} name="whip" volume={0.25} />
      ))}
    </AbsoluteFill>
  );
};

export const LumiereIllusView: React.FC<{ il: LumiereIllus; theme: Theme; ink: string }> = ({ il, theme, ink }) => {
  switch (il.kind) {
    case "halo":
      return <Halos il={il} theme={theme} ink={ink} />;
    case "ampoule":
      return <Ampoule il={il} theme={theme} ink={ink} />;
    case "essais":
      return <Essais il={il} theme={theme} ink={ink} />;
    case "chute":
      return <Chute il={il} theme={theme} ink={ink} />;
    case "train":
      return <Train il={il} theme={theme} ink={ink} />;
    case "rue":
      return <Rue il={il} theme={theme} ink={ink} />;
    case "ville":
      return <Ville il={il} theme={theme} ink={ink} />;
  }
};
