import React, { useMemo } from "react";
import { geoAzimuthalEquidistant, geoCircle, geoPath } from "d3-geo";
import type { FeatureCollection } from "geojson";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "./collage";
import { draw, roughPath } from "./hand";
import { ExplainIllusView } from "./explain-illus";
import { AntiqueIllusView } from "./antique-illus";
import { ChantierIllusView } from "./chantier-illus";
import { MuseeIllusView } from "./musee-illus";
import { JupiterIllusView } from "./jupiter-illus";
import { MemoireIllusView } from "./memoire-illus";
import { RueIllusView } from "./rue-illus";
import { MetroIllusView } from "./metro-illus";
import { SommeilIllusView } from "./sommeil-illus";
import { AccuseIllusView } from "./accuse-illus";
import { RubiconIllusView } from "./rubicon-illus";
import { TerreIllusView } from "./terre-illus";
import { CarteIllusView } from "./cartes-illus";
import { CielIllusView } from "./ciel-illus";
import { LumiereIllusView } from "./lumiere-illus";
import { ObjetIllusView } from "./objets-illus";
import { PhotoIllusView } from "./photo-illus";
import { AnyIllus, Illus } from "./types";
import { display, EASE_OUT, Theme } from "./theme";
import land from "../geo/land-110m.json";
import land50 from "../geo/land-50m.json";

// Illustrations qui expliquent le propos : chaque élément entre, puis s'arrête.
const ease = Easing.bezier(...EASE_OUT);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EARTH_KM = 6371;

const Label: React.FC<{ x: number; y: number; text: string; color: string; size?: number; p: number; align?: "left" | "right" | "center" }> = ({
  x,
  y,
  text,
  color,
  size = 40,
  p,
  align = "left",
}) => (
  <div
    style={{
      position: "absolute",
      left: align === "left" ? x : align === "right" ? x - 600 : x - 300,
      width: 600,
      top: y - size * 0.6,
      textAlign: align,
      fontFamily: display,
      fontWeight: 600,
      fontSize: size,
      letterSpacing: -size * 0.02,
      color,
      opacity: p,
      transform: `translateY(${(1 - p) * 14}px)`,
      whiteSpace: "nowrap",
    }}
  >
    {text}
  </div>
);

// Carte centrée sur un point (projection azimutale équidistante : un rayon en km
// y est un vrai cercle). Les terres se dessinent, puis le rayon s'ouvre.
const RadiusMap: React.FC<{ il: Extract<Illus, { kind: "map" }>; theme: Theme; ink: string }> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const R = 430; // px pour radiusKm
  const cx = 540;
  const cy = il.cy;
  // Caméra : on part serré sur la ville, on recule pendant que le rayon s'ouvre,
  // puis le globe tourne lentement jusqu'à la fin de la scène.
  const zoom = interpolate(frame, [0, 26, 66], [2.6, 2.6, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const spin = interpolate(frame, [66, 240], [0, 8], { ...clamp });
  const projection = useMemo(
    () =>
      geoAzimuthalEquidistant()
        .rotate([-il.center[0] + spin, -il.center[1]])
        .scale((R / (il.radiusKm / EARTH_KM)) * zoom)
        .translate([cx, cy])
        .clipAngle(95),
    [il.center, il.radiusKm, cy, zoom, spin],
  );
  const path = useMemo(() => geoPath(projection), [projection]);
  const landD = useMemo(() => path(land as unknown as FeatureCollection) ?? "", [path]);
  // ondes qui partent de la ville, en continu et sans à-coup
  const pulses = [0, 1, 2].map((k) => ((frame - 20 + k * 25) % 75) / 75);
  const grow = interpolate(frame, [26, 62], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const circle = geoCircle()
    .center(il.center)
    .radius(Math.max(0.01, (il.radiusKm / EARTH_KM) * (180 / Math.PI) * grow))();
  const circleD = path(circle) ?? "";
  const landIn = interpolate(frame, [0, 22], [0, 1], { ...clamp, easing: ease });
  const [px, py] = projection(il.center) ?? [cx, cy];
  const ringLabel = interpolate(frame, [62, 72], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Sfx at={26} name="whoosh" volume={0.45} />
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <defs>
          <clipPath id="mapclip">
            <circle cx={cx} cy={cy} r={530} />
          </clipPath>
        </defs>
        <g clipPath="url(#mapclip)" opacity={landIn}>
          <path d={landD} fill={ink} fillOpacity={0.1} stroke={ink} strokeOpacity={0.75} strokeWidth={2.2} strokeLinejoin="round" />
        </g>
        {pulses.map((q, k) => (frame < 20 ? null : (
          <path
            key={k}
            d={path(geoCircle().center(il.center).radius(Math.max(0.01, (il.radiusKm / EARTH_KM) * (180 / Math.PI) * q))()) ?? ""}
            fill="none"
            stroke={theme.accent}
            strokeWidth={4}
            opacity={(1 - q) * 0.7}
          />
        )))}
        <path d={circleD} fill={theme.accent} fillOpacity={0.14 * grow} stroke={theme.accent} strokeWidth={7} strokeDasharray="22 14" />
        <circle cx={px} cy={py} r={14 * spring({ frame: frame - 12, fps, config: { damping: 12 } })} fill={theme.accent} />
      </svg>
      <Label x={px + 24} y={py - 6} text={il.centerLabel} color={ink} size={40} p={interpolate(frame, [14, 22], [0, 1], clamp)} />
      {il.places.map((pl) => {
        const [x, y] = projection(pl.at) ?? [0, 0];
        const reached = pl.km / il.radiusKm;
        const p = interpolate(grow, [reached - 0.02, reached + 0.08], [0, 1], clamp);
        const s = spring({ frame: frame - 26 - Math.round(reached * 36), fps, config: { damping: 11 } });
        const right = x > cx + 120;
        return (
          <React.Fragment key={pl.name}>
            <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
              <circle cx={x} cy={y} r={11 * s * (p > 0 ? 1 : 0)} fill={ink} />
            </svg>
            <Label x={right ? x - 20 : x + 22} y={y} align={right ? "right" : "left"} text={`${pl.name} · ${pl.label}`} color={ink} size={36} p={p} />
          </React.Fragment>
        );
      })}
      <Label x={cx} y={cy + R + 46} align="center" text={il.ringLabel} color={theme.accent} size={52} p={ringLabel} />
    </AbsoluteFill>
  );
};

// Règle de hauteur dessinée à côté du sujet, avec l'ancien record en pointillé.
const HeightRuler: React.FC<{ il: Extract<Illus, { kind: "ruler" }>; theme: Theme; ink: string }> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const pxPerUnit = (il.bottom - il.top) / il.max;
  const grow = interpolate(frame, [14, 50], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const tip = il.bottom - (il.bottom - il.top) * grow;
  const value = Math.round(il.max * grow);
  const ticks = Array.from({ length: Math.floor(il.max / il.step) + 1 }, (_, i) => i * il.step);
  const refY = il.bottom - il.ref.value * pxPerUnit;
  const refP = draw(frame, 54, 16);
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      {(il.sujets ?? []).map((sj) => {
        const s = spring({ frame: frame - sj.at, fps, config: { damping: 17, mass: 0.8 } });
        const h = sj.valeur * pxPerUnit;
        return (
          <React.Fragment key={sj.src}>
            <Sfx at={sj.at + 2} name="whoosh" volume={0.35} />
            {frame >= sj.at ? (
              <Img
                src={staticFile(sj.src)}
                style={{ position: "absolute", left: sj.x, top: il.bottom - h, height: h, transform: `translate(-50%, ${(1 - s) * 420}px)`, opacity: Math.min(1, s * 1.6), filter: "grayscale(1) contrast(1.05) drop-shadow(0 16px 24px rgba(0,0,0,.28))" }}
              />
            ) : null}
          </React.Fragment>
        );
      })}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
        <path
          d={roughPath([[il.x, il.bottom], [il.x + 2, (il.bottom + il.top) / 2], [il.x, il.top]], "rul", 2)}
          pathLength={1}
          strokeDasharray="1 1"
          strokeDashoffset={1 - grow}
          stroke={theme.accent}
          strokeWidth={12}
          strokeLinecap="round"
          fill="none"
        />
        {ticks.map((t) => {
          const y = il.bottom - t * pxPerUnit;
          return y >= tip - 1 ? <line key={t} x1={il.x - 22} x2={il.x + 22} y1={y} y2={y} stroke={theme.accent} strokeWidth={8} strokeLinecap="round" /> : null;
        })}
        <line x1={il.refFrom} x2={il.refFrom + ((il.refLabel ? il.refLabel[0] : il.x + 40) - il.refFrom) * refP} y1={refY} y2={refY} stroke={ink} strokeWidth={6} strokeDasharray="18 14" />
      </svg>
      <div style={{ position: "absolute", left: il.x + 40, top: tip - 80, fontFamily: display, fontWeight: 600, fontSize: 150, letterSpacing: -5, color: ink, opacity: grow > 0 ? 1 : 0 }}>
        {value}
        <span style={{ fontSize: 80 }}>{"\u00A0"}m</span>
      </div>
      <Label x={il.refLabel?.[0] ?? il.refFrom} y={il.refLabel?.[1] ?? refY - 44} text={il.ref.label} color={ink} size={il.refLabel ? 60 : 36} p={interpolate(frame, [62, 72], [0, 1], clamp)} />
    </AbsoluteFill>
  );
};

// Tirages photo qui tombent l'un sur l'autre, chacun daté.
const PhotoStack: React.FC<{ il: Extract<Illus, { kind: "stack" }>; theme: Theme }> = ({ il, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      {il.photos.map((ph, i) => {
        const at = 6 + i * il.every;
        const s = spring({ frame: frame - at, fps, config: { damping: 15, mass: 0.7 } });
        if (frame < at) return <Sfx key={ph.src} at={at + 5} name="shutter-old" volume={0.55} />;
        const rot = [-6, 4, -3, 5, -2][i % 5];
        const x = [120, 300, 160, 330, 220][i % 5];
        return (
          <div
            key={ph.src}
            style={{
              position: "absolute",
              left: x,
              top: il.top + i * 34,
              width: 560,
              padding: "18px 18px 70px",
              backgroundColor: "#fff",
              boxShadow: "0 18px 40px rgba(0,0,0,.28)",
              transform: `translateY(${(1 - s) * -900}px) rotate(${rot + (1 - s) * 16}deg) scale(${1.25 - 0.25 * s})`,
            }}
          >
            <Img src={staticFile(ph.src)} style={{ width: "100%", height: 560, objectFit: "cover", objectPosition: "50% 30%", filter: "grayscale(1) contrast(1.3) brightness(0.92)" }} />
            <div style={{ position: "absolute", left: 22, bottom: 14, fontFamily: display, fontWeight: 600, fontSize: 38, letterSpacing: -0.8, color: theme.accent }}>{ph.date}</div>
            <Sfx at={at + 5} name="shutter-old" volume={0.55} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// Morse qui s'inscrit, puis le texte en clair et sa traduction.
const MORSE: Record<string, string> = {
  A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....", I: "..", J: ".---", K: "-.-", L: ".-..", M: "--",
  N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.", S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--..",
};
const MorseDecode: React.FC<{ il: Extract<Illus, { kind: "morse" }>; theme: Theme; ink: string }> = ({ il, theme, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const symbols = [...il.word].flatMap((ch) => [...(MORSE[ch] ?? ""), " "]);
  const shownSym = Math.floor(interpolate(frame, [8, 8 + symbols.length * 2], [0, symbols.length], clamp));
  const decodeAt = 12 + symbols.length * 2;
  const letters = Math.floor(interpolate(frame, [decodeAt, decodeAt + il.plain.length * 1.4], [0, il.plain.length], clamp));
  const tr = spring({ frame: frame - (decodeAt + il.plain.length * 1.4 + 6), fps, config: { damping: 14 } });
  let x = 0;
  return (
    <AbsoluteFill>
      {il.sound ? <Sfx at={0} name={il.sound} volume={0.6} /> : null}
      <Sfx at={decodeAt + il.plain.length * 1.4 + 6} name="mouse-click" volume={0.6} />
      <svg style={{ position: "absolute", left: 80, top: il.top, width: 920, height: 60, overflow: "visible" }}>
        {symbols.slice(0, shownSym).map((sym, i) => {
          const el =
            sym === "." ? <circle key={i} cx={x + 9} cy={30} r={9} fill={theme.accent} /> : sym === "-" ? <rect key={i} x={x} y={22} width={34} height={16} rx={8} fill={theme.accent} /> : null;
          x += sym === "." ? 26 : sym === "-" ? 46 : 22;
          return el;
        })}
      </svg>
      <div style={{ position: "absolute", left: 80, right: 80, top: il.top + 90, fontFamily: display, fontWeight: 600, fontSize: 62, letterSpacing: -1, color: ink, lineHeight: 1.1 }}>
        {il.plain.slice(0, letters)}
      </div>
      <div
        style={{
          position: "absolute",
          left: 80,
          top: il.top + 250,
          backgroundColor: theme.accent,
          color: "#fff",
          fontFamily: display,
          fontWeight: 600,
          fontSize: 46,
          letterSpacing: -0.6,
          padding: "10px 24px 14px",
          borderRadius: 14,
          transform: `rotate(-1.5deg) scale(${tr})`,
          transformOrigin: "0% 50%",
        }}
      >
        {il.translation}
      </div>
    </AbsoluteFill>
  );
};

// Carte régionale posée comme une feuille : villes, poussée ennemie, barrage dessiné.
const FrontMap: React.FC<{ il: Extract<Illus, { kind: "frontmap" }>; theme: Theme }> = ({ il, theme }) => {
  const frame = useCurrentFrame() - il.at;
  const { fps } = useVideoConfig();
  const W = 1000;
  const H = il.height;
  const projection = useMemo(
    () => geoAzimuthalEquidistant().rotate([-il.center[0], -il.center[1]]).scale(il.zoom * (180 / Math.PI)).translate([W / 2, H / 2]),
    [il.center, il.zoom, H],
  );
  const path = useMemo(() => geoPath(projection), [projection]);
  const landD = useMemo(() => path(land50 as unknown as FeatureCollection) ?? "", [path]);
  if (frame < 0) return <Sfx at={il.at} name="page-turn" volume={0.55} />;
  const s = spring({ frame, fps, config: { damping: 14, mass: 0.6 } });
  const slow = interpolate(frame, [0, 200], [1, 1.08]);
  const [fx, fy] = projection(il.push.from) ?? [0, 0];
  const [tx, ty] = projection(il.push.to) ?? [0, 0];
  // la poussée s'arrête avant la ville, puis un barrage rouge la bloque
  const stopX = fx + (tx - fx) * 0.55;
  const stopY = fy + (ty - fy) * 0.55;
  const arrowP = draw(frame, 16, 26);
  const ang = Math.atan2(stopY - fy, stopX - fx);
  const bar = draw(frame, 46, 10);
  const nx = -Math.sin(ang);
  const ny = Math.cos(ang);
  return (
    <div
      style={{
        position: "absolute",
        left: 40,
        top: il.top,
        width: W,
        height: H,
        backgroundColor: "#FFFCE1",
        boxShadow: "0 20px 40px rgba(0,0,0,.45)",
        transform: `translateY(${(1 - s) * -1300}px) rotate(${-1.5 + (1 - s) * 8}deg)`,
        overflow: "hidden",
      }}
    >
      <Sfx at={0} name="page-turn" volume={0.55} />
      <Sfx at={46} name="mouse-click" volume={0.6} />
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, transform: `scale(${slow})` }}>
        <rect width={W} height={H} fill="#E9E4CC" />
        <path d={landD} fill="#FFFCE1" stroke="#171717" strokeWidth={3} strokeLinejoin="round" />
        <path d={`M ${fx} ${fy} L ${fx + (stopX - fx) * arrowP} ${fy + (stopY - fy) * arrowP}`} stroke={theme.accent} strokeWidth={22} strokeLinecap="round" />
        {arrowP > 0.98 ? (
          <path
            d={`M ${stopX - Math.cos(ang - 0.5) * 60} ${stopY - Math.sin(ang - 0.5) * 60} L ${stopX} ${stopY} L ${stopX - Math.cos(ang + 0.5) * 60} ${stopY - Math.sin(ang + 0.5) * 60}`}
            stroke={theme.accent}
            strokeWidth={20}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : null}
        <path
          d={roughPath([[stopX + (stopX - fx) * 0.12 + nx * 130, stopY + (stopY - fy) * 0.12 + ny * 130], [stopX + (stopX - fx) * 0.12 - nx * 130 * (bar * 2 - 1), stopY + (stopY - fy) * 0.12 - ny * 130 * (bar * 2 - 1)]], "bar", 4)}
          stroke="#171717"
          strokeWidth={bar > 0 ? 26 : 0}
          strokeLinecap="round"
        />
        {il.cities.map((c) => {
          const [x, y] = projection(c.at) ?? [0, 0];
          return <circle key={c.name} cx={x} cy={y} r={16} fill="#171717" />;
        })}
      </svg>
      {il.cities.map((c, k) => {
        const [x, y] = projection(c.at) ?? [0, 0];
        return (
          <div key={c.name} style={{ position: "absolute", left: x + 26, top: y - 30, fontFamily: display, fontWeight: 600, fontSize: 46, color: "#171717", opacity: interpolate(frame, [6 + k * 4, 12 + k * 4], [0, 1], clamp) }}>
            {c.name}
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 30, bottom: 26, fontFamily: display, fontWeight: 600, fontSize: 48, color: theme.accent, opacity: interpolate(frame, [58, 66], [0, 1], clamp) }}>
        {il.push.label}
      </div>
    </div>
  );
};

export const IllusView: React.FC<{ il: AnyIllus; theme: Theme; ink: string }> = ({ il, theme, ink }) => {
  if (il.kind === "map") return <RadiusMap il={il} theme={theme} ink={ink} />;
  if (il.kind === "ruler") return <HeightRuler il={il} theme={theme} ink={ink} />;
  if (il.kind === "stack") return <PhotoStack il={il} theme={theme} />;
  if (il.kind === "frontmap") return <FrontMap il={il} theme={theme} />;
  if (il.kind === "morse") return <MorseDecode il={il} theme={theme} ink={ink} />;
  if (il.kind === "ephemeride" || il.kind === "compte" || il.kind === "solstice" || il.kind === "mois" || il.kind === "tranchees" || il.kind === "ciseaux" || il.kind === "tirs" || il.kind === "medaillons") return <ExplainIllusView il={il} theme={theme} ink={ink} />;
  if (il.kind === "lueurs" || il.kind === "tas" || il.kind === "balance" || il.kind === "cadran" || il.kind === "salle" || il.kind === "ecran" || il.kind === "pellicule" || il.kind === "boite") return <ObjetIllusView il={il} theme={theme} ink={ink} />;
  if (il.kind === "periple" || il.kind === "ligne" || il.kind === "feuillets" || il.kind === "semaines") return <CarteIllusView il={il} theme={theme} ink={ink} />;
  if (il.kind === "halo" || il.kind === "ampoule" || il.kind === "essais" || il.kind === "chute" || il.kind === "train" || il.kind === "rue" || il.kind === "ville") return <LumiereIllusView il={il} theme={theme} ink={ink} />;
  if (il.kind === "univers" || il.kind === "plaque" || il.kind === "battement" || il.kind === "etalons" || il.kind === "echelle" || il.kind === "lettre") return <CielIllusView il={il} theme={theme} ink={ink} />;
  if (il.kind === "nuits" || il.kind === "systeme" || il.kind === "ronde" || il.kind === "barreaux" || il.kind === "jumelles") return <JupiterIllusView il={il} theme={theme} ink={ink} />;
  if (il.kind === "liste" || il.kind === "banquet" || il.kind === "places" || il.kind === "maison" || il.kind === "mots") return <MemoireIllusView il={il} theme={theme} ink={ink} />;
  if (il.kind === "coupe" || il.kind === "souterrain" || il.kind === "lignemetro") return <MetroIllusView il={il} theme={theme} ink={ink} />;
  if (il.kind === "coupure" || il.kind === "recolle" || il.kind === "bagne" || il.kind === "juges" || il.kind === "manchette" || il.kind === "rotative" || il.kind === "fracture") return <AccuseIllusView il={il} theme={theme} ink={ink} />;
  if (il.kind === "frontiere" || il.kind === "legion" || il.kind === "des" || il.kind === "rivieres") return <RubiconIllusView il={il} theme={theme} ink={ink} />;
  if (il.kind === "perte" || il.kind === "oubli" || il.kind === "cellules" || il.kind === "hippocampe" || il.kind === "parfum" || il.kind === "hypno") return <SommeilIllusView il={il} theme={theme} ink={ink} />;
  if (il.kind === "cliche") return <RueIllusView il={il} theme={theme} ink={ink} />;
  if (il.kind === "derive" || il.kind === "dorsale" || il.kind === "ongle") return <TerreIllusView il={il} theme={theme} ink={ink} />;
  if (il.kind === "decroche" || il.kind === "malle") return <MuseeIllusView il={il} theme={theme} ink={ink} />;
  if (il.kind === "filet" || il.kind === "jetee" || il.kind === "risque" || il.kind === "tempete") return <ChantierIllusView il={il} theme={theme} ink={ink} />;
  if (il.kind === "annee" || il.kind === "emboites" || il.kind === "lingots" || il.kind === "envoi") return <AntiqueIllusView il={il} theme={theme} ink={ink} />;
  return <PhotoIllusView il={il} theme={theme} ink={ink} />;
};
