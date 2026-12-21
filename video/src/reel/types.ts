import { ThemeSlug } from "./theme";

// Un épisode = une liste de scènes en collage.
// Dans les légendes, *mot* passe en couleur de thématique.

export type Band = {
  src: string; // photo posée en bande déchirée
  top: number; // position verticale (px, cadre 1080×1920)
  height: number;
  rotate?: number; // degrés
  focus?: [number, number]; // object-position en %
};

export type Cutout = {
  src: string; // PNG détouré
  height: number; // hauteur affichée (px)
  bottom: number; // bas du sujet (px depuis le haut du cadre)
  x?: number; // décalage horizontal du centre (px)
};

export type Doodle =
  | { kind: "arrow"; from: [number, number]; to: [number, number] }
  | { kind: "circle"; cx: number; cy: number; rx: number; ry: number }
  | { kind: "waves"; x: number; y: number }
  | { kind: "timeline"; y: number; from: string; to: string; mid: string };

export type CollageScene = {
  kind: "collage";
  frames: number;
  mode: "dark" | "light";
  big: string; // gros titre, derrière le sujet
  bigTop?: number;
  date?: string;
  caption: string; // légende en pastilles, découpée automatiquement
  captionTop?: number;
  band?: Band;
  cut?: Cutout;
  doodles?: Doodle[];
  credit?: string;
};

export type FlashcardScene = {
  kind: "flashcard";
  frames: number;
  question: string;
  answer: string;
};

export type Scene = CollageScene | FlashcardScene;

export type Episode = {
  id: string;
  theme: ThemeSlug;
  paper: string; // texture de fond (page de journal d'époque)
  scenes: Scene[];
};
