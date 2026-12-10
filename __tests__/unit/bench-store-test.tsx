import { BenchFeature } from "@/lib/bench-store";
import { getBenchById } from "@/lib/bench-store";
import { rememberBench } from "@/lib/bench-store";

describe('Bench store', () => {
    const testBench: BenchFeature = {
        type: "Feature",
        id: "node/1234567890",
        properties: {
            "@id": "node/1234567890",
            amenity: "bench",
            name: "Test Bench",
        },
    geometry: {
      type: "Point",
      coordinates: [-0.1234, 51.5012],
    },
};

    test("remembers a bench", () => {
    rememberBench(testBench);

    expect(getBenchById("node/1234567890")).toEqual(testBench);
  });

    test("should return undefined when a bench does not exist", () => {
    expect(getBenchById("")).toBeUndefined();
  });

    test("has properties of bench", () => {
    const bench = getBenchById('node/1234567890')
    expect(bench?.properties.amenity).toBe("bench");
    expect(bench?.id).toBe('node/1234567890');
  });
});
