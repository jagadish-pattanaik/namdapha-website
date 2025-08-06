'use client';
import Link from 'next/link';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    'Quick Links': [
      { name: 'Home', href: '/' },
      { name: 'About Us', href: '/about' },
      { name: 'Events', href: '/events' },
      { name: 'Resources', href: '/resources' },
    ],
    'House Structure': [
      { name: 'House Council', href: '/house-council' },
      { name: 'Teams', href: '/teams' },
      { name: 'House Clubs', href: '/clubs' },
      { name: 'Join Us', href: '/join' },
    ],
    'Resources': [
      { name: 'Subject Notes', href: '/resources/notes' },
      { name: 'Research Papers', href: '/resources/papers' },
      { name: 'Legacy Archive', href: '/about/legacy' },
      { name: 'Contact Info', href: '/contact' },
    ]
  };

  const socialLinks = [
    { name: 'Instagram', href: '#', icon: '📷' },
    { name: 'LinkedIn', href: '#', icon: '💼' },
    { name: 'Facebook', href: '#', icon: '📘' },
    { name: 'Twitter', href: '#', icon: '🐦' },
  ];

  return (
    <footer className="footer">
      <div className="footer-pattern"></div>
      <div className="container">
        {/* Main Footer Content */}
        <div className="footer-content">
          {/* Logo and Description */}
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-circle">
                <span className="logo-text">N</span>
              </div>
              <div className="logo-info">
                <h3>Namdapha House</h3>
                <p>IIT Madras</p>
              </div>
            </div>
            <p className="footer-description">
              Experience the legacy, innovation, and community spirit of Namdapha House. 
              Join us in creating unforgettable memories and achieving excellence together.
            </p>
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a 
                  key={index} 
                  href={social.href} 
                  className="social-link"
                  aria-label={social.name}
                >
                  <span>{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          <div className="footer-links">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="footer-column">
                <h4 className="footer-title">{category}</h4>
                <ul className="footer-list">
                  {links.map((link, index) => (
                    <li key={index}>
                      <Link href={link.href} className="footer-link">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="newsletter-section">
          <div className="newsletter-content">
            <h4>Stay Updated</h4>
            <p>Get the latest news and updates from Namdapha House</p>
          </div>
          <div className="newsletter-form">
            <input 
              type="email" 
              placeholder="Enter your email"
              className="newsletter-input"
            />
            <button className="btn btn-primary newsletter-btn">
              Subscribe
            </button>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; {currentYear} Namdapha House, IIT Madras. All rights reserved.</p>
            <div className="footer-bottom-links">
              <Link href="/privacy" className="footer-bottom-link">Privacy Policy</Link>
              <Link href="/terms" className="footer-bottom-link">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: linear-gradient(135deg, var(--black) 0%, var(--primary-dark) 100%);
          color: var(--white);
          position: relative;
          overflow: hidden;
        }

        .footer-pattern {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: 
            radial-gradient(circle at 20% 30%, rgba(201, 153, 225, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(72, 0, 107, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 40% 80%, rgba(201, 153, 225, 0.03) 0%, transparent 50%);
          pointer-events: none;
        }

        .footer-content {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 4rem;
          padding: 4rem 0 3rem;
          position: relative;
        }

        .footer-brand {
          max-width: 400px;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .logo-circle {
          width: 60px;
          height: 60px;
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
          animation: rotate 4s linear infinite;
        }

        @keyframes rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .logo-text {
          font-size: 1.8rem;
          font-weight: bold;
          color: white;
          z-index: 1;
          position: relative;
        }

        .logo-info h3 {
          margin: 0;
          font-size: 1.5rem;
          background: linear-gradient(135deg, var(--white) 0%, var(--primary-light) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .logo-info p {
          margin: 0;
          color: var(--primary-light);
          font-weight: 500;
        }

        .footer-description {
          color: var(--gray-200);
          line-height: 1.6;
          margin-bottom: 2rem;
        }

        .social-links {
          display: flex;
          gap: 1rem;
        }

        .social-link {
          width: 50px;
          height: 50px;
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(201, 153, 225, 0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: all 0.3s ease;
          font-size: 1.2rem;
        }

        .social-link:hover {
          background: rgba(201, 153, 225, 0.2);
          border-color: var(--primary-light);
          transform: translateY(-3px);
        }

        .footer-links {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .footer-column {
          
        }

        .footer-title {
          color: var(--primary-light);
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 1rem;
          position: relative;
        }

        .footer-title::after {
          content: '';
          position: absolute;
          bottom: -0.5rem;
          left: 0;
          width: 30px;
          height: 2px;
          background: linear-gradient(90deg, var(--primary-purple), var(--primary-light));
        }

        .footer-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-list li {
          margin-bottom: 0.5rem;
        }

        .footer-link {
          color: var(--gray-200);
          text-decoration: none;
          transition: all 0.3s ease;
          position: relative;
          display: inline-block;
        }

        .footer-link:hover {
          color: var(--primary-light);
          transform: translateX(5px);
        }

        .newsletter-section {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(201, 153, 225, 0.2);
          border-radius: 16px;
          padding: 2rem;
          margin: 2rem 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
        }

        .newsletter-content h4 {
          color: var(--primary-light);
          margin: 0 0 0.5rem 0;
          font-size: 1.2rem;
        }

        .newsletter-content p {
          color: var(--gray-200);
          margin: 0;
        }

        .newsletter-form {
          display: flex;
          gap: 1rem;
          flex-shrink: 0;
        }

        .newsletter-input {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(201, 153, 225, 0.3);
          border-radius: 50px;
          padding: 0.8rem 1.5rem;
          color: var(--white);
          font-size: 0.9rem;
          width: 250px;
          transition: all 0.3s ease;
        }

        .newsletter-input::placeholder {
          color: var(--gray-300);
        }

        .newsletter-input:focus {
          outline: none;
          border-color: var(--primary-light);
          background: rgba(255, 255, 255, 0.15);
        }

        .newsletter-btn {
          padding: 0.8rem 1.5rem;
          font-size: 0.9rem;
          white-space: nowrap;
        }

        .footer-bottom {
          border-top: 1px solid rgba(201, 153, 225, 0.2);
          padding: 2rem 0;
        }

        .footer-bottom-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          text-align: center;
          color: var(--gray-300);
        }

        .footer-bottom-links {
          display: flex;
          gap: 2rem;
        }

        .footer-bottom-link {
          color: var(--gray-300);
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .footer-bottom-link:hover {
          color: var(--primary-light);
        }

        @media (max-width: 1024px) {
          .footer-content {
            grid-template-columns: 1fr;
            gap: 3rem;
          }

          .footer-links {
            grid-template-columns: repeat(2, 1fr);
          }

          .newsletter-section {
            flex-direction: column;
            text-align: center;
          }

          .newsletter-form {
            width: 100%;
            max-width: 400px;
          }

          .newsletter-input {
            flex: 1;
            width: auto;
          }
        }

        @media (max-width: 768px) {
          .footer-content {
            padding: 3rem 0 2rem;
          }

          .footer-links {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .newsletter-form {
            flex-direction: column;
          }

          .newsletter-input {
            width: 100%;
          }

          .footer-bottom-content {
            flex-direction: column;
            gap: 1rem;
          }

          .footer-bottom-links {
            justify-content: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;