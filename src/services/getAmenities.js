export const getAmenities = async (latitude, longitude, radius = 1000) => {
  const apiKey = process.env.EXPO_PUBLIC_OVERPASS_API_KEY;
  const query = `
        [out:json][timeout:25];

        (
        nwr["amenity"="bench"](around:${radius},${latitude},${longitude});
        nwr["amenity"="cafe"](around:${radius},${latitude},${longitude});
        nwr["amenity"="toilets"](around:${radius},${latitude},${longitude});
        nwr["amenity"="drinking_water"](around:${radius},${latitude},${longitude});
        );

        out center;
    `;

  try {
    const response = await fetch(
      `https://api.overpass.ch/v1/${apiKey}/interpreter`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "User-Agent": "Benchmark/0.1 (Educational project)",
        },
        body: "data=" + encodeURIComponent(query),
      },
    );

    if (!response.ok) {
      console.log(await response.text());
      throw new Error("Error: " + response.status);
    }
    console.log("Status:", response.status);
    console.log("Content type:", response.headers.get("content-type"));

    const amenities = await response.json();

    const features = amenities.elements.map((element) => {
      const id = `${element.type}/${element.id}`;

      const latitude = element.lat ?? element.center?.lat;
      const longitude = element.lon ?? element.center?.lon;

      return {
        type: "Feature",
        id: id,
        properties: {
          ...element.tags,
          "@id": id,
        },
        geometry: {
          type: "Point",
          coordinates: [longitude, latitude],
        },
      };
    });

    return features;

  } catch (error) {
    console.error("Overpass request failed:", error);
  }
};