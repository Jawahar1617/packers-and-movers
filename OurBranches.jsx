// src/pages/OurBranches.js
import React, { useState } from "react";
import Hero from "../components/Hero";
import "./PageCommon.css";

const branchDetails = [
  {
    name: "Chennai Central Branch",
    address: "123, Anna Salai, Chennai - 600002",
    phone: "8396083503",
    area: "Central Chennai",
    timing: "Mon–Sat: 8 AM – 8 PM",
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=500&q=80",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.9!2d80.2707!3d13.0604!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267d3b2e7!2sAnna+Salai%2C+Chennai!5e0!3m2!1sen!2sin!4v1",
  },
  {
    name: "Anna Nagar Branch",
    address: "45, 2nd Avenue, Anna Nagar, Chennai - 600040",
    phone: "8396083503",
    area: "Anna Nagar",
    timing: "Mon–Sat: 8 AM – 8 PM",
    img: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=500&q=80",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.0!2d80.2099!3d13.0857!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52645!2sAnna+Nagar%2C+Chennai!5e0!3m2!1sen!2sin!4v1",
  },
  {
    name: "T Nagar Branch",
    address: "78, Usman Road, T Nagar, Chennai - 600017",
    phone: "7550268503",
    area: "T Nagar",
    timing: "Mon–Sat: 9 AM – 7 PM",
    img: "https://images.unsplash.com/photo-1555636222-cae831e670b3?w=500&q=80",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.4!2d80.2340!3d13.0418!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52678!2sT+Nagar%2C+Chennai!5e0!3m2!1sen!2sin!4v1",
  },
  {
    name: "Velachery Branch",
    address: "32, 100 Feet Road, Velachery, Chennai - 600042",
    phone: "7550268503",
    area: "Velachery",
    timing: "Mon–Sat: 8 AM – 8 PM",
    img: "https://images.unsplash.com/photo-1574691250077-03a929faece5?w=500&q=80",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.8!2d80.2183!3d12.9816!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d!2sVelachery%2C+Chennai!5e0!3m2!1sen!2sin!4v1",
  },
  {
    name: "Tambaram Branch",
    address: "56, GST Road, Tambaram, Chennai - 600045",
    phone: "8396083503",
    area: "Tambaram",
    timing: "Mon–Sat: 8 AM – 7 PM",
    img: "https://images.unsplash.com/photo-1464938050520-ef2270bb8ce8?w=500&q=80",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.1!2d80.1193!3d12.9249!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52f5!2sTambaram%2C+Chennai!5e0!3m2!1sen!2sin!4v1",
  },
  {
    name: "Porur Branch",
    address: "90, Mount Poonamallee Road, Porur, Chennai - 600116",
    phone: "8396083503",
    area: "Porur",
    timing: "Mon–Sat: 8 AM – 8 PM",
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=500&q=80",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.6!2d80.1565!3d13.0336!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52610!2sPorur%2C+Chennai!5e0!3m2!1sen!2sin!4v1",
  },
];

const OurBranches = () => {
  const [activeMap, setActiveMap] = useState(null);

  return (
    <div>
      <Hero title="Our Branches" breadcrumbs={["Home", "Our Branches"]} />

      {/* Intro banner */}
      <div className="branches-banner">
        <div className="branches-banner-text">
          <h2>We Are Close to You</h2>
          <p>With 6 branches across Chennai, expert movers are always nearby — ready to help you relocate with ease.</p>
        </div>
        <div className="branches-banner-stats">
          <div className="bbstat"><span>6</span>Branches</div>
          <div className="bbstat"><span>24/7</span>Support</div>
          <div className="bbstat"><span>50+</span>Areas Covered</div>
        </div>
      </div>

      <section className="page-section">
        <h2 className="page-title">Our Branch Locations</h2>

        <div className="branches-grid">
          {branchDetails.map((b, i) => (
            <div key={b.name} className="branch-card">
              {/* Branch image */}
              <div className="branch-img-wrap">
                <img src={b.img} alt={b.name} className="branch-img" />
                <div className="branch-area-tag">{b.area}</div>
              </div>

              {/* Card body */}
              <div className="branch-body">
                <h3 className="branch-name">🏢 {b.name}</h3>
                <div className="branch-info-row">
                  <span className="branch-info-icon">📍</span>
                  <span>{b.address}</span>
                </div>
                <div className="branch-info-row">
                  <span className="branch-info-icon">📞</span>
                  <a href={`tel:${b.phone}`} className="branch-phone">{b.phone}</a>
                </div>
                <div className="branch-info-row">
                  <span className="branch-info-icon">🕐</span>
                  <span>{b.timing}</span>
                </div>

                <button
                  className="branch-map-btn"
                  onClick={() => setActiveMap(activeMap === i ? null : i)}
                >
                  {activeMap === i ? "Hide Map ▲" : "View on Map 🗺️"}
                </button>

                {activeMap === i && (
                  <div className="branch-map-wrap">
                    <iframe
                      title={b.name}
                      src={b.mapSrc}
                      width="100%"
                      height="200"
                      style={{ border: 0, borderRadius: 8, marginTop: 12 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA strip */}
      <div className="branches-cta">
        <div className="branches-cta-img">
          <img
            src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1200&q=80"
            alt="Moving truck fleet"
            className="branches-cta-bg"
          />
          <div className="branches-cta-overlay" />
        </div>
        <div className="branches-cta-content">
          <h2>Need a Pickup from Your Area?</h2>
          <p>Call your nearest branch or get a free quote online in minutes.</p>
          <div className="branches-cta-btns">
            <a href="tel:8396083503" className="bcta-btn bcta-btn--white">📞 Call Now</a>
            <a href="/contact" className="bcta-btn bcta-btn--outline">Get Free Quote</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurBranches;