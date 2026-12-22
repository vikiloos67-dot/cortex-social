# Reels culture générale (Remotion)

Gabarit vidéo 1080×1920, 30 i/s, en collage : photo d'archive détourée devant un gros titre,
bandes de papier déchiré, parallaxe, légendes en pastilles noires, traits à la main
couleur de la thématique (charte Cortex, `src/reel/theme.ts`).

- Un épisode = un fichier `src/episodes/<slug>.ts` (liste de scènes `collage` : apparitions, transitions et traits au choix par scène),
  à déclarer dans `src/Root.tsx`.
- Images dans `public/<slug>/` (domaine public), détourages PNG dans `public/<slug>/cut/`
  (faits avec `rembg`, modèles `u2net_human_seg` pour les portraits, `isnet-general-use` pour les objets).
- Polices embarquées dans `public/fonts/` (Inter Tight, Inter).

Production quotidienne : voir [AGENT.md](AGENT.md). Outils : `outils/` (images, détourage, contrôle, calendrier).

```bash
./installer.sh
npx remotion studio                                   # aperçu
npx remotion render eiffel-demontee out/eiffel.mp4    # rendu
```
