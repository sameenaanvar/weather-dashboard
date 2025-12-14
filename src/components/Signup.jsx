import React, { useState } from 'react';

function Signup() {
  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");

  const signup = () => {
    alert("Signup Successful!");
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f2f4f7"
      }}
    >
      <div
        style={{
          width: "400px",
          background: "white",
          borderRadius: "12px",
          padding: "30px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "25px" }}>Sign Up</h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setusername(e.target.value)}
            style={{
              padding: "14px",
              borderRadius: "10px",
              border: "1px solid #d1d1d1",
              fontSize: "16px",
              outline: "none",
            }}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            style={{
              padding: "14px",
              borderRadius: "10px",
              border: "1px solid #d1d1d1",
              fontSize: "16px",
              outline: "none",
            }}
          />
           <input
            type="password"
            placeholder="Confirm password"
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            style={{
              padding: "14px",
              borderRadius: "10px",
              border: "1px solid #d1d1d1",
              fontSize: "16px",
              outline: "none",
            }}
          />
          <button
            onClick={signup}
            style={{
              padding: "14px",
              background: "#0066ff",
              color: "white",
              fontSize: "18px",
              fontWeight: "600",
              borderRadius: "10px",
              border: "none",
              cursor: "pointer",
              marginTop: "10px",
              transition: "0.3s",
            }}
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}

export default Signup;
