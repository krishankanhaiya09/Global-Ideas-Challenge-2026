const criteria = [
  "Innovation & Originality",
  "Problem Relevance",
  "Feasibility",
  "Scalability",
  "Social or Business Impact",
  "Presentation & Storytelling",
  "Technical Understanding"
];

function Judging() {
  return (
    <section className="section section-light" id="judging">

      <div className="container">

        <div className="section-heading center">
          <span className="section-label">JUDGING</span>

          <h2>
            What makes an idea
            <span> stand out?</span>
          </h2>

          <p>
            Submissions will be evaluated across innovation, relevance,
            feasibility and impact.
          </p>
        </div>

        <div className="criteria-grid">

          {criteria.map((item, index) => (
            <div className="criteria-card" key={index}>

              <span>0{index + 1}</span>

              <h3>{item}</h3>

              <div className="criteria-line"></div>

            </div>
          ))}

        </div>

        <div className="judges-placeholder">
          <div className="judge-icon">👨‍💼</div>

          <div>
            <span className="section-label">JUDGES & MENTORS</span>
            <h3>Meet the experts soon.</h3>
            <p>
              Judge and mentor profiles will be announced once
              confirmations are complete.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Judging;