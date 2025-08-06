import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export const metadata = {
  title: "Events | Namdapha House",
  description: "Discover upcoming events and explore past highlights from Namdapha House at IIT Madras",
};

export default function Events() {
  const upcomingEvents = [
    {
      id: 1,
      title: "Namdapha Cultural Night",
      date: "2025-01-15",
      time: "7:00 PM",
      venue: "Main Auditorium",
      category: "Cultural",
      description: "An evening celebrating diverse cultures with music, dance, and drama performances by house members.",
      registrations: 156,
      maxRegistrations: 200,
      featured: true
    },
    {
      id: 2,
      title: "Tech Innovation Summit",
      date: "2025-01-22",
      time: "2:00 PM",
      venue: "Conference Hall",
      category: "Technology",
      description: "Showcase of innovative projects and ideas from Namdapha House members.",
      registrations: 89,
      maxRegistrations: 150,
      featured: false
    },
    {
      id: 3,
      title: "Inter-House Sports Championship",
      date: "2025-02-05",
      time: "9:00 AM",
      venue: "Sports Complex",
      category: "Sports",
      description: "Annual sports competition featuring multiple events and team challenges.",
      registrations: 234,
      maxRegistrations: 300,
      featured: true
    }
  ];

  const pastEvents = [
    {
      id: 4,
      title: "Namdapha Freshers' Welcome",
      date: "2024-12-10",
      venue: "House Lounge",
      category: "Social",
      description: "Grand welcome ceremony for new house members with cultural performances.",
      participants: 180,
      rating: 4.8,
      highlights: ["Welcome ceremony", "Cultural performances", "Networking session"]
    },
    {
      id: 5,
      title: "Research Paper Presentation",
      date: "2024-11-28",
      venue: "Seminar Hall",
      category: "Academic",
      description: "Platform for members to present their research work and innovations.",
      participants: 95,
      rating: 4.6,
      highlights: ["15 research presentations", "Expert panel discussion", "Awards ceremony"]
    },
    {
      id: 6,
      title: "House Music Festival",
      date: "2024-11-15",
      venue: "Open Amphitheater",
      category: "Cultural",
      description: "Three-day music festival featuring various genres and talented performers.",
      participants: 320,
      rating: 4.9,
      highlights: ["20+ performances", "Multiple genres", "Open mic sessions"]
    }
  ];

  const categories = ["All", "Cultural", "Technology", "Sports", "Academic", "Social"];

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Cultural': 'rgba(201, 153, 225, 0.2)',
      'Technology': 'rgba(72, 0, 107, 0.2)',
      'Sports': 'rgba(47, 0, 70, 0.2)',
      'Social': 'rgba(201, 153, 225, 0.15)',
      'Academic': 'rgba(72, 0, 107, 0.15)'
    };
    return colors[category] || 'rgba(255, 255, 255, 0.1)';
  };

  return (
    <>
      <Navbar />
      <main className="events-page">
        {/* Hero Section */}
        <section className="events-hero">
          <div className="container">
            <div className="hero-content">
              <div className="hero-badge">
                <span>🎉 Events & Activities</span>
              </div>
              <h1>Namdapha House Events</h1>
              <p>
                Join us in creating unforgettable memories through our diverse range of 
                cultural, academic, and social events throughout the year.
              </p>
            </div>
          </div>
          <div className="hero-pattern"></div>
        </section>

        {/* Upcoming Events */}
        <section className="upcoming-events section">
          <div className="container">
            <div className="section-header">
              <h2>Upcoming Events</h2>
              <p>Don't miss out on these exciting upcoming activities</p>
            </div>

            <div className="events-grid">
              {upcomingEvents.map((event) => (
                <div 
                  key={event.id}
                  className={`event-card upcoming ${event.featured ? 'featured' : ''}`}
                  style={{ background: getCategoryColor(event.category) }}
                >
                  {event.featured && <div className="featured-badge">Featured</div>}
                  
                  <div className="event-header">
                    <div className="event-date">
                      <div className="month">{new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}</div>
                      <div className="day">{new Date(event.date).getDate()}</div>
                    </div>
                    <div className="event-category">{event.category}</div>
                  </div>

                  <div className="event-content">
                    <h3>{event.title}</h3>
                    <div className="event-details">
                      <div className="detail">
                        <span className="icon">🕒</span>
                        <span>{event.time}</span>
                      </div>
                      <div className="detail">
                        <span className="icon">📍</span>
                        <span>{event.venue}</span>
                      </div>
                    </div>
                    <p>{event.description}</p>
                    
                    <div className="registration-status">
                      <div className="status-bar">
                        <div 
                          className="status-fill"
                          style={{ width: `${(event.registrations / event.maxRegistrations) * 100}%` }}
                        ></div>
                      </div>
                      <div className="status-text">
                        <span>{event.registrations} registered</span>
                        <span>{event.maxRegistrations - event.registrations} spots left</span>
                      </div>
                    </div>
                  </div>

                  <div className="event-actions">
                    <button className="btn btn-primary">Register Now</button>
                    <button className="btn btn-secondary">Learn More</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Past Events */}
        <section className="past-events section bg-pattern">
          <div className="container">
            <div className="section-header">
              <h2>Past Event Highlights</h2>
              <p>Relive the memorable moments from our recent events</p>
            </div>

            {/* Category Filter */}
            <div className="category-filter">
              {categories.map((category) => (
                <button key={category} className="filter-btn active">
                  {category}
                </button>
              ))}
            </div>

            <div className="past-events-grid">
              {pastEvents.map((event) => (
                <div 
                  key={event.id}
                  className="past-event-card"
                  style={{ background: getCategoryColor(event.category) }}
                >
                  <div className="event-image">
                    <div className="image-placeholder">
                      <span className="image-icon">📸</span>
                    </div>
                    <div className="event-rating">
                      <div className="stars">
                        {[...Array(5)].map((_, i) => (
                          <span 
                            key={i} 
                            className={`star ${i < Math.floor(event.rating) ? 'filled' : ''}`}
                          >
                            ⭐
                          </span>
                        ))}
                      </div>
                      <span className="rating-text">{event.rating}</span>
                    </div>
                  </div>

                  <div className="event-content">
                    <div className="event-meta">
                      <span className="category">{event.category}</span>
                      <span className="date">{formatDate(event.date)}</span>
                    </div>
                    
                    <h3>{event.title}</h3>
                    <p>{event.description}</p>
                    
                    <div className="event-stats">
                      <div className="stat">
                        <span className="icon">👥</span>
                        <span>{event.participants} participants</span>
                      </div>
                      <div className="stat">
                        <span className="icon">📍</span>
                        <span>{event.venue}</span>
                      </div>
                    </div>

                    {event.highlights && (
                      <div className="highlights">
                        <h4>Highlights:</h4>
                        <ul>
                          {event.highlights.map((highlight, index) => (
                            <li key={index}>{highlight}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="event-actions">
                    <button className="btn btn-secondary">View Gallery</button>
                    <button className="btn btn-secondary">Read More</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Event Calendar Preview */}
        <section className="calendar-preview section">
          <div className="container">
            <div className="calendar-content">
              <div className="calendar-info">
                <h2>Event Calendar</h2>
                <p>
                  Stay updated with all our events throughout the academic year. 
                  Subscribe to our calendar to never miss an event!
                </p>
                <div className="calendar-features">
                  <div className="feature">
                    <span className="icon">📅</span>
                    <span>Monthly event schedules</span>
                  </div>
                  <div className="feature">
                    <span className="icon">🔔</span>
                    <span>Event reminders</span>
                  </div>
                  <div className="feature">
                    <span className="icon">📱</span>
                    <span>Mobile calendar sync</span>
                  </div>
                </div>
                <button className="btn btn-primary">Subscribe to Calendar</button>
              </div>
              
              <div className="calendar-placeholder">
                <div className="calendar-header">
                  <h3>January 2025</h3>
                  <div className="nav-buttons">
                    <button>‹</button>
                    <button>›</button>
                  </div>
                </div>
                <div className="calendar-grid">
                  <div className="calendar-day header">Sun</div>
                  <div className="calendar-day header">Mon</div>
                  <div className="calendar-day header">Tue</div>
                  <div className="calendar-day header">Wed</div>
                  <div className="calendar-day header">Thu</div>
                  <div className="calendar-day header">Fri</div>
                  <div className="calendar-day header">Sat</div>
                  
                  {[...Array(31)].map((_, i) => (
                    <div 
                      key={i} 
                      className={`calendar-day ${i === 14 || i === 21 ? 'event-day' : ''}`}
                    >
                      {i + 1}
                      {i === 14 && <div className="event-dot"></div>}
                      {i === 21 && <div className="event-dot"></div>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <style jsx>{`
        .events-page {
          padding-top: 80px;
        }

        .events-hero {
          min-height: 60vh;
          display: flex;
          align-items: center;
          background: linear-gradient(135deg, var(--primary-dark) 0%, var(--black) 100%);
          position: relative;
          overflow: hidden;
        }

        .hero-pattern {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: 
            radial-gradient(circle at 80% 20%, rgba(201, 153, 225, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 20% 80%, rgba(72, 0, 107, 0.1) 0%, transparent 50%);
          pointer-events: none;
        }

        .hero-content {
          text-align: center;
          max-width: 700px;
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

        .events-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 2rem;
        }

        .event-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(201, 153, 225, 0.2);
          border-radius: 20px;
          padding: 2rem;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .event-card:hover {
          transform: translateY(-10px);
          border-color: var(--primary-light);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }

        .event-card.featured {
          border: 2px solid var(--primary-light);
        }

        .featured-badge {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: linear-gradient(135deg, var(--primary-purple), var(--primary-light));
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .event-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1.5rem;
        }

        .event-date {
          text-align: center;
          background: rgba(201, 153, 225, 0.2);
          border-radius: 12px;
          padding: 0.75rem;
          min-width: 80px;
        }

        .month {
          color: var(--primary-light);
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
        }

        .day {
          color: var(--white);
          font-size: 1.5rem;
          font-weight: bold;
          line-height: 1;
        }

        .event-category {
          background: rgba(72, 0, 107, 0.3);
          color: var(--primary-light);
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .event-content h3 {
          color: var(--white);
          margin-bottom: 1rem;
          font-size: 1.3rem;
        }

        .event-details {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .detail {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--gray-200);
          font-size: 0.9rem;
        }

        .icon {
          font-size: 1rem;
        }

        .event-content p {
          color: var(--gray-200);
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }

        .registration-status {
          margin-bottom: 1.5rem;
        }

        .status-bar {
          width: 100%;
          height: 6px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 3px;
          overflow: hidden;
          margin-bottom: 0.5rem;
        }

        .status-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--primary-purple), var(--primary-light));
          transition: width 0.5s ease;
        }

        .status-text {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          color: var(--gray-200);
        }

        .event-actions {
          display: flex;
          gap: 1rem;
        }

        .event-actions .btn {
          flex: 1;
          justify-content: center;
          font-size: 0.9rem;
          padding: 0.75rem 1rem;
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

        .past-events-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2rem;
        }

        .past-event-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(201, 153, 225, 0.2);
          border-radius: 16px;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .past-event-card:hover {
          transform: translateY(-5px);
          border-color: var(--primary-light);
        }

        .event-image {
          position: relative;
          height: 200px;
          background: linear-gradient(135deg, var(--primary-dark), var(--primary-purple));
        }

        .image-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .image-icon {
          font-size: 3rem;
          opacity: 0.5;
        }

        .event-rating {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(10px);
          padding: 0.5rem;
          border-radius: 8px;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .stars {
          display: flex;
          gap: 0.1rem;
        }

        .star {
          font-size: 0.8rem;
          opacity: 0.3;
        }

        .star.filled {
          opacity: 1;
        }

        .rating-text {
          color: var(--white);
          font-size: 0.8rem;
          font-weight: 600;
        }

        .past-event-card .event-content {
          padding: 1.5rem;
        }

        .event-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .event-meta .category {
          background: rgba(201, 153, 225, 0.2);
          color: var(--primary-light);
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .event-meta .date {
          color: var(--gray-300);
          font-size: 0.85rem;
        }

        .event-stats {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .stat {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--gray-200);
          font-size: 0.9rem;
        }

        .highlights {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 8px;
          padding: 1rem;
          margin-bottom: 1rem;
        }

        .highlights h4 {
          color: var(--primary-light);
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
        }

        .highlights ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .highlights li {
          color: var(--gray-200);
          font-size: 0.85rem;
          padding: 0.25rem 0;
          position: relative;
          padding-left: 1rem;
        }

        .highlights li::before {
          content: '•';
          color: var(--primary-light);
          position: absolute;
          left: 0;
        }

        .calendar-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .calendar-info h2 {
          color: var(--primary-light);
          margin-bottom: 1rem;
        }

        .calendar-features {
          margin: 2rem 0;
        }

        .feature {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1rem;
          color: var(--gray-200);
        }

        .calendar-placeholder {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(201, 153, 225, 0.2);
          border-radius: 16px;
          padding: 2rem;
        }

        .calendar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .calendar-header h3 {
          color: var(--white);
          margin: 0;
        }

        .nav-buttons {
          display: flex;
          gap: 0.5rem;
        }

        .nav-buttons button {
          background: rgba(201, 153, 225, 0.2);
          border: none;
          color: var(--primary-light);
          width: 30px;
          height: 30px;
          border-radius: 50%;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .nav-buttons button:hover {
          background: var(--primary-light);
          color: var(--primary-dark);
        }

        .calendar-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 1px;
        }

        .calendar-day {
          aspect-ratio: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          font-size: 0.85rem;
          border-radius: 4px;
          transition: all 0.3s ease;
        }

        .calendar-day.header {
          background: rgba(201, 153, 225, 0.2);
          color: var(--primary-light);
          font-weight: 600;
          aspect-ratio: auto;
          padding: 0.5rem 0;
        }

        .calendar-day:not(.header) {
          color: var(--gray-200);
          cursor: pointer;
        }

        .calendar-day:not(.header):hover {
          background: rgba(201, 153, 225, 0.1);
          color: var(--white);
        }

        .calendar-day.event-day {
          background: rgba(201, 153, 225, 0.2);
          color: var(--primary-light);
          font-weight: 600;
        }

        .event-dot {
          position: absolute;
          bottom: 2px;
          right: 2px;
          width: 4px;
          height: 4px;
          background: var(--primary-light);
          border-radius: 50%;
        }

        @media (max-width: 1024px) {
          .events-grid {
            grid-template-columns: 1fr;
          }

          .calendar-content {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }

        @media (max-width: 768px) {
          .event-actions {
            flex-direction: column;
          }

          .calendar-grid {
            font-size: 0.75rem;
          }

          .category-filter {
            gap: 0.5rem;
          }

          .filter-btn {
            padding: 0.4rem 1rem;
            font-size: 0.8rem;
          }
        }
      `}</style>
    </>
  );
}