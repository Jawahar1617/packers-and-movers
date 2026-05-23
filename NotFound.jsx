// src/pages/NotFound.js
import React from "react";
import { useNavigate } from "react-router-dom";
import "./PageCommon.css";

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div style={{ textAlign: "center", padding: "80px 20px" }}>
      <div style={{ fontSize: 80 }}>🚛</div>
      <h1 style={{ color: "#1a4fa0", fontFamily: "'Poppins',sans-serif", fontSize: 48 }}>404</h1>
      <p style={{ color: "#555", fontSize: 18, marginBottom: 30 }}>Oops! Page not found.</p>
      <button
        onClick={() => navigate("/")}
        style={{
          background: "#1a4fa0", color: "#fff", border: "none",
          padding: "12px 30px", borderRadius: 4, fontSize: 16, cursor: "pointer"
        }}
      >
        Go Home
      </button>
    </div>
  );
};

export default NotFound;
