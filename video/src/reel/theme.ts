import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Polices embarquées (public/fonts) : le rendu ne dépend pas du réseau.
export const display = "Inter Tight";
export const body = "Inter";
for (const [family, weight, file] of [
  [display, "500", "inter-tight-latin-500-normal"],
  [display, "600", "inter-tight-latin-600-normal"],
  [body, "400", "inter-latin-400-normal"],
  [body, "500", "inter-latin-500-normal"],
  [body, "600", "inter-latin-600-normal"],
]) {
  loadFont({ family, weight, url: staticFile(`fonts/${file}.woff2`) });
}

export const ui = {
  background: "#F5F5F5",
  card: "#FFFFFF",
  ink: "#171717",
  muted: "#EDEDED",
  mutedFg: "#737373",
  subtleFg: "#A3A3A3",
  border: "#E5E5E5",
  paperDot: "rgba(0,0,0,.07)",
  shadowSoft: "0 10px 26px rgba(0,0,0,.07)",
};

// Seize thématiques : [slug, libellé, soft (100), accent (600)].
export const THEMES = {
  histoire: { label: "Histoire", soft: "#FEE2E2", accent: "#DC2626" },
  "geographie-monde": { label: "Géographie & Monde", soft: "#E0F2FE", accent: "#0284C7" },
  sciences: { label: "Sciences", soft: "#E0E7FF", accent: "#4F46E5" },
  "nature-environnement": { label: "Nature & Environnement", soft: "#DCFCE7", accent: "#16A34A" },
  "technologie-ia": { label: "Technologie & IA", soft: "#CFFAFE", accent: "#0891B2" },
  "psychologie-esprit": { label: "Psychologie & Esprit", soft: "#DBEAFE", accent: "#2563EB" },
  philosophie: { label: "Philosophie", soft: "#F3E8FF", accent: "#9333EA" },
  "societe-politique": { label: "Société & Politique", soft: "#FFEDD5", accent: "#EA580C" },
  "economie-finance": { label: "Économie & Finance", soft: "#D1FAE5", accent: "#059669" },
  "travail-entrepreneuriat": { label: "Travail & Entrepreneuriat", soft: "#FEF3C7", accent: "#D97706" },
  "arts-design": { label: "Arts & Design", soft: "#FAE8FF", accent: "#C026D3" },
  "litterature-langues": { label: "Littérature & Langues", soft: "#FEF9C3", accent: "#CA8A04" },
  "cinema-musique": { label: "Cinéma & Musique", soft: "#FCE7F3", accent: "#DB2777" },
  "voyages-decouvertes": { label: "Voyages & Découvertes", soft: "#CCFBF1", accent: "#0D9488" },
  "sante-corps": { label: "Santé & Corps", soft: "#FFE4E6", accent: "#E11D48" },
  "vie-developpement-personnel": { label: "Vie & Développement personnel", soft: "#ECFCCB", accent: "#65A30D" },
} as const;

export type ThemeSlug = keyof typeof THEMES;
export type Theme = (typeof THEMES)[ThemeSlug];

// Courbe de la charte : cubicBezier(0.23, 1, 0.32, 1).
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;

// Accent éclairci pour rester lisible sur les pastilles noires.
export const accentOnDark = (hex: string) => {
  if (hex === "#DC2626") return "#FF5A5A";
  const v = parseInt(hex.slice(1), 16);
  const mix = (c: number) => Math.round(c + (255 - c) * 0.38);
  return `rgb(${mix(v >> 16)}, ${mix((v >> 8) & 255)}, ${mix(v & 255)})`;
};
