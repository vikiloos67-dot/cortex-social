import React, { useMemo } from "react";
import { geoOrthographic, geoPath } from "d3-geo";
import type { FeatureCollection, Position } from "geojson";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import land50 from "../geo/land-50m.json";
import { Sfx } from "./collage";
import { display, Theme } from "./theme";
import { TerreIllus } from "./types";

// Terre : continents qui se recollent sur un globe, océan qui s'ouvre, vitesse des ongles.
type Props<K extends TerreIllus["kind"]> = { il: Extract<TerreIllus, { kind: K }>; theme: Theme; ink: string };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PAPIER = "#FFFCE1";
const NOIR = "#171717";
const LAVE = "#E8622C";
const plein: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" };
const monte = (frame: number, at: number, dur: number) => interpolate(frame, [at, at + dur], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });

type Groupe = "sud" | "nord" | "afrique" | "fixe";
const enSud = ([lon, lat]: Position) => lon > -82 && lon < -33 && lat < 12.7 && !(lon < -77.3 && lat > 7.2);
const enAfrique = ([lon, lat]: Position) =>
  lon > -19 && lon < 52 && lat < (lon < 0 ? 35.95 : lon < 10.9 ? 37.4 : 33.6) && (lat < 12 || lon < 32.6 + (30 - lat) * 0.6);

// Les côtes sont réparties une fois pour toutes ; un point sur trois suffit à cette taille.
const CONTINENTS: { groupe: Groupe; anneau: Position[] }[] = (() => {
  const sortie: { groupe: Groupe; anneau: Position[] }[] = [];
  const ajoute = (groupe: Groupe, a: Position[]) => {
    const pas = a.length > 1500 ? 3 : 1;
    const b = a.filter((_, i) => i % pas === 0);
    if (b.length > 5) sortie.push({ groupe, anneau: [...b, b[0]] });
  };
  for (const f of (land50 as unknown as FeatureCollection).features) {
    const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.type === "MultiPolygon" ? f.geometry.coordinates : [];
    for (const p of polys) {
      const a = p[0];
      if (a.length < 30) continue;
      if (a.length > 9000) {
        const ouest = a.some(([lon]) => lon < -100);
        const dans = ouest ? enSud : enAfrique;
        ajoute(ouest ? "sud" : "afrique", a.filter(dans));
        ajoute(ouest ? "nord" : "fixe", a.filter((q) => !dans(q)));
      } else {
        const [lon, lat] = a[0];
        ajoute(lon < -26 && lat > 7 ? "nord" : lon < -33 && lat > -60 ? "sud" : "fixe", a);
      }
    }
  }
  return sortie;
})();

// Rotation autour d'un pôle d'Euler : c'est ainsi qu'un continent glisse sur la sphère.
const D = Math.PI / 180;
const tourner = (p: Position, [plon, plat]: [number, number], angle: number): Position => {
  const v = [Math.cos(p[1] * D) * Math.cos(p[0] * D), Math.cos(p[1] * D) * Math.sin(p[0] * D), Math.sin(p[1] * D)];
  const k = [Math.cos(plat * D) * Math.cos(plon * D), Math.cos(plat * D) * Math.sin(plon * D), Math.sin(plat * D)];
  const [c, s] = [Math.cos(angle * D), Math.sin(angle * D)];
  const d = (v[0] * k[0] + v[1] * k[1] + v[2] * k[2]) * (1 - c);
  const x = v[0] * c + (k[1] * v[2] - k[2] * v[1]) * s + k[0] * d;
  const y = v[1] * c + (k[2] * v[0] - k[0] * v[2]) * s + k[1] * d;
  const z = v[2] * c + (k[0] * v[1] - k[1] * v[0]) * s + k[2] * d;
  return [Math.atan2(y, x) / D, Math.asin(Math.max(-1, Math.min(1, z))) / D];
};
// Pôles et angles du recollement de l'Atlantique (Bullard et al., 1965).
const POLES: Record<Groupe, { pole: [number, number]; angle: number }> = {
  sud: { pole: [-30.6, 44], angle: 57 },
  nord: { pole: [-14, 67.6], angle: 74.8 },
  afrique: { pole: [0, 90], angle: 0 },
  fixe: { pole: [0, 90], angle: 0 },
};

const Derive: React.FC<Props<"derive">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entree = spring({ frame, fps, config: { damping: 16, mass: 0.8 } });
  const p = interpolate(frame, [il.at, il.at + il.dur], [il.de, il.vers], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const tour = (il.arrive ?? 0) * interpolate(frame, [0, 64], [1, 0], { ...clamp, easing: Easing.out(Easing.quad) });
  const projection = useMemo(
    () => geoOrthographic().rotate([-il.centre[0] - frame * 0.02 - tour, -il.centre[1]]).scale(il.r).translate([540, il.cy]).clipAngle(90),
    [il.centre, il.r, il.cy, frame, tour],
  );
  const trace = geoPath(projection);
  const mis = (g: Groupe, q: Position) => tourner(q, POLES[g].pole, POLES[g].angle * p);
  const teinte = (g: Groupe) => (il.duo ? (g === "sud" ? theme.accent : g === "afrique" ? PAPIER : "#6E7F80") : g === "sud" ? theme.accent : PAPIER);
  const liens = (il.liens ?? []).map((l) => {
    const a = projection(mis("sud", l.sud) as [number, number]) ?? [0, 0];
    const b = projection(mis("afrique", l.afrique) as [number, number]) ?? [0, 0];
    return { ...l, a, b, s: monte(frame, l.at, 12) };
  });
  return (
    <AbsoluteFill>
      <svg style={{ ...plein, transform: `scale(${0.8 + 0.2 * entree})`, transformOrigin: `540px ${il.cy}px`, opacity: Math.min(1, entree * 1.6) }}>
        <circle cx={540} cy={il.cy} r={il.r} fill="#35565E" stroke={ink} strokeWidth={8} />
        {CONTINENTS.map((c, i) => {
          const d = trace({ type: "Polygon", coordinates: [c.anneau.map((q) => mis(c.groupe, q))] });
          return d ? <path key={i} d={d} fill={teinte(c.groupe)} stroke={NOIR} strokeWidth={3.5} strokeLinejoin="round" /> : null;
        })}
        {liens.map((l, i) =>
          l.s === 0 ? null : (
            <g key={i}>
              <path d={`M${l.a[0]} ${l.a[1]} L${l.a[0] + (l.b[0] - l.a[0]) * l.s} ${l.a[1] + (l.b[1] - l.a[1]) * l.s}`} stroke={NOIR} strokeWidth={18} strokeLinecap="round" />
              <path d={`M${l.a[0]} ${l.a[1]} L${l.a[0] + (l.b[0] - l.a[0]) * l.s} ${l.a[1] + (l.b[1] - l.a[1]) * l.s}`} stroke={PAPIER} strokeWidth={9} strokeDasharray="20 14" />
              <circle cx={l.a[0]} cy={l.a[1]} r={24} fill={NOIR} stroke={PAPIER} strokeWidth={8} />
              {l.s > 0.95 ? <circle cx={l.b[0]} cy={l.b[1]} r={24} fill={NOIR} stroke={theme.accent} strokeWidth={8} /> : null}
            </g>
          ),
        )}
      </svg>
      <Sfx at={il.at} name="whoosh" volume={0.55} />
      {il.vers > il.de ? <Sfx at={il.at + il.dur - 4} name="mouse-click" volume={0.7} /> : null}
      {(il.liens ?? []).map((l, i) => <Sfx key={i} at={l.at + 10} name="mouse-click" volume={0.6} />)}
    </AbsoluteFill>
  );
};

// Coupe du fond de l'océan : il s'ouvre au milieu, la roche neuve écarte les continents.
const Dorsale: React.FC<Props<"dorsale">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const [W, H] = [1080, il.hauteur];
  const mer = 150;
  const fond = H * 0.56;
  const e = interpolate(frame, [il.at, il.at + il.dur], [0, 190], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const pousse = 6 + Math.sin(frame / 6) * 5;
  const plaque = (sens: 1 | -1) => (
    <g transform={`translate(540 0) scale(${sens} 1)`}>
      {Array.from({ length: 10 }, (_, k) => {
        const x = e - (k + 1) * 42;
        const x0 = Math.max(0, x);
        const l = Math.min(42, e - k * 42);
        return l > 0 ? <path key={k} d={`M${x0} ${fond - 70 + x0 * 0.24} L${x0 + l} ${fond - 70 + (x0 + l) * 0.24} V${fond + 100} H${x0} Z`} fill={k % 2 ? "#4B4A47" : "#7C7A74"} stroke={NOIR} strokeWidth={4} /> : null;
      })}
      <g transform={`translate(${e} 0)`}>
        <path d={`M0 ${fond - 70 + e * 0.24} L190 ${fond} H640 V${fond + 100} H0 Z`} fill="#5F5D58" stroke={NOIR} strokeWidth={6} />
        <path d={`M232 ${fond + 6} C250 ${fond - 60} 262 ${mer + 10} 300 ${mer - 26} C360 ${mer - 66} 420 ${mer - 30} 700 ${mer - 50} V${fond + 100} H232 Z`} fill={sens < 0 ? theme.accent : PAPIER} stroke={NOIR} strokeWidth={8} strokeLinejoin="round" />
      </g>
    </g>
  );
  const fleche = monte(frame, il.at + 14, 14);
  return (
    <div style={{ position: "absolute", left: 0, top: il.top, width: W, height: H, overflow: "hidden", backgroundColor: "#D7E0DE", borderTop: `10px solid ${PAPIER}`, borderBottom: `10px solid ${PAPIER}`, boxSizing: "border-box" }}>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <path d={`M0 ${mer} ${Array.from({ length: 19 }, (_, i) => `L${i * 60} ${mer + Math.sin(i * 0.9 + frame / 10) * 7}`).join(" ")} V${H} H0 Z`} fill="#3E6872" />
        <rect y={fond + 60} width={W} height={H} fill={LAVE} />
        <path d={`M0 ${fond + 170} ${Array.from({ length: 19 }, (_, i) => `L${i * 60} ${fond + 170 + Math.sin(i * 1.3 - frame / 8) * 12}`).join(" ")} V${H} H0 Z`} fill="#F4A340" />
        {plaque(-1)}
        {plaque(1)}
        <path d={`M500 ${fond + 130} C510 ${fond + 20} 526 ${fond - 40} 540 ${fond - 84 - pousse} C554 ${fond - 40} 570 ${fond + 20} 580 ${fond + 130} Z`} fill={LAVE} stroke={NOIR} strokeWidth={6} opacity={monte(frame, il.at - 6, 10)} />
        {[-1, 1].map((s) => (
          <path key={s} transform={`translate(${540 + s * (120 + fleche * 60)} ${fond + 210}) scale(${s} 1)`} d="M0 -22 H110 V-58 L200 0 L110 58 V22 H0 Z" fill={PAPIER} stroke={NOIR} strokeWidth={8} strokeLinejoin="round" opacity={fleche} />
        ))}
      </svg>
      <Sfx at={il.at} name="whoosh" volume={0.6} />
    </div>
  );
};

// Un ongle qui pousse, mesuré à la règle : la vitesse des continents.
const Ongle: React.FC<Props<"ongle">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entree = spring({ frame: frame - il.at, fps, config: { damping: 15, mass: 0.7 } });
  const cm = interpolate(frame, [il.at + 14, il.at + 14 + il.dur], [0, 2.5], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const [x0, pas] = [350, 190];
  if (frame < il.at) return null;
  return (
    <AbsoluteFill style={{ transform: `translateX(${(1 - entree) * -1100}px)` }}>
      <svg style={plein}>
        <rect x={x0 + 40} y={il.top + 26} width={cm * pas} height={148} rx={Math.min(60, cm * 60)} fill={theme.accent} stroke={NOIR} strokeWidth={8} />
        <path d={`M-40 ${il.top - 10} H${x0 - 40} C${x0 + 50} ${il.top - 10} ${x0 + 88} ${il.top + 40} ${x0 + 88} ${il.top + 100} C${x0 + 88} ${il.top + 160} ${x0 + 50} ${il.top + 210} ${x0 - 40} ${il.top + 210} H-40 Z`} fill="#E9C9A6" stroke={NOIR} strokeWidth={9} />
        <path d={`M${x0 - 120} ${il.top + 30} H${x0 + 48} V${il.top + 170} H${x0 - 120} C${x0 - 160} ${il.top + 140} ${x0 - 160} ${il.top + 60} ${x0 - 120} ${il.top + 30} Z`} fill={PAPIER} stroke={NOIR} strokeWidth={7} />
        {[0, 1].map((i) => <path key={i} d={`M${120 + i * 34} ${il.top + 40} C${140 + i * 34} ${il.top + 80} ${140 + i * 34} ${il.top + 120} ${120 + i * 34} ${il.top + 160}`} fill="none" stroke="#B78F66" strokeWidth={7} strokeLinecap="round" />)}
        <rect x={x0 + 16} y={il.top + 236} width={pas * 3 + 60} height={120} rx={8} fill={PAPIER} stroke={NOIR} strokeWidth={7} />
        {Array.from({ length: 31 }, (_, i) => (
          <path key={i} d={`M${x0 + 46 + i * (pas / 10)} ${il.top + 240} v${i % 10 === 0 ? 50 : i % 5 === 0 ? 36 : 22}`} stroke={NOIR} strokeWidth={5} />
        ))}
        {[0, 1, 2, 3].map((i) => <text key={i} x={x0 + 46 + i * pas} y={il.top + 340} textAnchor="middle" fontFamily={display} fontWeight={800} fontSize={44} fill={NOIR}>{i}</text>)}
      </svg>
      <Sfx at={il.at} name="whoosh" volume={0.5} />
      <Sfx at={il.at + 14 + il.dur} name="mouse-click" volume={0.6} />
    </AbsoluteFill>
  );
};

export const TerreIllusView: React.FC<{ il: TerreIllus; theme: Theme; ink: string }> = ({ il, theme, ink }) => {
  switch (il.kind) {
    case "derive":
      return <Derive il={il} theme={theme} ink={ink} />;
    case "dorsale":
      return <Dorsale il={il} theme={theme} ink={ink} />;
    case "ongle":
      return <Ongle il={il} theme={theme} ink={ink} />;
  }
};
