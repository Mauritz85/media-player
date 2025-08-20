import type { ReactElement } from "react";
import type { SongType } from "../../utilities/types";
import styles from "./style.module.css";
import { MusicList } from "../MusicList";
import { MusicPlayer } from "../MusicPlayer";

interface MainProps {
  songs: SongType[];
}

export function Main(songs: MainProps): ReactElement {
  return (
    <main className={styles.main}>
    <MusicList/>
    <MusicPlayer />
    </main>
  );
}
