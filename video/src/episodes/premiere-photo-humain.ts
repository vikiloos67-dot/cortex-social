import { Episode } from "../reel/types";
import { avecVoix } from "../reel/voix";
import voix from "./premiere-photo-humain.voix.json";

// « Le premier humain jamais photographié » (≈ 1 min 08).
// Sources : Wikipedia, « Boulevard du Temple (photograph) » (8 h du matin, entre le 24 avril et le
// 4 mai 1838 ou 1837, pose de quatre à cinq minutes) ; Smithsonian Magazine, octobre 2026 (endroit
// exact retrouvé par trois cinéastes, plaque « Un détail imprévu » posée le 15 octobre 2026 ; pose
// jusqu'à dix minutes) ; Library of Congress, « Robert Cornelius and the First Selfie » (automne
// 1839, dix à quinze minutes) ; Metropolitan Museum, « Daguerre and the Invention of Photography ».
// La vue est remise à l'endroit : un daguerréotype est inversé comme dans un miroir.
// Images : Wikimedia Commons, domaine public et CC0 (public/premiere-photo-humain/credits.json).
const n = "\u00A0";
const d = "premiere-photo-humain";
const rue = { src: `${d}/rue.jpg`, ratio: 1920 / 1379 };
const homme = { x: 0.799, y: 0.765 };

const episode: Episode = {
  id: d,
  theme: "arts-design",
  paper: `${d}/manie.jpg`,
  scenes: [
    {
      kind: "collage",
      frames: 230,
      mode: "dark",
      bigAvant: "LE PREMIER",
      big: `INCONNU${n}!`,
      bigTop: 220,
      bigDelay: 172,
      enter: { title: "stamp" },
      illus: { kind: "cliche", ...rue, top: 500, hauteur: 740, deja: true, etapes: [{ at: 0, x: 0.62, y: 0.6, z: 1.05 }, { at: 34, dur: 40, ...homme, z: 5 }] },
      doodles: [
        { kind: "circle", cx: 545, cy: 880, rx: 190, ry: 250, at: 84 },
        { kind: "sticker", x: 80, y: 465, text: "La plus ancienne photo", rotate: -3, size: 54, at: 18 },
        { kind: "sticker", x: 560, y: 1180, text: "d'un humain", rotate: 3, size: 64, at: 66 },
        { kind: "sticker", x: 80, y: 1290, text: "Il ne l'a jamais su", style: "red", rotate: -3, size: 66, at: 178 },
      ],
      caption: "Voici la *plus ancienne photo* connue d'un être humain. Cet homme est entré *dans l'histoire*. Et il ne l'a *jamais su*.",
      credit: "Louis Daguerre, 1838",
    },
    {
      kind: "collage",
      frames: 217,
      mode: "light",
      transition: "push",
      date: "Paris, 1838",
      big: "8 H 00",
      bigTop: 290,
      bigDelay: 68,
      enter: { cut: "slide", title: "letters" },
      cut: { src: `${d}/cut/appareil.png`, height: 560, bottom: 1330, x: 190 },
      illus: { kind: "medaillons", x: 270, d: 380, y: 780, at: 14, every: 10, photos: [{ src: `${d}/visage.jpg`, nom: "Louis Daguerre" }] },
      doodles: [
        { kind: "sticker", x: 560, y: 650, text: "Son appareil", rotate: 4, size: 58, at: 122 },
        { kind: "sticker", x: 80, y: 1270, text: "Boulevard du Temple", style: "red", rotate: -3, size: 60, at: 166 },
      ],
      caption: "Paris, 1838. Il est *8 heures du matin*. Louis Daguerre pointe son appareil vers *le boulevard du Temple*.",
    },
    {
      kind: "collage",
      frames: 240,
      mode: "dark",
      transition: "tear",
      illus: { kind: "cliche", ...rue, top: 400, hauteur: 820, etapes: [{ at: 0, x: 0.75, y: 0.6, z: 1.15 }, { at: 112, x: 0.8, y: 0.62, z: 1.45 }], fantomes: { n: 12, efface: 110, dur: 40 } },
      doodles: [
        { kind: "sticker", x: 80, y: 320, text: "Une rue bondée", rotate: -4, size: 66, at: 24 },
        { kind: "sticker", x: 540, y: 500, text: `Déserte${n}?`, style: "red", rotate: 4, size: 78, at: 148 },
        { kind: "sticker", x: 180, y: 1230, text: `Où sont-ils passés${n}?`, rotate: -2, size: 64, at: 194 },
      ],
      caption: `La rue est *pleine* de passants, de chevaux et de voitures. Pourtant, sur l'image, elle est *déserte*. Où sont-ils *tous passés*${n}?`,
      credit: "Passants reconstitués",
    },
    {
      kind: "collage",
      frames: 153,
      mode: "light",
      transition: "zoom",
      illus: { kind: "cliche", ...rue, top: 330, hauteur: 820, deja: true, etapes: [{ at: 0, x: 0.8, y: 0.62, z: 1.45 }], fantomes: { n: 11, efface: 56, dur: 74 }, chrono: { at: 12, dur: 116, x: 210, y: 1180 } },
      doodles: [
        { kind: "sticker", x: 380, y: 1090, text: "Plusieurs minutes de pose", rotate: 2, size: 52, at: 26 },
        { kind: "sticker", x: 420, y: 1220, text: "Des fantômes", style: "red", rotate: -3, size: 74, at: 94 },
      ],
      caption: "La photo prend *plusieurs minutes*. Tout ce qui bouge s'efface, comme *des fantômes*.",
      credit: "Passants reconstitués",
    },
    {
      kind: "collage",
      frames: 143,
      mode: "dark",
      transition: "flash",
      illus: { kind: "cliche", ...rue, top: 370, hauteur: 850, etapes: [{ at: 0, x: 0.8, y: 0.68, z: 1.9 }, { at: 16, dur: 34, ...homme, z: 7 }] },
      doodles: [
        { kind: "circle", cx: 548, cy: 785, rx: 105, ry: 190, at: 54 },
        { kind: "sticker", x: 80, y: 300, text: "Le seul immobile", rotate: -4, size: 66, at: 34 },
        { kind: "sticker", x: 300, y: 1200, text: "Il fait cirer ses bottes", style: "red", rotate: 2, size: 62, at: 92 },
      ],
      caption: "Un seul homme reste *immobile* assez longtemps. Il fait cirer *ses chaussures*.",
    },
    {
      kind: "collage",
      frames: 179,
      mode: "light",
      transition: "push",
      illus: { kind: "cliche", ...rue, top: 330, hauteur: 850, etapes: [{ at: 0, ...homme, z: 7 }, { at: 12, x: 0.785, y: 0.775, z: 9.5 }, { at: 84, dur: 40, ...homme, z: 4 }] },
      doodles: [
        { kind: "sticker", x: 80, y: 440, text: "Le cireur", rotate: -4, size: 70, at: 34 },
        { kind: "arrow", from: [280, 560], to: [470, 760], at: 42 },
        { kind: "sticker", x: 520, y: 420, text: "Deux inconnus", rotate: 3, size: 60, at: 96 },
        { kind: "sticker", x: 180, y: 1180, text: "Sauvés par des bottes", style: "red", rotate: -2, size: 66, at: 138 },
      ],
      caption: "À ses pieds, on devine *le cireur*. Deux inconnus, *sauvés de l'oubli* par une paire de bottes.",
    },
    {
      kind: "collage",
      frames: 194,
      mode: "dark",
      transition: "split",
      date: "Janvier 1839",
      illus: { kind: "stack", top: 340, every: 104, photos: [{ src: `${d}/arago.jpg`, date: "L'annonce" }, { src: `${d}/manie.jpg`, date: "La folie du daguerréotype" }] },
      doodles: [
        { kind: "sticker", x: 80, y: 1150, text: "L'Académie des sciences", rotate: -3, size: 54, at: 40 },
        { kind: "sticker", x: 330, y: 1270, text: `Tout le monde en veut${n}!`, style: "red", rotate: 3, size: 58, at: 132 },
      ],
      caption: "En janvier 1839, l'invention est *annoncée à Paris*. Le monde entier veut *son daguerréotype*.",
      credit: "Gravures d'époque",
    },
    {
      kind: "collage",
      frames: 287,
      mode: "light",
      transition: "tear",
      date: "Philadelphie, 1839",
      bigAvant: "10 MINUTES",
      big: "SELFIE",
      bigTop: 290,
      bigDelay: 216,
      enter: { cut: "rise", title: "wipe" },
      cut: { src: `${d}/cut/cornelius.png`, height: 900, bottom: 1440, x: 0 },
      doodles: [
        { kind: "sticker", x: 60, y: 620, text: "Robert Cornelius", rotate: -4, size: 58, at: 44 },
        { kind: "sticker", x: 640, y: 760, text: "Seul devant", rotate: 4, size: 52, at: 82 },
        { kind: "sticker", x: 650, y: 860, text: "l'objectif", rotate: 2, size: 52, at: 102 },
        { kind: "sticker", x: 70, y: 1120, text: "Sans bouger", style: "red", rotate: -3, size: 68, at: 158 },
        { kind: "sticker", x: 420, y: 1290, text: "Un des tout premiers", rotate: 2, size: 58, at: 236 },
      ],
      caption: "La même année, en Amérique, *Robert Cornelius* se place devant son propre appareil. Il reste figé *plus de 10 minutes*. C'est l'un des *premiers selfies* de l'histoire.",
      credit: "Autoportrait, Bibliothèque du Congrès",
    },
    {
      kind: "collage",
      frames: 223,
      mode: "dark",
      transition: "push",
      date: "Paris, 2026",
      illus: { kind: "cliche", ...rue, top: 330, hauteur: 840, etapes: [{ at: 0, ...homme, z: 6 }, { at: 48, dur: 40, x: 0.62, y: 0.6, z: 1.2 }, { at: 104, dur: 34, ...homme, z: 3.2 }], repere: { at: 132 } },
      doodles: [
        { kind: "sticker", x: 80, y: 440, text: "188 ans plus tard", rotate: -4, size: 58, at: 62 },
        { kind: "sticker", x: 500, y: 1130, text: "L'endroit exact", style: "red", rotate: 3, size: 66, at: 144 },
        { kind: "sticker", x: 90, y: 1260, text: `Une plaque${n}: «${n}Un détail imprévu${n}»`, rotate: -2, size: 46, at: 180 },
      ],
      caption: `Et l'homme du boulevard${n}? En 2026, des passionnés ont retrouvé *l'endroit exact* où il se tenait. *Une plaque* y est posée.`,
    },
    {
      kind: "collage",
      frames: 178,
      mode: "dark",
      transition: "zoom",
      big: `QUI${n}?`,
      bigTop: 240,
      bigDelay: 92,
      enter: { title: "stamp" },
      illus: { kind: "cliche", ...rue, top: 540, hauteur: 700, etapes: [{ at: 0, ...homme, z: 3.2 }, { at: 78, dur: 44, ...homme, z: 8.5 }] },
      doodles: [
        { kind: "sticker", x: 80, y: 1165, text: `Où${n}: on le sait`, rotate: -3, size: 56, at: 20 },
        { kind: "sticker", x: 540, y: 1180, text: "Quoi : on le sait", rotate: 3, size: 56, at: 48 },
        { kind: "sticker", x: 180, y: 1290, text: "Son nom : personne", style: "red", rotate: -2, size: 66, at: 116 },
      ],
      caption: "On sait donc *où il était*, et ce qu'il faisait. Mais son nom, *personne* ne le connaît.",
      signoff: true,
    },
  ],
};

export const premierePhotoHumain = avecVoix(episode, voix);
