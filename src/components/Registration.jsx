import { useState } from "react";

function Registration() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    country: "",
    academicLevel: "",
    institution: "",
    participation: "",
    teamName: "",
    teamMembers: "",
    problem: "",
    solution: "",
    impact: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);

    const SCRIPT_URL =
      "https://script.google.com/macros/s/AKfycbyQuT0iSS100MmVprKk1nUOlKBQKekFcQTG9DQhhoMddNCbkJGIUTNIfRD-R-BMLVWh/exec";

    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify(formData),
      });

      // Small delay so loading animation looks smooth
      await new Promise((resolve) => setTimeout(resolve, 800));

      alert("Registration form submitted successfully! 🎉");

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        country: "",
        academicLevel: "",
        institution: "",
        participation: "",
        teamName: "",
        teamMembers: "",
        problem: "",
        solution: "",
        impact: "",
      });
    } catch (error) {
      console.error("Registration Error:", error);

      alert("Unable to submit registration. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="registration-section" id="register">
      <div className="registration-container">

        {/* HEADING */}
        <div className="registration-heading">
          <p>GLOBAL IDEAS CHALLENGE 2026</p>

          <h2>
            Register for the
            <span> Challenge</span>
          </h2>

          <div className="registration-line"></div>

          <p className="registration-subtitle">
            Join students from around the world and turn your
            idea into meaningful impact.
          </p>
        </div>

        {/* REGISTRATION FORM */}
        <form
          className="registration-form"
          onSubmit={handleSubmit}
        >

          {/* PARTICIPANT DETAILS */}
          <div className="form-section">
            <h3>Participant Details</h3>

            <div className="form-grid">

              {/* FULL NAME */}
              <div className="form-group">
                <label>Full Name *</label>

                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* EMAIL */}
              <div className="form-group">
                <label>Email Address *</label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* PHONE */}
              <div className="form-group">
                <label>Phone / WhatsApp *</label>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* COUNTRY */}
              <div className="form-group">
                <label>Country *</label>

                <input
                  type="text"
                  name="country"
                  placeholder="Enter your country"
                  value={formData.country}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* ACADEMIC LEVEL */}
              <div className="form-group">
                <label>Academic Level *</label>

                <select
                  name="academicLevel"
                  value={formData.academicLevel}
                  onChange={handleChange}
                  required
                >
                  <option value="">
                    Select academic level
                  </option>

                  <option value="High School">
                    High School
                  </option>

                  <option value="College">
                    College
                  </option>

                  <option value="University">
                    University
                  </option>
                </select>
              </div>

              {/* INSTITUTION */}
              <div className="form-group">
                <label>Institution / College</label>

                <input
                  type="text"
                  name="institution"
                  placeholder="Enter institution name"
                  value={formData.institution}
                  onChange={handleChange}
                />
              </div>

            </div>
          </div>

          {/* PARTICIPATION DETAILS */}
          <div className="form-section">
            <h3>Participation Details</h3>

            <div className="form-grid">

              {/* PARTICIPATION TYPE */}
              <div className="form-group">
                <label>Participation Type *</label>

                <select
                  name="participation"
                  value={formData.participation}
                  onChange={handleChange}
                  required
                >
                  <option value="">
                    Select participation type
                  </option>

                  <option value="Individual">
                    Individual
                  </option>

                  <option value="Team">
                    Team
                  </option>
                </select>
              </div>

              {/* TEAM NAME */}
              <div className="form-group">
                <label>Team Name</label>

                <input
                  type="text"
                  name="teamName"
                  placeholder="Enter team name"
                  value={formData.teamName}
                  onChange={handleChange}
                />
              </div>

              {/* TEAM MEMBERS */}
              <div className="form-group full-width">
                <label>Team Members</label>

                <input
                  type="text"
                  name="teamMembers"
                  placeholder="Enter names of other team members"
                  value={formData.teamMembers}
                  onChange={handleChange}
                />

                <small>
                  Teams can have 2–5 members.
                </small>
              </div>

            </div>
          </div>

          {/* IDEA DETAILS */}
          <div className="form-section">
            <h3>Idea Details</h3>

            <div className="form-grid">

              {/* PROBLEM */}
              <div className="form-group full-width">
                <label>Problem Statement *</label>

                <textarea
                  name="problem"
                  placeholder="What problem are you trying to solve?"
                  value={formData.problem}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              {/* SOLUTION */}
              <div className="form-group full-width">
                <label>Proposed Solution *</label>

                <textarea
                  name="solution"
                  placeholder="Describe your proposed solution..."
                  value={formData.solution}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              {/* IMPACT */}
              <div className="form-group full-width">
                <label>Expected Impact</label>

                <textarea
                  name="impact"
                  placeholder="What impact can your idea create?"
                  value={formData.impact}
                  onChange={handleChange}
                ></textarea>
              </div>

            </div>
          </div>

          {/* AGREEMENT */}
          <div className="form-agreement">
            <label>

              <input
                type="checkbox"
                required
              />

              <span>
                I confirm that the information provided is
                accurate and I agree to participate in the
                Global Ideas Challenge 2026.
              </span>

            </label>
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className="registration-submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span className="submit-loading">
                <span className="loading-spinner"></span>
                Submitting...
              </span>
            ) : (
              "Submit Registration →"
            )}
          </button>

          <p className="free-registration">
            Free Registration • 100% Online • Global Participation
          </p>

        </form>
      </div>
    </section>
  );
}

export default Registration;