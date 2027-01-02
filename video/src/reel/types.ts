import { ThemeSlug } from "./theme";
import type { VoixScene } from "./voix";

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

// at = image de départ dans la scène (sinon calé automatiquement).
export type Doodle = { at?: number } & (
  | { kind: "arrow"; from: [number, number]; to: [number, number] }
  | { kind: "circle"; cx: number; cy: number; rx: number; ry: number }
  | { kind: "underline"; y: number; x0: number; x1: number }
  | { kind: "waves"; x: number; y: number }
  | { kind: "timeline"; y: number; from: string; to: string; mid: string; cross?: boolean; travel?: [number, number] }
  // étiquette collée : papier, tampon rouge ou pastille rouge
  | { kind: "sticker"; x: number; y: number; text: string; style?: "paper" | "stamp" | "red"; rotate?: number; size?: number; out?: number }
  // ligne de découpe pointillée qui traverse le sujet
  | { kind: "cutline"; y: number; x0: number; x1: number }
  // obélisque dessiné (repère de hauteur)
  | { kind: "obelisk"; x: number; bottom: number; height: number }
);

// Illustrations qui expliquent le propos.
export type Illus =
  | {
      kind: "map"; // rayon en km autour d'un point
      center: [number, number]; // [lon, lat]
      centerLabel: string;
      radiusKm: number;
      ringLabel: string;
      cy: number;
      places: { name: string; at: [number, number]; km: number; label: string }[];
    }
  | {
      kind: "ruler"; // règle de hauteur à côté du sujet
      x: number;
      top: number;
      bottom: number;
      max: number;
      step: number;
      ref: { value: number; label: string };
      refFrom: number;
      refLabel?: [number, number]; // position de l'étiquette du repère (sinon au début du trait)
      sujets?: { src: string; x: number; valeur: number; at: number }[]; // photos détourées posées à l'échelle, x = centre, valeur = hauteur réelle
    }
  | { kind: "stack"; top: number; every: number; photos: { src: string; date: string }[] }
  | { kind: "morse"; top: number; word: string; plain: string; translation: string; sound?: string }
  | {
      kind: "frontmap"; // carte régionale posée en feuille : villes, poussée, barrage
      at: number;
      top: number;
      height: number;
      center: [number, number];
      zoom: number; // px par degré environ
      cities: { name: string; at: [number, number] }[];
      push: { from: [number, number]; to: [number, number]; label: string };
    };

// Illustrations animées à base de photos (src/reel/photo-illus.tsx).
export type PhotoIllus =
  | {
      kind: "voyage"; // trajet entre deux astres ou deux lieux, avec compteur de distance
      from: { src: string; label: string; size?: number };
      to: { src: string; label: string; size?: number };
      km: number;
      days?: string[]; // jalons répartis sur le trajet
    }
  | { kind: "orbite"; src: string; cy: number; r: number; tours: number; every: number; label: string; lointain?: string } // lointain = astre qui se lève derrière à chaque tour
  | {
      kind: "lever"; // un astre se lève derrière un horizon ; cadré par un hublot si `hublot`
      sol: string;
      astre: string;
      size: number; // largeur de l'astre (px)
      x: number; // position finale de l'astre
      y: number;
      depart: number; // position verticale de départ
      horizon: number; // haut du sol (px)
      at: number;
      dur: number;
      couleur?: boolean;
      hublot?: { cx: number; cy: number; r: number };
    }
  | {
      kind: "tirage"; // un tirage tombe, tourne vers son sens publié et passe en couleur
      src: string;
      top: number;
      size: number;
      angle?: number;
      turnAt?: number;
      colorAt?: number;
      legende?: string;
    }
  | { kind: "proportion"; top: number; total: number; lit: number; cols: number; legende: string }; // un point = une part du tout

// Schémas dessinés (src/reel/explain-illus.tsx).
export type ExplainIllus =
  | { kind: "ephemeride"; top: number; every: number; pages: { jour: string; mois: string; at?: number; barre?: boolean }[] } // feuillets qui se succèdent, barrés ou non
  | { kind: "compte"; top: number; at: number; every: number; jours: { jour: string; mois: string }[] } // feuillets numérotés, le dernier en couleur
  | { kind: "solstice"; top: number; at: number; dur: number; titre: string; debut: string; creux: string; fin: string } // durée du jour
  | { kind: "mois"; top: number; at: number; every: number; mois: string[]; debut: string; fin: string } // mois ajoutés un à un
  | {
      kind: "tranchees"; // deux tranchées en coupe : distance mesurée, ou nuit avec sapins et chants
      top: number;
      at: number;
      dur: number;
      gauche: string;
      droite: string;
      metres?: number;
      nuit?: boolean;
      chant?: number; // image où le chant part de la droite
      reponse?: number; // image où la gauche répond
    }
  | { kind: "tirs"; y: number; h: number; stop: number } // balles traçantes et éclairs dans les deux sens, puis plus rien à l'image `stop`
  | { kind: "medaillons"; x?: number; d?: number; y: number; at: number; every: number; photos: { src: string; nom?: string }[] } // portraits ronds posés un à un ; x = centre du groupe, d = diamètre
  | { kind: "ciseaux"; x: number; y: number; at: number; every: number; coupes: number; depuis?: "gauche" | "droite" }; // ciseaux qui coupent, pointes en (x, y), mèches qui tombent

// Planche de photogrammes : taille de l'image, grille, première case et pas (px de l'original).
export type Grille = { iw: number; cols: number; rangs: number; w: number; h: number; x0: number; y0: number; dx: number; dy: number };

// Objets dessinés ou projetés (src/reel/objets-illus.tsx).
export type ObjetIllus =
  | { kind: "lueurs"; at: number; every: number; voile?: number; flacons: [number, number, number][] } // flacons [x, y, hauteur] qui s'allument ; voile = obscurité ajoutée (0 à 1)
  | { kind: "tas"; cx?: number; bas: number; at: number; dur: number; rangs: number } // blocs de minerai qui s'empilent
  | { kind: "balance"; top: number; at: number; every: number; grains: number } // une pincée contre des grains de riz
  | { kind: "cadran"; cx: number; cy: number; r: number; at: number } // montre dont les chiffres luisent quand la lumière baisse
  | { kind: "salle"; top: number; rangs: number; sieges: number; ecart: number; occupes: number; at: number; dur: number; foule?: number; legende?: string } // sièges occupés ; foule = image où la salle se remplit
  | { kind: "ecran"; top: number; largeur?: number; vues: { src: string; at: number; titre?: string; focus?: [number, number]; grille?: Grille; couleur?: boolean }[] } // vues projetées l'une après l'autre
  | { kind: "pellicule"; src: string; x: number; dur: number; grille: Grille } // pellicule qui défile
  | { kind: "boite"; top: number; at: number; every: number }; // kinétoscope d'Edison : un spectateur penché, les autres attendent

// Cartes et calendriers animés (src/reel/cartes-illus.tsx).
export type CarteIllus =
  | { kind: "periple"; top: number; at: number; dur: number; annees: number; route: [number, number, string?, number?, number?][] } // tour du monde : [lon, lat, nom, décalage x, décalage y] et compteur d'années
  | {
      kind: "ligne"; // ligne de changement de date autour des Samoa
      cy: number;
      echelle?: number;
      lat?: number; // inclinaison du globe
      zoomDe?: number; // part serré, puis recule jusqu'à 1
      zoomDur?: number;
      zoomFin?: number; // agrandissement final (1 par défaut)
      at: number; // la ligne se trace
      cote: "est" | "ouest"; // côté où passe la ligne au départ, par rapport à l'archipel
      saut?: number; // image où elle change de côté
      jours?: { top: number; at: number; ecart?: number; gauche: string; droite: string };
      villes?: { nom: string; lon: number; lat: number; at: number; dx?: number; dy?: number }[];
    }
  | { kind: "feuillets"; top: number; arrache?: number; jours: { semaine: string; jour: string; mois: string; at?: number; fort?: boolean }[] } // jours côte à côte ; arrache = image où celui du milieu disparaît
  | { kind: "semaines"; top: number; at: number; perdus: number; noms: [string, string] }; // deux semaines décalées d'un jour

// Lumière électrique (src/reel/lumiere-illus.tsx).
export type LumiereIllus =
  | { kind: "halo"; x: number; y: number; r: number; at: number } // lueur posée sur la photo d'une ampoule
  | {
      kind: "ampoule"; // ampoule dessinée : s'allume à `at`
      x: number;
      y: number;
      h: number;
      forme: "droit" | "fer"; // fil simple ou fer à cheval
      at: number;
      casse?: number; // image où le filament casse
      eau?: number; // image où l'eau monte
      heures?: { total: number; dur: number; top: number }; // compteur d'heures de fonctionnement
    }
  | { kind: "essais"; top: number; essais: { matiere: "soie" | "liege" | "barbe"; nom: string; at: number }[] } // trois matières essayées puis rejetées
  | { kind: "chute"; top: number; at: number; dur: number } // cours de bourse qui plonge
  | { kind: "train"; src: string; x: number; bas: number; largeur: number; dur: number; at: number } // locomotive qui arrive ; at = début de la tempête
  | { kind: "rue"; sol: number; at: number; every: number; rue: number } // laboratoire puis lampadaires qui s'allument
  | { kind: "ville"; sol: number; at: number; dur: number; feux: number }; // ville qui s'illumine, puis feux d'artifice

// Astronomie (src/reel/ciel-illus.tsx).
export type CielIllus =
  | { kind: "univers"; src: string; cx: number; cy: number; r: number; at: number; sort?: number } // galaxie dans un cercle fermé ; sort = image où il éclate
  | { kind: "plaque"; src: string; x?: number; top: number; largeur: number; pose?: number; at: number; barre?: number; variable?: number } // plaque photo annotée : N, barré, VAR!
  | { kind: "battement"; top: number; at: number; dur: number } // étoile variable et sa courbe sur deux cycles de 31 jours
  | { kind: "etalons"; top: number; at: number; loin: number; dur: number } // lente et puissante, rapide et faible, puis effet de la distance
  | { kind: "echelle"; src: string; top: number; at: number; dur: number; compare: number } // distance d'Andromède contre la Voie lactée de Shapley
  | { kind: "lettre"; top: number; at: number; dur: number; dechire: number; entete: string; lignes: string[] };

// Antiquité (src/reel/antique-illus.tsx).
export type AntiqueIllus =
  | {
      kind: "annee"; // douze mois numérotés ; l'année romaine part de mars, `moderne` part de janvier
      top: number;
      at: number;
      every: number;
      moderne?: boolean;
      latin?: number[]; // images où septembre, octobre, novembre, décembre montrent leur chiffre
      hiver?: number; // image où l'hiver sans nom apparaît
      ajoute?: number; // image où janvier et février arrivent en fin d'année
      decale?: number; // image où ils passent devant
    }
  | { kind: "emboites"; cy: number; echelle?: number; couches: number[]; compteur?: [number, number]; loin?: number; zoom?: number } // huit enveloppes : image d'arrivée de chacune (négatif = déjà là) ; zoom à partir de `loin`
  | { kind: "lingots"; bas: number; at: number; every: number } // neuf lingots de 12,5 kg
  | { kind: "envoi"; top: number; hauteur: number; centre: [number, number]; zoom: number; de: { nom: string; lieu: [number, number] }; vers: { nom: string; lieu: [number, number] }; at: number; dur: number; icone?: "bouclier" | "malle" };

// Musée (src/reel/musee-illus.tsx).
export type MuseeIllus =
  | {
      kind: "decroche"; // photo de mur : un tableau y pend, se décroche à `at`, puis la foule vient voir le vide
      top: number;
      hauteur: number;
      angle?: number;
      mur: { src: string; largeur: number; haut: number }; // largeur de la photo (px) et première ligne montrée
      place: [number, number, number, number]; // centre x, centre y, largeur, hauteur du tableau, en px de la photo
      tableau?: string;
      at?: number;
      foule?: number; // image où les visiteurs arrivent
    }
  | { kind: "malle"; top: number; src: string; at: number; planche: number; affaires: number; compteur: { top: number; at: number; dur: number; mois: number } }; // tableau caché sous un double fond

// Chantier d'un pont (src/reel/chantier-illus.tsx).
export type ChantierIllus =
  | {
      kind: "filet"; // filet de sécurité sous un tablier de pont
      top: number; // haut du tablier
      ecart: number; // distance entre le tablier et le filet
      chutes?: number[]; // image de chaque chute
      compteur?: [number, number];
      equipe?: number[]; // position des ouvriers debout sur le tablier
      casques?: number; // image où les casques arrivent
      tendu?: number; // image où le filet se tend
      rompt?: number; // image où un échafaudage le déchire
    }
  | { kind: "jetee"; top: number; hauteur: number; percute: number; emporte: number } // un bateau la percute, puis la tempête en arrache un bout
  | { kind: "risque"; top: number; at: number; croix: number; reste: number; every: number; total: number } // un mort attendu par million dépensé
  | { kind: "tempete"; top: number; bas: number; vagues: number; orage: number; brume: number }; // gros temps posé sur une photo

// Terre (src/reel/terre-illus.tsx).
export type TerreIllus =
  | {
      kind: "derive"; // continents qui glissent sur un globe : 0 = aujourd'hui, 1 = Atlantique refermé
      cy: number;
      r: number;
      centre: [number, number]; // longitude et latitude au centre
      de: number;
      vers: number;
      at: number;
      dur: number;
      arrive?: number; // degrés que le globe parcourt en tournant avant de s'arrêter
      duo?: boolean; // seuls l'Amérique du Sud et l'Afrique ressortent
      liens?: { sud: [number, number]; afrique: [number, number]; at: number }[]; // mêmes fossiles ou roches des deux côtés
    }
  | { kind: "dorsale"; top: number; hauteur: number; at: number; dur: number } // fond de l'océan qui s'ouvre
  | { kind: "ongle"; top: number; at: number; dur: number }; // ongle qui pousse de 2,5 cm

// Galilée et Jupiter (src/reel/jupiter-illus.tsx).
export type JupiterIllus =
  | {
      kind: "nuits"; // vue dans la lunette : quatre points autour de Jupiter, une position par nuit
      cy: number;
      r: number;
      nuits: { at: number; date: string; lunes: (number | null)[] }[]; // position en part du rayon, null = invisible
      notes?: number; // haut des bandes de papier où chaque nuit est notée
      manque?: number; // image où un cercle pointillé marque le point disparu
      fil?: number; // image où une ligne relie les points
      fin?: number; // image où la lunette disparaît
    }
  | { kind: "systeme"; cy: number; r: number; fond?: string; bascule?: number } // Terre au centre ; bascule = image où le Soleil prend sa place
  | { kind: "ronde"; cy: number; r: number; at: number } // les quatre lunes en photo autour de Jupiter
  | { kind: "barreaux"; top: number; hauteur: number; at: number } // barreaux qui tombent devant une image
  | { kind: "jumelles"; cy: number; r: number; at: number }; // vue aux jumelles

// Palais de mémoire (src/reel/memoire-illus.tsx).
export type MemoireIllus =
  | { kind: "liste"; top: number; at: number; every: number; oubli?: number; fin?: number } // liste de courses : cochée, ou effacée à partir de `oubli`
  | { kind: "banquet"; top: number; toit: number } // salle à colonnes qui s'écroule derrière celui qui sort
  | { kind: "places"; cy: number; yeux: number; at: number; every: number } // table vue de dessus : chaque place retrouve son nom
  | {
      kind: "maison"; // porte, couloir, salon, chambre : une image à retenir dans chaque pièce
      top: number;
      at?: number; // image d'arrivée (négatif = déjà là)
      echelle?: number;
      numeros?: boolean;
      objets?: (number | null)[]; // image d'arrivée du pain, du lait, du poisson, des œufs (0 = déjà là)
      visite?: number[]; // images où l'on passe dans chaque pièce
    }
  | { kind: "mots"; top: number; at: number; dur: number; avant: number }; // 72 mots, 62 retenus, puis 26 avant l'entraînement

// Vieille photo explorée (src/reel/rue-illus.tsx).
export type RueIllus = {
  kind: "cliche";
  src: string;
  ratio: number; // largeur / hauteur de la photo
  top: number;
  hauteur: number;
  largeur?: number;
  deja?: boolean; // déjà en place au début de la scène
  etapes: { at: number; dur?: number; x: number; y: number; z: number }[]; // point visé (part de la photo) et agrandissement
  fantomes?: { n: number; efface: number; dur?: number }; // passants qui s'effacent
  chrono?: { at: number; dur: number; x: number; y: number }; // minutes de pose
  repere?: { at: number }; // épingle plantée au centre
  crue?: { at: number; dur: number; haut: number }; // eau qui monte dans l'image, jusqu'à cette part de sa hauteur
};

// Premier métro (src/reel/metro-illus.tsx).
export type MetroIllus =
  | { kind: "coupe"; top: number; hauteur: number; at: number; rails: number; voute: number } // rue éventrée, rails, puis voûte de briques
  | { kind: "souterrain"; top: number; hauteur: number; at: number; dur: number; arret?: number; deja?: boolean; fumee?: number; flacon?: number } // train à vapeur sous la ville ; fumee = image où elle remplit le tunnel
  | { kind: "lignemetro"; top: number; at: number; dur: number; foule: number }; // sept gares reliées, puis 38 000 voyageurs

// César et le Rubicon (src/reel/rubicon-illus.tsx).
export type RubiconIllus =
  | { kind: "frontiere"; top: number; hauteur: number; at: number; marche: number; interdit: number } // province de César, Italie, et la rivière entre les deux
  | { kind: "legion"; top: number; hauteur: number; at: number; dur: number } // cinquante boucliers de cent hommes devant l'eau
  | { kind: "des"; bas: number; at: number } // deux dés lancés
  | { kind: "rivieres"; top: number; at: number; every: number; elu: number }; // trois rivières candidates

// Sommeil et mémoire (src/reel/sommeil-illus.tsx).
export type SommeilIllus =
  | { kind: "perte"; top: number; at: number } // cinquante mots, vingt tombent
  | { kind: "oubli"; top: number; at: number; dors: number; dur: number } // courbe de l'oubli, éveillé puis endormi
  | { kind: "cellules"; top: number; at: number; every: number; nuit?: boolean } // enclos du rat et cellules qui s'allument ; nuit = il dort, elles rejouent
  | { kind: "hippocampe"; src: string; top: number; at: number; envoi: number } // l'hippocampe s'allume puis envoie vers le cortex
  | { kind: "parfum"; src: string; top: number; cartes: number; avec: number; sans: number } // rose, paires de cartes, puis 97 % et 86 %
  | { kind: "hypno"; top: number; at: number; dur: number; debut: number }; // courbe de la nuit, sommeil profond en début de nuit

// « J'accuse… ! » (src/reel/accuse-illus.tsx).
export type AccuseIllus =
  | { kind: "coupure"; src: string; ratio: number; x: number; top: number; largeur: number; tourne: number; at: number } // morceau d'image posé de travers
  | { kind: "recolle"; src: string; ratio: number; x: number; top: number; hauteur: number; at: number; loupe: number } // lettre déchirée qui se recolle, puis loupe sur l'écriture
  | { kind: "bagne"; top: number; hauteur: number; at: number; dur: number } // de la France à l'île du Diable
  | { kind: "juges"; top: number; entree: number; at: number; every: number } // sept officiers lèvent le même carton
  | { kind: "manchette"; src: string; top: number; barre: number; at: number } // titre barré, puis « J'accuse » se pose
  | { kind: "rotative"; src: string; top: number; at: number; dur: number; vente: number } // journaux imprimés, empilés, puis vendus
  | { kind: "fracture"; src: string; top: number; hauteur: number; at: number; exil: number; coupe: number }; // prison, exil à Londres, France fendue

export type AnyIllus = AccuseIllus | SommeilIllus | MetroIllus | RubiconIllus | MemoireIllus | RueIllus | JupiterIllus | TerreIllus | MuseeIllus | ChantierIllus | AntiqueIllus | Illus | PhotoIllus | ExplainIllus | ObjetIllus | CarteIllus | LumiereIllus | CielIllus;

// Apparitions, au choix par scène pour éviter la répétition.
export type TitleIn = "letters" | "stamp" | "type" | "wipe";
export type CutIn = "rise" | "drop" | "pop" | "slide" | "reveal";
export type BandIn = "slap" | "unroll" | "drop";
// Façon dont la scène remplace la précédente.
export type Transition = "tear" | "push" | "zoom" | "split" | "flash";

export type CollageScene = {
  kind: "collage";
  frames: number;
  mode: "dark" | "light";
  big?: string; // gros titre, derrière le sujet
  bigTop?: number;
  bigAvant?: string; // premier gros titre, chassé par `big` à l'image bigDelay
  bigDelay?: number; // le gros titre attend que l'illustration soit posée
  count?: { to: number; suffix?: string }; // gros titre en compteur
  enter?: { title?: TitleIn; cut?: CutIn; band?: BandIn };
  transition?: Transition;
  signoff?: boolean; // tampon Cortex en fin de scène
  date?: string;
  caption: string; // légende en pastilles, découpée automatiquement
  captionTop?: number;
  band?: Band;
  cut?: Cutout;
  doodles?: Doodle[];
  illus?: AnyIllus | AnyIllus[];
  credit?: string;
  voix?: VoixScene; // posé par avecVoix()
};

export type Scene = CollageScene;

export type Episode = {
  id: string;
  theme: ThemeSlug;
  paper: string; // texture de fond (page de journal d'époque)
  scenes: Scene[];
};
