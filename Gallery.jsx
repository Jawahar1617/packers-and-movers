// src/pages/Gallery.js
import React, { useState } from "react";
import Hero from "../components/Hero";
import "./PageCommon.css";

const galleryItems = [
  {
    label: "House Shifting",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  },
  {
    label: "Loading",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
  },
  {
    label: "Packing",
    img: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=600&q=80",
  },
  {
    label: "Office Move",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80",
  },
  {
    label: "Car Transport",
    img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&q=80",
  },
  {
    label: "Bike Transport",
    img: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=600&q=80",
  },
  {
    label: "Unloading",
    img: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&q=80",
  },
  {
    label: "Assembly",
    img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=80",
  },
];

const Gallery = () => {
  const [lightbox, setLightbox] = useState(null);

  const openLightbox = (i) => setLightbox(i);
  const closeLightbox = () => setLightbox(null);
  const prev = () => setLightbox((lightbox - 1 + galleryItems.length) % galleryItems.length);
  const next = () => setLightbox((lightbox + 1) % galleryItems.length);

  return (
    <div>
      <Hero title="Gallery" breadcrumbs={["Home", "Gallery"]} />

      <section className="page-section">
        <h2 className="page-title">Our Work Gallery</h2>
        <p style={{ color: "#555", fontSize: 15, marginBottom: 8 }}>
          A glimpse of our professional moving and packing services across Chennai.
          Click any image to view full size.
        </p>

        <div className="gallery-grid">
          {galleryItems.map((g, i) => (
            <div
              key={g.label}
              className="gallery-item"
              onClick={() => openLightbox(i)}
              title={g.label}
            >
              <img src={g.img} alt={g.label} className="gallery-img" />
              <div className="gallery-overlay">
                <span className="gallery-label">{g.label}</span>
                <span className="gallery-zoom">🔍 View</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="lightbox-backdrop" onClick={closeLightbox}>
          <div className="lightbox-box" onClick={(e) => e.stopPropagation()}>
            <button className="lb-close" onClick={closeLightbox}>✕</button>
            <button className="lb-arrow lb-prev" onClick={prev}>&#8249;</button>
            <img
              src={galleryItems[lightbox].img.replace("w=600", "w=1000")}
              alt={galleryItems[lightbox].label}
              className="lb-img"
            />
            <button className="lb-arrow lb-next" onClick={next}>&#8250;</button>
            <div className="lb-label">{galleryItems[lightbox].label}</div>
            <div className="lb-counter">{lightbox + 1} / {galleryItems.length}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;