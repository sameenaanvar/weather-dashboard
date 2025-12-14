import React from "react";

function Temperature({ unit, setUnit }) {
  return (
    <li
      style={{
        listStyle: "none",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        padding: "12px 0",
        cursor: "pointer",
        borderBottom: "1px solid #f2f2f2",
        fontSize: "18px",
        fontWeight: "500",
      }}
    >
      🌡️ Temperature Units

      {/* Toggle Button */}
      <div
        onClick={() => setUnit(unit === "metric" ? "imperial" : "metric")}
        style={{
          marginLeft: "auto",
          padding: "6px 14px",
          background: "#fff",
          borderRadius: "20px",
          boxShadow: "0px 2px 5px rgba(0,0,0,0.2)",
          fontSize: "14px",
          fontWeight: "600",
          cursor: "pointer",
          userSelect: "none",
        }}
      >
        {unit === "metric" ? "°C" : "°F"}
      </div>
    </li>
  );
}

export default Temperature;
