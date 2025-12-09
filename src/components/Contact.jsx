import { useRef } from "react";
import emailjs from "@emailjs/browser";
import SectionHeader from "./SectionHeader";

const Contact = () => {
  const formRef = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_mrsbvxn",
        "template_9k0f9ie",
        formRef.current,
        "CsdxiFdLHsAd-E3Cu"
      )
      .then(
        () => {
          alert("✅ Message sent successfully!");
          formRef.current.reset();
        },
        () => {
          alert("❌ Failed to send message. Please try again.");
        }
      );
  };

  return (
    <section id="contact" className="section">
      <SectionHeader label="Say Hello" title="Contact" />

      <div className="contact-grid">
        {/* LEFT SIDE */}
        <div className="contact-info">
          <p>
            I'm open to internships, full-time roles, and collaboration on
            interesting projects in web development, backend systems, and
            ML-based applications.
          </p>

          <div className="contact-items">
            <div>
              <span className="contact-label">Email</span>
              <p className="contact-value">manubarikar@gmail.com</p>
            </div>

            <div>
              <span className="contact-label">Phone</span>
              <p className="contact-value">+91 77953 82177</p>
            </div>

            <div>
              <span className="contact-label">Location</span>
              <p className="contact-value">Bengaluru, Karnataka</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <form ref={formRef} onSubmit={sendEmail} className="contact-form">
          <div className="form-grid">
            <input
              type="text"
              name="from_name"
              placeholder="Your Name"
              required
            />
            <input
              type="email"
              name="from_email"
              placeholder="Your Email"
              required
            />
          </div>

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
            className="full-width"
          />

          <textarea
            name="message"
            rows="4"
            placeholder="Message"
            required
            className="full-width"
          />

          <button type="submit" className="btn primary full-width">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
