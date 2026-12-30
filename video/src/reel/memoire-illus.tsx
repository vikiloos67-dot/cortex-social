import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "./collage";
import { body, display, Theme } from "./theme";
import { MemoireIllus } from "./types";

// Palais de mémoire : liste qui s'oublie, banquet qui s'effondre, places retrouvées,
// maison où l'on range ses souvenirs, mots retenus.
type Props<K extends MemoireIllus["kind"]> = { il: Extract<MemoireIllus, { kind: K }>; theme: Theme; ink: string };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PAPIER = "#FFFCE1";
const NOIR = "#171717";
const PIERRE = "#D8D2BF";
const D = "palais-memoire/cut";
const plein: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" };
const monte = (frame: number, at: number, dur: number) => interpolate(frame, [at, at + dur], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });

const COURSES = ["Pain", "Lait", "Poisson", "Œufs", "Pommes", "Café", "Savon", "Citron"];

// Liste sur papier : les lignes se cochent, ou s'effacent à partir de `oubli`.
const Liste: React.FC<Props<"liste">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pose = spring({ frame: frame - il.at, fps, config: { damping: 15, mass: 0.7 } });
  const part = il.fin === undefined ? 0 : monte(frame, il.fin, 14);
  if (part >= 1 || frame < il.at) return null;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 220, top: il.top, width: 640, height: 830, backgroundColor: PAPIER, boxShadow: "0 26px 60px rgba(0,0,0,.4)", transform: `translate(${part * -1200}px, ${(1 - pose) * 1300}px) rotate(${-2 + (1 - pose) * 12}deg)`, padding: "44px 60px", boxSizing: "border-box" }}>
        {COURSES.map((c, i) => {
          const t = il.at + 8 + i * il.every;
          const coche = il.oubli === undefined ? monte(frame, t, 7) : 0;
          const efface = il.oubli === undefined ? 0 : monte(frame, il.oubli + ((i * 5) % 8) * 5, 9);
          return (
            <div key={c} style={{ display: "flex", alignItems: "center", height: 92, borderBottom: "3px solid rgba(0,0,0,.12)", fontFamily: display, fontWeight: 700, fontSize: 58, color: NOIR }}>
              <svg width={78} height={60} style={{ overflow: "visible" }}>
                <rect x={3} y={6} width={46} height={46} rx={8} fill="none" stroke={NOIR} strokeWidth={5} />
                {coche > 0 ? <path d="M10 28 L24 44 L58 0" fill="none" stroke={theme.accent} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - coche} /> : null}
              </svg>
              <span style={{ opacity: 1 - efface, filter: `blur(${efface * 14}px)`, transform: `translateX(${efface * 60}px)` }}>{c}</span>
            </div>
          );
        })}
      </div>
      <Sfx at={il.at} name="page-turn" volume={0.5} />
      {il.oubli === undefined ? COURSES.map((c, i) => <Sfx key={c} at={il.at + 8 + i * il.every} name="mouse-click" volume={0.35} />) : <Sfx at={il.oubli} name="whoosh" volume={0.4} />}
    </AbsoluteFill>
  );
};

// Salle à colonnes et convives ; à `toit`, tout s'écroule.
const Banquet: React.FC<Props<"banquet">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pose = spring({ frame, fps, config: { damping: 16, mass: 0.8 } });
  const c = interpolate(frame, [il.toit, il.toit + 13], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const secousse = frame > il.toit + 12 && frame < il.toit + 30 ? Math.sin(frame * 2.6) * 11 * (1 - (frame - il.toit - 12) / 18) : 0;
  const sort = interpolate(frame, [6, 50], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const Convive: React.FC<{ x: number; y: number; coul: string; bob?: number }> = ({ x, y, coul, bob = 0 }) => (
    <g transform={`translate(${x} ${y + bob})`}>
      <path d="M-46 96 C-46 34 -30 22 0 22 C30 22 46 34 46 96 Z" fill={coul} stroke={NOIR} strokeWidth={6} />
      <circle r={27} fill="#E9C6A0" stroke={NOIR} strokeWidth={6} />
      <path d="M-26 -8 C-22 -34 22 -34 26 -8" fill="none" stroke="#5B8C3A" strokeWidth={9} strokeLinecap="round" />
    </g>
  );
  return (
    <AbsoluteFill style={{ transform: `translate(${secousse}px, ${secousse * 0.6}px) scale(${0.6 + 0.4 * pose})`, transformOrigin: `540px ${il.top + 500}px` }}>
      <svg style={plein}>
        <g transform={`translate(0 ${il.top})`}>
          <rect x={90} y={770} width={760} height={44} fill={PIERRE} stroke={NOIR} strokeWidth={7} />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(0 ${c * 70})`} opacity={1 - c * 0.2}>
              <Convive x={205 + i * 132} y={560} coul={[theme.accent, "#C9A24B", "#6F7F8F", "#B5533C", theme.accent][i]} bob={c > 0 ? 0 : Math.sin(frame / 6 + i * 1.7) * 7} />
            </g>
          ))}
          <rect x={150} y={640} width={640} height={34} fill="#8A5A34" stroke={NOIR} strokeWidth={6} transform={`rotate(${c * 5} 470 650)`} />
          <path d="M220 674 V770 M720 674 V770" stroke={NOIR} strokeWidth={14} />
          {[130, 340, 600, 810].map((x, i) => (
            <g key={x} transform={`rotate(${c * [-24, 17, -15, 26][i]} ${x} 770)`}>
              <rect x={x - 30} y={270} width={60} height={500} fill={PIERRE} stroke={NOIR} strokeWidth={7} />
              <path d={`M${x - 10} 280 V760 M${x + 10} 280 V760`} stroke={NOIR} strokeWidth={3} opacity={0.4} />
              <rect x={x - 44} y={250} width={88} height={26} fill={PIERRE} stroke={NOIR} strokeWidth={7} />
            </g>
          ))}
          <g transform={`translate(0 ${c * 395}) rotate(${c * -7} 470 200)`}>
            <path d="M60 180 L470 20 L880 180 Z" fill={theme.soft} stroke={NOIR} strokeWidth={8} strokeLinejoin="round" />
            <rect x={50} y={180} width={840} height={70} fill={PIERRE} stroke={NOIR} strokeWidth={8} />
            {c > 0 ? <path d="M300 88 L350 150 L320 180 L372 250 M610 76 L570 150 L620 250" fill="none" stroke={NOIR} strokeWidth={8} strokeDasharray="1 1" pathLength={1} strokeDashoffset={1 - Math.min(1, c * 2)} /> : null}
          </g>
          {Array.from({ length: 16 }, (_, i) => {
            const t = Math.max(0, frame - il.toit - 11);
            if (t <= 0) return null;
            const p = Math.min(1, t / 34);
            return <circle key={i} cx={110 + i * 50 + (random(`p${i}`) - 0.5) * 160 * p} cy={760 - random(`q${i}`) * 330 * p} r={(40 + random(`r${i}`) * 80) * (0.4 + p)} fill="#CFC8B4" opacity={0.7 * (1 - p * 0.72)} />;
          })}
          <g transform={`translate(${470 + sort * 490} ${650})`}>
            <Convive x={0} y={0} coul={PAPIER} bob={sort > 0 && sort < 1 ? -Math.abs(Math.sin(frame / 3)) * 14 : 0} />
          </g>
          <path d="M850 770 H1060" stroke={ink} strokeWidth={8} strokeLinecap="round" />
        </g>
      </svg>
      <Sfx at={il.toit + 10} name="shutter-old" volume={1} />
      <Sfx at={il.toit} name="whip" volume={0.7} />
    </AbsoluteFill>
  );
};

// Table vue de dessus : chaque place vide retrouve son nom.
const Places: React.FC<Props<"places">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cy = il.cy;
  const lieux = Array.from({ length: 10 }, (_, i) => {
    const haut = i < 5;
    return { x: 180 + (i % 5) * 180, y: cy + (haut ? -230 : 230) };
  });
  const voile = monte(frame, il.yeux, 14) * (1 - monte(frame, il.at - 6, 12));
  return (
    <AbsoluteFill>
      <svg style={plein}>
        <rect x={110} y={cy - 130} width={860} height={260} rx={34} fill="#8A5A34" stroke={ink} strokeWidth={8} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - monte(frame, 2, 18)} />
        {lieux.map((q, i) => (
          <ellipse key={i} cx={q.x} cy={cy + (i < 5 ? -70 : 70)} rx={44} ry={30} fill={PAPIER} opacity={monte(frame, 10 + i * 2, 8)} />
        ))}
        {lieux.map((q, i) => {
          const s = spring({ frame: frame - 6 - i * 4, fps, config: { damping: 13, mass: 0.5 } });
          const n = spring({ frame: frame - il.at - i * il.every, fps, config: { damping: 11, mass: 0.5 } });
          const trouve = frame >= il.at + i * il.every;
          return (
            <g key={i} transform={`translate(${q.x} ${q.y}) scale(${s * (trouve ? 0.8 + 0.2 * n : 1)})`}>
              <circle r={70} fill={trouve ? theme.accent : "#57534A"} stroke={ink} strokeWidth={7} />
              {trouve ? <path d="M-30 2 L-8 26 L34 -24" fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" /> : <text textAnchor="middle" y={26} fontFamily={display} fontWeight={800} fontSize={78} fill="#fff">?</text>}
            </g>
          );
        })}
      </svg>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 540px ${cy}px, rgba(0,0,0,.35), rgba(0,0,0,.92))`, opacity: voile * 0.75 }} />
      {lieux.map((_, i) => (
        <Sfx key={i} at={il.at + i * il.every} name="mouse-click" volume={0.45} />
      ))}
      <Sfx at={il.yeux} name="whoosh" volume={0.35} />
    </AbsoluteFill>
  );
};

// Maison en coupe : quatre lieux, quatre images à retenir. `visite` = images où l'on passe dans chaque pièce.
type Lieu = "porte" | "couloir" | "salon" | "chambre";
const CASES: Record<Lieu, [number, number]> = { porte: [0, 1], couloir: [1, 1], salon: [1, 0], chambre: [0, 0] };
const ORDRE: Lieu[] = ["porte", "couloir", "salon", "chambre"];
const Maison: React.FC<Props<"maison">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const debut = il.at ?? 0;
  if (frame < debut) return null;
  const deja = il.at !== undefined && il.at < 0;
  const pose = deja ? 1 : spring({ frame: frame - debut, fps, config: { damping: 16, mass: 0.8 } });
  const k = il.echelle ?? 1;
  const L = 440;
  const H = 390;
  const x0 = 540 - L;
  const y0 = 190;
  const objet = (l: Lieu) => {
    const at = il.objets?.[ORDRE.indexOf(l)];
    return at === null || at === undefined ? 0 : at <= 0 ? 1 : frame < at ? 0 : spring({ frame: frame - at, fps, config: { damping: 11, mass: 0.6 } });
  };
  const image = (src: string, x: number, y: number, h: number, s: number, bouge = 0): React.ReactNode =>
    s > 0 ? <Img src={staticFile(`${D}/${src}`)} style={{ position: "absolute", left: x, top: y, height: h, transform: `scale(${s}) rotate(${bouge}deg)`, transformOrigin: "50% 90%" }} /> : null;
  const actif = il.visite ? il.visite.filter((v) => frame >= v).length - 1 : -1;
  const place = (l: Lieu): [number, number] => [x0 + CASES[l][0] * L, y0 + CASES[l][1] * H];
  const centre = (l: Lieu) => [place(l)[0] + L / 2, place(l)[1] + H / 2];
  let px = 40;
  let py = y0 + H * 2 - 40;
  il.visite?.forEach((v, i) => {
    const p = interpolate(frame, [v - 8, v + 8], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
    const [cx, cy] = centre(ORDRE[i]);
    px += (cx - px) * p;
    py += (cy - 130 - py) * p;
  });
  const lait = objet("couloir");
  const [cxC, cyC] = place("couloir");
  const [xs, ys] = place("salon");
  const [xb, yb] = place("chambre");
  const [xp, yp] = place("porte");
  const flot = Array.from({ length: 23 }, (_, i) => `L${cxC + i * 20} ${cyC + H - 80 * Math.min(1, lait) + Math.sin(i * 0.9 + frame * 0.22) * 9}`).join(" ");
  return (
    <div style={{ position: "absolute", left: 0, top: il.top, width: 1080, height: 1000, transform: `scale(${k * (0.55 + 0.45 * pose)})`, transformOrigin: "540px 0" }}>
      <svg style={plein}>
        <path d={`M${x0 - 50} ${y0} L540 20 L${x0 + 2 * L + 50} ${y0} Z`} fill={theme.accent} stroke={ink} strokeWidth={9} strokeLinejoin="round" />
        {ORDRE.map((l, i) => {
          const [x, y] = place(l);
          return <rect key={l} x={x} y={y} width={L} height={H} fill={i === actif ? "#FFF1B8" : ["#F3E7D3", "#E4ECEF", "#EFE3EA", "#E3EBDD"][i]} stroke={ink === NOIR ? NOIR : "#3A3A36"} strokeWidth={9} />;
        })}
        {/* porte */}
        <rect x={xp + 60} y={yp + 110} width={130} height={H - 114} fill="#9B5B32" stroke={NOIR} strokeWidth={7} />
        <circle cx={xp + 168} cy={yp + 250} r={9} fill="#F2C94C" stroke={NOIR} strokeWidth={4} />
        {/* salon : canapé et télévision */}
        <path d={`M${xs + 170} ${ys + 230} h230 a24 24 0 0 1 24 24 v100 h-278 v-100 a24 24 0 0 1 24 -24 Z`} fill={theme.accent} stroke={NOIR} strokeWidth={7} />
        <rect x={xs + 146} y={ys + 300} width={278} height={56} rx={16} fill={theme.soft} stroke={NOIR} strokeWidth={7} />
        <rect x={xs + 24} y={ys + 210} width={74} height={104} rx={8} fill={NOIR} />
        <rect x={xs + 34} y={ys + 220} width={54} height={84} fill={["#7FD1F2", "#F7E08A", "#B7E3A8"][Math.floor(frame / 7) % 3]} />
        <path d={`M${xs + 60} ${ys + 314} V${ys + H - 6} M${xs + 34} ${ys + H - 8} H${xs + 90}`} stroke={NOIR} strokeWidth={9} />
        {/* couloir : lampe */}
        <path d={`M${cxC + 330} ${cyC} V${cyC + 60}`} stroke={NOIR} strokeWidth={6} />
        <path d={`M${cxC + 292} ${cyC + 96} L${cxC + 312} ${cyC + 58} h36 L${cxC + 368} ${cyC + 96} Z`} fill="#F2C94C" stroke={NOIR} strokeWidth={6} />
      </svg>
      <Img src={staticFile(`${D}/lit.png`)} style={{ position: "absolute", left: xb + 46, top: yb + 150, width: 350, filter: "contrast(1.1)" }} />
      {image("pain-c.png", xp + 150, yp + 125, 235, objet("porte"), Math.sin(frame / 9) * 2)}
      {image("laitiere.png", cxC + 250, cyC + 70, 316, lait)}
      {lait > 0 ? (
        <svg style={plein}>
          <path d={`M${cxC + 268} ${cyC + 245} C${cxC + 258} ${cyC + 290} ${cxC + 262} ${cyC + 320} ${cxC + 262} ${cyC + H - 60}`} stroke="#fff" strokeWidth={12 + Math.sin(frame / 3) * 2} fill="none" strokeLinecap="round" opacity={Math.min(1, lait)} />
          <path d={`M${cxC + 5} ${cyC + H - 5} ${flot} L${cxC + L - 5} ${cyC + H - 5} Z`} fill="#fff" stroke="#9FB4C0" strokeWidth={6} />
        </svg>
      ) : null}
      {image("poisson.png", xs + 128, ys + 204, 104, objet("salon"), Math.sin(frame / 7) * 4)}
      {image("oeufs.png", xb + 130, yb + 90, 170, objet("chambre"), Math.sin(frame / 8) * 3)}
      {objet("chambre") > 0
        ? [[40, 300], [330, 290], [90, 60], [340, 90], [20, 170]].map(([ox, oy], i) => {
            const at = (il.objets?.[3] ?? 0) + 4 + i * 4;
            const s = at <= 4 + i * 4 ? 1 : spring({ frame: frame - at, fps, config: { damping: 10, mass: 0.5 } });
            return <div key={i} style={{ position: "absolute", left: xb + ox, top: yb + oy, width: 54, height: 68, borderRadius: "50% 50% 48% 48% / 60% 60% 40% 40%", background: "radial-gradient(circle at 38% 34%, #fff, #E9E2D6)", border: `4px solid ${NOIR}`, transform: `scale(${s}) rotate(${i * 37 + Math.sin(frame / 8 + i) * 6}deg)` }} />;
          })
        : null}
      {il.visite ? (
        <svg style={plein}>
          <g transform={`translate(${px} ${py})`}>
            <circle r={44 + Math.sin(frame / 5) * 4} fill={theme.accent} opacity={0.28} />
            <circle r={24} fill={theme.accent} stroke="#fff" strokeWidth={7} />
          </g>
        </svg>
      ) : null}
      {il.numeros
        ? ORDRE.map((l, i) => {
            const [x, y] = place(l);
            return <div key={l} style={{ position: "absolute", left: x + 18, top: y + 16, width: 58, height: 58, borderRadius: "50%", backgroundColor: NOIR, color: "#fff", fontFamily: body, fontWeight: 800, fontSize: 36, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div>;
          })
        : null}
      {il.objets?.map((v, i) => (v === null || v <= 0 ? null : <Sfx key={i} at={v} name="whip" volume={0.45} />))}
    </div>
  );
};

// Soixante-douze mots : ceux qu'on retient après l'entraînement, puis le score d'avant.
const Mots: React.FC<Props<"mots">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n = Math.round(interpolate(frame, [il.at, il.at + il.dur], [0, 62], { ...clamp, easing: Easing.out(Easing.quad) }));
  const avant = Math.round(interpolate(frame, [il.avant, il.avant + 16], [0, 26], clamp));
  const [w, h] = [104, 74];
  const x0 = 540 - (8 * (w + 10) - 10) / 2;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: il.top - 210, textAlign: "center", fontFamily: display, fontWeight: 800, fontSize: 190, letterSpacing: -6, lineHeight: 1, color: ink, fontVariantNumeric: "tabular-nums" }}>
        {n}
        <span style={{ fontSize: 90, letterSpacing: -2, opacity: 0.7 }}>{"\u00A0"}mots sur 72</span>
      </div>
      {Array.from({ length: 72 }, (_, i) => {
        const s = spring({ frame: frame - (i % 12), fps, config: { damping: 15, mass: 0.5 } });
        const su = i < n;
        const vieux = i < avant;
        return (
          <div key={i} style={{ position: "absolute", left: x0 + (i % 8) * (w + 10), top: il.top + 20 + Math.floor(i / 8) * (h + 10), width: w, height: h, borderRadius: 12, backgroundColor: vieux ? PAPIER : su ? theme.accent : "transparent", border: `5px solid ${vieux ? PAPIER : su ? theme.accent : "rgba(255,255,255,.28)"}`, boxSizing: "border-box", transform: `scale(${s})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 34 + random(`m${i}`) * 34, height: 11, borderRadius: 6, backgroundColor: vieux ? NOIR : su ? "#fff" : "rgba(255,255,255,.28)" }} />
          </div>
        );
      })}
      <Sfx at={il.at} name="whoosh" volume={0.4} />
      <Sfx at={il.avant} name="switch" volume={0.5} />
    </AbsoluteFill>
  );
};

export const MemoireIllusView: React.FC<{ il: MemoireIllus; theme: Theme; ink: string }> = ({ il, theme, ink }) => {
  switch (il.kind) {
    case "liste":
      return <Liste il={il} theme={theme} ink={ink} />;
    case "banquet":
      return <Banquet il={il} theme={theme} ink={ink} />;
    case "places":
      return <Places il={il} theme={theme} ink={ink} />;
    case "maison":
      return <Maison il={il} theme={theme} ink={ink} />;
    case "mots":
      return <Mots il={il} theme={theme} ink={ink} />;
  }
};
