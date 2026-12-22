import { Episode } from "../reel/types";
import { avecVoix } from "../reel/voix";
import voix from "./noel-25-decembre.voix.json";

// « Pourquoi Noël tombe un 25 décembre » (≈ 1 min).
// Sources : A. McGowan, How December 25 Became Christmas, Biblical Archaeology
// Society (Clément d'Alexandrie : 20 mai, 20 ou 21 avril ; note du XIIe siècle ;
// conception le 25 mars : Tertullien, Augustin) ; National Geographic ; Université
// de Chicago, Encyclopaedia Romana ; Wikipédia, Calendar of 354
// (« VIII kal. Ian. natus Christus in Betleem Iudeae » ; « N INVICTI CM XXX »).
// Les deux hypothèses sont présentées, aucune n'est tranchée.
// Images : Wikimedia Commons, domaine public ou CC0 (public/noel-25-decembre/credits.json).
const n = "\u00A0";
const d = "noel-25-decembre";

const episode: Episode = {
  id: "noel-25-decembre",
  theme: "histoire",
  paper: `${d}/natales.png`,
  scenes: [
    {
      kind: "collage",
      frames: 180,
      mode: "dark",
      big: `25${n}DÉC.`,
      bigTop: 1120,
      enter: { title: "stamp", band: "slap" },
      band: { src: `${d}/honthorst.jpg`, top: 240, height: 820, rotate: -2, focus: [62, 50] },
      doodles: [
        { kind: "underline", y: 1252, x0: 170, x1: 910, at: 30 },
        { kind: "sticker", x: 90, y: 1010, text: `Mauvais jour${n}?`, style: "red", rotate: -5, size: 84, at: 44 },
        { kind: "circle", cx: 660, cy: 780, rx: 260, ry: 150, at: 92 },
        { kind: "sticker", x: 80, y: 330, text: `Né quand${n}?`, rotate: 4, size: 72, at: 124 },
      ],
      caption: `Et si on fêtait Noël le *mauvais jour*${n}? La Bible ne donne *aucune date* pour la naissance de Jésus.`,
      credit: "Gerard van Honthorst, 1622",
    },
    {
      kind: "collage",
      frames: 222,
      mode: "light",
      transition: "tear",
      date: "Vers l'an 200",
      illus: {
        kind: "ephemeride",
        top: 360,
        every: 60,
        pages: [
          { jour: "?", mois: "NAISSANCE" },
          { jour: "20", mois: "MAI", at: 56 },
          { jour: "20", mois: "AVRIL", at: 100 },
          { jour: "25", mois: "DÉCEMBRE", at: 148, barre: true },
        ],
      },
      doodles: [
        { kind: "sticker", x: 80, y: 1090, text: "Clément d'Alexandrie", style: "red", rotate: -3, size: 50, at: 34 },
        { kind: "sticker", x: 480, y: 1210, text: "Pas dans la liste", rotate: 3, size: 58, at: 180 },
      ],
      caption: "Vers l'an 200, certains proposent le *20 mai*. D'autres, le *20 avril*. Décembre n'est même *pas dans la liste*.",
    },
    {
      kind: "collage",
      frames: 169,
      mode: "dark",
      transition: "push",
      date: "Rome",
      big: "354",
      bigTop: 1090,
      bigDelay: 86,
      enter: { title: "wipe", band: "drop" },
      band: { src: `${d}/dedicace.png`, top: 250, height: 800, rotate: 2, focus: [50, 62] },
      doodles: [
        { kind: "circle", cx: 540, cy: 690, rx: 270, ry: 180, at: 40 },
        { kind: "sticker", x: 80, y: 940, text: "La plus ancienne trace", style: "red", rotate: -4, size: 54, at: 58 },
      ],
      caption: "La plus ancienne trace sûre vient de *Rome*. C'est un calendrier de l'an *354*.",
      credit: "Chronographe de 354, copie moderne",
    },
    {
      kind: "collage",
      frames: 216,
      mode: "light",
      transition: "split",
      date: "VIII kal. Ian.",
      illus: {
        kind: "compte",
        top: 520,
        at: 26,
        every: 18,
        jours: [
          { jour: "1", mois: "JANV." },
          { jour: "31", mois: "DÉC." },
          { jour: "30", mois: "DÉC." },
          { jour: "29", mois: "DÉC." },
          { jour: "28", mois: "DÉC." },
          { jour: "27", mois: "DÉC." },
          { jour: "26", mois: "DÉC." },
          { jour: "25", mois: "DÉC." },
        ],
      },
      doodles: [{ kind: "sticker", x: 80, y: 340, text: `«${n}Né le 8e jour avant janvier${n}»`, rotate: -2, size: 54, at: 14 }],
      caption: `On y lit${n}: né le *huitième jour* avant les calendes de janvier. Comptez à rebours${n}: c'est le *25 décembre*.`,
    },
    {
      kind: "collage",
      frames: 247,
      mode: "dark",
      transition: "zoom",
      date: "Le même jour",
      big: "SOLEIL",
      bigTop: 320,
      bigDelay: 66,
      enter: { title: "letters", cut: "pop" },
      cut: { src: `${d}/cut/constantin-or.png`, height: 800, bottom: 1340 },
      doodles: [
        { kind: "circle", cx: 400, cy: 790, rx: 150, ry: 190, at: 92 },
        { kind: "sticker", x: 60, y: 1010, text: "Le dieu Soleil", style: "red", rotate: -4, size: 56, at: 110 },
        { kind: "sticker", x: 310, y: 1250, text: "30 courses de chars", rotate: 3, size: 66, at: 178 },
      ],
      caption: `Le même jour, ce calendrier note une autre naissance${n}: celle du *Soleil invaincu*. Rome la fête avec *30 courses* de chars.`,
      credit: "Constantin et Sol, pièce d'or, 313",
    },
    {
      kind: "collage",
      frames: 190,
      mode: "light",
      transition: "flash",
      date: "Piste n° 1",
      illus: { kind: "solstice", top: 460, at: 24, dur: 140, titre: "Durée du jour", debut: "Automne", creux: "Solstice", fin: "Printemps" },
      doodles: [{ kind: "sticker", x: 400, y: 300, text: "Remplacer la fête", style: "red", rotate: -3, size: 60, at: 52 }],
      caption: `Première piste${n}: l'Église aurait *remplacé* cette fête païenne. Juste au moment où les *jours rallongent*.`,
    },
    {
      kind: "collage",
      frames: 164,
      mode: "dark",
      transition: "push",
      date: `Un problème${n}?`,
      illus: { kind: "tirage", src: `${d}/christ-soleil.jpg`, top: 290, size: 760 },
      doodles: [
        { kind: "sticker", x: 540, y: 900, text: "Aucun texte", style: "red", rotate: -6, size: 84, at: 38 },
        { kind: "timeline", y: 1220, from: "An 354", to: "XIIe s.", mid: "800 ans de silence", cross: false, at: 62, travel: [84, 136] },
      ],
      caption: "Mais *aucun* auteur chrétien de l'époque ne le dit. L'idée n'apparaît par écrit qu'au *12e siècle*.",
      credit: "Le Christ en Soleil ? Mosaïque, Vatican",
    },
    {
      kind: "collage",
      frames: 207,
      mode: "light",
      transition: "tear",
      date: "Piste n° 2",
      enter: { band: "slap" },
      band: { src: `${d}/annonciation.jpg`, top: 250, height: 700, rotate: 2, focus: [50, 50] },
      illus: { kind: "mois", top: 1150, at: 116, every: 7, mois: ["avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."], debut: "25 mars", fin: "25 décembre" },
      doodles: [
        { kind: "sticker", x: 80, y: 390, text: "Un calcul", style: "red", rotate: -4, size: 64, at: 28 },
        { kind: "sticker", x: 590, y: 850, text: "L'Annonciation", rotate: 4, size: 54, at: 76 },
      ],
      caption: `Deuxième piste${n}: un calcul. Jésus aurait été conçu un *25 mars*. Ajoutez *neuf mois*.`,
      credit: "Fra Angelico, L'Annonciation",
    },
    {
      kind: "collage",
      frames: 151,
      mode: "dark",
      transition: "split",
      date: "Saturnales",
      enter: { band: "drop" },
      band: { src: `${d}/saturnales.jpg`, top: 250, height: 760, rotate: -2, focus: [50, 70] },
      doodles: [
        { kind: "sticker", x: 540, y: 330, text: "Banquets et cadeaux", rotate: 4, size: 46, at: 30 },
        { kind: "timeline", y: 1170, from: "17 déc.", to: "23 déc.", mid: "7 jours de fête", cross: false, at: 50, travel: [82, 118] },
      ],
      caption: `Et les Saturnales, la grande fête romaine${n}? Elles se terminaient le *23 décembre*.`,
      credit: "Antoine-François Callet, 1783",
    },
    {
      kind: "collage",
      frames: 224,
      mode: "light",
      transition: "zoom",
      illus: { kind: "tirage", src: `${d}/giotto.jpg`, top: 300, size: 860, colorAt: 74, legende: "Giotto, La Nativité, vers 1305" },
      doodles: [
        { kind: "sticker", x: 70, y: 330, text: "Affaire non classée", style: "red", rotate: -5, size: 62, at: 30 },
        { kind: "sticker", x: 500, y: 1080, text: `1${n}700 ans`, rotate: 4, size: 96, at: 118 },
      ],
      caption: `Les historiens n'ont toujours *pas tranché*. Mais à Rome, depuis près de 1${n}700${n}ans, la date n'a *pas bougé*.`,
      signoff: true,
    },
  ],
};

export const noel25Decembre = avecVoix(episode, voix);
