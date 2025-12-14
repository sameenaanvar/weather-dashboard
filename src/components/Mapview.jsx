import React from "react";
import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function Mapview({ lat, lon, city }) {
  return (
    <div style={{ width: "100%", height: "400px", marginTop: "20px" }}>
      <MapContainer
        center={[lat, lon]}
        zoom={12}
        style={{ width: "100%", height: "100%", borderRadius: "20px" }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        <Marker position={[lat, lon]} icon={markerIcon}>
          <Popup>
            <b>{city}</b>
            <br />
            Lat: {lat}, Lon: {lon}
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

export default Mapview;
