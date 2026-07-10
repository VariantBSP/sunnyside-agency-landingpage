import { Link } from 'react-router-dom';

const ServicesPage = () => {
  return (
    <div className="page-shell">
      <div className="page-content">
        <div className="page-hero page-hero-services">
          <p className="eyebrow">Services</p>
          <h1>Creative services for modern brands</h1>
          <p>
            Explore our launch-ready services for strategy, campaigns, content, and web experiences built to grow awareness and conversion.
          </p>
          <Link className="primary-link" to="/">Back home</Link>
        </div>

        <div className="page-grid">
          <div className="info-card">
            <h2>Brand storytelling</h2>
            <p>Messaging systems, narratives, and visual direction that help your brand feel clear and premium.</p>
          </div>
          <div className="info-card">
            <h2>Digital campaigns</h2>
            <p>Paid social, content calendars, and launch support designed for velocity and measurable traction.</p>
          </div>
          <div className="info-card">
            <h2>Product launches</h2>
            <p>Creative planning, design systems, and rollout assets keep launches polished from day one.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
