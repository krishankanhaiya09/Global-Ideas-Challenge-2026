import { useEffect, useState } from "react";

function Countdown() {
  const targetDate = new Date("September 8, 2026 23:59:59").getTime();

  const calculateTimeLeft = () => {
    const difference = targetDate - new Date().getTime();

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
      };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor(
        (difference / (1000 * 60 * 60)) % 24
      ),
      minutes: Math.floor(
        (difference / (1000 * 60)) % 60
      ),
      seconds: Math.floor(
        (difference / 1000) % 60
      )
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="countdown-section">
      <div className="container">

        <div className="countdown-box">

          <div className="countdown-heading">
            <span className="section-label">
              REGISTRATION DEADLINE
            </span>

            <h2>
              Don't miss your chance to
              <span> participate.</span>
            </h2>

            <p>
              Registration closes on September 8, 2026.
            </p>
          </div>

          <div className="countdown-timer">

            <div className="countdown-item">
              <strong>{String(timeLeft.days).padStart(2, "0")}</strong>
              <span>Days</span>
            </div>

            <div className="countdown-item">
              <strong>{String(timeLeft.hours).padStart(2, "0")}</strong>
              <span>Hours</span>
            </div>

            <div className="countdown-item">
              <strong>{String(timeLeft.minutes).padStart(2, "0")}</strong>
              <span>Minutes</span>
            </div>

            <div className="countdown-item">
              <strong>{String(timeLeft.seconds).padStart(2, "0")}</strong>
              <span>Seconds</span>
            </div>

          </div>

          <a href="https://docs.google.com/forms/d/e/1FAIpQLSchkcmS5Rs7ZlBkUMQK_ZEZ59B0CmSINr63cjDJIm7EaOTCwQ/viewform?usp=header" className="countdown-button">
            Register Now →
          </a>

        </div>

      </div>
    </section>
  );
}

export default Countdown;