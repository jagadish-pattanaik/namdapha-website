'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const FeaturedSection = () => {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [visibleCards, setVisibleCards] = useState([]);

  // Mock data for events
  const upcomingEvents = [
    {
      id: 1,
      title: "Namdapha Cultural Night",
      date: "2025-01-15",
      time: "7:00 PM",
      venue: "Main Auditorium",
      category: "Cultural",
      image: "/api/placeholder/400/250",
      description: "An evening celebrating diverse cultures with music, dance, and drama performances by house members.",
      registrations: 156,
      maxRegistrations: 200
    },
    {
      id: 2,
      title: "Tech Innovation Summit",
      date: "2025-01-22",
      time: "2:00 PM",
      venue: "Conference Hall",
      category: "Technology",
      image: "/api/placeholder/400/250",
      description: "Showcase of innovative projects and ideas from Namdapha House members.",
      registrations: 89,
      maxRegistrations: 150
    },
    {
      id: 3,
      title: "Inter-House Sports Championship",
      date: "2025-02-05",
      time: "9:00 AM",
      venue: "Sports Complex",
      category: "Sports",
      image: "/api/placeholder/400/250",
      description: "Annual sports competition featuring multiple events and team challenges.",
      registrations: 234,
      maxRegistrations: 300
    }
  ];

  const pastEvents = [
    {
      id: 4,
      title: "Namdapha Freshers' Welcome",
      date: "2024-12-10",
      venue: "House Lounge",
      category: "Social",
      image: "/api/placeholder/400/250",
      description: "Grand welcome ceremony for new house members with cultural performances.",
      participants: 180,
      rating: 4.8
    },
    {
      id: 5,
      title: "Research Paper Presentation",
      date: "2024-11-28",
      venue: "Seminar Hall",
      category: "Academic",
      image: "/api/placeholder/400/250",
      description: "Platform for members to present their research work and innovations.",
      participants: 95,
      rating: 4.6
    },
    {
      id: 6,
      title: "House Music Festival",
      date: "2024-11-15",
      venue: "Open Amphitheater",
      category: "Cultural",
      image: "/api/placeholder/400/250",
      description: "Three-day music festival featuring various genres and talented performers.",
      participants: 320,
      rating: 4.9
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardId = entry.target.getAttribute('data-card-id');
            setVisibleCards(prev => [...new Set([...prev, cardId])]);
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = document.querySelectorAll('.event-card');
    cards.forEach(card => observer.observe(card));

    return () => observer.disconnect();
  }, [activeTab]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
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

  const currentEvents = activeTab === 'upcoming' ? upcomingEvents : pastEvents;

  return (
    <section className="featured-section section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <span>✨ Featured Events</span>
          </div>
          <h2 className="section-title">
            Experience the Spirit of <span className="highlight">Namdapha</span>
          </h2>
          <p className="section-description">
            Discover upcoming events and relive the memorable moments that make 
            Namdapha House a vibrant community of excellence and innovation.
          </p>
        </div>

        {/* Tabs */}
        <div className="tabs-container">
          <div className="tabs">
            <button 
              className={`tab ${activeTab === 'upcoming' ? 'active' : ''}`}
              onClick={() => setActiveTab('upcoming')}
            >
              <span className="tab-icon">🚀</span>
              <span>Upcoming Events</span>
              <span className="tab-count">{upcomingEvents.length}</span>
            </button>
            <button 
              className={`tab ${activeTab === 'past' ? 'active' : ''}`}
              onClick={() => setActiveTab('past')}
            >
              <span className="tab-icon">⭐</span>
              <span>Past Highlights</span>
              <span className="tab-count">{pastEvents.length}</span>
            </button>
          </div>
        </div>

        {/* Events Grid */}
        <div className="events-grid">
          {currentEvents.map((event, index) => (
            <div 
              key={event.id}
              data-card-id={event.id}
              className={`event-card ${visibleCards.includes(event.id.toString()) ? 'visible' : ''}`}
              style={{ 
                animationDelay: `${index * 0.1}s`,
                background: getCategoryColor(event.category)
              }}
            >
              <div className="card-image">
                <div className="image-placeholder">
                  <span className="image-icon">🎉</span>
                </div>
                <div className="card-category">
                  {event.category}
                </div>
                {activeTab === 'upcoming' && (
                  <div className="registration-status">
                    <div className="status-bar">
                      <div 
                        className="status-fill"
                        style={{ 
                          width: `${(event.registrations / event.maxRegistrations) * 100}%` 
                        }}
                      ></div>
                    </div>
                    <span className="status-text">
                      {event.registrations}/{event.maxRegistrations} registered
                    </span>
                  </div>
                )}
                {activeTab === 'past' && (
                  <div className="event-rating">
                    <div className="rating-stars">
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
                )}
              </div>

              <div className="card-content">
                <div className="card-header">
                  <h3 className="card-title">{event.title}</h3>
                  <div className="card-date">
                    <span className="date">{formatDate(event.date)}</span>
                    {event.time && <span className="time">{event.time}</span>}
                  </div>
                </div>

                <div className="card-details">
                  <div className="detail-item">
                    <span className="detail-icon">📍</span>
                    <span>{event.venue}</span>
                  </div>
                  {activeTab === 'past' && (
                    <div className="detail-item">
                      <span className="detail-icon">👥</span>
                      <span>{event.participants} participants</span>
                    </div>
                  )}
                </div>

                <p className="card-description">
                  {event.description}
                </p>

                <div className="card-actions">
                  {activeTab === 'upcoming' ? (
                    <>
                      <Link href={`/events/${event.id}`} className="btn btn-primary card-btn">
                        Register Now
                      </Link>
                      <Link href={`/events/${event.id}`} className="btn btn-secondary card-btn-secondary">
                        Learn More
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link href={`/events/${event.id}`} className="btn btn-secondary card-btn">
                        View Gallery
                      </Link>
                      <Link href={`/events/${event.id}`} className="btn btn-secondary card-btn-secondary">
                        Read Highlights
                      </Link>
                    </>
                  )}
                </div>
              </div>

              <div className="card-glow"></div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="section-footer">
          <Link href="/events" className="btn btn-primary view-all-btn">
            <span>View All Events</span>
            <svg className="btn-arrow" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </Link>
        </div>
      </div>

      <style jsx>{`
        .featured-section {
          background: linear-gradient(135deg, var(--black) 0%, var(--primary-dark) 100%);
          position: relative;
          overflow: hidden;
        }

        .featured-section::before {
          content: '';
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

        .section-header {
          text-align: center;
          margin-bottom: 4rem;
          position: relative;
          z-index: 1;
        }

        .section-badge {
          display: inline-flex;
          align-items: center;
          background: rgba(201, 153, 225, 0.1);
          border: 1px solid rgba(201, 153, 225, 0.3);
          border-radius: 50px;
          padding: 0.5rem 1rem;
          margin-bottom: 1.5rem;
          font-size: 0.9rem;
          color: var(--primary-light);
        }

        .section-title {
          margin-bottom: 1.5rem;
        }

        .highlight {
          background: linear-gradient(135deg, var(--primary-purple) 0%, var(--primary-light) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .section-description {
          max-width: 600px;
          margin: 0 auto;
          font-size: 1.1rem;
          color: var(--gray-200);
        }

        .tabs-container {
          display: flex;
          justify-content: center;
          margin-bottom: 3rem;
          position: relative;
          z-index: 1;
        }

        .tabs {
          display: flex;
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(201, 153, 225, 0.2);
          border-radius: 12px;
          padding: 0.5rem;
          gap: 0.5rem;
        }

        .tab {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: none;
          border: none;
          color: var(--gray-200);
          padding: 1rem 1.5rem;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 500;
          position: relative;
        }

        .tab.active {
          background: linear-gradient(135deg, var(--primary-purple), var(--primary-light));
          color: var(--white);
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(72, 0, 107, 0.3);
        }

        .tab:hover:not(.active) {
          background: rgba(201, 153, 225, 0.1);
          color: var(--primary-light);
        }

        .tab-icon {
          font-size: 1.1rem;
        }

        .tab-count {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 50px;
          padding: 0.2rem 0.5rem;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .tab.active .tab-count {
          background: rgba(255, 255, 255, 0.3);
        }

        .events-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2rem;
          position: relative;
          z-index: 1;
        }

        .event-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(201, 153, 225, 0.2);
          border-radius: 20px;
          overflow: hidden;
          transition: all 0.5s ease;
          position: relative;
          opacity: 0;
          transform: translateY(50px);
        }

        .event-card.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .event-card:hover {
          transform: translateY(-10px);
          border-color: var(--primary-light);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }

        .card-image {
          position: relative;
          height: 200px;
          overflow: hidden;
        }

        .image-placeholder {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, var(--primary-dark), var(--primary-purple));
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .image-placeholder::before {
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

        .event-card:hover .image-placeholder::before {
          transform: translateX(100%);
        }

        .image-icon {
          font-size: 3rem;
          opacity: 0.5;
        }

        .card-category {
          position: absolute;
          top: 1rem;
          left: 1rem;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(10px);
          color: var(--white);
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .registration-status,
        .event-rating {
          position: absolute;
          bottom: 1rem;
          right: 1rem;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(10px);
          padding: 0.5rem;
          border-radius: 8px;
          font-size: 0.8rem;
        }

        .status-bar {
          width: 60px;
          height: 4px;
          background: rgba(255, 255, 255, 0.3);
          border-radius: 2px;
          overflow: hidden;
          margin-bottom: 0.25rem;
        }

        .status-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--primary-purple), var(--primary-light));
          transition: width 0.5s ease;
        }

        .status-text {
          color: var(--white);
          white-space: nowrap;
        }

        .rating-stars {
          display: flex;
          gap: 0.1rem;
          margin-bottom: 0.25rem;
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
          font-weight: 600;
        }

        .card-content {
          padding: 1.5rem;
        }

        .card-header {
          margin-bottom: 1rem;
        }

        .card-title {
          color: var(--white);
          font-size: 1.3rem;
          margin-bottom: 0.5rem;
          line-height: 1.3;
        }

        .card-date {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--primary-light);
          font-size: 0.9rem;
          font-weight: 500;
        }

        .time {
          background: rgba(201, 153, 225, 0.2);
          padding: 0.2rem 0.5rem;
          border-radius: 4px;
        }

        .card-details {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .detail-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--gray-200);
          font-size: 0.9rem;
        }

        .detail-icon {
          font-size: 1rem;
        }

        .card-description {
          color: var(--gray-200);
          line-height: 1.6;
          margin-bottom: 1.5rem;
          font-size: 0.95rem;
        }

        .card-actions {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .card-btn {
          flex: 1;
          min-width: 120px;
          justify-content: center;
          font-size: 0.9rem;
          padding: 0.8rem 1rem;
        }

        .card-btn-secondary {
          flex: 1;
          min-width: 120px;
          justify-content: center;
          font-size: 0.9rem;
          padding: 0.8rem 1rem;
        }

        .card-glow {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(201, 153, 225, 0.1), rgba(72, 0, 107, 0.1));
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
        }

        .event-card:hover .card-glow {
          opacity: 1;
        }

        .section-footer {
          text-align: center;
          margin-top: 4rem;
          position: relative;
          z-index: 1;
        }

        .view-all-btn {
          font-size: 1.1rem;
          padding: 1rem 2rem;
        }

        .btn-arrow {
          width: 20px;
          height: 20px;
          transition: transform 0.3s ease;
        }

        .view-all-btn:hover .btn-arrow {
          transform: translateX(5px);
        }

        @media (max-width: 768px) {
          .events-grid {
            grid-template-columns: 1fr;
          }

          .tabs {
            flex-direction: column;
          }

          .card-actions {
            flex-direction: column;
          }

          .card-btn,
          .card-btn-secondary {
            min-width: auto;
          }
        }
      `}</style>
    </section>
  );
};

export default FeaturedSection;