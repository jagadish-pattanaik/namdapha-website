'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const HeroSection = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setMousePosition({ x, y });
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const parallaxOffset = scrollY * 0.5;

  return (
    <section className="hero">
      {/* Background Elements */}
      <div className="hero-background">
        <div 
          className="hero-gradient"
          style={{
            transform: `translate3d(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px, 0)`
          }}
        ></div>
        
        {/* Floating Particles */}
        <div className="particles">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            ></div>
          ))}
        </div>

        {/* Geometric Shapes */}
        <div 
          className="geometric-shapes"
          style={{
            transform: `translate3d(${-parallaxOffset * 0.3}px, ${parallaxOffset * 0.2}px, 0)`
          }}
        >
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>

      {/* Content */}
      <div className="container">
        <div className="hero-content">
          <div 
            className="hero-text"
            style={{
              transform: `translate3d(0, ${parallaxOffset * 0.2}px, 0)`
            }}
          >
            <div className="hero-badge">
              <span>✨ Welcome to Excellence</span>
            </div>
            
            <h1 className="hero-title">
              <span className="title-line">
                <span className="title-word">Namdapha</span>
              </span>
              <span className="title-line">
                <span className="title-word">House</span>
              </span>
              <span className="title-subtitle">Where Legacy Meets Innovation</span>
            </h1>
            
            <p className="hero-description">
              Experience the spirit of excellence, innovation, and community that defines 
              Namdapha House at IIT Madras. Join us in creating memories that last a lifetime 
              and shaping the future together.
            </p>
            
            <div className="hero-actions">
              <Link href="/join" className="btn btn-primary hero-cta">
                <span>Join Our Community</span>
                <svg className="btn-arrow" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </Link>
              
              <Link href="/about" className="btn btn-secondary hero-secondary">
                <span>Explore Our Legacy</span>
              </Link>
            </div>
            
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-number">50+</div>
                <div className="stat-label">Events Annually</div>
              </div>
              <div className="stat">
                <div className="stat-number">200+</div>
                <div className="stat-label">Active Members</div>
              </div>
              <div className="stat">
                <div className="stat-number">15+</div>
                <div className="stat-label">House Clubs</div>
              </div>
            </div>
          </div>
          
          <div 
            className="hero-visual"
            style={{
              transform: `translate3d(${mousePosition.x * 0.05}px, ${mousePosition.y * 0.05 - parallaxOffset * 0.1}px, 0)`
            }}
          >
            <div className="hero-logo">
              <div className="logo-container">
                <div className="logo-ring logo-ring-1"></div>
                <div className="logo-ring logo-ring-2"></div>
                <div className="logo-ring logo-ring-3"></div>
                <div className="logo-center">
                  <span className="logo-text">N</span>
                </div>
              </div>
            </div>
            
            <div className="floating-elements">
              <div className="floating-element element-1">
                <div className="element-icon">🏆</div>
                <div className="element-text">Excellence</div>
              </div>
              <div className="floating-element element-2">
                <div className="element-icon">🚀</div>
                <div className="element-text">Innovation</div>
              </div>
              <div className="floating-element element-3">
                <div className="element-icon">🤝</div>
                <div className="element-text">Community</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="scroll-text">Scroll to explore</div>
        <div className="scroll-arrow">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M7.41 8.84L12 13.42l4.59-4.58L18 10.25l-6 6-6-6z"/>
          </svg>
        </div>
      </div>

      <style jsx>{`
        .hero {
          min-height: 100vh;
          position: relative;
          display: flex;
          align-items: center;
          overflow: hidden;
          padding-top: 80px;
        }

        .hero-background {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: -1;
        }

        .hero-gradient {
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: 
            radial-gradient(circle at 30% 20%, rgba(201, 153, 225, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 70% 80%, rgba(72, 0, 107, 0.2) 0%, transparent 50%),
            radial-gradient(circle at 20% 70%, rgba(47, 0, 70, 0.4) 0%, transparent 50%);
          animation: gradientShift 20s ease-in-out infinite;
        }

        @keyframes gradientShift {
          0%, 100% { transform: rotate(0deg) scale(1); }
          50% { transform: rotate(180deg) scale(1.1); }
        }

        .particles {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
        }

        .particle {
          position: absolute;
          width: 4px;
          height: 4px;
          background: rgba(201, 153, 225, 0.6);
          border-radius: 50%;
          animation: float linear infinite;
        }

        @keyframes float {
          0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
          }
        }

        .geometric-shapes {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
        }

        .shape {
          position: absolute;
          border: 2px solid rgba(201, 153, 225, 0.2);
          border-radius: 50%;
        }

        .shape-1 {
          width: 200px;
          height: 200px;
          top: 20%;
          left: 10%;
          animation: rotate 20s linear infinite;
        }

        .shape-2 {
          width: 100px;
          height: 100px;
          top: 60%;
          right: 15%;
          animation: rotate 15s linear infinite reverse;
        }

        .shape-3 {
          width: 150px;
          height: 150px;
          bottom: 20%;
          left: 60%;
          animation: rotate 25s linear infinite;
        }

        @keyframes rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          background: rgba(201, 153, 225, 0.1);
          border: 1px solid rgba(201, 153, 225, 0.3);
          border-radius: 50px;
          padding: 0.5rem 1rem;
          margin-bottom: 2rem;
          font-size: 0.9rem;
          color: var(--primary-light);
          animation: fadeInUp 1s ease-out 0.2s both;
        }

        .hero-title {
          margin-bottom: 2rem;
          overflow: hidden;
        }

        .title-line {
          display: block;
          overflow: hidden;
        }

        .title-word {
          display: inline-block;
          transform: translateY(100%);
          animation: slideUpWord 1s ease-out forwards;
        }

        .title-line:nth-child(1) .title-word {
          animation-delay: 0.3s;
        }

        .title-line:nth-child(2) .title-word {
          animation-delay: 0.5s;
        }

        .title-subtitle {
          display: block;
          font-size: clamp(1rem, 2vw, 1.5rem);
          color: var(--primary-light);
          font-weight: 400;
          margin-top: 1rem;
          transform: translateY(30px);
          opacity: 0;
          animation: fadeInUp 1s ease-out 0.7s both;
        }

        @keyframes slideUpWord {
          to {
            transform: translateY(0);
          }
        }

        .hero-description {
          font-size: 1.1rem;
          line-height: 1.7;
          margin-bottom: 3rem;
          color: var(--gray-200);
          transform: translateY(30px);
          opacity: 0;
          animation: fadeInUp 1s ease-out 0.9s both;
        }

        .hero-actions {
          display: flex;
          gap: 1.5rem;
          margin-bottom: 3rem;
          transform: translateY(30px);
          opacity: 0;
          animation: fadeInUp 1s ease-out 1.1s both;
        }

        .hero-cta {
          position: relative;
          overflow: hidden;
        }

        .hero-cta::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
          transition: left 0.6s ease;
        }

        .hero-cta:hover::before {
          left: 100%;
        }

        .btn-arrow {
          width: 20px;
          height: 20px;
          transition: transform 0.3s ease;
        }

        .hero-cta:hover .btn-arrow {
          transform: translateX(5px);
        }

        .hero-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          transform: translateY(30px);
          opacity: 0;
          animation: fadeInUp 1s ease-out 1.3s both;
        }

        .stat {
          text-align: center;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(201, 153, 225, 0.2);
          border-radius: 12px;
          transition: all 0.3s ease;
        }

        .stat:hover {
          transform: translateY(-5px);
          border-color: var(--primary-light);
        }

        .stat-number {
          font-size: 2rem;
          font-weight: bold;
          color: var(--primary-light);
          margin-bottom: 0.5rem;
        }

        .stat-label {
          color: var(--gray-300);
          font-size: 0.9rem;
        }

        .hero-visual {
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
        }

        .hero-logo {
          position: relative;
          z-index: 2;
        }

        .logo-container {
          position: relative;
          width: 300px;
          height: 300px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .logo-ring {
          position: absolute;
          border: 2px solid rgba(201, 153, 225, 0.3);
          border-radius: 50%;
          animation: rotateRing linear infinite;
        }

        .logo-ring-1 {
          width: 280px;
          height: 280px;
          animation-duration: 20s;
          border-color: rgba(201, 153, 225, 0.2);
        }

        .logo-ring-2 {
          width: 220px;
          height: 220px;
          animation-duration: 15s;
          animation-direction: reverse;
          border-color: rgba(72, 0, 107, 0.3);
        }

        .logo-ring-3 {
          width: 160px;
          height: 160px;
          animation-duration: 10s;
          border-color: rgba(201, 153, 225, 0.4);
        }

        @keyframes rotateRing {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .logo-center {
          width: 120px;
          height: 120px;
          background: linear-gradient(135deg, var(--primary-purple), var(--primary-light));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          z-index: 3;
          box-shadow: 0 0 50px rgba(201, 153, 225, 0.4);
          animation: pulse 2s ease-in-out infinite;
        }

        .logo-text {
          font-size: 3rem;
          font-weight: bold;
          color: white;
          text-shadow: 0 0 20px rgba(255, 255, 255, 0.5);
        }

        .floating-elements {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
        }

        .floating-element {
          position: absolute;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(201, 153, 225, 0.3);
          border-radius: 12px;
          padding: 1rem;
          text-align: center;
          animation: floatElement 3s ease-in-out infinite;
        }

        .element-1 {
          top: 10%;
          right: -10%;
          animation-delay: 0s;
        }

        .element-2 {
          top: 50%;
          left: -15%;
          animation-delay: 1s;
        }

        .element-3 {
          bottom: 20%;
          right: -5%;
          animation-delay: 2s;
        }

        @keyframes floatElement {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        .element-icon {
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
        }

        .element-text {
          font-size: 0.8rem;
          color: var(--primary-light);
          font-weight: 500;
        }

        .scroll-indicator {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          text-align: center;
          color: var(--gray-300);
          animation: fadeInUp 1s ease-out 2s both;
        }

        .scroll-text {
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
        }

        .scroll-arrow {
          width: 24px;
          height: 24px;
          margin: 0 auto;
          animation: bounce 2s infinite;
        }

        .scroll-arrow svg {
          width: 100%;
          height: 100%;
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-10px);
          }
          60% {
            transform: translateY(-5px);
          }
        }

        @media (max-width: 1024px) {
          .hero-content {
            grid-template-columns: 1fr;
            gap: 3rem;
            text-align: center;
          }

          .hero-visual {
            order: -1;
          }

          .logo-container {
            width: 250px;
            height: 250px;
          }

          .logo-ring-1 { width: 230px; height: 230px; }
          .logo-ring-2 { width: 180px; height: 180px; }
          .logo-ring-3 { width: 130px; height: 130px; }
          .logo-center { width: 100px; height: 100px; }
          .logo-text { font-size: 2.5rem; }
        }

        @media (max-width: 768px) {
          .hero {
            padding-top: 100px;
          }

          .hero-actions {
            flex-direction: column;
            align-items: center;
          }

          .hero-stats {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .logo-container {
            width: 200px;
            height: 200px;
          }

          .logo-ring-1 { width: 180px; height: 180px; }
          .logo-ring-2 { width: 140px; height: 140px; }
          .logo-ring-3 { width: 100px; height: 100px; }
          .logo-center { width: 80px; height: 80px; }
          .logo-text { font-size: 2rem; }

          .floating-element {
            display: none;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;