import React, { useState } from "react";
import { MdOutlineSearch } from "react-icons/md";
import { IoReorderThreeOutline } from "react-icons/io5";
import { BsWind } from "react-icons/bs";
import { WiHumidity } from "react-icons/wi";
import { GiSunrise, GiSunset } from "react-icons/gi";
import { MdNotificationsActive } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { IoHome } from "react-icons/io5";
import { SiFreelancermap } from "react-icons/si";
import { TiWeatherPartlySunny } from "react-icons/ti";
import { TiWeatherStormy } from "react-icons/ti";
import Hforcast from "./Hforcast";
import Dforecast from "./Dforcast";
import { FaTemperatureFull } from "react-icons/fa6";
import { RiLogoutCircleLine } from "react-icons/ri";
import Temperature from "./Temperature";

function Homepage() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [sidebaropen,setsidebaropen] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [unit] = useState("metric");
  const navigate = useNavigate();
  const API_KEY = "fdefd2cd9ca38200917cded404746159";

  const fetchWeather = async () => {
    if (!city) return;

    // Current Weather
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    const res = await fetch(url);
    const data = await res.json();

    // Forecast
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;
    const res2 = await fetch(forecastUrl);
    const fdata = await res2.json();

    if (data.cod === 200) {
      setWeather(data);
      setForecast(fdata.list);
    }
  };
  const handlenotification = () =>{
    navigate("/notif")
  }
  return (
    <>
    <div
  style={{
    background: darkMode
      ? "linear-gradient(to bottom, #0f0f0f, #1a1a1a)"   // DARK MODE
      : `url('/sea.avif') center/cover no-repeat`,    // LIGHT MODE BACKGROUND IMAGE
    color: darkMode ? "white" : "black",
    minHeight: "100vh",
    padding: "20px",
    transition: "0.3s",
  }}
>
  
      {/* FULL SCREEN BACKGROUND */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          overflowY: "auto",
        }}
      >
        <img
          src="src/images/sea.avif"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "1533px",
            height: "750px",
            objectFit: "cover",
            zIndex: -1,
          }}
        />
       <div style={{ display: "flex", alignItems: "center" }}>
  <img
    src="src/images/sun1.png"
    style={{ width: "60px", height: "60px" }}
  />

  <h2
    style={{
      color: "white",
      margin: 0,        // remove unwanted space
    }}
  >
    Weather Now
  </h2>
</div>

        {/* SEARCH BAR */}
        <div
          style={{
            marginTop: "-10px",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              border: "2px solid white",
              borderRadius: "25px",
              height: "60px",
              width: "1000px",
              backgroundColor: "transparent",
              display: "flex",
              alignItems: "center",
              padding: "0 20px",
              gap: "20px",
              backdropFilter: "blur(3px)",
            }}
          >
            <IoReorderThreeOutline size={30} color="white" 
               onClick={()=>setsidebaropen(!sidebaropen)} style={{cursor:"pointer"}}/>
            <h3 style={{ color: "white", margin: 0,right:"30px" }}>Weather</h3>

            {/* Search Input */}
            <div style={{ position: "relative",left:"40px" }}>
              <MdOutlineSearch
                size={22}
                color="white"
                style={{
                  position: "absolute",
                  left: "15px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  pointerEvents: "none",
                }}
              />

              <input
                type="text"
                placeholder="Search City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
                style={{
                  width: "250px",
                  height: "40px",
                  paddingLeft: "45px",
                  border: "2px solid white",
                  borderRadius: "20px",
                  backgroundColor: "rgba(255,255,255,0.3)",
                  color: "white",
                  fontSize: "16px",
                }}
              />
            </div>

            <button
              onClick={fetchWeather}
              style={{
                padding: "10px 20px",
                borderRadius: "20px",
                background: "#ffffff",
                border: "none",
                cursor: "pointer",
                fontWeight: "600",
                marginLeft:"50px"
              }}
            >
              Search
            </button>

            <MdNotificationsActive size={30} color="white" style={{marginLeft:"110px",cursor:"pointer"}}
             onClick={()=>handlenotification()}/>

             <li
  onClick={() => setDarkMode(!darkMode)}
  style={{
    padding: "12px 0",
    cursor: "pointer",
    borderBottom: "1px solid #f2f2f2",
    marginLeft: "23px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "10px"
  }}
>
  <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
    🌓 Dark Mode
  </span>

  <div
    style={{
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
    {darkMode ? "ON" : "OFF"}
  </div>
</li>

          </div>
        </div>

         {/* SIDEBAR */}
{sidebaropen&& (
  <div
  style={{
    position: "fixed",
    top: 0,
    left: 0,
    width: "260px",
    height: "100vh",
    padding: "25px",
    color: "white",
    transform: sidebaropen ? "translateX(0)" : "translateX(-100%)",
    transition: "0.3s ease",
    background: "rgba(255, 255, 255, 0.15)",
    backdropFilter: "blur(12px)",
    borderRight: "1px solid rgba(255,255,255,0.2)",
  }}
>

    {/* Sidebar Header */}
    <h2
      style={{
        marginTop: 0,
        fontSize: "20px",
        fontWeight: "700",
        borderBottom: "2px solid #eee",
        paddingBottom: "10px",
      }}
    >
      Weather Now
    </h2>

    {/* Menu Items */}
    <ul
      style={{
        listStyle: "none",
        padding: 0,
        marginTop: "20px",
        fontSize: "18px",
        fontWeight: "500",
      }}
    >
      
      <li
        style={{
          padding: "12px 0",
          cursor: "pointer",
          borderBottom: "1px solid #f2f2f2",
          marginbottom:"10px",
          marginLeft:"23px",
          display:"flex",
          gap:"10px"
        }}
      >
        <IoHome/>
        Home
      </li>
      <li
  onClick={() => {
    navigate("/mappage", { state: { weather } });
    setsidebaropen(false);
  }}
  style={{
    padding: "12px 0",
    cursor: "pointer",
    borderBottom: "1px solid #f2f2f2",
    marginLeft:"23px",
    display:"flex",
    gap:"10px"
  }}
>
  <SiFreelancermap />
  Map
</li> 
<li
  onClick={() => navigate("/hourly", { state: { city, weather, forecast } })}
        style={{
          padding: "12px 0",
          cursor: "pointer",
          borderBottom: "1px solid #f2f2f2",
          marginLeft:"23px",
          display:"flex",
          gap:"10px"
        }}
      >
        <TiWeatherPartlySunny />
        Hourly Forecast
      </li>
{/* 
      <li
           onClick={() => navigate("/temperature", { state: { daily: forecast } })}
        style={{
          padding: "12px 0",
          cursor: "pointer",
          borderBottom: "1px solid #f2f2f2",
          marginLeft:"23px",
          display:"flex",
          gap:"10px"
        }}
      >
        <FaTemperatureFull />
        Temperature unit
      </li> */}
      <li
  onClick={() => navigate("/settings", { state: { weather, unit } })}
  style={{
    padding: "12px 0",
    cursor: "pointer",
    borderBottom: "1px solid #f2f2f2",
    marginLeft:"23px",
    display:"flex",
    gap:"10px"
  }}
>
  ⚙️ Settings
</li>

    <li
        style={{
          padding: "12px 0",
          cursor: "pointer",
          borderBottom: "1px solid #f2f2f2",
          marginLeft:"23px",
          display:"flex",
          gap:"10px"
        }}
        onClick={()=>navigate("/loginpage")}
      > 
      <RiLogoutCircleLine />
        Logout
      </li>
    </ul>


    {/* Close Button */}
    <div
      onClick={() => setsidebaropen(false)}
      style={{
        marginTop: "-357px",
        marginLeft:"230px",
        padding: "12px 20px",
        color: "black",
        fontWeight: "600",
        width: "100%",
        cursor: "pointer",
        
      }}
    >
        ✕
        </div>
  </div>
)}

        {/* WEATHER RESULTS */}
        {weather && (
          <div
            style={{
              marginTop: "30px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "25px",
            }}
          >
            {/* CITY + TIME + TEMP */}
            <div style={{ display: "flex", width: "1000px", justifyContent: "space-between" }}>
              {/* LEFT BOX */}
              <div
                style={{
                  width: "48%",
                  padding: "20px",
                  background: "rgba(255,255,255,0.2)",
                  borderRadius: "20px",
                  borderColor:"white",
                  color: "black",
                  backdropFilter: "blur(4px)",
                }}
              >
                <h2 style={{ fontSize: "32px", margin: 0 }}>{weather.name}</h2>

                {/* TIME */}
                <p style={{ fontSize: "40px", margin: "10px 0" }}>
                  {new Date(Date.now() + weather.timezone * 1000).toLocaleTimeString(
                    "en-US",
                    { hour: "2-digit", minute: "2-digit", hour12: false }
                  )}
                </p>

                {/* DATE */}
                <p style={{ fontSize: "18px" }}>
                  {new Date(Date.now() + weather.timezone * 1000).toLocaleDateString(
                    "en-US",
                    {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    }
                  )}
                </p>
              </div>

              {/* RIGHT BOX */}
              <div
                style={{
                  width: "48%",
                  padding: "20px",
                  background: "rgba(255,255,255,0.2)",
                  borderRadius: "20px",
                  textAlign: "center",
                  backdropFilter: "blur(4px)",
                  marginLeft:"20px"
                }}
              >
                <h3 style={{ marginBottom: "10px" }}>Now</h3>
                <h1 style={{ fontSize: "60px", margin: 0 }}>
                  {weather.main.temp}°C
                </h1>
              </div>
            </div>

            {/* WIND / HUMIDITY / SUNRISE / SUNSET */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "1000px",
              }}
            >
              {/* WIND */}
              <div
                style={{
                  width: "23%",
                  padding: "25px",
                  background: "rgba(255,255,255,0.2)",
                  borderRadius: "20px",
                  textAlign: "center",
                  backdropFilter: "blur(4px)",
                  
                }}
              >
                <BsWind size={35} />
                <p style={{ marginTop: "10px", fontWeight: "600" }}>
                  Wind: {weather.wind.speed} m/s
                </p>
              </div>

              {/* HUMIDITY */}
              <div
                style={{
                  width: "20%",
                  padding: "25px",
                  background: "rgba(255,255,255,0.2)",
                  borderRadius: "20px",
                  textAlign: "center",
                  backdropFilter: "blur(4px)",
                  marginLeft:"20px"
                }}
              >
                <WiHumidity size={45} />
                <p style={{ marginTop: "10px", fontWeight: "600" }}>
                  Humidity: {weather.main.humidity}%
                </p>
              </div>

              {/* SUNRISE */}
              <div
                style={{
                  width: "23%",
                  padding: "25px",
                  background: "rgba(255,255,255,0.2)",
                  borderRadius: "20px",
                  textAlign: "center",
                  backdropFilter: "blur(4px)",
                  marginLeft:"20px"
                }}
              >
                <GiSunrise size={40} />
                <p style={{ marginTop: "10px", fontWeight: "600" }}>
                  Sunrise:{" "}
                  {new Date(weather.sys.sunrise * 1000).toLocaleTimeString()}
                </p>
              </div>

              {/* SUNSET */}
              <div
                style={{
                  width: "23%",
                  padding: "25px",
                  background: "rgba(255,255,255,0.2)",
                  borderRadius: "20px",
                  textAlign: "center",
                  backdropFilter: "blur(4px)",
                  marginLeft:"20px"
                }}
              >
                <GiSunset size={40} />
                <p style={{ marginTop: "10px", fontWeight: "600" }}>
                  Sunset:{" "}
                  {new Date(weather.sys.sunset * 1000).toLocaleTimeString()}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* FORECAST */}
        {forecast && (
          <div
            style={{
              marginTop: "30px",
              display: "flex",
              justifyContent: "center",
              gap: "15px",
            }}
          >
            {forecast
              .filter((_, index) => index % 8 === 0)
              .slice(0, 5)
              .map((item, index) => (
                <div
                  key={index}
                  style={{
                    width: "130px",
                    padding: "20px",
                    background: "rgba(255,255,255,0.2)",
                    borderRadius: "20px",
                    textAlign: "center",
                    backdropFilter: "blur(4px)",
                    color: "black",
                  }}
                >
                  <h4 style={{ marginTop: "-10px" }}>
                    {new Date(item.dt * 1000).toLocaleDateString("en-US", {
                      weekday: "long",
                    })}
                  </h4>

                  <img
                    src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                    alt="icon"
                  />

                  <h3>{item.main.temp}°C</h3>
                  <p>{item.weather[0].description}</p>
                </div>
              ))}
          </div>
        )}
      </div>
      </div>
    </>
  );
}

export default Homepage;
