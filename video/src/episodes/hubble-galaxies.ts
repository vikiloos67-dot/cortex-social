import { Episode } from "../reel/types";
import { avecVoix } from "../reel/voix";
import voix from "./hubble-galaxies.voix.json";

// « Le jour où l'Univers est devenu immense » (≈ 1 min 10).
// Sources : NASA, « Hubble views the star that changed the Universe » (plaque des 5 et 6 octobre
// 1923, N barré, VAR!, période de 31,4 jours, télescope de 100 pouces) ; Discover Magazine,
// « January 1, 1925 » (930 000 années-lumière, lettre à Shapley, séance de Washington) ;
// Astronomy, « How Edwin Hubble won the Great Debate » (débat de 1920, Voie lactée de Shapley :
// 300 000 années-lumière) ; APS News, décembre 2017 (loi de Leavitt).
// La distance admise aujourd'hui est d'environ 2,5 millions d'années-lumière.
// Images : Wikimedia Commons, domaine public (public/hubble-galaxies/credits.json).
const n = "\u00A0";
const d = "hubble-galaxies";

const episode: Episode = {
  id: d,
  theme: "sciences",
  paper: `${d}/tableau.jpg`,
  scenes: [
    {
      kind: "collage",
      frames: 218,
      mode: "dark",
      bigAvant: `L'UNIVERS${n}?`,
      big: "IMMENSE",
      bigTop: 230,
      bigDelay: 150,
      enter: { title: "stamp" },
      illus: { kind: "univers", src: `${d}/spirale.jpg`, cx: 540, cy: 850, r: 330, at: 6, sort: 140 },
      doodles: [
        { kind: "sticker", x: 80, y: 500, text: "Notre galaxie", rotate: -4, size: 60, at: 40 },
        { kind: "sticker", x: 540, y: 1170, text: `Et rien d'autre${n}?`, rotate: 3, size: 62, at: 86 },
        { kind: "sticker", x: 130, y: 1260, text: "Une photo change tout", style: "red", rotate: -2, size: 58, at: 164 },
      ],
      caption: "Il y a cent ans, beaucoup pensaient que notre galaxie était *tout l'Univers*. *Une seule photo* a tout changé.",
      credit: "Image : galaxie M51, NASA",
    },
    {
      kind: "collage",
      frames: 229,
      mode: "light",
      transition: "push",
      date: "Andromède",
      enter: { band: "drop" },
      band: { src: `${d}/nebuleuse.jpg`, top: 290, height: 900, rotate: -2, focus: [50, 45] },
      doodles: [
        { kind: "circle", cx: 600, cy: 740, rx: 250, ry: 300, at: 40 },
        { kind: "sticker", x: 80, y: 420, text: "Une tache floue", rotate: -4, size: 62, at: 62 },
        { kind: "sticker", x: 90, y: 1060, text: `Tout proche${n}?`, rotate: -3, size: 64, at: 136 },
        { kind: "sticker", x: 560, y: 1190, text: `Très loin${n}?`, style: "red", rotate: 4, size: 72, at: 178 },
      ],
      caption: `Dans le ciel, une *tache floue* intrigue : Andromède. Un nuage tout proche, ou *un autre monde*, très loin${n}?`,
      credit: "Photo d'Isaac Roberts, 1888",
    },
    {
      kind: "collage",
      frames: 184,
      mode: "dark",
      transition: "split",
      date: "1920",
      big: "LE DÉBAT",
      bigTop: 300,
      bigDelay: 34,
      enter: { title: "wipe", cut: "slide" },
      cut: { src: `${d}/cut/shapley.png`, height: 860, bottom: 1440, x: -190 },
      illus: { kind: "univers", src: `${d}/spirale.jpg`, cx: 810, cy: 830, r: 170, at: 104 },
      doodles: [
        { kind: "sticker", x: 560, y: 560, text: "Contre Heber Curtis", rotate: 3, size: 46, at: 56 },
        { kind: "sticker", x: 540, y: 1120, text: `Tout est là-dedans${n}!`, style: "red", rotate: -3, size: 50, at: 126 },
      ],
      caption: "En 1920, deux astronomes *s'affrontent*. Pour *Harlow Shapley*, tout tient dans la Voie lactée.",
      credit: "Harlow Shapley",
    },
    {
      kind: "collage",
      frames: 202,
      mode: "light",
      transition: "tear",
      date: "Mont Wilson, Californie",
      big: `2,50${n}MÈTRES`,
      bigTop: 1090,
      bigDelay: 142,
      enter: { title: "letters", cut: "rise", band: "slap" },
      cut: { src: `${d}/cut/hubble.png`, height: 830, bottom: 1080, x: 260 },
      band: { src: `${d}/dome-nb.jpg`, top: 330, height: 700, rotate: -2, focus: [30, 40] },
      doodles: [
        { kind: "sticker", x: 80, y: 400, text: "Edwin Hubble", rotate: -4, size: 62, at: 16 },
        { kind: "sticker", x: 80, y: 860, text: "Le plus puissant du monde", style: "red", rotate: -2, size: 46, at: 66 },
        { kind: "sticker", x: 330, y: 1020, text: "Le miroir du télescope", rotate: 2, size: 52, at: 128 },
      ],
      caption: "Edwin Hubble, lui, utilise *le plus puissant télescope* du monde. Son miroir mesure *deux mètres cinquante*.",
    },
    {
      kind: "collage",
      frames: 246,
      mode: "dark",
      transition: "flash",
      date: "Octobre 1923",
      illus: { kind: "plaque", src: `${d}/plaque.jpg`, top: 330, largeur: 720, at: 72, barre: 162, variable: 190 },
      doodles: [
        { kind: "sticker", x: 560, y: 1080, text: "La plaque photo", rotate: 3, size: 54, at: 40 },
        { kind: "sticker", x: 90, y: 1190, text: `Une étoile bizarre${n}!`, style: "red", rotate: -3, size: 60, at: 118 },
      ],
      caption: `En octobre 1923, il photographie Andromède. Une étoile *le surprend*. Il barre sa note, et écrit : *variable*${n}!`,
      credit: "Reconstitution, d'après une photo de 1888",
    },
    {
      kind: "collage",
      frames: 220,
      mode: "dark",
      transition: "push",
      illus: [
        { kind: "battement", top: 330, at: 10, dur: 190 },
        { kind: "medaillons", x: 830, d: 330, y: 500, at: 150, every: 10, photos: [{ src: `${d}/leavitt.png` }] },
      ],
      doodles: [
        { kind: "sticker", x: 80, y: 300, text: "Elle clignote", rotate: -4, size: 62, at: 26 },
        { kind: "sticker", x: 590, y: 690, text: "Henrietta Leavitt", style: "red", rotate: 3, size: 50, at: 168 },
      ],
      caption: "Sa lumière monte et descend en *31 jours*. Et ce rythme, une femme a appris à le lire : *Henrietta Leavitt*.",
    },
    {
      kind: "collage",
      frames: 223,
      mode: "dark",
      transition: "split",
      illus: { kind: "etalons", top: 280, at: -6, loin: 112, dur: 60 },
      doodles: [
        { kind: "sticker", x: 500, y: 900, text: `La distance${n}!`, style: "red", rotate: -3, size: 72, at: 184 },
      ],
      caption: "Plus ces étoiles *battent lentement*, plus elles sont puissantes. On compare avec leur éclat vu d'ici, et on trouve *leur distance*.",
    },
    {
      kind: "collage",
      frames: 187,
      mode: "dark",
      transition: "zoom",
      illus: { kind: "echelle", src: `${d}/andromede-couleur.jpg`, top: 290, at: 14, dur: 66, compare: 98 },
      doodles: [{ kind: "sticker", x: 400, y: 1240, text: "Hors de notre galaxie", style: "red", rotate: 3, size: 54, at: 140 }],
      caption: `Résultat : *930${n}000 années-lumière*. Plus de *trois fois* la Voie lactée imaginée par Shapley.`,
      credit: "Andromède, NASA et ESA",
    },
    {
      kind: "collage",
      frames: 194,
      mode: "light",
      transition: "tear",
      illus: { kind: "lettre", top: 400, at: 10, dur: 70, dechire: 142, entete: "À Harlow Shapley", lignes: ["J'ai trouvé une étoile", "variable dans", "la nébuleuse", "d'Andromède."] },
      doodles: [
        { kind: "sticker", x: 80, y: 290, text: "Hubble écrit", rotate: -4, size: 64, at: 14 },
        { kind: "sticker", x: 110, y: 1040, text: "« La lettre qui a détruit", style: "red", rotate: -2, size: 58, at: 112 },
        { kind: "sticker", x: 420, y: 1160, text: "mon univers »", style: "red", rotate: 2, size: 72, at: 150 },
      ],
      caption: "Hubble *lui écrit*. En lisant, Shapley aurait dit : voici la lettre qui a *détruit mon univers*.",
    },
    {
      kind: "collage",
      frames: 290,
      mode: "dark",
      transition: "push",
      date: "1er janvier 1925",
      illus: {
        kind: "ecran",
        top: 400,
        vues: [
          { src: `${d}/russell.jpg`, at: 0, focus: [50, 30] },
          { src: `${d}/andromede-couleur.jpg`, at: 138, focus: [29, 50], couleur: true },
          { src: `${d}/profond.jpg`, at: 200, focus: [50, 80], couleur: true },
        ],
      },
      doodles: [
        { kind: "sticker", x: 80, y: 1060, text: "Lue par Henry Russell", rotate: -3, size: 52, at: 44 },
        { kind: "sticker", x: 620, y: 420, text: "Washington", rotate: 4, size: 56, at: 90 },
        { kind: "sticker", x: 90, y: 1060, text: "Une galaxie entière", rotate: -3, size: 64, at: 154 },
        { kind: "sticker", x: 270, y: 1190, text: "Des centaines de milliards", style: "red", rotate: 2, size: 54, at: 220 },
      ],
      caption: "Le 1er janvier 1925, la découverte est présentée à Washington. Andromède est *une galaxie*. Il en existe des *centaines de milliards*.",
      signoff: true,
    },
  ],
};

export const hubbleGalaxies = avecVoix(episode, voix);
