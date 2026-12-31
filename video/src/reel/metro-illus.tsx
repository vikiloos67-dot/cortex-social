import React from "react";
import { AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "./collage";
import { display, Theme } from "./theme";
import { MetroIllus } from "./types";

// Premier métro : la tranchée que l'on creuse puis recouvre, le train à vapeur sous la ville,
// le plan de la ligne avec ses voyageurs.
type Props<K extends MetroIllus["kind"]> = { il: Extract<MetroIllus, { kind: K }>; theme: Theme; ink: string };
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PAPIER = "#FFFCE1";
const NOIR = "#171717";
const TERRE = "#5B4A3C";
const TERRE2 = "#46382D";
const BRIQUE = "#A5563A";
const va = (f: number, at: number, dur: number) => interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const cadre = (top: number, H: number, s: number, tourne: number): React.CSSProperties => ({ position: "absolute", left: 40, top, width: 1000, height: H, overflow: "hidden", border: `12px solid ${PAPIER}`, boxSizing: "border-box", boxShadow: "0 24px 60px rgba(0,0,0,.45)", backgroundColor: "#CFCBB8", transform: `translateY(${(1 - s) * 1500}px) rotate(${(1 - s) * tourne}deg)` });

const Maison: React.FC<{ x: number; l: number; h: number; sol: number; i: number }> = ({ x, l, h, sol, i }) => (
  <g transform={`translate(${x} ${sol})`}>
    <rect y={-h} width={l} height={h} fill={i % 2 ? "#8C887B" : "#6F6C62"} stroke={NOIR} strokeWidth={4} />
    <path d={`M-6 ${-h} L${l / 2} ${-h - 44} L${l + 6} ${-h} Z`} fill="#3A3832" stroke={NOIR} strokeWidth={4} />
    <rect x={l * 0.7} y={-h - 72} width={24} height={52} fill="#3A3832" stroke={NOIR} strokeWidth={4} />
    {Array.from({ length: Math.floor((h - 60) / 62) * 3 }, (_, k) => (
      <rect key={k} x={l * 0.13 + (k % 3) * l * 0.28} y={-h + 22 + Math.floor(k / 3) * 62} width={l * 0.17} height={36} fill={random(`f${i}${k}`) > 0.45 ? "#F4D98B" : "#2B2A26"} />
    ))}
    <rect x={l * 0.4} y={-50} width={l * 0.2} height={50} fill="#2B2A26" />
  </g>
);

const Bouffee: React.FC<{ x: number; y: number; r: number; o: number; c: string }> = ({ x, y, r, o, c }) => (
  <g transform={`translate(${x} ${y})`} fill={c} opacity={o}>
    <circle r={r} />
    <circle cx={r * 0.8} cy={r * 0.2} r={r * 0.7} />
    <circle cx={-r * 0.8} cy={r * 0.25} r={r * 0.65} />
  </g>
);

// Coupe en travers de la rue : on creuse, on pose les rails, on ferme avec une voûte, la rue revient.
const Coupe: React.FC<Props<"coupe">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const H = il.hauteur;
  const s = spring({ frame, fps, config: { damping: 16, mass: 0.8 } });
  const sol = H * 0.42;
  const fond = H - 130;
  const c = va(frame, il.at, 46);
  const rails = va(frame, il.rails, 18);
  const v = va(frame, il.voute, 34);
  const f = va(frame, il.voute + 34, 18);
  const [g, d] = [250, 726];
  const y = sol + (fond - sol) * c;
  const n = 15;
  return (
    <AbsoluteFill>
      <div style={cadre(il.top, H, s, 6)}>
        <svg width={976} height={H} style={{ transform: `scale(${1 + frame * 0.0003})` }}>
          {[[-20, 118, 210], [104, 128, 262], [744, 126, 250], [876, 124, 200]].map(([x, l, h], i) => (
            <Maison key={i} x={x} l={l} h={h} sol={sol} i={i} />
          ))}
          <rect y={sol} width={976} height={H} fill={TERRE} />
          <path d={`M0 ${sol + 150} Q250 ${sol + 120} 488 ${sol + 160} T976 ${sol + 140} V${H} H0 Z`} fill={TERRE2} />
          {Array.from({ length: 46 }, (_, i) => (
            <ellipse key={i} cx={random(`x${i}`) * 976} cy={sol + 40 + random(`y${i}`) * (H - sol - 60)} rx={6 + random(`r${i}`) * 12} ry={5 + random(`q${i}`) * 5} fill="#7A6655" />
          ))}
          <rect y={sol - 10} width={976} height={20} fill="#9B978A" stroke={NOIR} strokeWidth={3} />
          {c > 0 ? (
            <>
              <rect x={g} y={sol - 14} width={d - g} height={y - sol + 14} fill="#1B1815" />
              {Array.from({ length: 5 }, (_, i) => (y > sol + 40 + i * 74 ? <path key={i} d={`M${g} ${sol + 30 + i * 74} H${g - 16} V${sol + 84 + i * 74} H${g} M${d} ${sol + 30 + i * 74} H${d + 16} V${sol + 84 + i * 74} H${d}`} fill="#C9A46B" stroke={NOIR} strokeWidth={3} /> : null))}
            </>
          ) : null}
          {c > 0 && c < 1
            ? [0, 1, 2, 3].map((i) => {
                const t = (frame * 0.05 + i / 4) % 1;
                return <circle key={i} cx={g + 70 + i * 110 + (i % 2 ? 1 : -1) * t * 90} cy={y - 10 - Math.sin(t * Math.PI) * 170} r={15 - i * 2} fill="#7A6655" stroke={NOIR} strokeWidth={3} />;
              })
            : null}
          {c > 0.02 && v < 0.05
            ? [0, 1, 2].map((i) => (
                <g key={i} transform={`translate(${g + 90 + i * 150} ${y})`} fill={PAPIER} stroke={NOIR} strokeWidth={3}>
                  <circle cy={-82} r={14} />
                  <path d="M-15 -66 h30 l6 40 h-10 v26 h-22 v-26 h-10 Z" />
                  <g transform={`translate(12 -50) rotate(${c < 1 ? -60 + Math.sin(frame * 0.5 + i) * 45 : 20})`}>
                    <path d="M0 0 H64 M52 -20 Q70 0 52 20" fill="none" strokeWidth={8} stroke={theme.accent} strokeLinecap="round" />
                  </g>
                </g>
              ))
            : null}
          {rails > 0 ? (
            <g transform={`translate(0 ${(1 - rails) * -260})`} opacity={rails}>
              {[g + 70, g + 256].map((x) => (
                <g key={x}>
                  <rect x={x - 14} y={fond - 20} width={164} height={20} fill="#8A6A44" stroke={NOIR} strokeWidth={3} />
                  <path d={`M${x + 16} ${fond - 20} v-20 M${x + 120} ${fond - 20} v-20`} stroke="#DAD6C6" strokeWidth={14} />
                </g>
              ))}
            </g>
          ) : null}
          {f > 0 ? <rect x={g} y={sol - 8} width={(d - g) * f} height={110} fill={TERRE} /> : null}
          {Array.from({ length: n }, (_, i) => {
            const k = Math.min(i, n - 1 - i) / ((n - 1) / 2);
            const o = interpolate(v, [k * 0.8, k * 0.8 + 0.2], [0, 1], clamp);
            const a = Math.PI + (i / (n - 1)) * Math.PI;
            const [rx, ry] = [(d - g) / 2 - 20, fond - sol - 130];
            return o > 0 ? (
              <g key={i} transform={`translate(${(g + d) / 2 + Math.cos(a) * rx} ${fond - 40 + Math.sin(a) * ry - (1 - o) * 120}) rotate(${(Math.atan2(Math.sin(a) * rx, Math.cos(a) * ry) * 180) / Math.PI + 90})`} opacity={o}>
                <rect x={-34} y={-24} width={68} height={48} fill={BRIQUE} stroke={PAPIER} strokeWidth={4} />
              </g>
            ) : null;
          })}
          {f > 0 ? <rect x={g} y={sol - 10} width={(d - g) * f} height={20} fill="#9B978A" stroke={NOIR} strokeWidth={3} /> : null}
        </svg>
      </div>
      <Sfx at={0} name="page-turn" volume={0.5} />
      <Sfx at={il.at} name="whoosh" volume={0.45} />
      <Sfx at={il.rails + 10} name="mouse-click" volume={0.7} />
      <Sfx at={il.voute + 30} name="switch" volume={0.6} />
    </AbsoluteFill>
  );
};

// Coupe en long : la ville dessus, le train à vapeur dessous. La fumée monte, puis reste au plafond.
const Souterrain: React.FC<Props<"souterrain">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const H = il.hauteur;
  const s = il.deja ? 1 : spring({ frame, fps, config: { damping: 16, mass: 0.8 } });
  const sol = H * 0.4;
  const [haut, bas] = [sol + 74, H - 70];
  const arrive = interpolate(frame, [il.at, il.at + il.dur], [1180, il.arret ?? 110], { ...clamp, easing: Easing.out(Easing.cubic) });
  const roule = arrive / 34;
  const fum = il.fumee === undefined ? 0 : interpolate(frame, [il.fumee, il.fumee + 60], [0, 1], clamp);
  const voit = [330, 610, 890, 1170];
  const fl = il.flacon === undefined ? 0 : spring({ frame: frame - il.flacon, fps, config: { damping: 11, mass: 0.7 } });
  return (
    <AbsoluteFill>
      <div style={cadre(il.top, H, s, -6)}>
        <svg width={976} height={H} style={{ transform: `scale(${1 + frame * 0.0003})` }}>
          {[[-30, 130, 200], [104, 150, 250], [258, 120, 190], [382, 160, 240], [546, 130, 205], [680, 150, 262], [834, 160, 215]].map(([x, l, h], i) => (
            <Maison key={i} x={x} l={l} h={Math.min(h, sol - 90)} sol={sol} i={i} />
          ))}
          {[0, 1, 2, 3, 4].map((i) => {
            const x = ((i * 260 + frame * (i % 2 ? 1.6 : 2.2)) % 1240) - 120;
            return (
              <g key={i} transform={`translate(${x} ${sol})`} fill={NOIR} stroke={PAPIER} strokeWidth={2}>
                <circle cy={-62} r={8} />
                <path d="M-11 -53 h22 l7 53 h-36 Z" />
              </g>
            );
          })}
          <rect y={sol} width={976} height={H} fill={TERRE} />
          <rect y={sol - 6} width={976} height={14} fill="#9B978A" stroke={NOIR} strokeWidth={3} />
          <rect y={haut - 30} width={976} height={34} fill={BRIQUE} />
          {Array.from({ length: 26 }, (_, i) => (
            <path key={i} d={`M${i * 40} ${haut - 30} v34`} stroke={PAPIER} strokeWidth={3} opacity={0.6} />
          ))}
          <rect y={haut} width={976} height={bas - haut} fill="#14120F" />
          {[90, 420, 750].map((x) => (
            <g key={x}>
              <circle cx={x} cy={haut + 40} r={54 + Math.sin(frame * 0.3 + x) * 4} fill="#F4C95B" opacity={0.16} />
              <circle cx={x} cy={haut + 40} r={9} fill="#F9E3A0" />
            </g>
          ))}
          <rect y={bas - 6} width={976} height={10} fill="#DAD6C6" />
          <rect y={bas + 4} width={976} height={80} fill={TERRE2} />
          <g transform={`translate(${arrive} ${bas - 8 + Math.sin(frame * 0.9) * (arrive > (il.arret ?? 110) + 3 ? 1.5 : 0)})`}>
            {voit.map((x, k) => (
              <g key={k} transform={`translate(${x} 0)`}>
                <path d="M-26 -34 H10" stroke="#777" strokeWidth={10} />
                <path d="M0 -168 Q126 -196 252 -168 V-32 H0 Z" fill={theme.accent} stroke={NOIR} strokeWidth={5} />
                {[0, 1, 2, 3].map((j) => (
                  <g key={j}>
                    <rect x={18 + j * 57} y={-144} width={44} height={56} rx={6} fill="#F9E3A0" stroke={NOIR} strokeWidth={4} />
                    <path d={`M${40 + j * 57 - 13} -88 v-10 a13 13 0 0 1 26 0 v10 Z M${40 + j * 57 - 9} -116 a9 9 0 1 1 18 0 a9 9 0 1 1 -18 0`} fill={NOIR} />
                  </g>
                ))}
                {[48, 204].map((cx) => (
                  <g key={cx} transform={`translate(${cx} -26) rotate(${-roule * 57})`}>
                    <circle r={26} fill="#2A2824" stroke="#DAD6C6" strokeWidth={6} />
                    <path d="M-22 0 H22 M0 -22 V22" stroke="#DAD6C6" strokeWidth={4} />
                  </g>
                ))}
              </g>
            ))}
            <path d="M34 -150 H250 V-40 H18 V-134 Z" fill="#2F3B36" stroke={PAPIER} strokeWidth={5} />
            <rect x={56} y={-222} width={36} height={76} fill="#1F2724" stroke={PAPIER} strokeWidth={5} />
            <path d="M46 -222 h56 l-8 -18 h-40 Z" fill="#C9A46B" stroke={PAPIER} strokeWidth={4} />
            <path d="M150 -150 q0 -40 26 -40 q26 0 26 40 Z" fill="#C9A46B" stroke={PAPIER} strokeWidth={5} />
            <path d="M232 -40 V-196 H312 V-40 Z" fill="#26302C" stroke={PAPIER} strokeWidth={5} />
            <circle cx={274} cy={-140} r={17} fill="#F9E3A0" />
            <circle cx={22} cy={-116} r={15} fill="#F9E3A0" />
            <path d={`M14 -124 L-150 -150 V-60 L14 -108 Z`} fill="#F9E3A0" opacity={0.22} />
            {[70, 160, 262].map((cx) => (
              <g key={cx} transform={`translate(${cx} -34) rotate(${-roule * 50})`}>
                <circle r={36} fill="#1B1B19" stroke={theme.accent} strokeWidth={8} />
                <path d="M-30 0 H30 M0 -30 V30 M-21 -21 L21 21 M21 -21 L-21 21" stroke={PAPIER} strokeWidth={4} />
              </g>
            ))}
          </g>
          {Array.from({ length: 13 }, (_, i) => {
            const t = (((frame - il.at) / 46 + i / 13) % 1 + 1) % 1;
            if (frame < il.at) return null;
            const y0 = bas - 250;
            return <Bouffee key={i} x={arrive + 74 + t * 380} y={Math.max(haut + 34, y0 - t * 130)} r={16 + t * 34} o={0.75 * (1 - t * 0.7)} c="#C9C5B6" />;
          })}
          {fum > 0
            ? Array.from({ length: 26 }, (_, i) => (
                <Bouffee key={i} x={random(`n${i}`) * 976 + Math.sin(frame * 0.03 + i) * 40} y={haut + 30 + random(`m${i}`) * (bas - haut - 50) * fum} r={(48 + random(`o${i}`) * 44) * fum} o={0.42 * fum} c={i % 3 ? "#8F8B7F" : "#B7B3A5"} />
              ))
            : null}
        </svg>
      </div>
      {fl > 0 ? (
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
          <g transform={`translate(770 ${il.top + H * 0.66}) scale(${fl * 1.25}) rotate(${8 + Math.sin(frame * 0.08) * 4})`}>
            <path d="M-30 -210 h60 v70 q74 26 74 92 v170 q0 26 -26 26 h-156 q-26 0 -26 -26 v-170 q0 -66 74 -92 Z" fill="#7A4A1E" stroke={PAPIER} strokeWidth={12} strokeLinejoin="round" />
            <rect x={-38} y={-262} width={76} height={62} rx={8} fill="#D9B98A" stroke={PAPIER} strokeWidth={10} />
            <rect x={-92} y={-52} width={184} height={150} fill={PAPIER} />
            <text textAnchor="middle" y={-4} fontFamily={display} fontWeight={800} fontSize={33} fill={NOIR}>MÉLANGE</text>
            <text textAnchor="middle" y={32} fontFamily={display} fontWeight={800} fontSize={33} fill={NOIR}>DU</text>
            <text textAnchor="middle" y={74} fontFamily={display} fontWeight={800} fontSize={39} fill={theme.accent}>MÉTRO</text>
          </g>
        </svg>
      ) : null}
      {il.deja ? null : <Sfx at={0} name="page-turn" volume={0.5} />}
      <Sfx at={il.at} name="whoosh" volume={0.6} />
      {il.flacon === undefined ? null : <Sfx at={il.flacon} name="mouse-click" volume={0.7} />}
    </AbsoluteFill>
  );
};

const GARES: [string, number, number][] = [["Paddington", 80, 330], ["Edgware Road", 210, 260], ["Baker Street", 350, 205], ["Portland Road", 490, 190], ["Gower Street", 610, 180], ["King's Cross", 740, 130], ["Farringdon", 890, 290]];

// Plan de la première ligne : sept gares, un train qui les relie, puis les voyageurs du premier jour.
const LigneMetro: React.FC<Props<"lignemetro">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 15, mass: 0.7 } });
  const p = interpolate(frame, [il.at, il.at + il.dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const pos = p * (GARES.length - 1);
  const k = Math.min(GARES.length - 2, Math.floor(pos));
  const [x, y] = [0, 1].map((a) => (GARES[k][a + 1] as number) + ((GARES[k + 1][a + 1] as number) - (GARES[k][a + 1] as number)) * (pos - k));
  const q = interpolate(frame, [il.foule, il.foule + 50], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const trace = GARES.slice(0, k + 1).map((g) => `${g[1]} ${g[2]}`).concat(`${x} ${y}`);
  return (
    <AbsoluteFill>
      <div style={{ ...cadre(il.top, 860, s, 5), backgroundColor: PAPIER }}>
        <svg width={976} height={860} style={{ transform: `scale(${1 + frame * 0.00025})` }}>
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d={`M${i * 90 - 20} 0 L${i * 90 + 60} 470 M0 ${i * 42} L976 ${i * 42 - 30}`} stroke="#DCD7BD" strokeWidth={7} />
          ))}
          <path d="M0 452 C180 470 300 400 470 440 S760 390 976 440" fill="none" stroke="#B9CBD3" strokeWidth={44} />
          <text x={410} y={446} fontFamily={display} fontWeight={600} fontSize={30} fill="#5E7884">Tamise</text>
          <path d={`M${GARES.map((g) => `${g[1]} ${g[2]}`).join(" L")}`} fill="none" stroke="#C9C4AC" strokeWidth={12} strokeDasharray="4 22" strokeLinecap="round" />
          <path d={`M${trace.join(" L")}`} fill="none" stroke={theme.accent} strokeWidth={22} strokeLinejoin="round" strokeLinecap="round" />
          {GARES.map(([nom, gx, gy], i) => {
            const o = i === 0 ? va(frame, il.at - 12, 8) : interpolate(pos, [i - 0.3, i], [0, 1], clamp);
            const dessous = i % 2 === 0;
            return (
              <g key={nom} opacity={o}>
                <circle cx={gx} cy={gy} r={17} fill={PAPIER} stroke={NOIR} strokeWidth={9} />
                <text x={i === 0 ? gx - 50 : i === 6 ? gx + 28 : gx + [0, -50, 50, -20, 40, 0][i]} y={dessous ? gy + 62 : gy - 38} textAnchor={i === 0 ? "start" : i === 6 ? "end" : "middle"} fontFamily={display} fontWeight={700} fontSize={36} fill={NOIR} stroke={PAPIER} strokeWidth={10} paintOrder="stroke">{nom}</text>
              </g>
            );
          })}
          {p > 0 ? (
            <g transform={`translate(${x} ${y})`}>
              <circle r={34 + Math.sin(frame * 0.25) * 4} fill={theme.accent} opacity={0.3} />
              <rect x={-34} y={-22} width={68} height={44} rx={10} fill={NOIR} stroke={PAPIER} strokeWidth={5} />
              <path d="M-20 -8 h12 M-4 -8 h12 M12 -8 h12" stroke="#F9E3A0" strokeWidth={12} />
            </g>
          ) : null}
          <rect y={505} width={976} height={360} fill={NOIR} />
          {Array.from({ length: 38 }, (_, i) => {
            const o = q * 38 > i ? 1 : 0.14;
            return (
              <g key={i} transform={`translate(${52 + (i % 19) * 48.5} ${620 + Math.floor(i / 19) * 104}) translate(0 ${o === 1 ? Math.sin(frame * 0.14 + i) * 4 : 0})`} fill={i % 4 === 1 ? theme.accent : PAPIER} opacity={o}>
                <circle cy={-62} r={11} />
                <path d="M-13 -48 h26 l6 48 h-38 Z" />
              </g>
            );
          })}
          <text x={488} y={792} textAnchor="middle" fontFamily={display} fontWeight={800} fontSize={66} fill={PAPIER} opacity={va(frame, il.foule - 6, 8)}>{Math.round(q * 38).toString()} 000 voyageurs</text>
        </svg>
      </div>
      <Sfx at={0} name="page-turn" volume={0.5} />
      <Sfx at={il.at} name="whoosh" volume={0.45} />
      <Sfx at={il.foule} name="whoosh" volume={0.45} />
      <Sfx at={il.foule + 48} name="ding" volume={0.35} />
    </AbsoluteFill>
  );
};

export const MetroIllusView: React.FC<{ il: MetroIllus; theme: Theme; ink: string }> = ({ il, theme, ink }) => {
  if (il.kind === "coupe") return <Coupe il={il} theme={theme} ink={ink} />;
  if (il.kind === "souterrain") return <Souterrain il={il} theme={theme} ink={ink} />;
  return <LigneMetro il={il} theme={theme} ink={ink} />;
};
