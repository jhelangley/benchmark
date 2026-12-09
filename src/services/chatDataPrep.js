import { getSunlightStatus } from "@/services/sunLookup";
import { getDistance } from "./getDistance";

export const prepareChatData = (features, time, userLocation) => {
  const preparedFeatures = features.map((feature) => {
    const properties = feature.properties;
    const id = properties["@id"];

    const filteredProperties = Object.fromEntries(
      Object.entries(properties).filter(
        ([key]) =>
          key !== "@id" &&
          key !== "source" &&
          !key.startsWith("source:") &&
          !key.startsWith("fhrs:") &&
          !key.endsWith(":wikidata") &&
          !key.startsWith("was:")
      ),
    );

    const latitude = feature.geometry.coordinates[1];
    const longitude = feature.geometry.coordinates[0];

    const distanceMetres = userLocation
      ? getDistance(
          userLocation.latitude,
          userLocation.longitude,
          latitude,
          longitude,
        )
      : undefined;

    return {
      ...filteredProperties,
      id,
      latitude,
      longitude,
      distanceMetres,
      sunlight:
        properties.amenity === "bench"
          ? getSunlightStatus(id, time)
          : undefined,
    };
  });

  const amenities = preparedFeatures.filter(
    feature => feature.amenity !== "bench"
);
return preparedFeatures.map(feature => {
    if (feature.amenity !== "bench") return feature;

    const nearbyAmenities = amenities.map(amenity => {
        const distanceMetres = getDistance(
            feature.latitude,
            feature.longitude,
            amenity.latitude,
            amenity.longitude
        );

        return {
            id: amenity.id,
            distanceMetres
        };
    })
    .filter(amenity => amenity.distanceMetres <= 100)
    .sort((a, b) => a.distanceMetres - b.distanceMetres);

    return {
        ...feature,
        nearbyAmenities
    };
});

};
