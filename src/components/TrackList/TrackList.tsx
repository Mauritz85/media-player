import type { ReactElement } from "react";
import { TrackItem } from "../TrackItem/TrackItem";
import styles from "./style.module.css";
import type { TrackType } from "../../utilities/types";

interface TrackListProps {
  tracks: TrackType[];
}

export function TrackList({ tracks }: TrackListProps): ReactElement {
  return (
    <ul className={styles.trackList}>
      {tracks.map((track) => (
        <TrackItem key={track.id} track={track} />
      ))}
    </ul>
  );
}
