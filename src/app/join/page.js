'use client';
import { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function JoinUs() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    rollNumber: '',
    department: '',
    year: '',
    hostel: '',
    room: '',
    interests: [],
    motivation: '',
    skills: '',
    previousExperience: '',
    availability: '',
    preferredTeams: [],
    declaration: false
  });

  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

  const departments = [
    'Aerospace Engineering', 'Applied Mechanics', 'Biotechnology', 'Chemical Engineering',
    'Chemistry', 'Civil Engineering', 'Computer Science & Engineering', 'Electrical Engineering',
    'Engineering Design', 'Humanities & Social Sciences', 'Mathematics', 'Mechanical Engineering',
    'Metallurgical & Materials Engineering', 'Naval Architecture', 'Ocean Engineering', 'Physics'
  ];

  const interests = [
    'Technology & Innovation', 'Arts & Culture', 'Sports & Fitness', 'Music & Dance',
    'Drama & Theater', 'Photography', 'Writing & Literature', 'Public Speaking',
    'Event Management', 'Social Service', 'Research & Development', 'Entrepreneurship'
  ];

  const teams = [
    { name: 'Web-ops', description: 'Website development and digital solutions' },
    { name: 'PR', description: 'Public relations and communications' },
    { name: 'Outreach', description: 'Community engagement and external relations' },
    { name: 'Multimedia', description: 'Content creation and visual design' }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      if (name === 'interests' || name === 'preferredTeams') {
        setFormData(prev => ({
          ...prev,
          [name]: checked 
            ? [...prev[name], value]
            : prev[name].filter(item => item !== value)
        }));
      } else {
        setFormData(prev => ({ ...prev, [name]: checked }));
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Form submitted:', formData);
    alert('Application submitted successfully! We will review your application and get back to you soon.');
  };

  const getStepProgress = () => (currentStep / totalSteps) * 100;

  return (
    <>
      <Navbar />
      <main className="join-page">
        {/* Hero Section */}
        <section className="join-hero">
          <div className="container">
            <div className="hero-content">
              <div className="hero-badge">
                <span>🚀 Join Our Community</span>
              </div>
              <h1>Become Part of Namdapha Legacy</h1>
              <p>
                Take the first step towards an extraordinary journey of growth, 
                innovation, and lifelong friendships at Namdapha House.
              </p>
            </div>
          </div>
        </section>

        {/* Application Form */}
        <section className="application-section section">
          <div className="container">
            <div className="form-container">
              {/* Progress Indicator */}
              <div className="progress-container">
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ width: `${getStepProgress()}%` }}
                  ></div>
                </div>
                <div className="step-indicators">
                  {[1, 2, 3, 4].map(step => (
                    <div 
                      key={step}
                      className={`step-indicator ${currentStep >= step ? 'active' : ''} ${currentStep === step ? 'current' : ''}`}
                    >
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
                <div className="step-labels">
                  <span className={currentStep === 1 ? 'active' : ''}>Personal Info</span>
                  <span className={currentStep === 2 ? 'active' : ''}>Academic Details</span>
                  <span className={currentStep === 3 ? 'active' : ''}>Interests & Skills</span>
                  <span className={currentStep === 4 ? 'active' : ''}>Final Details</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="verification-form">
                {/* Step 1: Personal Information */}
                {currentStep === 1 && (
                  <div className="form-step">
                    <div className="step-header">
                      <h2>Personal Information</h2>
                      <p>Tell us about yourself</p>
                    </div>
                    
                    <div className="form-grid">
                      <div className="form-group">
                        <label htmlFor="firstName">First Name *</label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          required
                          className="form-input"
                        />
                      </div>
                      
                      <div className="form-group">
                        <label htmlFor="lastName">Last Name *</label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          required
                          className="form-input"
                        />
                      </div>
                      
                      <div className="form-group">
                        <label htmlFor="email">Email Address *</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="form-input"
                        />
                      </div>
                      
                      <div className="form-group">
                        <label htmlFor="phone">Phone Number *</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="form-input"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Academic Details */}
                {currentStep === 2 && (
                  <div className="form-step">
                    <div className="step-header">
                      <h2>Academic Details</h2>
                      <p>Your academic information</p>
                    </div>
                    
                    <div className="form-grid">
                      <div className="form-group">
                        <label htmlFor="rollNumber">Roll Number *</label>
                        <input
                          type="text"
                          id="rollNumber"
                          name="rollNumber"
                          value={formData.rollNumber}
                          onChange={handleInputChange}
                          required
                          className="form-input"
                        />
                      </div>
                      
                      <div className="form-group">
                        <label htmlFor="department">Department *</label>
                        <select
                          id="department"
                          name="department"
                          value={formData.department}
                          onChange={handleInputChange}
                          required
                          className="form-input"
                        >
                          <option value="">Select Department</option>
                          {departments.map(dept => (
                            <option key={dept} value={dept}>{dept}</option>
                          ))}
                        </select>
                      </div>
                      
                      <div className="form-group">
                        <label htmlFor="year">Year of Study *</label>
                        <select
                          id="year"
                          name="year"
                          value={formData.year}
                          onChange={handleInputChange}
                          required
                          className="form-input"
                        >
                          <option value="">Select Year</option>
                          <option value="1">1st Year</option>
                          <option value="2">2nd Year</option>
                          <option value="3">3rd Year</option>
                          <option value="4">4th Year</option>
                          <option value="5">5th Year</option>
                        </select>
                      </div>
                      
                      <div className="form-group">
                        <label htmlFor="hostel">Hostel *</label>
                        <input
                          type="text"
                          id="hostel"
                          name="hostel"
                          value={formData.hostel}
                          onChange={handleInputChange}
                          required
                          className="form-input"
                          placeholder="e.g., Brahmaputra"
                        />
                      </div>
                      
                      <div className="form-group span-2">
                        <label htmlFor="room">Room Number</label>
                        <input
                          type="text"
                          id="room"
                          name="room"
                          value={formData.room}
                          onChange={handleInputChange}
                          className="form-input"
                          placeholder="e.g., B-123"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Interests & Skills */}
                {currentStep === 3 && (
                  <div className="form-step">
                    <div className="step-header">
                      <h2>Interests & Skills</h2>
                      <p>What drives your passion?</p>
                    </div>
                    
                    <div className="form-group">
                      <label>Areas of Interest *</label>
                      <div className="checkbox-grid">
                        {interests.map(interest => (
                          <label key={interest} className="checkbox-item">
                            <input
                              type="checkbox"
                              name="interests"
                              value={interest}
                              checked={formData.interests.includes(interest)}
                              onChange={handleInputChange}
                            />
                            <span className="checkbox-custom"></span>
                            <span>{interest}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="skills">Skills & Talents</label>
                      <textarea
                        id="skills"
                        name="skills"
                        value={formData.skills}
                        onChange={handleInputChange}
                        className="form-textarea"
                        placeholder="Tell us about your skills, talents, or areas of expertise..."
                        rows="4"
                      ></textarea>
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="previousExperience">Previous Experience</label>
                      <textarea
                        id="previousExperience"
                        name="previousExperience"
                        value={formData.previousExperience}
                        onChange={handleInputChange}
                        className="form-textarea"
                        placeholder="Any previous leadership or organizational experience..."
                        rows="4"
                      ></textarea>
                    </div>
                  </div>
                )}

                {/* Step 4: Final Details */}
                {currentStep === 4 && (
                  <div className="form-step">
                    <div className="step-header">
                      <h2>Final Details</h2>
                      <p>Almost there! Just a few more details</p>
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="motivation">Why do you want to join Namdapha House? *</label>
                      <textarea
                        id="motivation"
                        name="motivation"
                        value={formData.motivation}
                        onChange={handleInputChange}
                        required
                        className="form-textarea"
                        placeholder="Share your motivation and what you hope to contribute..."
                        rows="5"
                      ></textarea>
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="availability">Time Availability</label>
                      <textarea
                        id="availability"
                        name="availability"
                        value={formData.availability}
                        onChange={handleInputChange}
                        className="form-textarea"
                        placeholder="How much time can you dedicate to house activities? Any specific time constraints?"
                        rows="3"
                      ></textarea>
                    </div>
                    
                    <div className="form-group">
                      <label>Preferred Teams (Select all that interest you)</label>
                      <div className="team-selection">
                        {teams.map(team => (
                          <label key={team.name} className="team-item">
                            <input
                              type="checkbox"
                              name="preferredTeams"
                              value={team.name}
                              checked={formData.preferredTeams.includes(team.name)}
                              onChange={handleInputChange}
                            />
                            <div className="team-card">
                              <div className="team-header">
                                <span className="checkbox-custom"></span>
                                <h4>{team.name}</h4>
                              </div>
                              <p>{team.description}</p>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>
                    
                    <div className="form-group">
                      <label className="checkbox-item declaration">
                        <input
                          type="checkbox"
                          name="declaration"
                          checked={formData.declaration}
                          onChange={handleInputChange}
                          required
                        />
                        <span className="checkbox-custom"></span>
                        <span>
                          I declare that all the information provided is true and accurate. 
                          I understand that any false information may lead to disqualification 
                          of my application.
                        </span>
                      </label>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="form-navigation">
                  {currentStep > 1 && (
                    <button 
                      type="button" 
                      onClick={handlePrevious}
                      className="btn btn-secondary"
                    >
                      Previous
                    </button>
                  )}
                  
                  {currentStep < totalSteps ? (
                    <button 
                      type="button" 
                      onClick={handleNext}
                      className="btn btn-primary"
                    >
                      Next Step
                    </button>
                  ) : (
                    <button 
                      type="submit"
                      className="btn btn-primary"
                    >
                      Submit Application
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="contact-section section bg-pattern">
          <div className="container">
            <div className="contact-content">
              <div className="contact-info">
                <h2>Need Help?</h2>
                <p>
                  If you have any questions about the application process or 
                  Namdapha House in general, feel free to reach out to us.
                </p>
                
                <div className="contact-methods">
                  <div className="contact-item">
                    <div className="contact-icon">📧</div>
                    <div className="contact-details">
                      <h4>Email Us</h4>
                      <p>namdapha@iitm.ac.in</p>
                    </div>
                  </div>
                  
                  <div className="contact-item">
                    <div className="contact-icon">💬</div>
                    <div className="contact-details">
                      <h4>Chat Support</h4>
                      <p>Use our chatbot for instant help</p>
                    </div>
                  </div>
                  
                  <div className="contact-item">
                    <div className="contact-icon">🏠</div>
                    <div className="contact-details">
                      <h4>Visit Us</h4>
                      <p>Namdapha House Common Room</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="faq-preview">
                <h3>Quick FAQ</h3>
                <div className="faq-item">
                  <h4>When will I hear back?</h4>
                  <p>Applications are reviewed within 5-7 working days.</p>
                </div>
                <div className="faq-item">
                  <h4>What's the selection criteria?</h4>
                  <p>We look for enthusiasm, commitment, and alignment with our values.</p>
                </div>
                <div className="faq-item">
                  <h4>Can I edit my application?</h4>
                  <p>Contact us immediately if you need to make changes.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <style jsx>{`
        .join-page {
          padding-top: 80px;
        }

        .join-hero {
          min-height: 60vh;
          display: flex;
          align-items: center;
          background: linear-gradient(135deg, var(--primary-dark) 0%, var(--black) 100%);
          position: relative;
        }

        .hero-content {
          text-align: center;
          max-width: 700px;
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

        .hero-content h1 {
          margin-bottom: 1.5rem;
        }

        .hero-content p {
          font-size: 1.1rem;
          color: var(--gray-200);
          line-height: 1.6;
        }

        .form-container {
          max-width: 800px;
          margin: 0 auto;
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(201, 153, 225, 0.2);
          border-radius: 20px;
          padding: 3rem;
          position: relative;
        }

        .progress-container {
          margin-bottom: 3rem;
        }

        .progress-bar {
          width: 100%;
          height: 4px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 2px;
          overflow: hidden;
          margin-bottom: 2rem;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--primary-purple), var(--primary-light));
          transition: width 0.5s ease;
        }

        .step-indicators {
          display: flex;
          justify-content: space-between;
          margin-bottom: 1rem;
          position: relative;
        }

        .step-indicator {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          border: 2px solid rgba(201, 153, 225, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--gray-300);
          font-weight: 600;
          transition: all 0.3s ease;
          position: relative;
          z-index: 2;
        }

        .step-indicator.active {
          background: linear-gradient(135deg, var(--primary-purple), var(--primary-light));
          border-color: var(--primary-light);
          color: var(--white);
        }

        .step-indicator.current {
          animation: pulse 2s infinite;
        }

        .step-labels {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          color: var(--gray-300);
        }

        .step-labels span.active {
          color: var(--primary-light);
          font-weight: 600;
        }

        .form-step {
          min-height: 400px;
        }

        .step-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .step-header h2 {
          color: var(--primary-light);
          margin-bottom: 0.5rem;
        }

        .step-header p {
          color: var(--gray-200);
          margin: 0;
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-group.span-2 {
          grid-column: span 2;
        }

        .form-group label {
          display: block;
          color: var(--white);
          font-weight: 500;
          margin-bottom: 0.5rem;
        }

        .form-input,
        .form-textarea {
          width: 100%;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(201, 153, 225, 0.3);
          border-radius: 8px;
          padding: 0.75rem 1rem;
          color: var(--white);
          font-size: 0.95rem;
          transition: all 0.3s ease;
        }

        .form-input::placeholder,
        .form-textarea::placeholder {
          color: var(--gray-300);
        }

        .form-input:focus,
        .form-textarea:focus {
          outline: none;
          border-color: var(--primary-light);
          background: rgba(255, 255, 255, 0.15);
        }

        .checkbox-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }

        .checkbox-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
          padding: 0.5rem;
          border-radius: 8px;
          transition: background 0.3s ease;
        }

        .checkbox-item:hover {
          background: rgba(201, 153, 225, 0.1);
        }

        .checkbox-item.declaration {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(201, 153, 225, 0.2);
          border-radius: 12px;
          padding: 1rem;
          margin-top: 1rem;
        }

        .checkbox-custom {
          width: 20px;
          height: 20px;
          border: 2px solid rgba(201, 153, 225, 0.5);
          border-radius: 4px;
          position: relative;
          transition: all 0.3s ease;
          flex-shrink: 0;
        }

        .checkbox-item input[type="checkbox"] {
          display: none;
        }

        .checkbox-item input[type="checkbox"]:checked + .checkbox-custom {
          background: linear-gradient(135deg, var(--primary-purple), var(--primary-light));
          border-color: var(--primary-light);
        }

        .checkbox-item input[type="checkbox"]:checked + .checkbox-custom::after {
          content: '✓';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          color: white;
          font-size: 12px;
          font-weight: bold;
        }

        .team-selection {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }

        .team-item {
          cursor: pointer;
        }

        .team-card {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(201, 153, 225, 0.2);
          border-radius: 12px;
          padding: 1rem;
          transition: all 0.3s ease;
          height: 100%;
        }

        .team-item:hover .team-card {
          background: rgba(201, 153, 225, 0.1);
          border-color: var(--primary-light);
          transform: translateY(-2px);
        }

        .team-item input[type="checkbox"]:checked + .team-card {
          background: rgba(201, 153, 225, 0.15);
          border-color: var(--primary-light);
        }

        .team-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.5rem;
        }

        .team-header h4 {
          color: var(--primary-light);
          margin: 0;
        }

        .team-card p {
          color: var(--gray-200);
          font-size: 0.9rem;
          margin: 0;
          line-height: 1.4;
        }

        .form-navigation {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 3rem;
          padding-top: 2rem;
          border-top: 1px solid rgba(201, 153, 225, 0.2);
        }

        .form-navigation .btn {
          padding: 0.75rem 2rem;
        }

        .contact-content {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 4rem;
          align-items: start;
        }

        .contact-info h2 {
          color: var(--primary-light);
          margin-bottom: 1rem;
        }

        .contact-info p {
          color: var(--gray-200);
          margin-bottom: 2rem;
          line-height: 1.6;
        }

        .contact-methods {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          transition: all 0.3s ease;
        }

        .contact-item:hover {
          background: rgba(201, 153, 225, 0.1);
          transform: translateX(5px);
        }

        .contact-icon {
          font-size: 1.5rem;
          width: 50px;
          text-align: center;
        }

        .contact-details h4 {
          color: var(--white);
          margin-bottom: 0.25rem;
        }

        .contact-details p {
          color: var(--gray-200);
          margin: 0;
          font-size: 0.9rem;
        }

        .faq-preview {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(201, 153, 225, 0.2);
          border-radius: 16px;
          padding: 2rem;
        }

        .faq-preview h3 {
          color: var(--primary-light);
          margin-bottom: 1.5rem;
          text-align: center;
        }

        .faq-item {
          margin-bottom: 1.5rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid rgba(201, 153, 225, 0.1);
        }

        .faq-item:last-child {
          margin-bottom: 0;
          padding-bottom: 0;
          border-bottom: none;
        }

        .faq-item h4 {
          color: var(--white);
          margin-bottom: 0.5rem;
          font-size: 0.95rem;
        }

        .faq-item p {
          color: var(--gray-200);
          font-size: 0.85rem;
          line-height: 1.5;
          margin: 0;
        }

        @media (max-width: 1024px) {
          .form-grid {
            grid-template-columns: 1fr;
          }

          .checkbox-grid,
          .team-selection {
            grid-template-columns: 1fr;
          }

          .contact-content {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }

        @media (max-width: 768px) {
          .form-container {
            padding: 2rem 1.5rem;
          }

          .step-indicators {
            margin-bottom: 0.5rem;
          }

          .step-indicator {
            width: 35px;
            height: 35px;
            font-size: 0.9rem;
          }

          .step-labels {
            font-size: 0.75rem;
          }

          .form-navigation {
            flex-direction: column-reverse;
            gap: 1rem;
          }

          .form-navigation .btn {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </>
  );
}