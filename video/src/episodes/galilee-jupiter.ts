import { Episode } from "../reel/types";
import { avecVoix } from "../reel/voix";
import voix from "./galilee-jupiter.voix.json";

// « Quatre points ont chassé la Terre du centre » (≈ 1 min 13).
// Sources : NASA, « 410 Years Ago: Galileo Discovers Jupiter's Moons » (lunette de 20 fois,
// 7 janvier 1610, livre en mars) ; Linda Hall Library, « Galileo Galilei » (nuit par nuit :
// trois points le 7, tous du même côté le 8, deux le 10, quatre le 13) ; notes manuscrites de
// Galilée (positions reprises du feuillet) ; Astronomy, « Oct. 31, 1992 » (procès de 1633,
// résidence surveillée jusqu'à sa mort) ; Wikipedia, « Sidereus Nuncius » (13 mars 1610, lunettes
// envoyées aux cours d'Europe). Le procès de 1633 porte sur le Dialogue, pas sur les lunes.
// Jupiter est au plus près de la Terre en février 2027 : bien visible le soir début janvier.
// Images : Wikimedia Commons, domaine public (public/galilee-jupiter/credits.json).
const n = "\u00A0";
const d = "galilee-jupiter";

const episode: Episode = {
  id: d,
  theme: "sciences",
  paper: `${d}/manuscrit.jpg`,
  scenes: [
    {
      kind: "collage",
      frames: 234,
      mode: "dark",
      bigAvant: "4 POINTS",
      big: "INQUISITION",
      bigTop: 220,
      bigDelay: 160,
      enter: { title: "stamp", cut: "rise" },
      illus: { kind: "systeme", cy: 790, r: 340, bascule: 62 },
      cut: { src: `${d}/cut/portrait.png`, height: 560, bottom: 1450, x: 290 },
      doodles: [
        { kind: "sticker", x: 70, y: 480, text: "La Terre au centre", rotate: -4, size: 54, at: 24 },
        { kind: "sticker", x: 60, y: 1130, text: `Chassée${n}!`, style: "red", rotate: -3, size: 84, at: 84 },
        { kind: "sticker", x: 100, y: 1280, text: "Galilée", rotate: 3, size: 66, at: 128 },
      ],
      caption: "Quatre petits points dans le ciel ont *chassé la Terre* du centre du monde. Et l'homme qui les a vus finira devant *l'Inquisition*.",
    },
    {
      kind: "collage",
      frames: 210,
      mode: "light",
      transition: "push",
      date: "Avant 1610",
      illus: { kind: "systeme", cy: 830, r: 420, fond: `${d}/systeme.jpg` },
      doodles: [
        { kind: "sticker", x: 80, y: 330, text: "Tout le monde en est sûr", rotate: -3, size: 54, at: 34 },
        { kind: "sticker", x: 330, y: 960, text: `Elle ne bouge pas${n}!`, style: "red", rotate: 2, size: 52, at: 92 },
        { kind: "sticker", x: 420, y: 1230, text: "Tout tourne autour", rotate: -3, size: 60, at: 146 },
      ],
      caption: `À son époque, presque tout le monde en est sûr${n}: la Terre *ne bouge pas*, et *tout le ciel* tourne autour d'elle.`,
      credit: "Carte du ciel de Cellarius, 1660",
    },
    {
      kind: "collage",
      frames: 196,
      mode: "dark",
      transition: "tear",
      date: "7 janvier 1610",
      big: `${n}×${n}20${n}`,
      bigTop: 1130,
      bigDelay: 144,
      enter: { band: "unroll", title: "stamp" },
      band: { src: `${d}/bertini.jpg`, top: 290, height: 800, rotate: -2, focus: [60, 25] },
      doodles: [
        { kind: "sticker", x: 80, y: 960, text: "Galilée", style: "red", rotate: -4, size: 66, at: 62 },
        { kind: "arrow", from: [330, 960], to: [570, 400], at: 74 },
        { kind: "sticker", x: 560, y: 1000, text: "Vers Jupiter", rotate: 3, size: 60, at: 108 },
      ],
      caption: "Le 7 janvier 1610, Galilée pointe *sa lunette* vers Jupiter. Elle grossit *vingt fois*.",
      credit: "Fresque de Giuseppe Bertini",
    },
    {
      kind: "collage",
      frames: 174,
      mode: "dark",
      transition: "zoom",
      date: "Dans la lunette",
      illus: { kind: "nuits", cy: 830, r: 420, fil: 106, nuits: [{ at: 50, date: "7 janvier", lunes: [-0.72, -0.4, 0.5, null] }] },
      doodles: [
        { kind: "sticker", x: 420, y: 590, text: "Jupiter", rotate: -3, size: 62, at: 18 },
        { kind: "sticker", x: 120, y: 1010, text: "3 petites étoiles", style: "red", rotate: -3, size: 58, at: 78 },
        { kind: "sticker", x: 500, y: 1140, text: "Bien alignées", rotate: 3, size: 60, at: 124 },
      ],
      caption: "Tout près de la planète, il voit *trois petites étoiles*. Bien alignées, *comme sur un fil*.",
    },
    {
      kind: "collage",
      frames: 223,
      mode: "light",
      transition: "push",
      illus: {
        kind: "nuits",
        cy: 640,
        r: 310,
        notes: 1010,
        manque: 172,
        nuits: [
          { at: -40, date: "7 janvier", lunes: [-0.72, -0.4, 0.5, null] },
          { at: 34, date: "8 janvier", lunes: [0.36, 0.6, 0.82, null] },
          { at: 112, date: "10 janvier", lunes: [-0.76, -0.42, null, null] },
        ],
      },
      doodles: [
        { kind: "sticker", x: 560, y: 380, text: "Du même côté", rotate: 4, size: 56, at: 62 },
        { kind: "sticker", x: 80, y: 820, text: "Plus que deux", rotate: -4, size: 56, at: 138 },
        { kind: "sticker", x: 610, y: 780, text: `La troisième${n}?`, style: "red", rotate: 4, size: 58, at: 190 },
      ],
      caption: `Le lendemain, elles sont toutes passées *du même côté*. Deux nuits plus tard, il n'en reste *que deux*. Où est *la troisième*${n}?`,
    },
    {
      kind: "collage",
      frames: 250,
      mode: "dark",
      transition: "flash",
      date: "13 janvier 1610",
      illus: [
        { kind: "nuits", cy: 830, r: 400, fin: 154, nuits: [{ at: 16, date: "13 janvier", lunes: [-0.6, 0.42, 0.62, 0.82] }] },
        { kind: "ronde", cy: 830, r: 185, at: 158 },
      ],
      doodles: [
        { kind: "sticker", x: 80, y: 360, text: `Et de quatre${n}!`, rotate: -4, size: 68, at: 52 },
        { kind: "sticker", x: 420, y: 1140, text: "Pas des étoiles", style: "red", rotate: 3, size: 62, at: 112 },
        { kind: "sticker", x: 130, y: 1270, text: `Des lunes${n}!`, rotate: -3, size: 84, at: 184 },
      ],
      caption: `Le 13 janvier, il en compte *quatre*. Et il comprend${n}: ce ne sont *pas des étoiles*. Ce sont *des lunes*, qui tournent autour de Jupiter.`,
      credit: "Jupiter et ses lunes, NASA",
    },
    {
      kind: "collage",
      frames: 198,
      mode: "light",
      transition: "split",
      enter: { band: "slap" },
      band: { src: `${d}/notes.jpg`, top: 270, height: 470, rotate: -1, focus: [30, 40] },
      illus: { kind: "systeme", cy: 1090, r: 290, bascule: 124 },
      doodles: [
        { kind: "sticker", x: 70, y: 700, text: "Ses vraies notes", rotate: -3, size: 58, at: 28 },
        { kind: "circle", cx: 765, cy: 415, rx: 130, ry: 62, at: 52 },
        { kind: "sticker", x: 640, y: 720, text: `La bombe${n}!`, style: "red", rotate: 4, size: 66, at: 78 },
        { kind: "sticker", x: 610, y: 1330, text: "Plus au centre", rotate: 3, size: 58, at: 150 },
      ],
      caption: `Voilà la bombe${n}: tout *ne tourne pas* autour de la Terre. Notre monde *n'est plus le centre* de tout.`,
      credit: "Manuscrit de Galilée, janvier 1610",
    },
    {
      kind: "collage",
      frames: 154,
      mode: "dark",
      transition: "tear",
      illus: { kind: "stack", top: 330, every: 68, photos: [{ src: `${d}/page.jpg`, date: "Mars 1610" }, { src: `${d}/portrait4.jpg`, date: "Venise" }] },
      doodles: [
        { kind: "sticker", x: 80, y: 1130, text: "Le Messager des étoiles", rotate: -3, size: 54, at: 32 },
        { kind: "sticker", x: 330, y: 1260, text: `Ils la veulent tous${n}!`, style: "red", rotate: 3, size: 60, at: 102 },
      ],
      caption: "En mars, il publie *un petit livre*. Les cours d'Europe s'arrachent *sa lunette*.",
      credit: "Tableau de Henry-Julien Detouche",
    },
    {
      kind: "collage",
      frames: 323,
      mode: "light",
      transition: "push",
      date: "1633",
      enter: { band: "drop" },
      band: { src: `${d}/proces.jpg`, top: 760, height: 620, rotate: 0, focus: [50, 40] },
      illus: [
        { kind: "systeme", cy: 510, r: 215, bascule: 66 },
        { kind: "barreaux", top: 760, hauteur: 596, at: 254 },
      ],
      doodles: [
        { kind: "sticker", x: 60, y: 660, text: `Idée interdite${n}!`, style: "red", rotate: -4, size: 58, at: 34 },
        { kind: "sticker", x: 640, y: 660, text: "La Terre tourne", rotate: 3, size: 52, at: 100 },
        { kind: "circle", cx: 830, cy: 980, rx: 150, ry: 230, at: 164 },
        { kind: "sticker", x: 80, y: 1230, text: "Condamné", style: "red", rotate: -6, size: 92, at: 212 },
        { kind: "sticker", x: 420, y: 1330, text: "Jusqu'à sa mort, en 1642", rotate: 2, size: 48, at: 284 },
      ],
      caption: `Mais il défend une *idée interdite*${n}: la Terre tourne autour du Soleil. En 1633, l'Inquisition *le condamne*. Il finira sa vie *enfermé chez lui*.`,
      credit: "Tableau de Cristiano Banti, 1857",
    },
    {
      kind: "collage",
      frames: 226,
      mode: "dark",
      transition: "split",
      illus: [
        { kind: "medaillons", d: 200, y: 340, at: 8, every: 10, photos: [{ src: `${d}/cut/io.png`, nom: "Io" }, { src: `${d}/cut/europe.png`, nom: "Europe" }, { src: `${d}/cut/ganymede.png`, nom: "Ganymède" }, { src: `${d}/cut/callisto.png`, nom: "Callisto" }] },
        { kind: "jumelles", cy: 1000, r: 300, at: 82 },
      ],
      doodles: [
        { kind: "sticker", x: 250, y: 640, text: "Les lunes galiléennes", rotate: -2, size: 56, at: 52 },
        { kind: "sticker", x: 80, y: 1290, text: `Ce soir${n}!`, style: "red", rotate: -4, size: 76, at: 140 },
      ],
      caption: "Ces quatre lunes portent aujourd'hui *son nom*. Et *ce soir*, avec de simples jumelles, vous pouvez les voir, *vous aussi*.",
      credit: "Lunes de Jupiter, NASA",
      signoff: true,
    },
  ],
};

export const galileeJupiter = avecVoix(episode, voix);
