import { Episode } from "../reel/types";
import { avecVoix } from "../reel/voix";
import voix from "./samoa-jour-saute.voix.json";

// « Le vendredi qui n'a jamais existé » (≈ 1 min).
// Sources : dépêche AP reprise par l'Inquirer, 1er janvier 2012 (186 000 habitants, 4 juillet
// fêté deux fois en 1892, salariés payés, Samoa américaines à 125 km) ; EarthSky (23 h d'écart
// avec la Nouvelle-Zélande, 24 h avec les Samoa américaines) ; Al Jazeera, 9 mai 2011 (deux jours
// de travail perdus, deux anniversaires) ; Wikipédia, Time in Samoa (UTC-11 puis UTC+13).
// Images : Wikimedia Commons, domaine public (public/samoa-jour-saute/credits.json).
const n = "\u00A0";
const d = "samoa-jour-saute";
const mois = "DÉCEMBRE 2011";

const episode: Episode = {
  id: d,
  theme: "geographie-monde",
  paper: `${d}/apia.jpg`,
  scenes: [
    {
      kind: "collage",
      frames: 212,
      mode: "dark",
      bigAvant: "VENDREDI",
      big: "EFFACÉ",
      bigTop: 230,
      bigDelay: 132,
      enter: { title: "stamp" },
      illus: { kind: "feuillets", top: 620, arrache: 128, jours: [{ semaine: "JEUDI", jour: "29", mois, at: -8 }, { semaine: "VENDREDI", jour: "30", mois, at: 0 }, { semaine: "SAMEDI", jour: "31", mois, at: 8 }] },
      doodles: [
        { kind: "sticker", x: 80, y: 1100, text: "Tout un pays s'endort", rotate: -3, size: 52, at: 24 },
        { kind: "sticker", x: 420, y: 1200, text: "Et se réveille samedi", rotate: 2, size: 52, at: 76 },
        { kind: "sticker", x: 150, y: 1310, text: `Où est vendredi${n}?`, style: "red", rotate: 3, size: 56, at: 148 },
      ],
      caption: "Tout un pays s'endort *un jeudi*. Et se réveille *un samedi*. Le vendredi n'a *jamais existé*.",
    },
    {
      kind: "collage",
      frames: 217,
      mode: "light",
      transition: "push",
      date: "Samoa, océan Pacifique",
      illus: { kind: "ligne", cy: 790, zoomDe: 2.4, zoomDur: 44, at: 150, cote: "ouest" },
      doodles: [
        { kind: "sticker", x: 70, y: 365, text: `186${n}000 habitants`, style: "red", rotate: -4, size: 62, at: 96 },
        { kind: "sticker", x: 490, y: 1220, text: "Une ligne invisible", rotate: 3, size: 56, at: 164 },
      ],
      caption: `Nous sommes aux *Samoa*, en plein Pacifique. 186${n}000 habitants, et une *ligne invisible* juste à côté.`,
    },
    {
      kind: "collage",
      frames: 184,
      mode: "dark",
      transition: "split",
      illus: { kind: "ligne", cy: 850, at: 8, cote: "ouest", jours: { top: 330, at: 72, ecart: 54, gauche: "Demain", droite: "Aujourd'hui" } },
      doodles: [{ kind: "sticker", x: 150, y: 1240, text: "La ligne de changement de date", rotate: -2, size: 48, at: 20 }],
      caption: "C'est la *ligne de changement de date*. D'un côté, c'est *aujourd'hui*. De l'autre, c'est *déjà demain*.",
    },
    {
      kind: "collage",
      frames: 188,
      mode: "light",
      transition: "tear",
      date: "1892",
      big: "CALIFORNIE",
      bigTop: 1110,
      bigDelay: 122,
      enter: { title: "letters", band: "unroll" },
      band: { src: `${d}/malietoa.jpg`, top: 280, height: 780, rotate: -2, focus: [40, 40] },
      doodles: [
        { kind: "sticker", x: 80, y: 400, text: "Des marchands américains", style: "red", rotate: -4, size: 52, at: 56 },
        { kind: "sticker", x: 420, y: 940, text: "Changer de côté", rotate: 3, size: 62, at: 106 },
      ],
      caption: "En 1892, des *marchands américains* convainquent l'archipel de passer du côté de *la Californie*.",
      credit: "Samoa, 1887",
    },
    {
      kind: "collage",
      frames: 203,
      mode: "dark",
      transition: "zoom",
      big: `EN${n}DOUBLE`,
      bigTop: 260,
      bigDelay: 128,
      enter: { title: "stamp" },
      illus: { kind: "feuillets", top: 640, jours: [{ semaine: "1892", jour: "4", mois: "JUILLET", at: 14 }, { semaine: "1892", jour: "4", mois: "JUILLET", at: 122, fort: true }] },
      doodles: [
        { kind: "sticker", x: 90, y: 530, text: "Une journée à revivre", rotate: -3, size: 56, at: 54 },
        { kind: "sticker", x: 330, y: 1160, text: "Fête nationale américaine", style: "red", rotate: 3, size: 46, at: 166 },
      ],
      caption: `Pour changer de côté, il faut *revivre une journée*. Cette année-là, les Samoa ont donc *deux fois* le 4${n}juillet.`,
    },
    {
      kind: "collage",
      frames: 194,
      mode: "light",
      transition: "split",
      illus: { kind: "ligne", cy: 780, lat: 24, at: 8, cote: "ouest", villes: [{ nom: "Australie", lon: 151, lat: -33.8, at: 128, dx: -40, dy: -50 }, { nom: "Nouvelle-Zélande", lon: 174.7, lat: -36.8, at: 152, dx: 20, dy: 120 }] },
      doodles: [
        { kind: "sticker", x: 80, y: 280, text: "Plus d'un siècle après", rotate: -3, size: 56, at: 20 },
        { kind: "sticker", x: 540, y: 1220, text: `Mauvais côté${n}!`, style: "red", rotate: 3, size: 58, at: 62 },
      ],
      caption: "Plus d'un siècle après, le problème *s'inverse*. Le pays commerce surtout avec *l'Australie* et la *Nouvelle-Zélande*.",
    },
    {
      kind: "collage",
      frames: 204,
      mode: "dark",
      transition: "push",
      big: `2${n}JOURS${n}PERDUS`,
      bigTop: 240,
      bigDelay: 132,
      enter: { title: "wipe" },
      illus: { kind: "semaines", top: 640, at: 48, perdus: 126, noms: ["Samoa", "Nouvelle-Zélande"] },
      doodles: [{ kind: "sticker", x: 400, y: 1130, text: "Chaque semaine", style: "red", rotate: 3, size: 58, at: 164 }],
      caption: `Quand c'est vendredi aux Samoa, c'est *déjà samedi* là-bas. Résultat${n}: *deux jours de travail* perdus chaque semaine.`,
    },
    {
      kind: "collage",
      frames: 212,
      mode: "light",
      transition: "tear",
      date: "29 décembre 2011",
      illus: { kind: "ligne", cy: 800, at: 2, zoomDe: 1, zoomFin: 1.9, zoomDur: 26, cote: "ouest", saut: 36 },
      doodles: [
        { kind: "sticker", x: 70, y: 350, text: "La ligne se décale", rotate: -3, size: 58, at: 48 },
        { kind: "sticker", x: 700, y: 330, text: "Minuit", style: "red", rotate: 5, size: 70, at: 128 },
        { kind: "sticker", x: 200, y: 1200, text: `Jeudi 29  →  samedi 31`, style: "red", rotate: -2, size: 62, at: 168 },
      ],
      caption: "Alors le pays *saute la ligne*. Le 29 décembre 2011, à minuit, on passe *directement au 31*.",
    },
    {
      kind: "collage",
      frames: 124,
      mode: "dark",
      transition: "flash",
      big: `PAYÉS${n}!`,
      bigTop: 250,
      bigDelay: 58,
      enter: { title: "stamp", band: "slap" },
      band: { src: `${d}/enfant.jpg`, top: 520, height: 720, rotate: -2, focus: [50, 40] },
      doodles: [
        { kind: "sticker", x: 80, y: 470, text: `Et les salariés${n}?`, rotate: -4, size: 58, at: 10 },
        { kind: "sticker", x: 430, y: 1150, text: "Pour un jour disparu", style: "red", rotate: 3, size: 56, at: 82 },
      ],
      caption: `Et les *salariés*${n}? Ils sont *payés* pour ce vendredi qui n'a pas existé.`,
      credit: "Apia, 2013, US Navy",
    },
    {
      kind: "collage",
      frames: 256,
      mode: "light",
      transition: "push",
      date: "Samoa américaines",
      big: `DEUX${n}FOIS`,
      bigTop: 1090,
      bigDelay: 186,
      enter: { title: "letters", band: "drop" },
      band: { src: `${d}/ofu2.jpg`, top: 280, height: 760, rotate: 2, focus: [40, 40] },
      doodles: [
        { kind: "sticker", x: 80, y: 400, text: `À 125${n}km`, style: "red", rotate: -4, size: 72, at: 46 },
        { kind: "sticker", x: 520, y: 420, text: "Restées hier", rotate: 4, size: 58, at: 92 },
        { kind: "sticker", x: 300, y: 950, text: `Double anniversaire${n}!`, style: "red", rotate: -2, size: 60, at: 200 },
      ],
      caption: "Les *Samoa américaines*, à 125 kilomètres, n'ont pas bougé. Un court voyage suffit pour fêter *deux fois* le même anniversaire.",
      credit: "Plage d'Ofu, National Park Service",
      signoff: true,
    },
  ],
};

export const samoaJourSaute = avecVoix(episode, voix);
