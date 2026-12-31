import { Episode } from "../reel/types";
import { avecVoix } from "../reel/voix";
import voix from "./rubicon-cesar.voix.json";

// « César franchit le Rubicon » (≈ 1 min 14).
// Sources : Wikipedia, « Crossing the Rubicon » (janvier 49 av. J.-C., treizième légion, crime puni
// de mort, « alea iacta est » rapporté par Suétone) et « Rubicon » (petite rivière, Fiumicino reconnu
// en 1933 après des siècles de débat, Pisciatello et Uso candidats) ; National Geographic, « How
// Julius Caesar started a big war by crossing a small stream » (ordre du Sénat, nuit, fuite de Pompée,
// guerre civile jusqu'en 45 av. J.-C.). La phrase de César est rapportée, d'où « il aurait ».
// Une légion compte environ 5 000 hommes en théorie. Cartes schématiques.
// Images : Wikimedia Commons, domaine public et CC0 (public/rubicon-cesar/credits.json).
const n = "\u00A0";
const d = "rubicon-cesar";
const passage = { src: `${d}/boulanger.jpg`, ratio: 1280 / 1264 };

const episode: Episode = {
  id: d,
  theme: "histoire",
  paper: `${d}/pinelli.jpg`,
  scenes: [
    {
      kind: "collage",
      frames: 256,
      mode: "dark",
      bigAvant: "INTERDIT",
      big: "IL PASSE",
      bigTop: 220,
      bigDelay: 104,
      enter: { title: "stamp" },
      illus: { kind: "cliche", ...passage, top: 500, hauteur: 760, deja: true, etapes: [{ at: 0, x: 0.5, y: 0.4, z: 1.05 }, { at: 20, dur: 36, x: 0.25, y: 0.95, z: 1.5 }, { at: 92, dur: 34, x: 0.5, y: 0.2, z: 1.9 }, { at: 160, dur: 40, x: 0.5, y: 0.4, z: 1.05 }] },
      doodles: [
        { kind: "sticker", x: 80, y: 465, text: "Une petite rivière", rotate: -3, size: 60, at: 14 },
        { kind: "sticker", x: 540, y: 1170, text: "Peine de mort", style: "red", rotate: 3, size: 64, at: 52 },
        { kind: "sticker", x: 80, y: 1290, text: "La fin d'une république", rotate: -2, size: 62, at: 176 },
      ],
      caption: "Traverser cette petite rivière, c'était *risquer la mort*. *Jules César* l'a fait quand même. Et la République romaine ne s'en est *jamais remise*.",
      credit: "Gustave Boulanger, 1854",
    },
    {
      kind: "collage",
      frames: 251,
      mode: "light",
      transition: "push",
      date: "Janvier 49 av. J.-C.",
      big: "CÉSAR",
      bigTop: 290,
      bigDelay: 20,
      enter: { cut: "rise", title: "letters" },
      cut: { src: `${d}/cut/cesar.png`, height: 920, bottom: 1440, x: 0 },
      doodles: [
        { kind: "sticker", x: 60, y: 660, text: "49 avant", rotate: -4, size: 62, at: 50 },
        { kind: "sticker", x: 710, y: 780, text: "La Gaule", rotate: 4, size: 68, at: 112 },
        { kind: "sticker", x: 690, y: 890, text: `conquise${n}!`, rotate: 2, size: 62, at: 126 },
        { kind: "sticker", x: 80, y: 1270, text: "Rome a peur de lui", style: "red", rotate: -3, size: 68, at: 186 },
      ],
      caption: "Janvier, 49 avant Jésus-Christ. César vient de conquérir *la Gaule*. À Rome, ses ennemis *ont peur* de lui.",
    },
    {
      kind: "collage",
      frames: 168,
      mode: "dark",
      transition: "tear",
      illus: { kind: "cliche", src: `${d}/senat.jpg`, ratio: 960 / 596, top: 350, hauteur: 850, etapes: [{ at: 0, x: 0.5, y: 0.5, z: 1 }, { at: 40, dur: 40, x: 0.2, y: 0.55, z: 1.5 }, { at: 100, dur: 34, x: 0.84, y: 0.75, z: 1.7 }] },
      doodles: [
        { kind: "sticker", x: 80, y: 310, text: "Le Sénat ordonne", rotate: -3, size: 64, at: 20 },
        { kind: "sticker", x: 300, y: 1130, text: `«${n}Abandonne ton armée${n}»`, rotate: 2, size: 52, at: 56 },
        { kind: "sticker", x: 180, y: 1260, text: "Obéir, c'est tout perdre", style: "red", rotate: -2, size: 60, at: 112 },
      ],
      caption: `Le Sénat lui donne un ordre${n}: *abandonner son armée*. S'il obéit, il *perd tout*.`,
      credit: "Le Sénat, par Cesare Maccari, 1880",
    },
    {
      kind: "collage",
      frames: 283,
      mode: "light",
      transition: "split",
      illus: { kind: "frontiere", top: 400, hauteur: 830, at: 66, marche: 160, interdit: 214 },
      doodles: [
        { kind: "sticker", x: 610, y: 560, text: "Le Rubicon", style: "red", rotate: 3, size: 66, at: 88 },
        { kind: "sticker", x: 80, y: 330, text: "La loi est claire", rotate: -3, size: 62, at: 130 },
        { kind: "sticker", x: 200, y: 1285, text: `Avec ses soldats${n}: la mort`, rotate: -2, size: 56, at: 222 },
      ],
      caption: `Entre sa province et l'Italie coule un ruisseau${n}: *le Rubicon*. La loi est claire. Un général qui le franchit *avec ses soldats* risque la peine de mort.`,
      credit: "Carte schématique",
    },
    {
      kind: "collage",
      frames: 212,
      mode: "dark",
      transition: "flash",
      illus: { kind: "legion", top: 340, hauteur: 900, at: 62, dur: 70 },
      doodles: [
        { kind: "sticker", x: 80, y: 290, text: "La nuit, sur la rive", rotate: -3, size: 60, at: 20 },
        { kind: "sticker", x: 540, y: 1040, text: "Une seule légion", rotate: 3, size: 50, at: 96 },
        { kind: "sticker", x: 300, y: 1240, text: "César hésite", style: "red", rotate: -2, size: 78, at: 178 },
      ],
      caption: "Une nuit, César arrive *sur la rive*. Il n'a qu'*une seule légion*, environ 5 000 hommes. *Il hésite*.",
      credit: "Schéma : un bouclier pour cent hommes",
    },
    {
      kind: "collage",
      frames: 166,
      mode: "light",
      transition: "push",
      illus: [
        { kind: "cliche", src: `${d}/pinelli.jpg`, ratio: 960 / 712, top: 330, hauteur: 700, etapes: [{ at: 0, x: 0.35, y: 0.45, z: 1.3 }, { at: 12, dur: 40, x: 0.55, y: 0.45, z: 1 }] },
        { kind: "des", bas: 1240, at: 66 },
      ],
      doodles: [
        { kind: "sticker", x: 80, y: 290, text: "Il avance", style: "red", rotate: -4, size: 80, at: 16 },
        { kind: "sticker", x: 290, y: 1290, text: "Alea jacta est", rotate: -2, size: 72, at: 108 },
      ],
      caption: `Puis *il avance*. Et il aurait lancé cette phrase${n}: *le sort en est jeté*.`,
      credit: "Bartolomeo Pinelli, vers 1820",
    },
    {
      kind: "collage",
      frames: 174,
      mode: "dark",
      transition: "tear",
      bigAvant: "PANIQUE",
      big: "POMPÉE FUIT",
      bigTop: 230,
      bigDelay: 76,
      enter: { cut: "slide", title: "stamp" },
      cut: { src: `${d}/cut/pompee.png`, height: 760, bottom: 1330, x: 130 },
      doodles: [
        { kind: "sticker", x: 70, y: 520, text: `À Rome, on s'enfuit${n}!`, rotate: -3, size: 56, at: 24 },
        { kind: "sticker", x: 60, y: 880, text: "Son rival", rotate: -5, size: 66, at: 84 },
        { kind: "arrow", from: [330, 1130], to: [90, 1200], at: 104 },
        { kind: "sticker", x: 330, y: 1290, text: "Et le Sénat avec lui", style: "red", rotate: 2, size: 62, at: 124 },
      ],
      caption: "À Rome, c'est *la panique*. *Pompée*, son grand rival, s'enfuit avec une partie du Sénat.",
    },
    {
      kind: "collage",
      frames: 231,
      mode: "light",
      transition: "zoom",
      illus: { kind: "stack", top: 340, every: 146, photos: [{ src: `${d}/yvon.jpg`, date: "49 à 45 av. J.-C." }, { src: `${d}/mort.jpg`, date: "15 mars 44 av. J.-C." }] },
      doodles: [
        { kind: "sticker", x: 80, y: 300, text: "4 ans de guerre civile", rotate: -3, size: 58, at: 22 },
        { kind: "sticker", x: 420, y: 1130, text: "Dictateur à vie", rotate: 3, size: 66, at: 86 },
        { kind: "sticker", x: 140, y: 1260, text: "Assassiné", style: "red", rotate: -3, size: 86, at: 172 },
      ],
      caption: "La guerre civile dure *quatre ans*. César gagne, et devient *dictateur à vie*. Quelques semaines plus tard, il est *assassiné*.",
      credit: "Adolphe Yvon, 1875 ; Jean-Léon Gérôme",
    },
    {
      kind: "collage",
      frames: 170,
      mode: "dark",
      transition: "split",
      bigAvant: "RÉPUBLIQUE",
      big: "EMPIRE",
      bigTop: 230,
      bigDelay: 70,
      enter: { cut: "drop", title: "wipe" },
      cut: { src: `${d}/cut/auguste.png`, height: 800, bottom: 1330, x: 0 },
      doodles: [
        { kind: "sticker", x: 80, y: 520, text: "C'est fini", rotate: -4, size: 66, at: 26 },
        { kind: "sticker", x: 660, y: 640, text: "Auguste", rotate: 4, size: 76, at: 82 },
        { kind: "sticker", x: 230, y: 1280, text: "Le premier empereur", style: "red", rotate: -2, size: 66, at: 116 },
      ],
      caption: "Mais la République *ne reviendra pas*. Son héritier, *Auguste*, devient le premier empereur.",
      credit: "Metropolitan Museum",
    },
    {
      kind: "collage",
      frames: 308,
      mode: "light",
      transition: "push",
      bigAvant: `OÙ EST-IL${n}?`,
      big: "SANS RETOUR",
      bigTop: 230,
      bigDelay: 200,
      enter: { title: "letters" },
      illus: { kind: "rivieres", top: 500, at: 44, every: 24, elu: 150 },
      doodles: [
        { kind: "sticker", x: 540, y: 520, text: "Des siècles de doute", rotate: 3, size: 48, at: 110 },
        { kind: "sticker", x: 200, y: 1310, text: "Franchir le Rubicon", style: "red", rotate: -2, size: 68, at: 178 },
      ],
      caption: `Et le Rubicon${n}? Pendant des siècles, on ne savait même plus *quelle rivière* c'était. Mais son nom est resté${n}: *franchir le Rubicon*, c'est ne plus pouvoir faire demi-tour.`,
      credit: "Schéma",
      signoff: true,
    },
  ],
};

export const rubiconCesar = avecVoix(episode, voix);
