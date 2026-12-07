import { getAmenities } from '../../src/services/getAmenities';

globalThis.fetch = jest.fn();

describe('getAmenities', () => {

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('returns features with type, id and properties', async () => {

    (globalThis.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      status: 200,
      headers: {
      get: jest.fn().mockReturnValue('application/json')},
      json: async () => ({
        elements: [
          { type: 'node',
            id: 123,
            lat: 50.5,
            lon: -0.12,
            tags:{ amenity: 'bench'}
          }]
      })
    });

    const result = await getAmenities(50.5, -0.12);

    expect(result[0].type).toBe('Feature');
    expect(result[0].id).toBe('node/123');
    expect(result[0].properties.amenity).toBe('bench');

  });
});