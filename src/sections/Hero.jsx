
import { useState } from "react";
import "./Hero.css";

function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <section className="hero" id="home">
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          KP<span>.</span>
        </a>

        <nav className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          <a href="#about" onClick={closeMenu}>À propos</a>
          <a href="#skills" onClick={closeMenu}>Compétences</a>
          <a href="#education" onClick={closeMenu}>Formation</a>
          <a href="#projects" onClick={closeMenu}>Projets</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <a href="mailto:kennypouani@gmail.com" className="nav-contact">
          Me contacter ↗
        </a>

        <button
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          type="button"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      <div className="hero-container">
        <div className="hero-content">
          <span className="hero-label">
            <span className="status-dot"></span>
            DÉVELOPPEUR WEB FULLSTACK JUNIOR
          </span>

          <h1>
            Je crée des
            <br />
            solutions
            <br />
            <span>digitales.</span>
          </h1>

          <p className="hero-description">
            Bonjour, je suis <strong>Kenny Pouani</strong>.
            Passionné par le développement web, je conçois
            des applications modernes et des solutions
            numériques adaptées aux besoins réels.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn-primary">
              Découvrir mes projets ↗
            </a>

            <a href="#contact" className="btn-secondary">
              Me contacter
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/kennypouani"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/kenny-pouani-22629143a/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="photo-frame">
            <img
              src="/profile.jpg"
              alt="Portrait professionnel de Kenny Pouani"
            />
          </div>

          <div className="photo-caption">
            <span>KENNY POUANI</span>
            <span>FULLSTACK DEVELOPER</span>
          </div>

          <div className="hero-number">01 / 06</div>
        </div>
      </div>

      <div className="hero-bottom">
        <span>BASED IN CAMEROON</span>
        <span>SCROLL TO EXPLORE ↓</span>
        <span>© 2026 KENNY POUANI</span>
      </div>
    </section>
  );
}

export default Hero;
