import React, { useMemo } from "react";
import { geoMercator, geoPath } from "d3-geo";
import type { FeatureCollection } from "geojson";
import { Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import land50 from "../geo/land-50m.json";
import { Sfx } from "./collage";
import { display, Theme } from "./theme";
import { AccuseIllus } from "./types";

// « J'accuse… ! » : lettre recollée, trajet du bagne, vote des juges, titre remplacé, presse, France coupée en deux.
type Props<K extends AccuseIllus["kind"]> = { il: Extract<AccuseIllus, { kind: K }>; theme: Theme; ink: string };
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PAPIER = "#FFFCE1";
const NOIR = "#171717";
const MER = "#C9D3D4";
const va = (f: number, at: number, dur: number) => interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const ombre = "0 20px 44px rgba(0,0,0,.45)";
const texte = (px: number, py: number, t: string, o: number, taille: number, c = NOIR) => (
  <text x={px} y={py} textAnchor="middle" fontFamily={display} fontWeight={800} fontSize={taille} fill={c} opacity={o} stroke={PAPIER} strokeWidth={12} paintOrder="stroke">{t}</text>
);

// Morceau d'une image, posé de travers comme une coupure de presse.
const Coupure: React.FC<Props<"coupure">> = ({ il }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - il.at, fps, config: { damping: 14, mass: 0.7 } });
  if (frame < il.at) return null;
  const t = Math.max(0, frame - il.at);
  return (
    <div style={{ position: "absolute", left: il.x, top: il.top, width: il.largeur, height: il.largeur / il.ratio, overflow: "hidden", borderRadius: 6, border: `12px solid ${PAPIER}`, boxSizing: "border-box", boxShadow: ombre, transform: `translateY(${(1 - s) * 1200}px) rotate(${il.tourne + (1 - s) * 14}deg)` }}>
      <Img src={staticFile(il.src)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1)", transform: `scale(${1.02 + t * 0.0009})` }} />
      <Sfx at={il.at} name="page-turn" volume={0.55} />
    </div>
  );
};

// Six morceaux qui se recollent, puis une loupe qui suit l'écriture.
const COUPE: [number, number][][] = [
  [[0, 0], [46, 0], [52, 34], [0, 30]],
  [[46, 0], [100, 0], [100, 37], [52, 34]],
  [[0, 30], [52, 34], [47, 68], [0, 64]],
  [[52, 34], [100, 37], [100, 66], [47, 68]],
  [[0, 64], [47, 68], [53, 100], [0, 100]],
  [[47, 68], [100, 66], [100, 100], [53, 100]],
];
const Recolle: React.FC<Props<"recolle">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const H = il.hauteur;
  const W = H * il.ratio;
  const l = va(frame, il.loupe, 16);
  const marche = interpolate(frame, [il.loupe, il.loupe + 100], [0, 1], clamp);
  const r = 155;
  const z = 2.1;
  const px = W * (0.4 + 0.2 * marche);
  const py = H * (0.56 + 0.06 * Math.sin(marche * 5));
  return (
    <div style={{ position: "absolute", left: il.x, top: il.top, width: W, height: H, transform: "rotate(-2deg)", filter: "drop-shadow(0 18px 26px rgba(0,0,0,.45))" }}>
      {COUPE.map((p, i) => {
        const e = va(frame, il.at + i * 5, 22);
        const a = (i / 6) * Math.PI * 2 + 0.6;
        const ecart = (1 - e) * 1;
        return (
          <div key={i} style={{ position: "absolute", inset: 0, transformOrigin: `${p[0][0] + 20}% ${p[0][1] + 16}%`, transform: `translate(${(i % 2 ? 1 : -1) * 110 * ecart + Math.cos(a + frame * 0.03) * 14 * ecart}px, ${(Math.floor(i / 2) - 1) * 90 * ecart}px) rotate(${(random(`r${i}`) - 0.5) * 50 * ecart}deg)` }}>
            <Img src={staticFile(il.src)} style={{ width: W, height: H, display: "block", filter: "grayscale(.75) contrast(1.15)", clipPath: `polygon(${p.map((q) => `${q[0]}% ${q[1]}%`).join(",")})` }} />
          </div>
        );
      })}
      {l > 0 ? (
        <div style={{ position: "absolute", left: px - r, top: py - r, width: r * 2, height: r * 2, transform: `scale(${l})` }}>
          <div style={{ position: "absolute", left: r * 1.66, top: r * 1.66, width: 150, height: 34, borderRadius: 17, backgroundColor: NOIR, transformOrigin: "0 50%", transform: "rotate(45deg)" }} />
          <div style={{ position: "absolute", inset: 0, borderRadius: "50%", overflow: "hidden", border: `14px solid ${theme.accent}`, boxSizing: "border-box", backgroundColor: PAPIER }}>
            <Img src={staticFile(il.src)} style={{ position: "absolute", left: r - 14 - px * z, top: r - 14 - py * z, width: W * z, height: H * z, maxWidth: "none", filter: "grayscale(.6) contrast(1.3)" }} />
          </div>
        </div>
      ) : null}
      <Sfx at={il.at} name="page-turn" volume={0.5} />
      <Sfx at={il.loupe} name="whoosh" volume={0.4} />
    </div>
  );
};

// De la France à l'île du Diable, au large de la Guyane.
const Bagne: React.FC<Props<"bagne">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [W, H] = [980, il.hauteur];
  const projection = useMemo(() => geoMercator().center([-25, 29]).scale(570).translate([W / 2, H / 2]), [H, W]);
  const fond = useMemo(() => geoPath(projection)(land50 as unknown as FeatureCollection) ?? "", [projection]);
  if (frame < il.at) return null;
  const s = spring({ frame: frame - il.at, fps, config: { damping: 15, mass: 0.7 } });
  const [ax, ay] = projection([-1.4, 46]) ?? [0, 0];
  const [bx, by] = projection([-52.6, 5.3]) ?? [0, 0];
  const t = va(frame, il.at + 14, il.dur);
  const [cx, cy] = [(ax + bx) / 2 - 90, (ay + by) / 2 - 120];
  const q = (u: number, a: number, c: number, b: number) => (1 - u) * (1 - u) * a + 2 * u * (1 - u) * c + u * u * b;
  const km = Math.round((7000 * t) / 100) * 100;
  return (
    <div style={{ position: "absolute", left: 50, top: il.top, width: W, height: H, overflow: "hidden", borderRadius: 8, backgroundColor: MER, boxShadow: ombre, transform: `translateY(${(1 - s) * 1200}px) rotate(${(1 - s) * 6}deg)` }}>
      <svg width={W} height={H}>
        <path d={fond} fill={PAPIER} stroke={NOIR} strokeWidth={3} />
        <path d={`M${ax} ${ay} Q${cx} ${cy} ${bx} ${by}`} fill="none" stroke={theme.accent} strokeWidth={11} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - t} />
        <circle cx={ax} cy={ay} r={15} fill={NOIR} />
        <circle cx={q(t, ax, cx, bx)} cy={q(t, ay, cy, by)} r={20} fill={NOIR} stroke={PAPIER} strokeWidth={6} />
        {t > 0.98 ? <circle cx={bx} cy={by} r={40 + Math.sin(frame * 0.2) * 8} fill="none" stroke={theme.accent} strokeWidth={8} /> : null}
        {texte(ax + 110, ay - 24, "France", 1, 46)}
        {texte(bx + 200, by + 20, "Île du Diable", va(frame, il.at + il.dur, 8), 46)}
        {texte(W / 2 + 90, H / 2 + 50, `${km.toLocaleString("fr-FR")} km`, va(frame, il.at + 16, 8), 76, NOIR)}
      </svg>
      <Sfx at={il.at} name="page-turn" volume={0.5} />
      <Sfx at={il.at + 14} name="whoosh" volume={0.45} />
    </div>
  );
};

// Sept officiers derrière une table : chacun lève le même carton.
const Juges: React.FC<Props<"juges">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clair = ink === NOIR || ink.toLowerCase().startsWith("#0") || ink.toLowerCase().startsWith("#1");
  const corps = clair ? NOIR : "#3A3A3A";
  return (
    <div style={{ position: "absolute", left: 0, top: il.top, width: 1080, height: 560 }}>
      <svg width={1080} height={560}>
        {new Array(7).fill(0).map((_, i) => {
          const e = spring({ frame: frame - il.entree - i * 3, fps, config: { damping: 14, mass: 0.6 } });
          const c = spring({ frame: frame - il.at - i * il.every, fps, config: { damping: 11, mass: 0.5 } });
          const x = 102 + i * 146;
          const souffle = Math.sin(frame * 0.09 + i * 1.3) * 5;
          return (
            <g key={i} transform={`translate(${x} ${(1 - e) * 500 + souffle})`}>
              <path d="M-62 440 V330 Q-62 268 0 262 Q62 268 62 330 V440 Z" fill={corps} />
              <path d="M0 274 V440" stroke={theme.accent} strokeWidth={5} strokeDasharray="4 22" strokeLinecap="round" />
              <circle cy={212} r={46} fill={PAPIER} stroke={NOIR} strokeWidth={6} />
              <circle cx={-16} cy={212} r={5} fill={NOIR} /><circle cx={16} cy={212} r={5} fill={NOIR} />
              <path d="M0 226 C-10 220 -26 224 -34 236 C-22 238 -8 238 0 232 C8 238 22 238 34 236 C26 224 10 220 0 226 Z" fill={NOIR} />
              <path d="M-48 196 L-42 134 H42 L48 196 Z" fill={corps} stroke={NOIR} strokeWidth={5} />
              <rect x={-54} y={186} width={108} height={13} rx={6} fill={NOIR} />
              <path d="M-43 168 H43" stroke={theme.accent} strokeWidth={9} />
              {c > 0.01 ? (
                <g transform={`translate(0 ${60 + (1 - c) * 330})`}>
                  <rect x={-7} y={40} width={14} height={60} fill={NOIR} />
                  <rect x={-66} y={-50} width={132} height={100} rx={8} fill={PAPIER} stroke={NOIR} strokeWidth={6} />
                  <text textAnchor="middle" y={-8} fontFamily={display} fontWeight={800} fontSize={30} fill={NOIR}>Non</text>
                  <text textAnchor="middle" y={26} fontFamily={display} fontWeight={800} fontSize={25} fill={NOIR}>coupable</text>
                </g>
              ) : null}
            </g>
          );
        })}
        <rect x={10} y={430} width={1060} height={110} rx={8} fill={theme.accent} stroke={NOIR} strokeWidth={6} />
        <path d="M10 466 H1070" stroke={NOIR} strokeWidth={4} opacity={0.5} />
      </svg>
      {new Array(7).fill(0).map((_, i) => <Sfx key={i} at={il.at + i * il.every} name="switch" volume={0.45} />)}
    </div>
  );
};

// La vraie manchette : le titre de Zola est barré, celui de Clemenceau vient se placer au-dessus.
const Manchette: React.FC<Props<"manchette">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [W, H] = [980, 424];
  const s = spring({ frame, fps, config: { damping: 15, mass: 0.7 } });
  const b = va(frame, il.barre, 16);
  const p = spring({ frame: frame - il.at, fps, config: { damping: 12, mass: 0.6 } });
  const img: React.CSSProperties = { position: "absolute", width: W, height: H, left: 0, top: 0, filter: "grayscale(1) contrast(1.1)", maxWidth: "none" };
  const [jx, jy, jw, jh] = [140, 180, 700, 92];
  const clignote = frame >= il.at ? 0 : 0.5 + 0.5 * Math.sin(frame * 0.22);
  return (
    <div style={{ position: "absolute", left: 50, top: il.top, width: W, height: H, borderRadius: 6, boxShadow: ombre, transform: `translateY(${(1 - s) * 1500}px) rotate(${(1 - s) * 6}deg) scale(${1 + frame * 0.0002})` }}>
      <Img src={staticFile(il.src)} style={img} />
      <div style={{ position: "absolute", left: jx, top: jy, width: jw, height: jh, backgroundColor: "#EDEDED", border: `6px dashed rgba(23,23,23,${0.2 + 0.5 * clignote})`, boxSizing: "border-box", borderRadius: 8 }} />
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <path d="M24 318 C260 290 520 336 956 300" fill="none" stroke={theme.accent} strokeWidth={17} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - b} opacity={b > 0 ? 1 - va(frame, il.at + 2, 10) : 0} />
      </svg>
      {frame >= il.at ? (
        <div style={{ position: "absolute", left: jx, top: jy, width: jw, height: jh, overflow: "hidden", transform: `translateY(${(1 - p) * -560}px) scale(${1 + (1 - p) * 0.5}) rotate(${(1 - p) * -8}deg)` }}>
          <Img src={staticFile(il.src)} style={{ ...img, left: -jx, top: -jy }} />
        </div>
      ) : null}
      <Sfx at={0} name="page-turn" volume={0.5} />
      <Sfx at={il.barre} name="whoosh" volume={0.5} />
      <Sfx at={il.at + 6} name="switch" volume={0.9} />
    </div>
  );
};

// Les cylindres tournent, six piles montent ; à `vente`, les exemplaires s'envolent.
const Rotative: React.FC<Props<"rotative">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [il.at, il.at + il.dur], [0, 1], clamp);
  const v = va(frame, il.vente, 50);
  const sol = 880;
  const xs = [110, 282, 454, 626, 798, 970];
  const roule = (cx: number, sens: number) => (
    <g transform={`translate(${cx} 92) rotate(${frame * 9 * sens})`}>
      <circle r={82} fill="#4A4A4A" stroke={NOIR} strokeWidth={8} />
      {[0, 60, 120].map((a) => <path key={a} d="M-74 0 H74" stroke={PAPIER} strokeWidth={6} opacity={0.6} transform={`rotate(${a})`} />)}
      <circle r={22} fill={theme.accent} stroke={NOIR} strokeWidth={6} />
    </g>
  );
  const page = (key: string, x: number, y: number, rot: number, l: number) => (
    <Img key={key} src={staticFile(il.src)} style={{ position: "absolute", left: x - l / 2, top: y - l * 0.7, width: l, height: l * 1.39, filter: "grayscale(1)", boxShadow: "0 8px 16px rgba(0,0,0,.4)", transform: `rotate(${rot}deg)` }} />
  );
  return (
    <div style={{ position: "absolute", left: 0, top: il.top, width: 1080, height: sol }}>
      <svg width={1080} height={sol} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {[200, 370, 540, 710, 880].map((c, i) => <React.Fragment key={c}>{roule(c, i % 2 ? -1 : 1)}</React.Fragment>)}
        {xs.map((x, i) => {
          const plein = (300 + 90 * random(`p${i}`)) * t * (1 - v);
          const n = Math.ceil(plein / 13);
          return new Array(n).fill(0).map((_, j) => <rect key={`${i}-${j}`} x={x - 74 + (random(`d${i}${j}`) - 0.5) * 12} y={sol - 14 - j * 13} width={148} height={11} rx={3} fill={j % 2 ? "#E9E5CC" : PAPIER} stroke={NOIR} strokeWidth={2} />);
        })}
        <path d={`M0 ${sol} H1080`} stroke={theme.accent} strokeWidth={10} />
      </svg>
      {new Array(Math.floor(il.dur / 3)).fill(0).map((_, i) => {
        const a = il.at + i * 3;
        const u = (frame - a) / 20;
        if (u < 0 || u > 1 || frame > il.at + il.dur + 8) return null;
        const k = (i * 5) % 6;
        const arrivee = sol - 60 - (300 + 90 * random(`p${k}`)) * t;
        return page(`c${i}`, 200 + (i % 5) * 170 + (xs[k] - 200 - (i % 5) * 170) * u, 150 + (arrivee - 150) * u * u, (random(`q${i}`) - 0.5) * 70 * (1 - u), 120);
      })}
      {new Array(30).fill(0).map((_, i) => {
        const u = (frame - il.vente - i * 1.3) / 34;
        if (u < 0 || u > 1) return null;
        const x = xs[i % 6];
        return page(`v${i}`, x + (random(`x${i}`) - 0.5) * 900 * u, sol - 220 - 1150 * u * (0.6 + random(`y${i}`) * 0.5), (random(`z${i}`) - 0.5) * 160 * u, 130 + 110 * u);
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 250, textAlign: "center" }}>
        <span style={{ fontFamily: display, fontWeight: 800, fontSize: 130, letterSpacing: "-0.03em", color: NOIR, backgroundColor: PAPIER, padding: "4px 34px", borderRadius: 14, border: `8px solid ${NOIR}`, fontVariantNumeric: "tabular-nums", opacity: va(frame, il.at, 8) }}>{t >= 1 ? "+ de " : ""}{(Math.round((200000 * t) / 1000) * 1000).toLocaleString("fr-FR")}</span>
      </div>
      <Sfx at={il.at} name="whoosh" volume={0.5} />
      <Sfx at={il.vente} name="page-turn" volume={0.7} />
    </div>
  );
};

// France de 1898 (sans l'Alsace-Moselle). Zola derrière les barreaux, puis à Londres, puis le pays se fend.
const FR: [number, number][] = [[2.4, 51.05], [1.8, 50.95], [1.55, 50.3], [0.9, 49.95], [0.2, 49.7], [0.1, 49.4], [-1.15, 49.35], [-1.3, 49.7], [-1.9, 49.7], [-1.6, 48.65], [-2.7, 48.55], [-3.5, 48.8], [-4.75, 48.4], [-4.3, 47.85], [-3.2, 47.7], [-2.5, 47.3], [-2.1, 46.9], [-1.2, 46.2], [-1.1, 45.6], [-1.25, 44.6], [-1.65, 43.4], [-0.5, 42.85], [0.7, 42.75], [1.7, 42.5], [3.15, 42.45], [3.05, 43.1], [4, 43.5], [4.8, 43.35], [5.9, 43.05], [6.7, 43.35], [7.5, 43.8], [6.95, 44.3], [6.95, 45.1], [7, 45.9], [6.1, 46.2], [6.1, 46.6], [7, 47.5], [7.1, 48.3], [6.6, 48.75], [6, 49.1], [5.8, 49.5], [4.85, 50], [4.15, 50.1], [3.2, 50.7]];
const FENTE: [number, number][] = [[2.35, 53.5], [2.5, 50.2], [1.7, 49.5], [2.7, 48.7], [1.9, 47.9], [2.9, 47.1], [2, 46.2], [3.1, 45.3], [2.2, 44.5], [3, 43.6], [2.5, 41]];
const Fracture: React.FC<Props<"fracture">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [W, H] = [980, il.hauteur];
  const s = spring({ frame, fps, config: { damping: 15, mass: 0.7 } });
  const projection = useMemo(() => geoMercator().center([1.5, 47.4]).scale(3250).translate([W / 2, H / 2]), [H, W]);
  const fond = useMemo(() => geoPath(projection)(land50 as unknown as FeatureCollection) ?? "", [projection]);
  const pr = (l: [number, number]) => projection(l) ?? [0, 0];
  const d = (l: [number, number][]) => l.map((q) => pr(q).join(" ")).join(" L");
  const fr = `M${d(FR)} Z`;
  const fente = `M${d(FENTE)}`;
  const [px, py] = pr([2.35, 48.85]);
  const [lx, ly] = pr([-0.6, 51.55]);
  const e = va(frame, il.exil, 24);
  const c = spring({ frame: frame - il.coupe, fps, config: { damping: 12, mass: 0.8 } });
  const bar = (i: number) => spring({ frame: frame - il.at - i * 3, fps, config: { damping: 13, mass: 0.5 } });
  const r = 122 - 30 * e;
  const [zx, zy] = [px + (lx - px) * e, py + 40 * (1 - e) + (ly - py) * e - Math.sin(e * Math.PI) * 60];
  const moitie = (cote: number) => (
    <g transform={`translate(${cote * 34 * c} ${cote * 12 * c}) rotate(${cote * 2.5 * c} ${W / 2} ${H})`}>
      <g clipPath={`url(#m${cote})`}>
        <path d={fr} fill={cote < 0 ? PAPIER : theme.accent} stroke={NOIR} strokeWidth={6} strokeLinejoin="round" />
        {cote > 0 ? <path d={fr} fill={PAPIER} opacity={1 - va(frame, il.coupe, 14)} stroke={NOIR} strokeWidth={6} /> : null}
      </g>
      {c > 0.02 ? <path d={fente} fill="none" stroke={NOIR} strokeWidth={7} strokeLinejoin="round" clipPath="url(#france)" /> : null}
    </g>
  );
  return (
    <div style={{ position: "absolute", left: 50, top: il.top, width: W, height: H, overflow: "hidden", borderRadius: 8, backgroundColor: MER, boxShadow: ombre, transform: `translateY(${(1 - s) * 1500}px) rotate(${(1 - s) * 6}deg)` }}>
      <svg width={W} height={H} style={{ transform: `scale(${1 + frame * 0.0003})` }}>
        <defs>
          <clipPath id="france"><path d={fr} /></clipPath>
          <clipPath id="m-1"><path d={`${fente} L-400 ${H + 400} L-400 -600 Z`} /></clipPath>
          <clipPath id="m1"><path d={`${fente} L${W + 400} ${H + 400} L${W + 400} -600 Z`} /></clipPath>
          <clipPath id="rond"><circle r={r} /></clipPath>
        </defs>
        <path d={fond} fill="#AEB6B4" />
        {c > 0.02 ? <path d={fr} fill={NOIR} /> : null}
        {c > 0.02 ? <>{moitie(-1)}{moitie(1)}</> : <path d={fr} fill={PAPIER} stroke={NOIR} strokeWidth={6} strokeLinejoin="round" />}
        {texte(...(pr([-0.1, 46.9]) as [number, number]), "Pour", va(frame, il.coupe + 8, 8), 74)}
        {texte(...(pr([4.9, 46.9]) as [number, number]), "Contre", va(frame, il.coupe + 14, 8), 74)}
        <path d={`M${px} ${py} Q${(px + lx) / 2 + 60} ${(py + ly) / 2 - 90} ${lx} ${ly}`} fill="none" stroke={theme.accent} strokeWidth={10} strokeDasharray="20 16" opacity={e > 0 && e < 1 ? 1 : 0.0} />
        <g transform={`translate(${zx} ${zy})`}>
          <circle r={r + 10} fill={PAPIER} stroke={NOIR} strokeWidth={5} />
          <g clipPath="url(#rond)">
            <image href={staticFile(il.src)} x={-r} y={-r} width={r * 2} height={r * 2} style={{ filter: "grayscale(1)" }} />
            {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-96 + i * 43} y={-r - (1 - bar(i)) * 320 - e * 420} width={17} height={r * 2} fill={NOIR} />)}
          </g>
        </g>
        {texte(lx - 190, ly + 20, "Londres", va(frame, il.exil + 16, 8), 50)}
      </svg>
      <Sfx at={il.at} name="switch" volume={0.7} />
      <Sfx at={il.exil} name="whoosh" volume={0.5} />
      <Sfx at={il.coupe} name="switch" volume={0.9} />
    </div>
  );
};

export const AccuseIllusView: React.FC<{ il: AccuseIllus; theme: Theme; ink: string }> = ({ il, theme, ink }) => {
  switch (il.kind) {
    case "coupure": return <Coupure il={il} theme={theme} ink={ink} />;
    case "recolle": return <Recolle il={il} theme={theme} ink={ink} />;
    case "bagne": return <Bagne il={il} theme={theme} ink={ink} />;
    case "juges": return <Juges il={il} theme={theme} ink={ink} />;
    case "manchette": return <Manchette il={il} theme={theme} ink={ink} />;
    case "rotative": return <Rotative il={il} theme={theme} ink={ink} />;
    case "fracture": return <Fracture il={il} theme={theme} ink={ink} />;
  }
};
