import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "./collage";
import { body, display, Theme } from "./theme";
import { ObjetIllus } from "./types";

// Objets dessinés ou projetés : flacons qui luisent, tas de minerai, pesée,
// cadran lumineux, salle de spectacle, écran de cinéma, pellicule.
type Props<K extends ObjetIllus["kind"]> = { il: Extract<ObjetIllus, { kind: K }>; theme: Theme; ink: string };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PAPIER = "#FFFCE1";
const LUEUR = "#B9F6E4";
const plein: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" };

// Flacons qui s'allument un à un ; `voile` assombrit d'abord la pièce.
const Lueurs: React.FC<Props<"lueurs">> = ({ il }) => {
  const frame = useCurrentFrame();
  const nuit = il.voile ? interpolate(frame, [il.at - 26, il.at], [0, il.voile], clamp) : 0;
  return (
    <AbsoluteFill>
      {nuit > 0 ? <AbsoluteFill style={{ backgroundColor: "#04060A", opacity: nuit }} /> : null}
      <svg style={plein}>
        <defs>
          <radialGradient id="halo">
            <stop offset="0%" stopColor={LUEUR} stopOpacity={0.85} />
            <stop offset="35%" stopColor={LUEUR} stopOpacity={0.3} />
            <stop offset="100%" stopColor={LUEUR} stopOpacity={0} />
          </radialGradient>
        </defs>
        {il.flacons.map(([x, y, h], i) => {
          const at = il.at + i * il.every;
          const p = interpolate(frame, [at, at + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
          const vie = 0.86 + 0.14 * Math.sin(frame / 9 + i * 2);
          const w = h * 0.52;
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <circle r={h * 1.7} fill="url(#halo)" opacity={p * vie} />
              <path
                d={`M${-w * 0.2} ${-h / 2} L${-w * 0.2} ${-h * 0.14} L${-w / 2} ${h * 0.4} Q${-w / 2} ${h / 2} ${-w * 0.36} ${h / 2} L${w * 0.36} ${h / 2} Q${w / 2} ${h / 2} ${w / 2} ${h * 0.4} L${w * 0.2} ${-h * 0.14} L${w * 0.2} ${-h / 2} Z`}
                fill={LUEUR}
                fillOpacity={0.12 + 0.2 * p}
                stroke={PAPIER}
                strokeOpacity={0.35 + 0.55 * p}
                strokeWidth={4}
              />
              <path d={`M${-w * 0.36} ${h * 0.14} L${-w / 2 + 5} ${h * 0.4} Q${-w / 2 + 5} ${h / 2 - 5} ${-w * 0.35} ${h / 2 - 5} L${w * 0.35} ${h / 2 - 5} Q${w / 2 - 5} ${h / 2 - 5} ${w / 2 - 5} ${h * 0.4} L${w * 0.36} ${h * 0.14} Z`} fill={LUEUR} opacity={p * vie} />
              <rect x={-w * 0.28} y={-h / 2 - 12} width={w * 0.56} height={16} rx={4} fill={PAPIER} opacity={0.4 + 0.6 * p} />
            </g>
          );
        })}
      </svg>
      {il.flacons.map((_, i) => (
        <Sfx key={i} at={il.at + i * il.every} name="ding" volume={0.25} />
      ))}
    </AbsoluteFill>
  );
};

// Blocs de minerai qui tombent et forment un tas.
const Tas: React.FC<Props<"tas">> = ({ il, theme, ink }) => {
  const clair = ink !== "#171717"; // fond sombre : roche plus claire
  const frame = useCurrentFrame();
  const blocs: { x: number; y: number; r: number }[] = [];
  for (let rang = 0; rang < il.rangs; rang++) {
    const nb = il.rangs - rang;
    for (let i = 0; i < nb; i++) blocs.push({ x: (il.cx ?? 540) + (i - (nb - 1) / 2) * 138 + (random(`bx${rang}${i}`) - 0.5) * 26, y: il.bas - 58 - rang * 92, r: 84 + random(`br${rang}${i}`) * 14 });
  }
  return (
    <AbsoluteFill>
      <svg style={plein}>
        {blocs.map((b, i) => {
          const at = il.at + (i / blocs.length) * il.dur;
          const p = interpolate(frame, [at, at + 11], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
          if (p <= 0) return null;
          const pts = Array.from({ length: 9 }, (_, k) => {
            const a = (k / 9) * Math.PI * 2;
            const r = b.r * (0.82 + random(`f${i}${k}`) * 0.28);
            return [Math.cos(a) * r, Math.sin(a) * r * 0.82];
          });
          const ton = (clair ? 92 : 34) + Math.round(random(`t${i}`) * 34);
          return (
            <g key={i} transform={`translate(${b.x} ${b.y - (1 - p) * 1300}) rotate(${(1 - p) * 140})`}>
              <polygon points={pts.map((q) => q.join(",")).join(" ")} fill={`rgb(${ton},${ton},${ton + 4})`} stroke="#0E100F" strokeWidth={5} strokeLinejoin="round" />
              <polygon points={[pts[5], pts[6], pts[7], [b.r * 0.1, -b.r * 0.1]].map((q) => q.join(",")).join(" ")} fill="#fff" opacity={0.2} />
              <polygon points={[pts[1], pts[2], [b.r * 0.1, -b.r * 0.1]].map((q) => q.join(",")).join(" ")} fill="#000" opacity={0.3} />
              {i % 4 === 1 ? <circle cx={-b.r * 0.2} cy={b.r * 0.15} r={7} fill={theme.accent} /> : null}
            </g>
          );
        })}
      </svg>
      {blocs.filter((_, i) => i % 4 === 0).map((_, i) => (
        <Sfx key={i} at={il.at + ((i * 4) / blocs.length) * il.dur + 9} name="mouse-click" volume={0.45} />
      ))}
    </AbsoluteFill>
  );
};

// Balance : d'un côté une masse infime, de l'autre des grains de riz posés un à un.
const Balance: React.FC<Props<"balance">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entre = spring({ frame: frame - 2, fps, config: { damping: 16, mass: 0.8 } });
  const poses = Array.from({ length: il.grains }, (_, i) => spring({ frame: frame - il.at - i * il.every, fps, config: { damping: 13, mass: 0.7 } })).reduce((a, b) => a + b, 0);
  const angle = -13 * (1 - poses / il.grains);
  const rad = (angle * Math.PI) / 180;
  const L = 300;
  const y0 = il.top;
  const plateau = (cote: -1 | 1) => ({ x: 540 + cote * L * Math.cos(rad), y: y0 + cote * L * Math.sin(rad) });
  const g = plateau(-1);
  const d = plateau(1);
  const socle = (p: { x: number; y: number }) => (
    <g>
      <path d={`M${p.x} ${p.y} L${p.x - 130} ${p.y + 250} M${p.x} ${p.y} L${p.x + 130} ${p.y + 250}`} stroke={ink} strokeWidth={5} />
      <path d={`M${p.x - 160} ${p.y + 250} H${p.x + 160} Q${p.x + 120} ${p.y + 310} ${p.x} ${p.y + 310} Q${p.x - 120} ${p.y + 310} ${p.x - 160} ${p.y + 250} Z`} fill={ink} />
    </g>
  );
  return (
    <AbsoluteFill style={{ transform: `translateY(${(1 - entre) * 500}px)`, opacity: Math.min(1, entre * 1.5) }}>
      <svg style={plein}>
        <defs>
          <radialGradient id="halo-b">
            <stop offset="0%" stopColor={theme.accent} stopOpacity={0.7} />
            <stop offset="100%" stopColor={theme.accent} stopOpacity={0} />
          </radialGradient>
        </defs>
        <path d={`M540 ${y0 - 30} V${y0 + 520} M400 ${y0 + 520} H680`} stroke={ink} strokeWidth={16} strokeLinecap="round" />
        <line x1={g.x} y1={g.y} x2={d.x} y2={d.y} stroke={ink} strokeWidth={12} strokeLinecap="round" />
        <circle cx={540} cy={y0} r={18} fill={theme.accent} />
        {socle(g)}
        {socle(d)}
        <circle cx={g.x} cy={g.y + 226} r={110} fill="url(#halo-b)" />
        <path d={`M${g.x - 46} ${g.y + 249} Q${g.x} ${g.y + 180} ${g.x + 46} ${g.y + 249} Z`} fill={PAPIER} stroke={theme.accent} strokeWidth={6} />
        {Array.from({ length: il.grains }, (_, i) => {
          const s = spring({ frame: frame - il.at - i * il.every, fps, config: { damping: 13, mass: 0.7 } });
          if (frame < il.at + i * il.every) return null;
          const x = d.x + (i - (il.grains - 1) / 2) * 58;
          return <ellipse key={i} cx={x} cy={d.y + 228 - (1 - s) * 900} rx={15} ry={36} transform={`rotate(${(i % 2 ? 24 : -20) + (1 - s) * 90} ${x} ${d.y + 228 - (1 - s) * 900})`} fill={PAPIER} stroke="#171717" strokeWidth={4} />;
        })}
      </svg>
      {Array.from({ length: il.grains }, (_, i) => (
        <Sfx key={i} at={il.at + i * il.every + 4} name="mouse-click" volume={0.6} />
      ))}
    </AbsoluteFill>
  );
};

// Cadran de montre : la lumière baisse, les chiffres et les aiguilles luisent.
const Cadran: React.FC<Props<"cadran">> = ({ il }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 4, fps, config: { damping: 14, mass: 0.8 } });
  const n = interpolate(frame, [il.at, il.at + 22], [0, 1], clamp);
  const R = il.r;
  const couleur = n > 0.5 ? LUEUR : "#171717";
  const minute = frame * 0.9;
  const aiguille = (deg: number, l: number, w: number) => <line x1={0} y1={0} x2={0} y2={-l} stroke={couleur} strokeWidth={w} strokeLinecap="round" transform={`rotate(${deg})`} />;
  return (
    <AbsoluteFill>
      <Sfx at={il.at} name="switch" volume={0.7} />
      <AbsoluteFill style={{ backgroundColor: "#04060A", opacity: n * 0.72 }} />
      <svg style={plein}>
        <g transform={`translate(${il.cx} ${il.cy}) scale(${s}) rotate(${(1 - s) * -40})`}>
          <rect x={-R * 0.42} y={-R * 1.5} width={R * 0.84} height={R * 3} rx={26} fill="#2A2A28" />
          <circle r={R * 1.12} fill="#8E8E88" />
          <circle r={R} fill="#F4F1DC" />
          <circle r={R} fill="#0B0E12" opacity={n} />
          <g style={{ filter: n > 0.5 ? `drop-shadow(0 0 ${16 * n}px ${LUEUR})` : undefined }}>
            {Array.from({ length: 12 }, (_, i) => {
              const a = ((i + 1) / 12) * Math.PI * 2 - Math.PI / 2;
              return (
                <text key={i} x={Math.cos(a) * R * 0.78} y={Math.sin(a) * R * 0.78 + R * 0.075} textAnchor="middle" fontFamily={display} fontWeight={600} fontSize={R * 0.22} fill={couleur}>
                  {i + 1}
                </text>
              );
            })}
            {aiguille(300 + minute / 12, R * 0.42, 18)}
            {aiguille(48 + minute, R * 0.62, 12)}
            <circle r={16} fill={couleur} />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// Salle vue de derrière : des rangées de sièges, certains occupés. `foule` remplit tout.
const Salle: React.FC<Props<"salle">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const total = il.rangs * il.sieges;
  const ordre = Array.from({ length: total }, (_, i) => i).sort((a, b) => random(`o${a}`) - random(`o${b}`));
  const rang = new Map(ordre.map((s, i) => [s, i]));
  return (
    <AbsoluteFill>
      <svg style={plein}>
        {Array.from({ length: total }, (_, i) => {
          const r = Math.floor(i / il.sieges);
          const c = i % il.sieges;
          const k = 0.8 + (0.2 * r) / Math.max(1, il.rangs - 1);
          const pas = (920 / il.sieges) * k;
          const x = 540 + (c - (il.sieges - 1) / 2) * pas;
          const y = il.top + r * il.ecart;
          const pose = interpolate(frame, [2 + r * 2, 9 + r * 2], [0, 1], clamp);
          const n = rang.get(i)!;
          const a1 = il.at + (n / il.occupes) * il.dur;
          const a2 = il.foule === undefined ? 1e6 : il.foule + ((n - il.occupes) / (total - il.occupes)) * 26;
          const p = interpolate(frame, n < il.occupes ? [a1, a1 + 7] : [a2, a2 + 7], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
          const w = pas * 0.8;
          return (
            <g key={i} transform={`translate(${x} ${y})`} opacity={pose}>
              {p > 0 ? (
                <g transform={`translate(0 ${(1 - p) * 40}) scale(${p})`}>
                  <circle cy={-w * 0.56} r={w * 0.3} fill={theme.accent} />
                  <path d={`M${-w * 0.5} ${w * 0.4} Q${-w * 0.5} ${-w * 0.2} 0 ${-w * 0.2} Q${w * 0.5} ${-w * 0.2} ${w * 0.5} ${w * 0.4} Z`} fill={theme.accent} />
                </g>
              ) : null}
              <rect x={-w / 2} y={-w * 0.02} width={w} height={w * 0.62} rx={w * 0.16} fill={ink} opacity={p > 0 ? 0.92 : 0.28} />
            </g>
          );
        })}
      </svg>
      <Sfx at={il.at} name="whoosh" volume={0.3} />
      {il.foule === undefined ? null : <Sfx at={il.foule} name="whoosh" volume={0.5} />}
      {il.legende ? <div style={{ position: "absolute", left: 80, right: 80, textAlign: "center", top: il.top + il.rangs * il.ecart + 10, fontFamily: body, fontWeight: 500, fontSize: 34, color: ink, opacity: interpolate(frame, [20, 32], [0, 0.75], clamp) }}>{il.legende}</div> : null}
    </AbsoluteFill>
  );
};

// Écran de projection : les vues se succèdent dans un faisceau qui tremble un peu.
// Une vue avec `grille` est une planche de photogrammes jouée à la cadence d'époque.
const Ecran: React.FC<Props<"ecran">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 2, fps, config: { damping: 17, mass: 0.8 } });
  const W = il.largeur ?? 860;
  const H = Math.round(W * 0.74);
  const i = il.vues.reduce((a, v, k) => (frame >= v.at ? k : a), 0);
  const v = il.vues[i];
  const pas = Math.floor(frame / 2); // environ 16 images par seconde
  const tremble = `translate(${(random(`x${pas}`) - 0.5) * 5}px, ${(random(`y${pas}`) - 0.5) * 7}px)`;
  const local = frame - v.at;
  let vue: React.ReactNode;
  if (v.grille) {
    const { cols, rangs, w, h, x0, y0, dx, dy } = v.grille;
    const n = Math.floor(Math.max(0, local) / 2) % (cols * rangs);
    const k = W / w;
    const r = n % rangs;
    const c = Math.floor(n / rangs);
    vue = <Img src={staticFile(v.src)} style={{ position: "absolute", width: v.grille.iw * k, maxWidth: "none", left: -(x0 + c * dx) * k, top: -(y0 + r * dy) * k + (H - h * k) / 2, filter: "grayscale(1) contrast(1.05)" }} />;
  } else {
    vue = <Img src={staticFile(v.src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: v.focus ? `${v.focus[0]}% ${v.focus[1]}%` : "50% 50%", filter: v.couleur ? "none" : "grayscale(1) contrast(1.12)", transform: `scale(${1.05 + 0.0009 * local})` }} />;
  }
  return (
    <AbsoluteFill>
      <svg style={plein}>
        <polygon points={`540,1700 ${540 - W / 2},${il.top + H} ${540 - W / 2},${il.top} ${540 + W / 2},${il.top} ${540 + W / 2},${il.top + H}`} fill={PAPIER} opacity={(0.1 + random(`l${pas}`) * 0.03) * s} />
      </svg>
      <div style={{ position: "absolute", left: 540 - W / 2 - 18, top: il.top - 18, padding: 18, backgroundColor: PAPIER, boxShadow: "0 20px 50px rgba(0,0,0,.45)", transform: `translateY(${(1 - s) * -1100}px)` }}>
        <div style={{ width: W, height: H, overflow: "hidden", position: "relative", backgroundColor: "#111" }}>
          <div style={{ position: "absolute", inset: 0, transform: tremble }}>{vue}</div>
          <svg style={plein}>
            {Array.from({ length: 3 }, (_, k) => {
              const x = random(`r${k}${Math.floor(pas / 3)}`) * W;
              return <line key={k} x1={x} y1={0} x2={x + 4} y2={H} stroke="#fff" strokeWidth={2} opacity={0.25 * random(`o${k}${pas}`)} />;
            })}
          </svg>
          <div style={{ position: "absolute", inset: 0, backgroundColor: "#000", opacity: 0.1 * random(`f${pas}`) }} />
          {i > 0 && local < 6 ? <div style={{ position: "absolute", inset: 0, backgroundColor: PAPIER, opacity: 1 - local / 6 }} /> : null}
        </div>
        {v.titre ? (
          <div style={{ position: "absolute", left: 40, bottom: -30 }}>
            <span style={{ fontFamily: display, fontWeight: 600, fontSize: 46, letterSpacing: -1, color: "#fff", backgroundColor: theme.accent, padding: "8px 22px 12px", borderRadius: 12, whiteSpace: "nowrap" }}>{v.titre}</span>
          </div>
        ) : null}
      </div>
      {il.vues.slice(1).map((x) => (
        <Sfx key={x.at} at={x.at} name="shutter-old" volume={0.6} />
      ))}
    </AbsoluteFill>
  );
};

// Bande de pellicule qui défile, puis ralentit.
const Pellicule: React.FC<Props<"pellicule">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { iw, cols, rangs, w, h, x0, y0, dx, dy } = il.grille;
  const L = 520;
  const k = L / w;
  const H = h * k;
  const pas = H + 22;
  const defile = interpolate(frame, [0, il.dur], [0, pas * 16], { ...clamp, easing: Easing.out(Easing.quad) }) + frame * 0.8;
  const bande = Array.from({ length: 8 }, (_, i) => i + Math.floor(defile / pas));
  return (
    <AbsoluteFill>
      <Sfx at={2} name="whip" volume={0.4} />
      <div style={{ position: "absolute", left: il.x - L / 2 - 70, width: L + 140, top: -200, bottom: -200, backgroundColor: "#0B0B0B", transform: "rotate(-5deg)", boxShadow: "0 0 50px rgba(0,0,0,.5)", overflow: "hidden" }}>
        {bande.map((n) => {
          const m = n % (cols * rangs);
          const y = n * pas - defile + 40;
          return (
            <React.Fragment key={n}>
              <div style={{ position: "absolute", left: 70, top: y, width: L, height: H, overflow: "hidden", borderRadius: 10 }}>
                <Img src={staticFile(il.src)} style={{ position: "absolute", width: iw * k, maxWidth: "none", left: -(x0 + Math.floor(m / rangs) * dx) * k, top: -(y0 + (m % rangs) * dy) * k, filter: "grayscale(1)" }} />
              </div>
              {[18, L + 92].map((x) => (
                <div key={x} style={{ position: "absolute", left: x, top: y + H / 2 - 16, width: 32, height: 32, borderRadius: "50%", backgroundColor: theme.soft }} />
              ))}
            </React.Fragment>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// Kinétoscope : une boîte en bois, un œilleton, un seul spectateur à la fois.
const Boite: React.FC<Props<"boite">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 2, fps, config: { damping: 15, mass: 0.8 } });
  const penche = spring({ frame: frame - il.at, fps, config: { damping: 16, mass: 0.9 } });
  const sol = il.top + 700;
  const lueur = 0.7 + 0.3 * random(`k${Math.floor(frame / 2)}`);
  const attend = (x: number, i: number) => {
    const p = spring({ frame: frame - il.at - (i + 1) * il.every, fps, config: { damping: 14, mass: 0.6 } });
    return (
      <g key={i} transform={`translate(${x + (1 - p) * 300} ${sol})`} opacity={0.35 * Math.min(1, p * 2)}>
        <circle cy={-560} r={52} fill={ink} />
        <path d="M-74 -300 Q-78 -488 0 -488 Q78 -488 74 -300 L52 -290 L46 0 H-46 L-52 -290 Z" fill={ink} />
      </g>
    );
  };
  return (
    <AbsoluteFill>
      <svg style={plein}>
        {[760, 900, 1030].map(attend)}
        <g transform={`translate(300 ${sol}) translate(0 ${(1 - s) * 700})`}>
          <rect x={-170} y={-430} width={340} height={430} rx={10} fill="#8A5A34" stroke="#3B2413" strokeWidth={8} />
          <rect x={-130} y={-380} width={260} height={320} rx={6} fill="none" stroke="#3B2413" strokeWidth={6} />
          <rect x={-190} y={-456} width={380} height={34} rx={8} fill="#3B2413" />
          <rect x={20} y={-500} width={90} height={50} rx={8} fill="#1A1A1A" />
          <ellipse cx={65} cy={-500} rx={46} ry={14} fill={PAPIER} opacity={lueur} />
          <polygon points="26,-504 104,-504 140,-640 -10,-640" fill={PAPIER} opacity={0.22 * lueur} />
        </g>
        <g transform={`translate(560 ${sol})`} opacity={Math.min(1, penche * 2)}>
          <path d="M-46 0 L-40 -300 H60 L52 0 Z" fill={theme.accent} />
          <g transform={`translate(10 -290) rotate(${-46 * penche})`}>
            <path d="M-62 14 Q-72 -190 0 -196 Q72 -190 58 14 Z" fill={theme.accent} />
            <circle cx={-6} cy={-262} r={54} fill={theme.accent} />
          </g>
          <path d="M-90 -400 L-150 -440" stroke={theme.accent} strokeWidth={34} strokeLinecap="round" opacity={penche} />
        </g>
        <line x1={60} x2={1020} y1={sol} y2={sol} stroke={ink} strokeWidth={6} />
      </svg>
      <Sfx at={2} name="whoosh" volume={0.4} />
      <Sfx at={il.at} name="mouse-click" volume={0.5} />
    </AbsoluteFill>
  );
};

export const ObjetIllusView: React.FC<{ il: ObjetIllus; theme: Theme; ink: string }> = ({ il, theme, ink }) => {
  switch (il.kind) {
    case "lueurs":
      return <Lueurs il={il} theme={theme} ink={ink} />;
    case "tas":
      return <Tas il={il} theme={theme} ink={ink} />;
    case "balance":
      return <Balance il={il} theme={theme} ink={ink} />;
    case "cadran":
      return <Cadran il={il} theme={theme} ink={ink} />;
    case "salle":
      return <Salle il={il} theme={theme} ink={ink} />;
    case "ecran":
      return <Ecran il={il} theme={theme} ink={ink} />;
    case "boite":
      return <Boite il={il} theme={theme} ink={ink} />;
    case "pellicule":
      return <Pellicule il={il} theme={theme} ink={ink} />;
  }
};
