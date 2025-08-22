import type { ReactElement } from "react";
import styles from "./style.module.css";
import { TrackList } from "../TrackList/TrackList";
import { Player } from "../Player/Player";
import { tracksData } from "../../utilities/mock";

export function Main(): ReactElement {
  return (
    <main className={styles.main}>
      <TrackList tracks={tracksData} />
      <Player />
    </main>
  );
}
