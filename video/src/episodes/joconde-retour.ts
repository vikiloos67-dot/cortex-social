import { Episode } from "../reel/types";
import { avecVoix } from "../reel/voix";
import voix from "./joconde-retour.voix.json";

// « Le vol qui a rendu la Joconde célèbre » (≈ 1 min 14).
// Sources : Smithsonian Magazine, « The Theft That Made the Mona Lisa a Masterpiece » (lundi 21 août
// 1911, tableau sous les vêtements, alerte après 26 h, milliers de visiteurs devant le mur vide,
// 28 mois dans une malle à double fond, plus de 100 000 visiteurs en deux jours, huit mois de prison) ;
// History.com, « The Heist That Made the Mona Lisa Famous » (vitrine fabriquée avec son aide,
// Apollinaire arrêté, Picasso interrogé, Florence, sept mois de prison) ; History Hit (retour le 4 janvier 1914).
// Images : Wikimedia Commons, domaine public (public/joconde-retour/credits.json).
const n = "\u00A0";
const d = "joconde-retour";
const mur = { src: `${d}/murvide.jpg`, largeur: 640, haut: 152 };
const place: [number, number, number, number] = [295, 408, 208, 300];

const episode: Episode = {
  id: d,
  theme: "arts-design",
  paper: `${d}/retrouvee.jpg`,
  scenes: [
    {
      kind: "collage",
      frames: 211,
      mode: "dark",
      bigAvant: "LA STAR ?",
      big: `VOLÉE${n}!`,
      bigTop: 230,
      bigDelay: 130,
      enter: { title: "stamp" },
      illus: { kind: "decroche", top: 520, hauteur: 800, mur, place, tableau: `${d}/nb.jpg`, at: 122 },
      doodles: [
        { kind: "sticker", x: 60, y: 1180, text: `Pas si célèbre${n}?`, rotate: -4, size: 60, at: 34 },
        { kind: "sticker", x: 400, y: 1290, text: "Le vol qui a tout changé", style: "red", rotate: 2, size: 50, at: 162 },
      ],
      caption: "La Joconde n'a *pas toujours* été la star du Louvre. Ce qui l'a rendue célèbre dans le monde entier, *c'est un vol*.",
    },
    {
      kind: "collage",
      frames: 286,
      mode: "light",
      transition: "tear",
      date: "21 août 1911",
      big: "DISPARUE",
      bigTop: 1090,
      bigDelay: 214,
      enter: { title: "wipe", band: "unroll" },
      band: { src: `${d}/beroud.jpg`, top: 290, height: 760, rotate: -2, focus: [45, 40] },
      doodles: [
        { kind: "sticker", x: 80, y: 410, text: "Le Louvre, à Paris", rotate: -4, size: 56, at: 40 },
        { kind: "sticker", x: 590, y: 840, text: "Lundi : fermé", style: "red", rotate: 4, size: 62, at: 98 },
        { kind: "circle", cx: 590, cy: 620, rx: 130, ry: 190, at: 168 },
        { kind: "sticker", x: 80, y: 970, text: "Sous ses vêtements", rotate: -3, size: 54, at: 236 },
      ],
      caption: "Paris, le 21 août 1911. C'est lundi, le musée est *fermé*. Un ouvrier italien *décroche le tableau*, et l'emporte *sous ses vêtements*.",
      credit: "Louis Béroud, 1911",
    },
    {
      kind: "collage",
      frames: 210,
      mode: "dark",
      transition: "push",
      big: "PERUGGIA",
      bigTop: 250,
      bigDelay: 30,
      enter: { title: "stamp", cut: "rise" },
      cut: { src: `${d}/cut/peruggia.png`, height: 900, bottom: 1400 },
      doodles: [
        { kind: "sticker", x: 60, y: 640, text: "Le voleur", style: "red", rotate: -5, size: 64, at: 52 },
        { kind: "sticker", x: 560, y: 1080, text: "Ancien du Louvre", rotate: 3, size: 54, at: 94 },
        { kind: "sticker", x: 90, y: 1230, text: "Il a fabriqué la vitrine", rotate: -2, size: 58, at: 140 },
      ],
      caption: "Il s'appelle *Vincenzo Peruggia*. Il connaît bien la maison : il a aidé à fabriquer *la vitrine* qui protège la Joconde.",
      credit: "Photo de police",
    },
    {
      kind: "collage",
      frames: 201,
      mode: "light",
      transition: "split",
      big: "24 HEURES",
      bigTop: 250,
      bigDelay: 146,
      enter: { title: "stamp" },
      illus: { kind: "feuillets", top: 620, jours: [{ semaine: "LUNDI", jour: "21", mois: "AOÛT", at: 4 }, { semaine: "MARDI", jour: "22", mois: "AOÛT", at: 94, fort: true }] },
      doodles: [
        { kind: "sticker", x: 80, y: 500, text: "Personne ne voit rien", rotate: -3, size: 58, at: 46 },
        { kind: "sticker", x: 300, y: 1130, text: `L'alerte, enfin${n}!`, style: "red", rotate: 3, size: 66, at: 116 },
      ],
      caption: `Le plus fou${n}? *Personne ne remarque rien*. L'alerte n'est donnée que le lendemain, *plus de 24 heures* après.`,
    },
    {
      kind: "collage",
      frames: 189,
      mode: "dark",
      transition: "zoom",
      bigAvant: "À LA UNE",
      big: "UN MUR VIDE",
      bigTop: 250,
      bigDelay: 132,
      enter: { title: "letters" },
      illus: { kind: "decroche", top: 470, hauteur: 860, angle: 1, mur, place, foule: 70 },
      doodles: [
        { kind: "sticker", x: 80, y: 500, text: "Dans tous les journaux", rotate: -3, size: 58, at: 18 },
        { kind: "circle", cx: 500, cy: 800, rx: 210, ry: 190, at: 146 },
      ],
      caption: "La nouvelle fait *le tour du monde*. Et quand le Louvre rouvre, des milliers de curieux viennent voir *un mur vide*.",
      credit: "Le mur du Louvre, 1911",
    },
    {
      kind: "collage",
      frames: 233,
      mode: "light",
      transition: "tear",
      big: "INNOCENTS",
      bigTop: 1090,
      bigDelay: 186,
      enter: { title: "stamp", band: "slap" },
      band: { src: `${d}/apollinaire.jpg`, top: 290, height: 740, rotate: 2, focus: [30, 40] },
      doodles: [
        { kind: "sticker", x: 410, y: 330, text: "La police cherche partout", rotate: -3, size: 48, at: 20 },
        { kind: "circle", cx: 330, cy: 560, rx: 190, ry: 220, at: 86 },
        { kind: "sticker", x: 80, y: 820, text: "Apollinaire arrêté", style: "red", rotate: -4, size: 58, at: 102 },
        { kind: "sticker", x: 520, y: 950, text: "Picasso interrogé", rotate: 3, size: 56, at: 146 },
      ],
      caption: "La police cherche partout. Elle arrête même le poète *Apollinaire*, et interroge un certain *Pablo Picasso*. Tous les deux sont *innocents*.",
      credit: "Guillaume Apollinaire, septembre 1911",
    },
    {
      kind: "collage",
      frames: 197,
      mode: "dark",
      transition: "push",
      illus: { kind: "malle", top: 420, src: `${d}/nb.jpg`, at: 22, planche: 64, affaires: 90, compteur: { top: 1110, at: 132, dur: 34, mois: 28 } },
      doodles: [
        { kind: "sticker", x: 80, y: 290, text: "Une malle à double fond", style: "red", rotate: -3, size: 58, at: 56 },
      ],
      caption: "Pendant ce temps, la Joconde dort *au fond d'une malle*, dans une petite chambre à Paris. Elle y reste *plus de deux ans*.",
    },
    {
      kind: "collage",
      frames: 236,
      mode: "light",
      transition: "split",
      date: "Décembre 1913",
      illus: { kind: "envoi", top: 480, hauteur: 680, centre: [7, 46.2], zoom: 62, icone: "malle", de: { nom: "Paris", lieu: [2.35, 48.86] }, vers: { nom: "Florence", lieu: [11.25, 43.77] }, at: 40, dur: 60 },
      doodles: [
        { kind: "sticker", x: 80, y: 390, text: `Joconde à vendre${n}!`, rotate: -3, size: 58, at: 72 },
        { kind: "sticker", x: 90, y: 1060, text: "Mauvaise idée", rotate: -4, size: 64, at: 146 },
        { kind: "sticker", x: 380, y: 1210, text: "Le marchand le dénonce", style: "red", rotate: 2, size: 54, at: 182 },
      ],
      caption: "En décembre 1913, Peruggia veut *la vendre* à un marchand d'art de *Florence*. Mauvaise idée : le marchand *prévient la police*.",
    },
    {
      kind: "collage",
      frames: 225,
      mode: "dark",
      transition: "tear",
      date: "4 janvier 1914",
      big: `100${n}000`,
      bigTop: 1070,
      bigDelay: 150,
      enter: { title: "stamp", band: "drop" },
      band: { src: `${d}/bolhoeden.jpg`, top: 290, height: 740, rotate: -2, focus: [45, 40] },
      doodles: [
        { kind: "sticker", x: 80, y: 410, text: `De retour${n}!`, style: "red", rotate: -4, size: 68, at: 62 },
        { kind: "circle", cx: 470, cy: 660, rx: 170, ry: 220, at: 92 },
        { kind: "sticker", x: 560, y: 940, text: "En deux jours", rotate: 4, size: 60, at: 130 },
        { kind: "sticker", x: 620, y: 1290, text: "visiteurs", rotate: -3, size: 64, at: 172 },
      ],
      caption: "Le 4 janvier 1914, la Joconde est *de retour* au Louvre. En deux jours, plus de *cent mille personnes* viennent la voir.",
      credit: "Le retour du tableau, 1914",
    },
    {
      kind: "collage",
      frames: 244,
      mode: "dark",
      transition: "flash",
      big: `N°${n}1 MONDIAL`,
      bigTop: 1130,
      bigDelay: 172,
      enter: { title: "stamp", band: "unroll" },
      band: { src: `${d}/nb.jpg`, top: 280, height: 820, rotate: 1.5, focus: [50, 14] },
      illus: { kind: "medaillons", x: 210, d: 300, y: 860, at: 16, every: 10, photos: [{ src: `${d}/peruggia-rond.jpg` }] },
      doodles: [
        { kind: "sticker", x: 70, y: 1010, text: "Moins d'un an de prison", rotate: -3, size: 46, at: 44 },
        { kind: "sticker", x: 80, y: 340, text: "Il voulait la cacher", rotate: -4, size: 56, at: 102 },
        { kind: "sticker", x: 560, y: 900, text: "Il l'a rendue célèbre", style: "red", rotate: 3, size: 46, at: 154 },
      ],
      caption: "Le voleur, lui, passe *moins d'un an* en prison. Il voulait *cacher* la Joconde. Il en a fait le tableau *le plus célèbre du monde*.",
      signoff: true,
    },
  ],
};

export const jocondeRetour = avecVoix(episode, voix);
