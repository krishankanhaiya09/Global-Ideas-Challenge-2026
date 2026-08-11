const events = [
  {
    date: "AUG 18",
    title: "Registration Opens",
    description: "Applications officially open for students worldwide."
  },
  {
    date: "AUG 28",
    title: "Mid-Campaign Reminder",
    description: "A reminder push to help more students join the challenge."
  },
  {
    date: "SEP 08",
    title: "Registration Closes",
    description: "Last day to register for the Global Ideas Challenge."
  },
  {
    date: "SEP 15",
    title: "Submission Deadline",
    description: "Final deadline for pitch videos and pitch decks."
  },
  {
    date: "SEP 16–22",
    title: "Expert Judging",
    description: "Submissions are reviewed by the expert judging panel."
  },
  {
    date: "SEP 25",
    title: "Winners Finalized",
    description: "Final results are internally confirmed."
  },
  {
    date: "SEP 29",
    title: "Results & Certificates",
    description: "Winners announced and certificates issued."
  }
];

function Timeline() {
  return (
    <section className="section section-dark" id="timeline">

      <div className="container">

        <div className="section-heading center">
          <span className="section-label">EVENT TIMELINE</span>

          <h2>
            Your journey from
            <span> idea to impact.</span>
          </h2>
        </div>

        <div className="timeline">

          {events.map((event, index) => (
            <div className="timeline-item" key={index}>

              <div className="timeline-dot"></div>

              <div className="timeline-date">
                {event.date}
              </div>

              <div className="timeline-content">
                <h3>{event.title}</h3>
                <p>{event.description}</p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Timeline;