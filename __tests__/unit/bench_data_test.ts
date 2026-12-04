import benchLocations from '../../data/TEST_bench_locations.json';
import benchShade from '../../data/TEST_bench_shade.json';

describe('Bench data', () => {
  test('benches should all be in a FeatureCollection', () => {
    expect(benchLocations.type).toBe('FeatureCollection');
  });

  test('should contain bench information', () => {
    expect(benchLocations.features.length).toBeGreaterThan(0);
  });

  test('each bench should have coordinates', () => {
    benchLocations.features.forEach(bench => {
      expect(bench.geometry.coordinates).toHaveLength(2);
    });
  });

  test('each bench should have the amenity bench', () => {
    benchLocations.features.forEach(bench => {
      expect(bench.properties.amenity).toBe('bench');
    });
  });

  test('each bench has an ID', () => {
    benchLocations.features.forEach(bench => {
      expect(bench.properties['@id']).toBeDefined();
    });
  });
});

describe('Bench shade data', () => {
  test('should contain sunny and shaded values', () => {
    const allShadeValues = Object.values(benchShade).flatMap(
      times => Object.values(times)
    );

    expect(allShadeValues).toContain('sunny');
    expect(allShadeValues).toContain('shaded');
  });
  test('should contain many benches sun and shade data', () => {
    expect(Object.keys(benchShade).length).toBeGreaterThan(0);
  });

});