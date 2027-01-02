import { Composition } from "remotion";
import { CultureReel, episodeFrames } from "./reel/CultureReel";
import { eiffel } from "./episodes/eiffel";
import { galileeJupiter } from "./episodes/galilee-jupiter";
import { palaisMemoire } from "./episodes/palais-memoire";
import { premierePhotoHumain } from "./episodes/premiere-photo-humain";
import { leverDeTerre } from "./episodes/lever-de-terre";
import { noel25Decembre } from "./episodes/noel-25-decembre";
import { beagleDarwin } from "./episodes/beagle-darwin";
import { samoaJourSaute } from "./episodes/samoa-jour-saute";
import { cinematographeLumiere } from "./episodes/cinematographe-lumiere";
import { edisonAmpoule } from "./episodes/edison-ampoule";
import { hubbleGalaxies } from "./episodes/hubble-galaxies";
import { wegenerContinents } from "./episodes/wegener-continents";
import { metroLondres } from "./episodes/metro-londres";
import { jAccuse } from "./episodes/j-accuse";
import { rubiconCesar } from "./episodes/rubicon-cesar";
import { sommeilSouvenirs } from "./episodes/sommeil-souvenirs";
import { goldenGate } from "./episodes/golden-gate";
import { jocondeRetour } from "./episodes/joconde-retour";
import { janvierJanus } from "./episodes/janvier-janus";
import { toutankhamonSarcophage } from "./episodes/toutankhamon-sarcophage";
import { radiumCurie } from "./episodes/radium-curie";
import { treveNoel1914 } from "./episodes/treve-noel-1914";
import { Episode } from "./reel/types";

// Un épisode = une composition 1080×1920 à 30 i/s. Pour en ajouter un,
// créer src/episodes/<slug>.ts et l'ajouter à cette liste.
const EPISODES: Episode[] = [eiffel, leverDeTerre, treveNoel1914, noel25Decembre, radiumCurie, cinematographeLumiere, beagleDarwin, samoaJourSaute, edisonAmpoule, hubbleGalaxies, janvierJanus, toutankhamonSarcophage, jocondeRetour, goldenGate, wegenerContinents, galileeJupiter, palaisMemoire, premierePhotoHumain, metroLondres, rubiconCesar, sommeilSouvenirs, jAccuse];

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {EPISODES.map((ep) => (
        <Composition
          key={ep.id}
          id={ep.id}
          component={CultureReel}
          durationInFrames={episodeFrames(ep)}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ episode: ep }}
        />
      ))}
    </>
  );
};
