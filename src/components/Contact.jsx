function Contact() {
  return (
    <section className="section contact-section" id="contact">

      <div className="container">

        <div className="contact-box">

          {/* LEFT SIDE */}
          <div className="contact-content">

            <span className="section-label">
              GET IN TOUCH
            </span>

            <h2>
              Ready to turn your
              <span> idea into impact?</span>
            </h2>

            <p>
              Join the community, ask questions and stay updated
              about the Global Ideas Challenge 2026.
            </p>

            {/* GOOGLE FORM REGISTRATION */}

            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSe5mcCVSOmzLNkj2cmhyPHfwum-Lp-s5NMTPhoj5bcjcOE2ZQ/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Register Now →
            </a>

          </div>


          {/* RIGHT SIDE */}

          <div className="contact-links">

            {/* EMAIL */}

            <a
              href="mailto:srushtitechnologiesofficial@gmail.com"
            >
              <span>✉️</span>

              <div>
                <small>Email</small>

                <strong>
                  srushtitechnologiesofficial@gmail.com
                </strong>
              </div>
            </a>


            {/* STUSIL DISCORD */}

            <a
              href="https://discord.gg/6MDDp2pPY"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>💬</span>

              <div>
                <small>STUSIL Community</small>

                <strong>
                  Join STUSIL Discord
                </strong>
              </div>
            </a>


            {/* SRUSHTI TECHNOLOGY DISCORD */}

            <a
              href="https://discord.gg/95qJBnfzS"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>💬</span>

              <div>
                <small>Srushti Technology</small>

                <strong>
                  Join Srushti Technology Discord
                </strong>
              </div>
            </a>


            {/* OFFICIAL WEBSITE */}

            <a
              href="https://stusil.online"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>🌐</span>

              <div>
                <small>Official Website</small>

                <strong>
                  stusil.online
                </strong>
              </div>
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;