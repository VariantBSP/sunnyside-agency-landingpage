import { Link } from 'react-router-dom';

const ProjectsPage = () => {
  return (
    <div className="page-shell">
      <div className="page-content">
        <div className="page-hero page-hero-projects">
          <p className="eyebrow">Projects</p>
          <h1>Recent work that puts ideas into motion</h1>
          <p>
            Our latest projects span launches, refreshes, and growth campaigns with a strong focus on elegant storytelling and clear outcomes.
          </p>
          <Link className="primary-link" to="/">Back home</Link>
        </div>

        <div className="page-grid">
          <div className="info-card">
            <h2>Northstar Studio</h2>
            <p>Reframed a premium skincare launch with cinematic visuals and conversion-focused landing pages.</p>
          </div>
          <div className="info-card">
            <h2>Brightfield Co.</h2>
            <p>Built a social-first campaign that increased engagement and strengthened brand recall across core audiences.</p>
          </div>
          <div className="info-card">
            <h2>Harbor Goods</h2>
            <p>Created a seasonal refresh with bold creative assets and a more intuitive shopping journey.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
