import { Episode } from "../reel/types";
import { avecVoix } from "../reel/voix";
import voix from "./wegener-continents.voix.json";

// « Les continents bougent, et l'homme qui l'a compris a été moqué » (≈ 1 min 13).
// Sources : Smithsonian Magazine, « When Continental Drift Was Considered Pseudoscience » (atlas de Noël
// 1910, « delirious ravings », « fairy tale », « pseudo-science », mort au Groenland en novembre 1930 à
// 50 ans, retournement au milieu des années 1960) ; Scientific American, « January 6, 1912: Continental
// Drift » ; UC Berkeley (fossiles, roches, presque tous les géologues convaincus à la fin des années 1960) ;
// USGS, « This Dynamic Earth » (dorsale atlantique, 2,5 cm par an) ; NOAA (continents : 1,5 cm par an en moyenne, comme les ongles des pieds).
// Recollement de l'Atlantique : pôles de rotation de Bullard et al., 1965.
// Images : Wikimedia Commons, domaine public ou CC0 (public/wegener-continents/credits.json).
const n = "\u00A0";
const d = "wegener-continents";

const episode: Episode = {
  id: d,
  theme: "geographie-monde",
  paper: `${d}/fig4.jpg`,
  scenes: [
    {
      kind: "collage",
      frames: 202,
      mode: "dark",
      bigAvant: `ÇA BOUGE${n}!`,
      big: "50 ANS",
      bigTop: 230,
      bigDelay: 112,
      enter: { title: "stamp" },
      illus: { kind: "derive", cy: 900, r: 420, centre: [-28, 14], de: 1, vers: 0, at: 6, dur: 80 },
      doodles: [
        { kind: "sticker", x: 60, y: 1190, text: "Sous nos pieds", rotate: -4, size: 62, at: 34 },
        { kind: "sticker", x: 420, y: 480, text: "de moqueries", style: "red", rotate: 3, size: 66, at: 124 },
      ],
      caption: "Les continents *bougent* sous nos pieds. Mais l'homme qui l'a compris a été *moqué* par les savants pendant *cinquante ans*.",
    },
    {
      kind: "collage",
      frames: 274,
      mode: "light",
      transition: "zoom",
      date: "Noël 1910",
      illus: [
        { kind: "derive", cy: 860, r: 520, centre: [-14, -8], de: 0, vers: 1, at: 196, dur: 40, duo: true, arrive: 110 },
        { kind: "medaillons", x: 850, d: 300, y: 330, at: 68, every: 10, photos: [{ src: `${d}/wegener-rond.jpg` }] },
      ],
      doodles: [
        { kind: "sticker", x: 420, y: 520, text: "Alfred Wegener", style: "red", rotate: -3, size: 52, at: 82 },
        { kind: "sticker", x: 110, y: 1110, text: "Brésil", rotate: -4, size: 60, at: 168 },
        { kind: "sticker", x: 730, y: 800, text: "Afrique", rotate: 4, size: 60, at: 184 },
        { kind: "sticker", x: 250, y: 1270, text: `Comme un puzzle${n}!`, style: "red", rotate: -2, size: 66, at: 236 },
      ],
      caption: "Noël 1910. *Alfred Wegener* feuillette un atlas. Un détail le frappe : le Brésil et l'Afrique *s'emboîtent*, comme un puzzle.",
    },
    {
      kind: "collage",
      frames: 191,
      mode: "dark",
      transition: "push",
      illus: [
        { kind: "derive", cy: 960, r: 440, centre: [-14, -14], de: 0, vers: 0, at: 0, dur: 10, duo: true, liens: [{ sud: [-50, -23], afrique: [19, -26], at: 104 }, { sud: [-51, -30], afrique: [24, -32], at: 146 }] },
        { kind: "medaillons", x: 230, d: 330, y: 480, at: 88, every: 10, photos: [{ src: `${d}/meso-rond.jpg` }] },
      ],
      doodles: [
        { kind: "sticker", x: 80, y: 290, text: "Il lui faut des preuves", style: "red", rotate: -3, size: 60, at: 14 },
        { kind: "sticker", x: 430, y: 480, text: "Mêmes fossiles", rotate: 3, size: 62, at: 98 },
        { kind: "sticker", x: 500, y: 1270, text: "Mêmes roches", rotate: -3, size: 62, at: 144 },
      ],
      caption: "Il cherche *des preuves*. Des deux côtés de l'océan, il retrouve *les mêmes fossiles*, et *les mêmes roches*.",
      credit: "Mésosaure, dessin de 1917",
    },
    {
      kind: "collage",
      frames: 264,
      mode: "light",
      transition: "split",
      date: "6 janvier 1912",
      big: "PANGÉE",
      bigTop: 1120,
      bigDelay: 206,
      enter: { title: "stamp" },
      illus: { kind: "derive", cy: 770, r: 335, centre: [-20, 16], de: 0, vers: 1, at: 112, dur: 66, arrive: 110 },
      doodles: [
        { kind: "sticker", x: 80, y: 400, text: `Il ose le dire${n}!`, style: "red", rotate: -4, size: 62, at: 68 },
        { kind: "sticker", x: 560, y: 1000, text: "Un seul continent", rotate: 3, size: 54, at: 166 },
      ],
      caption: "Le 6 janvier 1912, il ose le dire en public : autrefois, les continents n'en formaient *qu'un seul*. On l'appellera *la Pangée*.",
    },
    {
      kind: "collage",
      frames: 219,
      mode: "dark",
      transition: "tear",
      big: "MÉTÉO",
      bigTop: 1090,
      bigDelay: 82,
      enter: { title: "letters", band: "unroll" },
      band: { src: `${d}/ballon.jpg`, top: 290, height: 740, rotate: -2, focus: [50, 40] },
      doodles: [
        { kind: "sticker", x: 80, y: 340, text: "Pas géologue", style: "red", rotate: -4, size: 66, at: 34 },
        { kind: "sticker", x: 520, y: 800, text: "En ballon, en 1912", rotate: 3, size: 52, at: 100 },
        { kind: "sticker", x: 80, y: 950, text: `Quelle force${n}? Mystère`, rotate: -2, size: 64, at: 156 },
      ],
      caption: "Problème : Wegener n'est *pas géologue*, il étudie *la météo*. Et il ne sait pas dire *quelle force* déplace les continents.",
      credit: "Les frères Wegener en ballon, 1912",
    },
    {
      kind: "collage",
      frames: 177,
      mode: "light",
      transition: "flash",
      enter: { cut: "pop" },
      cut: { src: `${d}/cut/w1910.png`, height: 980, bottom: 1420 },
      doodles: [
        { kind: "sticker", x: 90, y: 300, text: "Les géologues attaquent", rotate: -3, size: 60, at: 20 },
        { kind: "sticker", x: 580, y: 470, text: `«${n}Délire${n}!${n}»`, style: "red", rotate: 5, size: 84, at: 74 },
        { kind: "sticker", x: 50, y: 830, text: `«${n}Conte de fées${n}!${n}»`, style: "red", rotate: -4, size: 62, at: 100 },
        { kind: "sticker", x: 210, y: 1190, text: `«${n}Fausse science${n}!${n}»`, style: "red", rotate: 3, size: 78, at: 132 },
      ],
      caption: "Les géologues *se déchaînent*. Ils parlent de *délire*, de *conte de fées*, de *fausse science*.",
      credit: "Alfred Wegener, 1910",
    },
    {
      kind: "collage",
      frames: 253,
      mode: "dark",
      transition: "tear",
      date: "Novembre 1930",
      big: "50 ANS",
      bigTop: 1090,
      bigDelay: 204,
      enter: { title: "wipe", band: "drop" },
      band: { src: `${d}/groenland.jpg`, top: 290, height: 760, rotate: 2, focus: [30, 40] },
      doodles: [
        { kind: "sticker", x: 590, y: 380, text: "Au Groenland", rotate: 4, size: 62, at: 40 },
        { kind: "circle", cx: 370, cy: 560, rx: 190, ry: 220, at: 90 },
        { kind: "sticker", x: 330, y: 960, text: "Il ne reviendra pas", style: "red", rotate: 3, size: 62, at: 148 },
      ],
      caption: "En novembre 1930, il ravitaille des chercheurs au cœur du *Groenland*. Il *meurt* sur le chemin du retour. Il venait d'avoir *cinquante ans*.",
      credit: "Wegener et Rasmus Villumsen, 1930",
    },
    {
      kind: "collage",
      frames: 240,
      mode: "light",
      transition: "push",
      illus: [
        { kind: "ecran", top: 400, vues: [{ src: `${d}/atlantique.jpg`, at: 0, focus: [20, 45], couleur: true }] },
        { kind: "dorsale", top: 760, hauteur: 590, at: 134, dur: 80 },
      ],
      doodles: [
        { kind: "sticker", x: 80, y: 290, text: "Le fond des océans", rotate: -3, size: 62, at: 40 },
        { kind: "sticker", x: 560, y: 640, text: "Une cicatrice", style: "red", rotate: 4, size: 60, at: 112 },
        { kind: "arrow", from: [600, 700], to: [340, 580], at: 118 },
        { kind: "sticker", x: 330, y: 1290, text: "Il s'ouvre au milieu", style: "red", rotate: -2, size: 60, at: 156 },
      ],
      caption: "Plus tard, on explore enfin *le fond des océans*. Et là, surprise : il *s'ouvre au milieu*, et il écarte les continents.",
      credit: "Carte de Heezen et Tharp",
    },
    {
      kind: "collage",
      frames: 172,
      mode: "dark",
      transition: "split",
      big: `RAISON${n}!`,
      bigTop: 250,
      bigDelay: 118,
      enter: { title: "stamp", cut: "rise" },
      cut: { src: `${d}/cut/w1924.png`, height: 880, bottom: 1420 },
      doodles: [
        { kind: "sticker", x: 80, y: 540, text: "Années 1960", rotate: -4, size: 62, at: 20 },
        { kind: "sticker", x: 480, y: 1080, text: "Les géologues cèdent", rotate: 3, size: 48, at: 62 },
        { kind: "sticker", x: 90, y: 1220, text: "Trente ans après sa mort", style: "red", rotate: -2, size: 58, at: 132 },
      ],
      caption: "Dans les années soixante, presque tous les géologues *changent d'avis*. Wegener avait *raison*.",
    },
    {
      kind: "collage",
      frames: 241,
      mode: "light",
      transition: "zoom",
      big: `2,5${n}CM / AN`,
      bigTop: 240,
      bigDelay: 84,
      enter: { title: "stamp" },
      illus: [
        { kind: "derive", cy: 720, r: 250, centre: [-32, 38], de: 0.12, vers: 0, at: 14, dur: 90 },
        { kind: "ongle", top: 970, at: 142, dur: 50 },
      ],
      doodles: [
        { kind: "sticker", x: 50, y: 560, text: "Amérique", rotate: -4, size: 54, at: 40 },
        { kind: "sticker", x: 770, y: 600, text: "Europe", rotate: 4, size: 54, at: 30 },
        { kind: "sticker", x: 540, y: 890, text: "Comme vos ongles", style: "red", rotate: 3, size: 50, at: 168 },
      ],
      caption: "Aujourd'hui encore, l'Europe et l'Amérique *s'éloignent* de deux à trois centimètres par an. À peu près la vitesse à laquelle poussent *vos ongles*.",
      signoff: true,
    },
  ],
};

export const wegenerContinents = avecVoix(episode, voix);
