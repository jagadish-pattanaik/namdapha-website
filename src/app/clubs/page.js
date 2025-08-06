import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export const metadata = {
  title: "House Clubs | Namdapha House",
  description: "Explore the diverse clubs, their activities, and leadership opportunities at Namdapha House",
};

export default function Clubs() {
  const clubs = [
    {
      id: 1,
      name: "Tech Innovation Club",
      category: "Technology",
      description: "Fostering innovation through technology projects, hackathons, and workshops.",
      members: 45,
      lead: "Arjun Sharma",
      activities: ["Weekly coding sessions", "Tech talks", "Project showcases", "Hackathons"],
      meetingTime: "Fridays 7:00 PM",
      achievements: ["Winner - Inter House Hackathon 2024", "Best Tech Project Award"],
      featured: true
    },
    {
      id: 2,
      name: "Cultural Arts Society",
      category: "Arts & Culture",
      description: "Celebrating creativity through music, dance, drama, and visual arts.",
      members: 60,
      lead: "Priya Menon",
      activities: ["Dance rehearsals", "Music jam sessions", "Art workshops", "Cultural events"],
      meetingTime: "Tuesdays & Thursdays 6:30 PM",
      achievements: ["Best Cultural Performance 2024", "Excellence in Arts Award"],
      featured: true
    },
    {
      id: 3,
      name: "Sports & Fitness Club",
      category: "Sports",
      description: "Promoting physical fitness and competitive spirit through various sports.",
      members: 55,
      lead: "Vikram Singh",
      activities: ["Daily fitness sessions", "Sports tournaments", "Yoga classes", "Marathon training"],
      meetingTime: "Daily 6:00 AM & 5:00 PM",
      achievements: ["Inter House Sports Championship 2024", "Fitness Challenge Winner"],
      featured: false
    },
    {
      id: 4,
      name: "Literary Society",
      category: "Literature",
      description: "Nurturing the love for literature through reading, writing, and discussions.",
      members: 35,
      lead: "Ananya Gupta",
      activities: ["Book clubs", "Poetry sessions", "Writing workshops", "Literary competitions"],
      meetingTime: "Sundays 4:00 PM",
      achievements: ["Best Literary Magazine 2024", "Poetry Competition Winner"],
      featured: false
    },
    {
      id: 5,
      name: "Environmental Club",
      category: "Environment",
      description: "Creating awareness and taking action for environmental sustainability.",
      members: 42,
      lead: "Rohan Patel",
      activities: ["Campus clean drives", "Tree plantation", "Sustainability workshops", "Eco-friendly projects"],
      meetingTime: "Saturdays 10:00 AM",
      achievements: ["Green Campus Initiative", "Sustainability Award 2024"],
      featured: false
    },
    {
      id: 6,
      name: "Photography Club",
      category: "Creative",
      description: "Capturing moments and telling stories through the lens of creativity.",
      members: 30,
      lead: "Kavya Reddy",
      activities: ["Photo walks", "Workshop sessions", "Exhibition preparation", "Photography contests"],
      meetingTime: "Wednesdays 7:00 PM",
      achievements: ["Best Photography Exhibition", "Visual Storytelling Award"],
      featured: true
    },
    {
      id: 7,
      name: "Debate & Public Speaking",
      category: "Communication",
      description: "Developing eloquence and critical thinking through debates and public speaking.",
      members: 38,
      lead: "Aditya Kumar",
      activities: ["Weekly debates", "Public speaking practice", "Mock parliaments", "Elocution contests"],
      meetingTime: "Mondays 7:30 PM",
      achievements: ["Inter College Debate Championship", "Best Speaker Award"],
      featured: false
    },
    {
      id: 8,
      name: "Social Service Club",
      category: "Service",
      description: "Making a positive impact in society through various service initiatives.",
      members: 50,
      lead: "Meera Krishnan",
      activities: ["Community outreach", "Tutoring programs", "Blood donation drives", "Awareness campaigns"],
      meetingTime: "Saturdays 2:00 PM",
      achievements: ["Community Service Excellence", "Social Impact Award 2024"],
      featured: false
    }
  ];

  const categories = ["All", "Technology", "Arts & Culture", "Sports", "Literature", "Environment", "Creative", "Communication", "Service"];

  const getCategoryColor = (category) => {
    const colors = {
      'Technology': 'rgba(72, 0, 107, 0.2)',
      'Arts & Culture': 'rgba(201, 153, 225, 0.2)',
      'Sports': 'rgba(47, 0, 70, 0.2)',
      'Literature': 'rgba(201, 153, 225, 0.15)',
      'Environment': 'rgba(72, 0, 107, 0.15)',
      'Creative': 'rgba(201, 153, 225, 0.18)',
      'Communication': 'rgba(47, 0, 70, 0.15)',
      'Service': 'rgba(72, 0, 107, 0.18)'
    };
    return colors[category] || 'rgba(255, 255, 255, 0.1)';
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'Technology': '💻',
      'Arts & Culture': '🎭',
      'Sports': '⚽',
      'Literature': '📚',
      'Environment': '🌱',
      'Creative': '📸',
      'Communication': '🎤',
      'Service': '🤝'
    };
    return icons[category] || '⭐';
  };

  return (
    <>
      <Navbar />
      <main className="clubs-page">
        {/* Hero Section */}
        <section className="clubs-hero">
          <div className="container">
            <div className="hero-content">
              <div className="hero-badge">
                <span>🏆 House Clubs</span>
              </div>
              <h1>Explore Our Vibrant Club Community</h1>
              <p>
                Discover diverse clubs where passion meets purpose. Join like-minded individuals 
                and pursue your interests while developing new skills and friendships.
              </p>
              <div className="hero-stats">
                <div className="stat">
                  <div className="number">15+</div>
                  <div className="label">Active Clubs</div>
                </div>
                <div className="stat">
                  <div className="number">350+</div>
                  <div className="label">Members</div>
                </div>
                <div className="stat">
                  <div className="number">100+</div>
                  <div className="label">Events/Year</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Clubs */}
        <section className="featured-clubs section">
          <div className="container">
            <div className="section-header">
              <h2>Featured Clubs</h2>
              <p>Spotlight on our most active and award-winning clubs</p>
            </div>

            <div className="featured-grid">
              {clubs.filter(club => club.featured).map((club) => (
                <div 
                  key={club.id}
                  className="featured-club-card"
                  style={{ background: getCategoryColor(club.category) }}
                >
                  <div className="featured-badge">Featured</div>
                  
                  <div className="club-header">
                    <div className="club-icon">{getCategoryIcon(club.category)}</div>
                    <div className="club-info">
                      <h3>{club.name}</h3>
                      <div className="club-meta">
                        <span className="category">{club.category}</span>
                        <span className="members">{club.members} members</span>
                      </div>
                    </div>
                  </div>

                  <p className="club-description">{club.description}</p>

                  <div className="club-details">
                    <div className="detail-item">
                      <span className="label">Club Lead:</span>
                      <span className="value">{club.lead}</span>
                    </div>
                    <div className="detail-item">
                      <span className="label">Meetings:</span>
                      <span className="value">{club.meetingTime}</span>
                    </div>
                  </div>

                  <div className="achievements">
                    <h4>Recent Achievements</h4>
                    <ul>
                      {club.achievements.map((achievement, index) => (
                        <li key={index}>{achievement}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="club-actions">
                    <button className="btn btn-primary">Join Club</button>
                    <button className="btn btn-secondary">Learn More</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* All Clubs */}
        <section className="all-clubs section bg-pattern">
          <div className="container">
            <div className="section-header">
              <h2>All House Clubs</h2>
              <p>Find your passion and join a community of enthusiasts</p>
            </div>

            {/* Category Filter */}
            <div className="category-filter">
              {categories.map((category) => (
                <button key={category} className="filter-btn active">
                  {category}
                </button>
              ))}
            </div>

            <div className="clubs-grid">
              {clubs.map((club) => (
                <div 
                  key={club.id}
                  className="club-card"
                  style={{ background: getCategoryColor(club.category) }}
                >
                  <div className="club-header">
                    <div className="club-icon">{getCategoryIcon(club.category)}</div>
                    <div className="club-info">
                      <h3>{club.name}</h3>
                      <span className="category">{club.category}</span>
                    </div>
                    <div className="member-count">
                      <span className="count">{club.members}</span>
                      <span className="label">members</span>
                    </div>
                  </div>

                  <p className="club-description">{club.description}</p>

                  <div className="club-lead">
                    <span className="lead-label">Club Lead:</span>
                    <span className="lead-name">{club.lead}</span>
                  </div>

                  <div className="activities">
                    <h4>Activities</h4>
                    <div className="activity-tags">
                      {club.activities.slice(0, 3).map((activity, index) => (
                        <span key={index} className="activity-tag">{activity}</span>
                      ))}
                      {club.activities.length > 3 && (
                        <span className="activity-tag more">+{club.activities.length - 3} more</span>
                      )}
                    </div>
                  </div>

                  <div className="meeting-info">
                    <span className="meeting-icon">📅</span>
                    <span>{club.meetingTime}</span>
                  </div>

                  <div className="club-actions">
                    <button className="btn btn-primary">Join Club</button>
                    <button className="btn btn-secondary">View Details</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How to Join */}
        <section className="join-process section">
          <div className="container">
            <div className="process-content">
              <div className="process-info">
                <h2>How to Join a Club</h2>
                <p>
                  Joining a club is easy and opens doors to new experiences, 
                  friendships, and skill development opportunities.
                </p>
                
                <div className="process-steps">
                  <div className="step">
                    <div className="step-number">1</div>
                    <div className="step-content">
                      <h4>Explore & Choose</h4>
                      <p>Browse through our clubs and find ones that match your interests</p>
                    </div>
                  </div>
                  <div className="step">
                    <div className="step-number">2</div>
                    <div className="step-content">
                      <h4>Attend a Meeting</h4>
                      <p>Visit a club meeting to get a feel for the community and activities</p>
                    </div>
                  </div>
                  <div className="step">
                    <div className="step-number">3</div>
                    <div className="step-content">
                      <h4>Fill Membership Form</h4>
                      <p>Complete the simple membership form and submit to the club lead</p>
                    </div>
                  </div>
                  <div className="step">
                    <div className="step-number">4</div>
                    <div className="step-content">
                      <h4>Start Participating</h4>
                      <p>Begin your journey and actively participate in club activities</p>
                    </div>
                  </div>
                </div>
                
                <button className="btn btn-primary">General Membership Form</button>
              </div>
              
              <div className="benefits-card">
                <h3>Benefits of Joining</h3>
                <div className="benefits-list">
                  <div className="benefit">
                    <span className="icon">🎯</span>
                    <span>Pursue your passions</span>
                  </div>
                  <div className="benefit">
                    <span className="icon">🤝</span>
                    <span>Build lasting friendships</span>
                  </div>
                  <div className="benefit">
                    <span className="icon">📈</span>
                    <span>Develop new skills</span>
                  </div>
                  <div className="benefit">
                    <span className="icon">🏆</span>
                    <span>Leadership opportunities</span>
                  </div>
                  <div className="benefit">
                    <span className="icon">🌟</span>
                    <span>Portfolio enhancement</span>
                  </div>
                  <div className="benefit">
                    <span className="icon">🎪</span>
                    <span>Exclusive events access</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <style jsx>{`
        .clubs-page {
          padding-top: 80px;
        }

        .clubs-hero {
          min-height: 70vh;
          display: flex;
          align-items: center;
          background: linear-gradient(135deg, var(--primary-dark) 0%, var(--black) 100%);
          position: relative;
        }

        .hero-content {
          text-align: center;
          max-width: 800px;
          margin: 0 auto;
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

        .hero-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-top: 3rem;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        .stat {
          text-align: center;
          padding: 1.5rem;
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

        .number {
          font-size: 2.5rem;
          font-weight: bold;
          color: var(--primary-light);
          margin-bottom: 0.5rem;
        }

        .label {
          color: var(--gray-200);
          font-size: 0.9rem;
        }

        .featured-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 2rem;
        }

        .featured-club-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(20px);
          border: 2px solid var(--primary-light);
          border-radius: 20px;
          padding: 2rem;
          position: relative;
          transition: all 0.3s ease;
        }

        .featured-club-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }

        .featured-badge {
          position: absolute;
          top: -1px;
          right: 2rem;
          background: linear-gradient(135deg, var(--primary-purple), var(--primary-light));
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 0 0 12px 12px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .club-header {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .club-icon {
          font-size: 3rem;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 0.75rem;
          flex-shrink: 0;
        }

        .club-info h3 {
          color: var(--white);
          margin-bottom: 0.5rem;
          font-size: 1.3rem;
        }

        .club-meta {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .category {
          background: rgba(201, 153, 225, 0.2);
          color: var(--primary-light);
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 600;
          width: fit-content;
        }

        .members {
          color: var(--gray-200);
          font-size: 0.85rem;
        }

        .club-description {
          color: var(--gray-200);
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }

        .club-details {
          margin-bottom: 1.5rem;
        }

        .detail-item {
          display: flex;
          justify-content: space-between;
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
        }

        .label {
          color: var(--gray-300);
        }

        .value {
          color: var(--white);
          font-weight: 500;
        }

        .achievements {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 8px;
          padding: 1rem;
          margin-bottom: 1.5rem;
        }

        .achievements h4 {
          color: var(--primary-light);
          margin-bottom: 0.75rem;
          font-size: 0.95rem;
        }

        .achievements ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .achievements li {
          color: var(--gray-200);
          font-size: 0.85rem;
          padding: 0.25rem 0;
          position: relative;
          padding-left: 1rem;
        }

        .achievements li::before {
          content: '🏆';
          position: absolute;
          left: 0;
          font-size: 0.8rem;
        }

        .category-filter {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 3rem;
          flex-wrap: wrap;
        }

        .filter-btn {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(201, 153, 225, 0.3);
          color: var(--gray-200);
          padding: 0.5rem 1.5rem;
          border-radius: 25px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 0.9rem;
        }

        .filter-btn:hover,
        .filter-btn.active {
          background: linear-gradient(135deg, var(--primary-purple), var(--primary-light));
          border-color: var(--primary-light);
          color: var(--white);
        }

        .clubs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2rem;
        }

        .club-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(201, 153, 225, 0.2);
          border-radius: 16px;
          padding: 1.5rem;
          transition: all 0.3s ease;
        }

        .club-card:hover {
          transform: translateY(-5px);
          border-color: var(--primary-light);
        }

        .club-card .club-header {
          margin-bottom: 1rem;
        }

        .club-card .club-icon {
          font-size: 2rem;
          padding: 0.5rem;
        }

        .club-card .club-info h3 {
          font-size: 1.1rem;
          margin-bottom: 0.25rem;
        }

        .member-count {
          text-align: center;
          background: rgba(201, 153, 225, 0.2);
          border-radius: 8px;
          padding: 0.5rem;
          min-width: 60px;
        }

        .count {
          display: block;
          font-size: 1.2rem;
          font-weight: bold;
          color: var(--primary-light);
        }

        .member-count .label {
          font-size: 0.7rem;
          color: var(--gray-300);
        }

        .club-lead {
          display: flex;
          justify-content: space-between;
          margin-bottom: 1rem;
          font-size: 0.9rem;
        }

        .lead-label {
          color: var(--gray-300);
        }

        .lead-name {
          color: var(--white);
          font-weight: 500;
        }

        .activities {
          margin-bottom: 1rem;
        }

        .activities h4 {
          color: var(--primary-light);
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
        }

        .activity-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .activity-tag {
          background: rgba(255, 255, 255, 0.1);
          color: var(--gray-200);
          padding: 0.25rem 0.5rem;
          border-radius: 12px;
          font-size: 0.75rem;
          border: 1px solid rgba(201, 153, 225, 0.2);
        }

        .activity-tag.more {
          background: rgba(201, 153, 225, 0.2);
          color: var(--primary-light);
        }

        .meeting-info {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
          color: var(--gray-200);
          font-size: 0.85rem;
        }

        .meeting-icon {
          font-size: 1rem;
        }

        .club-actions {
          display: flex;
          gap: 1rem;
        }

        .club-actions .btn {
          flex: 1;
          justify-content: center;
          font-size: 0.85rem;
          padding: 0.6rem 1rem;
        }

        .process-content {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 4rem;
          align-items: start;
        }

        .process-info h2 {
          color: var(--primary-light);
          margin-bottom: 1rem;
        }

        .process-steps {
          margin: 2rem 0;
        }

        .step {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          margin-bottom: 1.5rem;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          transition: all 0.3s ease;
        }

        .step:hover {
          background: rgba(201, 153, 225, 0.1);
          transform: translateX(5px);
        }

        .step-number {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, var(--primary-purple), var(--primary-light));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          flex-shrink: 0;
        }

        .step-content h4 {
          color: var(--white);
          margin-bottom: 0.5rem;
        }

        .step-content p {
          color: var(--gray-200);
          font-size: 0.9rem;
          margin: 0;
        }

        .benefits-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(201, 153, 225, 0.2);
          border-radius: 16px;
          padding: 2rem;
          position: sticky;
          top: 100px;
        }

        .benefits-card h3 {
          color: var(--primary-light);
          margin-bottom: 1.5rem;
          text-align: center;
        }

        .benefits-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .benefit {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 8px;
          transition: all 0.3s ease;
        }

        .benefit:hover {
          background: rgba(201, 153, 225, 0.1);
          transform: translateX(5px);
        }

        .benefit .icon {
          font-size: 1.2rem;
        }

        .benefit span:last-child {
          color: var(--gray-200);
          font-size: 0.9rem;
        }

        @media (max-width: 1024px) {
          .hero-stats {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .featured-grid,
          .clubs-grid {
            grid-template-columns: 1fr;
          }

          .process-content {
            grid-template-columns: 1fr;
            gap: 3rem;
          }

          .benefits-card {
            position: static;
          }
        }

        @media (max-width: 768px) {
          .club-actions {
            flex-direction: column;
          }

          .category-filter {
            gap: 0.5rem;
          }

          .filter-btn {
            padding: 0.4rem 1rem;
            font-size: 0.8rem;
          }

          .step {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </>
  );
}