import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "./collage";
import { draw, roughPath } from "./hand";
import { body, display, Theme } from "./theme";
import { ExplainIllus } from "./types";

// Schémas dessinés : tranchées face à face, éphéméride, compte à rebours,
// durée du jour, mois qui s'ajoutent.
type Props<K extends ExplainIllus["kind"]> = { il: Extract<ExplainIllus, { kind: K }>; theme: Theme; ink: string };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PAPIER = "#FFFCE1";
const ENCRE = "#171717";
const FLAMME = "#FFC24A";
const texte = (size: number, color: string): React.CSSProperties => ({
  fontFamily: display,
  fontWeight: 600,
  fontSize: size,
  letterSpacing: -size * 0.025,
  lineHeight: 1,
  color,
  whiteSpace: "nowrap",
});
const plein: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" };

// Un feuillet d'éphéméride : bandeau de couleur (mois), chiffre (jour).
const Feuillet: React.FC<{ jour: string; mois: string; w: number; accent: string; fort?: boolean }> = ({ jour, mois, w, accent, fort }) => (
  <div style={{ width: w, height: w * 1.12, backgroundColor: fort ? accent : PAPIER, boxShadow: "0 18px 36px rgba(0,0,0,.35)", display: "flex", flexDirection: "column", alignItems: "center", overflow: "hidden" }}>
    <div style={{ width: "100%", height: w * 0.27, backgroundColor: fort ? ENCRE : accent, display: "flex", alignItems: "center", justifyContent: "center", ...texte(w * 0.15, "#fff") }}>{mois}</div>
    <div style={{ flex: 1, display: "flex", alignItems: "center", ...texte(w * 0.56, fort ? "#fff" : ENCRE) }}>{jour}</div>
  </div>
);

const Ephemeride: React.FC<Props<"ephemeride">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const W = 520;
  return (
    <AbsoluteFill>
      {il.pages.map((p, i) => {
        const debut = 2 + (p.at ?? i * il.every);
        const suivante = il.pages[i + 1];
        const part = suivante ? 2 + (suivante.at ?? (i + 1) * il.every) : 1e6;
        const s = spring({ frame: frame - debut, fps, config: { damping: 14, mass: 0.7 } });
        const sort = interpolate(frame, [part - 2, part + 14], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
        if (frame < debut || sort >= 1) return null;
        const croix = p.barre ? draw(frame, debut + 14, 8) : 0;
        const croix2 = p.barre ? draw(frame, debut + 20, 8) : 0;
        const h = W * 1.12;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 540 - W / 2,
              top: il.top,
              transform: `translate(${sort * (i % 2 ? 1100 : -1100)}px, ${(1 - s) * -1300 + sort * 300}px) rotate(${(i % 2 ? 3 : -3) + (1 - s) * 16 + sort * (i % 2 ? 40 : -40)}deg)`,
            }}
          >
            <Sfx at={debut} name="page-turn" volume={0.55} />
            <Feuillet jour={p.jour} mois={p.mois} w={W} accent={theme.accent} />
            {p.barre ? (
              <svg style={plein}>
                {([[[50, h * 0.32], [W - 50, h - 40], croix], [[W - 50, h * 0.32], [50, h - 40], croix2]] as const).map(([a, b, q], k) => (
                  <path key={k} d={roughPath([[a[0], a[1]], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], [b[0], b[1]]], `eph${k}`, 5)} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - q} opacity={q > 0 ? 1 : 0} stroke={theme.accent} strokeWidth={26} strokeLinecap="round" fill="none" />
                ))}
              </svg>
            ) : null}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// Huit feuillets posés un à un, numérotés : le compte des Romains.
const Compte: React.FC<Props<"compte">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const W = 208;
  return (
    <AbsoluteFill>
      {il.jours.map((j, i) => {
        const debut = il.at + i * il.every;
        const s = spring({ frame: frame - debut, fps, config: { damping: 13, mass: 0.5, stiffness: 170 } });
        const dernier = i === il.jours.length - 1;
        const x = 76 + (i % 4) * (W + 32);
        const y = il.top + Math.floor(i / 4) * 370;
        return (
          <React.Fragment key={i}>
            <Sfx at={debut} name={dernier ? "ding" : "switch"} volume={dernier ? 0.35 : 0.4} />
            {frame < debut ? null : (
              <div style={{ position: "absolute", left: x, top: y, transform: `rotate(${(random(`c${i}`) - 0.5) * 7}deg) scale(${(1.7 - 0.7 * s) * (dernier ? 1.08 : 1)})`, opacity: Math.min(1, s * 2) }}>
                <Feuillet jour={j.jour} mois={j.mois} w={W} accent={theme.accent} fort={dernier} />
                <div style={{ marginTop: 16, textAlign: "center", ...texte(48, dernier ? theme.accent : ink) }}>{i + 1}</div>
              </div>
            )}
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

// Durée du jour : la courbe descend jusqu'au solstice, puis remonte ; le soleil la suit.
const Solstice: React.FC<Props<"solstice">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const x0 = 90;
  const x1 = 930;
  const yde = (t: number) => il.top + 560 - 470 * (1 - Math.cos((t - 0.5) * Math.PI)) - 40;
  const p = interpolate(frame, [il.at, il.at + il.dur * 0.45, il.at + il.dur * 0.55, il.at + il.dur], [0, 0.5, 0.5, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const pts = Array.from({ length: 61 }, (_, i) => i / 60);
  const x = (t: number) => x0 + (x1 - x0) * t;
  const sol = il.top + 620;
  const entree = spring({ frame, fps, config: { damping: 15 } });
  const creux = spring({ frame: frame - il.at - il.dur * 0.45, fps, config: { damping: 12, mass: 0.6 } });
  const taille = 78 + 44 * Math.abs(p - 0.5) * 2;
  const fait = pts.filter((t) => t <= p);
  const ligne = [...fait, p].map((t) => `${x(t)} ${yde(t)}`).join(" L ");
  return (
    <AbsoluteFill>
      <Sfx at={il.at} name="whoosh" volume={0.4} />
      <Sfx at={il.at + il.dur * 0.45} name="ding" volume={0.35} />
      <svg style={{ ...plein, opacity: entree }}>
        <path d={`M ${x(0)} ${sol} L ${ligne} L ${x(p)} ${sol} Z`} fill={theme.accent} fillOpacity={0.22} />
        <path d={`M ${pts.map((t) => `${x(t)} ${yde(t)}`).join(" L ")}`} fill="none" stroke={ink} strokeOpacity={0.35} strokeWidth={6} strokeDasharray="18 16" />
        <path d={`M ${ligne}`} fill="none" stroke={theme.accent} strokeWidth={14} strokeLinecap="round" />
        <path d={roughPath([[x0 - 40, sol], [540, sol + 5], [x1 + 40, sol]], "sol", 3)} stroke={ink} strokeWidth={10} strokeLinecap="round" fill="none" />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2 + frame * 0.012;
          const r = taille * 0.76;
          return <line key={i} x1={x(p) + Math.cos(a) * r} y1={yde(p) + Math.sin(a) * r} x2={x(p) + Math.cos(a) * r * 1.4} y2={yde(p) + Math.sin(a) * r * 1.4} stroke={FLAMME} strokeWidth={11} strokeLinecap="round" />;
        })}
        <circle cx={x(p)} cy={yde(p)} r={taille * 0.58} fill={FLAMME} />
      </svg>
      <div style={{ position: "absolute", left: 90, top: il.top - 10, ...texte(44, ink), opacity: 0.75 * entree }}>{il.titre}</div>
      <div style={{ position: "absolute", left: 90, top: sol + 34, ...texte(44, ink), opacity: entree }}>{il.debut}</div>
      <div style={{ position: "absolute", right: 90, top: sol + 34, ...texte(44, ink), opacity: entree }}>{il.fin}</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: sol + 30, textAlign: "center", ...texte(52, theme.accent), opacity: Math.min(1, creux), transform: `scale(${1.5 - 0.5 * creux})` }}>{il.creux}</div>
    </AbsoluteFill>
  );
};

// Les mois s'ajoutent un à un entre deux dates.
const Mois: React.FC<Props<"mois">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n = il.mois.length;
  const pas = 920 / n;
  const pop = (d: number) => spring({ frame: frame - d, fps, config: { damping: 12, mass: 0.5, stiffness: 180 } });
  const fin = il.at + n * il.every + 4;
  return (
    <AbsoluteFill>
      {il.mois.map((m, i) => {
        const d = il.at + i * il.every;
        const s = pop(d);
        return (
          <React.Fragment key={m}>
            <Sfx at={d} name="switch" volume={0.35} />
            <div style={{ position: "absolute", left: 80 + i * pas + 5, top: il.top, width: pas - 10, height: 118, borderRadius: 12, border: `4px solid ${ink}`, boxSizing: "border-box", opacity: 0.35 }} />
            {frame < d ? null : (
              <div style={{ position: "absolute", left: 80 + i * pas + 5, top: il.top, width: pas - 10, height: 118, borderRadius: 12, backgroundColor: theme.accent, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1.4 - 0.4 * s})`, opacity: Math.min(1, s * 2), ...texte(56, "#fff") }}>{i + 1}</div>
            )}
            <div style={{ position: "absolute", left: 80 + i * pas, width: pas, top: il.top + 134, textAlign: "center", ...texte(32, ink), opacity: 0.8 }}>{m}</div>
          </React.Fragment>
        );
      })}
      <div style={{ position: "absolute", left: 80, top: il.top - 92, ...texte(66, ink), opacity: Math.min(1, pop(il.at - 22)) }}>{il.debut}</div>
      <Sfx at={fin} name="ding" volume={0.35} />
      {frame < fin ? null : <div style={{ position: "absolute", right: 80, top: il.top - 92, transformOrigin: "100% 50%", transform: `scale(${1.6 - 0.6 * pop(fin)})`, ...texte(66, theme.accent) }}>{il.fin}</div>}
    </AbsoluteFill>
  );
};

// Coupe de deux tranchées face à face. De jour : la distance se mesure.
// De nuit : les sapins s'allument à droite, le chant traverse, la réponse revient.
const Tranchees: React.FC<Props<"tranchees">> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const y = il.top + 520; // niveau du sol
  const entree = spring({ frame, fps, config: { damping: 17, mass: 0.8 } });
  const sol = `M -60 ${y + 6} L 90 ${y} L 110 ${y - 34} L 132 ${y + 210} L 330 ${y + 210} L 346 ${y - 34} L 380 ${y} Q 540 ${y + 26} 700 ${y} L 734 ${y - 34} L 750 ${y + 210} L 948 ${y + 210} L 970 ${y - 34} L 990 ${y} L 1140 ${y + 6} L 1140 ${y + 330} Q 540 ${y + 380} -60 ${y + 330} Z`;
  const mesure = il.metres ? interpolate(frame, [il.at, il.at + il.dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) }) : 0;
  // casque plat des Britanniques à gauche : une casquette en 1914 ; casque à pointe à droite
  const homme = (x: number, sens: 1 | -1, k: number) => {
    const s = spring({ frame: frame - 8 - k * 5, fps, config: { damping: 14, mass: 0.6 } });
    const b = Math.sin((frame + k * 23) / 17) * 3;
    return (
      <g key={`${x}`} transform={`translate(${x} ${y + 40 + (1 - s) * 180 + b}) scale(${sens} 1)`}>
        <path d="M -40 168 L -44 62 Q -40 26 0 24 Q 40 26 44 62 L 40 168 Z" fill={ink} />
        <circle cx={2} cy={-8} r={30} fill={ink} />
        {sens === 1 ? <path d="M -36 -20 Q -38 -50 0 -52 Q 38 -50 36 -22 L 54 -16 L -36 -16 Z" fill={theme.accent} /> : <path d="M -38 -14 Q -36 -52 -4 -54 L 0 -82 L 4 -54 Q 36 -52 38 -14 L 48 -8 L -46 -12 Z" fill={theme.accent} />}
      </g>
    );
  };
  const sapin = (x: number, h: number, k: number) => {
    const d = il.at + k * 10;
    const s = spring({ frame: frame - d, fps, config: { damping: 12, mass: 0.6 } });
    if (frame < d) return null;
    const w = h * 0.62;
    const by = y - 26;
    return (
      <g key={x} transform={`translate(${x} ${by}) scale(${s})`}>
        <circle r={h * 0.9} cy={-h * 0.5} fill="url(#halo)" opacity={0.75 + 0.2 * Math.sin(frame / 7 + k)} />
        <rect x={-6} y={-14} width={12} height={20} fill={ink} />
        {[0, 1, 2].map((e) => (
          <path key={e} d={`M 0 ${-h + e * h * 0.2} L ${(w / 2) * (0.5 + e * 0.25)} ${-h * 0.6 + e * h * 0.24} L ${-(w / 2) * (0.5 + e * 0.25)} ${-h * 0.6 + e * h * 0.24} Z`} fill={ink} />
        ))}
        {[[0, -h * 0.98], [-w * 0.2, -h * 0.6], [w * 0.2, -h * 0.6], [-w * 0.3, -h * 0.36], [w * 0.3, -h * 0.36], [-w * 0.42, -h * 0.13], [w * 0.42, -h * 0.13], [0, -h * 0.3]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={7 + 1.6 * Math.sin(frame / 4 + i * 2 + k)} fill={FLAMME} />
        ))}
      </g>
    );
  };
  // notes de musique : une volée de la droite vers la gauche, puis la réponse
  const volee = (debut: number, sens: 1 | -1, couleur: string) =>
    Array.from({ length: 6 }, (_, i) => {
      const t = (frame - debut - i * 9) / 62;
      if (t <= 0 || t >= 1) return null;
      const nx = sens === -1 ? 830 - 590 * t : 250 + 590 * t;
      const ny = y - 170 - Math.sin(t * Math.PI) * (150 + (i % 3) * 46);
      return (
        <g key={`${debut}${i}`} transform={`translate(${nx} ${ny}) rotate(${Math.sin(t * 9 + i) * 12}) scale(1.25)`} opacity={Math.min(1, t * 6, (1 - t) * 6)} fill={couleur}>
          <ellipse cx={-10} cy={22} rx={15} ry={11} transform="rotate(-20 -10 22)" />
          <rect x={0} y={-34} width={6} height={56} />
          {i % 2 ? <path d="M 6 -34 Q 28 -22 22 4 Q 22 -12 6 -14 Z" /> : <><rect x={0} y={-34} width={44} height={10} /><rect x={38} y={-34} width={6} height={50} /><ellipse cx={28} cy={16} rx={15} ry={11} transform="rotate(-20 28 16)" /></>}
        </g>
      );
    });
  return (
    <AbsoluteFill style={{ transform: `translateY(${(1 - entree) * 260}px)`, opacity: Math.min(1, entree * 1.6) }}>
      <svg style={plein}>
        <defs>
          <radialGradient id="halo">
            <stop offset="0%" stopColor={FLAMME} stopOpacity={0.5} />
            <stop offset="100%" stopColor={FLAMME} stopOpacity={0} />
          </radialGradient>
        </defs>
        {il.nuit
          ? Array.from({ length: 34 }, (_, i) => (
              <circle key={i} cx={random(`ex${i}`) * 1080} cy={il.top - 130 + random(`ey${i}`) * 400} r={2 + random(`er${i}`) * 3} fill={ink} opacity={0.35 + 0.35 * Math.sin(frame / 11 + i * 3)} />
            ))
          : null}
        {homme(190, 1, 0)}
        {homme(282, 1, 1)}
        {homme(800, -1, 2)}
        {homme(892, -1, 3)}
        <path d={sol} fill={il.nuit ? "#3a3732" : "#6b645a"} stroke={ink} strokeWidth={8} strokeLinejoin="round" />
        {[470, 540, 610].map((x, i) => (
          <g key={x} stroke={ink} strokeWidth={7} strokeLinecap="round" fill="none">
            <path d={`M ${x - 22} ${y - 62} L ${x + 22} ${y + 10} M ${x + 22} ${y - 62} L ${x - 22} ${y + 10}`} />
            {i < 2 ? <path strokeWidth={4} d={`M ${x} ${y - 26} q 9 -26 18 0 t 18 0 t 18 0 t 16 0`} /> : null}
          </g>
        ))}
        {il.nuit ? [sapin(722, 200, 0), sapin(990, 240, 1), sapin(858, 150, 2)] : null}
        {il.nuit ? volee(il.chant ?? 70, -1, theme.accent) : null}
        {il.nuit ? volee(il.reponse ?? 130, 1, ink) : null}
        {il.metres && frame >= il.at ? (
          <g stroke={theme.accent} strokeWidth={13} strokeLinecap="round" fill="none">
            <path d={`M ${540 - 184 * mesure} ${y - 150} L ${540 + 184 * mesure} ${y - 150}`} />
            <path d={`M ${572 - 184 * mesure} ${y - 180} L ${540 - 184 * mesure} ${y - 150} L ${572 - 184 * mesure} ${y - 120}`} />
            <path d={`M ${508 + 184 * mesure} ${y - 180} L ${540 + 184 * mesure} ${y - 150} L ${508 + 184 * mesure} ${y - 120}`} />
          </g>
        ) : null}
      </svg>
      {il.nuit ? <Sfx at={il.at} name="switch" volume={0.5} /> : <Sfx at={il.at} name="whoosh" volume={0.4} />}
      {il.metres && frame >= il.at ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: y - 430, textAlign: "center", ...texte(200, ink) }}>{Math.round(il.metres * mesure)}&nbsp;m</div>
      ) : null}
      <div style={{ position: "absolute", left: 130, width: 220, top: y + 236, textAlign: "center", ...texte(40, "#FFFCE1") }}>{il.gauche}</div>
      <div style={{ position: "absolute", left: 740, width: 220, top: y + 236, textAlign: "center", ...texte(40, "#FFFCE1") }}>{il.droite}</div>
      <div style={{ position: "absolute", left: 390, width: 300, top: y + 110, textAlign: "center", fontFamily: body, fontWeight: 500, fontSize: 32, color: "#FFFCE1", opacity: 0.85 }}>no man&apos;s land</div>
    </AbsoluteFill>
  );
};

// Ciseaux de barbier : ils entrent par un côté, coupent, une mèche tombe à chaque coup.
const Ciseaux: React.FC<Props<"ciseaux">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - il.at, fps, config: { damping: 18, mass: 0.7 } });
  const coups = Array.from({ length: il.coupes }, (_, i) => il.at + 12 + i * il.every);
  const cote = il.depuis === "gauche" ? -1 : 1;
  // ouverture des lames : elles se ferment d'un coup, puis se rouvrent
  const angle = coups.reduce((a, c) => (frame >= c - 6 ? interpolate(frame, [c - 6, c, c + 8], [13, 1, 13], clamp) : a), 13);
  const lame = (sens: 1 | -1) => (
    <g transform={`rotate(${sens * angle} 330 0)`}>
      <path d={`M 0 0 Q 170 ${sens * -34} 350 ${sens * -20} L 350 ${sens * 16} Z`} fill={PAPIER} stroke={ENCRE} strokeWidth={7} strokeLinejoin="round" />
      <path d={`M 340 0 L 500 ${sens * 26}`} stroke={ENCRE} strokeWidth={36} strokeLinecap="round" />
      <path d={`M 340 0 L 500 ${sens * 26}`} stroke={theme.accent} strokeWidth={22} strokeLinecap="round" />
      <ellipse cx={582} cy={sens * 56} rx={84} ry={58} fill="none" stroke={ENCRE} strokeWidth={42} />
      <ellipse cx={582} cy={sens * 56} rx={84} ry={58} fill="none" stroke={theme.accent} strokeWidth={28} />
    </g>
  );
  return (
    <AbsoluteFill>
      {coups.map((c) => (
        <Sfx key={c} at={c - 3} name="switch" volume={0.7} />
      ))}
      <svg style={plein}>
        {coups.map((c, i) =>
          [0, 1, 2, 3, 4, 5].map((k) => {
            const t = frame - c;
            if (t < 0) return null;
            const h = (nom: string) => random(`meche${i}${k}${nom}`) - 0.5;
            const px = il.x + cote * 10 + h("x") * 90 + h("v") * t * 9;
            const py = il.y + 40 + h("y") * 70 + t * 4 + t * t * 0.4;
            return <path key={`${i}${k}`} transform={`translate(${px} ${py}) rotate(${h("r") * 300 + t * h("w") * 9})`} d="M -26 6 Q 0 -16 26 4" stroke={ENCRE} strokeWidth={7} strokeLinecap="round" fill="none" />;
          }),
        )}
        <g transform={`translate(${il.x + cote * (1 - s) * 900} ${il.y}) scale(${cote} 1) rotate(-13)`}>
          {lame(1)}
          {lame(-1)}
          <circle cx={330} cy={0} r={15} fill={ENCRE} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// Échange de tirs dans la nuit : traçantes dans les deux sens, éclairs, puis le silence.
const Tirs: React.FC<Props<"tirs">> = ({ il }) => {
  const frame = useCurrentFrame();
  const tirs = Array.from({ length: Math.floor(il.stop / 2) }, (_, i) => ({ debut: i * 2, gauche: i % 2 === 0, y: il.y + random(`tir${i}`) * il.h, pente: (random(`pente${i}`) - 0.5) * 160 }));
  return (
    <AbsoluteFill>
      {tirs.filter((_, i) => i % 6 === 0).map((t) => (
        <Sfx key={t.debut} at={t.debut} name="whip" volume={0.3} />
      ))}
      <svg style={plein}>
        {tirs.map((t, i) => {
          const p = (frame - t.debut) / 9;
          if (p < 0 || p > 1) return null;
          const x = (q: number) => (t.gauche ? -100 + 1280 * q : 1180 - 1280 * q);
          const q0 = Math.max(0, p - 0.22);
          return (
            <g key={i}>
              <line x1={x(q0)} y1={t.y + t.pente * q0} x2={x(p)} y2={t.y + t.pente * p} stroke={FLAMME} strokeWidth={14} strokeLinecap="round" />
              <line x1={x((q0 + p) / 2)} y1={t.y + (t.pente * (q0 + p)) / 2} x2={x(p)} y2={t.y + t.pente * p} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
              <circle cx={t.gauche ? 0 : 1080} cy={t.y} r={120 * (1 - p)} fill={FLAMME} opacity={0.75 * (1 - p)} />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

// Portraits ronds, posés un à un sur une ligne.
const Medaillons: React.FC<Props<"medaillons">> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const D = il.d ?? 270;
  return (
    <AbsoluteFill>
      {il.photos.map((ph, i) => {
        const at = il.at + i * il.every;
        const s = spring({ frame: frame - at, fps, config: { damping: 12, mass: 0.6 } });
        const cx = (il.x ?? 540) + (i - (il.photos.length - 1) / 2) * (D + 50);
        return (
          <React.Fragment key={ph.src}>
            <Sfx at={at + 2} name="mouse-click" volume={0.6} />
            {frame >= at ? (
              <div style={{ position: "absolute", left: cx - D / 2, top: il.y - D / 2 + (i % 2 ? -26 : 12), width: D, height: D, transform: `scale(${s}) rotate(${(1 - s) * -30}deg)` }}>
                <Img src={staticFile(ph.src)} style={{ width: D, height: D, boxSizing: "border-box", borderRadius: "50%", border: `10px solid ${PAPIER}`, objectFit: "cover", filter: "grayscale(1) contrast(1.08)", boxShadow: "0 18px 36px rgba(0,0,0,.45)" }} />
                {ph.nom ? <div style={{ position: "absolute", left: 0, right: 0, bottom: -26, textAlign: "center" }}><span style={{ ...texte(38, "#fff"), backgroundColor: theme.accent, padding: "6px 18px 10px", borderRadius: 10 }}>{ph.nom}</span></div> : null}
              </div>
            ) : null}
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

export const ExplainIllusView: React.FC<{ il: ExplainIllus; theme: Theme; ink: string }> = ({ il, theme, ink }) => {
  switch (il.kind) {
    case "ephemeride":
      return <Ephemeride il={il} theme={theme} ink={ink} />;
    case "compte":
      return <Compte il={il} theme={theme} ink={ink} />;
    case "solstice":
      return <Solstice il={il} theme={theme} ink={ink} />;
    case "mois":
      return <Mois il={il} theme={theme} ink={ink} />;
    case "tirs":
      return <Tirs il={il} theme={theme} ink={ink} />;
    case "medaillons":
      return <Medaillons il={il} theme={theme} ink={ink} />;
    case "ciseaux":
      return <Ciseaux il={il} theme={theme} ink={ink} />;
    case "tranchees":
      return <Tranchees il={il} theme={theme} ink={ink} />;
  }
};
