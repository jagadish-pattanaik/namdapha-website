import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export const metadata = {
  title: "About Us | Namdapha House",
  description: "Discover the rich history, vision, values, and legacy of Namdapha House at IIT Madras",
};

export default function About() {
  return (
    <>
      <Navbar />
      <main className="about-page">
        {/* Hero Section */}
        <section className="about-hero">
          <div className="container">
            <div className="hero-content">
              <div className="hero-badge">
                <span>🏛️ Our Legacy</span>
              </div>
              <h1>About Namdapha House</h1>
              <p>
                A legacy of excellence, innovation, and community spirit that has shaped 
                generations of leaders at IIT Madras.
              </p>
            </div>
          </div>
          <div className="hero-pattern"></div>
        </section>

        {/* House History Section */}
        <section className="history-section section">
          <div className="container">
            <div className="section-header">
              <h2>House History & Rankings</h2>
              <p>Celebrating decades of achievements and consistent excellence</p>
            </div>
            
            <div className="history-grid">
              <div className="history-content">
                <h3>Our Journey</h3>
                <p>
                  Established as one of the premier student houses at IIT Madras, Namdapha House 
                  has been a symbol of academic excellence, cultural vibrancy, and leadership 
                  development for over three decades.
                </p>
                <p>
                  Named after the Namdapha National Park, our house embodies the spirit of 
                  biodiversity, harmony, and sustainable growth - values that reflect in our 
                  diverse community and holistic approach to student development.
                </p>
                
                <div className="milestones">
                  <div className="milestone">
                    <div className="milestone-year">1990</div>
                    <div className="milestone-content">
                      <h4>Foundation</h4>
                      <p>Namdapha House was established as part of the student housing system</p>
                    </div>
                  </div>
                  <div className="milestone">
                    <div className="milestone-year">2010</div>
                    <div className="milestone-content">
                      <h4>Digital Era</h4>
                      <p>Pioneered technology initiatives and digital innovation programs</p>
                    </div>
                  </div>
                  <div className="milestone">
                    <div className="milestone-year">2020</div>
                    <div className="milestone-content">
                      <h4>Excellence Recognition</h4>
                      <p>Achieved top rankings in multiple inter-house competitions</p>
                    </div>
                  </div>
                  <div className="milestone">
                    <div className="milestone-year">2025</div>
                    <div className="milestone-content">
                      <h4>Modern Renaissance</h4>
                      <p>Launched comprehensive website and digital community platform</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="rankings-card">
                <h3>Recent Rankings & Achievements</h3>
                <div className="ranking-items">
                  <div className="ranking-item">
                    <div className="rank-badge">🥇 #1</div>
                    <div className="rank-content">
                      <h4>Cultural Excellence</h4>
                      <p>Inter-House Cultural Championship 2024</p>
                    </div>
                  </div>
                  <div className="ranking-item">
                    <div className="rank-badge">🥈 #2</div>
                    <div className="rank-content">
                      <h4>Academic Performance</h4>
                      <p>Overall Academic Rankings 2024</p>
                    </div>
                  </div>
                  <div className="ranking-item">
                    <div className="rank-badge">🥇 #1</div>
                    <div className="rank-content">
                      <h4>Innovation Awards</h4>
                      <p>Tech Innovation Competition 2024</p>
                    </div>
                  </div>
                  <div className="ranking-item">
                    <div className="rank-badge">🥉 #3</div>
                    <div className="rank-content">
                      <h4>Sports Championship</h4>
                      <p>Inter-House Sports Meet 2024</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Values Section */}
        <section className="vision-section section bg-pattern">
          <div className="container">
            <div className="vision-grid">
              <div className="vision-content">
                <h2>Vision & Values</h2>
                <p className="vision-subtitle">
                  Guiding principles that shape our community and drive our success
                </p>
                
                <div className="vision-statement">
                  <h3>Our Vision</h3>
                  <p>
                    To be a beacon of excellence in holistic education, fostering innovation, 
                    leadership, and character development while building a supportive community 
                    that empowers every member to achieve their fullest potential.
                  </p>
                </div>
                
                <div className="mission-statement">
                  <h3>Our Mission</h3>
                  <p>
                    Creating an environment where academic excellence meets personal growth, 
                    where diverse talents are celebrated, and where every member contributes 
                    to a legacy of innovation and community service.
                  </p>
                </div>
              </div>
              
              <div className="values-grid">
                <div className="value-card">
                  <div className="value-icon">🎯</div>
                  <h4>Excellence</h4>
                  <p>Striving for the highest standards in academics, leadership, and character</p>
                </div>
                <div className="value-card">
                  <div className="value-icon">💡</div>
                  <h4>Innovation</h4>
                  <p>Embracing creativity and pioneering solutions to tomorrow's challenges</p>
                </div>
                <div className="value-card">
                  <div className="value-icon">🤝</div>
                  <h4>Community</h4>
                  <p>Building strong bonds and supporting each member's journey to success</p>
                </div>
                <div className="value-card">
                  <div className="value-icon">🌱</div>
                  <h4>Growth</h4>
                  <p>Continuous learning and development in all aspects of life</p>
                </div>
                <div className="value-card">
                  <div className="value-icon">🎭</div>
                  <h4>Diversity</h4>
                  <p>Celebrating varied perspectives and talents from all backgrounds</p>
                </div>
                <div className="value-card">
                  <div className="value-icon">⚖️</div>
                  <h4>Integrity</h4>
                  <p>Upholding honesty, fairness, and ethical behavior in all endeavors</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Legacy Archive Section */}
        <section className="legacy-section section">
          <div className="container">
            <div className="section-header">
              <div className="section-badge">
                <span>✨ Featured</span>
              </div>
              <h2>Namdapha Legacy Archive</h2>
              <p>
                Preserving memories, achievements, and stories that define our house culture
              </p>
            </div>
            
            <div className="legacy-grid">
              <div className="legacy-category">
                <div className="category-header">
                  <h3>Hall of Fame</h3>
                  <p>Celebrating our distinguished alumni and their achievements</p>
                </div>
                <div className="legacy-items">
                  <div className="legacy-item">
                    <div className="item-icon">🏆</div>
                    <div className="item-content">
                      <h4>Alumni Achievements</h4>
                      <p>Track records of our graduates in various fields</p>
                    </div>
                  </div>
                  <div className="legacy-item">
                    <div className="item-icon">👨‍🎓</div>
                    <div className="item-content">
                      <h4>Notable Personalities</h4>
                      <p>Stories of leaders who started their journey here</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="legacy-category">
                <div className="category-header">
                  <h3>Historic Moments</h3>
                  <p>Capturing the defining moments of our house history</p>
                </div>
                <div className="legacy-items">
                  <div className="legacy-item">
                    <div className="item-icon">📸</div>
                    <div className="item-content">
                      <h4>Photo Chronicles</h4>
                      <p>Visual journey through decades of house life</p>
                    </div>
                  </div>
                  <div className="legacy-item">
                    <div className="item-icon">📜</div>
                    <div className="item-content">
                      <h4>Historic Documents</h4>
                      <p>Original charters, awards, and significant papers</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="legacy-category">
                <div className="category-header">
                  <h3>Cultural Heritage</h3>
                  <p>Traditions and customs that make us unique</p>
                </div>
                <div className="legacy-items">
                  <div className="legacy-item">
                    <div className="item-icon">🎨</div>
                    <div className="item-content">
                      <h4>Art & Culture</h4>
                      <p>Creative expressions and cultural contributions</p>
                    </div>
                  </div>
                  <div className="legacy-item">
                    <div className="item-icon">🎉</div>
                    <div className="item-content">
                      <h4>Traditions</h4>
                      <p>Annual celebrations and house customs</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="archive-cta">
              <div className="cta-content">
                <h3>Contribute to Our Archive</h3>
                <p>
                  Help us preserve our legacy by sharing your memories, photos, and stories
                </p>
                <button className="btn btn-primary">
                  <span>Submit Your Memory</span>
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <style jsx>{`
        .about-page {
          padding-top: 80px;
        }

        .about-hero {
          min-height: 70vh;
          display: flex;
          align-items: center;
          position: relative;
          background: linear-gradient(135deg, var(--primary-dark) 0%, var(--black) 100%);
          overflow: hidden;
        }

        .hero-pattern {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: 
            radial-gradient(circle at 70% 30%, rgba(201, 153, 225, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 30% 70%, rgba(72, 0, 107, 0.1) 0%, transparent 50%);
          pointer-events: none;
        }

        .hero-content {
          text-align: center;
          max-width: 800px;
          margin: 0 auto;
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
        }

        .hero-content h1 {
          margin-bottom: 1.5rem;
        }

        .hero-content p {
          font-size: 1.2rem;
          color: var(--gray-200);
          max-width: 600px;
          margin: 0 auto;
        }

        .history-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 4rem;
          align-items: start;
        }

        .history-content h3 {
          color: var(--primary-light);
          margin-bottom: 1.5rem;
        }

        .history-content p {
          margin-bottom: 1.5rem;
          line-height: 1.7;
        }

        .milestones {
          margin-top: 3rem;
        }

        .milestone {
          display: flex;
          gap: 2rem;
          margin-bottom: 2rem;
          padding: 1.5rem;
          background: rgba(255, 255, 255, 0.05);
          border-left: 4px solid var(--primary-light);
          border-radius: 8px;
          transition: all 0.3s ease;
        }

        .milestone:hover {
          background: rgba(201, 153, 225, 0.1);
          transform: translateX(5px);
        }

        .milestone-year {
          font-size: 1.5rem;
          font-weight: bold;
          color: var(--primary-light);
          min-width: 80px;
        }

        .milestone-content h4 {
          color: var(--white);
          margin-bottom: 0.5rem;
        }

        .milestone-content p {
          color: var(--gray-200);
          margin: 0;
        }

        .rankings-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(201, 153, 225, 0.2);
          border-radius: 16px;
          padding: 2rem;
          position: sticky;
          top: 100px;
        }

        .rankings-card h3 {
          color: var(--primary-light);
          margin-bottom: 2rem;
          text-align: center;
        }

        .ranking-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          margin-bottom: 1rem;
          transition: all 0.3s ease;
        }

        .ranking-item:hover {
          background: rgba(201, 153, 225, 0.1);
          transform: translateY(-2px);
        }

        .rank-badge {
          font-size: 1.2rem;
          font-weight: bold;
          padding: 0.5rem;
          background: rgba(201, 153, 225, 0.2);
          border-radius: 8px;
          min-width: 60px;
          text-align: center;
        }

        .rank-content h4 {
          color: var(--white);
          margin-bottom: 0.25rem;
          font-size: 0.95rem;
        }

        .rank-content p {
          color: var(--gray-300);
          font-size: 0.85rem;
          margin: 0;
        }

        .vision-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: start;
        }

        .vision-subtitle {
          color: var(--gray-200);
          font-size: 1.1rem;
          margin-bottom: 3rem;
        }

        .vision-statement,
        .mission-statement {
          margin-bottom: 3rem;
          padding: 2rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          border-left: 4px solid var(--primary-light);
        }

        .vision-statement h3,
        .mission-statement h3 {
          color: var(--primary-light);
          margin-bottom: 1rem;
        }

        .vision-statement p,
        .mission-statement p {
          line-height: 1.7;
          margin: 0;
        }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }

        .value-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(201, 153, 225, 0.2);
          border-radius: 12px;
          padding: 1.5rem;
          text-align: center;
          transition: all 0.3s ease;
        }

        .value-card:hover {
          transform: translateY(-5px);
          border-color: var(--primary-light);
          background: rgba(201, 153, 225, 0.1);
        }

        .value-icon {
          font-size: 2rem;
          margin-bottom: 1rem;
          display: block;
        }

        .value-card h4 {
          color: var(--primary-light);
          margin-bottom: 0.75rem;
        }

        .value-card p {
          color: var(--gray-200);
          font-size: 0.9rem;
          line-height: 1.5;
          margin: 0;
        }

        .legacy-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2rem;
          margin-bottom: 4rem;
        }

        .legacy-category {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(201, 153, 225, 0.2);
          border-radius: 16px;
          padding: 2rem;
          transition: all 0.3s ease;
        }

        .legacy-category:hover {
          transform: translateY(-5px);
          border-color: var(--primary-light);
        }

        .category-header {
          margin-bottom: 2rem;
          text-align: center;
        }

        .category-header h3 {
          color: var(--primary-light);
          margin-bottom: 0.5rem;
        }

        .category-header p {
          color: var(--gray-200);
          font-size: 0.9rem;
          margin: 0;
        }

        .legacy-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 8px;
          margin-bottom: 1rem;
          transition: all 0.3s ease;
        }

        .legacy-item:hover {
          background: rgba(201, 153, 225, 0.1);
          transform: translateX(5px);
        }

        .item-icon {
          font-size: 1.5rem;
          width: 40px;
          text-align: center;
        }

        .item-content h4 {
          color: var(--white);
          margin-bottom: 0.25rem;
          font-size: 0.95rem;
        }

        .item-content p {
          color: var(--gray-300);
          font-size: 0.85rem;
          margin: 0;
        }

        .archive-cta {
          background: linear-gradient(135deg, var(--primary-purple), var(--primary-light));
          border-radius: 16px;
          padding: 3rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .archive-cta::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.1) 50%, transparent 70%);
          transform: translateX(-100%);
          transition: transform 0.6s ease;
        }

        .archive-cta:hover::before {
          transform: translateX(100%);
        }

        .cta-content {
          position: relative;
          z-index: 1;
        }

        .cta-content h3 {
          color: var(--white);
          margin-bottom: 1rem;
        }

        .cta-content p {
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 2rem;
          max-width: 500px;
          margin-left: auto;
          margin-right: auto;
        }

        .btn svg {
          width: 20px;
          height: 20px;
          transition: transform 0.3s ease;
        }

        .btn:hover svg {
          transform: translateX(5px);
        }

        @media (max-width: 1024px) {
          .history-grid,
          .vision-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }

          .rankings-card {
            position: static;
          }

          .values-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .about-hero {
            min-height: 60vh;
            padding: 2rem 0;
          }

          .milestone {
            flex-direction: column;
            gap: 1rem;
          }

          .milestone-year {
            min-width: auto;
          }

          .legacy-grid {
            grid-template-columns: 1fr;
          }

          .archive-cta {
            padding: 2rem;
          }
        }
      `}</style>
    </>
  );
}