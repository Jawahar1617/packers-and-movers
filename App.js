// src/App.js
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import TopBar from "./components/TopBar";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

import Home from "./pages/Home";
import About from "./pages/About";
import OurBranches from "./pages/OurBranches";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Gallery from "./pages/Gallery";
import Locations, { LocationDetail } from "./pages/Locations";
import ChennaiTo, { ChennaiToDetail } from "./pages/ChennaiTo";
import OtherLocation, { OtherLocationDetail } from "./pages/OtherLocation";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

import "./App.css";

function App() {
  return (
    // future flags silence the React Router v6 → v7 console warnings
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <div className="app-wrapper">
        <TopBar />
        <Header />
        <Navbar />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />

            {/* Our Branches */}
            <Route path="/branches" element={<OurBranches />} />
            <Route path="/our-branches" element={<OurBranches />} />
            <Route path="/our-branches/:slug" element={<OurBranches />} />

            {/* Services */}
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />

            <Route path="/gallery" element={<Gallery />} />

            {/* Locations */}
            <Route path="/locations" element={<Locations />} />
            <Route path="/locations/:slug" element={<LocationDetail />} />

            {/* Chennai To */}
            <Route path="/chennai-to" element={<ChennaiTo />} />
            <Route path="/chennai-to/:slug" element={<ChennaiToDetail />} />

            {/* Other Location */}
            <Route path="/other-location" element={<OtherLocation />} />
            <Route path="/other-location/:slug" element={<OtherLocationDetail />} />
            <Route path="/other" element={<OtherLocation />} />
            <Route path="/other/:slug" element={<OtherLocationDetail />} />

            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </BrowserRouter>
  );
}

export default App;
