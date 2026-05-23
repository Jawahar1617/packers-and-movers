// src/components/Navbar.js
import React, { useState, useRef, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

/* ── Data ── */
const branches = [
  { label: "Chennai Central Branch", slug: "chennai-central-branch" },
  { label: "Anna Nagar Branch",      slug: "anna-nagar-branch" },
  { label: "T Nagar Branch",         slug: "t-nagar-branch" },
  { label: "Velachery Branch",       slug: "velachery-branch" },
  { label: "Tambaram Branch",        slug: "tambaram-branch" },
  { label: "Porur Branch",           slug: "porur-branch" },
];

const services = [
  { label: "House Shifting",             slug: "house-shifting" },
  { label: "Office Shifting",            slug: "office-shifting" },
  { label: "Transportation Services",    slug: "transportation" },
  { label: "Loading And Unloading",      slug: "loading-unloading" },
  { label: "Packers And Movers",         slug: "packers-movers" },
  { label: "Car Transportation",         slug: "car-transportation" },
  { label: "Bike Transportation",        slug: "bike-transportation" },
  { label: "Transportation in Chennai",  slug: "transportation-service" },
];

const locations = [
  "Anna Nagar","Adyar","Velachery","Tambaram","OMR",
  "T Nagar","Porur","Perambur","Mylapore","Chromepet",
];

const chennaiTo = [
  "Chennai To Bangalore","Chennai To Hyderabad","Chennai To Mumbai",
  "Chennai To Delhi","Chennai To Pune","Chennai To Coimbatore",
  "Chennai To Kochi","Chennai To Madurai","Chennai To Trichy",
  "Chennai To Salem","Chennai To Vijayawada","Chennai To Vizag",
];

const otherLocations = [
  "Abhiramapuram","Arcot Road","CIT Nagar","Chetpet","Choolaimedu",
  "Egmore","Injambakkam","Kilpauk","Madhavaram","Mogappair",
  "Nungambakkam","Perungudi","Sholinganallur","Thoraipakkam","West Mambalam",
];

const toSlug = (s) => s.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");

/* ── Dropdown ── */
const Dropdown = ({ items, renderItem, onClose }) => (
  <div className="nb-dropdown" onClick={e => e.stopPropagation()}>
    {items.map((item, i) => (
      <div key={i} className="nb-dropdown-item" onClick={() => { renderItem(item); onClose(); }}>
        {typeof item === "string" ? item : item.label}
      </div>
    ))}
  </div>
);

/* ── Main Navbar ── */
const Navbar = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(null); // which dropdown is open
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const ref = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(null); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const toggle = (name) => setOpen(prev => prev === name ? null : name);

  const navItems = [
    { label: "Home",            path: "/" },
    { label: "About",           path: "/about" },
    {
      label: "Our Branches",
      dropdown: "branches",
      items: branches,
      onSelect: (item) => navigate(`/our-branches`),
    },
    {
      label: "Services",
      dropdown: "services",
      items: services,
      onSelect: (item) => navigate(`/services/${item.slug}`),
    },
    { label: "Gallery",         path: "/gallery" },
    {
      label: "Locations",
      dropdown: "locations",
      items: locations,
      onSelect: (item) => navigate(`/locations/${toSlug(item)}`),
    },
    {
      label: "Chennai to",
      dropdown: "chennai-to",
      items: chennaiTo,
      onSelect: (item) => navigate(`/chennai-to/${toSlug(item)}`),
    },
    {
      label: "Other Location",
      dropdown: "other",
      items: otherLocations,
      onSelect: (item) => navigate(`/other-location/${toSlug(item)}`),
    },
    { label: "Contact",         path: "/contact" },
  ];

  return (
    <nav className="navbar" ref={ref}>
      <div className="nb-inner">
        {/* Desktop links */}
        <ul className="nb-links">
          {navItems.map((item) =>
            item.path ? (
              <li key={item.label}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) => "nb-link" + (isActive ? " nb-link--active" : "")}
                  onClick={() => setOpen(null)}
                >
                  {item.label}
                </NavLink>
              </li>
            ) : (
              <li key={item.label} className="nb-has-dropdown">
                <button
                  className={"nb-link nb-link--btn" + (open === item.dropdown ? " nb-link--active" : "")}
                  onClick={() => toggle(item.dropdown)}
                >
                  {item.label} <span className="nb-caret">{open === item.dropdown ? "▲" : "▾"}</span>
                </button>
                {open === item.dropdown && (
                  <Dropdown
                    items={item.items}
                    renderItem={item.onSelect}
                    onClose={() => setOpen(null)}
                  />
                )}
              </li>
            )
          )}
        </ul>

        {/* Hamburger */}
        <button className="nb-hamburger" onClick={() => setMobileOpen(p => !p)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="nb-mobile">
          {navItems.map((item) =>
            item.path ? (
              <NavLink
                key={item.label}
                to={item.path}
                className="nb-mobile-link"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </NavLink>
            ) : (
              <div key={item.label} className="nb-mobile-group">
                <button
                  className="nb-mobile-link nb-mobile-link--expand"
                  onClick={() => setMobileExpanded(mobileExpanded === item.dropdown ? null : item.dropdown)}
                >
                  {item.label} <span>{mobileExpanded === item.dropdown ? "▲" : "▾"}</span>
                </button>
                {mobileExpanded === item.dropdown && (
                  <div className="nb-mobile-sub">
                    {item.items.map((sub, i) => (
                      <div
                        key={i}
                        className="nb-mobile-sub-item"
                        onClick={() => {
                          item.onSelect(sub);
                          setMobileOpen(false);
                          setMobileExpanded(null);
                        }}
                      >
                        {typeof sub === "string" ? sub : sub.label}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;