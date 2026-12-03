import { type ImageProps } from "expo-image";
export type Spot = {
  id: string;
  name: string;
  distanceMetres: number;
  image?: ImageProps["source"];
  latitude: number;
  longitude: number;
  amenities: string[];
};

export const mockSpots: Spot[] = [
  {
    id: "s1",
    name: "Christchurch Gardens",
    distanceMetres: 320,
    image: require("../assets/images/map-card.jpg"),
    latitude: 51.4980,
    longitude: -0.1346,
    amenities: ["Benches", "Shaded seating"],
  },
  {
    id: "s2",
    name: "St John's Churchyard Garden",
    distanceMetres: 640,
    image: require("../assets/images/st-johns.jpg"),
    latitude: 51.5456, // approximate, see note
    longitude: -0.0553,
    amenities: ["Toilets", "Drinking water"],
  },
  {
    id: "s3",
    name: "Clapton Square Garden",
    distanceMetres: 900,
    image: require("../assets/images/clapton-square.jpg"),
    latitude: 51.5607, // approximate
    longitude: -0.0540,
    amenities: ["Toilets", "Cafe nearby"],
  },
  {
    id: "s4",
    name: "Leathermarket Gardens",
    distanceMetres: 1100,
    image: require("../assets/images/leathermarket.jpg"),
    latitude: 51.4997, // approximate
    longitude: -0.0825,
    amenities: ["Drinking water", "Playground nearby"],
  },
  {
    id: "s5",
    name: "St James' Square Garden",
    distanceMetres: 750,
    image: require("../assets/images/st-james.jpg"),
    latitude: 51.5073, // approximate
    longitude: -0.1346,
    amenities: ["Benches", "Cafe nearby"],
  },
  {
    id: "s6",
    name: "Eccleston Square",
    distanceMetres: 800,
    image: require("../assets/images/eccelston.jpg"),
    latitude: 51.4906, // approximate
    longitude: -0.1443,
    amenities: ["Toilets", "Drinking water", "Shaded seating"],
  },
];

/** Finds one spot by id. Later this becomes an API call. */
export function getSpotById(id: string | undefined): Spot | undefined {
  return mockSpots.find((spot) => spot.id === id);
}
