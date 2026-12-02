import type { Bench } from "@/types/bench";

export const mockBenches: Bench[] = [
  { id: "1", name: "Sample Square Garden", distanceMetres: 120, backrest: true, armrest: false,
    stepFree: true, drinkingWaterNearby: false, cafeNearby: true, light: "sun", amenities: ["toilets"] },
  { id: "2", name: "Sample Churchyard", distanceMetres: 340, backrest: true, armrest: true,
    stepFree: null, drinkingWaterNearby: true, cafeNearby: false, light: "shade",
    amenities: ["drinking water", "toilets"] },
  { id: "3", name: "Sample Station Plaza", distanceMetres: 560, backrest: false, armrest: null,
    stepFree: true, drinkingWaterNearby: false, cafeNearby: true, light: "sun", amenities: [] },
];