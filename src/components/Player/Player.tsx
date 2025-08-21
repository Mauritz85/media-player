import { useState, type ReactElement } from "react";
import styles from "./style.module.css";

interface PlayerProps {}

export function Player(songs: PlayerProps): ReactElement {
  const [playing, setPlaying] = useState(true);
  function handleClick() {
    setPlaying(!playing);
  }
  return (
    <section className={styles.player}>
      <img className={styles.coverImg} src="src/assets/beatles.jpg" alt="" />
      <div className={styles.trackInfo}>
        <p className={styles.titleText}>Title</p>
        <p className={styles.artistText}>Artist</p>
      </div>
      <section className={styles.progressContainer}>
        <p className={styles.progressText}>2:34</p>
        <div className={styles.progressBarOuter}>
          <div className={styles.progressBarInner}></div>
        </div>
        <p className={styles.progressText}>3:24</p>
      </section>
      <section className={styles.controlPanel}>
        <span className={styles.button}>shuffle</span>
        <span className={styles.button}>skip_previous</span>
        <span onClick={handleClick} className={styles.playButton}>
          {playing ? "pause_circle" : "play_circle"}
        </span>
        <span className={styles.button}>skip_next</span>
      </section>
    </section>
  );
}
