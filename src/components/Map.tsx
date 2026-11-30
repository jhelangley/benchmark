import { StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";

const MAPBOX_KEY = process.env.EXPO_PUBLIC_MAPBOX_API_KEY;
const SHADEMAP_KEY = process.env.EXPO_PUBLIC_SHADEMAP_API_KEY;

console.log("Mapbox key loaded:", !!MAPBOX_KEY);

const mapHTML = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />

  <meta name="viewport" 
    content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" 
  />

  <link
    href="https://api.mapbox.com/mapbox-gl-js/v3.19.0/mapbox-gl.css"
    rel="stylesheet"
  />

  <script
    src="https://api.mapbox.com/mapbox-gl-js/v3.19.0/mapbox-gl.js">
  </script>

  <script 
    src="https://unpkg.com/mapbox-gl-shadow-simulator/dist/mapbox-gl-shadow-simulator.umd.min.js">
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
    mapboxgl.accessToken = ${JSON.stringify(MAPBOX_KEY)};

    function log(message) {
        window.ReactNativeWebView.postMessage(String(message));
      }

    const map = new mapboxgl.Map({
      container: 'map',
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [-0.1276, 51.5072],
      zoom: 17,
      pitch: 0,
      bearing: 0,
      projection: 'mercator'
    });

    map.on('load', () => {
    log('map is ready');

    map.addLayer({
        id: '3d-buildings',
        source: 'composite',
        'source-layer': 'building',
        type: 'fill-extrusion',
        minzoom: 15,
      
        filter: ['==', 'extrude', 'true'],
      
        paint: {
          'fill-extrusion-color': '#d4d0c8',
      
          'fill-extrusion-height': ['get', 'height'],
      
          'fill-extrusion-base': ['get', 'min_height'],
      
          'fill-extrusion-opacity': 1
        }
      });

    const shadeMap = new ShadeMap({
        date: new Date('2026-06-21T14:00:00+01:00'),
        color: '#01112f',
        opacity: 0.8,

        apiKey: ${JSON.stringify(SHADEMAP_KEY)},

        terrainSource: {
            tileSize: 256,
            maxZoom: 15,
        
            getSourceUrl: ({ x, y, z }) => {
              return 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/'
                + z + '/' + x + '/' + y + '.png';
            },
        
            getElevation: ({ r, g, b }) => {
              return (r * 256 + g + b / 256) - 32768;
            }
          },

          getFeatures: () => {
            const buildings = map.querySourceFeatures(
              'composite',
              { sourceLayer: 'building' }
            ).filter((feature) => {
              return (
                feature.properties &&
                feature.properties.underground !== 'true' &&
                (
                  feature.properties.height ||
                  feature.properties.render_height
                )
              );
            });
          
            log('Buildings found: ' + buildings.length);
          
            return buildings;
          },

        debug: (message) => {
          log('ShadeMap: ' + message);
        }
      }).addTo(map);
      map.moveLayer('3d-buildings');
      
    })

    

    log('ShadeMap initialised');
    shadeMap.on('idle', () => {
        log('ShadeMap finished rendering');
      });
  </script>
</body>
</html>
`;

export default function Map() {
  return (
    <WebView
      style={{ flex: 1 }}
      originWhitelist={["*"]}
      source={{
        html: mapHTML,
      }}
      onMessage={(event) => {
        console.log('[WebView]', event.nativeEvent.data);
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
