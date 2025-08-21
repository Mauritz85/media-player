import { v4 as generateID } from "uuid";
import type { TrackType } from "./types";

export const tracks: TrackType[] = [
  {
    id: generateID(),
    artist: "Abba",
    title: "Knowing me, knowing you",
    imgUrl: "../assets/abba.jpg",
    imgAlt:
      "The whole group of ABBA sitting in the back of a car drinking champagne",
  },
  {
    id: generateID(),
    artist: "Beatles",
    title: "Come together",
    imgUrl: "../assets/beatles.jpg",
    imgAlt: "The Beatles crossing Abbey Road",
  },
  {
    id: generateID(),
    artist: "Pink Floyd",
    title: "On the run",
    imgUrl: "../assets/beatles.jpg",
    imgAlt:
      "A ray of light shines through a glass pyramid and breaks into a spectrum of light",
  },
];
