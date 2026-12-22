# Pipeline hebdomadaire Cortex (exécuté chaque jeudi)

> En pause depuis le 22/12/2026 : uniquement des vidéos, voir `video/AGENT.md`.

1. `bash setup.sh` puis lire `planning/planning-editorial.xlsx` : repérer la semaine suivante (lundi → dimanche).
2. Écrire `engine/varW{N}.py` sur le modèle de `engine/varW1.py` (+ `vert_add.py` pour Reels/stories) :
   - 1 carrousel ou format par jour selon le planning (Lun Histoire, Mar Sciences/Reel, Mer Quiz + stories, Jeu Arts, Ven Géo/Reel, Sam Le mot, Dim Révision des 5 faits de la semaine).
   - Charte Piste B : DM Sans, couleur de la thématique, badge, wordmark « cortex », fil continu, images au raccord des slides.
   - Images : domaine public uniquement, depuis des dépôts GitHub (GITenberg via raw.githubusercontent.com) → `assets/pd/`.
   - Typo française (espace insécable avant : ? !), vouvoiement, pas de tiret cadratin. Vérifier chaque fait (dates, chiffres).
3. Rendre les PNG (`render/render.py`, `render/render_story.py`) dans `weeks/S{NN}/<jour>/`, monter les Reels avec `render/make_reel.py`.
4. Contrôler visuellement chaque couverture (débordement de texte), commit + push sur `main`.
5. Buffer (org 6b17effeaa0b5c0fc1f0d6fb, canal Instagram 6b17f0ad5ead0a865d57e24d, fuseau Europe/Luxembourg) :
   créer chaque publication avec les URL raw GitHub, légende + hashtags, `saveToDraft: true`, `customScheduled` (18:30 en semaine, 10:00 samedi/dimanche, stories 12:00 espacées de 5 min).
6. Mettre à jour ce dépôt : `weeks/S{NN}/CAPTIONS.md` (légendes de la semaine).
