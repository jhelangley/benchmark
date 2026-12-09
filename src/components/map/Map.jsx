import { WebView } from "react-native-webview";
import { useRef, useEffect, useState } from "react";
import { Alert } from "react-native";
import { router } from "expo-router";

import { mapHTML } from "./mapHTML";
import { getSunlightStatus } from "@/services/sunLookup";
import { rememberBench } from "@/lib/bench-store";

const mapSource = { html: mapHTML };

export default function Map({
  time,
  features,
  destination,
  setCurrentRegion,
  userLocation,
}) {
  const mapRef = useRef(null);
  const [mapReady, setMapReady] = useState(false);

  const sendToMap = (type, payload) => {
    mapRef.current?.injectJavaScript(`
      window.receiveMessage(
        ${JSON.stringify({ type, payload })}
      );
      true;
    `);
  };

  // Update amenities and sunlight status
  useEffect(() => {
    if (!mapReady) return;

    const updatedFeatures = features.map((feature) => ({
      ...feature,
      properties: {
        ...feature.properties,
        sunlight:
          feature.properties.amenity === "bench"
            ? getSunlightStatus(
                feature.properties["@id"],
                time
              ) ?? "unknown"
            : "unknown",
      },
    }));

    sendToMap("UPDATE_FEATURES", {
      type: "FeatureCollection",
      features: updatedFeatures,
    });
  }, [features, time, mapReady]);

  // Move to a search destination
  useEffect(() => {
    if (!mapReady || !destination) return;

    sendToMap("MOVE_MAP", destination);
  }, [destination, mapReady]);

  // Update the user's location
  useEffect(() => {
    if (!mapReady) return;

    sendToMap("USER_LOCATION", userLocation ?? null);
  }, [userLocation, mapReady]);

  // Receive events from Mapbox
  const handleMessage = (event) => {
    console.log('WebView:', event.nativeEvent.data);
    const { type, payload } = JSON.parse(
      event.nativeEvent.data
      
  
    );

    switch (type) {
      case "MAP_READY":
        setMapReady(true);
        break;

      case "REGION_CHANGE":
        setCurrentRegion(payload);
        break;

      case "MARKER_PRESS": {
        const feature = features.find(
          (f) => f.properties["@id"] === payload.id
        );

        if (!feature) return;

        const amenity = feature.properties.amenity;

        if (amenity === "bench") {
          rememberBench(feature);

          router.push({
            pathname: "/bench",
            params: {
              id: payload.id,
              time: time.toISOString(),
            },
          });
        } else {
          Alert.alert(
            `You pressed on ${amenity} ${payload.id}`
          );
        }

        break;
      }
    }
  };

  return (
    <WebView
      ref={mapRef}
      style={{ flex: 1 }}
      originWhitelist={["*"]}
      source={mapSource}
      onMessage={handleMessage}
      onLoadStart={() => setMapReady(false)}
      scrollEnabled={false}
      
    />
  );
}