const benefits = [
  {
    icon: "🧠",
    title: "Expert Feedback",
    text: "Get valuable feedback to improve your idea and presentation."
  },
  {
    icon: "🤝",
    title: "Networking",
    text: "Connect with founders, researchers, professors and professionals."
  },
  {
    icon: "🎓",
    title: "Certificates",
    text: "Receive a digital certificate for every valid submission."
  },
  {
    icon: "🏆",
    title: "Recognition & Prizes",
    text: "Top performers can receive recognition, certificates and prizes."
  },
  {
    icon: "🌍",
    title: "Global Exposure",
    text: "Showcase your idea to a global student innovation ecosystem."
  },
  {
    icon: "💼",
    title: "Opportunities",
    text: "Potential internships and future opportunities may be available."
  }
];

function WhyParticipate() {
  return (
    <section className="section" id="benefits">

      <div className="container">

        <div className="section-heading">
          <span className="section-label">WHY PARTICIPATE</span>

          <h2>
            More than a competition.
            <span> It's an opportunity.</span>
          </h2>
        </div>

        <div className="benefits-grid">

          {benefits.map((benefit, index) => (
            <div className="benefit-card" key={index}>

              <div className="benefit-icon">
                {benefit.icon}
              </div>

              <h3>{benefit.title}</h3>

              <p>{benefit.text}</p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default WhyParticipate;