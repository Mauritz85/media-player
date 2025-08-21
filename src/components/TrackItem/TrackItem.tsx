import { useState, type ReactElement } from "react";
import styles from "./style.module.css";

interface TrackItemProps {}

export function TrackItem(tracks: TrackItemProps): ReactElement {


  return (
    <>
      <li className={styles.trackItem}>
        <img className={styles.coverImg} src="src/assets/beatles.jpg" alt="" />
        <span className={styles.trackInfo}>
          <p className={styles.titleText}>Title</p>
          <p className={styles.artistText}>Artist</p>
        </span>
      </li>
    </>
  );
}
