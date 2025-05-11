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
            source: new OSM(),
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
        const locationCoordinate = location;
        const iconStyle = new Style({
          image: new Icon({
            src: "../assets/logo/logo.png",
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
