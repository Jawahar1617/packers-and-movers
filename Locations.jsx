// src/pages/Locations.js
import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import Hero from "../components/Hero";
import { locations } from "../data/navData";
import "./PageCommon.css";

/* One representative Unsplash image per Chennai area */
const locationImages = {
  "Anna Nagar":      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&q=80",
  "Adyar":           "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  "Velachery":       "https://images.unsplash.com/photo-1600518464441-9154a4dea21b?w=600&q=80",
  "Tambaram":        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80",
  "OMR":             "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=600&q=80",
  "T Nagar":         "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80",
  "Porur":           "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&q=80",
  "Perambur":        "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=80",
  "Mylapore":        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80",
  "Chromepet":       "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80",
};
const fallbackImg = "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80";

/* ── LocationDetail ── */
const LocationDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const name = slug
    ? slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")
    : "";
  const img = locationImages[name] || fallbackImg;

  return (
    <div>
      <Hero
        title={`Packers and Movers in ${name}`}
        breadcrumbs={["Home", "Locations", name]}
      />
      <section className="page-section">
        <div style={{ maxWidth: 1100 }}>

          {/* Back */}
          <button
            onClick={() => navigate("/locations")}
            style={backBtnStyle}
            onMouseEnter={e => Object.assign(e.currentTarget.style, backBtnHover)}
            onMouseLeave={e => Object.assign(e.currentTarget.style, backBtnStyle)}
          >
            ← Back to Locations
          </button>

          {/* Two-column */}
          <div style={twoColStyle} className="loc-detail-grid">

            {/* Left – image + badge */}
            <div style={{ position: "relative" }}>
              <div style={{ borderRadius: 12, overflow: "hidden", boxShadow: "0 8px 32px rgba(26,79,160,0.15)" }}>
                <img src={img} alt={name} style={{ width: "100%", height: 320, objectFit: "cover", display: "block" }} />
              </div>
              <div style={badgeStyle}>
                <span style={{ fontSize: "1.6rem" }}>📍</span>
                <div>
                  <div style={{ fontWeight: 800, fontSize: "1.1rem", fontFamily: "'Poppins',sans-serif" }}>{name}</div>
                  <div style={{ fontSize: 12, opacity: 0.85 }}>Chennai, Tamil Nadu</div>
                </div>
              </div>

              {/* Mini stat strip */}
              <div style={statStripStyle}>
                {[["🚚","Fast Pickup"],["📦","Safe Packing"],["✅","On-Time"]].map(([ic, lbl]) => (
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
                 Trans Logistic Packers and Movers in {name} offers top-notch moving services
                designed to make your relocation hassle-free. Whether you're moving your home,
                office, or vehicle, we guarantee a smooth, stress-free experience from start to finish.
              </p>
              <p>
                Our dedicated team uses high-quality packaging materials to protect your belongings
                during transport. Our advanced logistics network guarantees timely and safe delivery —
                locally within {name} or long-distance across India.
              </p>
              <p>
                At  Trans Logistic, customer satisfaction is our number one priority. Choose us for
                a smooth and cost-effective moving experience. Contact us today to get started!
              </p>

              {/* Feature list */}
              <div className="service-detail-content" style={{ marginTop: 8 }}>
                <ul>
                  {["House & office shifting","Car & bike transportation","Loading and unloading","Premium packing materials","GPS-tracked vehicles","24/7 customer support"].map(f => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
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

/* ── Locations list ── */
const Locations = () => {
  const navigate = useNavigate();
  const toSlug = (s) => s.toLowerCase().replace(/\s+/g, "-");

  return (
    <div>
      <Hero title="Locations" breadcrumbs={["Home", "Locations"]} />
      <section className="page-section">
        <div style={{ maxWidth: 1200 }}>
          <h2 className="page-title">Locations We Serve in Chennai</h2>
          <p style={{ color: "#555", fontSize: 15, marginBottom: 8 }}>
             Trans Logistic provides door-to-door moving services across all major areas of Chennai.
          </p>
          <div className="branches-grid" style={{ marginTop: 28 }}>
            {locations.map((loc) => (
              <div
                key={loc}
                className="branch-card"
                onClick={() => navigate(`/locations/${toSlug(loc)}`)}
                style={{ cursor: "pointer" }}
              >
                <div className="branch-img-wrap">
                  <img
                    src={locationImages[loc] || fallbackImg}
                    alt={loc}
                    className="branch-img"
                  />
                  <span className="branch-area-tag">Chennai</span>
                </div>
                <div className="branch-body">
                  <p className="branch-name">📍 {loc}</p>
                  <p style={{ fontSize: 13, color: "#666", lineHeight: 1.6, margin: "0 0 14px" }}>
                    Professional packers &amp; movers serving {loc} and nearby areas.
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
const backBtnStyle = { background: "none", border: "1.5px solid #1a4fa0", color: "#1a4fa0", padding: "9px 22px", borderRadius: 6, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "'Poppins',sans-serif", marginBottom: 28, display: "inline-flex", alignItems: "center", gap: 6, transition: "background 0.2s,color 0.2s" };
const backBtnHover = { background: "#1a4fa0", color: "#fff", border: "1.5px solid #1a4fa0" };

export { LocationDetail };
export default Locations;