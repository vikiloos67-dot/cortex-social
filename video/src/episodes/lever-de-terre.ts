import { Episode } from "../reel/types";
import { avecVoix } from "../reel/voix";
import voix from "./lever-de-terre.voix.json";

// « Lever de Terre » : la photo imprévue d'Apollo 8, 24 décembre 1968 (≈ 1 min).
// Sources : NASA, The Story Behind Apollo 8's Famous Earthrise Photo (dialogue de
// bord, 4e tour, pellicule couleur, 250 mm) ; NASA SP-4029 (départ le 21 décembre
// 1968, 203 752 milles nautiques soit 377 349 km, 10 tours en 20 h 10) ; NASA, 50 Years
// Ago: Apollo 8 in Lunar Orbit (face cachée, un milliard de personnes, 64 pays) ;
// Wikipédia, Earthrise (1/250 s à f/11, image tournée de 95°, citation d'Anders).
// Population mondiale en 1968 : environ 3,5 milliards (ONU).
// Images : NASA, domaine public (public/apollo8/credits.json).
const n = "\u00A0";

const episode: Episode = {
  id: "lever-de-terre",
  theme: "voyages-decouvertes",
  paper: "apollo8/lune-1.jpg",
  scenes: [
    {
      kind: "collage",
      frames: 160,
      mode: "dark",
      big: "LÉGENDAIRE",
      bigTop: 320,
      enter: { title: "stamp" },
      illus: [
        { kind: "lever", sol: "apollo8/cut/lever-terre.png", astre: "apollo8/cut/lever-terre-2.png", size: 700, x: 540, y: 820, depart: 1010, horizon: 1080, at: 0, dur: 60, couleur: true },
        {
          kind: "medaillons",
          y: 1220,
          at: 84,
          every: 9,
          photos: [
            { src: "apollo8/cut/tete-anders.jpg" },
            { src: "apollo8/cut/tete-lovell.jpg" },
            { src: "apollo8/cut/tete-borman.jpg" },
          ],
        },
      ],
      doodles: [
        { kind: "sticker", x: 330, y: 560, text: `Pas prévue${n}!`, style: "red", rotate: -6, size: 104, at: 44 },
      ],
      caption: "Cette photo *légendaire* n'était *pas prévue*. Et ces trois hommes ont failli la *manquer*.",
      credit: "Photo : NASA, 1968",
    },
    {
      kind: "collage",
      frames: 185,
      mode: "light",
      transition: "tear",
      date: "21 décembre 1968",
      big: "APOLLO 8",
      bigTop: 310,
      enter: { title: "stamp", cut: "rise" },
      cut: { src: "apollo8/cut/equipage.png", height: 980, bottom: 1500 },
      doodles: [
        { kind: "sticker", x: 70, y: 1010, text: "Anders", style: "red", rotate: -4, at: 62 },
        { kind: "sticker", x: 450, y: 800, text: "Lovell", style: "red", rotate: 3, at: 78 },
        { kind: "sticker", x: 800, y: 1010, text: "Borman", style: "red", rotate: 4, at: 94 },
      ],
      caption: `Le 21${n}décembre 1968, trois Américains quittent la Terre. Ils vont plus loin que *tout humain* avant eux.`,
      credit: "Photo : NASA, 1968",
    },
    {
      kind: "collage",
      frames: 190,
      mode: "dark",
      transition: "push",
      illus: {
        kind: "voyage",
        from: { src: "apollo8/terre-loin.jpg", label: "Terre", size: 380 },
        to: { src: "apollo8/lune-2.jpg", label: "Lune", size: 270 },
        km: 377000,
        days: ["22 déc.", "23 déc."],
      },
      caption: `Trois jours de voyage. À *377${n}000${n}km*, ils sont les premiers autour de la Lune.`,
    },
    {
      kind: "collage",
      frames: 190,
      mode: "light",
      transition: "split",
      date: "10 tours de Lune",
      illus: {
        kind: "stack",
        top: 270,
        every: 26,
        photos: [
          { src: "apollo8/lune-3.jpg", date: "Face cachée" },
          { src: "apollo8/limbe.jpg", date: "Mare Australe" },
          { src: "apollo8/lune-2.jpg", date: "Face cachée" },
          { src: "apollo8/lune-1.jpg", date: "Face cachée" },
        ],
      },
      doodles: [
        { kind: "sticker", x: 90, y: 1110, text: "1re fois qu'on la voit de ses yeux", style: "red", rotate: -3, at: 112 },
        { kind: "sticker", x: 380, y: 1230, text: "Cap sur Apollo 11", rotate: 3, at: 142 },
      ],
      caption: "Leur mission : photographier la *Lune*. Ses cratères, sa face cachée, les futurs sites d'alunissage.",
      credit: "Photos : Apollo 8, NASA",
    },
    {
      kind: "collage",
      frames: 180,
      mode: "dark",
      transition: "zoom",
      illus: { kind: "orbite", src: "apollo8/lune-3.jpg", cy: 740, r: 300, tours: 3, every: 44, label: "Tour", lointain: "apollo8/cut/lever-terre-2.png" },
      doodles: [{ kind: "sticker", x: 90, y: 340, text: `Pas vue${n}!`, rotate: 4, size: 52, at: 138 }],
      caption: "Trois fois, la Terre se lève derrière la Lune. Et *personne* ne la voit.",
    },
    {
      kind: "collage",
      frames: 190,
      mode: "light",
      transition: "tear",
      date: "24 décembre 1968",
      illus: {
        kind: "lever",
        sol: "apollo8/cut/lever-terre.png",
        astre: "apollo8/cut/lever-terre-2.png",
        size: 260,
        x: 560,
        y: 640,
        depart: 1080,
        horizon: 860,
        at: 40,
        dur: 150,
        hublot: { cx: 540, cy: 760, r: 390 },
      },
      doodles: [
        { kind: "sticker", x: 70, y: 1240, text: `«${n}Mon Dieu, regardez ça${n}!${n}»`, style: "red", rotate: -3, size: 58, at: 112 },
      ],
      caption: "Quatrième tour. Le vaisseau pivote, et Bill Anders regarde par son *hublot*. La Terre *apparaît*.",
    },
    {
      kind: "collage",
      frames: 180,
      mode: "dark",
      transition: "flash",
      big: "COULEUR !",
      bigTop: 1130,
      bigDelay: 66,
      enter: { title: "type", band: "slap" },
      band: { src: "apollo8/anders-vol.jpg", top: 270, height: 800, rotate: -2, focus: [60, 50] },
      doodles: [
        { kind: "circle", cx: 720, cy: 560, rx: 190, ry: 190, at: 24 },
        { kind: "sticker", x: 70, y: 900, text: `«${n}Une pellicule couleur, vite${n}!${n}»`, rotate: -3, size: 50, at: 46 },
        { kind: "sticker", x: 600, y: 1030, text: `1/250${n}s · f/11`, style: "red", rotate: 5, size: 52, at: 126 },
      ],
      caption: "Il réclame une pellicule couleur. Lovell fouille la cabine et lui en tend *une*.",
      credit: "Bill Anders à bord, NASA",
    },
    {
      kind: "collage",
      frames: 210,
      mode: "dark",
      transition: "flash",
      illus: { kind: "tirage", src: "apollo8/lever-terre.jpg", top: 330, size: 900, angle: -95, turnAt: 92, colorAt: 28, legende: "Earthrise, 24 décembre 1968" },
      caption: "*Clic*. La Lune est grise, la Terre est bleue. L'image sera *tournée* pour la publier.",
      credit: "Photo : Bill Anders, NASA",
    },
    {
      kind: "collage",
      frames: 185,
      mode: "light",
      transition: "push",
      date: "Le soir même",
      big: "1 MILLIARD",
      bigTop: 310,
      enter: { title: "wipe" },
      illus: { kind: "proportion", top: 540, total: 350, lit: 100, cols: 25, legende: "Un point = 10 millions de personnes en 1968" },
      doodles: [{ kind: "sticker", x: 520, y: 1200, text: "64 pays", style: "stamp", rotate: -5, size: 80, at: 120 }],
      caption: `Le soir du réveillon, environ *un milliard* de personnes suivent leur message. Plus d'un humain sur quatre, dans 64${n}pays.`,
    },
    {
      kind: "collage",
      frames: 215,
      mode: "dark",
      transition: "split",
      illus: { kind: "lever", sol: "apollo8/cut/lever-terre.png", astre: "apollo8/cut/lever-terre-2.png", size: 560, x: 540, y: 620, depart: 1300, horizon: 1050, at: 0, dur: 110, couleur: true },
      doodles: [
        { kind: "sticker", x: 80, y: 960, text: `«${n}Nous étions partis explorer la Lune…`, rotate: -2, size: 50, at: 70 },
        { kind: "sticker", x: 110, y: 1080, text: `…et nous avons découvert la Terre.${n}»`, rotate: 2, size: 50, at: 118 },
      ],
      caption: "Bill Anders résumera tout en une phrase. La vraie découverte, c'était la *Terre*.",
      signoff: true,
    },
  ],
};

export const leverDeTerre = avecVoix(episode, voix);
