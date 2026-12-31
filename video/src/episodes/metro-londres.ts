import { Episode } from "../reel/types";
import { avecVoix } from "../reel/voix";
import voix from "./metro-londres.voix.json";

// « Le premier métro du monde roulait à la vapeur » (≈ 1 min 10).
// Sources : Wikipedia, « Metropolitan Railway » (ouverture le 10 janvier 1863, 6 km, environ 38 000
// voyageurs le premier jour, wagons éclairés au gaz, égout de la Fleet rompu en juin 1862, mort de
// Charles Pearson en septembre 1862, « Metropolitan Mixture » d'un pharmacien citée dans le rapport
// du Board of Trade de 1897, traction électrique à partir du 1er janvier 1905) ; The Victorian Web,
// « The Need for a Subterranean Railway » ; Wikipedia, « List of metro systems » (215 villes en
// novembre 2026). Les coupes du tunnel et le plan sont des schémas.
// Images : Wikimedia Commons, domaine public (public/metro-londres/credits.json).
const n = "\u00A0";
const d = "metro-londres";

const episode: Episode = {
  id: d,
  theme: "societe-politique",
  paper: `${d}/kings.jpg`,
  scenes: [
    {
      kind: "collage",
      frames: 259,
      mode: "dark",
      bigAvant: "1ER MÉTRO",
      big: "À VAPEUR",
      bigTop: 220,
      bigDelay: 58,
      enter: { title: "stamp" },
      illus: { kind: "souterrain", top: 500, hauteur: 780, deja: true, at: -34, dur: 100, arret: 70, fumee: 104 },
      doodles: [
        { kind: "sticker", x: 80, y: 460, text: "Londres, 1863", rotate: -3, size: 56, at: 22 },
        { kind: "sticker", x: 520, y: 1180, text: "Dans le noir et la fumée", style: "red", rotate: 3, size: 46, at: 118 },
        { kind: "sticker", x: 90, y: 1290, text: "Tout Londres s'y presse", rotate: -2, size: 62, at: 178 },
      ],
      caption: "Le tout premier métro du monde roulait *à la vapeur*. Sous terre, dans le noir et *la fumée*. Et *tout Londres* s'est précipité dedans.",
    },
    {
      kind: "collage",
      frames: 219,
      mode: "light",
      transition: "push",
      date: "Londres, années 1850",
      illus: { kind: "cliche", src: `${d}/ludgate.jpg`, ratio: 960 / 1223, top: 320, hauteur: 900, etapes: [{ at: 0, x: 0.5, y: 0.35, z: 1 }, { at: 56, dur: 34, x: 0.5, y: 0.72, z: 1.5 }, { at: 134, dur: 34, x: 0.62, y: 0.85, z: 2.3 }] },
      doodles: [
        { kind: "sticker", x: 80, y: 440, text: "La ville étouffe", rotate: -4, size: 66, at: 44 },
        { kind: "sticker", x: 480, y: 1120, text: "Tout est bloqué", style: "red", rotate: 3, size: 70, at: 118 },
        { kind: "sticker", x: 90, y: 1260, text: "Charrettes, chevaux, foule", rotate: -2, size: 56, at: 158 },
      ],
      caption: "Dans les années 1850, Londres *étouffe*. Les rues sont *bloquées* par les charrettes, les chevaux et la foule.",
      credit: "Gravure de Gustave Doré",
    },
    {
      kind: "collage",
      frames: 184,
      mode: "dark",
      transition: "tear",
      bigAvant: "UNE IDÉE",
      big: "SOUS TERRE",
      bigTop: 230,
      bigDelay: 112,
      enter: { cut: "drop", title: "letters" },
      cut: { src: `${d}/cut/pearson.png`, height: 850, bottom: 1390, x: 0 },
      doodles: [
        { kind: "sticker", x: 70, y: 600, text: "Charles Pearson", rotate: -4, size: 62, at: 34 },
        { kind: "sticker", x: 600, y: 720, text: "Une idée folle", style: "red", rotate: 5, size: 60, at: 72 },
        { kind: "sticker", x: 330, y: 1290, text: "Des trains sous la ville", rotate: 2, size: 60, at: 122 },
      ],
      caption: "Un juriste, *Charles Pearson*, défend une idée folle : faire passer les trains *sous la ville*.",
    },
    {
      kind: "collage",
      frames: 219,
      mode: "light",
      transition: "split",
      illus: { kind: "coupe", top: 350, hauteur: 880, at: 14, rails: 106, voute: 138 },
      doodles: [
        { kind: "sticker", x: 80, y: 310, text: "On éventre les rues", rotate: -3, size: 62, at: 26 },
        { kind: "sticker", x: 70, y: 1090, text: "Les rails", rotate: 3, size: 56, at: 112 },
        { kind: "sticker", x: 420, y: 1270, text: "Une voûte de briques", style: "red", rotate: -2, size: 60, at: 164 },
      ],
      caption: "Alors on *éventre les rues*. On creuse une tranchée, on pose *les rails*, puis on referme avec une *voûte de briques*.",
      credit: "Schéma",
    },
    {
      kind: "collage",
      frames: 184,
      mode: "dark",
      transition: "flash",
      date: "Juin 1862",
      illus: { kind: "cliche", src: `${d}/effondre.jpg`, ratio: 960 / 981, top: 330, hauteur: 900, etapes: [{ at: 0, x: 0.5, y: 0.5, z: 1 }, { at: 50, dur: 34, x: 0.7, y: 0.6, z: 1.45 }], crue: { at: 94, dur: 66, haut: 0.42 } },
      doodles: [
        { kind: "sticker", x: 80, y: 440, text: "Tout s'effondre", style: "red", rotate: -4, size: 72, at: 56 },
        { kind: "sticker", x: 470, y: 600, text: "Un égout éclate", rotate: 3, size: 58, at: 98 },
        { kind: "sticker", x: 180, y: 1200, text: "Le chantier est noyé", rotate: -2, size: 64, at: 134 },
      ],
      caption: "En juin 1862, *catastrophe*. Un égout éclate, et *l'eau envahit* le chantier.",
      credit: "Gravure d'époque",
    },
    {
      kind: "collage",
      frames: 138,
      mode: "light",
      transition: "zoom",
      date: "Septembre 1862",
      big: "TROP TÔT",
      bigTop: 290,
      bigDelay: 66,
      enter: { title: "wipe" },
      illus: { kind: "medaillons", x: 330, d: 540, y: 850, at: 4, every: 10, photos: [{ src: `${d}/visage.jpg`, nom: "Charles Pearson" }] },
      doodles: [
        { kind: "sticker", x: 640, y: 690, text: "3 mois", rotate: 5, size: 84, at: 34 },
        { kind: "sticker", x: 610, y: 820, text: "plus tard", rotate: 3, size: 62, at: 42 },
        { kind: "sticker", x: 200, y: 1270, text: "Il ne verra jamais son métro", style: "red", rotate: -2, size: 54, at: 82 },
      ],
      caption: "Pearson *meurt* trois mois plus tard. Il ne verra *jamais* rouler son métro.",
    },
    {
      kind: "collage",
      frames: 309,
      mode: "dark",
      transition: "push",
      date: "10 janvier 1863",
      illus: { kind: "lignemetro", top: 390, at: 50, dur: 110, foule: 224 },
      doodles: [
        { kind: "sticker", x: 420, y: 320, text: "La ligne ouvre enfin", rotate: -3, size: 60, at: 28 },
        { kind: "sticker", x: 100, y: 470, text: "6 km", style: "red", rotate: 4, size: 80, at: 132 },
        { kind: "sticker", x: 420, y: 1290, text: "Wagons éclairés au gaz", rotate: -2, size: 56, at: 172 },
      ],
      caption: "Le 10 janvier 1863, la ligne *ouvre enfin*. *Six kilomètres*, et des wagons éclairés au gaz. Ce jour-là, *38 000 personnes* montent à bord.",
      credit: "Plan schématique",
    },
    {
      kind: "collage",
      frames: 240,
      mode: "light",
      transition: "tear",
      illus: { kind: "souterrain", top: 370, hauteur: 850, at: 0, dur: 60, arret: 60, fumee: 22, flacon: 142 },
      doodles: [
        { kind: "sticker", x: 80, y: 320, text: "La fumée reste coincée", rotate: -3, size: 60, at: 36 },
        { kind: "sticker", x: 80, y: 900, text: "On suffoque", style: "red", rotate: -4, size: 78, at: 84 },
        { kind: "sticker", x: 80, y: 1250, text: "Le remède du pharmacien", rotate: 2, size: 58, at: 156 },
      ],
      caption: `Mais la fumée reste *coincée* dans les tunnels. Des passagers *suffoquent*. Un pharmacien leur prépare même *un remède*${n}: le mélange du métro.`,
      credit: "Schéma",
    },
    {
      kind: "collage",
      frames: 155,
      mode: "dark",
      transition: "split",
      big: "1905",
      bigTop: 230,
      bigDelay: 34,
      enter: { title: "stamp" },
      illus: { kind: "cliche", src: `${d}/traction.jpg`, ratio: 500 / 337, top: 520, hauteur: 700, etapes: [{ at: 0, x: 0.62, y: 0.55, z: 1.25 }, { at: 58, dur: 36, x: 0.2, y: 0.5, z: 1.35 }] },
      doodles: [
        { kind: "sticker", x: 560, y: 1130, text: "La vapeur", rotate: 4, size: 66, at: 22 },
        { kind: "sticker", x: 80, y: 1260, text: "L'électricité", style: "red", rotate: -3, size: 74, at: 88 },
      ],
      caption: "Il faudra attendre *1905* pour que *l'électricité* remplace enfin la vapeur.",
      credit: "Les deux trains côte à côte",
    },
    {
      kind: "collage",
      frames: 205,
      mode: "dark",
      transition: "zoom",
      bigAvant: "+ DE 200",
      big: "NÉ ICI",
      bigTop: 230,
      bigDelay: 104,
      enter: { title: "letters" },
      illus: { kind: "cliche", src: `${d}/kings.jpg`, ratio: 960 / 720, top: 500, hauteur: 740, etapes: [{ at: 0, x: 0.5, y: 0.45, z: 1 }, { at: 48, dur: 34, x: 0.35, y: 0.6, z: 1.35 }, { at: 100, dur: 40, x: 0.5, y: 0.72, z: 1.9 }] },
      doodles: [
        { kind: "sticker", x: 80, y: 1140, text: "villes ont leur métro", rotate: -3, size: 60, at: 38 },
        { kind: "sticker", x: 420, y: 1280, text: "Né dans la fumée", style: "red", rotate: 2, size: 66, at: 140 },
      ],
      caption: "Aujourd'hui, *plus de 200 villes* ont leur métro. Et tout a commencé là, dans *un nuage de fumée*.",
      credit: "Gare de King's Cross, 1862",
      signoff: true,
    },
  ],
};

export const metroLondres = avecVoix(episode, voix);
