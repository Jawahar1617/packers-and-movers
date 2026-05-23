// src/components/Header.js
import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

const Header = () => {
  return (
    <div className="header">
      <div className="header-inner">
        <div className="header-logo-section">
          <div className="logo-icon">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <circle cx="18" cy="18" r="18" fill="#e8f0fe" />
              <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle" fontSize="14" fill="#1a4fa0" fontWeight="bold">js</text>
            </svg>
          </div>
          <Link to="/" className="logo-link">
            <div className="logo-text">
              <span className="logo-a1">js</span>
              <span className="logo-number"></span>
              <span className="logo-brand"> Trans Logistic</span>
              <div className="logo-sub">Packers &amp; Movers</div>
            </div>
          </Link>
        </div>
        <div className="header-phone">
          <span className="phone-icon">📞</span>
          <span className="phone-number">8396083503</span>
        </div>
        <div className="header-email">
          <a href="mailto:info@a1translogistic.com">info@translogistic.com</a>
        </div>
      </div>
    </div>
  );
};

export default Header;
