import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/news');
  };

  return (
    <div className="landing-page">
      <div className="landing-wrapper">
        <div className="landing-hero">
          <div className="hero-content">
            <div className="hero-icon">📰</div>
            <h1>News Aggregator</h1>
            <p className="hero-subtitle">Get the latest news from across India</p>
            
            <button className="cta-button" onClick={handleGetStarted}>
              Get Started →
            </button>
          </div>

          <div className="hero-image">
            <div className="floating-cards">
              <div className="card card-1">📱</div>
              <div className="card card-2">🔍</div>
              <div className="card card-3">⚡</div>
            </div>
          </div>
        </div>

        <div className="features-section">
          <h2>Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h3>Smart Search</h3>
              <p>Search news by keywords and find exactly what you're looking for</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📂</div>
              <h3>Categories</h3>
              <p>Browse 7 categories: Business, Tech, Sports, Health, Science, Entertainment & More</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Lightning Fast</h3>
              <p>Instant results with smart caching for optimal performance</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🇮🇳</div>
              <h3>India Focus</h3>
              <p>Get the latest news specifically from India with Indian sources</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Responsive Design</h3>
              <p>Beautifully designed to work on desktop, tablet, and mobile devices</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Real-time Updates</h3>
              <p>Stay updated with the latest news as it happens</p>
            </div>
          </div>
        </div>

        <div className="how-it-works">
          <h2>How It Works</h2>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Search or Browse</h3>
              <p>Enter keywords or select a category</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Get Results</h3>
              <p>Instantly get relevant news articles</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Read & Share</h3>
              <p>Click to read full articles or share with others</p>
            </div>
          </div>
        </div>

        <div className="cta-section">
          <h2>Ready to Stay Updated?</h2>
          <p>Start exploring the latest news from India today</p>
          <button className="cta-button-large" onClick={handleGetStarted}>
            Explore News →
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
