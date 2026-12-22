import { Episode } from "../reel/types";
import { avecVoix } from "../reel/voix";
import voix from "./treve-noel-1914.voix.json";

// « La trêve de Noël 1914 » (≈ 1 min).
// Sources : Imperial War Museums, The Real Story of the Christmas Truce ; National
// Geographic, The Christmas Truce of 1914: What historians say really happened
// (Wulverghem, lettre du caporal Wyatt) ; World History Encyclopedia ; Wikipédia,
// Christmas truce (environ 100 000 hommes, appel de Benoît XV, ordres de
// Smith-Dorrien et du 29 décembre, raids et tirs ordonnés à Noël 1915).
// Le football : des ballons tapés par endroits, l'ampleur reste discutée.
// Images : Wikimedia Commons, domaine public (public/treve-noel-1914/credits.json).
const n = "\u00A0";
const d = "treve-noel-1914";

const episode: Episode = {
  id: "treve-noel-1914",
  theme: "societe-politique",
  paper: `${d}/iln.jpg`,
  scenes: [
    {
      kind: "collage",
      frames: 220,
      mode: "dark",
      bigAvant: "GUERRE",
      big: "SILENCE",
      bigTop: 1180,
      bigDelay: 104,
      enter: { title: "stamp", band: "slap" },
      band: { src: `${d}/villiers.jpg`, top: 230, height: 900, rotate: -2, focus: [50, 28] },
      illus: { kind: "tirs", y: 330, h: 620, stop: 100 },
      doodles: [
        { kind: "sticker", x: 80, y: 1050, text: "Noël 1914", style: "red", rotate: -3, size: 76, at: 0 },
        { kind: "circle", cx: 590, cy: 560, rx: 230, ry: 300, at: 146 },
        { kind: "sticker", x: 540, y: 1040, text: `Aucun ordre${n}!`, rotate: 4, size: 76, at: 164 },
      ],
      caption: "Un soir de Noël, en pleine guerre, des milliers de soldats *arrêtent de tirer*. Personne ne leur en a donné *l'ordre*.",
      credit: "Dessin de Frederic Villiers",
    },
    {
      kind: "collage",
      frames: 191,
      mode: "light",
      transition: "push",
      date: "Front de Belgique",
      big: "SI PRÈS",
      bigTop: 330,
      enter: { title: "letters" },
      illus: { kind: "tranchees", top: 560, at: 44, dur: 46, gauche: "Britanniques", droite: "Allemands", metres: 30 },
      doodles: [
        { kind: "sticker", x: 70, y: 900, text: `«${n}Hello${n}!${n}»`, rotate: -4, size: 44, at: 130 },
        { kind: "sticker", x: 750, y: 900, text: `«${n}Guten Tag${n}!${n}»`, rotate: 4, size: 40, at: 150 },
      ],
      caption: `En Belgique, les tranchées sont parfois à *30${n}mètres* l'une de l'autre. Assez près pour *s'entendre parler*.`,
    },
    {
      kind: "collage",
      frames: 173,
      mode: "dark",
      transition: "split",
      date: "7 décembre 1914",
      big: "TRÊVE ?",
      bigTop: 330,
      enter: { title: "type", cut: "rise" },
      cut: { src: `${d}/cut/benoit.png`, height: 850, bottom: 1440 },
      doodles: [
        { kind: "sticker", x: 70, y: 700, text: "Benoît XV", style: "red", rotate: -4, size: 54, at: 40 },
        { kind: "sticker", x: 560, y: 1090, text: "Refusé", style: "red", rotate: -9, size: 120, at: 120 },
      ],
      caption: "Début décembre, le pape Benoît XV demande une *trêve*. Les gouvernements ne *suivent pas*.",
      credit: "Photo : Giuseppe Felici",
    },
    {
      kind: "collage",
      frames: 261,
      mode: "dark",
      transition: "zoom",
      date: "Le soir du 24",
      illus: { kind: "tranchees", top: 560, at: 34, dur: 40, gauche: "Britanniques", droite: "Allemands", nuit: true, chant: 98, reponse: 182 },
      doodles: [
        { kind: "sticker", x: 470, y: 420, text: `«${n}Stille Nacht…${n}»`, style: "red", rotate: 3, size: 58, at: 116 },
        { kind: "sticker", x: 80, y: 560, text: `«${n}The First Noel…${n}»`, rotate: -3, size: 54, at: 200 },
      ],
      caption: `Mais ce soir-là, des *sapins* s'allument côté allemand. Un chant s'élève${n}: *Douce nuit*. En face, les Britanniques *répondent*.`,
    },
    {
      kind: "collage",
      frames: 183,
      mode: "light",
      transition: "tear",
      date: "25 décembre, au matin",
      big: "SANS ARMES",
      bigTop: 1090,
      bigDelay: 34,
      enter: { title: "wipe", band: "drop" },
      band: { src: `${d}/groupe-2.jpg`, top: 260, height: 760, rotate: 2, focus: [40, 40] },
      doodles: [
        { kind: "arrow", from: [150, 1010], to: [330, 800], at: 100 },
        { kind: "sticker", x: 60, y: 960, text: "Allemands et Britanniques", rotate: -3, size: 50, at: 112 },
        { kind: "sticker", x: 500, y: 1300, text: "Au milieu du front", style: "red", rotate: 3, size: 52, at: 140 },
      ],
      caption: "Au matin, des hommes sortent *sans armes*. Ils avancent dans le no man's land, et se *serrent la main*.",
      credit: "Photo : 25 décembre 1914, IWM",
    },
    {
      kind: "collage",
      frames: 213,
      mode: "dark",
      transition: "flash",
      enter: { cut: "drop" },
      cut: { src: `${d}/cut/boite.png`, height: 470, bottom: 900, x: 270 },
      illus: {
        kind: "stack",
        top: 250,
        every: 108,
        photos: [
          { src: `${d}/friede.jpg`, date: "Noël 1914" },
          { src: `${d}/bairnsfather.jpg`, date: "Bairnsfather, témoin" },
        ],
      },
      doodles: [
        { kind: "sticker", x: 80, y: 1050, text: "Tabac", style: "red", rotate: -5, size: 62, at: 26 },
        { kind: "sticker", x: 350, y: 1170, text: "Chocolat", rotate: 3, size: 62, at: 48 },
        { kind: "sticker", x: 660, y: 1050, text: "Boutons", style: "red", rotate: 5, size: 62, at: 72 },
        { kind: "sticker", x: 90, y: 1290, text: `Coupe de cheveux${n}!`, style: "stamp", rotate: -3, size: 72, at: 150 },
      ],
      caption: "On échange du tabac, du chocolat, des *boutons d'uniforme*. Un mitrailleur anglais *coupe même les cheveux* d'un Allemand.",
    },
    {
      kind: "collage",
      frames: 158,
      mode: "light",
      transition: "push",
      illus: {
        kind: "stack",
        top: 250,
        every: 66,
        photos: [
          { src: `${d}/groupe-1-detail.jpg`, date: "No man's land" },
          { src: `${d}/journal-foot.jpg`, date: "Presse anglaise" },
        ],
      },
      doodles: [
        { kind: "circle", cx: 590, cy: 400, rx: 300, ry: 62, at: 92 },
        { kind: "sticker", x: 80, y: 1080, text: `«${n}Football entre les lignes${n}»`, style: "red", rotate: -3, size: 54, at: 104 },
        { kind: "sticker", x: 330, y: 1210, text: "Lettre d'un caporal anglais", rotate: 2, size: 46, at: 126 },
      ],
      caption: "On enterre aussi les *morts*,\u00A0ensemble. Et par endroits, on tape dans un *ballon*.",
      credit: "IWM · presse britannique",
    },
    {
      kind: "collage",
      frames: 162,
      mode: "dark",
      transition: "split",
      big: `100${n}000`,
      count: { to: 100000 },
      bigTop: 270,
      enter: { title: "letters" },
      illus: { kind: "proportion", top: 580, total: 200, lit: 200, cols: 20, legende: "Un point = 500 soldats" },
      doodles: [{ kind: "sticker", x: 260, y: 1190, text: "Ailleurs, on se bat", style: "stamp", rotate: -4, size: 62, at: 98 }],
      caption: "Environ *cent mille* soldats auraient participé. Mais ailleurs, les *combats continuent*.",
    },
    {
      kind: "collage",
      frames: 160,
      mode: "light",
      transition: "tear",
      date: "Fin décembre 1914",
      big: "INTERDIT",
      bigTop: 330,
      bigDelay: 40,
      enter: { title: "stamp", cut: "slide" },
      cut: { src: `${d}/cut/smith-dorrien.png`, height: 860, bottom: 1440 },
      doodles: [
        { kind: "sticker", x: 60, y: 1130, text: "Général Smith-Dorrien", style: "red", rotate: -3, size: 50, at: 24 },
        { kind: "sticker", x: 370, y: 1270, text: `Ordre allemand${n}: 29 décembre`, rotate: 3, size: 42, at: 92 },
      ],
      caption: "Les généraux *s'inquiètent*. Des deux côtés, fraterniser avec l'ennemi devient *interdit*.",
      credit: "Horace Smith-Dorrien",
    },
    {
      kind: "collage",
      frames: 268,
      mode: "dark",
      transition: "zoom",
      big: "1915",
      bigTop: 250,
      enter: { title: "letters", band: "unroll" },
      band: { src: `${d}/officiers.jpg`, top: 580, height: 640, rotate: -2, focus: [50, 60] },
      doodles: [
        { kind: "sticker", x: 620, y: 520, text: "Trêve interdite", style: "red", rotate: 5, size: 62, at: 52 },
        { kind: "circle", cx: 560, cy: 890, rx: 330, ry: 150, at: 140 },
        { kind: "sticker", x: 80, y: 1200, text: `1914${n}: la seule de cette ampleur`, rotate: -3, size: 54, at: 176 },
      ],
      caption: "À Noël 1915, l'artillerie doit *empêcher* toute trêve. Celle de 1914 ne se reproduira *jamais* à cette échelle.",
      credit: "Photo : Noël 1914, IWM",
      signoff: true,
    },
  ],
};

export const treveNoel1914 = avecVoix(episode, voix);
