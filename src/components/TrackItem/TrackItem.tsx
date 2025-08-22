import { useState, type ReactElement } from "react";
import styles from "./style.module.css";
import type { TrackType } from "../../utilities/types";
import { usePlayer } from "../../context/PlayerContext";

interface TrackItemProps {
  track: TrackType;
}

export function TrackItem({ track }: TrackItemProps): ReactElement {
  const { currentTrack, setCurrentTrack, isPlaying, setIsPlaying } =
    usePlayer();
  const isPlayingThisTrack = isPlaying && track.id === currentTrack?.id;
  
  const handleClick = () => {
    setCurrentTrack(track);
    setIsPlaying(true);
  };

  return (
    <>
      <li
        onClick={handleClick}
        className={
          isPlayingThisTrack ? styles.trackItemIsPlaying : styles.trackItem
        }
      >
        <img
          className={styles.coverImg}
          src={track.imgSrc}
          alt={track.imgAlt}
        />
        <span className={styles.trackInfo}>
          <p className={styles.titleText}>{track.title}</p>
          <p className={styles.artistText}>{track.artist}</p>
        </span>
        {isPlayingThisTrack ? (
          <span className={styles.button}>play_arrow</span>
        ) : null}
      </li>
    </>
  );
}
