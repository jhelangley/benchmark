const MAPBOX_KEY = process.env.EXPO_PUBLIC_MAPBOX_API_KEY;
const SHADEMAP_KEY = process.env.EXPO_PUBLIC_SHADEMAP_API_KEY;

export const mapHTML: string = /*html*/ `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />

  <meta name="viewport"
    content="width=device-width, initial-scale=1,
    maximum-scale=1, user-scalable=no"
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
      inset: 0;
    }
  </style>
</head>

<body>
  <div id="map"></div>

  <script>
    mapboxgl.accessToken = ${JSON.stringify(MAPBOX_KEY)};

    const map = new mapboxgl.Map({
      container: "map",
      style: "mapbox://styles/mapbox/streets-v12",
      center: [-0.13544795255163966, 51.49670801272649],
      zoom: 17,
      pitch: 0,
      bearing: 0,
      projection: "mercator"
    });

    const emptyCollection = {
      type: "FeatureCollection",
      features: []
    };

    // Send events to React Native
    function sendMessage(type, payload) {
      window.ReactNativeWebView.postMessage(
        JSON.stringify({ type, payload })
      );
    }

    // Report the current map region
    function reportRegion() {
      const center = map.getCenter();
      const bounds = map.getBounds();

      sendMessage("REGION_CHANGE", {
        latitude: center.lat,
        longitude: center.lng,
        latitudeDelta:
          bounds.getNorth() - bounds.getSouth(),
        longitudeDelta:
          bounds.getEast() - bounds.getWest()
      });
    }

    // Receive instructions from React Native
    window.receiveMessage = function(message) {
      const { type, payload } = message;

      switch (type) {
        case "UPDATE_FEATURES":
          map.getSource("amenities").setData(payload);
          break;

        case "MOVE_MAP": {
          const {
            latitude,
            longitude
            
          } = payload;

          map.flyTo({
    center: [longitude, latitude],
    zoom: 16,
    duration: 700
  });

          break;
        }

        case "USER_LOCATION":
          map.getSource("user-location").setData({
            type: "FeatureCollection",
            features: payload ? [{
              type: "Feature",
              properties: {},
              geometry: {
                type: "Point",
                coordinates: [
                  payload.longitude,
                  payload.latitude
                ]
              }
            }] : []
          });

          break;
      }
    };

    map.on("load", () => {
      window.ReactNativeWebView.postMessage(
    JSON.stringify({
      type: "DEBUG",
      payload: "ShadeMap library: " + typeof ShadeMap
    })
  );
      // shademap 
      console.log('ShadeMap library:', typeof ShadeMap);
      const shadeMap = new ShadeMap({
  date: new Date('2026-06-21T18:00:00Z'),
  color: '#01112f',
  opacity: 0.5,
  apiKey: ${JSON.stringify(SHADEMAP_KEY)},

  terrainSource: {
    tileSize: 256,
    maxZoom: 17,

    getSourceUrl: ({ x, y, z }) => {
      return 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/'
        + z + '/' + x + '/' + y + '.png';
    },

    getElevation: ({ r, g, b }) => {
      return (r * 256 + g + b / 256) - 32768;
    }
  },

  getFeatures: async () => {
  if (!map.loaded()) {
    await new Promise((resolve) => {
      map.once("idle", resolve);
    });
  }

  const buildings = map.querySourceFeatures(
    "composite",
    { sourceLayer: "building" }
  ).filter((feature) => {
    const props = feature.properties;

    return props &&
      props.underground !== "true" &&
      (props.height || props.render_height);
  });

  sendMessage("DEBUG", {
    buildingCount: buildings.length
  });

  return buildings;
}

}).addTo(map);

      // amenity data
      map.addSource("amenities", {
        type: "geojson",
        data: emptyCollection,
        promoteId: "@id"
      });

      // Amenity markers
      map.addLayer({
        id: "amenity-points",
        type: "circle",
        source: "amenities",

        paint: {
          "circle-radius": [
            "match",
            ["get", "amenity"],
            "bench", 6,
            4.5
          ],

          "circle-color": [
            "match",
            ["get", "amenity"],

            "bench", [
              "match",
              ["get", "sunlight"],
              "sunny", "#f59e0b",
              "shaded", "#64748b",
              "#a3a3a3"
            ],

            "cafe", "#94613e",
            "toilets", "#526c91",
            "drinking_water", "#0284c7",
            "#a3a3a3"
          ],

          "circle-stroke-width": 1.5,
          "circle-stroke-color": "#ffffff",

          
        },
        layout: {
          "circle-sort-key": [
            "match",
            ["get", "amenity"],
            "bench", 4,
            "toilets", 3,
            "drinking_water", 2,
            "cafe", 1,
            0
          ]
        }
      });

      // user location
      map.addSource("user-location", {
        type: "geojson",
        data: emptyCollection
      });

      map.addLayer({
        id: "user-location-point",
        type: "circle",
        source: "user-location",
        paint: {
          "circle-radius": 8,
          "circle-color": "#4285f4",
          "circle-stroke-width": 3,
          "circle-stroke-color": "#ffffff"
        }
      });

      // Marker presses
      map.on("click", "amenity-points", (event) => {
        const feature = event.features[0];

        sendMessage("MARKER_PRESS", {
          id: feature.properties["@id"]
        });
      });

      // Camera movement
      map.on("moveend", reportRegion);

      reportRegion();

      sendMessage("MAP_READY", null);
    });
  </script>
</body>
</html>
`;
