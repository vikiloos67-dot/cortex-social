import React, { useMemo } from "react";
import { geoGraticule10, geoNaturalEarth1, geoOrthographic, geoPath } from "d3-geo";
import type { FeatureCollection } from "geojson";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import land from "../geo/land-110m.json";
import { Sfx } from "./collage";
import { body, display, Theme } from "./theme";
import { CarteIllus } from "./types";

// Cartes et calendriers animés : tour du monde en bateau, ligne de changement de
// date, jour arraché, semaines décalées.
type Props<K extends CarteIllus["kind"]> = { il: Extract<CarteIllus, { kind: K }>; theme: Theme; ink: string };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PAPIER = "#FFFCE1";
const NOIR = "#171717";
const plein: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" };
const terres = land as unknown as FeatureCollection;

// Route tracée sur le monde pendant qu'un compteur d'années avance.
const Periple: React.FC<Props<"periple">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const projection = useMemo(() => geoNaturalEarth1().rotate([70, 0]).fitSize([1180, 640], { type: "Sphere" }).translate([540, il.top + 320]), [il.top]);
  const trace = useMemo(() => geoPath(projection), [projection]);
  const fond = useMemo(() => trace(terres) ?? "", [trace]);
  const pts = useMemo(() => il.route.map((p) => projection([p[0], p[1]]) ?? [0, 0]), [projection, il.route]);
  // Un segment qui traverse le bord de la carte se coupe en deux.
  const longueurs = pts.slice(1).map((p, i) => {
    const d = Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]);
    return d > 600 ? 0 : d;
  });
  const total = longueurs.reduce((a, b) => a + b, 0);
  const p = interpolate(frame, [il.at, il.at + il.dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  let reste = p * total;
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  let tete = pts[0];
  let atteints = 1;
  for (let i = 0; i < longueurs.length; i++) {
    const L = longueurs[i];
    if (L === 0) {
      if (reste <= 0 && p < 1) break;
      d += ` M${pts[i + 1][0]} ${pts[i + 1][1]}`;
      tete = pts[i + 1];
      atteints = i + 2;
      continue;
    }
    const t = Math.min(1, reste / L);
    tete = [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t];
    d += ` L${tete[0]} ${tete[1]}`;
    reste -= L;
    if (t < 1) break;
    atteints = i + 2;
  }
  const annees = Math.min(il.annees, Math.floor(p * il.annees + 0.02));
  const entree = interpolate(frame, [0, 14], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <svg style={plein}>
        <g opacity={entree}>
          <path d={trace({ type: "Sphere" }) ?? ""} fill={ink} opacity={0.06} />
          <path d={trace(geoGraticule10()) ?? ""} fill="none" stroke={ink} strokeWidth={1.5} opacity={0.12} />
          <path d={fond} fill={ink} opacity={0.82} />
        </g>
        <path d={d} fill="none" stroke={theme.accent} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        {il.route.map((r, i) => (r[2] && i < atteints ? <circle key={i} cx={pts[i][0]} cy={pts[i][1]} r={11} fill={PAPIER} stroke={theme.accent} strokeWidth={6} /> : null))}
        {il.route.map((r, i) =>
          r[2] && i < atteints ? (
            <text key={`t${i}`} x={pts[i][0] + (r[3] ?? 0)} y={pts[i][1] + (r[4] ?? -26)} textAnchor="middle" fontFamily={body} fontWeight={600} fontSize={30} fill={ink} stroke={ink === NOIR ? "#F5F5F5" : "#0E100F"} strokeWidth={8} paintOrder="stroke">
              {r[2]}
            </text>
          ) : null,
        )}
        <g transform={`translate(${tete[0]} ${tete[1]})`} opacity={entree}>
          <circle r={30} fill={theme.accent} />
          <path d="M-15 6 H15 L9 15 H-9 Z M-1 3 V-17 L-13 3 Z M3 3 V-13 L13 3 Z" fill="#fff" />
        </g>
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: il.top + 665, textAlign: "center", fontFamily: display, fontWeight: 600, fontSize: 120, letterSpacing: -5, color: ink, opacity: entree }}>
        {p >= 1 ? `Presque ${il.annees} ans` : annees < 2 ? `${annees} an` : `${annees} ans`}
      </div>
      <Sfx at={il.at} name="whoosh" volume={0.35} />
    </AbsoluteFill>
  );
};

// Pacifique vu de face : la ligne de date passe d'un côté à l'autre d'un archipel.
const LigneDate: React.FC<Props<"ligne">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, il.zoomDur ?? 30], [il.zoomDe ?? 1, il.zoomFin ?? 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const R = 470 * (il.echelle ?? 1);
  const projection = geoOrthographic().rotate([172, il.lat ?? 14]).scale(R * zoom).translate([540, il.cy]).clipAngle(90);
  const trace = geoPath(projection);
  const pose = interpolate(frame, [0, 5], [0, 1], clamp);
  const ligne = interpolate(frame, [il.at, il.at + 20], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const saut = il.saut === undefined ? 0 : spring({ frame: frame - il.saut, fps, config: { damping: 18, mass: 1 } });
  // Samoa : 172° O. La ligne passe à l'ouest (-175) ou à l'est (-170,5) de l'archipel.
  const ouest = -175.5;
  const est = -168.5;
  const cote = il.cote === "est" ? est + (ouest - est) * saut : ouest + (est - ouest) * saut;
  const tracee: [number, number][] = [
    [180, 62], [180, 48], [180, 10], [180, -2], [cote, -8], [cote, -19], [-172.5, -26], [-172.5, -44], [180, -51], [180, -75],
  ];
  const coord = tracee.slice(0, Math.max(2, Math.round(ligne * tracee.length)));
  const [sx, sy] = projection([-172.1, -13.8]) ?? [540, il.cy];
  const halo = (frame % 45) / 45;
  const jour = (cx: number, texte: string, couleur: string, delai: number) => {
    const s = spring({ frame: frame - (il.jours?.at ?? 0) - delai, fps, config: { damping: 13, mass: 0.7 } });
    return (
      <div style={{ position: "absolute", left: cx - 190, width: 380, top: il.jours!.top, textAlign: "center", transform: `scale(${s})` }}>
        <span style={{ display: "inline-block", fontFamily: display, fontWeight: 600, fontSize: 62, letterSpacing: -2, padding: "8px 26px 14px", borderRadius: 16, backgroundColor: couleur, color: couleur === PAPIER ? NOIR : "#fff", whiteSpace: "nowrap" }}>{texte}</span>
      </div>
    );
  };
  return (
    <AbsoluteFill>
      <svg style={plein}>
        <defs>
          <clipPath id="globe-l">
            <circle cx={540} cy={il.cy} r={R} />
          </clipPath>
        </defs>
        <g opacity={pose} clipPath="url(#globe-l)">
          <circle cx={540} cy={il.cy} r={R} fill={theme.accent} opacity={0.14} />
          <path d={trace(geoGraticule10()) ?? ""} fill="none" stroke={ink} strokeWidth={1.5} opacity={0.14} />
          <path d={trace(terres) ?? ""} fill={ink} opacity={0.85} />
          {ligne > 0 ? <path d={trace({ type: "LineString", coordinates: coord }) ?? ""} fill="none" stroke={theme.accent} strokeWidth={11} strokeDasharray="26 16" strokeLinecap="round" /> : null}
          {(il.villes ?? []).map((v) => {
            const q = projection([v.lon, v.lat]);
            const s = spring({ frame: frame - v.at, fps, config: { damping: 13, mass: 0.6 } });
            if (!q || frame < v.at) return null;
            return (
              <g key={v.nom}>
                <line x1={q[0]} y1={q[1]} x2={q[0] + (sx - q[0]) * s} y2={q[1] + (sy - q[1]) * s} stroke={ink} strokeWidth={5} strokeDasharray="4 12" strokeLinecap="round" />
                <circle cx={q[0]} cy={q[1]} r={15 * s} fill={PAPIER} stroke={theme.accent} strokeWidth={7} />
              </g>
            );
          })}
          <circle cx={sx} cy={sy} r={18 + halo * 60} fill="none" stroke={theme.accent} strokeWidth={6} opacity={1 - halo} />
          <circle cx={sx} cy={sy} r={17} fill={theme.accent} stroke={PAPIER} strokeWidth={6} />
        </g>
        <circle cx={540} cy={il.cy} r={R} fill="none" stroke={ink} strokeWidth={4} opacity={pose * 0.6} />
        {(il.villes ?? []).map((v) => {
          const q = projection([v.lon, v.lat]);
          if (!q || frame < v.at) return null;
          return (
            <text key={v.nom} x={q[0] + (v.dx ?? 0)} y={q[1] + (v.dy ?? 62)} textAnchor="middle" fontFamily={body} fontWeight={600} fontSize={36} fill={ink} stroke={ink === NOIR ? "#F5F5F5" : "#0E100F"} strokeWidth={9} paintOrder="stroke">
              {v.nom}
            </text>
          );
        })}
      </svg>
      <div style={{ position: "absolute", left: sx - 150, width: 300, top: sy + 34, textAlign: "center", opacity: pose }}>
        <span style={{ fontFamily: display, fontWeight: 600, fontSize: 40, color: "#fff", backgroundColor: theme.accent, padding: "4px 16px 8px", borderRadius: 10 }}>Samoa</span>
      </div>
      {il.jours ? (
        <>
          {jour(250, il.jours.gauche, theme.accent, 0)}
          {jour(830, il.jours.droite, PAPIER, il.jours.ecart ?? 0)}
        </>
      ) : null}
      <Sfx at={il.at} name="whip" volume={0.3} />
      {il.saut === undefined ? null : <Sfx at={il.saut} name="whoosh" volume={0.55} />}
    </AbsoluteFill>
  );
};

// Trois feuillets côte à côte ; celui du milieu est arraché, ou au contraire doublé.
const Feuillets: React.FC<Props<"feuillets">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n = il.jours.length;
  const w = Math.min(330, 940 / n - 24);
  const h = w * 1.28;
  const arrache = il.arrache === undefined ? 0 : interpolate(frame, [il.arrache, il.arrache + 26], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const serre = il.arrache === undefined ? 0 : spring({ frame: frame - il.arrache - 20, fps, config: { damping: 17, mass: 0.9 } });
  const milieu = (n - 1) / 2;
  return (
    <AbsoluteFill>
      {il.jours.map((j, i) => {
        const s = spring({ frame: frame - (j.at ?? 2 + i * 6), fps, config: { damping: 14, mass: 0.7 } });
        const part = il.arrache !== undefined && i === milieu;
        const x = 540 + (i - milieu) * (w + 24) - w / 2 - (i === milieu ? 0 : Math.sign(i - milieu) * serre * (w / 2 + 12));
        const y = il.top + (1 - s) * 700;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x + (part ? arrache * 260 : 0),
              top: y + (part ? arrache * arrache * 1500 : 0),
              width: w,
              height: h,
              backgroundColor: PAPIER,
              borderRadius: 14,
              boxShadow: "0 18px 40px rgba(0,0,0,.4)",
              overflow: "hidden",
              textAlign: "center",
              zIndex: part ? 3 : 1,
              transform: `rotate(${(i - milieu) * 1.6 + (part ? arrache * 75 : 0)}deg)`,
              opacity: Math.min(1, s * 2),
            }}
          >
            <div style={{ backgroundColor: part || j.fort ? theme.accent : NOIR, color: "#fff", fontFamily: display, fontWeight: 600, fontSize: w * 0.17, padding: "10px 0 14px" }}>{j.semaine}</div>
            <div style={{ fontFamily: display, fontWeight: 600, fontSize: w * 0.6, letterSpacing: -w * 0.03, lineHeight: 1.05, color: NOIR, marginTop: w * 0.05 }}>{j.jour}</div>
            <div style={{ fontFamily: body, fontWeight: 600, fontSize: w * 0.115, color: NOIR, opacity: 0.7 }}>{j.mois}</div>
          </div>
        );
      })}
      {il.jours.map((j, i) => (
        <Sfx key={i} at={j.at ?? 2 + i * 6} name="page-turn" volume={0.4} />
      ))}
      {il.arrache === undefined ? null : <Sfx at={il.arrache} name="whip" volume={0.6} />}
    </AbsoluteFill>
  );
};

// Deux semaines décalées d'un jour : les jours sans travail commun ressortent.
const Semaines: React.FC<Props<"semaines">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const J = ["L", "M", "M", "J", "V", "S", "D"];
  const pas = 134;
  const x0 = 540 - 3 * pas;
  const ouvre = (k: number) => k % 7 < 5;
  const rangee = (y: number, decale: number, nom: string, base: number) => (
    <g>
      <text x={x0 - 58} y={y - 84} fontFamily={display} fontWeight={600} fontSize={46} letterSpacing={-1} fill={ink} opacity={interpolate(frame, [base, base + 10], [0, 1], clamp)}>
        {nom}
      </text>
      {J.map((_, i) => {
        const k = (i + decale) % 7;
        const s = spring({ frame: frame - base - i * 3, fps, config: { damping: 14, mass: 0.5 } });
        return (
          <g key={i} transform={`translate(${x0 + i * pas} ${y}) scale(${s})`}>
            <rect x={-58} y={-58} width={116} height={116} rx={18} fill={ouvre(k) ? PAPIER : "none"} stroke={ink} strokeWidth={ouvre(k) ? 0 : 4} strokeDasharray="10 10" />
            <text y={22} textAnchor="middle" fontFamily={display} fontWeight={600} fontSize={62} fill={ouvre(k) ? NOIR : ink}>
              {J[k]}
            </text>
          </g>
        );
      })}
    </g>
  );
  const perdus = [4, 6]; // vendredi et dimanche de Samoa
  return (
    <AbsoluteFill>
      <svg style={plein}>
        {rangee(il.top, 0, il.noms[0], 2)}
        {rangee(il.top + 290, 1, il.noms[1], il.at)}
        {perdus.map((i, n) => {
          const s = spring({ frame: frame - il.perdus - n * 10, fps, config: { damping: 13, mass: 0.6 } });
          if (frame < il.perdus + n * 10) return null;
          return <rect key={i} x={x0 + i * pas - 66} y={il.top - 70} width={132} height={430} rx={28} fill="none" stroke={theme.accent} strokeWidth={12} transform={`translate(${(x0 + i * pas) * (1 - s)} ${(il.top + 145) * (1 - s)}) scale(${s})`} />;
        })}
      </svg>
      <Sfx at={il.perdus} name="mouse-click" volume={0.6} />
      <Sfx at={il.perdus + 10} name="mouse-click" volume={0.6} />
    </AbsoluteFill>
  );
};

export const CarteIllusView: React.FC<{ il: CarteIllus; theme: Theme; ink: string }> = ({ il, theme, ink }) => {
  switch (il.kind) {
    case "periple":
      return <Periple il={il} theme={theme} ink={ink} />;
    case "ligne":
      return <LigneDate il={il} theme={theme} ink={ink} />;
    case "feuillets":
      return <Feuillets il={il} theme={theme} ink={ink} />;
    case "semaines":
      return <Semaines il={il} theme={theme} ink={ink} />;
  }
};
