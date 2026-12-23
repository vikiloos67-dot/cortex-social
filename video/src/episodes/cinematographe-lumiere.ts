import { Episode } from "../reel/types";
import { avecVoix } from "../reel/voix";
import voix from "./cinematographe-lumiere.voix.json";

// « La salle presque vide du premier cinéma » (≈ 1 min).
// Sources : Institut Lumière ; Google Arts & Culture (appareil à trois fonctions, machine à
// coudre) ; Wikipédia, Salon indien du Grand Café (dix films, sans le train) ; National
// Geographic (16 images par seconde, kinétoscope) ; Le cerveau à tous les niveaux, McGill
// (33 entrées payées, police les jours suivants, refus d'Antoine Lumière à Méliès) ;
// Loiperdinger (panique du train : légende). « Né » : première projection publique payante
// des Lumière ; les Skladanowsky ont projeté à Berlin en novembre 1895.
// Images : Wikimedia Commons, domaine public (public/cinematographe-lumiere/credits.json).
const n = "\u00A0";
const d = "cinematographe-lumiere";
const entiere = (iw: number, h: number) => ({ iw, cols: 1, rangs: 1, w: iw, h, x0: 0, y0: 0, dx: 0, dy: 0 });

const episode: Episode = {
  id: d,
  theme: "cinema-musique",
  paper: `${d}/affiche-brispot.jpg`,
  scenes: [
    {
      kind: "collage",
      frames: 236,
      mode: "dark",
      bigAvant: `SALLE${n}VIDE`,
      big: `LA${n}FOULE`,
      bigTop: 240,
      bigDelay: 170,
      enter: { title: "stamp" },
      illus: { kind: "salle", top: 660, rangs: 7, sieges: 10, ecart: 104, occupes: 12, at: 12, dur: 60, foule: 168 },
      doodles: [
        { kind: "sticker", x: 80, y: 492, text: "La naissance du cinéma", style: "red", rotate: -3, size: 54, at: 26 },
        { kind: "sticker", x: 330, y: 1150, text: `Police appelée${n}!`, rotate: 3, size: 62, at: 184 },
      ],
      caption: "Le soir où le *cinéma est né*, la salle était *presque vide*. Quelques jours plus tard, la police devait contenir *la foule*.",
    },
    {
      kind: "collage",
      frames: 264,
      mode: "light",
      transition: "push",
      date: "28 décembre 1895",
      big: `33${n}ENTRÉES`,
      bigTop: 1130,
      bigDelay: 216,
      enter: { title: "stamp", band: "unroll" },
      band: { src: `${d}/affiche-brispot.jpg`, top: 270, height: 800, rotate: -2, focus: [50, 45] },
      doodles: [
        { kind: "sticker", x: 80, y: 900, text: "Au sous-sol du Grand Café", rotate: -3, size: 52, at: 122 },
        { kind: "sticker", x: 700, y: 330, text: `1${n}franc`, style: "red", rotate: 5, size: 80, at: 174 },
      ],
      caption: "Paris, le 28 décembre 1895. Au sous-sol du *Grand Café*, la place coûte *un franc*. *Trente-trois* personnes payent.",
      credit: "Affiche d'Henri Brispot, 1896",
    },
    {
      kind: "collage",
      frames: 193,
      mode: "light",
      transition: "tear",
      big: `UN${n}SEUL`,
      bigTop: 250,
      bigDelay: 106,
      enter: { title: "letters" },
      illus: { kind: "boite", top: 600, at: 100, every: 12 },
      doodles: [
        { kind: "sticker", x: 90, y: 540, text: "Le kinétoscope d'Edison", style: "red", rotate: -3, size: 54, at: 26 },
      ],
      caption: "Les images animées *existent déjà*. Mais chez Edison, on les regarde *seul*, penché sur une boîte.",
    },
    {
      kind: "collage",
      frames: 163,
      mode: "dark",
      transition: "split",
      big: "ENSEMBLE",
      bigTop: 270,
      bigDelay: 104,
      enter: { title: "wipe", cut: "rise" },
      cut: { src: `${d}/cut/freres.png`, height: 940, bottom: 1440, x: 0 },
      doodles: [
        { kind: "sticker", x: 60, y: 760, text: "Auguste", rotate: -4, size: 56, at: 20 },
        { kind: "sticker", x: 790, y: 700, text: "Louis", style: "red", rotate: 4, size: 56, at: 34 },
        { kind: "sticker", x: 330, y: 1190, text: "Sur un écran", rotate: -2, size: 62, at: 66 },
      ],
      caption: "Les frères Lumière, eux, les projettent sur *un écran*. Toute une salle regarde *ensemble*.",
    },
    {
      kind: "collage",
      frames: 199,
      mode: "light",
      transition: "push",
      big: "TROIS EN UN",
      bigTop: 230,
      bigDelay: 88,
      enter: { title: "stamp", band: "slap" },
      band: { src: `${d}/projection.png`, top: 440, height: 880, rotate: 1, focus: [50, 0] },
      doodles: [
        { kind: "circle", cx: 790, cy: 690, rx: 170, ry: 190, at: 26 },
        { kind: "sticker", x: 60, y: 890, text: "Comme une machine à coudre", rotate: -3, size: 46, at: 50 },
        { kind: "sticker", x: 60, y: 1030, text: "Filmer", style: "red", rotate: -5, size: 62, at: 116 },
        { kind: "sticker", x: 380, y: 1110, text: "Copier", style: "red", rotate: 3, size: 62, at: 138 },
        { kind: "sticker", x: 680, y: 1190, text: "Projeter", style: "red", rotate: -3, size: 62, at: 164 },
      ],
      caption: "Leur mécanisme s'inspire de la *machine à coudre*. Un seul appareil *filme*, *tire les copies* et *projette*.",
    },
    {
      kind: "collage",
      frames: 112,
      mode: "dark",
      transition: "zoom",
      illus: { kind: "pellicule", src: `${d}/arroseur.png`, x: 720, dur: 100, grille: entiere(500, 377) },
      doodles: [
        { kind: "sticker", x: 70, y: 520, text: "16", style: "red", rotate: -5, size: 230, at: 12 },
        { kind: "sticker", x: 60, y: 880, text: "images par seconde", rotate: 3, size: 58, at: 28 },
      ],
      caption: "Seize images *par seconde*, et l'œil croit au *mouvement*.",
    },
    {
      kind: "collage",
      frames: 246,
      mode: "dark",
      transition: "flash",
      big: `10${n}FILMS`,
      bigTop: 240,
      enter: { title: "letters" },
      illus: {
        kind: "ecran",
        top: 520,
        vues: [
          { src: `${d}/forgerons.png`, at: 0, titre: "Moins d'une minute" },
          { src: `${d}/sortie.png`, at: 97, titre: "La sortie de l'usine" },
          { src: `${d}/bebe.jpg`, at: 154, titre: "Le repas de bébé" },
          { src: `${d}/arroseur.png`, at: 190, titre: "Le jardinier" },
        ],
      },
      doodles: [],
      caption: "Au programme, *dix films* de moins d'une minute. Des ouvriers *sortent de l'usine*. Un *bébé* mange. Un jardinier se fait *arroser*.",
    },
    {
      kind: "collage",
      frames: 206,
      mode: "light",
      transition: "tear",
      big: "LÉGENDE",
      bigTop: 1090,
      bigDelay: 144,
      enter: { title: "stamp", band: "unroll" },
      band: { src: `${d}/train.png`, top: 300, height: 760, rotate: -2, focus: [55, 50] },
      doodles: [
        { kind: "sticker", x: 80, y: 330, text: `Tout le monde fuit${n}?`, rotate: -4, size: 58, at: 36 },
        { kind: "sticker", x: 470, y: 920, text: "Pas au programme", style: "red", rotate: 4, size: 58, at: 88 },
      ],
      caption: `Et le *train* qui aurait fait fuir le public${n}? Il n'est *pas au programme* ce soir-là. Et la panique est sans doute une *légende*.`,
      credit: "L'Arrivée d'un train à La Ciotat",
    },
    {
      kind: "collage",
      frames: 216,
      mode: "dark",
      transition: "split",
      big: "REFUSÉ",
      bigTop: 250,
      bigDelay: 166,
      enter: { title: "stamp", cut: "rise" },
      cut: { src: `${d}/cut/melies2.png`, height: 960, bottom: 1440, x: -200 },
      illus: { kind: "medaillons", x: 830, d: 380, y: 940, at: 166, every: 10, photos: [{ src: `${d}/antoine.jpg`, nom: "Antoine Lumière" }] },
      doodles: [
        { kind: "sticker", x: 60, y: 1290, text: "Georges Méliès, magicien", rotate: -3, size: 52, at: 48 },
        { kind: "sticker", x: 560, y: 610, text: "Il veut l'acheter", style: "red", rotate: 4, size: 54, at: 108 },
      ],
      caption: `Dans la salle, un magicien${n}: *Georges Méliès*. Il veut *acheter* l'appareil. Le père des Lumière *refuse*.`,
    },
    {
      kind: "collage",
      frames: 212,
      mode: "light",
      transition: "zoom",
      big: `LA${n}LUNE`,
      bigTop: 1080,
      bigDelay: 142,
      enter: { title: "letters" },
      illus: { kind: "medaillons", y: 690, d: 700, at: 8, every: 10, photos: [{ src: `${d}/lune.jpg` }] },
      doodles: [
        { kind: "sticker", x: 80, y: 320, text: "Sa propre caméra", style: "red", rotate: -4, size: 58, at: 44 },
        { kind: "sticker", x: 330, y: 960, text: `Sept ans plus tard${n}: 1902`, rotate: 3, size: 58, at: 94 },
      ],
      caption: "Alors Méliès *bricole* sa propre caméra. Sept ans plus tard, il envoie le cinéma *sur la Lune*.",
      credit: "Le Voyage dans la Lune, Georges Méliès",
      signoff: true,
    },
  ],
};

export const cinematographeLumiere = avecVoix(episode, voix);
