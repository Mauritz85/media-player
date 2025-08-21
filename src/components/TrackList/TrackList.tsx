import type { ReactElement } from "react";
import { TrackItem } from "../TrackItem/TrackItem";
import styles from "./style.module.css";

interface TrackListProps {}

export function TrackList(tracks: TrackListProps): ReactElement {
  return (
    <ul className={styles.trackList}>
      <TrackItem />
      <TrackItem />
      <TrackItem />
      <TrackItem />
      <TrackItem />
      <TrackItem />
      <TrackItem />
      <TrackItem />
      <TrackItem />
      <TrackItem />
      <TrackItem />
      <TrackItem />
    </ul>
  );
}
