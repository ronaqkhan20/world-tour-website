
import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">

      <div className="contact-heading">
        <p className="section-tag">
          ✦ LET'S PLAN YOUR JOURNEY
        </p>

        <h2>
          Your next adventure
          <span> starts here.</span>
        </h2>

        <p>
          Have a question or planning your next getaway?
          We'd love to hear from you.
        </p>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <p className="contact-small-title">
            GET IN TOUCH
          </p>

          <h3>
            Let's make your
            <span> travel dreams happen.</span>
          </h3>

          <p className="contact-info-text">
            Tell us where you want to go.
            We'll help you take the first step
            towards an unforgettable journey.
          </p>

          <div className="contact-detail">
            <span>✉</span>
            <div>
              <p>EMAIL US</p>
              <h4>hello@wanderly.com</h4>
            </div>
          </div>

          <div className="contact-detail">
            <span>⌖</span>
            <div>
              <p>OUR LOCATION</p>
              <h4>Karachi, Pakistan</h4>
            </div>
          </div>

          <div className="contact-social">
            <span>FOLLOW OUR JOURNEY</span>
            <div>
              <a href="https://instagram.com">Instagram ↗</a>
              <a href="https://facebook.com">Facebook ↗</a>
            </div>
          </div>

        </div>

        <form className="contact-form">

          <h3>Send us a message</h3>

          <div className="contact-field">
            <label htmlFor="contact-name">Your Name</label>
            <input
              type="text"
              id="contact-name"
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-email">Email Address</label>
            <input
              type="email"
              id="contact-email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-subject">Subject</label>
            <input
              type="text"
              id="contact-subject"
              placeholder="What is it about?"
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-message">Your Message</label>
            <textarea
              id="contact-message"
              rows="4"
              placeholder="Tell us about your travel plans..."
              required
            ></textarea>
          </div>

          <button type="submit" className="contact-submit">
            Send Message <span>↗</span>
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;
