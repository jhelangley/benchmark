import { searchLocation } from "../../src/services/geocoding";
import { reverseGeocode } from "../../src/services/geocoding";

describe('locations', () => {
    test('returns name', async () => {
        // Test that a location returns values
        const mockJson = jest.fn().mockResolvedValue({
            places: [{
                    displayName: {text: "La Fosse" },
                    formattedAddress: "London",
                    location:{
                        latitude: 51.4952,
                        longitude: -0.1439
                }
            }]
    });
        const mockFetch = jest.fn().mockResolvedValue({
        ok: true,
        json: mockJson
    });

    globalThis.fetch = mockFetch;
        const result = await searchLocation("La Fosse");

        expect(result[0].name).toBe("La Fosse");
        expect(result[0].address).toBe("London");
        expect(result[0].latitude).toBe(51.4952);
        expect(result[0].longitude).toBe(-0.1439);
    });
//test if response is not ok
    test('throws error if response is not ok', async () => {
        const mockFetch = jest.fn().mockResolvedValue({
        ok: false,
        status:400,
    });

    globalThis.fetch = mockFetch;
        expect(searchLocation("La Fosse")).rejects.toThrow('Error: 400')
    });

});
    test('no location results', async () => {
        // Test what happens when no results are found
        const mockJson = jest.fn().mockResolvedValue({
            places: [{
                    displayName: {text: " " },
                    formattedAddress: " ",
                    location:{
                        latitude: '',
                        longitude: ''
                    }
                }]
        });
        const mockFetch = jest.fn().mockResolvedValue({
        ok: true,
        json: mockJson
    });

    globalThis.fetch = mockFetch;
        const result = await searchLocation(" ");

        expect(result[0].name).toBe(" ");
        expect(result[0].address).toBe(" ");
        expect(result[0].latitude).toBe('');
        expect(result[0].longitude).toBe('');
    });

    test('locations have details', async () => {
        const mockJson = jest.fn().mockResolvedValue({
            places: [{
                    displayName: {text: "La Fosse" },
                    formattedAddress: "London",
                    location:{
                        latitude: 51.4952,
                        longitude: -0.1439
                    }
            }]
    });
        const mockFetch = jest.fn().mockResolvedValue({
        ok: true,
        json: mockJson
    });

    globalThis.fetch = mockFetch;
        const result = await searchLocation("La Fosse");

        expect(Object.keys(result[0])).toHaveLength(4);
    });

describe("reverse geocode", () => {
  test("returns address", async () => {

    const mockJson = jest.fn().mockResolvedValue({
      results: [
        {
          formattedAddress: "London",
        },
      ],
    });

    const mockFetch = jest.fn().mockResolvedValue({
      ok: true,
      json: mockJson,
    });

    globalThis.fetch = mockFetch;
    const result = await reverseGeocode(51.4952, -0.1439);
    expect(result).toBe("London");
  });
});
