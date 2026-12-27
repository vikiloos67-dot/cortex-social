import { Episode } from "../reel/types";
import { avecVoix } from "../reel/voix";
import voix from "./golden-gate.voix.json";

// « Dix-neuf hommes sauvés par un filet » (≈ 1 min 14).
// Sources : Golden Gate Bridge District, goldengate.org (chantier ouvert le 5 janvier 1933, bateau dans
// la jetée en août, tempête de décembre, filet à 130 000 $ et 19 hommes sauvés, casques imposés par
// Strauss, dix morts le 17 février 1937, 35 millions de dollars, travée de 4 200 pieds) ; PBS American
// Experience (un mort attendu par million de dollars) ; History.com (plus longue travée suspendue jusqu'en
// 1964, ouverture le 27 mai 1937) ; History Hit (sous-couche orange gardée par l'architecte Irving Morrow).
// Images : Wikimedia Commons, domaine public (public/golden-gate/credits.json).
const n = "\u00A0";
const d = "golden-gate";

const episode: Episode = {
  id: d,
  theme: "technologie-ia",
  paper: `${d}/chantier4.jpg`,
  scenes: [
    {
      kind: "collage",
      frames: 212,
      mode: "light",
      bigAvant: "19 CHUTES",
      big: `VIVANTS${n}!`,
      bigTop: 230,
      bigDelay: 118,
      enter: { title: "stamp" },
      illus: { kind: "filet", top: 700, ecart: 340, equipe: [120, 960], chutes: Array.from({ length: 19 }, (_, i) => -8 + i * 5) },
      doodles: [
        { kind: "sticker", x: 70, y: 470, text: "En plein chantier", rotate: -3, size: 58, at: 50 },
        { kind: "sticker", x: 370, y: 1325, text: "Sauvés par un filet", style: "red", rotate: 2, size: 62, at: 150 },
      ],
      caption: "*19 ouvriers* sont tombés de ce pont en plein chantier. Et ils ont *tous survécu*, grâce à une idée toute simple.",
    },
    {
      kind: "collage",
      frames: 237,
      mode: "dark",
      transition: "tear",
      date: "San Francisco",
      big: "IMPOSSIBLE",
      bigTop: 1090,
      bigDelay: 184,
      enter: { title: "stamp", band: "unroll" },
      band: { src: `${d}/detroit.jpg`, top: 290, height: 760, rotate: -2, focus: [50, 55] },
      doodles: [
        { kind: "sticker", x: 80, y: 410, text: "Avant le pont", rotate: -4, size: 60, at: 26 },
        { kind: "arrow", from: [230, 900], to: [850, 600], at: 82 },
        { kind: "sticker", x: 480, y: 690, text: "Un bras de mer", rotate: 3, size: 58, at: 104 },
        { kind: "sticker", x: 80, y: 960, text: `Un pont, ici${n}?`, style: "red", rotate: -3, size: 64, at: 150 },
      ],
      caption: `Nous sommes à *San Francisco*. Entre la ville et la rive nord, il n'y a qu'*un bras de mer*. Un pont, ici${n}? Beaucoup le jugent *impossible*.`,
      credit: "Le détroit vers 1900",
    },
    {
      kind: "collage",
      frames: 158,
      mode: "light",
      transition: "push",
      enter: { band: "slap" },
      band: { src: `${d}/chantier2.jpg`, top: 290, height: 860, rotate: 0, focus: [50, 40] },
      illus: { kind: "tempete", top: 330, bas: 1110, vagues: 46, orage: 78, brume: 104 },
      doodles: [
        { kind: "sticker", x: 80, y: 960, text: "Courants violents", rotate: -3, size: 60, at: 54 },
        { kind: "sticker", x: 600, y: 400, text: "Tempêtes", style: "red", rotate: 4, size: 66, at: 80 },
        { kind: "sticker", x: 230, y: 680, text: "Brouillard épais", rotate: -2, size: 66, at: 112 },
      ],
      caption: "Tout est contre les ingénieurs : des *courants violents*, des *tempêtes* et un *brouillard épais*.",
    },
    {
      kind: "collage",
      frames: 289,
      mode: "dark",
      transition: "split",
      date: "5 janvier 1933",
      enter: { band: "drop" },
      band: { src: `${d}/chantier6.jpg`, top: 280, height: 470, rotate: -2, focus: [50, 45] },
      illus: { kind: "jetee", top: 790, hauteur: 560, percute: 172, emporte: 232 },
      doodles: [
        { kind: "sticker", x: 80, y: 410, text: "Le chantier commence", rotate: -4, size: 56, at: 58 },
        { kind: "sticker", x: 80, y: 700, text: "Août : un bateau", rotate: -3, size: 58, at: 122 },
        { kind: "sticker", x: 470, y: 1270, text: "Décembre : la tempête", style: "red", rotate: 2, size: 54, at: 216 },
      ],
      caption: "Le 5 janvier 1933, *le chantier commence* quand même. En août, un bateau perdu dans la brume *percute les travaux*. En décembre, *une tempête* en emporte une partie.",
    },
    {
      kind: "collage",
      frames: 212,
      mode: "light",
      transition: "zoom",
      illus: { kind: "risque", top: 440, at: 40, croix: 82, reste: 148, every: 1, total: 35 },
      doodles: [
        { kind: "sticker", x: 80, y: 290, text: "Il y a pire", style: "red", rotate: -4, size: 66, at: 14 },
        { kind: "sticker", x: 460, y: 330, text: "1 million = 1 mort", rotate: 3, size: 58, at: 92 },
      ],
      caption: "Et il y a *pire*. À l'époque, on s'attend à *un mort par million* de dollars dépensé. Ce pont en coûte *trente-cinq*.",
    },
    {
      kind: "collage",
      frames: 257,
      mode: "dark",
      transition: "push",
      bigAvant: "STRAUSS",
      big: "LE FILET",
      bigTop: 250,
      bigDelay: 196,
      enter: { title: "stamp" },
      illus: { kind: "filet", top: 730, ecart: 330, equipe: [150, 340, 540, 740, 930], casques: 112, tendu: 196 },
      doodles: [
        { kind: "sticker", x: 90, y: 512, text: "L'ingénieur en chef", rotate: -3, size: 54, at: 24 },
        { kind: "sticker", x: 80, y: 900, text: `35 morts${n}? Il refuse`, style: "red", rotate: -3, size: 60, at: 74 },
        { kind: "sticker", x: 420, y: 1010, text: "Casque obligatoire", rotate: 3, size: 58, at: 126 },
      ],
      caption: "L'ingénieur en chef, *Joseph Strauss*, refuse cette règle. Il impose *le casque* à tout le monde. Et sous le pont, il fait tendre *un immense filet*.",
    },
    {
      kind: "collage",
      frames: 249,
      mode: "light",
      transition: "split",
      illus: { kind: "filet", top: 620, ecart: 330, equipe: [1000], chutes: Array.from({ length: 19 }, (_, i) => 72 + i * 4), compteur: [70, 380] },
      doodles: [
        { kind: "sticker", x: 80, y: 290, text: `130${n}000 dollars`, style: "red", rotate: -3, size: 62, at: 34 },
        { kind: "sticker", x: 480, y: 440, text: "hommes sauvés", rotate: 3, size: 60, at: 118 },
        { kind: "sticker", x: 130, y: 1290, text: "Le club « à mi-chemin de l'enfer »", rotate: -2, size: 48, at: 178 },
      ],
      caption: `Le prix${n}? *130${n}000 dollars*. Mais *19 hommes* y tombent, et s'en sortent vivants. Ils se surnomment le club *« à mi-chemin de l'enfer »*.`,
    },
    {
      kind: "collage",
      frames: 210,
      mode: "dark",
      transition: "flash",
      date: "17 février 1937",
      big: "10 MORTS",
      bigTop: 330,
      bigDelay: 164,
      enter: { title: "stamp" },
      illus: { kind: "filet", top: 800, ecart: 310, rompt: 104 },
      doodles: [
        { kind: "sticker", x: 80, y: 640, text: "Un échafaudage cède", rotate: -4, size: 58, at: 72 },
        { kind: "sticker", x: 440, y: 1260, text: "Le filet se déchire", style: "red", rotate: 3, size: 58, at: 122 },
      ],
      caption: "Puis, le 17 février 1937, un échafaudage s'effondre et *déchire le filet*. *Dix ouvriers* meurent.",
    },
    {
      kind: "collage",
      frames: 177,
      mode: "light",
      transition: "tear",
      date: "Mai 1937",
      big: `1${n}280 M`,
      bigTop: 1080,
      bigDelay: 104,
      enter: { title: "wipe", band: "unroll" },
      band: { src: `${d}/avions.jpg`, top: 290, height: 740, rotate: -2, focus: [40, 75] },
      doodles: [
        { kind: "sticker", x: 80, y: 410, text: `Il ouvre enfin${n}!`, style: "red", rotate: -4, size: 64, at: 52 },
        { kind: "sticker", x: 420, y: 950, text: "Le plus long du monde", rotate: 3, size: 54, at: 128 },
      ],
      caption: "Trois mois plus tard, *le Golden Gate* ouvre enfin. C'est alors *le plus long pont suspendu* du monde.",
      credit: "Mai 1937, US Navy",
    },
    {
      kind: "collage",
      frames: 236,
      mode: "dark",
      transition: "split",
      illus: { kind: "ecran", top: 440, vues: [{ src: `${d}/tour.jpg`, at: 0, focus: [50, 40] }, { src: `${d}/c2.jpg`, at: 26, focus: [50, 30], couleur: true }, { src: `${d}/c3.jpg`, at: 138, focus: [50, 60], couleur: true }] },
      doodles: [
        { kind: "sticker", x: 80, y: 300, text: `Pourquoi orange${n}?`, rotate: -4, size: 62, at: 16 },
        { kind: "sticker", x: 430, y: 1050, text: "Une couche antirouille", style: "red", rotate: 3, size: 52, at: 84 },
        { kind: "sticker", x: 110, y: 1200, text: "Si belle qu'on l'a gardée", rotate: -2, size: 60, at: 164 },
      ],
      caption: `Et sa fameuse couleur *orange*${n}? Au départ, c'était une simple couche *contre la rouille*. Un architecte l'a trouvée si belle qu'*on l'a gardée*.`,
      credit: "Photos Carol M. Highsmith",
      signoff: true,
    },
  ],
};

export const goldenGate = avecVoix(episode, voix);
