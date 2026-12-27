import React, { useMemo } from "react";
import { geoAzimuthalEquidistant, geoPath } from "d3-geo";
import type { FeatureCollection } from "geojson";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import land50 from "../geo/land-50m.json";
import { Sfx } from "./collage";
import { body, display, Theme } from "./theme";
import { AntiqueIllus } from "./types";

// Antiquité : les mois romains qui se décalent, enveloppes emboîtées d'un
// tombeau, lingots, trajet d'une armée sur la carte.
type Props<K extends AntiqueIllus["kind"]> = { il: Extract<AntiqueIllus, { kind: K }>; theme: Theme; ink: string };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PAPIER = "#FFFCE1";
const NOIR = "#171717";
const OR = "#E3B341";
const OR_SOMBRE = "#8A6417";
const plein: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" };
const monte = (frame: number, at: number, dur: number) => interpolate(frame, [at, at + dur], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });

const MOIS = ["Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre", "Janvier", "Février"];
const LATIN = ["sept", "huit", "neuf", "dix"];

// Les douze mois en étiquettes numérotées. L'année romaine part de mars ; `ajoute` pose janvier
// et février en fin de liste, `decale` les fait passer devant et change tous les numéros.
const AnneeMois: React.FC<Props<"annee">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [L, H, G] = [296, 196, 22];
  const place = (i: number) => ({ x: 74 + (i % 3) * (L + G), y: il.top + Math.floor(i / 3) * (H + G) });
  const passe = il.decale === undefined ? (il.moderne ? 1 : 0) : interpolate(frame, [il.decale, il.decale + 30], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill>
      {il.hiver === undefined
        ? null
        : [10, 11].map((i) => {
            const s = monte(frame, il.hiver ?? 0, 10);
            const q = place(i);
            return (
              <div key={i} style={{ position: "absolute", left: q.x, top: q.y, width: L, height: H, boxSizing: "border-box", border: `7px dashed ${ink}`, borderRadius: 18, opacity: s * 0.75, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: display, fontWeight: 700, fontSize: 110, color: ink }}>?</div>
            );
          })}
      {MOIS.map((nom, i) => {
        const nouveau = i > 9;
        if (nouveau && il.ajoute === undefined && !il.moderne && il.decale === undefined) return null;
        const at = nouveau && il.ajoute !== undefined ? il.ajoute + (i - 10) * 14 : il.at + (il.moderne ? (i + 2) % 12 : i) * il.every;
        if (frame < at) return null;
        const s = spring({ frame: frame - at, fps, config: { damping: 15, mass: 0.6 } });
        const a = place(i);
        const b = place((i + 2) % 12);
        const x = a.x + (b.x - a.x) * passe;
        const y = a.y + (b.y - a.y) * passe - (nouveau ? Math.sin(passe * Math.PI) * 60 : 0);
        const numero = passe > 0.5 ? ((i + 2) % 12) + 1 : i + 1;
        const k = i - 6;
        const vu = il.latin && k >= 0 && k < 4 ? monte(frame, il.latin[k], 7) : 0;
        const fort = vu > 0.3 || (nouveau && !il.moderne);
        return (
          <div key={nom} style={{ position: "absolute", left: x, top: y + (1 - s) * 260, width: L, height: H, borderRadius: 18, backgroundColor: fort ? theme.accent : PAPIER, color: fort ? "#fff" : NOIR, opacity: Math.min(1, s * 1.8), transform: `rotate(${((i * 37) % 5) - 2}deg) scale(${1 + 0.06 * Math.sin(vu * Math.PI)})`, boxShadow: "0 14px 28px rgba(0,0,0,.32)", zIndex: nouveau ? 3 : 1 }}>
            <div style={{ position: "absolute", left: 22, top: 6, fontFamily: display, fontWeight: 800, fontSize: 84, lineHeight: 1.1, letterSpacing: -3 }}>{numero}</div>
            {vu > 0 ? <div style={{ position: "absolute", right: 18, top: 24, padding: "4px 16px 8px", borderRadius: 12, backgroundColor: NOIR, color: PAPIER, fontFamily: display, fontWeight: 700, fontSize: 44, transform: `scale(${vu})` }}>= {LATIN[k]}</div> : null}
            <div style={{ position: "absolute", left: 24, bottom: 18, fontFamily: display, fontWeight: 700, fontSize: 48 }}>{nom}</div>
          </div>
        );
      })}
      <Sfx at={il.at} name="page-turn" volume={0.5} />
      {(il.latin ?? []).map((t, i) => (
        <Sfx key={i} at={t} name="mouse-click" volume={0.55} />
      ))}
      {il.hiver === undefined ? null : <Sfx at={il.hiver} name="whoosh" volume={0.4} />}
      {il.ajoute === undefined ? null : <Sfx at={il.ajoute} name="page-turn" volume={0.6} />}
      {il.decale === undefined ? null : <Sfx at={il.decale} name="whoosh" volume={0.6} />}
    </AbsoluteFill>
  );
};

// Contour d'un cercueil momiforme de hauteur h, centré.
const momie = (h: number) => {
  const u = h / 100;
  const p = (x: number, y: number) => `${(x * u).toFixed(1)} ${(y * u).toFixed(1)}`;
  return `M${p(0, -50)} C${p(9, -50)} ${p(12, -43)} ${p(11, -34)} C${p(19, -32)} ${p(24, -26)} ${p(23, -14)} L${p(15, 36)} C${p(15, 46)} ${p(10, 50)} ${p(0, 50)} C${p(-10, 50)} ${p(-15, 46)} ${p(-15, 36)} L${p(-23, -14)} C${p(-24, -26)} ${p(-19, -32)} ${p(-11, -34)} C${p(-12, -43)} ${p(-9, -50)} ${p(0, -50)} Z`;
};

// Tombeau vu de dessus : quatre chapelles dorées, un sarcophage de pierre, trois cercueils.
const COFFRES: [number, number][] = [[620, 900], [544, 812], [472, 728], [404, 648]];
const Emboites: React.FC<Props<"emboites">> = ({ il, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nb = il.couches.filter((t) => frame >= t).length;
  const z = il.zoom ? interpolate(frame, [il.loin ?? 0, (il.loin ?? 0) + 30], [1, il.zoom], { ...clamp, easing: Easing.inOut(Easing.cubic) }) : 1;
  const pose = (i: number) => (il.couches[i] < 0 ? 1 : spring({ frame: frame - il.couches[i], fps, config: { damping: 14, mass: 0.6 } }));
  const eclat = monte(frame, il.couches[7] ?? 1e6, 16);
  return (
    <AbsoluteFill>
      <svg style={plein}>
        <defs>
          <radialGradient id="or-halo">
            <stop offset="0%" stopColor={OR} stopOpacity={0.85} />
            <stop offset="100%" stopColor={OR} stopOpacity={0} />
          </radialGradient>
          <linearGradient id="or-plein" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#FFE9A8" />
            <stop offset="45%" stopColor={OR} />
            <stop offset="100%" stopColor="#B07F1C" />
          </linearGradient>
        </defs>
        <g transform={`translate(540 ${il.cy}) scale(${z * (il.echelle ?? 1)})`}>
          {COFFRES.map(([w, h], i) =>
            frame < il.couches[i] ? null : (
              <g key={i} transform={`scale(${1.25 - 0.25 * pose(i)})`} opacity={Math.min(1, pose(i) * 1.6)}>
                <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={i % 2 ? "#2B2210" : "#1C170C"} stroke={OR} strokeWidth={11} />
                <rect x={-w / 2 + 14} y={-h / 2 + 14} width={w - 28} height={h - 28} fill="none" stroke={OR_SOMBRE} strokeWidth={8} strokeDasharray="10 9" />
                <path d={`M-26 ${h / 2 - 2} H26`} stroke={ink} strokeWidth={14} strokeLinecap="round" />
              </g>
            ),
          )}
          {frame < il.couches[4] ? null : (
            <g transform={`scale(${1.25 - 0.25 * pose(4)})`} opacity={Math.min(1, pose(4) * 1.6)}>
              <rect x={-168} y={-284} width={336} height={568} rx={8} fill="#8F8A7C" stroke="#D8D3C2" strokeWidth={9} />
              {[-1, 1].map((sx) => [-1, 1].map((sy) => <path key={`${sx}${sy}`} d={`M${sx * 160} ${sy * 276} Q${sx * 110} ${sy * 262} ${sx * 100} ${sy * 190}`} stroke="#5E5A4F" strokeWidth={8} fill="none" />))}
            </g>
          )}
          {[520, 430, 340].map((h, j) => {
            const i = 5 + j;
            if (frame < il.couches[i]) return null;
            const s = pose(i);
            const dernier = j === 2;
            return (
              <g key={i} transform={`scale(${1.3 - 0.3 * s})`} opacity={Math.min(1, s * 1.6)}>
                {dernier ? <circle r={330} fill="url(#or-halo)" opacity={eclat * (0.85 + 0.15 * Math.sin(frame / 8))} /> : null}
                <path d={momie(h)} fill={dernier ? "url(#or-plein)" : j ? "#33507A" : "#4A3A18"} stroke={dernier ? "#FFF3C9" : OR} strokeWidth={8} strokeLinejoin="round" />
                {dernier ? (
                  <g stroke={OR_SOMBRE} strokeWidth={6} fill="none" strokeLinecap="round">
                    <ellipse cy={-126} rx={24} ry={30} />
                    <path d="M0 -96 V-66 M-50 -46 L34 -4 M50 -46 L-34 -4" />
                    {[24, 56, 88, 120].map((y) => (
                      <path key={y} d={`M${-46 + y * 0.12} ${y} H${46 - y * 0.12}`} />
                    ))}
                  </g>
                ) : null}
              </g>
            );
          })}
        </g>
      </svg>
      {il.compteur ? (
        <div style={{ position: "absolute", left: il.compteur[0], top: il.compteur[1], fontFamily: display, fontWeight: 800, fontSize: 190, letterSpacing: -6, lineHeight: 1, color: ink, fontVariantNumeric: "tabular-nums" }}>
          {nb}
          <span style={{ fontSize: 84, letterSpacing: 0, opacity: 0.6 }}> / 8</span>
        </div>
      ) : null}
      {il.couches.map((t, i) => (t < 0 ? null : <Sfx key={i} at={t} name={i === 7 ? "ding" : "mouse-click"} volume={i === 7 ? 0.5 : 0.55} />))}
    </AbsoluteFill>
  );
};

// Lingots d'or qui s'empilent.
const Lingots: React.FC<Props<"lingots">> = ({ il }) => {
  const frame = useCurrentFrame();
  const [w, h] = [232, 104];
  const rangs = [4, 3, 2];
  const pos = rangs.flatMap((n, r) => Array.from({ length: n }, (_, i) => ({ x: 540 + (i - (n - 1) / 2) * (w + 12), y: il.bas - r * (h + 8) })));
  return (
    <AbsoluteFill>
      <svg style={plein}>
        {pos.map((q, i) => {
          const at = il.at + i * il.every;
          if (frame < at) return null;
          const p = interpolate(frame, [at, at + 9], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
          const reflet = ((frame * 5 - i * 60) % 900) - 200;
          return (
            <g key={i} transform={`translate(${q.x} ${q.y - (1 - p) * 1100})`}>
              <clipPath id={`lingot${i}`}>
                <path d={`M${-w / 2} 0 L${-w / 2 + 26} ${-h} H${w / 2 - 26} L${w / 2} 0 Z`} />
              </clipPath>
              <path d={`M${-w / 2} 0 L${-w / 2 + 26} ${-h} H${w / 2 - 26} L${w / 2} 0 Z`} fill={OR} stroke="#5E4410" strokeWidth={7} strokeLinejoin="round" />
              <g clipPath={`url(#lingot${i})`}>
                <rect x={-w / 2} y={-h} width={w} height={22} fill="#FFE9A8" opacity={0.75} />
                <path d={`M${reflet - 60} 10 L${reflet} ${-h - 10} h40 L${reflet - 20} 10 Z`} fill="#fff" opacity={0.45} />
              </g>
              <text y={-24} textAnchor="middle" fontFamily={body} fontWeight={800} fontSize={34} fill="#5E4410">12,5 kg</text>
            </g>
          );
        })}
      </svg>
      {pos.map((_, i) => (
        <Sfx key={i} at={il.at + i * il.every + 8} name="mouse-click" volume={0.5} />
      ))}
    </AbsoluteFill>
  );
};

// Carte : une armée part d'une ville et avance en pointillé vers une autre.
const Envoi: React.FC<Props<"envoi">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [W, H] = [960, il.hauteur];
  const projection = useMemo(() => geoAzimuthalEquidistant().rotate([-il.centre[0], -il.centre[1]]).scale(il.zoom * (180 / Math.PI)).translate([W / 2, H / 2]), [il.centre, il.zoom, H, W]);
  const fond = useMemo(() => geoPath(projection)(land50 as unknown as FeatureCollection) ?? "", [projection]);
  const s = spring({ frame, fps, config: { damping: 15, mass: 0.7 } });
  const [ax, ay] = projection(il.de.lieu) ?? [0, 0];
  const [bx, by] = projection(il.vers.lieu) ?? [0, 0];
  const p = interpolate(frame, [il.at, il.at + il.dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const [cx, cy] = [(ax + bx) / 2, Math.min(ay, by) - 120];
  const pt = (t: number) => [(1 - t) ** 2 * ax + 2 * t * (1 - t) * cx + t * t * bx, (1 - t) ** 2 * ay + 2 * t * (1 - t) * cy + t * t * by];
  const n = Math.floor(p * 26);
  const [mx, my] = pt(p);
  const choc = monte(frame, il.at + il.dur - 2, 10);
  const nom = (x: number, y: number, t: string, o: number, ancre: "start" | "middle" | "end") => (
    <text x={x} y={y} textAnchor={ancre} fontFamily={display} fontWeight={700} fontSize={56} fill={NOIR} opacity={o} stroke={PAPIER} strokeWidth={12} paintOrder="stroke">{t}</text>
  );
  return (
    <div style={{ position: "absolute", left: 60, top: il.top, width: W, height: H, transform: `translateY(${(1 - s) * 1400}px) rotate(${-1.5 + (1 - s) * 7}deg)`, backgroundColor: "#D9D4BC", overflow: "hidden", borderRadius: 8, boxShadow: "0 20px 44px rgba(0,0,0,.45)" }}>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, transform: `scale(${1 + frame * 0.0004})` }}>
        <path d={fond} fill={PAPIER} stroke={NOIR} strokeWidth={3} strokeLinejoin="round" />
        {Array.from({ length: n }, (_, i) => {
          const [x, y] = pt(i / 26);
          return <circle key={i} cx={x} cy={y} r={7} fill={theme.accent} />;
        })}
        <circle cx={ax} cy={ay} r={17} fill={NOIR} />
        <circle cx={bx} cy={by} r={20 + choc * 40} fill="none" stroke={theme.accent} strokeWidth={10} opacity={monte(frame, il.at - 10, 8)} />
        <circle cx={bx} cy={by} r={16} fill={theme.accent} opacity={monte(frame, il.at - 10, 8)} />
        {p > 0 ? (
          <g transform={`translate(${mx} ${my - 8})`}>
            {il.icone === "malle" ? (
              <>
                <path d="M-26 -34 V-56 H26 V-34" fill="none" stroke={NOIR} strokeWidth={10} strokeLinejoin="round" />
                <rect x={-62} y={-36} width={124} height={80} rx={10} fill={theme.accent} stroke={NOIR} strokeWidth={7} />
                <path d="M-34 -34 V42 M34 -34 V42" stroke={PAPIER} strokeWidth={8} />
              </>
            ) : (
              <>
                <rect x={-32} y={-52} width={64} height={104} rx={12} fill={theme.accent} stroke={NOIR} strokeWidth={7} />
                <circle r={13} fill={PAPIER} stroke={NOIR} strokeWidth={5} />
                <path d="M0 -40 V-20 M0 20 V40 M-22 -40 L-10 -26 M22 -40 L10 -26 M-22 40 L-10 26 M22 40 L10 26" stroke={PAPIER} strokeWidth={5} strokeLinecap="round" />
              </>
            )}
          </g>
        ) : null}
        {nom(ax, ay + 72, il.de.nom, monte(frame, 8, 8), "middle")}
        {nom(bx, by + 90, il.vers.nom, monte(frame, il.at - 10, 8), "middle")}
      </svg>
      <Sfx at={0} name="page-turn" volume={0.55} />
      <Sfx at={il.at} name="whoosh" volume={0.45} />
      <Sfx at={il.at + il.dur} name="mouse-click" volume={0.6} />
    </div>
  );
};

export const AntiqueIllusView: React.FC<{ il: AntiqueIllus; theme: Theme; ink: string }> = ({ il, theme, ink }) => {
  switch (il.kind) {
    case "annee":
      return <AnneeMois il={il} theme={theme} ink={ink} />;
    case "emboites":
      return <Emboites il={il} theme={theme} ink={ink} />;
    case "lingots":
      return <Lingots il={il} theme={theme} ink={ink} />;
    case "envoi":
      return <Envoi il={il} theme={theme} ink={ink} />;
  }
};
