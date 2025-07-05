import React from "react";

const AboutUsSection = () => (
  <main
    style={{
      position: "relative",
      zIndex: 3,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "flex-start",
      minHeight: "100vh",
      paddingTop: 80,
    }}
  >
    <h1
      style={{
        fontFamily: '"IM Fell English SC", serif',
        fontSize: 64,
        color: "#1a0033",
        marginTop: 40,
        marginBottom: 32,
        textAlign: "center",
        textShadow: "0 2px 8px rgba(0,0,0,0.08)",
      }}
    >
      About Us
    </h1>
    {/* About Us extended section */}
    <section
      style={{
        background: "rgba(255,255,255,0.85)",
        borderRadius: 24,
        boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
        padding: "2.5rem 2rem",
        maxWidth: 700,
        margin: "0 auto 48px auto",
        textAlign: "center",
      }}
    >
      <h2 style={{ fontSize: 32, marginBottom: 16, color: "#1a0033", fontWeight: 700 }}>Who We Are !</h2>
      <p style={{ fontSize: 20, color: "#3a2a5d", lineHeight: 1.7 }}>
        Namdapha House is a vibrant student community dedicated to fostering connections, collaboration, and growth. Our mission is to create a welcoming environment where students can build lasting friendships, participate in exciting events, and access valuable resources. Whether you're looking to join a club, attend an event, or simply connect with like-minded peers, Namdapha House is your home on campus.
      </p>
    </section>
  </main>
);

export default AboutUsSection; 