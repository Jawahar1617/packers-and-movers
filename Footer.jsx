// src/components/Footer.js
import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-col">
          <h3> Trans Logistic</h3>
          <p>
             Trans Logistic Packers and Movers offers top-notch moving
            services designed to make your relocation hassle-free. Customer
            satisfaction is our number one priority.
          </p>
        </div>
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h3>Services</h3>
          <ul>
            <li><Link to="/services/house-shifting">House Shifting</Link></li>
            <li><Link to="/services/office-shifting">Office Shifting</Link></li>
            <li><Link to="/services/car-transportation">Car Transportation</Link></li>
            <li><Link to="/services/bike-transportation">Bike Transportation</Link></li>
            <li><Link to="/services/packers-movers">Packers And Movers</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h3>Contact Us</h3>
          <p>📞 8396083503</p>
          <p>📞 7550268503</p>
          <p>✉️ info@translogistic.com</p>
          <p>📍 Chennai, Tamil Nadu</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} A1 Trans Logistic. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
