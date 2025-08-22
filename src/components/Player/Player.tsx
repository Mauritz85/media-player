import { useEffect, useState, type ReactElement } from "react";
import styles from "./style.module.css";
import { usePlayer } from "../../context/PlayerContext";
import { formatTime } from "../../utilities/helpers";

export function Player(): ReactElement {
  const { currentTrack, setCurrentTrack, isPlaying, setIsPlaying, tracks } =
    usePlayer();
  const [timePlayed, setTimePlayed] = useState(0);

  const currentTrackDuration = currentTrack!.duration;
  const trackProgress = (timePlayed / currentTrackDuration) * 100;
  const indexOfCurrentTrack = tracks.findIndex(
    (t) => t.id === currentTrack?.id
  );

  function handlePlayPauseClick() {
    setIsPlaying(!isPlaying);
  }

  function handleNextClick() {
    setCurrentTrack(tracks[indexOfCurrentTrack + 1]);
  }

  function handlePreviousClick() {
    setCurrentTrack(tracks[indexOfCurrentTrack - 1]);
  }

  useEffect(() => {
    const timeOutId = setTimeout(() => {
      if (isPlaying && timePlayed < currentTrackDuration) {
        setTimePlayed(timePlayed + 1);
      }
    }, 1000);

    if (timePlayed >= currentTrackDuration) {
      setTimePlayed(0);
      setIsPlaying(false);
    }

    return () => clearTimeout(timeOutId);
  }, [timePlayed, isPlaying, currentTrackDuration]);

  useEffect(() => {
    if (currentTrack) {
      setTimePlayed(0);
    }
  }, [currentTrack]);

  return (
    <section className={styles.player}>
      <img className={styles.coverImg} src={currentTrack?.imgSrc} alt="" />
      <div className={styles.trackInfo}>
        <p className={styles.titleText}>{currentTrack?.title}</p>
        <p className={styles.artistText}>{currentTrack?.artist}</p>
      </div>
      <section className={styles.progressContainer}>
        <p className={styles.progressText}>{formatTime(timePlayed)}</p>
        <div className={styles.progressBarOuter}>
          <div
            className={styles.progressBarInner}
            style={{ width: `${trackProgress}%` }}
          ></div>
        </div>
        <p className={styles.progressText}>
          {formatTime(currentTrackDuration - timePlayed - 1)}
        </p>
      </section>
      <nav className={styles.controlPanel}>
        <span className={styles.button}>shuffle</span>
        <span onClick={handlePreviousClick} className={styles.button}>
          skip_previous
        </span>
        <span onClick={handlePlayPauseClick} className={styles.playButton}>
          {isPlaying ? "pause_circle" : "play_circle"}
        </span>
        <span onClick={handleNextClick} className={styles.button}>
          skip_next
        </span>
      </nav>
    </section>
  );
}
