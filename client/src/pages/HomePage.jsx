import { useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

export default function HomePage() {
  const { isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/browse', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-content glass-card">
          <h1>Find your perfect roommate &amp; room</h1>
          <p className="hero-subtitle">
            RoomRadar helps you discover verified roommates and rooms based on lifestyle,
            budget, and compatibility. Browse listings, shortlist favorites, and chat in real time.
          </p>
          <div className="hero-actions">
            <Link className="btn" to="/register">
              Get started →
            </Link>
            <Link className="btn outline" to="/login">
              Login
            </Link>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-value">500+</span>
              <span className="hero-stat-label">Rooms Listed</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-value">1.2k+</span>
              <span className="hero-stat-label">Matches Made</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-value">30+</span>
              <span className="hero-stat-label">Cities</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card">
            <div className="hero-card-label">✨ Featured Listing</div>
            <h3>Cozy 2BHK near OMR</h3>
            <p>₹15,000/mo · Bangalore · Available now</p>
            <div className="tags">
              <span className="tag">🌿 Clean</span>
              <span className="tag">📚 Study-friendly</span>
              <span className="tag">📶 WiFi</span>
              <span className="tag">🌙 Night Owl OK</span>
            </div>
            <div className="hero-match-badge">
              <div className="match-score-label">Match Score</div>
              <div className="match-score-track">
                <div className="match-score-fill" style={{ width: '87%' }} />
              </div>
              <div className="match-score-text">87% compatible</div>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <h2>Why RoomRadar?</h2>
        <div className="cards">
          <div className="feature-card">
            <span className="feature-icon">✅</span>
            <h3>Verified Profiles</h3>
            <p>See user details and lifestyle tags before connecting with potential roommates.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🎯</span>
            <h3>Smart Matching</h3>
            <p>Get suggested roommates and rooms scored by preferences, budget, and lifestyle.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">💬</span>
            <h3>Real-time Chat</h3>
            <p>Chat instantly with shortlisted matches in one unified place.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">📅</span>
            <h3>Easy Bookings</h3>
            <p>Request, accept or reject bookings with a single click, all in one dashboard.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
