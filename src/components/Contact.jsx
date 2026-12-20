import emailjs from "@emailjs/browser";
import { useState } from "react";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  const handleSubmit = async (event) => {
    event.preventDefault();

    setIsSending(true);
    setSubmissionStatus("");

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: formData.name,
          reply_to: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        PUBLIC_KEY,
      );

      setSubmissionStatus("success");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Email sending failed:", error);
      setSubmissionStatus("error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="section-heading">
          <span className="section-label">GET IN TOUCH</span>
          <h2>Let's Work Together</h2>
          <p>
            Have a project in mind or an opportunity to discuss? I'd love to
            hear from you.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3>Let's start a conversation.</h3>

            <p>
              Whether you have a project idea, a question, or simply want to
              connect, feel free to reach out.
            </p>

            <div className="contact-detail">
              <span className="contact-detail-icon">@</span>
              <div>
                <span>Email</span>
                <a href="mailto:calebojwilliams@gmail.com">
                  calebojwilliams@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-detail-icon">⌖</span>
              <div>
                <span>Location</span>
                <p>Lagos, Nigeria</p>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-detail-icon">↗</span>
              <div>
                <span>Availability</span>
                <p>Open to opportunities</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="What is this about?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Tell me about your project..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="contact-submit"
            >
              {isSending ? "Sending..." : "Send Message →"}
            </button>

            {submissionStatus === "success" && (
              <p className="form-success">
                Your message has been sent successfully!
              </p>
            )}

            {submissionStatus === "error" && (
              <p className="form-error">
                Something went wrong. Please try again.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
