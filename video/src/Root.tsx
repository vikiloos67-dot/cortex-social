import { Composition, Still } from "remotion";
import { Banniere } from "./Banniere";
import { CultureReel, episodeFrames } from "./reel/CultureReel";
import { eiffel } from "./episodes/eiffel";
import { leverDeTerre } from "./episodes/lever-de-terre";
import { Episode } from "./reel/types";

// Un épisode = une composition 1080×1920 à 30 i/s. Pour en ajouter un,
// créer src/episodes/<slug>.ts et l'ajouter à cette liste.
const EPISODES: Episode[] = [eiffel, leverDeTerre];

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
      {/* Bannière de la chaîne YouTube : npx remotion still banniere-youtube out/banniere.png */}
      <Still id="banniere-youtube" component={Banniere} width={2560} height={1440} defaultProps={{ reperes: false }} />
    </>
  );
};
