// In-memory cache of bench features so a detail screen can look a bench up by id.
// Benches can come from the bundled test data or from a live Overpass search,
// so the map remembers the tapped feature here before navigating.
import featuresData from "../../data/TEST_amenity_locations.json";

export type BenchFeature = {
  type: string;
  id?: string;
  properties: { "@id": string; [key: string]: unknown };
  geometry: { type: string; coordinates: number[] };
};

const benches = new Map<string, BenchFeature>();

export function rememberBench(feature: BenchFeature) {
  benches.set(feature.properties["@id"], feature);
}

export function getBenchById(id: string): BenchFeature | undefined {
  return (
    benches.get(id) ??
    (featuresData.features as BenchFeature[]).find(
      (f) => f.properties["@id"] === id,
    )
  );
}
