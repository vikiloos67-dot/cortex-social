import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "./collage";
import { display, Theme } from "./theme";
import { ChantierIllus } from "./types";

// Chantier d'un pont : filet de sécurité, jetée malmenée, prix en vies, gros temps.
type Props<K extends ChantierIllus["kind"]> = { il: Extract<ChantierIllus, { kind: K }>; theme: Theme; ink: string };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PAPIER = "#FFFCE1";
const NOIR = "#171717";
const ACIER = "#6F7673";
const JAUNE = "#F2B632";
const plein: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" };
const monte = (frame: number, at: number, dur: number) => interpolate(frame, [at, at + dur], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });

// Ouvrier en salopette, pieds en (0, 0).
const Ouvrier: React.FC<{ casque: number; bras?: number; ink: string }> = ({ casque, bras = 0, ink }) => (
  <g stroke={ink} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d="M-15 0 L0 -44 L15 0 M0 -44 V-92" />
    <path d={`M0 -84 L${-30} ${-58 - bras * 62} M0 -84 L30 ${-58 - bras * 62}`} />
    <circle cy={-114} r={17} fill={PAPIER} strokeWidth={7} />
    {casque > 0 ? <path d="M-28 -118 H28 M-21 -119 C-21 -146 21 -146 21 -119 Z" fill={JAUNE} strokeWidth={6} transform={`translate(0 ${(1 - casque) * -160})`} opacity={Math.min(1, casque * 2)} /> : null}
  </g>
);

// Tablier du pont vu de côté, filet tendu dessous, chutes amorties.
const PLACES = [540, 230, 850, 390, 700, 130, 950, 610, 310, 780, 470, 180, 900, 560, 260, 660, 420, 820, 350];
const Filet: React.FC<Props<"filet">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bas = il.top + il.ecart; // hauteur des attaches du filet
  const tendu = il.tendu === undefined ? 1 : spring({ frame: frame - il.tendu, fps, config: { damping: 11, mass: 0.8 } });
  const casse = il.rompt === undefined ? 0 : interpolate(frame, [il.rompt, il.rompt + 26], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const chutes = (il.chutes ?? []).map((t, i) => ({ t, x: PLACES[i % PLACES.length] }));
  // creux du filet : le poids de chaque homme, puis un rebond qui s'éteint
  const creux = (x: number) =>
    chutes.reduce((a, c) => {
      const d = frame - c.t - 13;
      if (d < 0) return a;
      return a + Math.exp(-(((x - c.x) / 130) ** 2)) * (16 + 74 * Math.exp(-d / 9) * Math.cos(d / 3.2));
    }, 0);
  const yFilet = (x: number) => bas + 150 * Math.sin((Math.PI * x) / 1080) * tendu + creux(x);
  const xs = Array.from({ length: 28 }, (_, i) => i * 40);
  const trou = (x: number) => casse > 0 && Math.abs(x - 560) < 190 * Math.min(1, casse * 2.5);
  const pend = (x: number) => casse * Math.max(0, 1 - Math.abs(Math.abs(x - 560) - 200) / 240) * 170;
  const yMaille = (x: number) => yFilet(x) + pend(x);
  const nappe = (dy: number) =>
    xs.reduce((d, x, i) => {
      return `${d}${i === 0 || trou(x) || trou(xs[i - 1]) ? "M" : "L"}${x} ${(yMaille(x) + dy).toFixed(1)}`;
    }, "");
  const nb = chutes.filter((c) => frame >= c.t + 13).length;
  const vis = il.tendu === undefined ? 1 : Math.min(1, tendu * 2) * (frame >= il.tendu ? 1 : 0);
  return (
    <AbsoluteFill>
      <svg style={plein}>
        <g opacity={vis}>
          {xs.filter((x) => x % 200 === 0).map((x) => (
            <path key={x} d={`M${x + 40} ${il.top + 104} V${yFilet(x + 40)}`} stroke={ACIER} strokeWidth={6} opacity={trou(x + 40) ? 0 : 1} />
          ))}
          {[0, 26, 52, 78].map((dy) => (
            <path key={dy} d={nappe(dy)} stroke={theme.accent} strokeWidth={dy ? 5 : 11} fill="none" strokeLinejoin="round" />
          ))}
          {xs.map((x) => (trou(x) || trou(x + 40) ? null : <path key={x} d={`M${x} ${yMaille(x)} L${x + 40} ${yMaille(x + 40) + 78} M${x + 40} ${yMaille(x + 40)} L${x} ${yMaille(x) + 78}`} stroke={theme.accent} strokeWidth={4} opacity={casse > 0 ? 1 - casse * 0.4 : 1} />))}
        </g>
        <rect x={-20} y={il.top} width={1120} height={30} fill={ACIER} stroke={NOIR} strokeWidth={6} />
        <rect x={-20} y={il.top + 88} width={1120} height={20} fill={ACIER} stroke={NOIR} strokeWidth={6} />
        {Array.from({ length: 10 }, (_, i) => (
          <path key={i} d={`M${i * 120 - 20} ${il.top + 88} L${i * 120 + 40} ${il.top + 32} L${i * 120 + 100} ${il.top + 88}`} stroke={ACIER} strokeWidth={13} fill="none" strokeLinejoin="round" />
        ))}
        {(il.equipe ?? []).map((x, i) => (
          <g key={x} transform={`translate(${x} ${il.top - 4 + Math.sin(frame / 11 + i * 2) * 3})`}>
            <Ouvrier ink={ink} bras={0.5 + 0.5 * Math.sin(frame / 7 + i * 1.7)} casque={il.casques === undefined ? 1 : frame < il.casques + i * 6 ? 0 : spring({ frame: frame - il.casques - i * 6, fps, config: { damping: 12, mass: 0.5 } })} />
          </g>
        ))}
        {chutes.map((c, i) => {
          if (frame < c.t) return null;
          const p = interpolate(frame, [c.t, c.t + 13], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
          const y = il.top + 130 + (yFilet(c.x) - il.top - 130) * p;
          return (
            <g key={i} transform={`translate(${c.x} ${y}) rotate(${p < 1 ? p * 200 : 0}) scale(.82)`}>
              <Ouvrier ink={ink} casque={1} bras={p < 1 ? 1 : 0.6 + 0.4 * Math.sin(frame / 5 + i)} />
            </g>
          );
        })}
        {il.rompt === undefined ? null : (
          <g transform={`translate(560 ${il.top + 130 + interpolate(frame, [il.rompt - 14, il.rompt, il.rompt + 34], [0, il.ecart - 60, 1500], clamp)}) rotate(${interpolate(frame, [il.rompt - 14, il.rompt + 34], [0, 34], clamp)})`}>
            {[-130, 0, 130].map((x) => <path key={x} d={`M${x} 0 V150`} stroke={NOIR} strokeWidth={22} />)}
            {[-130, 0, 130].map((x) => <path key={x} d={`M${x} 0 V150`} stroke="#B99A6E" strokeWidth={12} />)}
            {[0, 75, 150].map((y) => <rect key={y} x={-170} y={y - 12} width={340} height={24} fill="#B99A6E" stroke={NOIR} strokeWidth={6} />)}
          </g>
        )}
      </svg>
      {il.compteur ? (
        <div style={{ position: "absolute", left: il.compteur[0], top: il.compteur[1], fontFamily: display, fontWeight: 800, fontSize: 210, letterSpacing: -8, lineHeight: 1, color: ink, fontVariantNumeric: "tabular-nums" }}>{nb}</div>
      ) : null}
      {chutes.map((c, i) => (i % 2 ? null : <Sfx key={i} at={c.t + 12} name="mouse-click" volume={0.5} />))}
      {il.tendu === undefined ? null : <Sfx at={il.tendu} name="whoosh" volume={0.6} />}
      {il.casques === undefined ? null : <Sfx at={il.casques + 4} name="mouse-click" volume={0.6} />}
      {il.rompt === undefined ? null : <Sfx at={il.rompt} name="whip" volume={0.6} />}
    </AbsoluteFill>
  );
};

const houle = (y: number, amp: number, phase: number) =>
  `M-20 ${y} ${Array.from({ length: 19 }, (_, i) => `L${i * 60} ${(y + Math.sin(i * 0.9 + phase) * amp).toFixed(1)}`).join(" ")} V2000 H-20 Z`;

// Jetée de chantier vue de côté : un bateau la percute dans la brume, puis la tempête en emporte un bout.
const Jetee: React.FC<Props<"jetee">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const mer = il.top + 330;
  const [W, H] = [1080, il.hauteur];
  const x = interpolate(frame, [il.percute - 60, il.percute, il.percute + 26], [-420, 236, 190], clamp);
  const choc = frame - il.percute;
  const secousse = choc >= 0 ? Math.sin(choc * 1.4) * 14 * Math.exp(-choc / 7) : 0;
  const vague = interpolate(frame, [il.emporte - 8, il.emporte + 34], [-500, 1300], clamp);
  const gros = monte(frame, il.emporte - 20, 20);
  const brume = monte(frame, il.percute - 70, 24) * (1 - monte(frame, il.emporte - 24, 20));
  const depart = interpolate(frame, [il.emporte - 24, il.emporte - 4], [0, -700], clamp);
  return (
    <div style={{ position: "absolute", left: 0, top: il.top, width: W, height: H, overflow: "hidden", backgroundColor: "#C9D3D2" }}>
      <svg width={W} height={H} viewBox={`0 ${il.top} ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        <rect x={0} y={il.top} width={W} height={H} fill="#5E6E72" opacity={gros * 0.75} />
        <g transform={`translate(${x + depart} ${mer - 6 + Math.sin(frame / 9) * 6}) rotate(${secousse * 0.3})`} stroke={NOIR} strokeWidth={8} strokeLinejoin="round">
          <rect x={-60} y={-190} width={46} height={90} fill={theme.accent} />
          <rect x={-150} y={-112} width={210} height={56} fill={PAPIER} />
          <path d="M-280 -58 H262 L210 48 H-240 Z" fill="#2E3436" />
          {[0, 1, 2].map((i) => <circle key={i} cx={-37 - ((frame * 1.6 + i * 40) % 120)} cy={-210 - ((frame * 1.6 + i * 40) % 120) * 0.6} r={18 + ((frame * 1.6 + i * 40) % 120) * 0.2} fill="#9aa3a3" stroke="none" opacity={0.7} />)}
        </g>
        {Array.from({ length: 7 }, (_, i) => {
          const px = 500 + i * 100;
          const parti = i > 0 && i < 5 && vague > px ? frame - (il.emporte - 8 + ((px + 500) / 1800) * 42) : 0;
          return (
            <g key={i} transform={`translate(${parti * 7 + secousse * (1 - i / 8)} ${parti * parti * 0.35}) rotate(${parti * (i % 2 ? 3 : -2)} ${px} ${mer - 60})`} stroke={NOIR} strokeWidth={6}>
              <rect x={px - 11} y={mer - 100} width={22} height={420} fill="#8A6A3C" />
              <rect x={px - 52} y={mer - 122} width={106} height={26} fill="#B99A6E" />
              <path d={`M${px - 48} ${mer - 92} L${px + 48} ${mer + 40}`} stroke="#8A6A3C" strokeWidth={10} />
            </g>
          );
        })}
        {choc > 0 && choc < 16 ? Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${470 + Math.cos(i * 0.7) * (30 + choc * 7)} ${mer - 50 + Math.sin(i * 0.7) * (30 + choc * 7)} l${Math.cos(i * 0.7) * 46} ${Math.sin(i * 0.7) * 46}`} stroke={theme.accent} strokeWidth={12} strokeLinecap="round" />) : null}
        <path d={houle(mer + 24, 10 + gros * 26, frame / 9)} fill="#4F6E75" stroke={NOIR} strokeWidth={6} />
        <path d={houle(mer + 84, 14 + gros * 30, -frame / 11)} fill="#3B565C" stroke={NOIR} strokeWidth={6} />
        <path transform={`translate(${vague} ${mer + 90})`} d="M-420 200 C-300 -60 -140 -260 80 -270 C190 -270 230 -190 170 -140 C130 -190 60 -170 60 -90 C60 20 140 120 260 200 Z" fill="#EAF1EF" stroke={NOIR} strokeWidth={8} opacity={frame > il.emporte - 8 ? 1 : 0} />
        {gros > 0 ? Array.from({ length: 34 }, (_, i) => <path key={i} d={`M${(i * 137 + frame * 9) % 1200 - 60} ${il.top + ((i * 89 + frame * 26) % (H + 60)) - 40} l-16 46`} stroke="#fff" strokeWidth={5} opacity={gros * 0.55} />) : null}
        {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={((i * 390 + frame * (1.4 + i * 0.3)) % 1500) - 200} cy={il.top + 90 + i * 74} rx={360} ry={74} fill="#F4F6F5" opacity={brume * 0.62} />)}
      </svg>
      <div style={{ position: "absolute", inset: 0, borderTop: `10px solid ${PAPIER}`, borderBottom: `10px solid ${PAPIER}` }} />
      <Sfx at={il.percute} name="whip" volume={0.6} />
      <Sfx at={il.emporte} name="whoosh" volume={0.7} />
    </div>
  );
};

// Un million de dollars, un mort attendu : la grille se remplit de croix.
const Risque: React.FC<Props<"risque">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const seul = interpolate(frame, [il.reste - 12, il.reste], [1, 0], clamp);
  const nb = frame < il.reste ? 1 : Math.min(il.total, 1 + Math.floor((frame - il.reste) / il.every));
  const billet = (croix: number) => (
    <>
      <rect x={-62} y={-42} width={124} height={84} rx={10} fill={PAPIER} stroke={NOIR} strokeWidth={5} />
      <text y={14} textAnchor="middle" fontFamily={display} fontWeight={800} fontSize={40} fill={NOIR} opacity={1 - croix * 0.75}>1 M$</text>
      <path d="M-34 -34 L34 34 M34 -34 L-34 34" stroke={theme.accent} strokeWidth={15} strokeLinecap="round" opacity={croix} transform={`scale(${1.6 - 0.6 * croix})`} />
    </>
  );
  const grand = spring({ frame: frame - il.at, fps, config: { damping: 14, mass: 0.7 } });
  return (
    <AbsoluteFill>
      <svg style={plein}>
        {seul > 0 && frame >= il.at ? (
          <g transform={`translate(540 ${il.top + 330}) scale(${3.6 * grand * (0.3 + 0.7 * seul)})`} opacity={seul}>
            {billet(monte(frame, il.croix, 8))}
          </g>
        ) : null}
        {Array.from({ length: frame < il.reste - 4 ? 0 : il.total }, (_, i) => {
          const at = il.reste + i * il.every;
          const s = monte(frame, il.reste - 4 + (i % 7), 8);
          return (
            <g key={i} transform={`translate(${126 + (i % 7) * 138} ${il.top + 50 + Math.floor(i / 7) * 104}) scale(${s})`}>
              {billet(monte(frame, at, 5))}
            </g>
          );
        })}
      </svg>
      {frame < il.reste ? null : (
        <div style={{ position: "absolute", left: 0, right: 0, top: il.top + 560, textAlign: "center", fontFamily: display, fontWeight: 800, fontSize: 170, whiteSpace: "nowrap", letterSpacing: -6, lineHeight: 1, color: ink, fontVariantNumeric: "tabular-nums" }}>
          {nb} <span style={{ color: theme.accent }}>{nb > 1 ? "MORTS ?" : "MORT ?"}</span>
        </div>
      )}
      <Sfx at={il.at} name="page-turn" volume={0.55} />
      <Sfx at={il.croix} name="mouse-click" volume={0.7} />
      {[0, 8, 16, 24, 32].map((i) => <Sfx key={i} at={il.reste + i * il.every} name="mouse-click" volume={0.45} />)}
    </AbsoluteFill>
  );
};

// Gros temps posé sur une photo de mer : vagues, éclairs et pluie, puis brouillard.
const Tempete: React.FC<Props<"tempete">> = ({ il }) => {
  const frame = useCurrentFrame();
  const v = monte(frame, il.vagues, 16);
  const pluie = monte(frame, il.orage, 10) * (1 - monte(frame, il.brume + 4, 24) * 0.7);
  const b = monte(frame, il.brume, 36);
  const h = il.bas - il.top;
  const eclair = [0, 14].some((d) => frame >= il.orage + d && frame < il.orage + d + 5);
  return (
    <div style={{ position: "absolute", left: 0, top: il.top, width: 1080, height: h, overflow: "hidden" }}>
      <svg width={1080} height={h} style={{ position: "absolute", inset: 0 }}>
        <rect width={1080} height={h} fill="#0E1C22" opacity={pluie * 0.5} />
        {eclair ? <rect width={1080} height={h} fill="#fff" opacity={0.45} /> : null}
        {frame >= il.orage && frame < il.orage + 24 ? <path d="M770 0 L690 190 L760 200 L650 420 L720 250 L650 240 L720 0 Z" fill="#fff" stroke={NOIR} strokeWidth={5} opacity={1 - monte(frame, il.orage + 14, 10)} /> : null}
        {pluie > 0 ? Array.from({ length: 46 }, (_, i) => <path key={i} d={`M${((i * 137 + frame * 9) % 1200) - 60} ${((i * 89 + frame * 28) % (h + 80)) - 60} l-18 54`} stroke="#fff" strokeWidth={5} opacity={pluie * 0.6} />) : null}
        {[0, 1, 2].map((i) => <path key={i} transform={`translate(0 ${(1 - v) * 320})`} d={houle(h - 170 + i * 66, 26 - i * 3, (i % 2 ? -1 : 1) * (frame / (7 + i)))} fill={["#5D7F87", "#456169", "#2E454C"][i]} stroke={NOIR} strokeWidth={6} />)}
        {Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={((i * 290 + frame * (1.6 + (i % 3) * 0.5)) % 1700) - 300} cy={60 + i * (h / 7)} rx={430} ry={110} fill="#F1F4F3" opacity={b * 0.7} />)}
      </svg>
      <Sfx at={il.vagues} name="whoosh" volume={0.5} />
      <Sfx at={il.orage} name="whip" volume={0.6} />
      <Sfx at={il.brume} name="whoosh" volume={0.35} />
    </div>
  );
};

export const ChantierIllusView: React.FC<{ il: ChantierIllus; theme: Theme; ink: string }> = ({ il, theme, ink }) => {
  switch (il.kind) {
    case "filet":
      return <Filet il={il} theme={theme} ink={ink} />;
    case "jetee":
      return <Jetee il={il} theme={theme} ink={ink} />;
    case "risque":
      return <Risque il={il} theme={theme} ink={ink} />;
    case "tempete":
      return <Tempete il={il} theme={theme} ink={ink} />;
  }
};
