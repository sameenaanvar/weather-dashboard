import React from "react";

function Dforecast({ daily }) {
  if (!daily) return null;

  return (
    <div
      style={{
        padding: "20px",
        marginTop: "20px",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "28px",
          fontWeight: "600",
          color: "#333",
          marginBottom: "25px",
        }}
      >
        7-Day Forecast
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
          gap: "18px",
        }}
      >
        {daily.slice(0, 7).map((day, idx) => (
          <div
            key={idx}
            style={{
              background: "rgba(255,255,255,0.7)",
              borderRadius: "15px",
              padding: "20px",
              textAlign: "center",
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              backdropFilter: "blur(6px)",
            }}
          >
            {/* Day Name */}
            <p
              style={{
                fontSize: "18px",
                fontWeight: "600",
                marginBottom: "10px",
                color: "#333",
              }}
            >
              {new Date(day.dt * 1000).toLocaleDateString("en-US", {
                weekday: "long",
              })}
            </p>

            {/* Weather Icon */}
            <img
              src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
              alt="weather"
              style={{ width: "75px", height: "75px" }}
            />

            {/* Description */}
            <p
              style={{
                fontSize: "14px",
                color: "#555",
                textTransform: "capitalize",
              }}
            >
              {day.weather[0].description}
            </p>

            {/* Temps */}
            <p
              style={{
                marginTop: "10px",
                fontSize: "18px",
                fontWeight: "700",
                color: "#444",
              }}
            >
              {Math.round(day.temp.max)}°C /{" "}
              <span style={{ fontWeight: "500", color: "#666" }}>
                {Math.round(day.temp.min)}°C
              </span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dforecast;
