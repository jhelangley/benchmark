// Defines a bench and the data it may carry
export type Bench = {
  id: string;
  name: string;
  distanceMetres: number;
  backrest: boolean | null;   // null = unknown (OSM often has no tag)
  armrest: boolean | null;
  stepFree: boolean | null;
  drinkingWaterNearby: boolean;
  cafeNearby: boolean;
  light: "sun" | "shade"; // placeholder until real shade data exists
  amenities: string[];
};

export type TriState = "any" | "yes" | "no"; // Any is so the results are not narrowed down

export type Filters = {
  light: "any" | "sun" | "shade";
  backrest: TriState;
  armrest: TriState;
  stepFree: TriState;
  drinkingWater: TriState;
  nearCafe: TriState;
};

// Sets the filters to default at the start of a new session
export const defaultFilters: Filters = {
  light: "any",
  backrest: "any",
  armrest: "any",
  stepFree: "any",
  drinkingWater: "any",
  nearCafe: "any",
};