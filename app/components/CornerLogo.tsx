import React from "react";

const CornerLogo = () => (
  <div
    className="nh-corner-logo"
    style={{
      position: "fixed",
      right: 24,
      bottom: 24,
      zIndex: 10,
      background: "#1a0033",
      borderRadius: "50%",
      width: 64,
      height: 64,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "0 2px 12px rgba(0,0,0,0.2)",
      border: "3px solid #fff"
    }}
  >
    <img
      src="/namdapha_logo.png"
      alt="Namdapha House logo"
      style={{ width: 48, height: 48, borderRadius: "50%" }}
    />
  </div>
);

export default CornerLogo; 