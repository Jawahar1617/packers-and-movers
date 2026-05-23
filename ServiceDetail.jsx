// src/pages/ServiceDetail.js
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Hero from "../components/Hero";
import "./PageCommon.css";

const serviceData = {
  "house-shifting": {
    title: "House Shifting",
    icon: "🏠",
    tag: "Residential",
    desc: "Our house shifting service provides complete home relocation assistance. We take care of every detail so you can focus on settling into your new home.",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    galleryImgs: [
      "https://images.unsplash.com/photo-1600518464441-9154a4dea21b?w=400&q=80",
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&q=80",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80",
    ],
    features: [
      "Complete packing and unpacking",
      "Furniture disassembly and reassembly",
      "Safe transportation of fragile items",
      "Appliance handling and moving",
      "Floor protection during moving",
      "Post-move cleanup assistance",
    ],
    whyUs: "We use premium packing materials and trained staff to ensure zero damage during your home move.",
  },
  "office-shifting": {
    title: "Office Shifting",
    icon: "🏢",
    tag: "Commercial",
    desc: "Minimize business downtime with our professional office shifting services. We work efficiently to get your office up and running in the new location quickly.",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    galleryImgs: [
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&q=80",
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&q=80",
      "https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=400&q=80",
    ],
    features: [
      "IT equipment packing and transport",
      "Furniture and workstation moving",
      "Server room relocation",
      "Document and file handling",
      "Weekend or after-hours moving",
      "Minimal business disruption",
    ],
    whyUs: "We plan every office move around your business hours to minimise disruption and downtime.",
  },
  "transportation": {
    title: "Transportation Services",
    icon: "🚛",
    tag: "Logistics",
    desc: "Our robust transportation network covers all major cities across India. We ensure your goods are delivered safely and on time.",
    img: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80",
    galleryImgs: [
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=400&q=80",
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&q=80",
      "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=400&q=80",
    ],
    features: [
      "Pan-India transportation coverage",
      "GPS-tracked vehicles",
      "Climate-controlled trucks",
      "Express delivery options",
      "Real-time shipment tracking",
      "Insurance coverage available",
    ],
    whyUs: "Our GPS-tracked fleet ensures full visibility of your shipment from pickup to delivery.",
  },
  "loading-unloading": {
    title: "Loading And Unloading",
    icon: "📦",
    tag: "Labour",
    desc: "Our trained labour team handles loading and unloading with care and efficiency, ensuring no damage to your goods.",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
    galleryImgs: [
      "https://images.unsplash.com/photo-1553413077-190dd305871c?w=400&q=80",
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&q=80",
      "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=400&q=80",
    ],
    features: [
      "Trained and experienced labour",
      "Proper equipment usage",
      "Safe handling of heavy items",
      "Systematic packing order",
      "Quick and efficient service",
      "Available 24/7",
    ],
    whyUs: "Our labour team is trained in correct lifting techniques and equipment use to protect your goods.",
  },
  "packers-movers": {
    title: "Packers And Movers",
    icon: "📦",
    tag: "Full Service",
    desc: "Complete packers and movers service from packing to delivery. We handle everything so you have a stress-free move.",
    img: "https://images.unsplash.com/photo-1600518464441-9154a4dea21b?w=800&q=80",
    galleryImgs: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&q=80",
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&q=80",
    ],
    features: [
      "Professional packing team",
      "High-quality packing materials",
      "Safe loading and transport",
      "Timely delivery guarantee",
      "Unpacking at destination",
      "Damage-free guarantee",
    ],
    whyUs: "From bubble wrap to heavy-duty boxes — we bring all materials and handle every step end-to-end.",
  },
  "car-transportation": {
    title: "Car Transportation in Chennai",
    icon: "🚗",
    tag: "Vehicle",
    desc: "Safe and secure car transportation services across India. Your vehicle is handled with utmost care by our trained drivers.",
    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80",
    galleryImgs: [
      "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=400&q=80",
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
    ],
    features: [
      "Enclosed car carriers",
      "Door-to-door delivery",
      "GPS tracking for your car",
      "Insurance coverage",
      "Experienced drivers",
      "Pan-India network",
    ],
    whyUs: "Your car travels in enclosed carriers to protect it from weather and road debris throughout the journey.",
  },
  "bike-transportation": {
    title: "Bike Transportation in Chennai",
    icon: "🏍️",
    tag: "Vehicle",
    desc: "Reliable two-wheeler transportation services. Your bike is securely packed and transported to any location in India.",
    img: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800&q=80",
    galleryImgs: [
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
    ],
    features: [
      "Secure packing for bikes",
      "Scratch-free transport",
      "Pan-India delivery",
      "Door-to-door service",
      "Insurance available",
      "Timely delivery",
    ],
    whyUs: "We use custom foam padding and straps to keep your bike scratch-free from Chennai to anywhere in India.",
  },
  "transportation-service": {
    title: "Transportation Service in Chennai",
    icon: "🚛",
    tag: "Local",
    desc: "Professional transportation services across Chennai and beyond. We offer reliable logistics solutions for all your needs.",
    img: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=800&q=80",
    galleryImgs: [
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&q=80",
      "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=400&q=80",
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&q=80",
    ],
    features: [
      "Local and outstation transport",
      "Multiple vehicle options",
      "Competitive rates",
      "Safe and secure delivery",
      "24/7 availability",
      "Experienced drivers",
    ],
    whyUs: "With a large fleet based in Chennai, we dispatch quickly and serve both local and long-distance routes.",
  },
};

/* ── inline styles (avoids touching PageCommon.css) ── */
const styles = {
  twoCol: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 48,
    alignItems: "flex-start",
    marginTop: 32,
  },
  imgWrap: {
    position: "relative",
    borderRadius: 12,
    overflow: "hidden",
    boxShadow: "0 8px 32px rgba(26,79,160,0.16)",
  },
  mainImg: {
    width: "100%",
    height: 340,
    objectFit: "cover",
    display: "block",
  },
  tagBadge: {
    position: "absolute",
    top: 14,
    left: 14,
    background: "#1a4fa0",
    color: "#fff",
    fontSize: 12,
    fontWeight: 700,
    fontFamily: "'Poppins', sans-serif",
    padding: "4px 14px",
    borderRadius: 20,
  },
  strip: {
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: 8,
    marginTop: 8,
  },
  stripImg: {
    width: "100%",
    height: 90,
    objectFit: "cover",
    borderRadius: 8,
    display: "block",
  },
  whyBox: {
    background: "#f0f5ff",
    border: "1px solid #c5d8f8",
    borderRadius: 8,
    padding: "16px 20px",
    marginTop: 20,
    display: "flex",
    gap: 12,
    alignItems: "flex-start",
  },
  whyIcon: { fontSize: 22, flexShrink: 0, marginTop: 2 },
  whyText: { fontSize: 14, color: "#444", lineHeight: 1.65, margin: 0 },
  backBtn: {
    background: "none",
    border: "1.5px solid #1a4fa0",
    color: "#1a4fa0",
    padding: "9px 22px",
    borderRadius: 6,
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "'Poppins', sans-serif",
    marginBottom: 28,
    transition: "background 0.2s, color 0.2s",
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
  },
  ctaBanner: {
    background: "linear-gradient(135deg, #1a4fa0, #2563c7)",
    borderRadius: 10,
    padding: "28px 32px",
    marginTop: 40,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 16,
  },
  ctaText: { color: "#fff", fontSize: 17, fontWeight: 700, fontFamily: "'Poppins', sans-serif", margin: 0 },
  ctaSub: { color: "rgba(255,255,255,0.8)", fontSize: 13.5, marginTop: 4, margin: 0 },
  ctaBtn: {
    background: "#fff",
    color: "#1a4fa0",
    border: "none",
    padding: "11px 26px",
    borderRadius: 6,
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
    fontFamily: "'Poppins', sans-serif",
    flexShrink: 0,
  },
};

const ServiceDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const data = serviceData[slug] || {
    title: "Service",
    icon: "📦",
    tag: "General",
    desc: "We provide top-quality services tailored to your needs.",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
    galleryImgs: [],
    features: [],
    whyUs: "A1 Trans Logistic is committed to delivering the best service every time.",
  };

  return (
    <div>
      <Hero title={data.title} breadcrumbs={["Home", "Services", data.title]} />

      <section className="page-section">
        <div style={{ maxWidth: 1100 }}>

          {/* Back button */}
          <button
            style={styles.backBtn}
            onClick={() => navigate("/services")}
            onMouseEnter={e => { e.currentTarget.style.background = "#1a4fa0"; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = "#1a4fa0"; }}
          >
            ← Back to Services
          </button>

          {/* Two-column layout */}
          <div style={styles.twoCol} className="service-detail-grid">

            {/* LEFT — images */}
            <div>
              <div style={styles.imgWrap}>
                <img src={data.img} alt={data.title} style={styles.mainImg} />
                <span style={styles.tagBadge}>{data.tag}</span>
              </div>
              {data.galleryImgs?.length > 0 && (
                <div style={styles.strip}>
                  {data.galleryImgs.map((src, i) => (
                    <img key={i} src={src} alt={`${data.title} ${i + 1}`} style={styles.stripImg} />
                  ))}
                </div>
              )}
            </div>

            {/* RIGHT — content */}
            <div>
              <h2 className="page-title">
                {data.icon} {data.title}
              </h2>

              <div className="service-detail-content">
                <p>{data.desc}</p>
                <p>
                   Trans Logistic has years of experience providing{" "}
                  {data.title.toLowerCase()} services in Chennai. Our dedicated
                  team ensures every move is handled professionally and your
                  belongings are delivered safely.
                </p>

                <h3 style={{ color: "#1a4fa0", marginTop: 24, marginBottom: 4, fontFamily: "'Poppins', sans-serif" }}>
                  What We Offer
                </h3>
                <ul>
                  {data.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>

              {/* Why us box */}
              <div style={styles.whyBox}>
                <span style={styles.whyIcon}>💡</span>
                <p style={styles.whyText}><strong>Why choose us?</strong> {data.whyUs}</p>
              </div>
            </div>
          </div>

          {/* CTA Banner */}
          <div style={styles.ctaBanner}>
            <div>
              <p style={styles.ctaText}>Ready to book {data.title}?</p>
              <p style={styles.ctaSub}>Get a free quote from our team today — no obligations.</p>
            </div>
            <button style={styles.ctaBtn} onClick={() => navigate("/contact")}>
              Get Free Quote
            </button>
          </div>
        </div>
      </section>

      {/* Responsive override */}
      <style>{`
        @media (max-width: 860px) {
          .service-detail-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ServiceDetail;