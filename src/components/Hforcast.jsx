import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Hforcast() {
  const location = useLocation();
  const navigate = useNavigate();

  const { forecast } = location.state || {};

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "30px",
        background: "linear-gradient(to bottom right, #a2c9ff, #ffffff)",
      }}
    >
      {/* Back Button & Heading */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: "25px",
        }}
      >
        <button
          onClick={() => navigate(-1)}
          style={{
            padding: "10px 15px",
            borderRadius: "10px",
            border: "none",
            background: "#fff",
            boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
            cursor: "pointer",
            marginRight: "15px",
          }}
        >
          ← Back
        </button>

        <h2
          style={{
            fontSize: "28px",
            fontWeight: "600",
            color: "#333",
          }}
        >
          Hourly Forecast
        </h2>
      </div>

      {forecast ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
            gap: "18px",
            padding: "10px",
          }}
        >
          {forecast.slice(0, 12).map((item, index) => (
            <div
              key={index}
              style={{
                background: "rgba(255,255,255,0.7)",
                borderRadius: "15px",
                padding: "18px",
                textAlign: "center",
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                backdropFilter: "blur(6px)",
                transition: "0.2s",
              }}
            >
              {/* Time */}
              <p
                style={{
                  fontSize: "16px",
                  fontWeight: "600",
                  color: "#333",
                  marginBottom: "10px",
                }}
              >
                {new Date(item.dt * 1000).toLocaleTimeString("en-US", {
                  hour: "numeric",
                  minute: "numeric",
                })}
              </p>

              {/* Weather Icon */}
              <img
                src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                style={{ width: "70px", height: "70px" }}
                alt="Weather"
              />

              {/* Temp */}
              <p
                style={{
                  marginTop: "10px",
                  fontSize: "20px",
                  fontWeight: "700",
                  color: "#444",
                }}
              >
                {Math.round(item.main.temp)}°C
              </p>

              {/* Condition */}
              <p
                style={{
                  fontSize: "14px",
                  color: "#555",
                }}
              >
                {item.weather[0].description}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p
          style={{
            textAlign: "center",
            marginTop: "40px",
            fontSize: "20px",
            color: "#333",
          }}
        >
          No Forecast Data Available
        </p>
      )}
    </div>
  );
}

export default Hforcast;
