import { type ImageProps } from "expo-image";
export type Spot = {
  id: string;
  name: string;
  distanceMetres: number;
  image?: ImageProps["source"]
};

export const mockSpots: Spot[] = [
  { id: "s1", name: "Christchurch Gardens", distanceMetres: 320, image: require("../assets/images/map-card.jpg")},
  { id: "s2", name: "St John's Churchyard Garden", distanceMetres: 640, image: require("../assets/images/st-johns.jpg")},
  { id: "s3", name: "Clapton Square Garden", distanceMetres: 900, image: require("../assets/images/clapton-square.jpg")},
];