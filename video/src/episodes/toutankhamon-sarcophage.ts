import { Episode } from "../reel/types";
import { avecVoix } from "../reel/voix";
import voix from "./toutankhamon-sarcophage.voix.json";

// « Un roi sous huit enveloppes » (≈ 1 min 10).
// Sources : Griffith Institute, Oxford, journal de Howard Carter, 3 janvier 1924 (cordes coupées,
// troisième puis quatrième chapelle, sarcophage intact) ; ministère égyptien du Tourisme et des
// Antiquités (trois cercueils, le dernier en or massif, 110,4 kg) ; Smarthistory (masque de
// 10,23 kg, mort vers 18 ans, règne vers 1332-1323 av. J.-C.) ; Wikipédia, Tutankhamun's mummy
// (cercueil d'or ouvert le 28 octobre 1925).
// Photos : Harry Burton et autres, Wikimedia Commons, domaine public (public/toutankhamon-sarcophage/credits.json).
const n = "\u00A0";
const d = "toutankhamon-sarcophage";
const LA = -1; // enveloppe déjà en place
const PAS = 9999; // enveloppe pas encore atteinte

const episode: Episode = {
  id: d,
  theme: "histoire",
  paper: `${d}/portes-c.jpg`,
  scenes: [
    {
      kind: "collage",
      frames: 236,
      mode: "dark",
      bigAvant: "UN ROI",
      big: "OR MASSIF",
      bigTop: 230,
      bigDelay: 96,
      enter: { title: "stamp" },
      illus: { kind: "emboites", cy: 870, echelle: 0.86, couches: [LA, 8, 16, 24, 34, 44, 54, 100] },
      doodles: [
        { kind: "sticker", x: 60, y: 1190, text: "8 enveloppes", rotate: -4, size: 66, at: 40 },
        { kind: "sticker", x: 400, y: 1290, text: `Jamais vue${n}!`, style: "red", rotate: 3, size: 66, at: 158 },
      ],
      caption: "Un seul roi, caché sous *huit enveloppes*. La dernière est en *or massif*. Et personne ne l'avait encore vue.",
    },
    {
      kind: "collage",
      frames: 242,
      mode: "light",
      transition: "tear",
      date: "Vallée des Rois, Égypte",
      enter: { band: "unroll", cut: "slide" },
      band: { src: `${d}/burton1.jpg`, top: 280, height: 640, rotate: -2, focus: [50, 70] },
      cut: { src: `${d}/cut/carter.png`, height: 930, bottom: 1440, x: 170 },
      doodles: [
        { kind: "sticker", x: 70, y: 420, text: "1 an de fouilles", rotate: -4, size: 58, at: 84 },
        { kind: "sticker", x: 70, y: 980, text: "Howard Carter", style: "red", rotate: -3, size: 58, at: 112 },
        { kind: "sticker", x: 60, y: 1180, text: `Où est le roi${n}?`, rotate: 3, size: 68, at: 192 },
      ],
      caption: "Vallée des Rois, en Égypte. Depuis plus d'un an, *Howard Carter* vide le tombeau de Toutânkhamon. Il n'a *pas encore vu le roi*.",
      credit: "Howard Carter, 1924",
    },
    {
      kind: "collage",
      frames: 251,
      mode: "dark",
      transition: "split",
      date: "La chambre funéraire",
      big: "ENCORE UN",
      bigTop: 1110,
      bigDelay: 192,
      enter: { title: "letters", band: "slap" },
      band: { src: `${d}/toit.jpg`, top: 280, height: 800, rotate: 2, focus: [50, 45] },
      doodles: [
        { kind: "sticker", x: 80, y: 410, text: "Un coffre de bois doré", rotate: -4, size: 54, at: 40 },
        { kind: "sticker", x: 500, y: 540, text: "Il remplit la pièce", rotate: 4, size: 52, at: 88 },
        { kind: "sticker", x: 90, y: 980, text: "Carter ouvre les portes", style: "red", rotate: -2, size: 52, at: 158 },
      ],
      caption: "Dans la chambre funéraire, un *coffre de bois doré* remplit presque toute la pièce. Carter ouvre ses portes, et il en trouve *un autre*.",
      credit: "Photo Harry Burton",
    },
    {
      kind: "collage",
      frames: 222,
      mode: "light",
      transition: "push",
      big: `3${n}000 ANS`,
      bigTop: 1080,
      bigDelay: 166,
      enter: { title: "stamp", band: "drop" },
      band: { src: `${d}/sceau.jpg`, top: 290, height: 740, rotate: -2, focus: [60, 50] },
      doodles: [
        { kind: "sticker", x: 80, y: 340, text: "La corde encore nouée", rotate: -4, size: 54, at: 46 },
        { kind: "circle", cx: 745, cy: 640, rx: 180, ry: 160, at: 88 },
        { kind: "sticker", x: 560, y: 860, text: "Sceau intact", style: "red", rotate: 4, size: 68, at: 100 },
        { kind: "sticker", x: 90, y: 960, text: "Personne n'y a touché", rotate: -2, size: 54, at: 146 },
      ],
      caption: `Sur les portes suivantes, la corde est encore nouée, et *le sceau intact*. Personne ne l'a touchée depuis *plus de 3${n}000 ans*.`,
      credit: "Photo Harry Burton",
    },
    {
      kind: "collage",
      frames: 203,
      mode: "dark",
      transition: "tear",
      date: "3 janvier 1924",
      enter: { band: "unroll" },
      band: { src: `${d}/moment.jpg`, top: 280, height: 560, rotate: -2, focus: [50, 30] },
      illus: { kind: "emboites", cy: 1100, echelle: 0.48, couches: [LA, LA, 122, 162, PAS, PAS, PAS, PAS], compteur: [50, 1010] },
      doodles: [
        { kind: "sticker", x: 70, y: 410, text: "Il coupe les cordes", style: "red", rotate: -4, size: 58, at: 74 },
        { kind: "sticker", x: 740, y: 960, text: "Le 3e", rotate: 4, size: 62, at: 130 },
        { kind: "sticker", x: 740, y: 1120, text: "Le 4e", rotate: -3, size: 62, at: 168 },
      ],
      caption: "Le 3 janvier 1924, Carter *coupe les cordes*. Un *troisième* coffre, puis *un quatrième*.",
      credit: "Photo Harry Burton",
    },
    {
      kind: "collage",
      frames: 151,
      mode: "light",
      transition: "flash",
      big: `INTACT${n}!`,
      bigTop: 1090,
      bigDelay: 104,
      enter: { title: "stamp", band: "slap" },
      band: { src: `${d}/portes-c.jpg`, top: 280, height: 780, rotate: 2, focus: [50, 60] },
      doodles: [
        { kind: "sticker", x: 80, y: 330, text: "Les dernières portes", rotate: -4, size: 56, at: 18 },
        { kind: "sticker", x: 420, y: 930, text: "Un sarcophage de pierre", style: "red", rotate: 3, size: 50, at: 62 },
      ],
      caption: "Derrière les dernières portes, *un sarcophage de pierre*. Il est *intact*.",
      credit: "Les portes ouvertes, photo Harry Burton",
    },
    {
      kind: "collage",
      frames: 264,
      mode: "dark",
      transition: "zoom",
      illus: { kind: "emboites", cy: 800, echelle: 0.84, couches: [LA, LA, LA, LA, LA, 74, 106, 138], compteur: [50, 1200], loin: 44, zoom: 1.25 },
      doodles: [
        { kind: "sticker", x: 60, y: 300, text: `Pas fini${n}!`, style: "red", rotate: -4, size: 66, at: 14 },
        { kind: "sticker", x: 560, y: 400, text: "À l'image du roi", rotate: 4, size: 52, at: 92 },
        { kind: "sticker", x: 480, y: 1120, text: "Des poupées russes", rotate: -3, size: 54, at: 148 },
        { kind: "sticker", x: 480, y: 1240, text: "Près de 2 ans d'attente", style: "red", rotate: 2, size: 48, at: 196 },
      ],
      caption: "Mais ce n'est *pas fini*. À l'intérieur, *trois cercueils* à l'image du roi, emboîtés comme des *poupées russes*. Il faudra près de *deux ans* pour tout ouvrir.",
    },
    {
      kind: "collage",
      frames: 132,
      mode: "light",
      transition: "split",
      big: `110${n}KG`,
      bigTop: 270,
      bigDelay: 26,
      enter: { title: "stamp" },
      illus: { kind: "lingots", bas: 1180, at: 12, every: 6 },
      doodles: [
        { kind: "sticker", x: 80, y: 640, text: "Autant que 9 lingots", rotate: -3, size: 56, at: 52 },
        { kind: "sticker", x: 480, y: 1230, text: `En or massif${n}!`, style: "red", rotate: 3, size: 66, at: 84 },
      ],
      caption: "Le dernier pèse *110 kilos*. Et il est en *or massif*.",
    },
    {
      kind: "collage",
      frames: 217,
      mode: "dark",
      transition: "flash",
      enter: { band: "drop" },
      band: { src: `${d}/masque2.jpg`, top: 280, height: 900, rotate: -1.5, focus: [50, 22] },
      doodles: [
        { kind: "sticker", x: 70, y: 340, text: "Enfin, son visage", rotate: -4, size: 62, at: 44 },
        { kind: "sticker", x: 560, y: 940, text: "Un masque d'or", style: "red", rotate: 4, size: 58, at: 104 },
        { kind: "sticker", x: 80, y: 1050, text: "Plus de 10 kg", rotate: -3, size: 66, at: 134 },
        { kind: "sticker", x: 430, y: 1190, text: "Posé sur la momie", rotate: 2, size: 58, at: 174 },
      ],
      caption: "À l'intérieur, enfin, *le visage du roi* : un *masque d'or* de plus de dix kilos, posé sur sa momie.",
      credit: "Photo Harry Burton",
    },
    {
      kind: "collage",
      frames: 218,
      mode: "dark",
      transition: "push",
      illus: { kind: "ecran", top: 420, vues: [{ src: `${d}/coffin-carter.jpg`, at: 0, focus: [45, 50] }, { src: `${d}/cercueil-couleur.jpg`, at: 118, focus: [0, 40], couleur: true }] },
      doodles: [
        { kind: "sticker", x: 80, y: 300, text: "Mort vers 18 ans", rotate: -4, size: 62, at: 24 },
        { kind: "sticker", x: 410, y: 1060, text: "Moins de 10 ans de règne", rotate: 3, size: 48, at: 76 },
        { kind: "sticker", x: 110, y: 1190, text: "Le plus célèbre des pharaons", style: "red", rotate: -2, size: 54, at: 138 },
      ],
      caption: "Toutânkhamon est mort vers *18 ans*, après moins de dix ans de règne. C'est aujourd'hui *le plus célèbre* des pharaons.",
      credit: "Carter et le cercueil d'or, 1925",
      signoff: true,
    },
  ],
};

export const toutankhamonSarcophage = avecVoix(episode, voix);
