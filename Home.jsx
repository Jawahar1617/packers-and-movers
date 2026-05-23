// src/pages/Home.js
import React, { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const slides = [
  { img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=80", heading: "Packers & Movers in Chennai", sub: "Safe, reliable & affordable home and office relocation across India.", btn: "Get Free Quote", path: "/contact" },
  { img: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1400&q=80", heading: "Pan-India Transportation", sub: "GPS-tracked fleet for timely delivery of your goods — anywhere in India.", btn: "Our Services", path: "/services" },
  { img: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=1400&q=80", heading: "Professional Packing Services", sub: "Premium materials, trained staff and zero-damage guarantee on every move.", btn: "Know More", path: "/about" },
  { img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1400&q=80", heading: "Car & Bike Transportation", sub: "Door-to-door vehicle transport with enclosed carriers and full insurance.", btn: "View Details", path: "/services/car-transportation" },
  { img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1400&q=80", heading: "Office Shifting Experts", sub: "Relocate your office with zero downtime — weekend and after-hours moves available.", btn: "Get a Quote", path: "/contact" },
];

const services = [
  { icon: "🏠", title: "House Shifting",    desc: "Safe and secure home relocation services.",          path: "/services/house-shifting",    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80" },
  { icon: "🏢", title: "Office Shifting",   desc: "Professional office moving with zero downtime.",     path: "/services/office-shifting",   img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=80" },
  { icon: "🚛", title: "Transportation",    desc: "Wide network for local and long distance transport.", path: "/services/transportation",     img: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&q=80" },
  { icon: "📦", title: "Loading & Unloading", desc: "Trained staff for careful loading and unloading.", path: "/services/loading-unloading",  img: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=400&q=80" },
  { icon: "🚗", title: "Car Transport",     desc: "Safe car carrier services across India.",            path: "/services/car-transportation", img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&q=80" },
  { icon: "🏍️", title: "Bike Transport",   desc: "Two-wheeler transport with full safety.",            path: "/services/bike-transportation",img: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=400&q=80" },
];

const whyUs = [
  { icon: "⭐", label: "Trusted Service" }, { icon: "💰", label: "Affordable Rates" },
  { icon: "🔒", label: "Safe Packaging" },  { icon: "⏱️", label: "On-Time Delivery" },
  { icon: "📋", label: "Licensed & Insured" }, { icon: "💳", label: "Easy Payments" },
];

const stats = [
  { value: "10,000+", label: "Happy Customers" }, { value: "12+", label: "Years Experience" },
  { value: "50+", label: "Cities Covered" },       { value: "4.9 ★", label: "Average Rating" },
];

const HeroSlider = () => {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);
  const timerRef = useRef(null);

  const goTo = useCallback((idx) => {
    setFading(true);
    setTimeout(() => { setCurrent(idx); setFading(false); }, 400);
  }, []);

  const next = useCallback(() => goTo((current + 1) % slides.length), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + slides.length) % slides.length), [current, goTo]);

  const resetTimer = (fn) => { clearInterval(timerRef.current); fn(); timerRef.current = setInterval(next, 5000); };

  useEffect(() => {
    timerRef.current = setInterval(next, 5000);
    return () => clearInterval(timerRef.current);
  }, [next]);

  const slide = slides[current];

  return (
    <div className="hero-slider">
      {slides.map((s, i) => (
        <div key={i} className={"slider-bg" + (i === current ? " slider-bg--active" : "")} style={{ backgroundImage: `url(${s.img})` }} />
      ))}
      <div className="slider-overlay" />
      <div className={"slider-content" + (fading ? " slider-content--fade" : "")}>
        <div className="slider-breadcrumb">Home &nbsp;›&nbsp; {slide.heading}</div>
        <h1 className="slider-heading">{slide.heading}</h1>
        <p className="slider-sub">{slide.sub}</p>
        <div className="slider-btns">
          <button className="slider-btn slider-btn--primary" onClick={() => navigate(slide.path)}>{slide.btn}</button>
          <button className="slider-btn slider-btn--outline" onClick={() => navigate("/contact")}>📞 Call Now</button>
        </div>
      </div>
      <button className="slider-arrow slider-arrow--prev" onClick={() => resetTimer(prev)}>&#8249;</button>
      <button className="slider-arrow slider-arrow--next" onClick={() => resetTimer(next)}>&#8250;</button>
      <div className="slider-dots">
        {slides.map((_, i) => (
          <button key={i} className={"slider-dot" + (i === current ? " slider-dot--active" : "")} onClick={() => resetTimer(() => goTo(i))} />
        ))}
      </div>
      <div className="slider-counter">{current + 1} / {slides.length}</div>
    </div>
  );
};

const Home = () => {
  const navigate = useNavigate();
  return (
    <div>
      <HeroSlider />

      <section className="section intro-section">
        <div className="container intro-grid">
          <div className="intro-text">
            <h2 className="section-title text-left">Welcome to Trans Logistic</h2>
            <p className="section-desc text-left">
              Trans Logistic Packers and Movers in Chennai offers top-notch moving services designed
              to make your relocation hassle-free. Whether you're moving your home, office or vehicle,
              we guarantee a smooth, stress-free experience from start to finish. Our dedicated team uses
              high quality packaging materials to protect your belongings during transport. And our advanced
              logistics network guarantees timely and safe delivery. We specialize in local and long distance
              moving — tailored to your needs and budget. Customer satisfaction is our number one priority.
            </p>
            <button className="btn-more btn-more--lg" onClick={() => navigate("/contact")}>Get Free Quote</button>
          </div>
          <div className="intro-img-wrap">
            <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80" alt="Professional movers" className="intro-img" />
            <div className="intro-img-badge"><span className="badge-num">12+</span><span className="badge-txt">Years of Trust</span></div>
          </div>
        </div>
      </section>

      <div className="stats-bar">
        {stats.map((s) => (
          <div key={s.label} className="stat-item">
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      <section className="section section--gray">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <div className="services-grid">
            {services.map((s) => (
              <div key={s.title} className="service-card" onClick={() => navigate(s.path)}>
                <div className="service-img-wrap">
                  <img src={s.img} alt={s.title} className="service-img" />
                  <div className="service-img-overlay"><span className="service-icon-overlay">{s.icon}</span></div>
                </div>
                <div className="service-body">
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <button className="btn-more">Know More →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section why-section">
        <div className="container">
          <div className="why-grid-wrap">
            <div className="why-img-col">
              <img src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=700&q=80" alt="Truck" className="why-img" />
              <img src="https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=700&q=80" alt="Boxes" className="why-img why-img--bottom" />
            </div>
            <div className="why-content">
              <h2 className="section-title text-left">Why Choose Us?</h2>
              <p className="section-desc text-left" style={{ marginBottom: "28px" }}>
                With over a decade of experience, we bring reliability, safety and professionalism to every move.
              </p>
              <div className="why-grid">
                {whyUs.map((w) => (
                  <div key={w.label} className="why-card">
                    <span className="why-icon">{w.icon}</span>
                    <span className="why-label">{w.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="img-strip">
        {[
          { src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&q=80", label: "Happy Families" },
          { src: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=500&q=80", label: "Our Fleet" },
          { src: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=500&q=80", label: "Safe Packing" },
          { src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&q=80", label: "Office Moves" },
        ].map(({ src, label }) => (
          <div key={label} className="img-strip-item">
            <img src={src} alt={label} />
            <div className="img-strip-label">{label}</div>
          </div>
        ))}
      </div>

      <section className="cta-section">
        <div className="container cta-inner">
          <div>
            <h2>Ready to Move? Contact Us Today!</h2>
            <p>Get a free quote and start your hassle-free relocation journey.</p>
          </div>
          <button className="btn-cta" onClick={() => navigate("/contact")}>Get Free Quote</button>
        </div>
      </section>
    </div>
  );
};

export default Home;