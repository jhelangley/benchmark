export type Spot = {
  id: string;
  name: string;
  distanceMetres: number;
};

export const mockSpots: Spot[] = [
  { id: "s1", name: "Clapton Square Garden", distanceMetres: 320 },
  { id: "s2", name: "St John's Churchyard Gardens", distanceMetres: 640 },
  { id: "s3", name: "Sample Park", distanceMetres: 900 },
];