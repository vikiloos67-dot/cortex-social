# Vidéo du jour : mode opératoire

Une vidéo de culture générale par jour pour Instagram (@cortexmemo.app), TikTok (@cortexmemo) et YouTube (Cortex Memory), à 12 h 30 (Europe/Luxembourg).
Victor valide chaque vidéo, en une fois par semaine : voir « Rythme de la semaine ».

## Rythme de la semaine

Organisation acceptée par Victor le 22/12/2026.

- **Avance** : chaque passage produit deux vidéos, jusqu'à avoir toute la semaine suivante (lundi à dimanche) et deux vidéos de réserve. Ensuite, une par jour suffit.
- **Dimanche** : le passage commence par la sélection de la semaine suivante, en un seul message : les vidéos « à valider » jointes, une ligne chacune (jour, accroche), et la demande de retours. La réserve est présentée à la suite.
- **Après sa réponse** : corriger ce qu'il demande, passer les vidéos acceptées à « validé », les programmer dans Buffer, puis « programmé ». Une vidéo corrigée lui est remontrée, sauf s'il a dit de la programmer après correction.
- **Sans accord, rien ne sort.** Un silence n'est pas un accord. Si le lendemain n'a pas de vidéo programmée, y placer une vidéo « validé » de la réserve et le dire ; sans réserve, prévenir Victor.
- **Buffer** : rien n'y est envoyé avant l'accord. L'offre gratuite accepte 10 publications programmées par canal : programmer la semaine suivante (7), jamais la réserve.
- **Autres jours** : pas de message si tout va bien, la liste de suivi suffit. Écrire pour un blocage, un échec de publication ou une vidéo à valider avant dimanche.

## Le passage quotidien

0. **Publication de la veille** : vérifier dans Buffer que les trois canaux sont « sent », passer la vidéo à « publié », signaler un échec.
1. `git pull`, puis `video/installer.sh`. `PY=~/.outils-video/bin/python`.
2. **Retours de Victor** : lire ses derniers messages. Un retour sur le style s'ajoute à « Règles de style » ci-dessous et vaut pour toutes les vidéos suivantes. Corriger d'abord une vidéo refusée.
3. **Calendrier** : `python3 outils/calendrier.py prochain`. S'il reste moins de 14 sujets, en ajouter 14 dans `planning/videos.json` : anniversaires vérifiés en priorité, jamais deux fois la même thématique de suite, aucun sujet déjà traité dans `weeks/` ou `planning/planning-editorial.xlsx` la même semaine.
4. **Faits** : vérifier chaque date, chiffre et citation dans deux sources, dont une de référence (musée, archive, institution). Ce qui reste incertain est présenté comme tel ou retiré. Noter les sources en tête du fichier d'épisode.
5. **Images** : `python3 outils/images.py chercher "<Catégorie Commons>" [filtre]`, puis `prendre <slug> <liste.json>`. Domaine public ou CC0 uniquement, l'outil refuse le reste. Compter 8 à 14 images. Regarder une planche avant de choisir.
6. **Détourage** : `$PY outils/detourer.py portrait|objet|astre <photo>`. Vérifier chaque PNG ; un détourage raté devient une photo en bande ou en tirage.
7. **Épisode** : `src/episodes/<slug>.ts`, à ajouter dans `src/Root.tsx`. Modèles : `lever-de-terre.ts`, `eiffel.ts`. Puis la voix off (section « Son »), qui fixe les durées.
8. **Aperçu** : `npx remotion render <slug> /tmp/apercu.mp4 --scale=0.25`, puis regarder au moins deux images par scène : textes coupés, éléments superposés, sujet caché, image vide.
9. **Rendu** : `npx tsc --noEmit`, puis `npx remotion render <slug> out/<slug>.mp4 --crf=20` en arrière-plan (plusieurs minutes).
10. **Contrôle** : `$PY outils/controle.py out/<slug>.mp4 /tmp/planche.jpg` doit réussir. Regarder la planche.
11. **Livraison** :
    - trois textes dans `planning/legendes/` : `<slug>.txt`, `<slug>.tiktok.txt`, `<slug>.youtube.txt` ;
    - copier la vidéo dans `/mnt/project-files/videos/`, elle sera jointe à la sélection du dimanche ;
    - image de couverture 480 px de large dans `planning/couvertures/<slug>.jpg` ;
    - `calendrier.py statut <slug> "à valider"` ; Buffer attend l'accord de Victor (voir plus bas), puis `calendrier.py note <slug> buffer_instagram=<id> buffer_tiktok=<id> buffer_youtube=<id>` ;
    - `calendrier.py page <fichier>` sous `/home/user/`, puis mettre à jour l'artifact `320584c4-6df5-44d3-9b76-0c4a7fe572fa` (`publish_files`, avec sa version actuelle) ;
    - commit et push. Ne jamais mettre de MP4 dans le dépôt.
12. **Message à Victor** : seulement dans les cas de « Rythme de la semaine », trois phrases au plus hors sélection.

## Buffer

Organisation « My organization » `6b17effeaa0b5c0fc1f0d6fb`. La même vidéo part sur trois canaux, à 12 h 30 le jour prévu.

| Canal | Identifiant | Réglages de `create_post` | Texte |
| --- | --- | --- | --- |
| Instagram | `6b17f0ad5ead0a865d57e24d` | `instagram: {type: reel, shouldShareToFeed: true}` | `<slug>.txt`, 5 à 8 mots-dièse |
| TikTok | `6b2a4c8e01be4a856caefa8c` | `tiktok: {isAiGenerated: true}` (voix de synthèse) | `<slug>.tiktok.txt`, plus court, 5 mots-dièse |
| YouTube Short | `6b2a4c7b01be4a856caef96f` | `youtube: {type: short, title, categoryId: "27", privacy: public, madeForKids: false}` | `<slug>.youtube.txt` : titre en première ligne (100 caractères au plus), puis description avec les sources, 3 mots-dièse |

- Un seul envoi pour les trois : `upload_asset` avec `file` (nom, taille exacte), puis
  `curl --fail-with-body -X PUT --data-binary @<mp4> "<url>"`. La réponse donne « ready » et l'identifiant à joindre.
- `create_post` : `schedulingType: automatic`, `mode: customScheduled`, `dueAt` avec le décalage de Luxembourg.
  `thumbnailOffset` (ms) sur Instagram et TikTok pour choisir une couverture où le gros titre est lisible.
- `publication` dans `planning/videos.json` décide du mode. `brouillon` : chaque vidéo attend l'accord de Victor, puis elle est programmée.
  `automatique` : publication programmée. **Seul Victor fait passer ce réglage à `automatique`.**
- Textes : l'accroche, une à trois phrases, une invitation à s'abonner, les crédits photo. Vouvoiement, espaces
  insécables, pas de tiret cadratin.
- Uniquement des vidéos (décision de Victor du 22/12/2026) : aucun post photo, carrousel ou story en image. La production du jeudi est en pause ; ses anciens brouillons restent dans Buffer, ne pas les programmer.
- Un canal refusé n'arrête pas les autres. Si Buffer refuse l'envoi, livrer la vidéo dans le fil avec ses textes.

## Son

Chaque vidéo a une voix off ElevenLabs (demande de Victor, 22/12/2026), toujours la même : « Guillaume »,
`ohItIVrXTBI80RrUECOD`, modèle `eleven_v4`, `language_code: fr`. Une lecture coûte environ 1 430 crédits depuis le 1er janvier 2027 (630 avant, avec remise), le forfait en
donne 40 000 par mois : relire le texte avant de générer, `generations_count: 1`, pas de seconde prise sans raison.

1. Texte lu dans `planning/voix/<slug>.json`, une entrée par scène. Même nombre de phrases que la légende, nombres et
   dates en toutes lettres. Viser 52 à 58 s de lecture, soit 920 à 1 000 caractères au total.
2. `creative_generate_speech` avec tout le texte d'un coup (le ton reste égal), une scène par paragraphe, chaque
   paragraphe suivi de `[long pause]` sauf le dernier. Puis `creative_get_flow_run_status` jusqu'à la fin (15 à 60 s).
3. Télécharger par `fallback_download_url` (storage.googleapis.com) : l'autre adresse est bloquée ici.
4. `python3 outils/voix.py <slug> <lecture.mp3>` coupe la lecture par scène, règle le volume, repère les phrases et
   écrit `public/voix/<slug>/` et `src/episodes/<slug>.voix.json`. Il s'arrête si les pauses ne collent pas au texte.
5. L'épisode exporte `avecVoix(episode, voix)` (`src/reel/voix.ts`) : durées, légendes et repères d'animation suivent
   la voix, les bruitages passent dessous. La durée totale doit rester au-dessus de 60,5 s.

Un nom propre difficile se vérifie par transcription du fichier audio (environ 400 crédits) : à réserver aux doutes.

Si les outils ElevenLabs manquent au moment du passage, produire la vidéo sans voix, le dire à Victor en une phrase,
et ne pas reproposer le connecteur.

## Accroche

Demande de Victor du 22/12/2026 : l'ouverture doit pousser à la curiosité. Elle décide si la vidéo est regardée.

- Écrire cinq accroches avant de choisir. Garder celle qui ouvre une question dont la réponse n'arrive que plus loin.
- La première phrase dit l'enjeu en clair, et se comprend sans rien savoir du sujet : pourquoi c'est énorme, et ce qui cloche. Victor a refusé les énigmes et les détails (« Ils ont raté cette photo trois fois », « Un soldat coupe les cheveux de l'ennemi ») : pas assez attrayants. Il a demandé pour Lever de Terre : « photographie légendaire, n'était pas prévue ».
- Forme qui marche : le grand mot (légendaire, guerre, disparue), puis la contradiction (« Cette photo légendaire n'était pas prévue », « En pleine guerre, des milliers de soldats arrêtent de tirer. Personne ne leur en a donné l'ordre »). La deuxième phrase relance.
- Jamais de date, de contexte ou de « Saviez-vous que » en ouverture. Jamais la réponse. La date vient à la deuxième phrase au plus tôt.
- Tout doit être vrai et payé plus loin dans la vidéo. Une accroche exagérée est refusée, même si elle attire.
- À l'image : gros titre d'un mot fort et sujet visibles dès la première image (le gabarit avance l'ouverture de 8 images, `AVANCE`), voix immédiate, un élément qui bouge avant 1 s. Regarder les images 0, 10, 25 et 55.
- La même accroche ouvre les textes des trois plateformes et inspire le titre YouTube.
- Refaire une accroche seule : générer l'extrait, puis `outils/voix.py <slug> <extrait.mp3> --scene 1`.

## Règles de style

Issues des retours de Victor sur les pilotes.

- Collage : photo noir et blanc détourée devant un très gros titre, papier déchiré, parallaxe. La couleur vient de la thématique (`src/reel/theme.ts`).
- Durée de 61 à 70 s. 9 à 11 scènes de 3 à 7 s, ouverture selon la section « Accroche ».
- À chaque phrase, un nouvel élément visuel. Un chiffre, une distance ou une durée s'illustre : carte, règle, proportion, frise. À défaut, une photo.
- Un élément entre, s'arrête, courte pause, puis la suite. Pas d'à-coup, pas de zoom rapide, pas de curseur ou de barre qui reste sur un titre.
- Jamais plus d'une seconde figée : la caméra lente du gabarit s'en charge.
- Varier : deux scènes voisines n'ont ni la même transition, ni la même apparition, ni le même fond.
- Pas de carte Question/Réponse de l'application. La fin est le tampon Cortex (`signoff`).
- Zones d'Instagram : rien d'important sous 1540 px ni au-dessus de 150 px. Garder les textes entre 70 et 1010 px.
- Au moins une illustration nouvelle par semaine dans `src/reel/photo-illus.tsx`, écrite pour resservir.

## Droits des images

- Vérifier la page du fichier sur Commons : auteur, année de mort, date. Le « domaine public » affiché peut ne valoir qu'aux États-Unis ; en Europe, l'auteur doit être mort depuis plus de 70 ans, ou anonyme et publié depuis plus de 70 ans.
- Le crédit affiché à l'écran reprend l'auteur indiqué par la page, jamais une supposition.

## Boîte à outils des scènes

| Besoin | Élément |
| --- | --- |
| Distance sur une carte | `map` |
| Avancée, front, région | `frontmap` |
| Trajet avec compteur | `voyage` |
| Hauteur comparée | `ruler` avec `sujets` : vraies photos détourées, à la même échelle (demande de Victor) |
| Part d'un tout | `proportion` |
| Répétition, rotation | `orbite` |
| Apparition derrière un horizon, vue par un hublot | `lever` |
| Une photo vedette, passage en couleur | `tirage` |
| Plusieurs photos datées | `stack` |
| Durée, échéance | `timeline` |
| Dates proposées puis écartées | `ephemeride` |
| Compte à rebours en jours | `compte` |
| Mois qui s'ajoutent entre deux dates | `mois` |
| Durée du jour, solstice | `solstice` |
| Deux camps face à face (distance, ou nuit et chants) | `tranchees` |
| Coupe de cheveux, coupure | `ciseaux` |
| Échange de tirs, puis le silence | `tirs` |
| Portraits d'un groupe | `medaillons` |
| Lueurs ou flacons qui s'allument dans le noir | `lueurs` (`voile` assombrit la photo dessous) |
| Quantité énorme de matière | `tas` |
| Poids minuscule, comparé à des grains de riz | `balance` |
| Objet qui luit la nuit (montre) | `cadran` |
| Salle vide puis pleine | `salle` (`foule` = image où elle se remplit) |
| Films ou vues projetés l'un après l'autre | `ecran` |
| Cadence d'images, pellicule | `pellicule` |
| Spectateur seul au kinétoscope | `boite` |
| Tour du monde en bateau, avec compteur d'années | `periple` |
| Ligne de changement de date autour des Samoa | `ligne` (`saut` = image où elle change de côté) |
| Jours côte à côte, un jour arraché ou doublé | `feuillets` |
| Deux semaines de travail décalées | `semaines` |
| Ampoule dessinée : s'allume, casse, compte les heures, passe sous l'eau | `ampoule` |
| Trois matières essayées puis rejetées | `essais` |
| Cours de bourse qui plonge | `chute` |
| Train qui arrive sous la tempête | `train` |
| Rue ou ville qui s'éclaire la nuit | `rue`, `ville` |
| Galaxie enfermée dans un cercle, puis d'autres autour | `univers` |
| Plaque photo annotée à la main | `plaque` |
| Étoile variable et sa courbe | `battement` |
| Étalon de lumière, puis effet de la distance | `etalons` |
| Distance immense comparée à un repère | `echelle` |
| Lettre qui s'écrit puis se déchire | `lettre` |
| Les douze mois en grille (hiver sans nom, mois ajoutés, noms latins) | `annee` |
| Enveloppes emboîtées les unes dans les autres, avec compteur | `emboites` |
| Poids d'or en lingots | `lingots` |
| Trajet d'une ville à une autre sur une carte | `envoi` |
| Tableau décroché d'un vrai mur, puis foule devant le vide | `decroche` |
| Objet caché dans une malle à double fond | `malle` |
| Filet sous un pont : chutes, casques, filet tendu ou déchiré | `filet` |
| Jetée percutée par un bateau, puis emportée par la tempête | `jetee` |
| Prix en vies d'un chantier, par million dépensé | `risque` |
| Gros temps posé sur une photo de mer | `tempete` |
| Continents qui se recollent ou s'écartent sur un globe, liens entre deux rives | `derive` |
| Fond de l'océan qui s'ouvre | `dorsale` |
| Vitesse des continents comparée à un ongle | `ongle` |
| Vue dans une lunette, nuit après nuit, avec carnet de notes | `nuits` |
| Terre au centre, puis Soleil au centre | `systeme` (`bascule`) |
| Quatre lunes en photo autour de Jupiter | `ronde` |
| Enfermement, prison | `barreaux` |
| Ciel vu aux jumelles | `jumelles` |
| Liste cochée, ou lignes qui s'effacent | `liste` |
| Bâtiment qui s'écroule derrière quelqu'un | `banquet` |
| Convives retrouvés place par place | `places` |
| Maison en coupe où l'on range des souvenirs | `maison` |
| Score sur 72 mots, avant et après | `mots` |
| Vieille photo explorée par étapes (zoom, passants fantômes, temps de pose, épingle) | `cliche` |
| Eau qui monte dans une photo ou une gravure | `cliche` avec `crue` |
| Rue éventrée, rails, voûte (coupe en travers) | `coupe` |
| Train à vapeur sous la ville, tunnel enfumé, flacon | `souterrain` |
| Plan d'une ligne à sept gares, puis foule comptée | `lignemetro` |
| Frontière interdite sur une carte (Rubicon) | `frontiere` |
| Armée rangée devant une rivière, avec compteur | `legion` |
| Deux dés lancés | `des` |
| Trois rivières candidates | `rivieres` |
| Mots qui s'effacent et tombent | `perte` |
| Courbe de l'oubli, éveillé ou endormi | `oubli` |
| Rat dans un enclos et cellules qui s'allument, puis rejouent la nuit | `cellules` (`nuit`) |
| Cerveau ouvert, hippocampe qui transmet au cortex | `hippocampe` |
| Parfum, paires de cartes, deux scores comparés | `parfum` |
| Courbe d'une nuit, sommeil profond | `hypno` |
| Morceau d'image posé de travers, comme une coupure | `coupure` |
| Lettre déchirée qui se recolle, loupe sur l'écriture | `recolle` |
| De la France à l'île du Diable, compteur de kilomètres | `bagne` |
| Sept juges militaires qui votent | `juges` |
| Une de L'Aurore : titre barré, puis « J'accuse » | `manchette` |
| Journaux imprimés, empilés, vendus | `rotative` |
| Prison, exil à Londres, France fendue | `fracture` |
| Étiquette qui s'efface pour laisser la place | sticker avec `out` |
| Titre qui en remplace un autre (guerre, silence) | `bigAvant` |
| Nom, citation, chiffre | `sticker` |
