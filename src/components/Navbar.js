'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    {
      title: 'House Council',
      items: [
        { name: 'UHC', href: '/house-council/uhc' },
        { name: 'RC', href: '/house-council/rc' },
      ]
    },
    {
      title: 'Teams',
      items: [
        { name: 'Web-ops', href: '/teams/webops' },
        { name: 'PR', href: '/teams/pr' },
        { name: 'Outreach', href: '/teams/outreach' },
        { name: 'Multimedia', href: '/teams/multimedia' },
      ]
    },
    {
      title: 'House Clubs',
      href: '/clubs'
    },
    {
      title: 'Events',
      href: '/events'
    },
    {
      title: 'Resources',
      href: '/resources'
    },
    {
      title: 'About',
      href: '/about'
    }
  ];

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="nav-content">
          {/* Left Navigation */}
          <div className="nav-left">
            {navItems.slice(0, 3).map((item, index) => (
              <div key={index} className="nav-item">
                {item.items ? (
                  <div className="dropdown">
                    <button className="dropdown-toggle">
                      {item.title}
                      <svg className="chevron" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                    <div className="dropdown-menu">
                      {item.items.map((subItem, subIndex) => (
                        <Link key={subIndex} href={subItem.href} className="dropdown-item">
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link href={item.href} className="nav-link">
                    {item.title}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Center Logo */}
          <div className="nav-center">
            <Link href="/" className="logo">
              <div className="logo-circle">
                <span className="logo-text">N</span>
              </div>
              <span className="logo-name">Namdapha</span>
            </Link>
          </div>

          {/* Right Navigation */}
          <div className="nav-right">
            {navItems.slice(3).map((item, index) => (
              <div key={index} className="nav-item">
                <Link href={item.href} className="nav-link">
                  {item.title}
                </Link>
              </div>
            ))}
            <Link href="/join" className="btn btn-primary join-btn">
              Join Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-content">
          {navItems.map((item, index) => (
            <div key={index} className="mobile-nav-item">
              {item.items ? (
                <>
                  <div className="mobile-nav-title">{item.title}</div>
                  {item.items.map((subItem, subIndex) => (
                    <Link 
                      key={subIndex} 
                      href={subItem.href} 
                      className="mobile-nav-link sub"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {subItem.name}
                    </Link>
                  ))}
                </>
              ) : (
                <Link 
                  href={item.href} 
                  className="mobile-nav-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.title}
                </Link>
              )}
            </div>
          ))}
          <Link 
            href="/join" 
            className="btn btn-primary mobile-join-btn"
            onClick={() => setIsMenuOpen(false)}
          >
            Join Us
          </Link>
        </div>
      </div>

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: rgba(47, 0, 70, 0.95);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(201, 153, 225, 0.1);
          transition: all 0.3s ease;
        }

        .navbar.scrolled {
          background: rgba(47, 0, 70, 0.98);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        }

        .nav-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 0;
          position: relative;
        }

        .nav-left,
        .nav-right {
          display: flex;
          align-items: center;
          gap: 2rem;
          flex: 1;
        }

        .nav-right {
          justify-content: flex-end;
        }

        .nav-center {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          z-index: 10;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
          transition: transform 0.3s ease;
        }

        .logo:hover {
          transform: scale(1.05);
        }

        .logo-circle {
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, var(--primary-purple), var(--primary-light));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        .logo-circle::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: conic-gradient(from 0deg, transparent, rgba(255, 255, 255, 0.2), transparent);
          animation: rotate 3s linear infinite;
        }

        @keyframes rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .logo-text {
          font-size: 1.5rem;
          font-weight: bold;
          color: white;
          z-index: 1;
          position: relative;
        }

        .logo-name {
          font-size: 1.2rem;
          font-weight: 600;
          color: var(--primary-light);
        }

        .nav-item {
          position: relative;
        }

        .nav-link {
          color: var(--white);
          text-decoration: none;
          font-weight: 500;
          transition: all 0.3s ease;
          position: relative;
          padding: 0.5rem 0;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, var(--primary-purple), var(--primary-light));
          transition: width 0.3s ease;
        }

        .nav-link:hover {
          color: var(--primary-light);
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .dropdown {
          position: relative;
        }

        .dropdown-toggle {
          background: none;
          border: none;
          color: var(--white);
          font-weight: 500;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.25rem;
          padding: 0.5rem 0;
          transition: color 0.3s ease;
        }

        .dropdown-toggle:hover {
          color: var(--primary-light);
        }

        .chevron {
          width: 16px;
          height: 16px;
          transition: transform 0.3s ease;
        }

        .dropdown:hover .chevron {
          transform: rotate(180deg);
        }

        .dropdown-menu {
          position: absolute;
          top: 100%;
          left: 0;
          background: rgba(47, 0, 70, 0.95);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(201, 153, 225, 0.2);
          border-radius: 8px;
          min-width: 150px;
          opacity: 0;
          visibility: hidden;
          transform: translateY(-10px);
          transition: all 0.3s ease;
          z-index: 100;
        }

        .dropdown:hover .dropdown-menu {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .dropdown-item {
          display: block;
          padding: 0.75rem 1rem;
          color: var(--white);
          text-decoration: none;
          transition: all 0.3s ease;
          border-bottom: 1px solid rgba(201, 153, 225, 0.1);
        }

        .dropdown-item:last-child {
          border-bottom: none;
        }

        .dropdown-item:hover {
          background: rgba(201, 153, 225, 0.1);
          color: var(--primary-light);
        }

        .join-btn {
          margin-left: 1rem;
          font-size: 0.9rem;
          padding: 0.7rem 1.5rem;
        }

        .mobile-menu-btn {
          display: none;
          flex-direction: column;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
          gap: 4px;
        }

        .mobile-menu-btn span {
          width: 25px;
          height: 3px;
          background: var(--white);
          transition: all 0.3s ease;
          border-radius: 2px;
        }

        .mobile-menu {
          position: fixed;
          top: 100%;
          left: 0;
          right: 0;
          background: rgba(47, 0, 70, 0.98);
          backdrop-filter: blur(20px);
          transform: translateY(-100%);
          transition: transform 0.3s ease;
          max-height: calc(100vh - 80px);
          overflow-y: auto;
        }

        .mobile-menu.open {
          transform: translateY(0);
        }

        .mobile-menu-content {
          padding: 2rem;
        }

        .mobile-nav-item {
          margin-bottom: 1.5rem;
        }

        .mobile-nav-title {
          color: var(--primary-light);
          font-weight: 600;
          margin-bottom: 0.5rem;
        }

        .mobile-nav-link {
          display: block;
          color: var(--white);
          text-decoration: none;
          padding: 0.75rem 0;
          font-weight: 500;
          transition: color 0.3s ease;
          border-bottom: 1px solid rgba(201, 153, 225, 0.1);
        }

        .mobile-nav-link.sub {
          padding-left: 1rem;
          font-size: 0.9rem;
        }

        .mobile-nav-link:hover {
          color: var(--primary-light);
        }

        .mobile-join-btn {
          margin-top: 1rem;
          width: 100%;
          justify-content: center;
        }

        @media (max-width: 1024px) {
          .nav-left,
          .nav-right {
            gap: 1.5rem;
          }

          .join-btn {
            margin-left: 0.5rem;
            padding: 0.6rem 1.2rem;
            font-size: 0.85rem;
          }
        }

        @media (max-width: 768px) {
          .nav-left,
          .nav-right {
            display: none;
          }

          .mobile-menu-btn {
            display: flex;
          }

          .nav-center {
            position: static;
            transform: none;
            flex: 1;
          }

          .logo {
            justify-content: center;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;