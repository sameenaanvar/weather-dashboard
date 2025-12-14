import React from "react";
import { IoArrowBack } from "react-icons/io5";    
import { useNavigate } from "react-router-dom";

function Moredetails() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        overflowY: "auto",
      }}
    >
      {/* BACKGROUND */}
      <img
        src="src/images/pinkblue.avif"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          position: "absolute",
          top: 0,
          left: 0,
          zIndex: -2,
        }}
      />

      {/* BACK BUTTON */}
       <button
        onClick={() => navigate("/loginpage")}
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "10px 18px",
          background: "white",
          borderRadius: "10px",
          border: "none",
          cursor: "pointer",
          boxShadow: "0 3px 10px rgba(0,0,0,0.3)",
          fontSize: "16px",
          fontWeight: 600,
        }}
      >
         <IoArrowBack size={22} color="#333" /> 
        Back
      </button> 

      {/* TITLE */}
      <h2
        style={{
          textAlign: "center",
          marginTop: "60px",
          fontSize: "38px",
          fontWeight: "700",
          color: "white",
          textShadow: "2px 2px 6px rgba(0,0,0,0.6)",
          animation: "fadeIn 1.2s ease-in-out",
        }}
      >
        More Details – Weather Now Application
      </h2>

      {/* CONTENT CARD */}
      <div
        style={{
          width: "75%",
          margin: "40px auto",
          background: "rgba(255,255,255,0.95)",
          padding: "35px",
          borderRadius: "15px",
          fontSize: "20px",
          lineHeight: "32px",
          color: "#222",
          boxShadow: "0 6px 30px rgba(0,0,0,0.25)",
          animation: "fadeInUp 1s ease-in-out",
        }}
      >
        <p>
          Weather Now is a modern and user-friendly application that helps users
          access real-time weather information in a clean and interactive layout.
          Starting from a secure login screen, users enter the main dashboard
          where they can explore accurate weather data for any city.
        </p>

        <p>
          The application displays essential data such as:
        </p>

        {/* ICONS ROW */}
        <div
          style={{
            display: "flex",
            gap: "25px",
            fontSize: "55px",
            margin: "20px 0",
            color: "#007bff",
          }}
        >
        </div>

        <p>
          These details include temperature, humidity, wind speed, weather type,
          and sunrise/sunset timings. The user can also explore hourly and daily
          forecasting for better planning.
        </p>

        <p>
          An interactive Map View feature allows users to visually explore
          geographic locations, adding a practical dimension to the experience.
          Navigation is smooth through React Router, offering easy access to each
          page.
        </p>

        <p>
          Overall, Weather Now is a complete weather solution combining a
          beautiful UI, accurate API data, and modern features to give users
          everything they need in one place.
        </p>
      </div>
    </div>
  );
}

export default Moredetails;
