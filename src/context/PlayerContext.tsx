import { createContext, useState, useContext, type ReactNode } from "react";
import type { TrackType } from "../utilities/types";
import { tracksData } from "../utilities/mock";

type PlayerContextType = {
  tracks: TrackType[];
  setTracks: (tracks: TrackType[]) => void;
  currentTrack: TrackType | null;
  setCurrentTrack: (track: TrackType) => void;
  isPlaying: boolean;
  setIsPlaying: (value: boolean) => void;
};

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export const PlayerProvider = ({ children }: { children: ReactNode }) => {
  const [tracks, setTracks] = useState<TrackType[]>(tracksData);
  const [currentTrack, setCurrentTrack] = useState<TrackType | null>(tracks[0]);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <PlayerContext.Provider
      value={{
        tracks,
        setTracks,
        currentTrack,
        setCurrentTrack,
        isPlaying,
        setIsPlaying,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayer = () => {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error("usePlayer must be used within a PlayerProvider");
  }
  return context;
};
