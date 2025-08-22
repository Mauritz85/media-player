import { v4 as generateID } from "uuid";
import type { TrackType } from "./types";

export const tracksData: TrackType[] = [
  {
    id: generateID(),
    artist: "ABBA",
    title: "Knowing Me, Knowing You",
    imgSrc:
      "https://upload.wikimedia.org/wikipedia/en/c/cd/Knowing_Me_Knowing_You.jpg",
    imgAlt:
      "ABBA band members posing for the Knowing Me, Knowing You single cover",
    duration: 180,
  },
  {
    id: generateID(),
    artist: "The Beatles",
    title: "Come Together",
    imgSrc:
      "https://upload.wikimedia.org/wikipedia/en/4/42/Beatles_-_Abbey_Road.jpg",
    imgAlt: "The Beatles walking across Abbey Road",
    duration: 200,
  },
  {
    id: generateID(),
    artist: "Pink Floyd",
    title: "On the Run",
    imgSrc:
      "https://upload.wikimedia.org/wikipedia/en/3/3b/Dark_Side_of_the_Moon.png",
    imgAlt:
      "Prism with light refracting into a rainbow on Dark Side of the Moon cover",
    duration: 255,
  },
  {
    id: generateID(),
    artist: "David Bowie",
    title: "Space Oddity",
    imgSrc:
      "https://upload.wikimedia.org/wikipedia/en/b/b9/DavidBowiePhilips.jpg",
    imgAlt: "Portrait of David Bowie on the Space Oddity album cover",
    duration: 310,
  },
  {
    id: generateID(),
    artist: "Fleetwood Mac",
    title: "Dreams",
    imgSrc: "https://upload.wikimedia.org/wikipedia/en/f/fb/FMacRumours.PNG",
    imgAlt:
      "Fleetwood Mac Rumours album cover with Mick Fleetwood and Stevie Nicks",
    duration: 234,
  },
  {
    id: generateID(),
    artist: "Led Zeppelin",
    title: "Stairway to Heaven",
    imgSrc:
      "https://upload.wikimedia.org/wikipedia/en/d/d6/Stairway_to_Heaven-Highway_to_Hell_album_cover.jpg",
    imgAlt: "Led Zeppelin IV album cover with the old man carrying sticks",
    duration: 178,
  },
  {
    id: generateID(),
    artist: "Queen",
    title: "Bohemian Rhapsody",
    imgSrc:
      "https://upload.wikimedia.org/wikipedia/en/9/9f/Bohemian_Rhapsody.png",
    imgAlt: "Queen band members' faces lit against a black background",
    duration: 245,
  },
  {
    id: generateID(),
    artist: "The Rolling Stones",
    title: "Paint It, Black",
    imgSrc: "https://upload.wikimedia.org/wikipedia/en/8/8a/Aftermath_UK.jpg",
    imgAlt:
      "Aftermath UK album cover with the Rolling Stones band members in psychedelic colors",
    duration: 190,
  },
  {
    id: generateID(),
    artist: "Bob Dylan",
    title: "Like a Rolling Stone",
    imgSrc:
      "https://upload.wikimedia.org/wikipedia/en/9/95/Bob_Dylan_-_Highway_61_Revisited.jpg",
    imgAlt:
      "Bob Dylan sitting on steps with motorcycle shirt on Highway 61 Revisited album cover",
    duration: 214,
  },
  {
    id: generateID(),
    artist: "Nirvana",
    title: "Smells Like Teen Spirit",
    imgSrc:
      "https://upload.wikimedia.org/wikipedia/en/b/b7/NirvanaNevermindalbumcover.jpg",
    imgAlt:
      "Baby swimming underwater reaching for a dollar bill on Nirvana's Nevermind cover",
    duration: 198,
  },
];
