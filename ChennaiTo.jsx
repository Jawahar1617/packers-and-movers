// src/pages/ChennaiTo.js
import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import Hero from "../components/Hero";
import { chennaiTo } from "../data/navData";
import "./PageCommon.css";

const destImages = {
  "Chennai To Bangalore":    "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=600&q=80",
  "Chennai To Hyderabad":    "https://images.unsplash.com/photo-1581458585697-4e67c7cf9b21?w=600&q=80",
  "Chennai To Mumbai":       "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=600&q=80",
  "Chennai To Delhi":        "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=80",
  "Chennai To Pune":         "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=600&q=80",
  "Chennai To Coimbatore":   "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=600&q=80",
  "Chennai To Kochi":        "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&q=80",
  "Chennai To Madurai":      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&q=80",
  "Chennai To Trichy":       "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  "Chennai To Salem":        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80",
  "Chennai To Vijayawada":   "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=600&q=80",
  "Chennai To Vizag":        "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=600&q=80",
};
const fallbackImg = "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&q=80";

/* ── ChennaiToDetail ── */
export const ChennaiToDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const name = slug
    ? slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")
    : "";
  const displayName = name.replace("Chennai To", "Chennai to");
  const destCity = displayName.replace("Chennai to ", "");
  const img = destImages[name] || fallbackImg;

  return (
    <div>
      <Hero title={displayName} breadcrumbs={["Home", "Chennai to", displayName]} />
      <section className="page-section">
        <div style={{ maxWidth: 1100 }}>

          {/* Back */}
          <button
            onClick={() => navigate("/chennai-to")}
            style={backBtnStyle}
            onMouseEnter={e => Object.assign(e.currentTarget.style, backBtnHover)}
            onMouseLeave={e => Object.assign(e.currentTarget.style, backBtnStyle)}
          >
            ← Back to Chennai Routes
          </button>

          {/* Two-column */}
          <div style={twoColStyle} className="chennai-detail-grid">

            {/* Left – image */}
            <div style={{ position: "relative" }}>
              <div style={{ borderRadius: 12, overflow: "hidden", boxShadow: "0 8px 32px rgba(26,79,160,0.15)" }}>
                <img src={img} alt={displayName} style={{ width: "100%", height: 320, objectFit: "cover", display: "block" }} />
              </div>

              {/* Route badge */}
              <div style={routeBadgeStyle}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 18 }}>📍</span>
                  <span style={{ fontSize: 13, fontWeight: 700, fontFamily: "'Poppins',sans-serif" }}>Chennai</span>
                </div>
                <div style={{ fontSize: 18, color: "rgba(255,255,255,0.7)" }}>→</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 18 }}>🏁</span>
                  <span style={{ fontSize: 13, fontWeight: 700, fontFamily: "'Poppins',sans-serif" }}>{destCity}</span>
                </div>
              </div>

              <div style={statStripStyle}>
                {[["🚚","Door-to-Door"],["📡","GPS Tracked"],["🛡️","Insured"]].map(([ic, lbl]) => (
                  <div key={lbl} style={{ textAlign: "center", flex: 1 }}>
                    <div style={{ fontSize: 20 }}>{ic}</div>
                    <div style={{ fontSize: 12, color: "#555", marginTop: 4, fontWeight: 600 }}>{lbl}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right – content */}
            <div>
              <h2 className="page-title">🚛 {displayName} Packers and Movers</h2>
              <p>
                 Trans Logistic offers reliable and affordable {displayName} packers and movers
                services. Our experienced team ensures your household goods, vehicles, and office
                items reach their destination safely and on time.
              </p>
              <p>
                With our extensive transport network and trained professionals, your belongings are
                in safe hands throughout the journey from Chennai to {destCity}.
              </p>

              <div className="service-detail-content" style={{ marginTop: 8 }}>
                <ul>
                  {[
                    "Door-to-door packing and moving service",
                    "GPS-enabled trucks for real-time tracking",
                    "Insurance coverage for all goods",
                    "Experienced and background-verified staff",
                    "Competitive and transparent pricing",
                    "On-time delivery guarantee",
                  ].map(f => <li key={f}>{f}</li>)}
                </ul>
              </div>

              {/* Why-us box */}
              <div style={whyBoxStyle}>
                <span style={{ fontSize: 22, flexShrink: 0, marginTop: 2 }}>💡</span>
                <p style={{ fontSize: 14, color: "#444", lineHeight: 1.65, margin: 0 }}>
                  <strong>Why choose us for {displayName}?</strong> Our dedicated {displayName}{" "}
                  route team handles your move end-to-end — from packing at your Chennai address to
                  delivery at your new {destCity} home or office.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <CtaBanner route={displayName} navigate={navigate} />
        </div>
      </section>
      <ResponsiveStyle />
    </div>
  );
};

/* ── ChennaiTo list ── */
const ChennaiTo = () => {
  const navigate = useNavigate();
  const toSlug = (s) => s.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");

  return (
    <div>
      <Hero title="Chennai to Other Cities" breadcrumbs={["Home", "Chennai to"]} />
      <section className="page-section">
        <div style={{ maxWidth: 1200 }}>
          <h2 className="page-title">Chennai to Other Cities</h2>
          <p style={{ color: "#555", fontSize: 15, marginBottom: 8 }}>
            We operate dedicated Chennai-to-city routes with experienced drivers and GPS-tracked trucks.
          </p>
          <div className="branches-grid" style={{ marginTop: 28 }}>
            {chennaiTo.map((c) => (
              <div
                key={c}
                className="branch-card"
                onClick={() => navigate(`/chennai-to/${toSlug(c)}`)}
                style={{ cursor: "pointer" }}
              >
                <div className="branch-img-wrap">
                  <img
                    src={destImages[c] || fallbackImg}
                    alt={c}
                    className="branch-img"
                  />
                  <span className="branch-area-tag">Route</span>
                  <span style={{ position: "absolute", bottom: 10, right: 12, fontSize: 24, filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))" }}>
                    🚛
                  </span>
                </div>
                <div className="branch-body">
                  <p className="branch-name">{c}</p>
                  <p style={{ fontSize: 13, color: "#666", lineHeight: 1.6, margin: "0 0 14px" }}>
                    Door-to-door packers &amp; movers on this route.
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
const CtaBanner = ({ route, navigate }) => (
  <div style={{ background: "linear-gradient(135deg,#1a4fa0,#2563c7)", borderRadius: 10, padding: "28px 32px", marginTop: 40, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
    <div>
      <p style={{ color: "#fff", fontSize: 17, fontWeight: 700, fontFamily: "'Poppins',sans-serif", margin: 0 }}>
        Book your {route} move today!
      </p>
      <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 13.5, margin: "4px 0 0" }}>
        Get a free, no-obligation quote from our team.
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
const routeBadgeStyle = { position: "absolute", bottom: -18, left: 16, background: "#1a4fa0", color: "#fff", borderRadius: 10, padding: "10px 18px", display: "flex", gap: 12, alignItems: "center", boxShadow: "0 4px 18px rgba(0,0,0,0.18)" };
const statStripStyle = { display: "flex", gap: 8, background: "#f5f7fc", borderRadius: 8, padding: "14px 12px", marginTop: 32, border: "1px solid #dbe8fb" };
const whyBoxStyle = { background: "#f0f5ff", border: "1px solid #c5d8f8", borderRadius: 8, padding: "16px 20px", marginTop: 20, display: "flex", gap: 12, alignItems: "flex-start" };
const backBtnStyle = { background: "none", border: "1.5px solid #1a4fa0", color: "#1a4fa0", padding: "9px 22px", borderRadius: 6, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "'Poppins',sans-serif", marginBottom: 28, display: "inline-flex", alignItems: "center", gap: 6, transition: "background 0.2s,color 0.2s" };
const backBtnHover = { background: "#1a4fa0", color: "#fff", border: "1.5px solid #1a4fa0" };

export default ChennaiTo;