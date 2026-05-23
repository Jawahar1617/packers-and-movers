// src/pages/OtherLocation.js
import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import Hero from "../components/Hero";
import { otherLocations } from "../data/navData";
import "./PageCommon.css";

/* City images */
const cityImages = {
  "Bangalore":    "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=600&q=80",
  "Hyderabad":    "https://images.unsplash.com/photo-1581458585697-4e67c7cf9b21?w=600&q=80",
  "Mumbai":       "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=600&q=80",
  "Delhi":        "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=80",
  "Pune":         "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=600&q=80",
  "Coimbatore":   "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=600&q=80",
  "Kochi":        "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&q=80",
  "Madurai":      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&q=80",
  "Trichy":       "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  "Salem":        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80",
};
const fallbackImg = "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&q=80";

/* ── OtherLocationDetail ── */
export const OtherLocationDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const name = slug
    ? slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")
    : "";
  const img = cityImages[name] || fallbackImg;

  return (
    <div>
      <Hero
        title={`Packers and Movers in ${name}`}
        breadcrumbs={["Home", "Other Location", name]}
      />
      <section className="page-section">
        <div style={{ maxWidth: 1100 }}>

          {/* Back */}
          <button
            onClick={() => navigate("/other-location")}
            style={backBtnStyle}
            onMouseEnter={e => Object.assign(e.currentTarget.style, backBtnHover)}
            onMouseLeave={e => Object.assign(e.currentTarget.style, backBtnStyle)}
          >
            ← Back to Other Locations
          </button>

          {/* Two-column */}
          <div style={twoColStyle} className="otherloc-detail-grid">

            {/* Left – image */}
            <div style={{ position: "relative" }}>
              <div style={{ borderRadius: 12, overflow: "hidden", boxShadow: "0 8px 32px rgba(26,79,160,0.15)" }}>
                <img src={img} alt={name} style={{ width: "100%", height: 320, objectFit: "cover", display: "block" }} />
              </div>
              <div style={badgeStyle}>
                <span style={{ fontSize: "1.6rem" }}>📍</span>
                <div>
                  <div style={{ fontWeight: 800, fontSize: "1.1rem", fontFamily: "'Poppins',sans-serif" }}>{name}</div>
                  <div style={{ fontSize: 12, opacity: 0.85 }}>India</div>
                </div>
              </div>

              <div style={statStripStyle}>
                {[["🚚","Pan-India"],["📦","Safe Packing"],["✅","On-Time"]].map(([ic, lbl]) => (
                  <div key={lbl} style={{ textAlign: "center", flex: 1 }}>
                    <div style={{ fontSize: 20 }}>{ic}</div>
                    <div style={{ fontSize: 12, color: "#555", marginTop: 4, fontWeight: 600 }}>{lbl}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right – content */}
            <div>
              <h2 className="page-title">Packers and Movers in {name}</h2>
              <p>
                 Trans Logistic Packers and Movers in {name} provides reliable, affordable, and
                professional relocation services. Our team is dedicated to making your move smooth
                and stress-free.
              </p>
              <p>
                We offer house shifting, office shifting, car and bike transportation, and full
                packing and unpacking services in and around {name}.
              </p>

              <div className="service-detail-content" style={{ marginTop: 8 }}>
                <ul>
                  {["House & office shifting","Car & bike transportation","Loading and unloading","Premium packing materials","GPS-tracked vehicles","24/7 customer support"].map(f => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>

              {/* Why-us box */}
              <div style={whyBoxStyle}>
                <span style={{ fontSize: 22, flexShrink: 0, marginTop: 2 }}>💡</span>
                <p style={{ fontSize: 14, color: "#444", lineHeight: 1.65, margin: 0 }}>
                  <strong>Why choose  Trans Logistic?</strong> With years of experience and a
                  pan-India network, we ensure your belongings reach {name} safely, on time, and
                  within budget.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <CtaBanner city={name} navigate={navigate} />
        </div>
      </section>
      <ResponsiveStyle />
    </div>
  );
};

/* ── OtherLocation list ── */
const OtherLocation = () => {
  const navigate = useNavigate();
  const toSlug = (s) => s.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");

  return (
    <div>
      <Hero title="Other Locations" breadcrumbs={["Home", "Other Location"]} />
      <section className="page-section">
        <div style={{ maxWidth: 1200 }}>
          <h2 className="page-title">Other Locations We Serve</h2>
          <p style={{ color: "#555", fontSize: 15, marginBottom: 8 }}>
             Trans Logistic connects Chennai to major cities across India with reliable, end-to-end moving services.
          </p>
          <div className="branches-grid" style={{ marginTop: 28 }}>
            {otherLocations.map((loc) => (
              <div
                key={loc}
                className="branch-card"
                onClick={() => navigate(`/other-location/${toSlug(loc)}`)}
                style={{ cursor: "pointer" }}
              >
                <div className="branch-img-wrap">
                  <img
                    src={cityImages[loc] || fallbackImg}
                    alt={loc}
                    className="branch-img"
                  />
                  <span className="branch-area-tag">Pan-India</span>
                </div>
                <div className="branch-body">
                  <p className="branch-name">📍 {loc}</p>
                  <p style={{ fontSize: 13, color: "#666", lineHeight: 1.6, margin: "0 0 14px" }}>
                    Reliable packers &amp; movers services in and around {loc}.
                  </p>
                  <button className="branch-map-btn">View Details →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ── Shared helpers ── */
const CtaBanner = ({ city, navigate }) => (
  <div style={{ background: "linear-gradient(135deg,#1a4fa0,#2563c7)", borderRadius: 10, padding: "28px 32px", marginTop: 40, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
    <div>
      <p style={{ color: "#fff", fontSize: 17, fontWeight: 700, fontFamily: "'Poppins',sans-serif", margin: 0 }}>
        Need movers in {city}?
      </p>
      <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 13.5, margin: "4px 0 0" }}>
        Get a free, no-obligation quote from our team today.
      </p>
    </div>
    <button
      style={{ background: "#fff", color: "#1a4fa0", border: "none", padding: "11px 26px", borderRadius: 6, fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "'Poppins',sans-serif" }}
      onClick={() => navigate("/contact")}
    >
      Get Free Quote
    </button>
  </div>
);

const ResponsiveStyle = () => (
  <style>{`
    @media (max-width: 860px) {
      .loc-detail-grid, .otherloc-detail-grid, .chennai-detail-grid { grid-template-columns: 1fr !important; }
    }
  `}</style>
);

const twoColStyle = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "flex-start", marginTop: 32 };
const badgeStyle = { position: "absolute", bottom: -18, left: 16, background: "#1a4fa0", color: "#fff", borderRadius: 10, padding: "10px 18px", display: "flex", gap: 10, alignItems: "center", boxShadow: "0 4px 18px rgba(0,0,0,0.18)" };
const statStripStyle = { display: "flex", gap: 8, background: "#f5f7fc", borderRadius: 8, padding: "14px 12px", marginTop: 32, border: "1px solid #dbe8fb" };
const whyBoxStyle = { background: "#f0f5ff", border: "1px solid #c5d8f8", borderRadius: 8, padding: "16px 20px", marginTop: 20, display: "flex", gap: 12, alignItems: "flex-start" };
const backBtnStyle = { background: "none", border: "1.5px solid #1a4fa0", color: "#1a4fa0", padding: "9px 22px", borderRadius: 6, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "'Poppins',sans-serif", marginBottom: 28, display: "inline-flex", alignItems: "center", gap: 6, transition: "background 0.2s,color 0.2s" };
const backBtnHover = { background: "#1a4fa0", color: "#fff", border: "1.5px solid #1a4fa0" };

export default OtherLocation;