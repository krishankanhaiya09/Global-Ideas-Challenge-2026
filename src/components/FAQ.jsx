import { useState } from "react";

const questions = [
  {
    question: "Who can participate?",
    answer:
      "High school, college and university students from any country can participate. The challenge is open to all academic disciplines."
  },
  {
    question: "Can I participate individually?",
    answer:
      "Yes. You can participate individually or as a team of 2–5 members."
  },
  {
    question: "Is registration free?",
    answer:
      "Yes. Registration for the Global Ideas Challenge 2026 is completely free."
  },
  {
    question: "What do I need to submit?",
    answer:
      "Participants need to submit a 3–5 minute pitch video and a pitch deck. The submission should explain the problem, proposed solution, target users and expected impact."
  },
  {
    question: "How long should the pitch video be?",
    answer:
      "The pitch video should be between 3 and 5 minutes."
  },
  {
    question: "Is the competition completely online?",
    answer:
      "Yes. The Global Ideas Challenge 2026 is a fully online global competition."
  },
  {
    question: "When will the winners be announced?",
    answer:
      "The proposed public results announcement date is September 29, 2026."
  },
  {
    question: "Will every participant receive a certificate?",
    answer:
      "Participants who complete a valid submission will receive a digital participation certificate."
  }
];

function FAQ() {
  const [active, setActive] = useState(null);

  const toggleFAQ = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="section" id="faq">

      <div className="container faq-container">

        <div className="section-heading center">
          <span className="section-label">FAQ</span>

          <h2>
            Got questions?
            <span> We've got answers.</span>
          </h2>
        </div>

        <div className="faq-list">

          {questions.map((item, index) => (
            <div
              className={`faq-item ${active === index ? "open" : ""}`}
              key={index}
            >

              <button onClick={() => toggleFAQ(index)}>
                <span>{item.question}</span>
                <strong>{active === index ? "−" : "+"}</strong>
              </button>

              {active === index && (
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              )}

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default FAQ;