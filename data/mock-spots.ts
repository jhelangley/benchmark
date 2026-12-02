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
  { id: "s4", name: "Leathermarket Gardens", distanceMetres: 1100, image: require("../assets/images/leathermarket.jpg")},
  { id: "s5", name: "St James' Square Garden", distanceMetres: 750, image: require("../assets/images/st-james.jpg")},
  { id: "s6", name: "Eccelston Square", distanceMetres: 800, image: require("../assets/images/eccelston.jpg")},
];