import MapView from "react-native-maps";
import { View } from "react-native";
import { useRef, useEffect } from "react";
import MapMarker from "./MapMarker";


export default function NativeMap({time, features, destination, setCurrentRegion}) {
  const mapRef = useRef(null);

  useEffect(() => {
    if (destination && mapRef.current) {
      moveMap(destination);
    }
  }, [destination]);

  const moveMap = (destination) => {
    mapRef.current.animateToRegion(destination);
  };

  const markers = features.map((feature) => (
    <MapMarker
      key={feature.properties["@id"]}
      feature={feature}
      time={time}
    />
  ));

  return (
    <View style={{ flex: 1 }}>
      <MapView
        style={{ flex: 1 }}
        initialRegion={{
          // centre coordinates
          latitude: 51.49670801272649,
          longitude: -0.13544795255163966,

          // h/v zoom level
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
        showsPointsOfInterests={false}
        mapType="mutedStandard"
        showsBuildings={false}
        showsTraffic={false}
        ref={mapRef}
        onRegionChangeComplete={(region) => setCurrentRegion(region)}
        showsUserLocation={true}
      >
        {markers}
      </MapView>
    </View>
  );
}
