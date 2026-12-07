import { mockSpots, getSpotById } from "../../data/mock-spots";

describe('mock spots', () => {
  test('contains an id', () => {
    mockSpots.forEach((spot) => {
      expect(spot).toHaveProperty('id');
      expect(spot).toHaveProperty('name');
      expect(spot).toHaveProperty('distanceMetres');
      expect(spot).toHaveProperty('image');
      expect(spot).toHaveProperty('latitude');
      expect(spot).toHaveProperty('longitude');
      expect(spot).toHaveProperty('amenities');
  });
})
  test('has enough mock data', () => {
    expect(mockSpots).toHaveLength(6)
  });
});

describe('getSpotById', () => {
  test('returns a spot for the first id', () => {
    const result = getSpotById('s1');
    expect(result).toEqual(mockSpots[0]);
    expect(result?.name).toBe('Christchurch Gardens');
  });

  test('returns undefined if ID does not exist', () => {
    const result = getSpotById('s99');
    expect(result).toBeUndefined();
  });

  test('returns undefined when no ID is selected', () => {
    const result = getSpotById(undefined);
    expect(result).toBeUndefined();
  });

});
