import React from "react";
import { AbsoluteFill, Img, random, staticFile } from "remotion";
import { roughPath } from "./reel/hand";
import { display, THEMES, ThemeSlug } from "./reel/theme";
import { Grain } from "./reel/ui";

// Bannière YouTube, 2560×1440. YouTube la recadre selon l'écran :
//   télévision : tout ; ordinateur : 2560×423 au centre ; mobile : 1546×423 au centre.
// Le titre et la signature restent donc dans x 507-2053, y 509-931.
const CREME = "#FFFCE1";
const FOND = "#0E100F";

const dechire = (graine: string, amp: number, pas = 70) => {
  const haut: string[] = [];
  const bas: string[] = [];
  for (let i = 0; i <= pas; i++) {
    const x = (i / pas) * 100;
    haut.push(`${x}% ${amp + (random(`${graine}h${i}`) - 0.5) * amp * 2}%`);
    bas.push(`${100 - x}% ${100 - amp + (random(`${graine}b${i}`) - 0.5) * amp * 2}%`);
  }
  // côté droit déchiré aussi, pour les bandes qui s'arrêtent dans l'image
  const droite = Array.from({ length: 16 }, (_, i) => `${99 + (random(`${graine}d${i}`) - 0.5) * 2}% ${amp + ((i + 1) / 17) * (100 - 2 * amp)}%`);
  return `polygon(${[...haut, ...droite, ...bas].join(",")})`;
};

// Bande de papier déchiré, avec sa tranche claire.
const Papier: React.FC<{
  src: string; graine: string; left: number; top: number; width: number; height: number;
  rotate: number; focus?: string; tranche?: string; amp?: number; filter?: string;
}> = ({ src, graine, left, top, width, height, rotate, focus = "50% 50%", tranche = CREME, amp = 5, filter = "grayscale(1) contrast(1.12)" }) => (
  <div style={{ position: "absolute", left, top, width, height, transform: `rotate(${rotate}deg)`, filter: "drop-shadow(0 16px 26px rgba(0,0,0,.5))" }}>
    <div style={{ position: "absolute", inset: -16, backgroundColor: tranche, clipPath: dechire(`${graine}t`, amp) }} />
    <div style={{ position: "absolute", inset: 0, clipPath: dechire(graine, amp), overflow: "hidden" }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: focus, filter }} />
    </div>
  </div>
);

const Sujet: React.FC<{ src: string; left: number; top: number; height: number; rotate?: number; flip?: boolean; filter?: string }> = ({
  src, left, top, height, rotate = 0, flip, filter = "grayscale(1) contrast(1.1)",
}) => (
  <Img
    src={staticFile(src)}
    style={{ position: "absolute", left, top, height, transform: `rotate(${rotate}deg) scaleX(${flip ? -1 : 1})`, filter: `${filter} drop-shadow(0 18px 26px rgba(0,0,0,.55))` }}
  />
);

const Pastille: React.FC<{ theme: ThemeSlug; left: number; top: number; rotate: number; texte?: string }> = ({ theme, left, top, rotate, texte }) => (
  <div
    style={{
      position: "absolute", left, top, transform: `rotate(${rotate}deg)`, backgroundColor: THEMES[theme].accent, color: "#fff",
      fontFamily: display, fontWeight: 600, fontSize: 34, letterSpacing: -0.7, padding: "6px 18px 10px", borderRadius: 11, whiteSpace: "nowrap",
      boxShadow: "0 8px 18px rgba(0,0,0,.35)",
    }}
  >
    {texte ?? THEMES[theme].label}
  </div>
);

const Trait: React.FC<{ pts: [number, number][]; graine: string; theme: ThemeSlug; w?: number }> = ({ pts, graine, theme, w = 11 }) => (
  <path d={roughPath(pts, graine, 3)} stroke={THEMES[theme].accent} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
);
const arc = (cx: number, cy: number, rx: number, ry: number, de: number, a: number, n = 24): [number, number][] =>
  Array.from({ length: n + 1 }, (_, k) => {
    const t = ((de + ((a - de) * k) / n) * Math.PI) / 180;
    return [cx + Math.cos(t) * rx, cy + Math.sin(t) * ry];
  });
const incline = (pts: [number, number][], cx: number, cy: number, deg: number): [number, number][] => {
  const t = (deg * Math.PI) / 180;
  return pts.map(([x, y]) => [cx + (x - cx) * Math.cos(t) - (y - cy) * Math.sin(t), cy + (x - cx) * Math.sin(t) + (y - cy) * Math.cos(t)]);
};
const Dessin: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 2560 1440" style={{ position: "absolute", inset: 0, width: 2560, height: 1440 }}>{children}</svg>
);

const TITRE: React.CSSProperties = {
  position: "absolute", left: 536, fontFamily: display, fontWeight: 600, fontSize: 216, lineHeight: "216px",
  letterSpacing: -216 * 0.045, color: CREME, whiteSpace: "pre",
};

export const Banniere: React.FC<{ reperes?: boolean }> = ({ reperes }) => (
  <AbsoluteFill style={{ backgroundColor: FOND, overflow: "hidden" }}>
    <Img
      src={staticFile("eiffel/journal-le-temps-1887-b.jpg")}
      style={{ position: "absolute", left: -120, top: -900, width: 2800, opacity: 0.1, filter: "invert(1)", transform: "rotate(-3deg)" }}
    />

    {/* Haut : visible sur téléviseur */}
    <Papier src="banniere/vague.jpg" graine="vague" left={-60} top={-60} width={1180} height={440} rotate={-2.5} focus="50% 25%" amp={2.6} />
    <Sujet src="banniere/cut/saturne.png" left={1250} top={105} height={250} rotate={-12} />
    <Sujet src="eiffel/cut/tour-1909.png" left={1858} top={24} height={790} />

    {/* Gauche */}
    <Sujet src="banniere/cut/herodote.png" left={-22} top={516} height={690} />
    <Sujet src="banniere/cut/curie.png" left={150} top={538} height={630} />

    {/* Titre, puis la jeune fille à la perle devant */}
    <div style={{ ...TITRE, top: 506 }}>LE SAVIEZ-</div>
    <div style={{ ...TITRE, top: 690 }}>VOUS ?</div>

    {/* Droite */}
    <Sujet src="banniere/cut/beethoven.png" left={1880} top={528} height={740} />
    <Sujet src="banniere/cut/aldrin.png" left={2262} top={520} height={820} />
    <Sujet src="banniere/cut/perle.png" left={1580} top={514} height={740} />

    {/* Bas : la carte recouvre la coupe des sujets */}
    <Papier src="banniere/carte-monde.jpg" graine="carte" left={-60} top={1080} width={2700} height={480} rotate={1.2} focus="50% 40%" amp={2.4} />

    <Dessin>
      <Trait graine="orbite" theme="sciences" pts={incline(arc(1564, 230, 400, 185, -110, 262, 34), 1564, 230, -12)} />
      <Trait graine="souligne" theme="histoire" w={14} pts={[[548, 910], [700, 902], [860, 910], [1010, 902], [1130, 907]]} />
    </Dessin>

    <div
      style={{
        position: "absolute", left: 1232, top: 724, transform: "rotate(-3deg)", backgroundColor: CREME, color: "#171717",
        clipPath: dechire("signature", 4, 14), padding: "18px 30px 24px", fontFamily: display, fontWeight: 600, fontSize: 44, lineHeight: "47px", letterSpacing: -1,
      }}
    >
      Une
      <br />
      connaissance
      <br />
      par jour
    </div>

    <Pastille theme="histoire" left={22} top={862} rotate={-4} />
    <Pastille theme="sciences" left={336} top={872} rotate={3} />
    <Pastille theme="arts-design" left={1760} top={862} rotate={-3} />
    <Pastille theme="cinema-musique" left={2090} top={868} rotate={3} texte="Musique" />
    <Pastille theme="voyages-decouvertes" left={2316} top={868} rotate={-3} texte="Découvertes" />

    <Grain opacity={0.1} />

    {reperes ? (
      <>
        <div style={{ position: "absolute", left: 0, top: 508.5, width: 2560, height: 423, outline: "4px solid #0f0" }} />
        <div style={{ position: "absolute", left: 507, top: 508.5, width: 1546, height: 423, outline: "4px solid #ff0" }} />
      </>
    ) : null}
  </AbsoluteFill>
);
