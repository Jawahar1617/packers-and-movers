// src/pages/Services.js
import React from "react";
import { useNavigate } from "react-router-dom";
import Hero from "../components/Hero";
import "./PageCommon.css";

const allServices = [
  {
    icon: "🏠",
    title: "House Shifting",
    path: "/services/house-shifting",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    tag: "Residential",
    desc: "Complete home relocation with packing, transport & unpacking.",
  },
  {
    icon: "🏢",
    title: "Office Shifting",
    path: "/services/office-shifting",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80",
    tag: "Commercial",
    desc: "Minimal downtime office moves handled by professionals.",
  },
  {
    icon: "🚛",
    title: "Transportation Services",
    path: "/services/transportation",
    img: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&q=80",
    tag: "Logistics",
    desc: "Pan-India GPS-tracked transportation for all cargo types.",
  },
  {
    icon: "📦",
    title: "Loading And Unloading",
    path: "/services/loading-unloading",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80",
    tag: "Labour",
    desc: "Trained labour for safe, efficient loading & unloading.",
  },
  {
    icon: "📦",
    title: "Packers And Movers",
    path: "/services/packers-movers",
    img: "https://images.unsplash.com/photo-1600518464441-9154a4dea21b?w=600&q=80",
    tag: "Full Service",
    desc: "End-to-end packing, moving and delivery — stress-free.",
  },
  {
    icon: "🚗",
    title: "Car Transportation",
    path: "/services/car-transportation",
    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80",
    tag: "Vehicle",
    desc: "Enclosed carriers with GPS tracking for your vehicle.",
  },
  {
    icon: "🏍️",
    title: "Bike Transportation",
    path: "/services/bike-transportation",
    img: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&q=80",
    tag: "Vehicle",
    desc: "Secure, scratch-free two-wheeler delivery across India.",
  },
  {
    icon: "🚛",
    title: "Transportation in Chennai",
    path: "/services/transportation-service",
    img: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=600&q=80",
    tag: "Local",
    desc: "Reliable local & outstation logistics from Chennai.",
  },
];

const Services = () => {
  const navigate = useNavigate();

  return (
    <div>
      <Hero title="Our Services" breadcrumbs={["Home", "Services"]} />

      <section className="page-section">
        <div style={{ maxWidth: 1200 }}>
          <h2 className="page-title">All Services</h2>
          <p style={{ color: "#555", fontSize: 15, marginBottom: 8 }}>
            From house shifting to vehicle transport, A1 Trans Logistic covers every
            moving need across Chennai and pan-India.
          </p>

          <div className="branches-grid" style={{ marginTop: 28 }}>
            {allServices.map((s) => (
              <div
                key={s.title}
                className="branch-card"
                onClick={() => navigate(s.path)}
                style={{ cursor: "pointer" }}
              >
                {/* Image */}
                <div className="branch-img-wrap">
                  <img
                    src={s.img}
                    alt={s.title}
                    className="branch-img"
                    onError={(e) => {
                      e.target.style.background = "#e8eef8";
                      e.target.style.display = "none";
                      e.target.parentNode.style.background = "#e8eef8";
                    }}
                  />
                  <span className="branch-area-tag">{s.tag}</span>
                  {/* Icon badge */}
                  <span
                    style={{
                      position: "absolute",
                      bottom: 10,
                      right: 12,
                      fontSize: 26,
                      filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))",
                    }}
                  >
                    {s.icon}
                  </span>
                </div>

                {/* Body */}
                <div className="branch-body">
                  <p className="branch-name">{s.title}</p>
                  <p style={{ fontSize: 13.5, color: "#666", lineHeight: 1.6, margin: "0 0 14px" }}>
                    {s.desc}
                  </p>
                  <button className="branch-map-btn">
                    View Details →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;