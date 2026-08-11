function Contact() {
  return (
    <section className="section contact-section" id="contact">

      <div className="container">

        <div className="contact-box">

          <div className="contact-content">

            <span className="section-label">GET IN TOUCH</span>

            <h2>
              Ready to turn your
              <span> idea into impact?</span>
            </h2>

            <p>
              Join the community, ask questions and stay updated about
              the Global Ideas Challenge 2026.
            </p>

            <a
              href="#register"
              className="btn btn-primary"
            >
              Register Now →
            </a>

          </div>

          <div className="contact-links">

            <a href="mailto:contact@example.com">
              <span>✉️</span>
              <div>
                <small>Email</small>
                <strong>contact@example.com</strong>
              </div>
            </a>

            <a href="#contact">
              <span>💬</span>
              <div>
                <small>Community</small>
                <strong>Join our Discord</strong>
              </div>
            </a>

            <a href="#contact">
              <span>📱</span>
              <div>
                <small>Social Media</small>
                <strong>Follow the Challenge</strong>
              </div>
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;