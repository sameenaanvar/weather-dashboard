import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Loginpage() {
    const navigate = useNavigate();
    const [username,setusername] = useState(null);
    const [password,setpassword] = useState(null);
    const login = () => {
      if(username =='sami' && password == 'sami'){
        navigate("/homepage")
      }else{
        alert("invalid username and password");
      }
    }
    const Sign = () =>{
      navigate("/signup")
    }
    const Forgotpass = () => {
      navigate("/forgot");
    }
  return (
    <>
      {/* FULL BACKGROUND */}
      <div
        style={{
          width: "1350px",
          height: "100vh",
          backgroundImage: 'url("src/images/pinkblue.avif")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 80px",
        }}
      >
        {/* WELCOME TEXT */}
        <h1
          style={{
            color: "blue",
            marginTop: "40px",
            textAlign: "center",
            fontSize: "40px",
            fontWeight: "700",
          }}
        >
          Welcome to Weather Now,
          <span
    onClick={() => navigate("/more")}
    style={{
      cursor: "pointer",
      padding: "5px 12px",
      background: "white",
      borderRadius: "12px",
      fontSize: "16px",
      color: "blue",
      border: "1px solid blue",
      fontWeight: "600",
      transition: "0.3s",
      marginLeft:'30px',
    }}
    onMouseOver={(e) => {
      e.target.style.background = "blue";
      e.target.style.color = "white";
    }}
    onMouseOut={(e) => {
      e.target.style.background = "white";
      e.target.style.color = "blue";
    }}
  >
    More details
  </span>

        </h1>
        {/* LEFT SIDE IMAGE */}
        <img
          src="src/images/wind.jpg"
          style={{
            width: "45%",
            maxWidth: "650px",
            height: "80%",
            borderRadius: "25px",
            objectFit: "cover",
            boxShadow: "0 4px 25px rgba(0,0,0,0.25)",
          }}
        />

        {/* RIGHTSIDE LOGIN BOX */}
        <div
          style={{
            width: "380px",
            height:"515px",
            padding: "35px 30px",
            background: "rgba(255,255,255,0.75)",
            backdropFilter: "blur(10px)",
            borderRadius: "20px",
            boxShadow: "0 4px 30px rgba(0,0,0,0.25)",
            marginRight:"150px"
          }}
        >
          <h2
            style={{
              textAlign: "center",
              fontSize: "32px",
              fontWeight: 700,
              color: "#2a2a2a",
              marginBottom: "25px",
            }}
          >
            Login
          </h2>

          {/* FORM */}
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <input
              type="text"
              placeholder="Enter Username"
              value={username}
              onChange={(e)=>setusername(e.target.value)}
              style={{
                padding: "14px",
                borderRadius: "12px",
                border: "1px solid #bbb",
                fontSize: "16px",
              }}
            />

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e)=>setpassword(e.target.value)}
              style={{
                padding: "14px",
                borderRadius: "12px",
                border: "1px solid #bbb",
                fontSize: "16px",
              }}
            />

            <button
            onClick={()=>login()}
              style={{
                padding: "14px",
                background: "#0066ff",
                color: "white",
                fontSize: "18px",
                fontWeight: "600",
                borderRadius: "12px",
                border: "none",
                cursor: "pointer",
                marginTop: "10px",
                transition: "0.3s",
              }}
            >
              Login
            </button>
          </div>

          {/* LINK SECTION */}
          <div style={{ marginTop: "20px", textAlign: "center" }}>
            <p style={{ margin: "6px 0", cursor: "pointer", color: "#333" }}>
              If you are a new user, <span onClick={()=>Sign()} style={{ color: "blue" }}>Signup</span>
            </p>

            <p onClick={()=>Forgotpass()}
            style={{ margin: "6px 0", cursor: "pointer", color: "blue" }}>
              Forgot password?
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Loginpage;
