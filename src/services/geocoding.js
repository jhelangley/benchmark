export const searchLocation = async (query) => {
  const apiKey = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY;
  const url = "https://places.googleapis.com/v1/places:searchText";

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask":
          "places.displayName,places.formattedAddress,places.location",
      },
      body: JSON.stringify({
        textQuery: query,
      }),
    });

    if (!response.ok) {
      throw new Error("Error: " + response.status);
    }

    const result = await response.json();

    const locations = (result.places ?? []).map((place) => {
      return {
        name: place.displayName.text,
        address: place.formattedAddress,
        latitude: place.location.latitude,
        longitude: place.location.longitude,
      };
    });

    return locations;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
