import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Forgotpass(){
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const handleReset = () => {
    if (!email) {
      alert("Please enter your email");
      return;
    }
    alert("Password reset link sent to " + email);
  };
const handlelogin = () =>{
  navigate("/loginpage");
}

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f2f4f7",
      }}
    >
      <div
        style={{
          width: "380px",
          background: "white",
          borderRadius: "12px",
          padding: "30px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Forgot Password
        </h2>

        <p style={{ textAlign: "center", color: "#555", marginBottom: "20px" }}>
          Enter your email to receive a reset link
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              padding: "14px",
              borderRadius: "10px",
              border: "1px solid #d1d1d1",
              fontSize: "16px",
              outline: "none",
            }}
          />

          <button
            onClick={handleReset}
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
            Send Reset Link
          </button>
          <button
            onClick={()=>handlelogin()}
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
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Forgotpass
