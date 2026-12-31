import React, { useMemo } from "react";
import { geoMercator, geoPath } from "d3-geo";
import type { FeatureCollection } from "geojson";
import { AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import land50 from "../geo/land-50m.json";
import { Sfx } from "./collage";
import { display, Theme } from "./theme";
import { RubiconIllus } from "./types";

// Rubicon : la frontière sur la carte, la légion devant la rivière, les dés, les rivières candidates.
type Props<K extends RubiconIllus["kind"]> = { il: Extract<RubiconIllus, { kind: K }>; theme: Theme; ink: string };
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PAPIER = "#FFFCE1";
const NOIR = "#171717";
const EAU = "#3E7C9A";
const va = (f: number, at: number, dur: number) => interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const feuille = (top: number, H: number, s: number, tourne: number): React.CSSProperties => ({ position: "absolute", left: 50, top, width: 980, height: H, overflow: "hidden", borderRadius: 8, boxShadow: "0 20px 44px rgba(0,0,0,.45)", transform: `translateY(${(1 - s) * 1500}px) rotate(${(1 - s) * tourne}deg)` });

const Bouclier: React.FC<{ c: string }> = ({ c }) => (
  <g>
    <rect x={-32} y={-52} width={64} height={104} rx={12} fill={c} stroke={NOIR} strokeWidth={7} />
    <circle r={13} fill={PAPIER} stroke={NOIR} strokeWidth={5} />
    <path d="M0 -40 V-20 M0 20 V40 M-22 -40 L-10 -26 M22 -40 L10 -26 M-22 40 L-10 26 M22 40 L10 26" stroke={PAPIER} strokeWidth={5} strokeLinecap="round" />
  </g>
);

// Province de César (au nord) et Italie, séparées par le Rubicon. Limites schématiques.
const PROVINCE: [number, number][] = [[6, 47], [14.5, 47], [14.5, 45.4], [13.2, 44.8], [12.44, 44.17], [11.9, 43.9], [11, 44], [10.1, 44.05], [9.6, 43.6], [6, 43]];
const Frontiere: React.FC<Props<"frontiere">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [W, H] = [980, il.hauteur];
  const s = spring({ frame, fps, config: { damping: 15, mass: 0.7 } });
  const projection = useMemo(() => geoMercator().center([11.3, 43.75]).scale(8300).translate([W / 2, H / 2]), [H, W]);
  const fond = useMemo(() => geoPath(projection)(land50 as unknown as FeatureCollection) ?? "", [projection]);
  const pr = (l: [number, number]) => projection(l) ?? [0, 0];
  const prov = `M${PROVINCE.map((q) => pr(q).join(" ")).join(" L")} Z`;
  const [rx, ry] = pr([12.44, 44.17]);
  const [ax, ay] = pr([11.9, 43.9]);
  const eau = va(frame, il.at, 22);
  const riv = `M${ax} ${ay} C${ax + 20} ${ay - 34} ${ax + 40} ${ay + 6} ${(ax + rx) / 2 + 10} ${(ay + ry) / 2} S${rx - 24} ${ry + 14} ${rx + 4} ${ry - 2}`;
  const marche = va(frame, il.marche, 34);
  const [dx, dy] = pr([9.9, 45.1]);
  const [fx, fy] = [(ax + rx) / 2 - 30, (ay + ry) / 2 - 92];
  const recul = Math.sin(interpolate(frame, [il.marche + 34, il.marche + 50], [0, Math.PI], clamp)) * -26;
  const x = spring({ frame: frame - il.interdit, fps, config: { damping: 11, mass: 0.6 } });
  const [romx, romy] = pr([12.5, 41.9]);
  const nom = (px: number, py: number, t: string, o: number, taille = 50, c = NOIR) => (
    <text x={px} y={py} textAnchor="middle" fontFamily={display} fontWeight={800} fontSize={taille} fill={c} opacity={o} stroke={PAPIER} strokeWidth={12} paintOrder="stroke">{t}</text>
  );
  return (
    <div style={{ ...feuille(il.top, H, s, 6), backgroundColor: "#C9D3D4" }}>
      <svg width={W} height={H} style={{ transform: `scale(${1 + frame * 0.0003})` }}>
        <defs>
          <clipPath id="terres">
            <path d={fond} />
          </clipPath>
        </defs>
        <path d={fond} fill={PAPIER} stroke={NOIR} strokeWidth={4} strokeLinejoin="round" />
        <g clipPath="url(#terres)">
          <path d={prov} fill={theme.accent} opacity={0.3 * va(frame, 10, 14)} />
          <path d={`M${pr([9.6, 43.6]).join(" ")} L${pr([10.1, 44.05]).join(" ")} L${pr([11, 44]).join(" ")} L${ax} ${ay}`} fill="none" stroke={theme.accent} strokeWidth={8} strokeDasharray="20 16" opacity={va(frame, 14, 12)} />
        </g>
        <path d={riv} fill="none" stroke={PAPIER} strokeWidth={30} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - eau} opacity={eau > 0 ? 1 : 0} />
        <path d={riv} fill="none" stroke={EAU} strokeWidth={18} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - eau} opacity={eau > 0 ? 1 : 0} />
        {eau > 0.9 ? <circle cx={(ax + rx) / 2} cy={(ay + ry) / 2} r={96 + Math.sin(frame * 0.18) * 7} fill="none" stroke={theme.accent} strokeWidth={9} strokeDasharray="26 16" /> : null}
        {nom(300, pr([9, 44.95])[1] + 10, "Sa province", va(frame, 14, 10), 52)}
        {nom(pr([11.9, 42.9])[0] - 10, pr([11.9, 42.9])[1], "Italie", va(frame, 24, 10), 60)}
        <circle cx={romx} cy={romy} r={17} fill={NOIR} opacity={va(frame, 24, 8)} />
        {nom(romx + 95, romy - 12, "Rome", va(frame, 24, 10), 50)}
        {marche > 0 ? (
          <g transform={`translate(${dx + (fx - dx) * marche} ${dy + (fy - dy) * marche + recul}) rotate(${Math.sin(marche * 18) * 5})`}>
            <Bouclier c={theme.accent} />
          </g>
        ) : null}
        {x > 0.02 ? (
          <g transform={`translate(${(ax + rx) / 2} ${(ay + ry) / 2 + 20}) scale(${x})`}>
            <circle r={74} fill={PAPIER} stroke={theme.accent} strokeWidth={22} />
            <path d="M-50 -50 L50 50" stroke={theme.accent} strokeWidth={22} />
          </g>
        ) : null}
      </svg>
      <Sfx at={0} name="page-turn" volume={0.55} />
      <Sfx at={il.at} name="whoosh" volume={0.4} />
      <Sfx at={il.interdit} name="switch" volume={0.7} />
    </div>
  );
};

// Cinquante boucliers de cent hommes, arrêtés devant l'eau ; à `passe`, ils traversent.
const Legion: React.FC<Props<"legion">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const H = il.hauteur;
  const s = spring({ frame, fps, config: { damping: 16, mass: 0.8 } });
  const rive = H - 230;
  const onde = (y: number, a: number, v: number) => `M-80 ${y} ${Array.from({ length: 15 }, (_, i) => `q40 ${i % 2 ? a : -a} 80 0`).join(" ")}`.replace("M-80", `M${-160 + ((frame * v) % 160)}`);
  const n = interpolate(frame, [il.at, il.at + il.dur], [0, 50], clamp);
  return (
    <AbsoluteFill>
      <div style={{ ...feuille(il.top, H, s, -6), backgroundColor: "#1B2430" }}>
        <svg width={980} height={H} style={{ transform: `scale(${1 + frame * 0.0003})` }}>
          <circle cx={830} cy={110} r={56} fill="#EFE8C4" />
          <circle cx={806} cy={98} r={50} fill="#1B2430" />
          {Array.from({ length: 30 }, (_, i) => (
            <circle key={i} cx={random(`e${i}`) * 980} cy={random(`f${i}`) * 200} r={2.5} fill={PAPIER} opacity={0.4 + 0.5 * Math.abs(Math.sin(frame * 0.06 + i))} />
          ))}
          <path d={`M0 190 Q240 130 480 180 T980 160 V${rive} H0 Z`} fill="#3C4438" />
          {Array.from({ length: 50 }, (_, i) => {
            const [l, c] = [Math.floor(i / 10), i % 10];
            const e = spring({ frame: frame - il.at - (i / 50) * il.dur, fps, config: { damping: 13, mass: 0.5 } });
            const k = 0.62 + l * 0.05;
            return e > 0.01 ? (
              <g key={i} transform={`translate(${490 + (c - 4.5) * (84 + l * 3)} ${246 + l * 72 + (1 - e) * -120 + Math.sin(frame * 0.09 + i * 0.7) * 3}) scale(${k})`} opacity={Math.min(1, e)}>
                <path d="M26 -110 V40" stroke="#C9C5B6" strokeWidth={6} />
                <path d="M26 -132 l10 26 h-20 Z" fill="#C9C5B6" />
                <circle cy={-62} r={17} fill="#D9B98A" stroke={NOIR} strokeWidth={4} />
                <path d="M-19 -64 a19 19 0 0 1 38 0 Z" fill="#B8B4A6" stroke={NOIR} strokeWidth={4} />
                <Bouclier c={theme.accent} />
              </g>
            ) : null;
          })}
          <rect y={rive} width={980} height={150} fill={EAU} />
          {[24, 58, 92, 126].map((y, i) => (
            <path key={y} d={onde(rive + y, 10, 2 + i * 0.6)} fill="none" stroke="#A9CBD8" strokeWidth={6} opacity={0.7} strokeLinecap="round" />
          ))}
          <path d={`M0 ${rive + 146} Q240 ${rive + 128} 490 ${rive + 148} T980 ${rive + 140} V${H} H0 Z`} fill="#6B6A4E" />
          <text x={490} y={H - 24} textAnchor="middle" fontFamily={display} fontWeight={800} fontSize={48} fill={PAPIER}>ITALIE</text>
          {n > 0 ? <text x={40} y={92} fontFamily={display} fontWeight={800} fontSize={68} fill={PAPIER}>{(Math.round(n) * 100).toLocaleString("fr-FR").replace(/\u202F/g, "\u00A0")} hommes</text> : null}
        </svg>
      </div>
      <Sfx at={0} name="page-turn" volume={0.5} />
      <Sfx at={il.at} name="whoosh" volume={0.5} />
      <Sfx at={il.at + il.dur} name="mouse-click" volume={0.6} />
    </AbsoluteFill>
  );
};

const POINTS: Record<number, [number, number][]> = {
  1: [[0, 0]],
  2: [[-1, -1], [1, 1]],
  3: [[-1, -1], [0, 0], [1, 1]],
  4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
  5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
  6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]],
};
// Deux dés lancés, qui rebondissent et s'arrêtent.
const Des: React.FC<Props<"des">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const f = frame - il.at;
  if (f < 0) return null;
  return (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
      {[0, 1].map((i) => {
        const t = interpolate(f, [i * 4, i * 4 + 32], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
        const bond = Math.abs(Math.sin(t * Math.PI * 2.5)) * (1 - t) * 420;
        const face = t >= 1 ? [6, 5][i] : 1 + ((Math.floor(f / 4) + i * 3) % 6);
        const a = (1 - t) * -520 + [-9, 12][i];
        return (
          <g key={i}>
            <ellipse cx={(i ? 700 : 400) - (1 - t) * 900} cy={il.bas + 6} rx={120} ry={18} fill="#000" opacity={0.35} />
            <g transform={`translate(${(i ? 700 : 400) - (1 - t) * 900} ${il.bas - 112 - bond}) rotate(${a})`}>
              <rect x={-100} y={-100} width={200} height={200} rx={34} fill={PAPIER} stroke={NOIR} strokeWidth={10} />
              {POINTS[face].map(([x, y], k) => (
                <circle key={k} cx={x * 54} cy={y * 54} r={20} fill={face === 1 ? theme.accent : NOIR} />
              ))}
            </g>
          </g>
        );
      })}
      <Sfx at={il.at + 6} name="mouse-click" volume={0.8} />
      <Sfx at={il.at + 18} name="mouse-click" volume={0.7} />
      <Sfx at={il.at + 34} name="switch" volume={0.7} />
    </svg>
  );
};

// Trois petites rivières voisines : laquelle était le Rubicon ? Schéma, sans échelle.
const COURS = [
  { nom: "Pisciatello", d: "M150 610 C210 540 190 480 290 430 S400 330 520 250", x: 215, y: 400 },
  { nom: "Fiumicino", d: "M330 720 C390 620 380 560 470 500 S560 380 600 292", x: 420, y: 580 },
  { nom: "Uso", d: "M560 740 C580 660 640 620 640 540 S700 420 700 380", x: 745, y: 620 },
];
const Rivieres: React.FC<Props<"rivieres">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 15, mass: 0.7 } });
  return (
    <div style={{ ...feuille(il.top, 760, s, 6), backgroundColor: "#C9D3D4" }}>
      <svg width={980} height={760} style={{ transform: `scale(${1 + frame * 0.0003})` }}>
        <path d="M-20 -20 H330 C420 90 470 210 540 262 S690 360 760 440 S900 560 1000 610 V800 H-20 Z" fill={PAPIER} stroke={NOIR} strokeWidth={5} />
        <text x={620} y={150} fontFamily={display} fontWeight={700} fontSize={44} fill="#5E7884">Mer Adriatique</text>
        {COURS.map((c, i) => {
          const p = va(frame, il.at + i * il.every, 20);
          const elu = i === 1 ? va(frame, il.elu, 14) : 0;
          const autre = i === 1 ? 1 : 1 - va(frame, il.elu, 14) * 0.65;
          const q = spring({ frame: frame - il.at - i * il.every - 10, fps, config: { damping: 11, mass: 0.6 } });
          return (
            <g key={c.nom} opacity={autre}>
              <path d={c.d} fill="none" stroke={elu > 0 ? theme.accent : EAU} strokeWidth={18 + elu * 12} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} opacity={p > 0 ? 1 : 0} />
              {p >= 1 ? <path d={c.d} fill="none" stroke={PAPIER} strokeWidth={6 + elu * 3} strokeLinecap="round" strokeDasharray="22 44" strokeDashoffset={-frame * 2.4} opacity={0.8} /> : null}
              <g transform={`translate(${c.x} ${c.y}) scale(${q})`}>
                <circle r={54 + Math.sin(frame * 0.12 + i) * 4} fill={elu > 0.5 ? theme.accent : NOIR} />
                {elu > 0.5 ? <path d="M-24 2 L-6 22 L26 -20" fill="none" stroke={PAPIER} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" /> : <text textAnchor="middle" y={26} fontFamily={display} fontWeight={800} fontSize={74} fill={PAPIER}>?</text>}
                <text textAnchor="middle" y={104} fontFamily={display} fontWeight={700} fontSize={40} fill={NOIR} stroke={PAPIER} strokeWidth={10} paintOrder="stroke">{c.nom}</text>
              </g>
            </g>
          );
        })}
      </svg>
      <Sfx at={0} name="page-turn" volume={0.5} />
      {COURS.map((c, i) => (
        <Sfx key={c.nom} at={il.at + i * il.every + 8} name="mouse-click" volume={0.5} />
      ))}
      <Sfx at={il.elu} name="switch" volume={0.6} />
    </div>
  );
};

export const RubiconIllusView: React.FC<{ il: RubiconIllus; theme: Theme; ink: string }> = ({ il, theme, ink }) => {
  if (il.kind === "frontiere") return <Frontiere il={il} theme={theme} ink={ink} />;
  if (il.kind === "legion") return <Legion il={il} theme={theme} ink={ink} />;
  if (il.kind === "des") return <Des il={il} theme={theme} ink={ink} />;
  return <Rivieres il={il} theme={theme} ink={ink} />;
};
