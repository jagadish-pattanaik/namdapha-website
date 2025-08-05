'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Forest3DPath from '../../components/home/Forest3DPath';
import TigerFooter from '../../components/layout/TigerFooter';
import ZoomTransition from '../../components/home/ZoomTransition';

export default function Home() {
  return (
    <div className="home-page">
      {/* Hero Section with Zoom Transition */}
      <ZoomTransition>
        <section className="hero-section">
        <div className="container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <span className="letter letter-n">N</span>
              <span className="letter letter-a">A</span>
              <span className="letter letter-m">M</span>
              <span className="letter letter-d">D</span>
              <span className="letter letter-a2">A</span>
              <span className="letter letter-p">P</span>
              <span className="letter letter-h">H</span>
              <span className="letter letter-a3 zoom-letter">A</span>
            </motion.h1>
            
            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              Welcome to the magical forest journey of IIT Madras
            </motion.p>
            
            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              <Link href="/join-us" className="btn btn-primary">
                Join Our House
              </Link>
              <Link href="/house-events" className="btn btn-secondary">
                Explore Events
              </Link>
            </motion.div>
          </motion.div>
        </div>
        </section>
      </ZoomTransition>

      {/* 3D Forest Path Journey */}
      <Forest3DPath>
        {/* About Us Section - Natural forest integration */}
        <div className="forest-content">
          <motion.div
            className="forest-text-area"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            viewport={{ once: true }}
          >
            <h2 className="forest-heading">🌿 About Namdapha House</h2>
            <p className="forest-description">
              Named after the pristine Namdapha National Park, our house embodies the spirit of 
              exploration, conservation, and community. Like the diverse ecosystem of our namesake, 
              we celebrate the unique talents and perspectives each member brings to our jungle family.
            </p>
          </motion.div>
        </div>

        {/* House History Section */}
        <div className="forest-content">
          <motion.div
            className="forest-text-area"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            viewport={{ once: true }}
          >
            <h2 className="forest-heading">🏆 Our Legacy</h2>
            <p className="forest-description">
              Since our founding, Namdapha House has been a beacon of excellence in academics, 
              sports, and cultural activities. Our jungle warriors have consistently achieved 
              remarkable milestones, making us proud of our wild heritage.
            </p>
            <div className="forest-stats">
              <div className="forest-stat">
                <span className="stat-number">15+</span>
                <span className="stat-label">Championship Titles</span>
              </div>
              <div className="forest-stat">
                <span className="stat-number">500+</span>
                <span className="stat-label">Active Members</span>
              </div>
              <div className="forest-stat">
                <span className="stat-number">50+</span>
                <span className="stat-label">Annual Events</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Vision & Values Section */}
        <div className="forest-content">
          <motion.div
            className="forest-text-area"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            viewport={{ once: true }}
          >
            <h2 className="forest-heading">🌟 Vision & Values</h2>
            <div className="forest-values">
              <div className="forest-value">
                <span className="value-icon">🤝</span>
                <h3>Unity</h3>
                <p>Together we are stronger, like trees in a forest</p>
              </div>
              <div className="forest-value">
                <span className="value-icon">🎯</span>
                <h3>Excellence</h3>
                <p>Striving for the best in everything we do</p>
              </div>
              <div className="forest-value">
                <span className="value-icon">🌱</span>
                <h3>Growth</h3>
                <p>Continuous learning and personal development</p>
              </div>
              <div className="forest-value">
                <span className="value-icon">🎉</span>
                <h3>Joy</h3>
                <p>Finding happiness in our shared journey</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Explore Navigation */}
        <div className="forest-content">
          <motion.div
            className="forest-text-area"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            viewport={{ once: true }}
          >
            <h2 className="forest-heading">🗺️ Explore Our Jungle</h2>
            <div className="forest-navigation">
              {[
                { title: 'House Council', href: '/house-council', desc: 'Meet our UHC & RC leaders', icon: '👑' },
                { title: 'Teams', href: '/teams', desc: 'Web-ops, PR, Outreach & Multimedia', icon: '🚀' },
                { title: 'House Clubs', href: '/house-clubs', desc: 'Join our vibrant clubs', icon: '🎭' },
                { title: 'House Events', href: '/house-events', desc: 'Past & upcoming events', icon: '🎪' },
                { title: 'Resource Hub', href: '/resource-hub', desc: 'Notes, papers & resources', icon: '📚' },
                { title: 'Join Us', href: '/join-us', desc: 'Become a Namdapha member', icon: '🌟' },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15, duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <Link href={item.href} className="forest-nav-item">
                    <span className="nav-icon">{item.icon}</span>
                    <div className="nav-content">
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Forest3DPath>

      {/* Tiger Footer */}
      <TigerFooter />

      <style jsx>{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          background: var(--gradient-background);
          position: relative;
          overflow: hidden;
        }
        
        .hero-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(circle at 30% 50%, rgba(201, 153, 225, 0.1) 0%, transparent 50%),
                      radial-gradient(circle at 70% 80%, rgba(72, 0, 107, 0.1) 0%, transparent 50%);
          pointer-events: none;
        }
        
        .hero-content {
          position: relative;
          z-index: 1;
          text-align: center;
          max-width: 800px;
          margin: 0 auto;
        }
        
        .hero-title {
          font-size: clamp(3rem, 8vw, 6rem);
          font-weight: 800;
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 1rem;
          letter-spacing: 0.1em;
          text-shadow: 0 0 40px rgba(201, 153, 225, 0.3);
        }
        
        .hero-subtitle {
          font-size: 1.2rem;
          color: var(--color-text-secondary);
          margin-bottom: 2rem;
          line-height: 1.6;
        }
        
        .hero-actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        
        /* Forest Content - Natural Integration */
        .forest-content {
          position: relative;
          z-index: 10;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 60vh;
          padding: 2rem 0;
        }
        
        .forest-text-area {
          max-width: 800px;
          text-align: center;
          background: radial-gradient(
            ellipse at center,
            rgba(10, 10, 10, 0.9) 0%,
            rgba(10, 10, 10, 0.7) 70%,
            transparent 100%
          );
          backdrop-filter: blur(20px);
          padding: 3rem 2rem;
          border-radius: 50px;
          border: 1px solid rgba(201, 153, 225, 0.1);
          box-shadow: 
            0 0 50px rgba(201, 153, 225, 0.1),
            inset 0 0 30px rgba(47, 0, 70, 0.2);
        }
        
        .forest-heading {
          font-size: clamp(2rem, 5vw, 3rem);
          margin-bottom: 2rem;
          color: var(--color-text-primary);
          text-shadow: 0 0 20px rgba(201, 153, 225, 0.5);
        }
        
        .forest-description {
          font-size: 1.2rem;
          line-height: 1.8;
          color: var(--color-text-secondary);
          margin-bottom: 2rem;
        }
        
        /* Forest Stats */
        .forest-stats {
          display: flex;
          justify-content: center;
          gap: 3rem;
          margin-top: 2rem;
          flex-wrap: wrap;
        }
        
        .forest-stat {
          text-align: center;
        }
        
        .stat-number {
          display: block;
          font-size: 3rem;
          font-weight: 800;
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.5rem;
          text-shadow: 0 0 20px rgba(201, 153, 225, 0.3);
        }
        
        .stat-label {
          color: var(--color-text-secondary);
          font-size: 1rem;
          font-weight: 500;
        }
        
        /* Forest Values */
        .forest-values {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 2rem;
          margin-top: 2rem;
        }
        
        .forest-value {
          text-align: center;
          padding: 1.5rem;
          background: rgba(201, 153, 225, 0.03);
          border-radius: 20px;
          border: 1px solid rgba(201, 153, 225, 0.1);
          transition: all var(--transition-normal);
        }
        
        .forest-value:hover {
          transform: translateY(-5px);
          background: rgba(201, 153, 225, 0.08);
          border-color: rgba(201, 153, 225, 0.3);
        }
        
        .value-icon {
          font-size: 2.5rem;
          display: block;
          margin-bottom: 1rem;
          filter: drop-shadow(0 0 10px rgba(201, 153, 225, 0.3));
        }
        
        .forest-value h3 {
          color: var(--color-text-accent);
          margin-bottom: 0.5rem;
          font-size: 1.1rem;
        }
        
        .forest-value p {
          color: var(--color-text-muted);
          font-size: 0.9rem;
          margin: 0;
        }
        
        /* Forest Navigation */
        .forest-navigation {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }
        
        .forest-nav-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.5rem;
          text-decoration: none;
          background: rgba(201, 153, 225, 0.03);
          border: 1px solid rgba(201, 153, 225, 0.1);
          border-radius: 15px;
          transition: all var(--transition-normal);
          backdrop-filter: blur(10px);
        }
        
        .forest-nav-item:hover {
          transform: translateY(-5px) scale(1.02);
          background: rgba(201, 153, 225, 0.1);
          border-color: var(--color-primary-light);
          box-shadow: 0 10px 30px rgba(201, 153, 225, 0.2);
        }
        
        .forest-nav-item .nav-icon {
          font-size: 2rem;
          flex-shrink: 0;
          filter: drop-shadow(0 0 10px rgba(201, 153, 225, 0.3));
        }
        
        .nav-content {
          text-align: left;
        }
        
        .nav-content h4 {
          color: var(--color-text-accent);
          margin-bottom: 0.25rem;
          font-size: 1rem;
        }
        
        .nav-content p {
          color: var(--color-text-muted);
          font-size: 0.85rem;
          margin: 0;
        }
        
        .forest-nav-item:hover .nav-content h4 {
          color: var(--color-text-primary);
        }
        
        @media (max-width: 768px) {
          .hero-actions {
            flex-direction: column;
            align-items: center;
          }
          

          
          .forest-text-area {
            padding: 2rem 1rem;
            margin: 0 1rem;
          }
          
          .forest-stats {
            gap: 2rem;
          }
          
          .forest-values {
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 1rem;
          }
          
          .forest-navigation {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
          
          .forest-nav-item {
            padding: 1rem;
          }
        }
      `}</style>
    </div>
  );
}
