import { useEffect, useState } from 'react'
import './App.css'
import { checkBackendHealth } from './services/api'


function App() {
  const [backendStatus, setBackendStatus] = useState('Checking...')

  useEffect(() => {
    checkBackendHealth()
      .then((data) => {
        setBackendStatus(
          data.status === 'healthy'
            ? 'Connected to backend'
            : 'Backend responded'
        )
      })
      .catch(() => {
        setBackendStatus('Backend unavailable')
      })
  }, [])

  return (
    <div className="app">

      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">C</span>
          <span>CivicPulse <strong>AI</strong></span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#issues">Issue Categories</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-buttons">
          <button className="login-btn">Login</button>
          <button className="register-btn">Register</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="hero-tag">
            SMARTER CITIES. BETTER COMMUNITIES.
          </span>

          <h1>
            Building Better Cities
            <br />
            Through <span>Artificial Intelligence.</span>
          </h1>

          <p>
            Report civic issues, track complaints and help create
            cleaner, safer and smarter urban communities with
            the power of AI.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Report an Issue →
            </button>

            <button className="secondary-btn">
              Explore Platform
            </button>
          </div>

          <div className="hero-note">
            <span className="status-dot"></span>
            Backend Status: {backendStatus}
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card">
            <div className="visual-header">
              <span>AI ISSUE DETECTION</span>
              <span className="live-tag">● LIVE</span>
            </div>

            <div className="visual-icon">🏙️</div>

            <h3>Smarter Issue Management</h3>

            <p>
              AI-powered detection and prioritisation
              of urban civic problems.
            </p>

            <div className="visual-stats">
              <div>
                <strong>03</strong>
                <span>Issue Types</span>
              </div>

              <div>
                <strong>AI</strong>
                <span>Powered</span>
              </div>

              <div>
                <strong>24/7</strong>
                <span>Accessible</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Issue Categories */}
      <section className="issues-section" id="issues">
        <div className="section-heading">
          <span>WHAT CAN YOU REPORT?</span>
          <h2>Making Cities Better, One Report at a Time</h2>
          <p>
            Identify and report common urban issues through
            our intelligent civic reporting platform.
          </p>
        </div>

        <div className="issue-cards">
          <div className="issue-card">
            <div className="issue-icon">🛣️</div>
            <h3>Road Damage</h3>
            <p>
              Report potholes, damaged roads and unsafe
              road conditions.
            </p>
          </div>

          <div className="issue-card">
            <div className="issue-icon">🗑️</div>
            <h3>Garbage Accumulation</h3>
            <p>
              Identify waste dumping and overflowing
              garbage in public spaces.
            </p>
          </div>

          <div className="issue-card">
            <div className="issue-icon">💧</div>
            <h3>Water Leakage</h3>
            <p>
              Report water leaks and wastage to support
              better water management.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <span>ABOUT CIVICPULSE AI</span>
        <h2>Technology That Understands Urban Problems</h2>
        <p>
          CivicPulse AI combines machine learning, computer
          vision, natural language processing and geospatial
          analytics to make civic issue management smarter
          and more efficient.
        </p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 CivicPulse AI. Building Smarter Communities.</p>
      </footer>

    </div>
  )
}

export default App
