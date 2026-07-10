import { Link } from 'react-router-dom';

const AboutPage = () => {
  return (
    <div className="page-shell">
      <div className="page-content">
        <div className="page-hero page-hero-about">
          <p className="eyebrow">About Sunnyside</p>
          <h1>About Sunnyside</h1>
          <p>
            We craft thoughtful brand stories with strategy, design, and digital execution that help businesses connect with the people who matter most.
          </p>
          <Link className="primary-link" to="/">Back home</Link>
        </div>

        <div className="page-grid">
          <div className="info-card">
            <h2>Our approach</h2>
            <p>We combine brand insight, creative direction, and measurable growth plans so every launch feels intentional and memorable.</p>
          </div>
          <div className="info-card">
            <h2>Why clients stay</h2>
            <p>Transparent collaboration, rapid iteration, and thoughtful design keep teams aligned from kickoff to launch.</p>
          </div>
          <div className="info-card">
            <h2>What we deliver</h2>
            <p>From campaigns to content systems, we build experiences that feel polished, human, and easy to scale.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
