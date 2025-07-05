"use client";
import Navbar from "./components/Navbar";
import BackgroundArt from "./components/BackgroundArt";
import CornerLogo from "./components/CornerLogo";
import { useEffect, useRef, useState } from "react";
import AboutUsSection from "./components/AboutUsSection";

export default function Home() {
  const aboutRef = useRef<HTMLDivElement>(null);
  const [aboutActive, setAboutActive] = useState(false);

  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash === "#about" && aboutRef.current) {
        setAboutActive(false);
        aboutRef.current.scrollIntoView({ behavior: "smooth" });
        setTimeout(() => setAboutActive(true), 300);
      } else {
        setAboutActive(false);
      }
    };
    window.addEventListener("hashchange", handleHash);
    // On mount, check if already at #about
    handleHash();
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  return (
    <>
      <Navbar />
      {/* Main Content Section (Namdapha House Hero) */}
      <div className="nh-hero-content">
        <h1 className="nh-hero-title">Namdapha House</h1>
        <p className="nh-hero-subtitle">
          Connect with like-minded students for fun, friendships, and future opportunities.
        </p>
        <div className="nh-hero-buttons">
          <button className="nh-hero-btn primary" aria-label="Join Namdapha House for free">
            Join for Free <span className="nh-hero-btn-icon">→</span>
          </button>
          <button className="nh-hero-btn secondary" aria-label="Explore student communities">
            Explore Communities
          </button>
        </div>
      </div>
      <section className="nh-hero-section" style={{ position: 'relative' }}>
        <div className="nh-hero-image" style={{ position: 'relative' }}>
          {/* Decorative background PNGs behind the hero image, only on large screens */}
          <img src="/vector.png" alt="Decorative left vector" className="nh-bg-vector nh-bg-vector-left nh-bg-vector-lg" aria-hidden="true" style={{ zIndex: 1, position: 'absolute' }} />
          <img src="/vector-2.png" alt="Decorative right vector" className="nh-bg-vector nh-bg-vector-right nh-bg-vector-lg" aria-hidden="true" style={{ zIndex: 1, position: 'absolute' }} />
          <img src="/BG.png" alt="Diverse group of students taking a happy selfie together" className="nh-hero-img-placeholder" style={{ position: 'relative', zIndex: 2 }} />
        </div>
      </section>

      {/* About Us Hero Section */}
      <section
        id="about"
        ref={aboutRef}
        className={`about-hero-section${aboutActive ? " about-hero-active" : ""}`}
        style={{
          position: "relative",
          minHeight: "100vh",
          width: "100vw",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1,
        }}
      >
        <BackgroundArt />
        <AboutUsSection />
        <CornerLogo />
      </section>
    </>
  );
}
