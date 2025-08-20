import type { ReactElement } from "react";
import type { SongType } from "../../utilities/types";
import styles from "./style.module.css";

interface MusicListProps {
}

export function MusicList(songs: MusicListProps): ReactElement {
  return (
    <section className={styles.musicList}></section>
  );
}
