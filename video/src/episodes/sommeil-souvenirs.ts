import { Episode } from "../reel/types";
import { avecVoix } from "../reel/voix";
import voix from "./sommeil-souvenirs.voix.json";

// « Votre cerveau révise pendant que vous dormez » (≈ 1 min 14).
// Sources : Yoo, Walker et al., Nature Neuroscience 2007, et ScienceNOW 2006 (environ 40 % de mots
// retenus en moins après une nuit sans sommeil) ; Jenkins et Dallenbach 1924, décrits par The
// Psychologist (BPS, 2017) et Rasch et Born, Physiological Reviews 2013 (deux participants, syllabes
// sans signification, 1 à 8 heures ; sommeil profond surtout en début de nuit ; passage de
// l'hippocampe au néocortex) ; MIT News, 17 août 1994 (Wilson et McNaughton, trois rats) ; Nature
// News, 8 mars 2007 (Rasch, Born, université de Lübeck : 97 % contre 86 %, sommeil profond seulement).
// Les courbes et l'enclos du rat sont des schémas, sans valeurs mesurées.
// Images : Wikimedia Commons, domaine public (public/sommeil-souvenirs/credits.json).
const n = "\u00A0";
const d = "sommeil-souvenirs";

const episode: Episode = {
  id: d,
  theme: "sante-corps",
  paper: `${d}/gray739.jpg`,
  scenes: [
    {
      kind: "collage",
      frames: 248,
      mode: "dark",
      bigAvant: "NUIT BLANCHE",
      big: "IL RÉVISE",
      bigTop: 220,
      bigDelay: 188,
      enter: { title: "stamp", cut: "rise" },
      cut: { src: `${d}/cut/fetti.png`, height: 620, bottom: 1400, x: 0 },
      illus: { kind: "perte", top: 470, at: 44 },
      doodles: [
        { kind: "sticker", x: 590, y: 800, text: `−40${n}% de mots`, style: "red", rotate: 4, size: 58, at: 62 },
        { kind: "sticker", x: 80, y: 1290, text: "Votre cerveau travaille", rotate: -3, size: 60, at: 138 },
      ],
      caption: `Une seule nuit blanche, et vous retenez environ *40${n}% de mots en moins*. Car la nuit, votre cerveau ne se repose pas. *Il révise*.`,
      credit: "Domenico Fetti, vers 1620",
    },
    {
      kind: "collage",
      frames: 258,
      mode: "light",
      transition: "push",
      date: "1924",
      illus: [
        { kind: "cliche", src: `${d}/cornell.jpg`, ratio: 1280 / 812, top: 340, hauteur: 720, etapes: [{ at: 0, x: 0.5, y: 0.55, z: 1.05 }, { at: 22, dur: 54, x: 0.24, y: 0.5, z: 1.6 }, { at: 150, dur: 50, x: 0.6, y: 0.65, z: 1.25 }] },
        { kind: "medaillons", x: 720, d: 470, y: 770, at: 84, every: 10, photos: [{ src: `${d}/dormeur.jpg`, nom: "Dormir pour la science" }] },
      ],
      doodles: [
        { kind: "sticker", x: 80, y: 420, text: "2 étudiants", rotate: 4, size: 64, at: 98 },
        { kind: "sticker", x: 80, y: 1130, text: "ZOP", style: "red", rotate: -6, size: 84, at: 166 },
        { kind: "sticker", x: 330, y: 1190, text: "KIV", style: "red", rotate: 5, size: 84, at: 180 },
        { kind: "sticker", x: 600, y: 1130, text: "MUB", style: "red", rotate: -4, size: 84, at: 194 },
        { kind: "sticker", x: 190, y: 1310, text: "Des syllabes sans aucun sens", rotate: -2, size: 50, at: 212 },
      ],
      caption: "1924, *université Cornell*. Deux étudiants dorment *au laboratoire*. Leur mission : apprendre des syllabes qui *ne veulent rien dire*.",
      credit: "Photos d'illustration",
    },
    {
      kind: "collage",
      frames: 195,
      mode: "dark",
      transition: "tear",
      illus: { kind: "oubli", top: 390, at: 18, dors: 118, dur: 44 },
      doodles: [
        { kind: "sticker", x: 430, y: 340, text: "Presque tout s'efface", style: "red", rotate: 3, size: 56, at: 58 },
        { kind: "sticker", x: 150, y: 1260, text: "Le sommeil freine l'oubli", rotate: -2, size: 62, at: 142 },
      ],
      caption: "Quand ils restent *éveillés*, ils oublient presque tout en quelques heures. Quand ils *dorment*, l'oubli s'arrête presque.",
      credit: "Schéma",
    },
    {
      kind: "collage",
      frames: 156,
      mode: "light",
      transition: "zoom",
      bigAvant: `POURQUOI${n}?`,
      big: "DES RATS",
      bigTop: 230,
      bigDelay: 104,
      enter: { title: "letters", cut: "pop" },
      cut: { src: `${d}/cut/rat.png`, height: 800, bottom: 1400, x: 0 },
      doodles: [
        { kind: "sticker", x: 80, y: 540, text: "70 ans plus tard", rotate: -4, size: 64, at: 46 },
        { kind: "sticker", x: 510, y: 1240, text: "La clé du mystère", style: "red", rotate: 3, size: 58, at: 114 },
      ],
      caption: `Mais *pourquoi*${n}? La réponse arrive *70 ans plus tard*. Grâce à *des rats*.`,
    },
    {
      kind: "collage",
      frames: 231,
      mode: "dark",
      transition: "split",
      date: "1994",
      illus: { kind: "cellules", top: 400, at: 40, every: 36 },
      doodles: [
        { kind: "sticker", x: 420, y: 320, text: "On écoute leur cerveau", rotate: 2, size: 54, at: 56 },
        { kind: "sticker", x: 80, y: 820, text: "Ses cellules", rotate: -3, size: 52, at: 98 },
        { kind: "sticker", x: 190, y: 1275, text: "Un endroit, un groupe", style: "red", rotate: -2, size: 64, at: 154 },
      ],
      caption: "En 1994, des chercheurs *écoutent leur cerveau*, cellule par cellule. Chaque endroit visité en allume *un petit groupe*.",
      credit: "Schéma",
    },
    {
      kind: "collage",
      frames: 233,
      mode: "dark",
      transition: "flash",
      date: "La nuit",
      illus: { kind: "cellules", top: 400, at: 66, every: 22, nuit: true },
      doodles: [
        { kind: "sticker", x: 500, y: 320, text: "Le rat s'endort", rotate: 3, size: 58, at: 20 },
        { kind: "sticker", x: 80, y: 820, text: "Les mêmes cellules", style: "red", rotate: -3, size: 54, at: 92 },
        { kind: "sticker", x: 210, y: 1275, text: "Il rejoue sa journée", rotate: -2, size: 66, at: 178 },
      ],
      caption: `Puis les rats s'endorment. Et là, surprise${n}: *les mêmes cellules* se rallument, ensemble. Leur cerveau *rejoue la journée*.`,
      credit: "Schéma",
    },
    {
      kind: "collage",
      frames: 218,
      mode: "light",
      transition: "push",
      big: "L'HIPPOCAMPE",
      bigTop: 230,
      bigDelay: 44,
      enter: { title: "wipe" },
      illus: { kind: "hippocampe", src: `${d}/cut/cerveau.png`, top: 540, at: 26, envoi: 92 },
      doodles: [
        { kind: "sticker", x: 80, y: 1170, text: "Le carnet du jour", rotate: -3, size: 60, at: 60 },
        { kind: "sticker", x: 400, y: 1290, text: "La nuit, il transmet", style: "red", rotate: 2, size: 64, at: 108 },
      ],
      caption: `Tout part d'une petite zone${n}: *l'hippocampe*. La nuit, il *transmet les souvenirs* au reste du cerveau, pour les garder longtemps.`,
      credit: "Gravure de Gray's Anatomy",
    },
    {
      kind: "collage",
      frames: 313,
      mode: "dark",
      transition: "tear",
      date: "2007",
      illus: { kind: "parfum", src: `${d}/cut/rose.png`, top: 400, cartes: 52, avec: 196, sans: 256 },
      doodles: [
        { kind: "sticker", x: 430, y: 320, text: "Un parfum de rose", style: "red", rotate: 3, size: 62, at: 102 },
        { kind: "sticker", x: 170, y: 1275, text: "L'odeur réveille le souvenir", rotate: -2, size: 54, at: 284 },
      ],
      caption: `On peut même *l'aider*. En 2007, des volontaires apprennent dans *un parfum de rose*. Ceux qui le respirent aussi en dormant retiennent *97${n}%*. Les autres, 86${n}%.`,
      credit: "Université de Lübeck",
    },
    {
      kind: "collage",
      frames: 168,
      mode: "light",
      transition: "split",
      illus: { kind: "hypno", top: 400, at: 12, dur: 70, debut: 106 },
      doodles: [
        { kind: "sticker", x: 80, y: 320, text: "Une nuit de sommeil", rotate: -3, size: 58, at: 20 },
        { kind: "sticker", x: 380, y: 1260, text: "Surtout au début", style: "red", rotate: 2, size: 68, at: 112 },
      ],
      caption: `Mais attention${n}: ça ne marche que pendant le *sommeil profond*. Et il arrive surtout *en début de nuit*.`,
      credit: "Schéma",
    },
    {
      kind: "collage",
      frames: 216,
      mode: "dark",
      transition: "zoom",
      bigAvant: `EXAMEN${n}?`,
      big: "DORMEZ",
      bigTop: 230,
      bigDelay: 78,
      enter: { title: "stamp" },
      illus: { kind: "cliche", src: `${d}/dortoir.jpg`, ratio: 1920 / 1538, top: 500, hauteur: 750, etapes: [{ at: 0, x: 0.5, y: 0.5, z: 1.08 }, { at: 40, dur: 40, x: 0.14, y: 0.8, z: 1.9 }, { at: 122, dur: 44, x: 0.5, y: 0.6, z: 1.15 }] },
      doodles: [
        { kind: "sticker", x: 560, y: 1130, text: "Fermez le livre", rotate: 3, size: 58, at: 56 },
        { kind: "sticker", x: 80, y: 1285, text: "Votre cerveau révise", style: "red", rotate: -2, size: 64, at: 130 },
      ],
      caption: "Alors, la veille d'un examen, fermez le livre, et *dormez*. Votre cerveau, lui, *continue de réviser*.",
      signoff: true,
    },
  ],
};

export const sommeilSouvenirs = avecVoix(episode, voix);
