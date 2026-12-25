import { Episode } from "../reel/types";
import { avecVoix } from "../reel/voix";
import voix from "./edison-ampoule.voix.json";

// « La nuit où une rue s'est allumée » (≈ 1 min 10).
// Sources : Thomas A. Edison Papers, Rutgers, « The carbon filament lamp » (fil de coton,
// 22 octobre 1879, 13 h 30 ; carton en fer à cheval) et « Demonstrating the new light »
// (25 lampes au laboratoire, 20 dans la rue et les maisons, trains supplémentaires, tempête) ;
// History.com, « When Edison turned night into day » (brevet de Moleyns en 1841, poils de barbe,
// actions du gaz −15 %, ampoule sous l'eau, huit ampoules volées) ; ETHW, Pearl Street, 4 septembre 1882.
// Images : Wikimedia Commons, domaine public ou CC0 (public/edison-ampoule/credits.json).
const n = "\u00A0";
const d = "edison-ampoule";

const episode: Episode = {
  id: d,
  theme: "technologie-ia",
  paper: `${d}/pearl.png`,
  scenes: [
    {
      kind: "collage",
      frames: 213,
      mode: "dark",
      bigAvant: "INVENTEUR",
      big: "PAS LUI",
      bigTop: 230,
      bigDelay: 40,
      enter: { title: "stamp", cut: "rise" },
      cut: { src: `${d}/cut/jeune.png`, height: 1060, bottom: 1450, x: -190 },
      illus: { kind: "ampoule", x: 820, y: 800, h: 470, forme: "fer", at: 128 },
      doodles: [
        { kind: "sticker", x: 560, y: 1080, text: "31 décembre 1879", rotate: -3, size: 54, at: 84 },
        { kind: "sticker", x: 500, y: 1210, text: "Nos nuits changent", style: "red", rotate: 3, size: 56, at: 138 },
      ],
      caption: "Edison n'a *pas inventé* l'ampoule. Mais un 31 décembre, il a changé *nos nuits* pour toujours.",
      credit: "Thomas Edison, vers 1878",
    },
    {
      kind: "collage",
      frames: 214,
      mode: "light",
      transition: "push",
      date: "Vers 1840",
      illus: { kind: "ampoule", x: 540, y: 800, h: 740, forme: "droit", at: 62, casse: 158 },
      doodles: [
        { kind: "sticker", x: 80, y: 400, text: "40 ans plus tôt", rotate: -4, size: 58, at: 22 },
        { kind: "sticker", x: 640, y: 480, text: "Déjà brillant", rotate: 4, size: 56, at: 84 },
        { kind: "sticker", x: 330, y: 1210, text: `Brûlé en un éclair${n}!`, style: "red", rotate: -3, size: 60, at: 170 },
      ],
      caption: "Près de *40 ans avant lui*, on savait déjà faire briller un fil dans du verre. Le problème : il *brûlait trop vite*.",
    },
    {
      kind: "collage",
      frames: 250,
      mode: "dark",
      transition: "split",
      date: "Menlo Park",
      big: `LEQUEL${n}?`,
      bigTop: 900,
      bigDelay: 54,
      enter: { title: "stamp", band: "unroll" },
      band: { src: `${d}/equipe.jpg`, top: 280, height: 500, rotate: -2, focus: [60, 60] },
      illus: { kind: "essais", top: 830, essais: [{ matiere: "soie", nom: "Soie", at: 142 }, { matiere: "liege", nom: "Liège", at: 168 }, { matiere: "barbe", nom: "Barbe", at: 194 }] },
      doodles: [
        { kind: "sticker", x: 80, y: 400, text: "Près de New York", rotate: -4, size: 54, at: 40 },
        { kind: "sticker", x: 470, y: 700, text: "Le bon filament", style: "red", rotate: 3, size: 62, at: 92 },
      ],
      caption: "À *Menlo Park*, près de New York, son équipe cherche le bon filament. Elle essaie la soie, le liège, et même des *poils de barbe*.",
      credit: "Le laboratoire d'Edison",
    },
    {
      kind: "collage",
      frames: 199,
      mode: "light",
      transition: "tear",
      date: "22 octobre 1879",
      illus: { kind: "ampoule", x: 540, y: 960, h: 560, forme: "droit", at: 76, heures: { total: 13.5, dur: 84, top: 370 } },
      doodles: [
        { kind: "sticker", x: 70, y: 700, text: "Un fil de coton", rotate: -4, size: 58, at: 88 },
        { kind: "sticker", x: 660, y: 1180, text: "Carbonisé", rotate: 4, size: 58, at: 120 },
        { kind: "sticker", x: 700, y: 640, text: `Il tient${n}!`, style: "red", rotate: 5, size: 66, at: 154 },
      ],
      caption: "Le 22 octobre 1879, un simple *fil de coton carbonisé* tient *treize heures et demie*.",
    },
    {
      kind: "collage",
      frames: 184,
      mode: "dark",
      transition: "zoom",
      big: "CARTON",
      bigTop: 240,
      bigDelay: 46,
      enter: { title: "letters" },
      illus: { kind: "ampoule", x: 540, y: 880, h: 720, forme: "fer", at: 106 },
      doodles: [
        { kind: "sticker", x: 70, y: 560, text: "Plié en fer à cheval", rotate: -4, size: 52, at: 82 },
        { kind: "arrow", from: [300, 660], to: [480, 740], at: 92 },
        { kind: "sticker", x: 640, y: 1130, text: "Dans le vide", style: "red", rotate: 4, size: 62, at: 142 },
      ],
      caption: "Puis l'équipe trouve mieux : *un morceau de carton*, plié en *fer à cheval* et enfermé dans le vide.",
    },
    {
      kind: "collage",
      frames: 177,
      mode: "light",
      transition: "push",
      big: `−15${n}%`,
      bigTop: 250,
      bigDelay: 122,
      enter: { title: "stamp" },
      illus: { kind: "chute", top: 620, at: 12, dur: 118 },
      doodles: [
        { kind: "sticker", x: 80, y: 510, text: "La presse s'emballe", rotate: -3, size: 56, at: 14 },
        { kind: "sticker", x: 440, y: 630, text: "Les compagnies de gaz", style: "red", rotate: 3, size: 48, at: 84 },
        { kind: "sticker", x: 170, y: 1010, text: "En un mois", rotate: -3, size: 58, at: 58 },
      ],
      caption: `La presse l'annonce. En un mois, les actions des *compagnies de gaz* perdent environ *15${n}%*.`,
    },
    {
      kind: "collage",
      frames: 204,
      mode: "dark",
      transition: "tear",
      date: "31 décembre 1879",
      illus: { kind: "train", src: `${d}/cut/loco.png`, x: 60, bas: 1150, largeur: 1000, dur: 40, at: 100 },
      doodles: [
        { kind: "sticker", x: 80, y: 420, text: "Portes ouvertes", rotate: -4, size: 68, at: 52 },
        { kind: "sticker", x: 600, y: 540, text: `En pleine tempête${n}!`, style: "red", rotate: 4, size: 48, at: 112 },
        { kind: "sticker", x: 250, y: 1220, text: "Trains spéciaux", rotate: -2, size: 66, at: 146 },
      ],
      caption: "Le 31 décembre, Edison *ouvre ses portes*. Malgré la tempête, des *trains spéciaux* amènent la foule.",
      credit: "Locomotive du Pennsylvania Railroad",
    },
    {
      kind: "collage",
      frames: 229,
      mode: "dark",
      transition: "flash",
      illus: { kind: "rue", sol: 1130, at: 30, every: 5, rue: 142 },
      doodles: [
        { kind: "sticker", x: 80, y: 290, text: "25 lampes au laboratoire", rotate: -3, size: 54, at: 74 },
        { kind: "sticker", x: 470, y: 400, text: "20 autres dehors", style: "red", rotate: 3, size: 62, at: 166 },
      ],
      caption: "Et là, *le choc*. *25 lampes* brillent dans le laboratoire. *20 autres* éclairent la rue et les maisons voisines.",
    },
    {
      kind: "collage",
      frames: 211,
      mode: "light",
      transition: "split",
      illus: { kind: "ampoule", x: 540, y: 760, h: 680, forme: "fer", at: 18, eau: 46 },
      doodles: [
        { kind: "sticker", x: 70, y: 270, text: "Plongée dans l'eau", rotate: -4, size: 58, at: 62 },
        { kind: "sticker", x: 600, y: 390, text: `Elle brille encore${n}!`, rotate: 4, size: 48, at: 100 },
        { kind: "sticker", x: 190, y: 1230, text: `8 ampoules volées${n}!`, style: "red", rotate: -2, size: 70, at: 160 },
      ],
      caption: "Edison montre même une ampoule *plongée dans l'eau* : elle brille encore. Dans la cohue, *huit ampoules* sont volées.",
    },
    {
      kind: "collage",
      frames: 249,
      mode: "dark",
      transition: "zoom",
      date: "New York, 1882",
      illus: { kind: "ville", sol: 1210, at: 26, dur: 78, feux: 146 },
      doodles: [
        { kind: "sticker", x: 80, y: 400, text: "Tout un quartier s'allume", rotate: -3, size: 52, at: 62 },
        { kind: "sticker", x: 560, y: 520, text: `Ce soir, minuit${n}!`, style: "red", rotate: 4, size: 56, at: 134 },
      ],
      caption: "Moins de *trois ans plus tard*, tout un quartier de New York s'allume. Et *ce soir*, à minuit, regardez les villes briller.",
      signoff: true,
    },
  ],
};

export const edisonAmpoule = avecVoix(episode, voix);
