import { StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";


const MAPBOX_TOKEN = process.env.EXPO_PUBLIC_MAPBOX_API_KEY

console.log('Mapbox token loaded:', !!MAPBOX_TOKEN);

const mapHTML = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />

  <meta name="viewport" 
    content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" 
  />

  <link
    href="https://api.mapbox.com/mapbox-gl-js/v3.36.0/mapbox-gl.css"
    rel="stylesheet"
  />

  <script
    src="https://api.mapbox.com/mapbox-gl-js/v3.36.0/mapbox-gl.js">
  </script>

  <style>
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
    }

    #map {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 100%;
    }
  </style>
</head>

<body>
  <div id="map"></div>

  <script>
    mapboxgl.accessToken = ${JSON.stringify(MAPBOX_TOKEN)};

    const map = new mapboxgl.Map({
      container: 'map',
      style: 'mapbox://styles/mapbox/standard',
      center: [-0.1276, 51.5072],
      zoom: 14,
      pitch: 0,
      bearing: 0
    });

    map.addControl(
      new mapboxgl.NavigationControl(),
      'top-right'
    );
  </script>
</body>
</html>
`;

export default function Map() {
    return (
        <WebView
          style={{ flex: 1 }}
          originWhitelist={['*']}
          source={{
            html: mapHTML
          }}
        />
      );
    }

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
});