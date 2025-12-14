import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function Mappage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const weather = state?.weather;

  if (!weather) return <h2>Please search a city first.</h2>;

  const position = [weather.coord.lat, weather.coord.lon];

  return (
    <div style={{ padding: "20px" }}>

      {/* HEADER WITH BACK BUTTON + HEADING */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: "20px",
          gap: "10px",
        }}
      >
        <span
          onClick={() => navigate("/homepage")}
          style={{
            fontSize: "28px",
            fontWeight: "bold",
            cursor: "pointer",
            userSelect: "none",
          }}
        >
          ←
        </span>

        <h1
          style={{
            fontSize: "26px",
            margin: 0,
            fontWeight: "700",
          }}
        >
          {weather.name} Map
        </h1>
      </div>

      {/* MAP */}
      <MapContainer
        center={position}
        zoom={13}
        scrollWheelZoom={true}
        style={{ height: "400px", width: "100%", borderRadius: "10px" }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker position={position} icon={markerIcon}>
          <Popup>{weather.name}</Popup>
        </Marker>
      </MapContainer>

      {/* DETAILS BELOW MAP */}
      <div
        style={{
          marginTop: "20px",
          padding: "20px",
          borderRadius: "10px",
          background: "#f5f5f5",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2>{weather.name} — {weather.sys.country}</h2>

        <p><strong>Climate:</strong> {weather.weather[0].description}</p>
        <p><strong>Temperature:</strong> {weather.main.temp}°C</p>
        <p><strong>Feels Like:</strong> {weather.main.feels_like}°C</p>
        <p><strong>Humidity:</strong> {weather.main.humidity}%</p>
        <p><strong>Wind:</strong> {weather.wind.speed} m/s</p>
        <p><strong>Pressure:</strong> {weather.main.pressure} hPa</p>

        <p>
          <strong>Sunrise:</strong>{" "}
          {new Date(weather.sys.sunrise * 1000).toLocaleTimeString()}
        </p>
        <p>
          <strong>Sunset:</strong>{" "}
          {new Date(weather.sys.sunset * 1000).toLocaleTimeString()}
        </p>
      </div>
    </div>
  );
}

export default Mappage;
