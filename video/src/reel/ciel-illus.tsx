import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "./collage";
import { roughPath } from "./hand";
import { body, display, Theme } from "./theme";
import { CielIllus } from "./types";

// Astronomie : galaxie enfermée dans un cercle, plaque photo annotée, étoile qui
// bat, étalons de lumière, échelle des distances, lettre déchirée, galaxies.
type Props<K extends CielIllus["kind"]> = { il: Extract<CielIllus, { kind: K }>; theme: Theme; ink: string };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PAPIER = "#FFFCE1";
const NOIR = "#171717";
const ENCRE = "#C81E1E";
const ETOILE = "#FFE9A8";
const plein: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" };
const monte = (frame: number, at: number, dur: number) => interpolate(frame, [at, at + dur], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });

const Halo: React.FC<{ id: string }> = ({ id }) => (
  <radialGradient id={id}>
    <stop offset="0%" stopColor="#fff" />
    <stop offset="14%" stopColor={ETOILE} stopOpacity={0.95} />
    <stop offset="42%" stopColor={ETOILE} stopOpacity={0.25} />
    <stop offset="100%" stopColor={ETOILE} stopOpacity={0} />
  </radialGradient>
);

// Une galaxie dans un cercle fermé ; à `sort`, le cercle éclate et d'autres galaxies apparaissent au loin.
const Univers: React.FC<Props<"univers">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sort = il.sort ?? 1e6;
  const p = il.sort === undefined ? 0 : interpolate(frame, [sort, sort + 26], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const r = il.r * (1 - 0.58 * p);
  const bord = monte(frame, il.at, 22);
  return (
    <AbsoluteFill>
      {il.sort === undefined
        ? null
        : Array.from({ length: 16 }, (_, i) => {
            const s = spring({ frame: frame - sort - 8 - i * 2, fps, config: { damping: 15, mass: 0.6 } });
            if (frame < sort + 8 + i * 2) return null;
            const a = i * 2.4;
            const d = 250 + ((i * 97) % 300);
            const t = 56 + random(`g${i}`) * 88;
            return (
              <div key={i} style={{ position: "absolute", left: il.cx + Math.cos(a) * d * 0.95 - t / 2, top: il.cy + Math.sin(a) * d - t / 2, width: t, height: t, borderRadius: "50%", overflow: "hidden", transform: `scale(${s}) rotate(${i * 47}deg) scaleY(${0.45 + random(`e${i}`) * 0.5})`, maskImage: "radial-gradient(closest-side, #000 45%, transparent)" }}>
                <Img src={staticFile(il.src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            );
          })}
      <div style={{ position: "absolute", left: il.cx - r, top: il.cy - r, width: r * 2, height: r * 2, transform: `rotate(${frame * 0.12}deg)`, maskImage: "radial-gradient(closest-side, #000 62%, transparent)" }}>
        <Img src={staticFile(il.src)} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} />
      </div>
      <svg style={plein}>
        <g opacity={1 - p} transform={`translate(${il.cx} ${il.cy}) scale(${1 + p * 0.7})`}>
          {Array.from({ length: 36 }, (_, i) => {
            if (i / 36 >= bord) return null;
            const a0 = (i / 36) * Math.PI * 2 - Math.PI / 2;
            const a1 = a0 + 0.115;
            const R = il.r + 34;
            return <path key={i} d={`M${Math.cos(a0) * R} ${Math.sin(a0) * R} A${R} ${R} 0 0 1 ${Math.cos(a1) * R} ${Math.sin(a1) * R}`} stroke={i % 2 ? ink : theme.soft} strokeWidth={12} strokeLinecap="round" fill="none" />;
          })}
        </g>
      </svg>
      <Sfx at={il.at} name="whoosh" volume={0.35} />
      {il.sort === undefined ? null : <Sfx at={sort} name="whip" volume={0.6} />}
    </AbsoluteFill>
  );
};

// Plaque de verre en négatif : cercle autour de l'étoile, « N » barré, puis « VAR! ».
const Plaque: React.FC<Props<"plaque">> = ({ il }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pose = spring({ frame: frame - (il.pose ?? 0), fps, config: { damping: 15, mass: 0.8 } });
  if (frame < (il.pose ?? 0)) return null;
  const W = il.largeur;
  const H = W * 1.26;
  const [ex, ey] = [W * 0.3, H * 0.3];
  const trait = (at: number, dur: number) => monte(frame, at, dur);
  const T = (d: string, at: number, dur: number, w = 11) => {
    const t = trait(at, dur);
    return t > 0 ? <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - t} stroke={ENCRE} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" /> : null;
  };
  const rond = roughPath(Array.from({ length: 14 }, (_, i) => [ex + Math.cos((i / 12.4) * Math.PI * 2) * 46, ey + Math.sin((i / 12.4) * Math.PI * 2) * 46]), "rond", 3);
  const k = W / 720;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: (il.x ?? 540) - W / 2, top: il.top, width: W, height: H, transform: `translateY(${(1 - pose) * -1500}px) rotate(${-2 + (1 - pose) * 10}deg)`, boxShadow: "0 26px 60px rgba(0,0,0,.5)", border: "14px solid #D9DBD6", boxSizing: "border-box", overflow: "hidden", backgroundColor: "#ccc" }}>
        <Img src={staticFile(il.src)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1 + frame * 0.00025})`, transformOrigin: "30% 30%" }} />
        <svg width={W} height={H} style={{ position: "absolute", left: -14, top: -14 }}>
          <circle cx={ex} cy={ey} r={9} fill={NOIR} />
          {T(rond, il.at, 14, 9)}
          <g transform={`translate(${ex + 76 * k} ${ey - 150 * k}) scale(${k})`}>
            {T("M0 100 L0 0 L62 100 L62 0", il.at + 12, 12)}
            {il.barre === undefined ? null : T("M-26 84 L94 14", il.barre, 8, 15)}
          </g>
          {il.variable === undefined ? null : (
            <g transform={`translate(${ex + 196 * k} ${ey - 148 * k}) scale(${0.95 * k})`}>
              {T("M0 0 L32 100 L66 0", il.variable, 8, 13)}
              {T("M84 100 L118 0 L152 100 M96 64 L140 64", il.variable + 7, 9, 13)}
              {T("M176 100 L176 0 C240 0 240 54 178 54 L228 100", il.variable + 15, 9, 13)}
              {T("M262 0 L258 66 M256 98 L257 99", il.variable + 24, 6, 15)}
            </g>
          )}
        </svg>
      </div>
      <Sfx at={(il.pose ?? 0) + 4} name="shutter-old" volume={0.6} />
      {il.barre === undefined ? null : <Sfx at={il.barre} name="whip" volume={0.45} />}
      {il.variable === undefined ? null : <Sfx at={il.variable + 24} name="mouse-click" volume={0.6} />}
    </AbsoluteFill>
  );
};

// Étoile qui bat, avec la courbe de son éclat jour après jour.
const Battement: React.FC<Props<"battement">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const W = 860;
  const cycles = 2;
  const p = interpolate(frame, [il.at, il.at + il.dur], [0, 1], clamp);
  const eclat = (t: number) => {
    const u = ((t * cycles) % 1 + 1) % 1;
    return u < 0.28 ? 0.5 - 0.5 * Math.cos((u / 0.28) * Math.PI) : 0.5 + 0.5 * Math.cos(((u - 0.28) / 0.72) * Math.PI);
  };
  const e = eclat(p);
  const n = Math.max(1, Math.round(p * 90));
  const pts = Array.from({ length: n + 1 }, (_, i) => `${(((i / n) * p) * W).toFixed(1)} ${(250 - eclat((i / n) * p) * 220).toFixed(1)}`);
  const jour = Math.min(31, Math.round(p * cycles * 31));
  return (
    <AbsoluteFill>
      <svg style={plein}>
        <defs>
          <Halo id="halo-etoile" />
        </defs>
        <circle cx={540} cy={il.top + 130} r={130 + e * 170} fill="url(#halo-etoile)" />
        <g transform={`translate(110 ${il.top + 400})`}>
          <path d={`M0 -10 V290 H${W}`} stroke={ink} strokeWidth={8} fill="none" strokeLinecap="round" />
          <path d={`M${pts.join(" L")}`} stroke={theme.soft === ink ? theme.accent : ink} strokeWidth={15} fill="none" strokeLinejoin="round" strokeLinecap="round" />
          <circle cx={p * W} cy={250 - e * 220} r={20} fill={ETOILE} stroke={NOIR} strokeWidth={6} />
          <g opacity={monte(frame, il.at + il.dur / 2, 8)}>
            <path d={`M${W * 0.14} 330 H${W * 0.64} M${W * 0.14} 312 V348 M${W * 0.64} 312 V348`} stroke={theme.soft} strokeWidth={9} strokeLinecap="round" />
          </g>
        </g>
      </svg>
      <div style={{ position: "absolute", left: 110 + W * 0.14, width: W * 0.5, top: il.top + 750, textAlign: "center", fontFamily: display, fontWeight: 800, fontSize: 82, color: ink, fontVariantNumeric: "tabular-nums", opacity: monte(frame, il.at + 4, 8) }}>
        {jour} jours
      </div>
      <Sfx at={il.at} name="ding" volume={0.25} />
      <Sfx at={il.at + il.dur / 2} name="ding" volume={0.3} />
    </AbsoluteFill>
  );
};

// Deux étoiles : la lente est puissante, la rapide faible ; puis la même étoile pâlit en s'éloignant.
const Etalons: React.FC<Props<"etalons">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const phase = monte(frame, il.loin, 14);
  const loin = interpolate(frame, [il.loin + 8, il.loin + 8 + il.dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const rang = (y: number, periode: number, max: number, nom: string, force: string, at: number) => {
    const b = 0.5 - 0.5 * Math.cos((frame / periode) * Math.PI * 2);
    return (
      <g transform={`translate(0 ${y})`} opacity={monte(frame, at, 10) * (1 - phase)}>
        <circle cx={290} r={max * (0.5 + 0.5 * b)} fill="url(#halo-etalon)" />
        <text x={520} y={-14} fontFamily={display} fontWeight={800} fontSize={74} fill={ink}>{nom}</text>
        <text x={520} y={140} fontFamily={display} fontWeight={700} fontSize={54} fill={theme.soft}>{force}</text>
        <path d={`M520 46 ${Array.from({ length: 90 }, (_, i) => `L${520 + i * 5} ${46 - 26 * Math.sin((i / 90) * Math.PI * 2 * (92 / periode))}`).join(" ")}`} fill="none" stroke={theme.soft} strokeWidth={9} strokeLinecap="round" />
      </g>
    );
  };
  const x = 250 + loin * 600;
  const y = il.top + 760 - loin * 560;
  return (
    <AbsoluteFill>
      <svg style={plein}>
        <defs>
          <Halo id="halo-etalon" />
        </defs>
        {rang(il.top + 200, 76, 250, "Lente", "Très puissante", il.at)}
        {rang(il.top + 600, 23, 110, "Rapide", "Moins puissante", il.at + 34)}
        <g opacity={phase}>
          <path d={`M250 ${il.top + 760} L${x} ${y}`} stroke={ink} strokeWidth={7} strokeDasharray="4 22" strokeLinecap="round" />
          <circle cx={250} cy={il.top + 760} r={240} fill="url(#halo-etalon)" opacity={0.95} />
          <circle cx={x} cy={y} r={240 - loin * 180} fill="url(#halo-etalon)" />
          <text x={300} y={il.top + 1010} textAnchor="middle" fontFamily={display} fontWeight={800} fontSize={60} fill={ink}>Vraie puissance</text>
          <text x={820} y={il.top + 330} textAnchor="middle" fontFamily={display} fontWeight={800} fontSize={60} fill={ink} opacity={monte(frame, il.loin + il.dur, 10)}>Éclat vu d'ici</text>
        </g>
      </svg>
      <Sfx at={il.loin} name="whoosh" volume={0.45} />
    </AbsoluteFill>
  );
};

// Échelle : la Voie lactée d'un côté, Andromède à sa distance, avec le compteur.
const Echelle: React.FC<Props<"echelle">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = interpolate(frame, [il.at, il.at + il.dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const x0 = 80;
  const x1 = 1000;
  const val = Math.round((p * 930) / 10) * 10;
  const y = il.top + 420;
  const voie = (x1 - x0) * (300 / 930);
  const arrive = spring({ frame: frame - il.at - il.dur + 6, fps, config: { damping: 14, mass: 0.7 } });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: il.top, textAlign: "center", fontFamily: display, fontWeight: 800, fontSize: 196, letterSpacing: -6, color: ink, fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>{val}{"\u00A0"}000</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: il.top + 196, textAlign: "center", fontFamily: display, fontWeight: 700, fontSize: 66, color: theme.soft }}>années-lumière</div>
      <svg style={plein}>
        <line x1={x0} x2={x0 + (x1 - x0) * p} y1={y} y2={y} stroke={theme.soft} strokeWidth={14} strokeLinecap="round" />
        {[x0, x0 + (x1 - x0) * p].map((x, i) => (
          <line key={i} x1={x} x2={x} y1={y - 34} y2={y + 34} stroke={theme.soft} strokeWidth={14} strokeLinecap="round" />
        ))}
        {[0, 1, 2].map((i) => {
          const s = monte(frame, il.compare + i * 11, 9);
          return s > 0 ? <rect key={i} x={x0 + i * (voie + 5)} y={y + 78} width={voie * s} height={74} rx={12} fill={i ? "none" : theme.accent} stroke={i ? ink : theme.accent} strokeWidth={7} strokeDasharray={i ? "16 14" : undefined} /> : null;
        })}
      </svg>
      <div style={{ position: "absolute", left: x0 - 10, top: y + 172, width: 420, fontFamily: body, fontWeight: 700, fontSize: 38, lineHeight: 1.15, color: ink, opacity: monte(frame, il.compare + 4, 8) }}>La Voie lactée selon Shapley</div>
      <div style={{ position: "absolute", left: 540 - 380, top: y + 290, width: 760, height: 360, borderRadius: 14, overflow: "hidden", border: `10px solid ${PAPIER}`, transform: `rotate(-2deg) scale(${Math.max(0, arrive)})` }}>
        <Img src={staticFile(il.src)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.05 + frame * 0.0006})` }} />
      </div>
      <Sfx at={il.at} name="whoosh" volume={0.45} />
      <Sfx at={il.at + il.dur} name="shutter-modern" volume={0.5} />
      <Sfx at={il.compare} name="mouse-click" volume={0.5} />
      <Sfx at={il.compare + 11} name="mouse-click" volume={0.5} />
      <Sfx at={il.compare + 22} name="mouse-click" volume={0.5} />
    </AbsoluteFill>
  );
};

// Lettre qui s'écrit, puis se déchire en deux.
const Lettre: React.FC<Props<"lettre">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pose = spring({ frame, fps, config: { damping: 15, mass: 0.8 } });
  const d = interpolate(frame, [il.dechire, il.dechire + 16], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const W = 760;
  const H = 560;
  const zig = Array.from({ length: 13 }, (_, i) => [W * 0.52 + (i % 2 ? 22 : -20) + (random(`z${i}`) - 0.5) * 18, (i / 12) * H]);
  const bord = zig.map((q) => `${q[0]}px ${q[1]}px`).join(", ");
  const total = il.lignes.join("").length;
  let lus = 0;
  const vus = interpolate(frame, [il.at, il.at + il.dur], [0, total], clamp);
  const lignes = il.lignes.map((l) => {
    const n = Math.max(0, Math.min(l.length, Math.floor(vus - lus)));
    lus += l.length;
    return l.slice(0, n);
  });
  const feuille = (
    <div style={{ position: "absolute", inset: 0, backgroundColor: PAPIER, padding: "56px 60px", boxSizing: "border-box" }}>
      <div style={{ fontFamily: body, fontWeight: 600, fontSize: 32, color: "#6b6756", marginBottom: 26 }}>{il.entete}</div>
      {lignes.map((l, i) => (
        <div key={i} style={{ fontFamily: display, fontStyle: "italic", fontWeight: 600, fontSize: 56, lineHeight: 1.28, height: 72, color: NOIR, whiteSpace: "nowrap" }}>{l}</div>
      ))}
      <div style={{ position: "absolute", left: 60, right: 60, bottom: 48, height: 6, borderRadius: 3, backgroundColor: theme.accent }} />
    </div>
  );
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 540 - W / 2, top: il.top, width: W, height: H, transform: `translateY(${(1 - pose) * -1200}px) rotate(${2 + (1 - pose) * -9}deg)` }}>
        <div style={{ position: "absolute", inset: 0, clipPath: `polygon(0 0, ${bord}, 0 100%)`, transform: `translate(${-70 * d}px, ${26 * d}px) rotate(${-7 * d}deg)`, transformOrigin: "20% 100%" }}>{feuille}</div>
        <div style={{ position: "absolute", inset: 0, clipPath: `polygon(100% 0, ${bord}, 100% 100%)`, transform: `translate(${70 * d}px, ${40 * d}px) rotate(${8 * d}deg)`, transformOrigin: "80% 100%" }}>{feuille}</div>
      </div>
      <Sfx at={0} name="page-turn" volume={0.55} />
      <Sfx at={il.dechire} name="page-turn" volume={0.9} />
      <Sfx at={il.dechire + 2} name="whip" volume={0.5} />
    </AbsoluteFill>
  );
};

export const CielIllusView: React.FC<{ il: CielIllus; theme: Theme; ink: string }> = ({ il, theme, ink }) => {
  switch (il.kind) {
    case "univers":
      return <Univers il={il} theme={theme} ink={ink} />;
    case "plaque":
      return <Plaque il={il} theme={theme} ink={ink} />;
    case "battement":
      return <Battement il={il} theme={theme} ink={ink} />;
    case "etalons":
      return <Etalons il={il} theme={theme} ink={ink} />;
    case "echelle":
      return <Echelle il={il} theme={theme} ink={ink} />;
    case "lettre":
      return <Lettre il={il} theme={theme} ink={ink} />;
  }
};
