import { Episode } from "../reel/types";
import { avecVoix } from "../reel/voix";
import voix from "./palais-memoire.voix.json";

// « Le palais de mémoire » (≈ 1 min 14).
// Sources : Stanford Encyclopedia of Philosophy, « Ancient Imagery Mnemonics » (Simonide, le banquet
// en Thessalie, le toit, les places ; Cicéron et Quintilien, les orateurs qui se promènent en pensée
// dans un bâtiment) ; EurekAlert et Stanford Medicine, étude de Dresler et al., Neuron, mars 2017
// (72 mots, 26 retenus avant, 62 après 40 jours de 30 minutes). L'histoire de Simonide est une
// tradition rapportée par Cicéron, quatre siècles plus tard.
// Images : Wikimedia Commons, domaine public et CC0 (public/palais-memoire/credits.json).
const n = "\u00A0";
const d = "palais-memoire";

const episode: Episode = {
  id: d,
  theme: "psychologie-esprit",
  paper: `${d}/ciceron.jpg`,
  scenes: [
    {
      kind: "collage",
      frames: 239,
      mode: "dark",
      bigAvant: "TOUT RETENIR",
      big: `2${n}500 ANS`,
      bigTop: 220,
      bigDelay: 104,
      enter: { title: "stamp" },
      illus: { kind: "liste", top: 480, at: 0, every: 8 },
      doodles: [
        { kind: "sticker", x: 90, y: 1240, text: "Sans rien oublier", rotate: -4, size: 62, at: 64 },
        { kind: "sticker", x: 470, y: 455, text: "Une seule méthode", rotate: 3, size: 58, at: 120 },
        { kind: "sticker", x: 250, y: 1100, text: "Née d'une catastrophe", style: "red", rotate: -3, size: 64, at: 178 },
      ],
      caption: `Vous pouvez apprendre *une longue liste*, et ne plus l'oublier. La méthode a *2${n}500 ans*. Et elle est née d'une *catastrophe*.`,
    },
    {
      kind: "collage",
      frames: 223,
      mode: "light",
      transition: "push",
      date: "Grèce antique",
      enter: { band: "unroll" },
      band: { src: `${d}/banquet.jpg`, top: 300, height: 660, rotate: -2, focus: [52, 50] },
      illus: { kind: "medaillons", x: 300, d: 380, y: 880, at: 60, every: 10, photos: [{ src: `${d}/tete.jpg`, nom: "Simonide" }] },
      doodles: [
        { kind: "sticker", x: 560, y: 960, text: "Il chante", rotate: 3, size: 66, at: 92 },
        { kind: "sticker", x: 540, y: 1080, text: "au banquet", rotate: -2, size: 66, at: 112 },
        { kind: "sticker", x: 540, y: 1230, text: `Dehors${n}!`, style: "red", rotate: 4, size: 84, at: 172 },
      ],
      caption: "Grèce antique. Le poète *Simonide* chante à un banquet, devant les invités. Soudain, *on l'appelle dehors*.",
      credit: "Tableau d'Anselm Feuerbach",
    },
    {
      kind: "collage",
      frames: 176,
      mode: "light",
      transition: "zoom",
      illus: { kind: "banquet", top: 420, toit: 66 },
      doodles: [
        { kind: "sticker", x: 640, y: 330, text: "Il sort", rotate: 4, size: 70, at: 12 },
        { kind: "sticker", x: 130, y: 600, text: "Le toit s'effondre", style: "red", rotate: -4, size: 70, at: 88 },
        { kind: "sticker", x: 200, y: 1260, text: "Aucun survivant", rotate: 2, size: 66, at: 128 },
      ],
      caption: "Il sort. Et derrière lui, *le toit s'effondre*. Tous les invités sont *écrasés*.",
    },
    {
      kind: "collage",
      frames: 242,
      mode: "dark",
      transition: "flash",
      illus: { kind: "places", cy: 820, yeux: 78, at: 138, every: 8 },
      doodles: [
        { kind: "sticker", x: 80, y: 350, text: "Méconnaissables", rotate: -4, size: 62, at: 28 },
        { kind: "sticker", x: 330, y: 780, text: "Il ferme les yeux", rotate: 2, size: 60, at: 92 },
        { kind: "sticker", x: 330, y: 1230, text: `Tous les noms${n}!`, style: "red", rotate: -3, size: 72, at: 212 },
      ],
      caption: "Les corps sont *méconnaissables*. Alors Simonide *ferme les yeux*. Il revoit *la place de chacun*, et il retrouve *tous les noms*.",
    },
    {
      kind: "collage",
      frames: 150,
      mode: "light",
      transition: "tear",
      bigAvant: "LES LISTES",
      big: "LES LIEUX",
      bigTop: 220,
      bigDelay: 94,
      illus: [
        { kind: "liste", top: 480, at: 2, every: 0, oubli: 40, fin: 88 },
        { kind: "maison", top: 470, at: 92, echelle: 0.82 },
      ],
      doodles: [
        { kind: "sticker", x: 90, y: 1230, text: "On les oublie", rotate: -3, size: 62, at: 50 },
        { kind: "sticker", x: 480, y: 1290, text: "On les retient", style: "red", rotate: 3, size: 66, at: 112 },
      ],
      caption: `Il vient de comprendre une chose${n}: on *oublie les listes*, mais on *retient les lieux*.`,
    },
    {
      kind: "collage",
      frames: 217,
      mode: "light",
      transition: "push",
      illus: { kind: "maison", top: 380, numeros: true, objets: [92, 160, null, null] },
      doodles: [
        { kind: "sticker", x: 80, y: 300, text: `Essayez${n}!`, style: "red", rotate: -4, size: 76, at: 10 },
        { kind: "sticker", x: 560, y: 320, text: "Votre maison", rotate: 3, size: 60, at: 42 },
        { kind: "sticker", x: 120, y: 955, text: "Un pain géant", rotate: -2, size: 48, at: 112 },
        { kind: "sticker", x: 590, y: 945, text: "Du lait partout", rotate: 2, size: 48, at: 178 },
      ],
      caption: "Essayez. Imaginez *votre maison*. Devant la porte, *un pain géant*. Dans le couloir, *une rivière de lait*.",
      credit: "La Laitière, Vermeer",
    },
    {
      kind: "collage",
      frames: 232,
      mode: "light",
      transition: "flash",
      illus: { kind: "maison", top: 380, at: -1, numeros: true, objets: [0, 0, 28, 112] },
      doodles: [
        { kind: "sticker", x: 560, y: 320, text: `Devant la télé${n}!`, rotate: 3, size: 54, at: 56 },
        { kind: "sticker", x: 90, y: 360, text: "Des œufs au lit", rotate: -4, size: 54, at: 132 },
        { kind: "sticker", x: 180, y: 1335, text: "Absurde, donc inoubliable", style: "red", rotate: -2, size: 58, at: 174 },
      ],
      caption: "Sur le canapé, *un poisson* regarde la télé. Dans votre lit, *des œufs partout*. Plus c'est *absurde*, plus ça reste.",
    },
    {
      kind: "collage",
      frames: 218,
      mode: "dark",
      transition: "tear",
      date: "Rome",
      enter: { band: "slap" },
      band: { src: `${d}/ciceron.jpg`, top: 290, height: 560, rotate: -2, focus: [12, 60] },
      illus: { kind: "maison", top: 850, at: 92, echelle: 0.56, visite: [104, 130, 156, 182] },
      doodles: [
        { kind: "circle", cx: 150, cy: 690, rx: 80, ry: 140, at: 26 },
        { kind: "sticker", x: 330, y: 400, text: "Cicéron", rotate: 4, size: 68, at: 34 },
        { kind: "sticker", x: 560, y: 740, text: `Sans notes${n}!`, style: "red", rotate: -3, size: 62, at: 64 },
        { kind: "sticker", x: 60, y: 1340, text: "Pièce après pièce", rotate: -3, size: 52, at: 150 },
      ],
      caption: "À Rome, les orateurs apprenaient ainsi *leurs discours*. En parlant, ils se promenaient *dans leur tête*, pièce après pièce.",
      credit: "Fresque de Cesare Maccari",
    },
    {
      kind: "collage",
      frames: 264,
      mode: "dark",
      transition: "split",
      date: "Étude de 2017",
      illus: { kind: "mots", top: 540, at: 100, dur: 70, avant: 214 },
      doodles: [
        { kind: "sticker", x: 80, y: 1310, text: "40 jours d'entraînement", rotate: -3, size: 56, at: 58 },
        { kind: "sticker", x: 610, y: 250, text: "Des débutants", rotate: 3, size: 52, at: 112 },
        { kind: "sticker", x: 540, y: 790, text: `Avant${n}: 26`, style: "red", rotate: 3, size: 82, at: 226 },
      ],
      caption: "Et *la science confirme*. Après 40 jours d'entraînement, des débutants retiennent *62 mots sur 72*. Avant, c'était *26*.",
      credit: "Dresler et al., Neuron, 2017",
    },
    {
      kind: "collage",
      frames: 263,
      mode: "light",
      transition: "push",
      illus: { kind: "maison", top: 380, numeros: true, visite: [80, 108, 137, 167], objets: [94, 122, 151, 178] },
      doodles: [
        { kind: "sticker", x: 80, y: 300, text: `À vous${n}!`, style: "red", rotate: -4, size: 76, at: 12 },
        { kind: "sticker", x: 540, y: 320, text: "Le tour de la maison", rotate: 3, size: 52, at: 44 },
        { kind: "sticker", x: 220, y: 1335, text: `Vous n'avez rien oublié${n}!`, style: "red", rotate: -2, size: 58, at: 204 },
      ],
      caption: `Et vous${n}? Refaites *le tour de la maison*. *La porte*. *Le couloir*. *Le canapé*. *Le lit*. Vous avez déjà *tout retenu*.`,
      signoff: true,
    },
  ],
};

export const palaisMemoire = avecVoix(episode, voix);
