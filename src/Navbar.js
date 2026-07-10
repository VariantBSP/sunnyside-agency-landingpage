import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav>
      <Link to="/" className="logo">
        <img src="/images/logo.svg" alt="Sunnyside logo" />
      </Link>
      <div className="links desktop">
        <ul>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/services">Services</Link>
          </li>
          <li>
            <Link to="/projects">Projects</Link>
          </li>
          <li>
            <Link to="/contact">CONTACT</Link>
          </li>
        </ul>
      </div>
      <button
        type="button"
        className="menu mobile"
        onClick={() => setMenuOpen((value) => !value)}
        aria-label="Toggle navigation"
      >
        <img src="/images/icon-hamburger.svg" alt="" />
      </button>

      <div className={`menu-box mobile ${menuOpen ? "open" : ""}`}>
        <div className="triangle"></div>
        <div className="white">
          <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
          <Link to="/services" onClick={() => setMenuOpen(false)}>Services</Link>
          <Link to="/projects" onClick={() => setMenuOpen(false)}>Projects</Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;