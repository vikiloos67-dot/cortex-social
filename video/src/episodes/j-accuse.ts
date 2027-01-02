import { Episode } from "../reel/types";
import { avecVoix } from "../reel/voix";
import voix from "./j-accuse.voix.json";

// « J'accuse… ! » d'Émile Zola (≈ 1 min 15).
// Sources : Wikipédia, « J'accuse… ! » (200 000 à 300 000 exemplaires contre moins de 30 000 d'ordinaire,
// titre de Clemenceau, un an de prison et 3 000 francs, exil en Angleterre) et « Affaire Dreyfus »
// (bordereau déchiré en six, Esterhazy acquitté à l'unanimité après trois minutes de délibéré) ;
// BnF, « J'accuse » ; mediterranees.net, chronologie (conseil de guerre de décembre 1894,
// réhabilitation le 12 juillet 1906). Zola meurt en septembre 1902, entre au Panthéon le 4 juin 1908.
// La carte montre la France de 1898, sans l'Alsace-Moselle. Sept juges : composition d'un conseil de guerre.
// Images : Wikimedia Commons, domaine public (public/j-accuse/credits.json).
const n = "\u00A0";
const d = "j-accuse";

const episode: Episode = {
  id: d,
  theme: "litterature-langues",
  paper: `${d}/une.jpg`,
  scenes: [
    {
      kind: "collage",
      frames: 282,
      mode: "dark",
      bigAvant: "UNE PAGE",
      big: "IL RISQUE TOUT",
      bigTop: 220,
      bigDelay: 62,
      enter: { title: "stamp" },
      illus: [
        { kind: "cliche", src: `${d}/une.jpg`, ratio: 1920 / 2670, top: 500, hauteur: 780, deja: true, etapes: [{ at: 0, x: 0.5, y: 0.12, z: 1.05 }, { at: 8, dur: 50, x: 0.5, y: 0.17, z: 1.3 }, { at: 86, dur: 60, x: 0.5, y: 0.3, z: 1.1 }, { at: 176, dur: 60, x: 0.5, y: 0.14, z: 1.25 }] },
        { kind: "medaillons", x: 270, d: 380, y: 1090, at: 40, every: 10, photos: [{ src: `${d}/zola2-r.jpg`, nom: "Émile Zola" }] },
        { kind: "medaillons", x: 800, d: 380, y: 1090, at: 186, every: 10, photos: [{ src: `${d}/dreyfus-r.jpg`, nom: "Un inconnu" }] },
      ],
      doodles: [
        { kind: "sticker", x: 540, y: 850, text: "La prison", style: "red", rotate: -3, size: 62, at: 100, out: 180 },
        { kind: "sticker", x: 620, y: 950, text: "L'exil", style: "red", rotate: 3, size: 62, at: 124, out: 180 },
        { kind: "sticker", x: 560, y: 1050, text: "Sa gloire", style: "red", rotate: -2, size: 62, at: 144, out: 180 },
      ],
      caption: `Pour *cette page de journal*, Émile Zola *risque tout*${n}: la prison, l'exil, sa gloire. Il veut sauver un homme qu'il *ne connaît pas*.`,
      credit: "L'Aurore, 13 janvier 1898",
    },
    {
      kind: "collage",
      frames: 243,
      mode: "light",
      transition: "push",
      date: "1894",
      big: "DREYFUS",
      bigTop: 290,
      bigDelay: 14,
      enter: { cut: "rise", title: "letters" },
      cut: { src: `${d}/cut/dreyfus.png`, height: 900, bottom: 1440, x: -150 },
      illus: { kind: "coupure", src: `${d}/degrade.jpg`, ratio: 1920 / 2815, x: 560, top: 560, largeur: 480, tourne: 4, at: 142 },
      doodles: [
        { kind: "sticker", x: 620, y: 620, text: "Capitaine", rotate: 3, size: 62, at: 62, out: 138 },
        { kind: "sticker", x: 560, y: 760, text: "Condamné pour", style: "red", rotate: -3, size: 58, at: 98, out: 138 },
        { kind: "sticker", x: 680, y: 860, text: "trahison", style: "red", rotate: -3, size: 66, at: 108, out: 138 },
        { kind: "sticker", x: 80, y: 1290, text: "Galons arrachés", style: "red", rotate: -3, size: 64, at: 168 },
      ],
      caption: "En 1894, le capitaine *Alfred Dreyfus* est condamné pour *trahison*. On lui *arrache ses galons*, devant la foule.",
      credit: "Le Petit Journal, janvier 1895",
    },
    {
      kind: "collage",
      frames: 264,
      mode: "dark",
      transition: "tear",
      illus: [
        { kind: "cliche", src: `${d}/captif.jpg`, ratio: 1682 / 1679, top: 300, hauteur: 980, etapes: [{ at: 0, x: 0.68, y: 0.42, z: 2.1 }, { at: 40, dur: 90, x: 0.6, y: 0.5, z: 1.15 }, { at: 152, dur: 24, x: 0.62, y: 0.95, z: 1.3 }] },
        { kind: "bagne", top: 740, hauteur: 590, at: 156, dur: 52 },
      ],
      doodles: [
        { kind: "sticker", x: 80, y: 340, text: "Innocent", rotate: -4, size: 86, at: 16 },
        { kind: "sticker", x: 560, y: 1060, text: "Mais juif", rotate: 3, size: 68, at: 56, out: 152 },
        { kind: "sticker", x: 130, y: 1180, text: "L'antisémitisme flambe", style: "red", rotate: -2, size: 64, at: 100, out: 152 },
      ],
      caption: `Il est *innocent*. Mais il est juif, dans une France où l'*antisémitisme* flambe. On l'enferme sur *l'île du Diable*, à 7${n}000 kilomètres.`,
      credit: "Dreyfus sur l'île du Diable, 1898",
    },
    {
      kind: "collage",
      frames: 232,
      mode: "light",
      transition: "split",
      illus: [
        { kind: "recolle", src: `${d}/lettre.jpg`, ratio: 1205 / 1810, x: 90, top: 370, hauteur: 900, at: 18, loupe: 112 },
        { kind: "medaillons", x: 815, d: 400, y: 960, at: 182, every: 10, photos: [{ src: `${d}/esterhazy-r.jpg`, nom: "Esterhazy" }] },
      ],
      doodles: [
        { kind: "sticker", x: 600, y: 330, text: `La preuve${n}?`, rotate: 4, size: 70, at: 12 },
        { kind: "sticker", x: 560, y: 480, text: "Pour l'Allemagne", style: "red", rotate: -3, size: 56, at: 78 },
        { kind: "sticker", x: 590, y: 620, text: "L'écriture", rotate: 2, size: 58, at: 126 },
        { kind: "sticker", x: 600, y: 705, text: "d'un autre", rotate: 2, size: 58, at: 148 },
      ],
      caption: `La preuve contre lui${n}? *Une lettre*, destinée à l'Allemagne. Mais l'écriture est celle d'un *autre officier*${n}: Esterhazy.`,
      credit: "La vraie lettre, le « bordereau », 1894",
    },
    {
      kind: "collage",
      frames: 204,
      mode: "dark",
      transition: "flash",
      date: "Janvier 1898",
      illus: [
        { kind: "medaillons", x: 540, d: 400, y: 530, at: 6, every: 10, photos: [{ src: `${d}/esterhazy-r.jpg`, nom: "Esterhazy" }] },
        { kind: "juges", top: 800, entree: 50, at: 138, every: 5 },
      ],
      doodles: [
        { kind: "sticker", x: 70, y: 620, text: `Jugé${n}!`, rotate: -4, size: 72, at: 84 },
        { kind: "sticker", x: 690, y: 330, text: "Acquitté", style: "red", rotate: 5, size: 80, at: 150 },
      ],
      caption: "En janvier 1898, *Esterhazy* est jugé à son tour. L'armée *l'acquitte*, à l'unanimité.",
      credit: "Schéma : sept juges militaires",
    },
    {
      kind: "collage",
      frames: 192,
      mode: "light",
      transition: "push",
      big: "ZOLA",
      bigTop: 220,
      bigDelay: 14,
      enter: { cut: "slide", title: "type" },
      cut: { src: `${d}/cut/zola.png`, height: 900, bottom: 1440, x: 110 },
      illus: { kind: "coupure", src: `${d}/faure.jpg`, ratio: 1240 / 680, x: 60, top: 890, largeur: 720, tourne: -3, at: 124 },
      doodles: [
        { kind: "sticker", x: 60, y: 620, text: "C'en est trop", style: "red", rotate: -4, size: 62, at: 24 },
        { kind: "sticker", x: 60, y: 780, text: "Écrivain célèbre", rotate: 3, size: 46, at: 76 },
        { kind: "sticker", x: 420, y: 1310, text: "Au président", style: "red", rotate: -2, size: 60, at: 146 },
      ],
      caption: "C'en est trop pour *Zola*, l'un des écrivains les plus célèbres de France. Il écrit au *président de la République*.",
    },
    {
      kind: "collage",
      frames: 206,
      mode: "dark",
      transition: "zoom",
      illus: [
        { kind: "manchette", src: `${d}/manchette.jpg`, top: 400, barre: 58, at: 166 },
        { kind: "medaillons", x: 540, d: 400, y: 1080, at: 12, every: 10, photos: [{ src: `${d}/clemenceau-r.jpg`, nom: "Clemenceau" }] },
      ],
      doodles: [
        { kind: "sticker", x: 80, y: 890, text: `Trop long${n}!`, style: "red", rotate: -4, size: 64, at: 66 },
        { kind: "sticker", x: 740, y: 1010, text: "Une idée", rotate: 4, size: 58, at: 112 },
        { kind: "sticker", x: 740, y: 1110, text: "Deux mots", rotate: -3, size: 54, at: 150 },
      ],
      caption: `Au journal, *Clemenceau* trouve son titre trop long. Il en choisit *un autre*. Deux mots${n}: *J'accuse*.`,
      credit: "La vraie une de L'Aurore",
    },
    {
      kind: "collage",
      frames: 194,
      mode: "light",
      transition: "tear",
      date: "13 janvier 1898",
      illus: { kind: "rotative", src: `${d}/une.jpg`, top: 420, at: 14, dur: 96, vente: 128 },
      doodles: [{ kind: "sticker", x: 190, y: 1330, text: "Épuisé en quelques heures", style: "red", rotate: -2, size: 56, at: 144 }],
      caption: `Le 13 janvier, *L'Aurore* imprime plus de *200${n}000 exemplaires*. Ils s'arrachent *en quelques heures*.`,
    },
    {
      kind: "collage",
      frames: 192,
      mode: "dark",
      transition: "split",
      illus: { kind: "fracture", src: `${d}/zola2-r.jpg`, top: 320, hauteur: 960, at: 18, exil: 82, coupe: 138 },
      doodles: [
        { kind: "sticker", x: 80, y: 1225, text: "Un an de prison", style: "red", rotate: -3, size: 64, at: 36, out: 128 },
        { kind: "sticker", x: 230, y: 1290, text: `Coupée en deux${n}!`, style: "red", rotate: -2, size: 64, at: 146 },
      ],
      caption: "Zola est condamné à *un an de prison*. Il s'enfuit *en Angleterre*. Et la France se coupe *en deux*.",
      credit: "Carte : la France de 1898",
    },
    {
      kind: "collage",
      frames: 267,
      mode: "light",
      transition: "zoom",
      big: "INNOCENT",
      bigTop: 220,
      bigDelay: 112,
      enter: { title: "stamp" },
      illus: [
        { kind: "cliche", src: `${d}/decore.jpg`, ratio: 1280 / 801, top: 480, hauteur: 620, etapes: [{ at: 0, x: 0.5, y: 0.5, z: 1 }, { at: 24, dur: 60, x: 0.6, y: 0.5, z: 1.45 }, { at: 110, dur: 50, x: 0.5, y: 0.45, z: 1.15 }, { at: 190, dur: 50, x: 0.66, y: 0.45, z: 1.35 }] },
        { kind: "medaillons", x: 270, d: 380, y: 1150, at: 164, every: 10, photos: [{ src: `${d}/zola2-r.jpg`, nom: "1840-1902" }] },
        { kind: "coupure", src: `${d}/pantheon.jpg`, ratio: 1920 / 2634, x: 640, top: 790, largeur: 380, tourne: 4, at: 204 },
      ],
      doodles: [
        { kind: "sticker", x: 80, y: 330, text: "L'affaire est rouverte", rotate: -3, size: 64, at: 14, out: 104 },
        { kind: "sticker", x: 620, y: 1040, text: "1906", style: "red", rotate: 4, size: 92, at: 66, out: 198 },
        { kind: "sticker", x: 480, y: 1330, text: `Panthéon, 1908`, style: "red", rotate: -2, size: 58, at: 218 },
      ],
      caption: `Mais l'affaire est *rouverte*. En 1906, Dreyfus est enfin *reconnu innocent*. Zola, lui, est mort *quatre ans plus tôt*.`,
      credit: "Dreyfus décoré, 21 juillet 1906",
      signoff: true,
    },
  ],
};

export const jAccuse = avecVoix(episode, voix);
