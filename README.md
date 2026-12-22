# cortex-social

Moteur de production des posts Instagram de **Cortex** (@cortexmemo.app) : culture générale quotidienne, charte Piste B (DM Sans, couleurs par thématique).

## Structure
- `planning/` : planning éditorial (xlsx), source des sujets.
- `engine/` : générateurs des slides (carrousels 1080×1350, Reels et stories 1080×1920).
- `render/` : rendu PNG (Playwright + Chrome) et montage des Reels (`make_reel.py`, ffmpeg).
- `assets/pd/` : images du domaine public (atlas 1886, gravures, portraits) ; `assets/gen/` : autres visuels.
- `weeks/SXX/` : visuels prêts à publier, servis à Buffer via `raw.githubusercontent.com`.
- `video/` : vidéo du jour (Remotion), mode opératoire dans `video/AGENT.md` ; calendrier dans `planning/videos.json`.

## Cycle hebdomadaire
> En pause depuis le 22/12/2026 : Victor ne veut plus que des vidéos (voir `video/AGENT.md`).

Chaque jeudi, une tâche planifiée lit le planning de la semaine suivante, génère et rend les visuels, monte les Reels, pousse ici, puis crée les publications dans Buffer.

Limites : les stickers interactifs (quiz, sondage) des stories s'ajoutent à la main dans Instagram.
