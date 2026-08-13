function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-bg-circle circle-one"></div>
      <div className="hero-bg-circle circle-two"></div>

      <div className="container hero-container">

        <div className="hero-content">

          <div className="hero-badge">
            🌎 ONLINE • GLOBAL • STUDENT INNOVATION CHALLENGE
          </div>

          <h1>
            Global Ideas
            <span>Challenge 2026</span>
          </h1>

          <p className="hero-tagline">
            Empowering the Next Generation of Student Innovators
          </p>

          <p className="hero-description">
            Turn your ideas into solutions for real-world problems,
            connect with experts, and showcase your innovation to a
            global community.
          </p>

          <div className="hero-buttons">
            <a href="https://docs.google.com/forms/d/e/1FAIpQLSchkcmS5Rs7ZlBkUMQK_ZEZ59B0CmSINr63cjDJIm7EaOTCwQ/viewform?usp=header" className="btn btn-primary">
              Register Now <span>→</span>
            </a>

            <a href="#about" className="btn btn-secondary">
              Explore Challenge
            </a>
          </div>

          <div className="hero-info">
            <div>
              <strong>FREE</strong>
              <span>Registration</span>
            </div>

            <div>
              <strong>2–5</strong>
              <span>Team Members</span>
            </div>

            <div>
              <strong>100%</strong>
              <span>Online</span>
            </div>
          </div>

        </div>

        <div className="hero-visual">

          <div className="innovation-card main-card">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>

            <div className="idea-icon">💡</div>

            <div className="floating-card card-top">
              <span>🚀</span>
              <div>
                <strong>Build</strong>
                <small>Your Idea</small>
              </div>
            </div>

            <div className="floating-card card-bottom">
              <span>🌎</span>
              <div>
                <strong>Think Global</strong>
                <small>Create Impact</small>
              </div>
            </div>

            <div className="card-text">
              <span>IDEA</span>
              <strong>→ IMPACT</strong>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;