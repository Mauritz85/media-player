import type { ReactElement } from "react";
import styles from "./style.module.css";
import { TrackList } from "../TrackList/TrackList";
import type { TrackType } from "../../utilities/types";
import { Player } from "../Player/Player";

interface MainProps {
  tracks: TrackType[];
}

export function Main(tracks: MainProps): ReactElement {
  return (
    <main className={styles.main}>
      <TrackList /> 
      <Player />
    </main>
  );
}
