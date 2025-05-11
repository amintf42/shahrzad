import React, { useEffect, useRef } from "react";
import "ol/ol.css";
import { Map, View } from "ol";
import { transform } from "ol/proj";
import { Tile as TileLayer, Vector as VectorLayer } from "ol/layer";
import { OSM, Vector as VectorSource } from "ol/source";
import { Style, Icon } from "ol/style";
import Feature from "ol/Feature";
import Point from "ol/geom/Point";

const LoadMap = ({ panelId, pointerId, location }) => {
  const mapRef = useRef(null);

  useEffect(() => {
    let map;
    const panelElement = document.getElementById(panelId);
    const pointerElement = document.getElementById(pointerId);

    const loadMap = () => {
      map = new Map({
        target: panelElement,
        layers: [
          new TileLayer({
            source: new OSM({
              url: "https://{a-c}.tile.openstreetmap.org/{z}/{x}/{y}.png",
              attributions: "© OpenStreetMap contributors",
              crossOrigin: "anonymous",
              maxZoom: 19,
              apikey: "web.235a9609-61f1-4229-90c6-16cbb47149d2", // Replace with your actual API key
            }),
          }),
        ],
        view: new View({
          center: transform([51.3361, 35.7122], "EPSG:4326", "EPSG:3857"),
          zoom: 11,
        }),
      });

      const handleMapClick = (evt) => {
        const lonLat = transform(evt.coordinate, "EPSG:3857", "EPSG:4326");
        console.log("Clicked coordinates:", lonLat);
        pointerElement.value = lonLat;
      };

      // Attach the click event listener to the map element
      map.on("click", handleMapClick);

      // Show the location on the map
      if (location) {
        try {
          const locationCoordinate = transform(
            location.split(",").map(parseFloat),
            "EPSG:32639", // Update with the correct source coordinate system
            "EPSG:3857"
          );
          const iconStyle = new Style({
            image: new Icon({
              src: "../assets/logo/map-marker-svgrepo-com.svg",
              scale: 0.5,
            }),
          });
          const locationFeature = new Feature({
            geometry: new Point(locationCoordinate),
          });
          locationFeature.setStyle(iconStyle);

          const vectorLayer = new VectorLayer({
            source: new VectorSource({
              features: [locationFeature],
            }),
          });

          map.addLayer(vectorLayer);
        } catch (error) {
          console.error("Error processing location:", error);
        }
      }

      return () => {
        map.un("click", handleMapClick);
      };
    };

    loadMap();

    return () => {
      if (map) {
        map.setTarget(null);
      }
    };
  }, [panelId, pointerId, location]);

  return (
    <div>
      <div
        id={panelId}
        ref={mapRef}
        style={{ width: "100%", height: "400px" }}
      />
    </div>
  );
};

export default LoadMap;
