import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "./collage";
import { display, Theme } from "./theme";
import { SommeilIllus } from "./types";

// Sommeil et mémoire : mots perdus, courbe de l'oubli, cellules qui rejouent la journée,
// hippocampe, parfum de rose, courbe de la nuit.
type Props<K extends SommeilIllus["kind"]> = { il: Extract<SommeilIllus, { kind: K }>; theme: Theme; ink: string };
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PAPIER = "#FFFCE1";
const NOIR = "#171717";
const NUIT = "#1B2430";
const BLEU = "#6FA8C7";
const va = (f: number, at: number, dur: number) => interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const feuille = (top: number, H: number, s: number, tourne: number, fond: string): React.CSSProperties => ({ position: "absolute", left: 50, top, width: 980, height: H, overflow: "hidden", borderRadius: 8, backgroundColor: fond, boxShadow: "0 20px 44px rgba(0,0,0,.45)", transform: `translateY(${(1 - s) * 1500}px) rotate(${(1 - s) * tourne}deg)` });
const usePose = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame, fps, config: { damping: 15, mass: 0.7 } });
};
const T: React.FC<{ x: number; y: number; t: string; s?: number; c?: string; a?: "start" | "middle" | "end"; o?: number; halo?: string }> = ({ x, y, t, s = 44, c = NOIR, a = "start", o = 1, halo }) => (
  <text x={x} y={y} textAnchor={a} fontFamily={display} fontWeight={800} fontSize={s} fill={c} opacity={o} stroke={halo} strokeWidth={halo ? 12 : 0} paintOrder="stroke">{t}</text>
);

// Cinquante mots ; à `at`, vingt d'entre eux s'éteignent et tombent.
const Perte: React.FC<Props<"perte">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      {Array.from({ length: 50 }, (_, i) => {
        const perdu = (i * 7) % 5 < 2;
        const p = perdu ? interpolate(frame, [il.at + random(`p${i}`) * 34, il.at + random(`p${i}`) * 34 + 22], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) }) : 0;
        return (
          <div key={i} style={{ position: "absolute", left: 60 + (i % 10) * 97, top: il.top + Math.floor(i / 10) * 62 + Math.sin(frame * 0.07 + i) * 3, width: 86, height: 48, borderRadius: 10, backgroundColor: p > 0 ? theme.accent : PAPIER, transform: `translateY(${p * 320}px) rotate(${p * (random(`a${i}`) - 0.5) * 120}deg)`, opacity: 1 - p, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 30 + random(`m${i}`) * 32, height: 10, borderRadius: 5, backgroundColor: NOIR }} />
          </div>
        );
      })}
      <Sfx at={il.at} name="whoosh" volume={0.5} />
    </AbsoluteFill>
  );
};

// Deux courbes d'oubli sur huit heures, éveillé puis endormi. Schéma, sans valeurs chiffrées.
const Oubli: React.FC<Props<"oubli">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const s = usePose();
  const [x0, y0, L, H] = [110, 90, 800, 590];
  const veille = (t: number) => 0.06 + 0.94 * Math.exp(-3.1 * t);
  const nuit = (t: number) => 0.56 + 0.44 * Math.exp(-5 * t);
  const trace = (f: (t: number) => number, p: number) => Array.from({ length: Math.max(2, Math.round(60 * p)) }, (_, i, a = Math.max(2, Math.round(60 * p))) => { const t = (i / (a - 1)) * p; return `${i ? "L" : "M"}${x0 + t * L} ${y0 + (1 - f(t)) * H}`; }).join(" ");
  const courbe = (f: (t: number) => number, at: number, c: string, nom: string, ty: number) => {
    const p = va(frame, at, il.dur);
    if (p <= 0) return null;
    const [px, py] = [x0 + p * L, y0 + (1 - f(p)) * H];
    return (
      <g>
        <path d={`${trace(f, p)} L${px} ${y0 + H} L${x0} ${y0 + H} Z`} fill={c} opacity={0.16} />
        <path d={trace(f, p)} fill="none" stroke={c} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={px} cy={py} r={25 + Math.sin(frame * 0.25) * 4} fill={c} stroke={PAPIER} strokeWidth={8} />
        <T x={x0 + L - 10} y={ty} t={nom} s={56} c={c} a="end" o={va(frame, at + il.dur * 0.5, 8)} halo={PAPIER} />
      </g>
    );
  };
  return (
    <div style={feuille(il.top, 830, s, 6, PAPIER)}>
      <svg width={980} height={830} style={{ transform: `scale(${1 + frame * 0.0003})` }}>
        {[0.25, 0.5, 0.75].map((k) => <path key={k} d={`M${x0} ${y0 + k * H} H${x0 + L}`} stroke="#DCD7BD" strokeWidth={4} />)}
        <path d={`M${x0} ${y0 - 30} V${y0 + H} H${x0 + L + 30}`} fill="none" stroke={NOIR} strokeWidth={9} strokeLinecap="round" />
        {[0, 2, 4, 6, 8].map((h) => <T key={h} x={x0 + (h / 8) * L} y={y0 + H + 64} t={`${h} h`} s={42} a="middle" />)}
        <g transform={`translate(62 ${y0 + H / 2}) rotate(-90)`}><T x={0} y={0} t="Ce qu'il reste" s={42} a="middle" /></g>
        {courbe(veille, il.at, theme.accent, "Éveillés", y0 + H - 150)}
        {courbe(nuit, il.dors, "#2F6C8C", "Endormis", y0 + 190)}
      </svg>
      <Sfx at={0} name="page-turn" volume={0.5} />
      <Sfx at={il.at} name="whoosh" volume={0.45} />
      <Sfx at={il.dors} name="whoosh" volume={0.45} />
    </div>
  );
};

// Enclos du rat vu de dessus et cellules de son hippocampe : chaque coin allume son groupe.
// De nuit, le rat dort et les mêmes groupes se rallument dans le même ordre. Schéma.
const COINS: [number, number][] = [[190, 150], [790, 140], [800, 330], [200, 340]];
const Cellules: React.FC<Props<"cellules">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const s = usePose();
  const n = COINS.length;
  const t = Math.max(0, (frame - il.at) / il.every);
  const actif = frame < il.at ? -1 : Math.floor(t) % n;
  const k = Math.floor(t);
  const vers = COINS[k % n];
  const de = k === 0 ? [490, 240] : COINS[(k - 1) % n];
  const p = va(t - k, 0, 0.55);
  const pos = frame < il.at ? [490, 240] : [de[0] + (vers[0] - de[0]) * p, de[1] + (vers[1] - de[1]) * p];
  const [rx, ry] = il.nuit ? [490, 250] : pos;
  const angle = il.nuit ? 0 : (Math.atan2(vers[1] - de[1], vers[0] - de[0]) * 180) / Math.PI;
  const visible = !il.nuit || frame >= il.at;
  const coul = [theme.accent, "#E3B341", "#4FA38A", BLEU];
  return (
    <div style={feuille(il.top, 860, s, -6, il.nuit ? NUIT : PAPIER)}>
      <svg width={980} height={860} style={{ transform: `scale(${1 + frame * 0.0003})` }}>
        <rect x={50} y={44} width={880} height={400} rx={18} fill={il.nuit ? "#263242" : "#E9E4CB"} stroke={il.nuit ? "#8CA0B3" : NOIR} strokeWidth={10} />
        {COINS.map(([x, y], i) => {
          const a = visible && actif === i;
          return <circle key={i} cx={x} cy={y} r={a ? 74 + Math.sin(frame * 0.4) * 4 : 62} fill={coul[i]} opacity={il.nuit ? (a ? 0.5 : 0.12) : a ? 0.75 : 0.25} />;
        })}
        {il.nuit && visible ? <path d={`M${COINS.map((c) => c.join(" ")).join(" L")} Z`} fill="none" stroke={PAPIER} strokeWidth={6} strokeDasharray="16 18" strokeDashoffset={-frame * 2} opacity={0.5} /> : null}
        <g transform={`translate(${rx} ${ry}) rotate(${angle}) scale(${Math.abs(angle) > 90 ? "1 -1" : "1 1"})`}>
          <path d={`M-62 6 q-50 ${18 * Math.sin(frame * 0.25)} -96 -12`} fill="none" stroke="#D9A7A0" strokeWidth={9} strokeLinecap="round" />
          <ellipse rx={70 + (il.nuit ? Math.sin(frame * 0.09) * 4 : 0)} ry={38 + (il.nuit ? Math.sin(frame * 0.09) * 3 : 0)} fill="#FFFFFF" stroke={NOIR} strokeWidth={6} />
          <ellipse cx={68} cy={2} rx={34} ry={25} fill="#FFFFFF" stroke={NOIR} strokeWidth={6} />
          <circle cx={52} cy={-22} r={13} fill="#E7B7B0" stroke={NOIR} strokeWidth={5} />
          <circle cx={100} cy={4} r={6} fill="#D98A82" />
          {il.nuit ? <path d="M70 -4 q8 7 16 0" fill="none" stroke={NOIR} strokeWidth={4} /> : <circle cx={78} cy={-5} r={5} fill="#B3202B" />}
        </g>
        {il.nuit ? [0, 1, 2].map((i) => { const u = ((frame / 54 + i / 3) % 1); return <T key={i} x={590 + u * 70 + i * 8} y={205 - u * 110} t="z" s={40 + u * 34} c={PAPIER} o={Math.sin(u * Math.PI)} />; }) : null}
        {Array.from({ length: 48 }, (_, i) => {
          const g = Math.floor(random(`g${i}`) * n);
          const a = visible && actif === g;
          const [x, y] = [86 + (i % 12) * 73.5 + (Math.floor(i / 12) % 2) * 12, 530 + Math.floor(i / 12) * 82];
          const e = a ? 1 : 0;
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${1 + e * (0.16 + 0.08 * Math.sin(frame * 0.7 + i))})`}>
              {e ? <circle r={40} fill={coul[g]} opacity={0.3} /> : null}
              <path d="M-28 -18 L-12 -6 M26 -22 L12 -8 M-24 24 L-10 10 M28 18 L12 8 M0 -32 V-14" stroke={e ? coul[g] : il.nuit ? "#566779" : "#B5AF95"} strokeWidth={6} strokeLinecap="round" />
              <circle r={18} fill={e ? coul[g] : il.nuit ? "#3A495B" : "#CFC9AE"} stroke={e ? (il.nuit ? PAPIER : NOIR) : "none"} strokeWidth={5} />
            </g>
          );
        })}
      </svg>
      <Sfx at={0} name="page-turn" volume={0.5} />
      {[0, 1, 2, 3, 4].map((i) => <Sfx key={i} at={il.at + Math.round(i * il.every)} name="mouse-click" volume={0.4} />)}
    </div>
  );
};

// Cerveau ouvert : l'hippocampe s'allume, puis envoie des lumières vers le cortex.
const CIBLES: [number, number][] = [[120, 250], [250, 110], [430, 60], [620, 60], [790, 150], [860, 300]];
const Hippocampe: React.FC<Props<"hippocampe">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const s = usePose();
  const [W, H] = [960, 583];
  const a = va(frame, il.at, 16);
  const forme = "M402 432 C440 436 480 424 516 396 C552 366 572 332 606 300";
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 60, top: il.top, width: W, height: H, transform: `translateY(${(1 - s) * 1400}px) scale(${1 + frame * 0.0006})` }}>
        <Img src={staticFile(il.src)} style={{ width: W, height: H, filter: "grayscale(1) drop-shadow(0 22px 30px rgba(0,0,0,.5))" }} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <path d={forme} fill="none" stroke={theme.accent} strokeWidth={74 + Math.sin(frame * 0.16) * 12} strokeLinecap="round" opacity={0.3 * a} />
          <path d={forme} fill="none" stroke={theme.accent} strokeWidth={42} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - a} opacity={a > 0 ? 0.92 : 0} />
          {CIBLES.map(([x, y], i) => {
            const d = il.envoi + i * 9;
            if (frame < d) return null;
            const o = va(frame, d + 20, 10);
            const [cx, cy] = [(505 + x) / 2 + 30, (390 + y) / 2 - 60];
            return (
              <g key={i}>
                <path d={`M505 390 Q${cx} ${cy} ${x} ${y}`} fill="none" stroke={PAPIER} strokeWidth={5} strokeDasharray="6 16" strokeLinecap="round" opacity={0.75} />
                {[0, 1].map((j) => {
                  const u = ((frame - d) / 34 + j / 2) % 1;
                  return <circle key={j} cx={(1 - u) ** 2 * 505 + 2 * u * (1 - u) * cx + u * u * x} cy={(1 - u) ** 2 * 390 + 2 * u * (1 - u) * cy + u * u * y} r={14} fill={theme.accent} stroke={PAPIER} strokeWidth={5} />;
                })}
                <circle cx={x} cy={y} r={34 + Math.sin(frame * 0.2 + i) * 5} fill={theme.accent} opacity={0.45 * o} />
                <circle cx={x} cy={y} r={17} fill={PAPIER} opacity={o} />
              </g>
            );
          })}
        </svg>
      </div>
      <Sfx at={il.at} name="switch" volume={0.6} />
      <Sfx at={il.envoi} name="whoosh" volume={0.5} />
    </AbsoluteFill>
  );
};

// Rose et paires de cartes, puis les deux scores.
const Parfum: React.FC<Props<"parfum">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = usePose();
  const bar = (i: number, at: number, v: number, c: string, nom: string) => {
    const p = va(frame, at, 26);
    return (
      <g key={i} transform={`translate(0 ${560 + i * 136})`} opacity={va(frame, il.cartes + 6 + i * 8, 10)}>
        <T x={40} y={0} t={nom} s={42} c={PAPIER} />
        <rect x={40} y={18} width={690} height={66} rx={14} fill="rgba(255,255,255,.14)" />
        <rect x={40} y={18} width={690 * (v / 100) * p} height={66} rx={14} fill={c} />
        <T x={940} y={78} t={p > 0 ? `${Math.round(v * p)} %` : "?"} s={p > 0 ? 78 : 84 + Math.sin(frame * 0.2 + i * 2) * 10} c={PAPIER} a="end" />
      </g>
    );
  };
  return (
    <div style={feuille(il.top, 850, s, 6, NUIT)}>
      <svg width={980} height={850} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 24 }, (_, i) => {
          const e = spring({ frame: frame - il.cartes - (i % 6) * 2, fps, config: { damping: 14, mass: 0.5 } });
          const paire = Math.floor(((frame - il.cartes - 14) / 15) % 6);
          const vu = frame > il.cartes + 14 && ((i * 5) % 24 === paire * 3 || (i * 5) % 24 === paire * 3 + 1);
          return (
            <g key={i} transform={`translate(${424 + (i % 6) * 94} ${74 + Math.floor(i / 6) * 110}) scale(${e})`}>
              <rect x={-40} y={-46} width={80} height={92} rx={10} fill={vu ? PAPIER : theme.accent} stroke={PAPIER} strokeWidth={5} />
              {vu ? [<circle key="a" r={22} fill={theme.accent} />, <rect key="b" x={-20} y={-20} width={40} height={40} fill={theme.accent} />, <path key="c" d="M0 -24 L24 20 H-24 Z" fill={theme.accent} />][paire % 3] : <path d="M-18 -22 L18 22 M18 -22 L-18 22" stroke={PAPIER} strokeWidth={6} opacity={0.5} />}
            </g>
          );
        })}
        {[0, 1, 2, 3].map((i) => {
          const u = (frame / 60 + i / 4) % 1;
          return <path key={i} d={`M${210 + i * 24} ${120 + i * 70} q40 ${-34 + Math.sin(frame * 0.1 + i) * 14} 84 0 t84 0 t84 0`} transform={`translate(${u * 260} 0)`} fill="none" stroke="#F4B6C2" strokeWidth={9} strokeLinecap="round" opacity={Math.sin(u * Math.PI) * 0.75} />;
        })}
        {bar(0, il.avec, 97, theme.accent, "Parfum pendant la nuit")}
        {bar(1, il.sans, 86, BLEU, "Sans parfum")}
      </svg>
      <Img src={staticFile(il.src)} style={{ position: "absolute", left: 14, top: 20, height: 480, transform: `rotate(${Math.sin(frame * 0.05) * 3}deg)`, transformOrigin: "50% 100%" }} />
      <Sfx at={0} name="page-turn" volume={0.5} />
      <Sfx at={il.cartes} name="whoosh" volume={0.4} />
      <Sfx at={il.avec + 24} name="ding" volume={0.35} />
      <Sfx at={il.sans + 24} name="mouse-click" volume={0.6} />
    </div>
  );
};

// Nuit type en cinq cycles : sommeil profond en blocs de couleur, au début. Schéma.
const PALIERS: [number, number][] = [[0, 0], [0.03, 1], [0.06, 2], [0.09, 3], [0.19, 2], [0.21, 1], [0.23, 2], [0.27, 3], [0.37, 2], [0.41, 1], [0.45, 2], [0.5, 3], [0.54, 2], [0.6, 1], [0.66, 2], [0.76, 1], [0.84, 2], [0.9, 1], [0.97, 0], [1, 0]];
const Hypno: React.FC<Props<"hypno">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const s = usePose();
  const p = va(frame, il.at, il.dur);
  const [x0, L, y0, e] = [70, 850, 150, 150];
  let d = `M${x0} ${y0}`;
  PALIERS.slice(1).forEach(([t, n], i) => {
    d += ` H${x0 + t * L}`;
    d += ` V${y0 + n * e}`;
    void i;
  });
  const prof = PALIERS.map(([t, n], i) => ({ t, n, fin: PALIERS[i + 1]?.[0] ?? 1 })).filter((b) => b.n === 3);
  const acc = va(frame, il.debut, 16);
  return (
    <div style={feuille(il.top, 830, s, -6, NUIT)}>
      <svg width={980} height={830} style={{ transform: `scale(${1 + frame * 0.0003})` }}>
        <defs><clipPath id="nuitp"><rect x={0} y={0} width={x0 + p * L} height={830} /></clipPath></defs>
        {Array.from({ length: 36 }, (_, i) => <circle key={i} cx={random(`u${i}`) * 980} cy={random(`v${i}`) * 700} r={2.5} fill={PAPIER} opacity={0.25 + 0.5 * Math.abs(Math.sin(frame * 0.07 + i))} />)}
        <rect x={x0} y={70} width={L * 0.5} height={650} fill={theme.accent} opacity={0.16 * acc} />
        <g clipPath="url(#nuitp)">
          {prof.map((b) => <rect key={b.t} x={x0 + b.t * L} y={y0 + 2 * e + 20} width={(b.fin - b.t) * L} height={e + 90} fill={theme.accent} opacity={0.85 + 0.15 * Math.sin(frame * 0.2)} />)}
          <path d={d} fill="none" stroke={PAPIER} strokeWidth={11} strokeLinejoin="round" />
        </g>
        {p < 1 ? <circle cx={x0 + p * L} cy={740} r={15} fill={theme.accent} /> : null}
        <T x={x0} y={108} t="Éveil" s={40} c="#8CA0B3" />
        <T x={x0 + L} y={y0 + 3 * e + 20} a="end" t="Sommeil profond" s={45} c={theme.accent} o={va(frame, il.at + il.dur * 0.3, 8)} halo={NUIT} />
        <path d={`M${x0} 740 H${x0 + L}`} stroke="#8CA0B3" strokeWidth={6} />
        <T x={x0} y={796} t="23 h" s={42} c={PAPIER} />
        <T x={x0 + L / 2} y={796} t="3 h" s={42} c={PAPIER} a="middle" />
        <T x={x0 + L} y={796} t="7 h" s={42} c={PAPIER} a="end" />
      </svg>
      <Sfx at={0} name="page-turn" volume={0.5} />
      <Sfx at={il.at} name="whoosh" volume={0.45} />
      <Sfx at={il.debut} name="switch" volume={0.6} />
    </div>
  );
};

export const SommeilIllusView: React.FC<{ il: SommeilIllus; theme: Theme; ink: string }> = ({ il, theme, ink }) => {
  switch (il.kind) {
    case "perte":
      return <Perte il={il} theme={theme} ink={ink} />;
    case "oubli":
      return <Oubli il={il} theme={theme} ink={ink} />;
    case "cellules":
      return <Cellules il={il} theme={theme} ink={ink} />;
    case "hippocampe":
      return <Hippocampe il={il} theme={theme} ink={ink} />;
    case "parfum":
      return <Parfum il={il} theme={theme} ink={ink} />;
    case "hypno":
      return <Hypno il={il} theme={theme} ink={ink} />;
  }
};
