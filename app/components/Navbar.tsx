"use client";
import { useState } from "react";
import Link from "next/link";

const navItems = [
  { id: "about", label: "About Us", icon: "🛈", href: "/#about" },
  { id: "council", label: "House Council", icon: "👥", href: "/council" },
  { id: "clubs", label: "House Clubs", icon: "⭐", href: "/clubs" },
  { id: "events", label: "House Events", icon: "📅", href: "/events" },
  { id: "resources", label: "Resource Hub", icon: "📚", href: "/resources" },
  { id: "join", label: "Join Us", icon: "➕", href: "/join" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="nh-navbar" role="navigation" aria-label="Main navigation menu">
      <div className="nh-navbar-logo">
        {/* Namdapha logo image */}
        <div className="nh-logo-circle">
          <img src="/namdapha_logo.png" alt="Namdapha House logo" style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '50%' }} />
        </div>
      </div>
      <button
        className="nh-navbar-hamburger"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="nh-navbar-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="nh-hamburger-bar" />
        <span className="nh-hamburger-bar" />
        <span className="nh-hamburger-bar" />
      </button>
      <ul
        id="nh-navbar-menu"
        className={`nh-navbar-menu${menuOpen ? " open" : ""}`}
        aria-label="Main navigation menu"
      >
        {navItems.map((item) => (
          <li key={item.id} className={`nh-navbar-item${menuOpen ? ' mobile' : ''}`}>
            <Link href={item.href} style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span className={`nh-navbar-icon${menuOpen ? ' left' : ' above'}`} aria-hidden="true">{item.icon}</span>
              <span className="nh-navbar-label">{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="nh-navbar-actions">
        <button className="nh-navbar-chatbot" aria-label="Open chatbot assistant">💬 Chatbot</button>
      </div>
      <style jsx>{`
        @media (max-width: 900px) {
          .nh-navbar-menu {
            display: none;
          }
          .nh-navbar-menu.open {
            display: flex;
          }
        }
        @media (min-width: 901px) {
          .nh-navbar-menu {
            display: flex !important;
          }
        }
      `}</style>
    </nav>
  );
} 