import { Link } from 'react-router-dom';

const ContactPage = () => {
  return (
    <div className="page-shell">
      <div className="page-content">
        <div className="page-hero page-hero-contact">
          <p className="eyebrow">Contact</p>
          <h1>Let’s build something memorable</h1>
          <p>
            Tell us where your brand is headed and we will shape a thoughtful plan around your goals, audience, and timeline.
          </p>
          <Link className="primary-link" to="/">Back home</Link>
        </div>

        <div className="page-grid">
          <div className="info-card">
            <h2>Book a discovery call</h2>
            <p>We usually start with a short conversation to understand your goals, team, and launch window.</p>
          </div>
          <div className="info-card">
            <h2>Reach us</h2>
            <div className="contact-list">
              <p>Email: hello@sunnyside.co</p>
              <p>Phone: +1 (555) 010-2048</p>
              <p>Hours: Mon–Fri, 9am–6pm</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
