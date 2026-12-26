import { Episode } from "../reel/types";
import { avecVoix } from "../reel/voix";
import voix from "./janvier-janus.voix.json";

// « Décembre veut dire dix » (≈ 1 min 10).
// Sources : British Museum, « What's in a name? Months of the year » (Janus, Mars, septembre à
// décembre, Quintilis et Sextilis) ; National Geographic, « The new year once started in March »
// (dix mois, hiver sans nom, réforme attribuée à Numa) ; Encyclopaedia Romana, Université de
// Chicago (consuls du 15 mars au 1er janvier en 153 av. J.-C., révolte en Espagne, Nobilior).
// Images : Wikimedia Commons, domaine public ou CC0 (public/janvier-janus/credits.json).
const n = "\u00A0";
const d = "janvier-janus";

const episode: Episode = {
  id: d,
  theme: "litterature-langues",
  paper: `${d}/janus-bm.jpg`,
  scenes: [
    {
      kind: "collage",
      frames: 219,
      mode: "dark",
      bigAvant: `10${n}?`,
      big: "ERREUR",
      bigTop: 230,
      bigDelay: 128,
      enter: { title: "stamp" },
      illus: { kind: "feuillets", top: 650, jours: [{ semaine: "SON NOM", jour: "10", mois: "DÉCEMBRE", at: -10 }, { semaine: "SA PLACE", jour: "12", mois: "DÉCEMBRE", at: 72, fort: true }] },
      doodles: [
        { kind: "sticker", x: 90, y: 1130, text: "Décembre = dix", rotate: -3, size: 58, at: 22 },
        { kind: "sticker", x: 480, y: 560, text: `Mais 12e mois${n}!`, rotate: 3, size: 54, at: 90 },
        { kind: "sticker", x: 330, y: 1250, text: "Depuis plus de 2 000 ans", style: "red", rotate: 2, size: 52, at: 144 },
      ],
      caption: "Décembre veut dire *dix*. Pourtant, c'est le *douzième* mois. L'erreur dure depuis plus de *deux mille ans*.",
    },
    {
      kind: "collage",
      frames: 248,
      mode: "light",
      transition: "push",
      illus: { kind: "annee", top: 410, at: 0, every: 2, moderne: true, latin: [80, 112, 148, 22] },
      doodles: [{ kind: "sticker", x: 80, y: 290, text: `Tous décalés de deux${n}!`, style: "red", rotate: -3, size: 60, at: 194 }],
      caption: "Et décembre n'est *pas seul*. Septembre vient de *sept*, octobre de *huit*, novembre de *neuf*. Tous sont *décalés de deux*.",
    },
    {
      kind: "collage",
      frames: 216,
      mode: "dark",
      transition: "tear",
      date: "Rome antique",
      big: "MARS",
      bigTop: 1070,
      bigDelay: 124,
      enter: { title: "letters", band: "unroll" },
      band: { src: `${d}/forum2.jpg`, top: 280, height: 760, rotate: -2, focus: [30, 50] },
      illus: { kind: "medaillons", x: 800, d: 340, y: 660, at: 164, every: 10, photos: [{ src: `${d}/mars-rond.jpg` }] },
      doodles: [
        { kind: "sticker", x: 80, y: 410, text: "Aux débuts de Rome", rotate: -4, size: 56, at: 40 },
        { kind: "sticker", x: 80, y: 900, text: "Premier mois de l'année", style: "red", rotate: -2, size: 48, at: 138 },
      ],
      caption: "Pour comprendre, il faut remonter aux débuts de *Rome*. À l'époque, l'année commence *en mars*, le mois du dieu de la guerre.",
      credit: "Le Forum romain, Braun",
    },
    {
      kind: "collage",
      frames: 173,
      mode: "light",
      transition: "split",
      illus: { kind: "annee", top: 410, at: 0, every: 3, hiver: 96 },
      doodles: [
        { kind: "sticker", x: 80, y: 290, text: "Dix mois seulement", rotate: -3, size: 60, at: 30 },
        { kind: "sticker", x: 510, y: 1240, text: "L'hiver sans nom", style: "red", rotate: 3, size: 58, at: 122 },
      ],
      caption: `Elle ne compte que *dix mois*. Et après décembre${n}? *Rien*. L'hiver n'a même pas de nom.`,
    },
    {
      kind: "collage",
      frames: 199,
      mode: "dark",
      transition: "push",
      illus: [
        { kind: "annee", top: 480, at: -40, every: 1, hiver: -20, ajoute: 132 },
        { kind: "medaillons", x: 880, d: 220, y: 345, at: 36, every: 10, photos: [{ src: `${d}/numa.jpg` }] },
      ],
      doodles: [
        { kind: "sticker", x: 80, y: 300, text: "Selon la tradition", rotate: -3, size: 54, at: 14 },
        { kind: "sticker", x: 300, y: 395, text: "Le roi Numa", style: "red", rotate: 2, size: 58, at: 48 },
      ],
      caption: "Selon la tradition, *le roi Numa* comble ce vide. Il ajoute deux mois : *janvier et février*.",
      credit: "Numa, gravure du XVIe siècle",
    },
    {
      kind: "collage",
      frames: 235,
      mode: "light",
      transition: "zoom",
      big: "JANUS",
      bigTop: 240,
      bigDelay: 32,
      enter: { title: "stamp", cut: "rise" },
      cut: { src: `${d}/cut/janus.png`, height: 760, bottom: 1330 },
      doodles: [
        { kind: "sticker", x: 80, y: 1230, text: "Dieu des portes", rotate: -3, size: 58, at: 64 },
        { kind: "sticker", x: 520, y: 1290, text: "Et des commencements", rotate: 2, size: 46, at: 92 },
        { kind: "sticker", x: 60, y: 610, text: "Le passé", style: "red", rotate: -5, size: 66, at: 146 },
        { kind: "sticker", x: 740, y: 610, text: "L'avenir", style: "red", rotate: 5, size: 66, at: 194 },
      ],
      caption: "Janvier porte le nom de *Janus*, le dieu des portes et des commencements. Un visage regarde *le passé*, l'autre *l'avenir*.",
      credit: "Musées du Vatican",
    },
    {
      kind: "collage",
      frames: 174,
      mode: "dark",
      transition: "tear",
      illus: { kind: "envoi", top: 420, hauteur: 780, centre: [5, 41.5], zoom: 42, de: { nom: "Rome", lieu: [12.5, 41.9] }, vers: { nom: "Espagne", lieu: [-2.45, 41.8] }, at: 98, dur: 48 },
      doodles: [
        { kind: "sticker", x: 80, y: 300, text: "Toujours en mars…", rotate: -3, size: 60, at: 24 },
        { kind: "sticker", x: 480, y: 1190, text: `Révolte en Espagne${n}!`, style: "red", rotate: 3, size: 54, at: 120 },
      ],
      caption: "Mais l'année officielle débute *encore en mars*. Ce qui va tout changer, c'est *une guerre en Espagne*.",
    },
    {
      kind: "collage",
      frames: 233,
      mode: "light",
      transition: "split",
      date: "153 avant J.-C.",
      illus: { kind: "ephemeride", top: 440, every: 60, pages: [{ jour: "15", mois: "MARS" }, { jour: "1", mois: "JANVIER", at: 156 }] },
      doodles: [
        { kind: "sticker", x: 70, y: 380, text: "Avant : le 15 mars", rotate: -4, size: 50, at: 44 },
        { kind: "sticker", x: 520, y: 1070, text: "Trop tard pour partir", rotate: 4, size: 48, at: 98 },
        { kind: "sticker", x: 200, y: 1210, text: "Le nouveau Nouvel An", style: "red", rotate: -2, size: 62, at: 202 },
      ],
      caption: "En 153 avant Jésus-Christ, Rome veut envoyer son *nouveau chef* plus tôt. Elle avance donc le début de l'année au *1er janvier*.",
    },
    {
      kind: "collage",
      frames: 162,
      mode: "dark",
      transition: "push",
      illus: { kind: "annee", top: 410, at: -60, every: 1, ajoute: -40, decale: 20, latin: [104, 111, 118, 125] },
      doodles: [
        { kind: "sticker", x: 80, y: 290, text: "Deux de plus devant", rotate: -3, size: 56, at: 50 },
        { kind: "sticker", x: 470, y: 1250, text: "Les noms restent", style: "red", rotate: 3, size: 60, at: 130 },
      ],
      caption: "Deux mois *passent devant*, et tous les autres reculent. Mais personne ne change *leurs noms*.",
    },
    {
      kind: "collage",
      frames: 234,
      mode: "light",
      transition: "zoom",
      big: "TOUJOURS DIX",
      bigTop: 960,
      bigDelay: 160,
      enter: { title: "stamp" },
      illus: { kind: "medaillons", d: 410, y: 620, at: 44, every: 48, photos: [{ src: `${d}/cesar-rond.jpg` }, { src: `${d}/auguste-rond.jpg` }] },
      doodles: [
        { kind: "sticker", x: 130, y: 290, text: "Deux mois rebaptisés", rotate: -3, size: 58, at: 16 },
        { kind: "sticker", x: 170, y: 830, text: "Juillet : Jules", rotate: -3, size: 56, at: 62 },
        { kind: "sticker", x: 570, y: 850, text: "Août : Auguste", rotate: 3, size: 54, at: 108 },
        { kind: "sticker", x: 330, y: 1190, text: "Décembre, lui…", style: "red", rotate: -2, size: 64, at: 142 },
      ],
      caption: "Plus tard, juillet et août prennent les noms de *Jules César* et d'*Auguste*. Décembre, lui, s'appelle *toujours dix*.",
      signoff: true,
    },
  ],
};

export const janvierJanus = avecVoix(episode, voix);
