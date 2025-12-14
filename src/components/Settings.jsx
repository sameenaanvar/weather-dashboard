import React from "react";
import { useNavigate,  } from "react-router-dom";

function Settings() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "25px" }}>
      <h2 style={{ fontSize: "24px", marginBottom: "20px" }}>Settings</h2>

      {/* Temperature Unit */}
      <div
        style={{
          padding: "15px",
          background: "#f5f5f5",
          borderRadius: "10px",
          marginBottom: "15px",
          cursor: "pointer",
        }}
        onClick={() => navigate("/temperature")}
      >
        🌡️ Temperature Unit
      </div>

      {/* Dark Mode */}
      <div
        style={{
          padding: "15px",
          background: "#f5f5f5",
          borderRadius: "10px",
          marginBottom: "15px",
          cursor: "pointer",
        }}
        onClick={() => navigate("/darkmode")}
      >
        🌙 Dark Mode
      </div>

      {/* Notifications */}
      <div
        style={{
          padding: "15px",
          background: "#f5f5f5",
          borderRadius: "10px",
          marginBottom: "15px",
          cursor: "pointer",
        }}
      >
        🔔 Notifications
      </div>
    </div>
  );
}

export default Settings;
