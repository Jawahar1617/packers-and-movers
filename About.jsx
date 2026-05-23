// src/pages/About.js
import React from "react";
import Hero from "../components/Hero";
import "./PageCommon.css";

const values = [
  { icon: "🛡️", title: "Safe & Secure", desc: "We use premium packing materials and trained staff to ensure zero damage during transit." },
  { icon: "⏱️", title: "On-Time Delivery", desc: "We respect your time. Every move is planned meticulously to meet the promised schedule." },
  { icon: "💰", title: "Affordable Pricing", desc: "Transparent quotes with no hidden charges. Best value for professional moving services." },
  { icon: "🤝", title: "Customer First", desc: "From first call to final delivery, we are with you every step of the way." },
];

const team = [
  { name: "Ramesh Kumar", role: "Founder & CEO", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80" },
  { name: "Priya Suresh", role: "Operations Manager", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80" },
  { name: "Arun Babu", role: "Logistics Head", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&q=80" },
];

const About = () => (
  <div>
    <Hero title="About Us" breadcrumbs={["Home", "About"]} />

    {/* ── Intro with side image ── */}
    <section className="page-section">
      <div className="about-intro-grid">
        <div className="about-intro-text">
          <h2 className="page-title">About  Trans Logistic</h2>
          <p>
             Trans Logistic is a leading packers and movers company in Chennai with years of experience
            in the relocation industry. We have built our reputation on reliability, professionalism, and
            customer satisfaction.
          </p>
          <p>
            Our team of trained professionals handles every aspect of your move — from packing and loading
            to transportation and unloading — with utmost care and efficiency. We use premium quality packing
            materials to ensure your belongings reach their destination safely.
          </p>
          <p>
            Whether you are relocating within Chennai or moving across India, we offer customised solutions
            for homes, offices, and vehicles — always at transparent, affordable prices.
          </p>

          <div className="about-stats">
            <div className="stat-box"><span className="stat-num">10+</span><span className="stat-label">Years Experience</span></div>
            <div className="stat-box"><span className="stat-num">5000+</span><span className="stat-label">Happy Customers</span></div>
            <div className="stat-box"><span className="stat-num">50+</span><span className="stat-label">Cities Covered</span></div>
            <div className="stat-box"><span className="stat-num">24/7</span><span className="stat-label">Support</span></div>
          </div>
        </div>

        <div className="about-img-col">
          <img
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80"
            alt="Professional movers packing household items"
            className="about-main-img"
          />
          <div className="about-img-badge">
            <span className="about-badge-num">5000+</span>
            <span className="about-badge-txt">Successful Moves</span>
          </div>
        </div>
      </div>
    </section>

    {/* ── Story image strip ── */}
    <div className="about-strip">
      <img src="https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=500&q=80" alt="Packing boxes" />
      <img src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=500&q=80" alt="Transport truck" />
      <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&q=80" alt="New home delivery" />
    </div>

    {/* ── Our Values ── */}
    <section className="page-section about-values-section">
      <h2 className="page-title" style={{ textAlign: "center", borderLeft: "none", paddingLeft: 0 }}>
        Our Core Values
      </h2>
      <div className="about-values-grid">
        {values.map((v) => (
          <div key={v.title} className="about-value-card">
            <span className="about-value-icon">{v.icon}</span>
            <h4>{v.title}</h4>
            <p>{v.desc}</p>
          </div>
        ))}
      </div>
    </section>

    {/* ── Why Trust Us ── */}
    <section className="about-trust-section">
      <div className="about-trust-inner">
        <div className="about-trust-imgs">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80"
            alt="Office relocation"
            className="about-trust-img about-trust-img--top"
          />
          <img
            src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=80"
            alt="Home assembly service"
            className="about-trust-img about-trust-img--bottom"
          />
        </div>
        <div className="about-trust-text">
          <h2 className="page-title">Why Thousands Trust Us</h2>
          <p>
            Since our founding, we have been committed to raising the bar for moving services in Chennai.
            Our ISO-certified processes, background-verified crew, and GPS-tracked fleet give our customers
            complete peace of mind throughout every move.
          </p>
          <ul className="about-trust-list">
            {[
              "Background-verified, trained moving crew",
              "GPS-tracked vehicles for real-time updates",
              "Full transit insurance coverage",
              "Eco-friendly packing materials",
              "Dedicated relationship manager per move",
              "Post-move support and follow-up",
            ].map((item) => (
              <li key={item}>✔ {item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    {/* ── Team ── */}
    <section className="page-section">
      <h2 className="page-title" style={{ textAlign: "center", borderLeft: "none", paddingLeft: 0 }}>
        Meet Our Team
      </h2>
      <div className="about-team-grid">
        {team.map((m) => (
          <div key={m.name} className="about-team-card">
            <img src={m.img} alt={m.name} className="about-team-img" />
            <div className="about-team-info">
              <h4>{m.name}</h4>
              <span>{m.role}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

export default About;