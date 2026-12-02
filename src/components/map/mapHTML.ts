import benches from "@/data/TEST_bench_locations.json";
import shadeStatus from "@/data/TEST_bench_shade.json";

const MAPBOX_KEY = process.env.EXPO_PUBLIC_MAPBOX_API_KEY;

export const mapHTML: string = /*html */ `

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

  const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/streets-v12',
    center: [-0.1394349, 51.4958399],
    zoom: 15,
    pitch: 0,
    bearing: 0,
    projection: 'mercator'
  });

  map.on('load', () => {
    /*map.addLayer({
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
    });*/

    map.addSource('benches', {
      type: 'geojson',
      data: ${JSON.stringify(benches)},
      promoteId: '@id'
    });

    map.addLayer({
      id: 'bench-points',
      type: 'circle',
      source: 'benches',
      paint: {
        'circle-radius': 6,
        'circle-color': [
          'match',
          ['feature-state', 'sunlight'],
          'sunny', '#f59e0b',
          'shaded', '#64748b',
          '#a3a3a3'
        ],
        'circle-stroke-width': 2,
        'circle-stroke-color': '#000000'
      }
    });
  });
</script>
</body>
</html>
`;
