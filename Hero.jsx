// src/components/Hero.js
import React from "react";
import "./Hero.css";

const Hero = ({ title, breadcrumbs }) => {
  return (
    <div className="hero">
      <div className="hero-overlay" />
      <div className="hero-content">
        <h1 className="hero-title">{title}</h1>
      </div>
      {breadcrumbs && (
        <div className="breadcrumb-bar">
          <div className="breadcrumb-inner">
            {breadcrumbs.map((b, i) => (
              <span key={i}>
                {i > 0 && <span className="breadcrumb-sep"> - </span>}
                <span className={i === breadcrumbs.length - 1 ? "breadcrumb-active" : "breadcrumb-link"}>
                  {b}
                </span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Hero;
