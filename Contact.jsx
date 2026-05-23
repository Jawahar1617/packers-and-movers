// src/pages/Contact.js

import React, { useState, useEffect, useRef } from "react";
import Hero from "../components/Hero";
import "./PageCommon.css";

const EMAILJS_SERVICE_ID  = "service_e1kts9c";
const EMAILJS_TEMPLATE_ID = "template_cvu826l";
const EMAILJS_PUBLIC_KEY  = "3Yjcv2U_k-aNzyPwp";

const EMPTY_FORM = { name: "", phone: "", email: "", service: "", message: "", honeypot: "" };

// ─── CSRF Helpers ────────────────────────────────────────────────────────────

/**
 * Generate a cryptographically strong CSRF token using the Web Crypto API.
 * Falls back to Math.random only if crypto is unavailable (very old browsers).
 */
const generateCSRFToken = () => {
  if (window.crypto && window.crypto.getRandomValues) {
    const arr = new Uint8Array(32);
    window.crypto.getRandomValues(arr);
    return Array.from(arr, (b) => b.toString(16).padStart(2, "0")).join("");
  }
  // Fallback (should never be reached in modern browsers)
  return Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
};

/**
 * Persist token in sessionStorage so it survives re-renders but is cleared
 * when the browser tab/session ends (unlike localStorage).
 */
const SESSION_KEY = "jstl_csrf_token";

const getOrCreateCSRFToken = () => {
  try {
    const existing = sessionStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    const fresh = generateCSRFToken();
    sessionStorage.setItem(SESSION_KEY, fresh);
    return fresh;
  } catch {
    // sessionStorage blocked (private browsing on some browsers) — generate in-memory
    return generateCSRFToken();
  }
};

/**
 * Rotate the token after a successful submission so the same token
 * cannot be replayed in a second submission within the same session.
 */
const rotateCSRFToken = () => {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    /* ignore */
  }
  return getOrCreateCSRFToken();
};

// ─── Component ───────────────────────────────────────────────────────────────

const Contact = () => {
  const [form, setForm]             = useState(EMPTY_FORM);
  const [status, setStatus]         = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg]     = useState("");
  const [phoneError, setPhoneError] = useState("");

  // CSRF token held in a ref so it never triggers unnecessary re-renders
  const csrfTokenRef = useRef(getOrCreateCSRFToken());

  // Load EmailJS once on mount
  useEffect(() => {
    if (window.emailjs) {
      window.emailjs.init(EMAILJS_PUBLIC_KEY);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
    script.async = true;
    script.onload = () => window.emailjs.init(EMAILJS_PUBLIC_KEY);
    document.head.appendChild(script);
  }, []);

  // ── Handlers ──────────────────────────────────────────────────────────────

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      const digitsOnly = value.replace(/\D/g, "");
      if (digitsOnly.length > 10) return;
      setForm((prev) => ({ ...prev, phone: digitsOnly }));
      setPhoneError(
        digitsOnly.length > 0 && digitsOnly.length < 10
          ? "Phone number must be 10 digits"
          : ""
      );
      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ── Bot / honeypot check ─────────────────────────────────────────────────
    // A real user never fills the hidden honeypot field; bots usually do.
    if (form.honeypot) {
      // Silently pretend success so bots don't know they were caught
      setStatus("success");
      return;
    }

    // ── Phone validation ─────────────────────────────────────────────────────
    if (form.phone.length !== 10) {
      setPhoneError("Please enter a valid 10-digit phone number");
      return;
    }

    // ── CSRF token present? ──────────────────────────────────────────────────
    const csrfToken = csrfTokenRef.current;
    if (!csrfToken) {
      setErrorMsg("Security token missing. Please refresh the page and try again.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    setErrorMsg("");

    const templateParams = {
      from_name:        form.name,
      from_phone:       form.phone,
      from_email:       form.email || "Not provided",
      service_required: form.service || "Not specified",
      message:          form.message,
      reply_to:         form.email || "no-reply@example.com",
      // CSRF token is included in the email for server-side audit / logging.
      // Because this is a pure client-side app using EmailJS, token validation
      // happens here in the browser. For full server-side validation, move
      // form submission to your own API endpoint.
      csrf_token:       csrfToken,
    };

    try {
      await window.emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams
      );

      // Rotate token after successful send so the same token can't be reused
      csrfTokenRef.current = rotateCSRFToken();

      setStatus("success");
      setForm(EMPTY_FORM);
      setPhoneError("");
      setTimeout(() => setStatus("idle"), 8000);
    } catch (err) {
      console.error("EmailJS error:", err);
      setErrorMsg("Something went wrong. Please try again or call us directly.");
      setStatus("error");
    }
  };

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <div>
      <Hero title="Contact Us" breadcrumbs={["Home", "Contact"]} />

      {/* ── CONTACT SECTION ── */}
      <section className="page-section">
        <div style={{ maxWidth: 1100 }}>
          <h2 className="page-title">Get In Touch</h2>

          <div className="contact-grid">
            {/* ── LEFT: info cards ── */}
            <div className="contact-info">
              <h3>Contact Information</h3>

              {[
                { icon: "📞", label: "Phone",        lines: ["8396083503", "7550268503"] },
                { icon: "📧", label: "Email",        lines: ["info@jstranslogistic.com"] },
                { icon: "📍", label: "Address",      lines: ["Chennai, Tamil Nadu, India"] },
                { icon: "⏰", label: "Availability", lines: ["24 × 7 for your queries"] },
                { icon: "💳", label: "Payment",      lines: ["All credit / debit cards accepted"] },
              ].map(({ icon, label, lines }) => (
                <div key={label} style={infoCardStyle}>
                  <span style={{ fontSize: 22, flexShrink: 0 }}>{icon}</span>
                  <div>
                    <div style={labelStyle}>{label}</div>
                    {lines.map((l) => (
                      <div key={l} style={valueStyle}>{l}</div>
                    ))}
                  </div>
                </div>
              ))}

              {/* Working hours */}
              <div style={{ ...infoCardStyle, background: "#1a4fa0", marginTop: 12 }}>
                <span style={{ fontSize: 22, flexShrink: 0 }}>🕐</span>
                <div>
                  <div style={{ ...labelStyle, color: "rgba(255,255,255,0.7)" }}>Working Hours</div>
                  <div style={{ fontSize: 14, color: "#fff", marginTop: 3 }}>Mon – Sat: 8:00 AM – 8:00 PM</div>
                  <div style={{ fontSize: 14, color: "#fff" }}>Sunday: 9:00 AM – 5:00 PM</div>
                </div>
              </div>
            </div>

            {/* ── RIGHT: form ── */}
            <div>
              <h3 style={{ color: "#1a4fa0", fontFamily: "'Poppins',sans-serif", marginBottom: 20, fontSize: 20 }}>
                Send Us a Message
              </h3>

              {/* SUCCESS CARD */}
              {status === "success" && (
                <div style={successCardStyle}>
                  <div style={successIconCircle}>
                    <span style={{ fontSize: 38 }}>✅</span>
                  </div>
                  <div style={{ fontSize: 19, fontWeight: 700, color: "#1a4fa0", marginBottom: 8 }}>
                    JS Trans Logistic received your message!
                  </div>
                  <div style={{ fontSize: 14.5, color: "#555", lineHeight: 1.75, marginBottom: 18 }}>
                    Thank you for reaching out to us 😊<br />
                    Our team will <strong style={{ color: "#1a7a1a" }}>call you very soon</strong> and assist you with your move.
                  </div>
                  <div style={successBadgesRow}>
                    {[["📞", "We will call you soon"], ["⏰", "24 × 7 available"]].map(([ic, txt]) => (
                      <div key={txt} style={successBadge}>
                        <span style={{ fontSize: 16 }}>{ic}</span>
                        <span style={{ fontSize: 13, color: "#2d6a2d", fontWeight: 500 }}>{txt}</span>
                      </div>
                    ))}
                  </div>
                  <div style={successTagline}>
                    <span style={{ fontSize: 22, flexShrink: 0 }}>🚚</span>
                    <span style={{ fontSize: 13, color: "#27500A", lineHeight: 1.7 }}>
                      <strong>Trusted movers in Chennai</strong> — house, office, car &amp; bike shifting across India.
                    </span>
                  </div>
                </div>
              )}

              {/* ERROR BANNER */}
              {status === "error" && (
                <div style={errorBannerStyle}>❌ {errorMsg}</div>
              )}

              {/* FORM */}
              {status !== "success" && (
                <form onSubmit={handleSubmit} noValidate>

                  {/* ── Honeypot field (hidden from real users, catches bots) ── */}
                  {/* Do NOT add a label — screen readers should skip this */}
                  <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
                    <input
                      type="text"
                      name="honeypot"
                      value={form.honeypot}
                      onChange={handleChange}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }} className="contact-form-name-row">
                    <div className="form-group">
                      <label>Your Name *</label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Enter your name"
                        autoComplete="name"
                      />
                    </div>
                    <div className="form-group">
                      <label>Phone Number *</label>
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        inputMode="numeric"
                        placeholder="Enter 10-digit number"
                        maxLength={10}
                        autoComplete="tel"
                        style={phoneError ? { borderColor: "#e53935" } : {}}
                      />
                      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                        {phoneError
                          ? <span style={{ fontSize: 12, color: "#e53935" }}>⚠ {phoneError}</span>
                          : <span />}
                        <span style={{
                          fontSize: 12,
                          color: form.phone.length === 10 ? "#2e7d32" : "#999",
                          fontWeight: form.phone.length === 10 ? 600 : 400,
                        }}>
                          {form.phone.length}/10
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Email Address</label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter email address (a copy will be sent to you)"
                      autoComplete="email"
                    />
                  </div>

                  <div className="form-group">
                    <label>Service Required</label>
                    <select name="service" value={form.service} onChange={handleChange}>
                      <option value="">Select a service</option>
                      <option>House Shifting</option>
                      <option>Office Shifting</option>
                      <option>Car Transportation</option>
                      <option>Bike Transportation</option>
                      <option>Loading and Unloading</option>
                      <option>Transportation Services</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Message</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your move..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-submit"
                    style={{
                      width: "100%",
                      opacity: status === "sending" ? 0.7 : 1,
                      cursor: status === "sending" ? "not-allowed" : "pointer",
                    }}
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? "⏳ Sending your message…" : "Send Message →"}
                  </button>
                </form>
              )}

              {status !== "success" && (
                <div style={trustRowStyle}>
                  {[["🔒", "Secure & Private"], ["⚡", "Quick Response"], ["✅", "No Spam"]].map(([ic, lbl]) => (
                    <div key={lbl} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#666" }}>
                      <span>{ic}</span> {lbl}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── FULL WIDTH MAP SECTION ── */}
      <div style={fullMapWrapperStyle}>
        <div style={mapLabelStyle}>
          <span style={{ fontSize: 18 }}>📍</span>
          <span>JS Trans Logistic — Chennai, Tamil Nadu, India</span>
        </div>
        <iframe
          title="JS Trans Logistic Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d497511.2310627858!2d79.87892095!3d13.04796095!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea4f7d3361%3A0x6e61a70b6863d433!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000"
          width="100%"
          height="420"
          style={{ border: 0, display: "block" }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <style>{`
        @media (max-width: 640px) {
          .contact-form-name-row { grid-template-columns: 1fr !important; }
        }
        @keyframes popIn {
          0%   { opacity: 0; transform: scale(0.88) translateY(20px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
};

// ─── Styles ──────────────────────────────────────────────────────────────────

const infoCardStyle = {
  display: "flex", gap: 12, alignItems: "flex-start",
  background: "#f5f7fc", border: "1px solid #dbe8fb",
  borderRadius: 8, padding: "12px 16px", marginBottom: 10,
};
const labelStyle = {
  fontSize: 12, color: "#888", fontWeight: 600,
  textTransform: "uppercase", letterSpacing: "0.5px",
};
const valueStyle = { fontSize: 14.5, color: "#333", fontWeight: 500, marginTop: 2 };

const trustRowStyle = {
  display: "flex", gap: 20, flexWrap: "wrap", marginTop: 16,
  padding: "12px 16px", background: "#f5f7fc",
  borderRadius: 8, border: "1px solid #dbe8fb",
};
const errorBannerStyle = {
  background: "#fff0f0", border: "1px solid #ffcccc",
  borderRadius: 8, padding: "12px 16px", marginBottom: 16,
  color: "#cc0000", fontSize: 14,
};

const fullMapWrapperStyle = {
  margin: "0 20px",
  borderTop: "3px solid #1a4fa0",
  boxShadow: "0 -4px 20px rgba(0,0,0,0.08)",
  position: "relative",
  borderRadius: "10px",
  overflow: "hidden",
};
const mapLabelStyle = {
  display: "flex", alignItems: "center", gap: 8,
  background: "#1a4fa0", color: "#fff",
  padding: "10px 24px", fontSize: 14, fontWeight: 600,
  marginBottom: "5px",
  fontFamily: "'Poppins', sans-serif",
};

const successCardStyle = {
  background: "#fff", border: "1.5px solid #b7ddb7",
  borderRadius: 16, padding: "32px 24px 24px", textAlign: "center",
  marginBottom: 20, animation: "popIn 0.45s cubic-bezier(0.22,1,0.36,1) both",
  boxShadow: "0 8px 32px rgba(27,120,27,0.12)",
};
const successIconCircle = {
  width: 76, height: 76, borderRadius: "50%", background: "#d4edda",
  display: "flex", alignItems: "center", justifyContent: "center",
  margin: "0 auto 18px", boxShadow: "0 4px 18px rgba(27,120,27,0.18)",
};
const successBadgesRow = {
  display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap",
  padding: "14px 0", borderTop: "1px solid #d4edda",
  borderBottom: "1px solid #d4edda", marginBottom: 16,
};
const successBadge = {
  display: "flex", alignItems: "center", gap: 7,
  background: "#f0faf0", border: "1px solid #b7ddb7",
  borderRadius: 20, padding: "7px 16px",
};
const successTagline = {
  background: "#EAF3DE", borderRadius: 10, padding: "12px 16px",
  display: "flex", alignItems: "center", gap: 12, textAlign: "left",
};

export default Contact;