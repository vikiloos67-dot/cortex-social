import { AnyIllus, CollageScene, Doodle, Episode } from "./types";

// Voix off : un enregistrement par scène, préparé par outils/voix.py.
// La voix commande la durée des scènes, les légendes et les repères d'animation.

export type VoixScene = {
  src: string; // fichier dans public/
  duree: number; // secondes
  phrases: number[][]; // début et fin de chaque phrase (s)
};

const IPS = 30;
export const DEPART_VOIX = 10; // la voix part quand la scène est presque en place
export const AVANCE = 8; // la première scène s'ouvre déjà en place : ni image vide, ni silence
const RESPIRATION = 14; // silence entre deux scènes
const FIN = 30; // le tampon Cortex arrive après le dernier mot
const RECOUVREMENT = 16; // durée d'une transition (TR dans CultureReel)

const recaler = <T extends Doodle | AnyIllus>(o: T, k: number): T => {
  const c = { ...o } as T & Record<string, unknown>;
  for (const cle of ["at", "turnAt", "colorAt", "dur", "every", "chant", "reponse", "foule", "saut", "arrache", "perdus", "casse", "eau", "rue", "feux", "sort", "pose", "barre", "variable", "loin", "compare", "dechire", "hiver", "ajoute", "decale", "planche", "affaires", "casques", "tendu", "rompt", "percute", "emporte", "croix", "reste", "vagues", "orage", "brume", "bascule", "oubli", "toit", "yeux", "avant", "manque", "fil", "fin", "rails", "voute", "fumee", "flacon", "marche", "interdit", "elu", "dors", "envoi", "cartes", "avec", "sans", "debut", "loupe", "entree", "vente", "exil", "coupe", "out"]) {
    const v = c[cle];
    if (typeof v === "number") (c as Record<string, unknown>)[cle] = Math.round(v * k);
  }
  for (const cle of ["latin", "couches", "chutes", "visite", "objets"]) {
    if (Array.isArray(c[cle])) (c as Record<string, unknown>)[cle] = (c[cle] as (number | null)[]).map((v) => (v === null ? null : Math.round(v * k)));
  }
  if (Array.isArray(c.travel)) (c as Record<string, unknown>).travel = (c.travel as number[]).map((v) => Math.round(v * k));
  if (Array.isArray(c.pages)) (c as Record<string, unknown>).pages = (c.pages as { at?: number }[]).map((p) => (p.at === undefined ? p : { ...p, at: Math.round(p.at * k) }));
  if (c.jours && !Array.isArray(c.jours)) {
    const j = c.jours as { at: number; ecart?: number };
    (c as Record<string, unknown>).jours = { ...j, at: Math.round(j.at * k), ecart: Math.round((j.ecart ?? 0) * k) };
  }
  for (const liste of ["villes", "jours", "essais", "liens", "nuits", "etapes"]) {
    if (Array.isArray(c[liste])) (c as Record<string, unknown>)[liste] = (c[liste] as { at?: number }[]).map((v) => (v.at === undefined ? v : { ...v, at: Math.round(v.at * k) }));
  }
  if (c.compteur && !Array.isArray(c.compteur)) {
    const m = c.compteur as { at: number; dur: number };
    (c as Record<string, unknown>).compteur = { ...m, at: Math.round(m.at * k), dur: Math.round(m.dur * k) };
  }
  if (Array.isArray(c.vues)) (c as Record<string, unknown>).vues = (c.vues as { at: number }[]).map((v) => ({ ...v, at: Math.round(v.at * k) }));
  return c;
};

export const avecVoix = (ep: Episode, voix: { scenes: VoixScene[] }): Episode => {
  if (voix.scenes.length !== ep.scenes.length) throw new Error(`${ep.id} : ${voix.scenes.length} voix pour ${ep.scenes.length} scènes`);
  return {
    ...ep,
    scenes: ep.scenes.map((s, i): CollageScene => {
      const v = voix.scenes[i];
      const attendu = phrasesDe(s.caption).length;
      if (attendu !== v.phrases.length) throw new Error(`${ep.id}, scène ${i + 1} : ${attendu} phrases en légende, ${v.phrases.length} dans la voix`);
      const derniere = i === ep.scenes.length - 1;
      const frames = DEPART_VOIX + Math.ceil(v.duree * IPS) + (derniere ? FIN : RESPIRATION) + (i === 0 ? RECOUVREMENT - AVANCE : 0);
      const k = frames / s.frames;
      const illus = s.illus && (Array.isArray(s.illus) ? s.illus.map((x) => recaler(x, k)) : recaler(s.illus, k));
      return {
        ...s,
        frames,
        voix: v,
        bigDelay: s.bigDelay === undefined ? undefined : Math.round(s.bigDelay * k),
        doodles: s.doodles?.map((d) => recaler(d, k)),
        illus,
      };
    }),
  };
};

// Phrases d'une légende, sans les marques de couleur.
export const phrasesDe = (texte: string) =>
  texte
    .replace(/\*/g, "")
    .split(/(?<=[.!?])\s+(?=[^\s»])/)
    .filter(Boolean);

// Poids d'un texte à l'oral : un chiffre se dit bien plus longuement qu'une lettre.
const poids = (t: string) => [...t.replace(/\*/g, "")].reduce((a, c) => a + (/\d/.test(c) ? 5 : /[,:;]/.test(c) ? 4 : /[\s«»]/.test(c) ? 0.6 : 1), 0);

// Image de départ de chaque pastille, calée sur les phrases de la voix.
export const reperesVoix = (chunks: string[][], texte: string, v: VoixScene) => {
  const phrases = phrasesDe(texte).map((p) => poids(p));
  const debuts = phrases.reduce<number[]>((a, p) => [...a, a[a.length - 1] + p], [0]);
  let lu = 0;
  return chunks.map((c, i) => {
    const pos = lu;
    lu += poids(c.join(" "));
    if (i === 0) return DEPART_VOIX - 2;
    let k = 0;
    while (k < phrases.length - 1 && pos >= debuts[k + 1] - 1.5) k++;
    const part = Math.min(1, Math.max(0, (pos - debuts[k]) / phrases[k]));
    const [a, b] = v.phrases[k];
    return Math.round(DEPART_VOIX - 2 + (a + (b - a) * part) * IPS);
  });
};
