import React, { useState } from "react";
import { IoArrowBack } from "react-icons/io5";
import { MdDelete } from "react-icons/md";
import { useNavigate } from "react-router-dom";

function Notif() {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([
    { id: 1, text: "🌧️ Rain expected tomorrow in your city." },
    { id: 2, text: "🌤️ Today will be mostly sunny." },
    { id: 3, text: "⚠️ Weather alert: High winds expected tonight!" },
    { id: 4, text: "🌡️ Temperature drop of 5°C this evening." },
    { id: 5, text: "☀️ UV index is high today. Stay protected!" },
  ]);

  // DELETE NOTIFICATION
  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "linear-gradient(135deg, #dbeafe, #f1f5f9)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "450px",
          maxHeight: "80vh",
          overflowY: "auto",
          background: "rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(6px)",
          borderRadius: "20px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
          padding: "25px",
          position: "relative",
          animation: "slideDown 0.6s ease-out",
        }}
      >
        {/* BACK BUTTON */}
        <IoArrowBack
          size={28}
          style={{
            position: "absolute",
            left: "20px",
            top: "20px",
            cursor: "pointer",
            color: "#0f172a",
          }}
          onClick={() => navigate("/homepage")}
        />

        <h2
          style={{
            textAlign: "center",
            marginBottom: "20px",
            fontWeight: "700",
            color: "#0f172a",
          }}
        >
          Notifications
        </h2>

        {notifications.map((item) => (
          <div
            key={item.id}
            style={{
              padding: "15px",
              background: "#ffffff",
              borderRadius: "14px",
              marginBottom: "15px",
              boxShadow: "0 3px 10px rgba(0,0,0,0.08)",
              fontSize: "16px",
              color: "#1e293b",
              fontWeight: "500",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              animation: "fadeIn 0.7s ease-out",
            }}
          >
            {/* TEXT */}
            {item.text}

            {/* DELETE BUTTON */}
            <MdDelete
              size={22}
              color="#ef4444"
              style={{ cursor: "pointer" }}
              onClick={() => deleteNotification(item.id)}
            />
          </div>
        ))}
      </div>

      {/* ANIMATION CSS */}
      <style>
        {`
          @keyframes slideDown {
            from { transform: translateY(-20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }

          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
}

export default Notif;
