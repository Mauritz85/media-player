import type { ReactElement } from "react";
import type { SongType } from "../../utilities/types";
import styles from "./style.module.css";


interface MusicPlayerProps {}

export function MusicPlayer(songs: MusicPlayerProps): ReactElement {
  return <section className={styles.musicPlayer}></section>;
}
