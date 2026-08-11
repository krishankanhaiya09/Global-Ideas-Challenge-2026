function Details() {
  return (
    <section className="section" id="details">

      <div className="container">

        <div className="section-heading">
          <span className="section-label">THE CHALLENGE</span>

          <h2>
            Everything you need to
            <span> get started.</span>
          </h2>
        </div>

        <div className="details-grid">

          <div className="detail-card">
            <span className="detail-icon">👥</span>
            <h3>Participation</h3>
            <p>
              Participate individually or form a team of 2–5 members.
            </p>
          </div>

          <div className="detail-card">
            <span className="detail-icon">🌎</span>
            <h3>Global</h3>
            <p>
              Students from any country and every academic discipline
              are welcome.
            </p>
          </div>

          <div className="detail-card">
            <span className="detail-icon">💻</span>
            <h3>Fully Online</h3>
            <p>
              Participate from anywhere. The complete competition is
              conducted online.
            </p>
          </div>

          <div className="detail-card">
            <span className="detail-icon">🆓</span>
            <h3>Free Registration</h3>
            <p>
              There is no registration fee for participating in the
              challenge.
            </p>
          </div>

        </div>

        <div className="submission-box">

          <div>
            <span className="section-label">SUBMISSION</span>
            <h3>What participants submit</h3>
          </div>

          <div className="submission-list">

            <span>✓ 3–5 minute pitch video</span>
            <span>✓ Pitch deck — PDF/PPT</span>
            <span>✓ Problem statement</span>
            <span>✓ Proposed solution</span>
            <span>✓ Target users</span>
            <span>✓ Expected impact</span>
            <span>✓ Market opportunity <small>(optional)</small></span>
            <span>✓ Implementation roadmap <small>(optional)</small></span>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Details;